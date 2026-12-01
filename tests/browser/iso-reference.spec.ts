import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const origin = "https://etaildepot.com";

test("Guides opens both ISO collections, preserves exact code identity and returns through breadcrumbs", async ({ page }) => {
  for (const [collection, table, code, identity] of [
    ["iso-20022", "payment-transaction-status", "acsp", "ExternalPaymentTransactionStatus1Code"],
    ["iso-8583", "fields", "39", "default_ascii"],
  ]) {
    await page.goto("/resources/guides");
    const collectionPath = `/resources/guides/${collection}`;
    const tablePath = `${collectionPath}/${table}`;
    const codePath = `${tablePath}/${code}`;
    await page.locator(`.standards-collections a[href="${collectionPath}"]`).click();
    await expect(page).toHaveURL(new URL(page.url()).origin + collectionPath);
    await page.locator(`main a[href="${tablePath}"]`).click();
    await page.getByRole("cell").locator(`a[href="${codePath}"]`).click();
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", origin + codePath);
    await expect(page.getByRole("heading", {level:1})).toContainText(code.toUpperCase());
    await expect(page.getByRole("complementary")).toContainText(identity);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
    const graph = JSON.parse(await page.locator('script[type="application/ld+json"]').innerText())["@graph"];
    expect(graph.find((item: {"@type":string}) => item["@type"] === "WebPage").url).toBe(origin + codePath);
    const breadcrumb = page.getByRole("navigation", {name:"Breadcrumb", exact:true});
    await expect(breadcrumb.locator('[aria-current="page"]')).toHaveText(code.toUpperCase());
    await breadcrumb.locator(`a[href="${tablePath}"]`).click();
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", origin + tablePath);
    await page.goBack();
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", origin + codePath);
    await breadcrumb.getByRole("link", {name:"Payment code reference", exact:true}).click();
    await expect(page.getByRole("heading", {level:1})).toHaveText("Payment code reference");
  }
});

