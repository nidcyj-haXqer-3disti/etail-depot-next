import { createHash } from "node:crypto";
import { describe, expect, it } from "vitest";
import { ISO20022_PATH, ISO20022_SETS, codePeers, codeReplacement, codeUsageRestriction, isoCode, isoCodeSet, isoIdentity, isoJsonLd, isoMetadata } from "../../src/features/resources/references/iso-20022/reference";
import { ISO20022_READING_NOTES, isoReadingNote } from "../../src/features/resources/references/iso-20022/iso20022-reading-notes";
import { REFERENCE_PAGE_REVISIONS, publicPageModified } from "../../src/shared/site/public-page-revisions";
import { STANDARD_REFERENCE_PATHS } from "../../src/shared/site/standard-reference-paths";
import { canonicalOrigin, privateRobots } from "../../src/features/metadata";
import { forbiddenStatic, localStandardPageSources, publicPageSources } from "../../tools/public-artifact-policy";

describe("ISO 20022 frozen reference collection", () => {
  it("exports exactly the validated registered inventory without opening other routes", () => {
    const paths = [ISO20022_PATH, ...ISO20022_SETS.flatMap(set => [set.path, ...set.codes.map(code => code.path)])];
    expect(ISO20022_SETS).toHaveLength(140);
    expect(paths).toHaveLength(3455);
    expect(new Set(paths).size).toBe(paths.length);
    expect([...paths].sort()).toEqual(STANDARD_REFERENCE_PATHS.filter(path => path.startsWith(ISO20022_PATH)).sort());
    expect(localStandardPageSources).toHaveLength(6);
    expect(publicPageSources).toHaveLength(663);
    expect(isoCodeSet("not-a-code-set")).toBeUndefined();
    const status = isoCodeSet("payment-transaction-status")!;
    expect(isoCode(status, "ACSP")).toBeUndefined();
    expect(isoCode(status, "invented")).toBeUndefined();
    expect(isoCode(status, "acsp")?.code).toBe("ACSP");
    for (const path of paths) expect(forbiddenStatic(path.slice(1) + ".html")).toBe(false);
  });
  it("preserves definitions, leading zeros, source identity and scoped codes", () => {
    let codes = 0, messages = 0, obsolete = 0;
    const identities = new Set<string>();
    for (const set of ISO20022_SETS) {
      messages += set.messages.length; obsolete += set.obsolete.length;
      for (const code of set.codes) {
        codes++;
        expect(code.source_status).toBe("Registered");
        expect(code.collection_id).toBe(set.collection_id);
        expect(code.path).toBe(`${set.path}/${code.code.toLowerCase()}`);
        expect(identities.has(code.id)).toBe(false); identities.add(code.id);
        expect(createHash("sha256").update(code.source_definition).digest("hex")).toBe(code.source_definition_sha256);
        expect(code.source_refs.map(ref => ref.source_id)).toEqual(expect.arrayContaining(["iso20022-external-json", "iso20022-external-xlsx"]));
      }
    }
    expect(codes).toBe(3314); expect(messages).toBe(9527); expect(obsolete).toBe(30);
    const current = isoCode(isoCodeSet("local-instrument")!, "ctp")!;
    expect(current.source_name).toBe("CreditTransferPreferred");
    expect(isoCodeSet("local-instrument")!.obsolete.some(row => row.code === "CTP" && row.source_name === "CustomerTransferPlus")).toBe(true);
    const reused = ISO20022_SETS.flatMap(set => set.codes).find(code => codePeers(code).length > 0)!;
    expect(codePeers(reused).every(peer => peer.code.code === reused.code && peer.set.collection_id !== reused.collection_id)).toBe(true);
    const zeroCode = ISO20022_SETS.flatMap(set => set.codes).find(code => /^0\d/.test(code.code))!;
    expect(isoCode(ISO20022_SETS.find(set => set.collection_id === zeroCode.collection_id)!, zeroCode.path.split("/").at(-1)!)?.code).toBe(zeroCode.code);
  });
  it("keeps every page noindex with unique titles and source-matching structured definitions", () => {
    const titles = new Set<string>();
    for (const set of ISO20022_SETS) {
      for (const code of [undefined, ...set.codes]) {
        const identity = isoIdentity(set, code), metadata = isoMetadata(set, code);
        const title = identity.title.toLowerCase();
        expect(titles.has(title), identity.path).toBe(false); titles.add(title);
        expect(identity.title.match(/Etail Depot/g)).toHaveLength(1);
        expect(metadata.robots).toEqual(privateRobots);
        expect(metadata.alternates?.canonical).toBe(canonicalOrigin + identity.path);
        const graph = JSON.parse(isoJsonLd(set, code))["@graph"];
        const crumbs = graph.find((entry: { "@type": string }) => entry["@type"] === "BreadcrumbList");
        expect(crumbs.itemListElement.at(-1).item).toBe(canonicalOrigin + identity.path);
        if (code) {
          const term = graph.find((entry: { "@type": string }) => entry["@type"] === "DefinedTerm");
          expect(term.description).toBe(code.source_definition); expect(term.termCode).toBe(code.code);
          expect(term.inDefinedTermSet.url).toBe(canonicalOrigin + set.path);
        }
      }
    }
    expect(titles.size).toBe(3454);
  });
  it("shows source replacements without rewriting the registered status or inventing a successor", () => {
    const records = ISO20022_SETS.flatMap(set => set.codes.filter(code => code.replaced_by).map(code => ({ set, code })));
    expect(records).toHaveLength(3);
    expect(records.map(({ code }) => [code.code, code.replaced_by])).toEqual([["CAD", "LVT"], ["SCL", "EMZ"], ["DDNR", "DDFA"]]);
    for (const { set, code } of records) {
      expect(code.source_status).toBe("Registered");
      expect(codeReplacement(set, code)?.code).toBe(code.replaced_by);
      expect(isoIdentity(set, code).description).toContain(`Source replacement: ${code.replaced_by}.`);
      expect(codeReplacement(set, { ...code, replaced_by: "not-listed" })).toBeUndefined();
    }
    expect(records.filter(({ code }) => codeUsageRestriction(code)).map(({ code }) => code.code)).toEqual(["CAD", "SCL"]);
  });

});


