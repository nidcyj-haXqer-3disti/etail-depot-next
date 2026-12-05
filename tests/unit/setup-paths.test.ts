import { describe, expect, it } from "vitest";
import { resolveSetupPath, setupHandoff, setupPlan, setupScenarios, type SetupResult } from "../../src/features/agents/setup-paths";
import { PUBLIC_CONTENT_PATHS } from "../../src/shared/site/public-page-inventory";

function outcome(path: string[]): SetupResult {
  const { node } = resolveSetupPath(path);
  expect(node.kind).toBe("result");
  if (node.kind !== "result") throw new Error("Expected a result");
  return node;
}

describe("merchant guidance decisions", () => {
  it("offers the same bounded switching plan directly and through each checkout route", () => {
    const direct = outcome(["switching"]);
    for (const platform of ["shopify", "woocommerce", "custom", "hosted", "manual"]) {
      expect(outcome(["setup", platform, "switching"])).toEqual(direct);
    }
    expect(direct.note).toContain("Do not assume saved cards or subscriptions transfer automatically");
    const path = resolveSetupPath(["switching"]);
    expect(path.selections).toHaveLength(1);
    expect(setupHandoff(path.selections, direct)).toContain("Switch payment providers");
  });
  it("distinguishes pending review from a new application and blocks setup without gateway access", () => {
    for (const platform of ["shopify", "woocommerce", "custom", "hosted", "manual"]) {
      expect(outcome(["setup", platform, "pending"]).action.href).toBe("/resources/merchant-account-setup#application-submitted");
      expect(outcome(["setup", platform, "planning"]).id).toBe(`application:${platform}`);
      expect(outcome(["setup", platform, "approved", "missing"]).action.href).toBe("/company/contact#integration");
      expect(outcome(["setup", platform, "switching"]).id).toBe("switching");
    }
  });
  it("does not give WordPress.com procedures to other hosts or a server integration to a merchant without one", () => {
    expect(outcome(["setup", "woocommerce", "approved", "ready", "other"]).id).toBe("woocommerce-other");
    expect(outcome(["setup", "woocommerce", "approved", "ready", "documented"]).id).toBe("woocommerce");
    expect(outcome(["setup", "custom", "approved", "ready", "yes"]).id).toBe("custom");
    expect(outcome(["setup", "custom", "approved", "ready", "no"]).id).toBe("hosted");
  });
  it("keeps a new domain, DBA and different legal entity distinct for existing merchants", () => {
    expect(outcome(["location", "domain", "existing"]).id).toBe("domain");
    expect(outcome(["location", "dba", "existing"]).action.href).toBe("/resources/merchant-account-setup#additional-mid");
    for (const choice of ["company", "unsure"]) expect(outcome(["location", choice, "existing"]).action.href).toBe("/company/contact#account-support");
  });
  it.each([
    ["domain", "existing", "domain"], ["dba", "existing", "dba"],
    ["company", "existing", "company"], ["unsure", "existing", "company"],
    ["domain", "planning", "store-planning"], ["dba", "planning", "store-planning"],
    ["company", "planning", "store-planning"], ["unsure", "planning", "store-planning"],
    ["domain", "pending", "pending"], ["dba", "pending", "pending"],
    ["company", "pending", "pending"], ["unsure", "pending", "pending"],
  ])("routes %s with %s account status to %s without losing the selected change", (change, status, expected) => {
    const before = resolveSetupPath(["location", change]);
    expect(before.node.kind).toBe("question");
    expect(before.node.id).toBe(`location-account:${change}`);
    const path = resolveSetupPath(["location", change, status]);
    if (path.node.kind !== "result") throw new Error("Expected an account plan");
    expect(path.node.id).toBe(expected);
    expect(path.validAnswers).toEqual(["location", change, status]);
    expect(path.selections).toHaveLength(3);
    expect(path.selections[1]).toEqual(before.selections[1]);
    const brief = setupHandoff(path.selections, path.node);
    for (const selection of path.selections) expect(brief).toContain(selection.answer);
    if (status === "planning") {
      expect(path.node.action.href).toBe("/use-cases/online-businesses#plan-your-store");
      expect(brief).not.toContain("+ Location");
      expect(brief).not.toContain("#account-support");
      expect(brief).toContain("Use the confirmed application route");
    }
    if (status === "pending") {
      expect(path.node.action.href).toBe("/resources/merchant-account-setup#application-submitted");
      expect(brief).toContain("You do not need another application just because review is still in progress");
      expect(brief).not.toContain("+ Location");
      expect(brief).not.toContain("Use the confirmed application route");
    }
  });
  it("stops old or invalid store choices at account status without assuming an existing account", () => {
    for (const change of ["domain", "dba", "company", "unsure"]) {
      for (const answers of [["location", change], ["location", change, "approved", "ready"], ["location", change, "dba"]]) {
        const path = resolveSetupPath(answers);
        expect(path.node.kind).toBe("question");
        expect(path.node.id).toBe(`location-account:${change}`);
        expect(path.validAnswers).toEqual(["location", change]);
      }
    }
  });
  it("routes an uncertain charge to original-attempt recovery instead of payout or retry guidance", () => {
    expect(outcome(["payment", "uncertain"]).action.href).toBe("/developers/api-reference#uncertain-result");
    expect(outcome(["payment", "payout"]).action.href).toBe("/services/payouts");
    expect(outcome(["payment", "refund"]).action.href).toBe("/services/refunds");
    expect(outcome(["payment", "dispute"]).action.href).toBe("/services/disputes");
    expect(outcome(["payment", "reports"]).action.href).toBe("/services/reconciliation");
  });
  it("terminates every available path with an existing public destination", () => {
    const terminal: string[][] = [];
    function visit(answers: string[]) {
      expect(answers.length).toBeLessThanOrEqual(5);
      const { node } = resolveSetupPath(answers);
      if (node.kind === "question") {
        expect(new Set(node.choices.map(choice => choice.id)).size).toBe(node.choices.length);
        for (const choice of node.choices) visit([...answers, choice.id]);
      } else {
        terminal.push(answers);
        for (const link of [node.action, node.reference]) {
          expect(PUBLIC_CONTENT_PATHS).toContain(link.href.split("#")[0]);
          expect(link.href).not.toContain("?");
        }
      }
    }
    visit([]);
    expect(new Set(terminal.map(path => path[0]))).toEqual(new Set(["switching", "location", "setup", "payment", "software"]));
  });
  it("does not interpret arbitrary input or keep stale downstream choices", () => {
    const r = resolveSetupPath(["setup", "shopify", "<script>", "ready"]);
    expect(r.validAnswers).toEqual(["setup", "shopify"]);
    expect(r.selections).toHaveLength(2);
    expect(r.node.id).toBe("approval:shopify");
    expect(resolveSetupPath(["payment", "uncertain", "ignored"]).selections).toHaveLength(2);
    expect(resolveSetupPath([]).node.id).toBe("start");
  });
  it("builds a portable planning brief from only the selected categories and approved public sources", () => {
    const r=resolveSetupPath(["setup", "woocommerce", "approved", "ready", "other"]);
    if(r.node.kind !== "result") throw new Error("No handoff");
    const brief=setupHandoff(r.selections,r.node);
    expect(brief).toContain("Another host or plugin");
    expect(brief).toContain("not a verification of my account");
    expect(brief).toContain("https://etaildepot.com/resources/woocommerce-gateway-integration#before-you-start");
    expect(brief).toContain("does not authorize signing in");
    expect(brief).not.toMatch(/merchantapp\.io|calendly\.com|localhost|\.local\//);
  });
  it("separates authorized manual entry from a customer hosted checkout", () => {
    const manual=outcome(["setup","manual","approved","ready"]);
    expect(manual.id).toBe("manual");
    expect(manual.action.href).toBe("/developers/developer-tools#payment-requests");
    expect(manual.body).toContain("permitted payment types and your user permissions");
    expect(manual.note).toContain("does not require a Unified Checkout website integration");
    const hosted = outcome(["setup","hosted","approved","ready"]);
    expect(hosted.id).toBe("hosted");
    expect(hosted.action.href).toBe("/resources/no-coding-integration#open-business-center");
    expect(hosted.note).toContain("Confirm Pay by Link activation");
  });
  it("does not route a software seller into an assumed multi-merchant or funds-control arrangement", () => {
    const own=outcome(["software","own"]);
    expect(own.action.href).toBe("/resources/merchant-account-setup");
    expect(own.note).toContain("does not automatically cover sales");
    expect(outcome(["software","merchants"]).action.href).toBe("/use-cases/software-platforms/payment-models");
    expect(outcome(["software","marketplace"]).note).toContain("separately approved structure");
    expect(outcome(["software","unsure"]).id).toBe("platform-role");
  });
  it("directs payment support details to the approved channel instead of an AI chat", () => {
    const resolved=resolveSetupPath(["payment","uncertain"]);
    if(resolved.node.kind !== "result") throw new Error("No handoff");
    const brief=setupHandoff(resolved.selections,resolved.node);
    expect(brief).toContain("My Trolleys next step brief");
    expect(brief).toContain("For merchant support:");
    expect(brief).toContain("date or reporting period with time zone");
    expect(brief).toContain("approved support channel");
    expect(brief).toContain("Do not add them to a public issue or AI chat");
    expect(brief).not.toContain("For my web team or AI assistant");
  });

});

describe("source-backed task plans", () => {
  it("every reachable situation has bounded, uniquely identified steps and registered sources", () => {
    const scenarios = setupScenarios();
    expect(scenarios).toHaveLength(49);
    expect(new Set(scenarios.map(item => item.result.id)).size).toBe(27);
    for (const {result, selections} of scenarios) {
      const plan = setupPlan(result);
      expect(plan.steps.length).toBeGreaterThanOrEqual(2);
      expect(plan.steps.length).toBeLessThanOrEqual(4);
      expect(new Set(plan.steps.map(step => step.id)).size).toBe(plan.steps.length);
      for (const step of plan.steps) {
        expect(PUBLIC_CONTENT_PATHS).toContain(step.source.href.split("#")[0]);
        expect(step.source.href).toMatch(/^\/[a-z][^?]*$/);
        expect(step.owner.length).toBeGreaterThan(3);
        expect(step.complete.length).toBeGreaterThan(15);
        expect(setupHandoff(selections, result)).toContain(`Source: https://etaildepot.com${step.source.href}`);
      }
    }
  });
  it("gates capabilities and preserves the original payment investigation", () => {
    const hosted = setupPlan(outcome(["setup","custom","approved","ready","no"])).steps;
    expect(hosted[0].complete).toContain("provider has confirmed");
    expect(hosted[1].condition).toContain("only after the provider confirms access");
    const uncertain = setupPlan(outcome(["payment","uncertain"])).steps;
    expect(uncertain[0].action).toContain("Prevent another submission");
    expect(uncertain.at(-1)?.condition).toContain("waits for the original outcome");
    const dba = setupPlan(outcome(["location","dba","existing"])).steps;
    expect(dba.at(-1)?.condition).toContain("does not activate");
    const other = setupPlan(outcome(["setup","woocommerce","approved","ready","other"])).steps;
    expect(other.at(-1)?.condition).toContain("Do not copy WordPress.com server paths");
  });
  it("reviews provider fit before migration obligations without dropping the transition safeguards", () => {
    const plan = setupPlan(outcome(["switching"])).steps;
    expect(plan).toHaveLength(4);
    expect(plan[0].title).toBe("Confirm what should improve");
    expect(plan[0].source.href).toBe("/use-cases/switch-merchant-services#service-section-1");
    expect(plan[1].action).toContain("notice obligations");
    expect(plan[2].condition).toContain("saved payment details transfer");
    expect(plan[3].condition).toContain("Close the previous account only under the agreed plan");
  });
  it("prepares account discussions without asking an assistant to receive private records", () => {
    for (const answers of [["switching"], ["location", "domain", "existing"], ["location", "dba", "existing"], ["location", "company", "existing"], ["location", "unsure", "planning"]]) {
      const path = resolveSetupPath(answers);
      if (path.node.kind !== "result") throw new Error("Expected an account plan");
      const brief = setupHandoff(path.selections, path.node);
      expect(brief).toContain("For the account discussion:");
      expect(brief).toContain("planned launch");
      expect(brief).toContain("Confirm who will connect checkout");
      expect(brief).toContain("Keep statements, contracts and account records in the approved support channel");
      expect(brief).not.toContain("For my web team or AI assistant");
      expect(brief).not.toMatch(/merchantapp\.io|calendly\.com|localhost|\.local\//);
    }
  });
  it("binds a saved plan reference to the instructions without implying verified completion", () => {
    const result = outcome(["payment","uncertain"]);
    expect(setupPlan(result).reference).toBe(setupPlan({...result}).reference);
    expect(setupPlan({...result, note: result.note + " Updated."}).reference).not.toBe(setupPlan(result).reference);
    expect(setupHandoff([],result)).toContain("first unfinished step");
    expect(setupHandoff([],result)).toContain("not account readiness");
    expect(() => setupPlan({...result,id:"future-result"})).toThrow(/No task plan/);
  });
  it("consolidates only equivalent application plans in the static reference", () => {
    const applications = setupScenarios().filter(item => item.result.id.startsWith("application:"));
    for (const item of applications) expect(setupPlan(item.result).steps).toEqual(setupPlan(applications[0].result).steps);
  });
});


it("keeps the owner and prerequisites before credential or live payment work", () => {
  const shopify = outcome(["setup", "shopify", "approved", "ready"]);
  expect(shopify.owner).toBe("Shopify store owner");
  const woo = setupPlan(outcome(["setup", "woocommerce", "approved", "ready", "documented"])).steps;
  expect(woo[0].condition).toMatch(/Unified Checkout readiness.*SFTP/);
  expect(woo.find(step => step.id === "plugin-settings")?.action).toContain("Enable Response MLE");
  const custom = setupPlan(outcome(["setup", "custom", "approved", "ready", "yes"])).steps;
  expect(custom[0].condition).toMatch(/enabled.*sandbox.*separate authorization/);
  expect(custom[1].action).toContain("verify the checkout session");
  const payout = setupPlan(outcome(["payment", "payout"])).steps;
  expect(payout[1].action).toContain("credit posted by the receiving bank");
  const reports = setupPlan(outcome(["payment", "reports"])).steps;
  expect(reports.map(step => step.action).join(" ")).not.toContain("bank credit");
});