test("implementation source limits and attribution stay visible; old code tables are unavailable", async ({ page, request }) => {
  await page.goto("/resources/guides/iso-8583/messages/2100");
  await page.locator(".reference-notes summary").click();
  await expect(page.locator(".reference-notes")).toContainText("2007");
  await expect(page.locator(".reference-notes")).toContainText("2003");
  const sources=page.getByRole("complementary",{name:"Reference scope and sources"});
  await expect(sources.getByRole("link",{name:/Moov message type reference/})).toHaveAttribute("href", /^https:\/\/github.com\/moov-io\/iso8583\/blob\/[a-f0-9]{40}\//);
  for(const href of ["/licenses/moov-iso8583-Apache-2.0.txt","/licenses/pyiso8583-MIT.txt","/licenses/iso8583-reference-NOTICE.txt"]) expect((await request.get(href)).status()).toBe(200);
  await page.goto("/resources/guides/iso-8583/fields/39");
  await expect(page.locator("#purpose")).toContainText("not the meaning of every response value");
  await expect(page.locator("#profile-comparison")).toContainText("Exactly 2 bytes");
  for(const suffix of ["messages/2100","message-reason-codes/4594","action-codes/0002","action-codes/9126"]) {
    const response=await request.get("/resources/guides/iso-8583/2023/"+suffix);
    expect(response.status()).toBe(404); expect(response.headers()["x-robots-tag"]).toContain("noindex");
  }
});

test("long source message names wrap on narrow screens without changing their text", async ({ browser, baseURL }) => {
  for (const javaScriptEnabled of [true, false]) {
    const context = await browser.newContext({ baseURL, javaScriptEnabled, viewport: { width: 320, height: 900 } });
    try {
      const page = await context.newPage();
      await page.goto("/resources/guides/iso-20022/accepted-reason");
      await expect(page.locator("#reading-notes")).toContainText("StandingSettlementInstructionStatusAdviceV01 (reda.058.001.01)");
      for (const width of [320, 390]) {
        await page.setViewportSize({ width, height: 900 });
        await expect.poll(() => page.evaluate(() => Math.max(document.body.scrollWidth, document.documentElement.scrollWidth) - innerWidth)).toBeLessThanOrEqual(1);
      }
    } finally { await context.close(); }
  }
});

test("replacement and shared-code meanings keep the correct ISO 20022 set", async ({ page }) => {
  await page.goto("/resources/guides/iso-20022/cash-clearing-system/cad");
  await expect(page.locator("#source-notes")).toContainText("Do not use.");
  await expect(page.getByRole("complementary")).toContainText("Registered");
  await page.locator('#source-replacement a[href="/resources/guides/iso-20022/cash-clearing-system/lvt"]').click();
  await expect(page.getByRole("heading", {level:1})).toContainText("LVT");
  await page.goto("/resources/guides/iso-20022/payment-transaction-status/acsp");
  const otherSets = page.locator("#other-code-sets details");
  await otherSets.locator("summary").click();
  await otherSets.locator('a[href="/resources/guides/iso-20022/payment-group-status/acsp"]').click();
  await expect(page.getByRole("complementary")).toContainText("ExternalPaymentGroupStatus1Code");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", origin + "/resources/guides/iso-20022/payment-group-status/acsp");
});

for (const [interaction, reducedMotion] of [["keyboard", "no-preference"], ["pointer", "reduce"]] as const) {
  test(`both ISO collections and source disclosures work without JavaScript using ${interaction}`, async ({ browser, baseURL, viewport }) => {
  // Cover native keyboard navigation with normal motion, and stable pointer actions
  // with reduced motion (the same mode used by the other no-script journeys).
  const context = await browser.newContext({baseURL, viewport, javaScriptEnabled:false, reducedMotion});
  try {
    const page = await context.newPage();
    await page.goto("/resources/guides");
    await page.locator('.standards-collections a[href="/resources/guides/iso-20022"]').click();
    await page.locator('main a[href="/resources/guides/iso-20022/payment-transaction-status"]').click();
    const messages = page.locator("#message-usage details");
    await messages.locator("summary").focus(); await page.keyboard.press("Enter");
    await expect(messages).toHaveAttribute("open", "");
    await expect(messages.locator("li").first()).toBeVisible();
    const status = page.getByRole("cell").getByRole("link", {name:"ACSP", exact:true});
    if (interaction === "keyboard") { await status.focus(); await page.keyboard.press("Enter"); }
    else await status.click();
    await expect(page.locator("#definition")).toBeVisible();
    await page.getByRole("navigation", {name:"Breadcrumb"}).getByRole("link", {name:"Payment code reference", exact:true}).click();
    await page.locator('.standards-collections a[href="/resources/guides/iso-8583"]').click();
    await page.locator('main a[href="/resources/guides/iso-8583/messages"]').click();
    const message = page.getByRole("cell").getByRole("link", {name:"2100", exact:true});
    if (interaction === "keyboard") { await message.focus(); await page.keyboard.press("Enter"); }
    else await message.click();
    await expect(page.locator("#message-digits")).toContainText("2003");
    await page.locator(".reference-notes summary").click();
    await expect(page.locator(".reference-notes")).toContainText("2023");
    await expect(page.locator("form, input, textarea, iframe")).toHaveCount(0);
    expect(await context.cookies()).toEqual([]);
  } finally { await context.close(); }
});
}


test("long reference directories retain keyboard jumps without JavaScript and keep their destination clear", async ({ browser, baseURL, viewport }) => {
  const context = await browser.newContext({ baseURL, viewport, javaScriptEnabled: false, reducedMotion: "reduce" });
  try {
    const page = await context.newPage();
    for (const [path, label, minimumRows] of [
      ["/resources/guides/iso-20022/purpose", "Codes by first character", 366],
      ["/resources/guides/iso-8583/fields", "Field groups", 97],
    ] as const) {
      await page.goto(path);
      await expect(page.locator(".sr-table tbody tr")).toHaveCount(minimumRows);
      await page.evaluate(() => window.scrollTo(0, 1800));
      const index = page.locator(".reference-index");
      const initial = await index.boundingBox();
      expect(initial).not.toBeNull();
      expect(initial!.y).toBeGreaterThanOrEqual(0);
      expect(initial!.y).toBeLessThan(2);
      const finalJump = page.getByRole("navigation", { name: label, exact: true }).getByRole("link").last();
      const href = await finalJump.getAttribute("href");
      await finalJump.focus();
      await expect(finalJump).toBeFocused();
      await page.keyboard.press("Enter");
      await expect(page).toHaveURL(new RegExp(`${href}$`));
      const target = await page.locator(href!).boundingBox();
      const bar = await index.boundingBox();
      expect(target).not.toBeNull();
      expect(bar).not.toBeNull();
      expect(target!.y).toBeGreaterThanOrEqual(bar!.y + bar!.height);
      expect(target!.y).toBeLessThan(180);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      await index.getByRole("link", { name: "Sources", exact: true }).click();
      await expect(page).toHaveURL(/#reference-source$/);
      await expect(page.getByRole("complementary")).toBeInViewport();
      await page.goBack();
      await expect(page).toHaveURL(new RegExp(`${href}$`));
      await index.getByRole("link", { name: "Top", exact: true }).click();
      await expect(page.getByRole("heading", { level: 1 })).toBeInViewport();
    }
    await page.setViewportSize({ width: 740, height: 400 });
    await page.goto("/resources/guides/iso-20022/purpose");
    await page.evaluate(() => window.scrollTo(0, 1800));
    expect(await page.locator(".reference-index").evaluate(element => getComputedStyle(element).position)).toBe("static");
  } finally { await context.close(); }
});


test("reference filters keep code identity, source context and ordinary links", async ({ page, context }) => {
  for (const [path, label, code, noun] of [
    ["/resources/guides/iso-20022/purpose", "Filter this code set", "SALA", "codes"],
    ["/resources/guides/iso-8583/fields", "Filter data fields", "39", "fields"],
    ["/resources/guides/iso-8583/messages", "Filter message types", "2100", "message types"],
  ]) {
    await page.goto(path);
    const total = await page.locator(".sr-table tbody tr").count();
    const input = page.getByRole("searchbox", { name: label });
    await input.fill("  " + code.toLowerCase() + "  ");
    await expect(page.getByRole("status")).toHaveText(`1 of ${total} ${noun}`);
    await expect(page.locator(".sr-table tbody tr:visible")).toHaveCount(1);
    await expect(page.getByRole("cell").getByRole("link", { name: code, exact: true })).toBeVisible();
    await expect(page.getByRole("complementary")).toBeVisible();
    await expect(page).toHaveURL(new RegExp(path + "$"));
    await input.fill("zznoentryexists");
    await expect(page.locator(".sr-table tbody tr:visible")).toHaveCount(0);
    await expect(page.getByText("No matching entries. Try another code or clear the filter.")).toBeVisible();
    await page.getByRole("button", { name: "Clear", exact: true }).click();
    await expect(input).toBeFocused();
    await expect(page.locator(".sr-table tbody tr:visible")).toHaveCount(total);
    await input.fill(code); await input.press("Escape");
    await expect(input).toHaveValue("");
    await expect(page.getByRole("status")).toHaveText(`All ${total} ${noun}`);
    const result = await new AxeBuilder({page}).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
    expect(result.violations.map(v => v.id)).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    expect(await page.evaluate(() => localStorage.length + sessionStorage.length)).toBe(0);
  }
  expect(await context.cookies()).toEqual([]);
});

test("filtering by meaning preserves definitions and alphabet navigation", async ({ page, request }) => {
  const response = await request.get("/resources/guides/iso-20022/purpose");
  expect(await response.text()).toContain('/resources/guides/iso-20022/purpose/sala');
  await page.goto("/resources/guides/iso-20022/purpose");
  const filter = page.getByRole("searchbox", { name: "Filter this code set" });
  await filter.fill("salary");
  await expect(page.locator("#code-sala")).toBeVisible();
  await page.locator("#code-sala summary").focus(); await page.keyboard.press("Enter");
  await expect(page.locator("#code-sala details p")).toBeVisible();
  await filter.fill("noentryhere");
  const jump = page.getByRole("navigation", {name:"Codes by first character"}).getByRole("link", {name:"S", exact:true});
  const href = await jump.getAttribute("href");
  await jump.click();
  await expect(filter).toHaveValue("");
  await expect(page.locator(href!)).toBeInViewport();
  await page.locator('#code-sala a').click();
  await expect(page).toHaveURL(/purpose\/sala$/);
  await expect(page.locator("#definition")).toContainText("Transaction is the payment of salaries.");
});

test("reference entries and definitions remain complete without JavaScript", async ({ browser, baseURL, viewport }) => {
  const context = await browser.newContext({baseURL,viewport,javaScriptEnabled:false,reducedMotion:"reduce"});
  try {
    const page = await context.newPage();
    await page.goto("/resources/guides/iso-20022/purpose");
    await expect(page.getByRole("searchbox")).toHaveCount(0);
    await expect(page.locator(".sr-table tbody tr")).toHaveCount(366);
    await page.locator("#code-sala summary").focus(); await page.keyboard.press("Enter");
    await expect(page.locator("#code-sala details p")).toBeVisible();
    await page.locator("#code-sala a").click();
    await expect(page.locator("#definition")).toBeVisible();
    await page.goto("/resources/guides/iso-8583/fields");
    await expect(page.getByRole("searchbox")).toHaveCount(0);
    await expect(page.locator(".sr-table tbody tr:visible")).toHaveCount(97);
  } finally { await context.close(); }
});


test("reading notes preserve source identity and follow a meaningful comparison without JavaScript", async ({ browser, baseURL, viewport }) => {
  const context = await browser.newContext({ baseURL, viewport, javaScriptEnabled: false });
  try {
    const page = await context.newPage();
    await page.goto("/resources/guides/iso-20022/accepted-reason/nstp");
    await expect(page.locator("#definition")).toContainText("had to be processed manually");
    await expect(page.locator("#reading-notes")).toContainText("Reading notes by Etail Depot");
    await expect(page.locator("#reading-notes")).toContainText("not present them as stages");
    const comparison = page.locator('#reading-notes a[href$="/smpg"]');
    await comparison.focus();
    await page.keyboard.press("Enter");
    await expect(page.locator("#definition")).toContainText("does not comply with the market practice rule");
    await expect(page.locator("#reference-source")).toContainText("MarketPracticeRuleDiscrepency");
    await page.goto("/resources/guides/iso-20022/authority-identification/cacs");
    await expect(page.locator("#reading-notes")).toContainText("30 March 2023");
    await expect(page.locator('#reading-notes a[href*="gazette.gc.ca"]')).toBeVisible();
    await expect(page.locator("#reference-source")).toContainText("Registered");
    await expect(page.locator("#definition")).not.toContainText("dissolved");
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  } finally { await context.close(); }
});

test("balance orientation retains the complete published table and accessible reading order", async ({ page }) => {
  await page.goto("/resources/guides/iso-20022/balance-type");
  await expect(page.locator("#reading-notes")).toContainText("reporting point");
  await expect(page.locator("#registered-codes tbody tr")).toHaveCount(10);
  await page.locator('#reading-notes a[href$="/fwav"]').click();
  await expect(page.locator("#reading-notes")).toContainText("specified forward date");
  await expect(page.locator("#definition")).toContainText("date specified");
  const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
  expect(result.violations.map(v => v.id)).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});


test("billing comparisons remain usable without JavaScript and distinguish cancellation from completion", async ({ browser, baseURL, viewport }) => {
  const context = await browser.newContext({ baseURL, viewport, javaScriptEnabled: false });
  try {
    const page = await context.newPage();
    await page.goto("/resources/guides/iso-20022/billing-compensation-type/sccp");
    await expect(page.locator("#reading-notes")).toContainText("excludes tax");
    const comparison = page.locator('#reading-notes a[href$="/ctnd"]');
    await comparison.focus();
    await page.keyboard.press("Enter");
    await expect(page.locator("#definition")).toContainText("after all adjustments and deductions");
    await expect(page.locator("#reading-notes")).toContainText("including both service charges and taxes");
    await page.goto("/resources/guides/iso-20022/cancellation-reason/ac02");
    await expect(page.locator("#definition")).toContainText("Debtor account number invalid or missing.");
    await expect(page.locator("#reading-notes")).toContainText("does not confirm");
    await page.locator('#reading-notes a[href$="/ac03"]').click();
    await expect(page.locator("#definition")).toContainText("Wrong account number");
  } finally { await context.close(); }
});

test("historical benchmark context stays readable with the published record", async ({ page }) => {
  await page.goto("/resources/guides/iso-20022/benchmark-curve-name/etio");
  await expect(page.locator("#reading-notes")).toContainText("30 December 2024");
  await expect(page.locator('#reading-notes a[href^="https://www.jbatibor.or.jp/"]').first()).toBeVisible();
  await expect(page.locator("#definition")).not.toContainText("ceased");
  await expect(page.locator("#reference-source")).toContainText("Registered");
  const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
  expect(result.violations.map(v => v.id)).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});


test("cancellation handling and system acronym comparisons work without JavaScript", async ({ browser, baseURL, viewport }) => {
  const context = await browser.newContext({ baseURL, viewport, javaScriptEnabled: false });
  try {
    const page = await context.newPage();
    await page.goto("/resources/guides/iso-20022/cancellation-reason/nfna");
    await expect(page.locator("#reading-notes")).toContainText("requires agreement between the banks and the market infrastructure");
    const comparison = page.locator('#reading-notes a[href$="/syad"]');
    await comparison.focus();
    await page.keyboard.press("Enter");
    await expect(page.locator("#definition")).toContainText("System Member to Settlement System Administrator");
    await expect(page.locator("#reading-notes")).toContainText("does not prove");
    await page.goto("/resources/guides/iso-20022/cash-clearing-system/tch");
    await expect(page.locator("#reading-notes")).toContainText("GermanyRTGSPlus");
    await page.locator('#reading-notes a[href$="/rtp"]').click();
    await expect(page.locator("#reference-source")).toContainText("GermanyRTGSPlus");
    await expect(page.locator("#definition")).toContainText("DE (Germany)");
  } finally { await context.close(); }
});

test("clearing identifier context preserves searchable source records and readable ambiguity", async ({ page }) => {
  await page.goto("/resources/guides/iso-20022/clearing-system-identification");
  await expect(page.locator("#reading-notes")).toContainText("nine digit routing number");
  const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
  expect(result.violations.map(v => v.id)).toEqual([]);
  await page.getByRole("searchbox", { name: "Filter this code set" }).fill("Antigua");
  await expect(page.locator("#code-ai")).toBeVisible();
  await page.locator("#code-ai a").click();
  await expect(page.getByRole("heading", { level: 1 })).toContainText("AI clearing system ID");
  await expect(page.locator("#definition")).toContainText("Antigua and Bermuda");
  await expect(page.locator("#reference-source")).toContainText("AntiguaandBermudaClearingSystemID");
  await expect(page.locator("#reading-notes")).toContainText("confirm the intended clearing scheme");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test("participant, settlement account and branch comparisons retain distinct source records without JavaScript", async ({ browser, baseURL, viewport }) => {
  const context = await browser.newContext({ baseURL, viewport, javaScriptEnabled: false });
  try {
    const page = await context.newPage();
    const base = "/resources/guides/iso-20022/clearing-system-identification/";
    for (const [from, to, sourceDefinition, targetDefinition] of [
      ["muppa", "mupac", "MACSS participant identification code used in Mauritus.", "MACSS settlement account used in Mauritius."],
      ["nzrsa", "nzncc", "RTGS settlement account used in New Zealand.", "Bank Branch code used in New Zealand."],
    ]) {
      await page.goto(base + from);
      await expect(page.locator("#definition p")).toHaveText(sourceDefinition);
      await expect(page.getByRole("complementary")).toContainText("ExternalClearingSystemIdentification1Code");
      const comparison = page.locator(`#reading-notes a[href="${base + to}"]`);
      await comparison.focus();
      await page.keyboard.press("Enter");
      await expect(page).toHaveURL(new URL(page.url()).origin + base + to);
      await expect(page.locator("#definition p")).toHaveText(targetDefinition);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", origin + base + to);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      await page.goBack();
      await expect(page.locator("#definition p")).toHaveText(sourceDefinition);
    }
  } finally { await context.close(); }
});


test("source details stay optional and accessible across both reference families without JavaScript", async ({ browser, baseURL, viewport }) => {
  test.setTimeout(60_000);
  const context = await browser.newContext({ baseURL, viewport, javaScriptEnabled: false, reducedMotion: "reduce" });
  try {
    const page = await context.newPage();
    for (const [path, source, detail] of [
      ["iso-20022", "ISO 20022 external code sets", "2Q2026_externalcodesets_v3.xlsx"],
      ["iso-20022/account-identification", "ISO 20022 external code sets", "CodeSetsDefinition!A3:C3"],
      ["iso-20022/payment-transaction-status/acsp", "ISO 20022 external code sets", "Source last updated"],
      ["iso-20022/cash-clearing-system", "ISO 20022 external code sets", "AllCodeSets!A389:N389"],
      ["iso-8583", "Moov message type reference", "5972bcd0d8af54abe97ba06e77de23fb6d0e499a"],
      ["iso-8583/messages", "Moov message type reference", "5972bcd0d8af54abe97ba06e77de23fb6d0e499a"],
      ["iso-8583/messages/2100", "Moov message type reference", "5972bcd0d8af54abe97ba06e77de23fb6d0e499a"],
      ["iso-8583/fields", "pyiso8583", "3842ba80c578f557625fc78a5b7ef18d30824e62"],
      ["iso-8583/fields/39", "pyiso8583", "3842ba80c578f557625fc78a5b7ef18d30824e62"],
      ["iso-8583/encoding", "pyiso8583", "3842ba80c578f557625fc78a5b7ef18d30824e62"],
    ]) {
      await page.goto(`/resources/guides/${path}#reference-source`);
      const panel = page.locator("#reference-source");
      const disclosure = panel.locator("details");
      const summary = disclosure.locator("summary");
      await expect(panel).toBeInViewport();
      await expect(panel.getByRole("link", { name: new RegExp(source) }).first()).toBeVisible();
      await expect(summary).toHaveText("Source details");
      await expect(disclosure).not.toHaveAttribute("open");
      await expect(disclosure.getByText(detail, { exact: false }).first()).toBeHidden();
      if (path.startsWith("iso-8583")) {
        await expect(panel.getByText("Independent implementation guidance.", { exact: false })).toBeVisible();
        for (const link of await panel.locator('a[href^="/licenses/"]').all()) await expect(link).toBeVisible();
      } else {
        await expect(panel.getByText("August 2026 (v3)", { exact: true })).toBeVisible();
        await expect(panel.getByText("Independent reference by Etail Depot.", { exact: false })).toBeVisible();
      }
      await summary.focus();
      await page.keyboard.press("Enter");
      await expect(disclosure).toHaveAttribute("open", "");
      await expect(disclosure.getByText(detail, { exact: false }).first()).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      await summary.click();
      await expect(disclosure).not.toHaveAttribute("open");
      await expect(disclosure.getByText(detail, { exact: false }).first()).toBeHidden();
      if (path === "iso-20022/cash-clearing-system") {
        await expect(page.locator("#source-history")).toContainText("Singapore SCRIPS");
        await expect(page.locator("#source-history")).not.toContainText("AllCodeSets!");
      }
    }
  } finally { await context.close(); }
});


test("source panels preserve readable link spacing and accessible disclosures at narrow and wide widths", async ({ page }) => {
  test.setTimeout(60_000);
  for (const width of [320, 768, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    for (const path of ["iso-20022/payment-transaction-status/acsp", "iso-8583", "iso-8583/fields/39"]) {
      await page.goto(`/resources/guides/${path}#reference-source`);
      const panel = page.locator("#reference-source");
      const summary = panel.locator("summary");
      expect((await summary.boundingBox())!.height).toBeGreaterThanOrEqual(44);
      if (path.startsWith("iso-8583")) {
        for (const group of await panel.locator(".sr-source").all()) {
          // Read both rectangles in one frame while hash navigation may still scroll.
          const gap = await group.evaluate(element => {
            const [source, licence] = element.querySelectorAll(":scope > a");
            return licence.getBoundingClientRect().top - source.getBoundingClientRect().bottom;
          });
          expect(gap).toBeGreaterThanOrEqual(-1);
        }
      }
      await summary.click();
      await expect(panel.locator("details")).toHaveAttribute("open", "");
      const result = await new AxeBuilder({ page }).include("#reference-source").withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
      expect(result.violations.map(v => v.id)).toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    }
  }
});