describe("independent ISO reading context", () => {
  it("limits commentary and revised dates to existing, individually reviewed pages", () => {
    const paths = Object.keys(ISO20022_READING_NOTES);
    expect(paths).toHaveLength(2090);
    expect(paths.filter(path => publicPageModified(path) === "2026-11-25")).toHaveLength(1995);
    expect(paths.filter(path => publicPageModified(path) === "2026-12-14")).toHaveLength(12);
    expect(paths.filter(path => publicPageModified(path) === "2026-11-30")).toHaveLength(83);
    expect([...paths].sort()).toEqual(Object.keys(REFERENCE_PAGE_REVISIONS).filter(path => path.startsWith("/resources/guides/iso-20022/")).sort());
    for (const path of paths) {
      expect(STANDARD_REFERENCE_PATHS).toContain(path);
      const note = isoReadingNote(path)!;
      expect(note.paragraphs.length).toBeGreaterThanOrEqual(2);
      expect(new Set(note.related.map(link => link.path)).size).toBe(note.related.length);
      for (const link of note.related) {
        expect(STANDARD_REFERENCE_PATHS).toContain(link.path);
        expect(link.path).not.toBe(path);
      }
      for (const source of note.sources ?? []) expect(new URL(source.url).protocol).toBe("https:");
    }
    expect(isoReadingNote("__proto__")).toBeUndefined();
    const unreviewedCode = ISO20022_SETS.flatMap(set => set.codes)
      .find(code => !Object.hasOwn(ISO20022_READING_NOTES, code.path));
    expect(unreviewedCode).toBeDefined();
    expect(isoReadingNote(unreviewedCode!.path)).toBeUndefined();
    expect(publicPageModified(unreviewedCode!.path)).toBe("2026-10-29");
    expect(publicPageModified("/resources/guides/iso-20022")).toBe("2026-10-29");
  });

  it("separates institution history from the registered source record and structured definition", () => {
    const set = isoCodeSet("authority-identification")!;
    for (const [slug, historicalDate, sourceHost] of [
      ["cacs", "30 March 2023", "gazette.gc.ca"],
      ["isfm", "2020", "cb.is"],
      ["lvfk", "1 January 2023", "www.bank.lv"],
    ]) {
      const code = isoCode(set, slug)!;
      const note = isoReadingNote(code.path)!;
      expect(note.paragraphs.join(" ")).toContain(historicalDate);
      expect(note.sources?.some(source => new URL(source.url).hostname === sourceHost)).toBe(true);
      expect(code.source_status).toBe("Registered");
      expect(code.replaced_by).toBeFalsy();
      const term = JSON.parse(isoJsonLd(set, code))["@graph"].find((item: { "@type": string }) => item["@type"] === "DefinedTerm");
      expect(term.description).toBe(code.source_definition);
      expect(term.description).not.toContain(historicalDate);
    }
  });
  it("keeps benchmark cessation separate from the registered ISO identity", () => {
    const set = isoCodeSet("benchmark-curve-name")!;
    for (const [slug, date, sourceHost] of [
      ["etio", "30 December 2024", "www.jbatibor.or.jp"],
      ["mosp", "30 June 2023", "mosprime.com"],
      ["ssor", "30 June 2023", "www.abs.org.sg"],
      ["tlbo", "30 June 2025", "www.boi.org.il"],
    ]) {
      const code = isoCode(set, slug)!;
      const note = isoReadingNote(code.path)!;
      expect(code.source_status).toBe("Registered");
      expect(code.replaced_by).toBeFalsy();
      expect(note.paragraphs.join(" ")).toContain(date);
      expect(note.sources?.some(source => new URL(source.url).hostname === sourceHost)).toBe(true);
      const term = JSON.parse(isoJsonLd(set, code))["@graph"].find((item: { "@type": string }) => item["@type"] === "DefinedTerm");
      expect(term.description).toBe(code.source_definition);
      expect(term.description).not.toContain(date);
    }
  });

  it("retains the original reserve wording while dating the separate regulatory context", () => {
    const set = isoCodeSet("billing-rate-identification")!;
    const code = isoCode(set, "rsrv")!;
    expect(code.source_definition).toContain("US banks must keep on deposit");
    const note = isoReadingNote(code.path)!;
    expect(note.paragraphs.join(" ")).toContain("26 March 2020");
    expect(note.sources?.some(source => new URL(source.url).hostname === "www.federalreserve.gov")).toBe(true);
    expect(isoIdentity(set, code).description).not.toContain("must keep on deposit");
  });

});


describe("clearing system reading distinctions", () => {
  it("preserves historical system identities without inventing replacement codes", () => {
    const set = isoCodeSet("cash-clearing-system")!;
    for (const [slug, date] of [["bof", "18 February 2008"], ["hrk", "30 December 2022"]]) {
      const code = isoCode(set, slug)!;
      const note = isoReadingNote(code.path)!;
      expect(note.paragraphs.join(" ")).toContain(date);
      expect(code.source_status).toBe("Registered");
      expect(code.replaced_by).toBeFalsy();
      expect(codeReplacement(set, code)).toBeUndefined();
      const term = JSON.parse(isoJsonLd(set, code))["@graph"].find((item: { "@type": string }) => item["@type"] === "DefinedTerm");
      expect(term.name).toBe(code.source_name);
      expect(term.description).toBe(code.source_definition);
    }
  });

  it("keeps an ambiguous geographic source name intact beneath a neutral display heading", () => {
    const set = isoCodeSet("clearing-system-identification")!;
    const code = isoCode(set, "ai")!;
    expect(code.source_name).toBe("AntiguaandBermudaClearingSystemID");
    expect(isoReadingNote(code.path)?.displayName).toBe("AI clearing system ID");
    const term = JSON.parse(isoJsonLd(set, code))["@graph"].find((item: { "@type": string }) => item["@type"] === "DefinedTerm");
    expect(term.name).toBe("Antiguaand Bermuda Clearing System ID");
    expect(term.description).toBe(code.source_definition);
    expect(isoReadingNote(code.path)?.paragraphs.join(" ")).toContain("confirm the intended clearing scheme");
  });
});
