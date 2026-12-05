import { expect, test, type Locator, type Page } from "@playwright/test";
import { readFile } from "node:fs/promises";
import { setupPlan, setupScenarios } from "../../src/features/agents/setup-paths";
import { fileURLToPath } from "node:url";
import { loadGuidanceMap } from "../../tools/review-guidance";

const start = ["Start or connect checkout", "WooCommerce"];
const approved = [...start, "My account is approved", "Yes, the details match and I can sign in"];
const scenarios = [
  {
    name: "enabled hosted checkout uses the illustrated no-code guide and verified records",
    choices: ["Start or connect checkout", "A payment link or QR code", "My account is approved", "Yes, the details match and I can sign in"],
    brief: ["Confirm Pay by Link activation", "Max Quantity per order and Expiration Quantity across orders are different limits", "Authorization alone does not confirm settlement or a bank deposit"],
    link: "Open No-code integration", href: "/resources/no-coding-integration#open-business-center",
    section: "#open-business-center", guide: ["Organization ID", "Manage Links", "Ask Trolleys to check access and activation"],
  },
  {
    name: "a prospective merchant plans the store accounts before an application",
    choices: ["Add a store or DBA", "A new DBA under the same legal company", "I am new to Trolleys and have not applied"],
    brief: ["Plan the merchant accounts for your stores", "Use the confirmed application route", "For the account discussion:"],
    link: "Plan your store setup", href: "/use-cases/online-businesses#plan-your-store",
    section: "#plan-your-store", guide: ["New to Trolleys?", "Existing Trolleys merchants can use + Location", "different legal company needs an account review"],
  },
  {
    name: "a proposed store under review stays with its existing application",
    choices: ["Add a store or DBA", "Another website for the same DBA", "An application for this store or change is under review"],
    brief: ["Follow your existing application’s review", "You do not need another application just because review is still in progress"],
    link: "Check what happens after submission", href: "/resources/merchant-account-setup#application-submitted",
    section: "#application-submitted", guide: ["business day", "review"],
  },
  {
    name: "provider switching is directly available without implying approval",
    choices: ["Switch payment providers"],
    brief: ["Approval and data portability need confirmation", "Do not assume saved cards or subscriptions transfer automatically"],
    link: "Plan a provider change", href: "/use-cases/switch-merchant-services",
    section: "#service-section-3", guide: ["do not move automatically", "previous provider’s terms still apply"],
  },
  {
    name: "pending review stays with the existing application",
    choices: [...start, "My application is under review"],
    brief: ["Submitting an application does not confirm approval", "do not need another application"],
    link: "Check what happens after submission", href: "/resources/merchant-account-setup#application-submitted",
    section: "#application-submitted", guide: ["Wait for account approval", "confirmation that your payment setup is ready", "same email"],
  },
  {
    name: "approved account with missing access uses the correct portal credentials",
    choices: [...start, "My account is approved", "The email or access is missing, or I’m unsure"],
    brief: ["processing MID and gateway account pairing", "Back Office login and Cybersource gateway login are different"],
    link: "Which portal should I use?", href: "/developers/getting-started#portal-access",
    section: "#portal-access", guide: ["Back Office", "Business Center"],
  },
  {
    name: "documented WooCommerce setup keeps uploaded certificate and passwords distinct",
    choices: [...approved, "WordPress.com with Visa Acceptance Solutions (without SMB)"],
    brief: ["REST Key ID and Shared Secret are settings values", "without SMB", "certificate password is different from the SFTP password"],
    link: "Where each credential goes", href: "/resources/woocommerce-gateway-integration#enter-credentials",
    section: "#enter-credentials", guide: ["There is no second upload here", "full server path", "not your WordPress or SFTP password"],
  },
  {
    name: "another host or plugin requires matching instructions first",
    choices: [...approved, "Another host or plugin, or I’m not sure"],
    brief: ["exact plugin name and version", "do not apply to every host or plugin", "Do not upload a private certificate to the Media Library"],
    link: "Check the guide’s prerequisites", href: "/resources/woocommerce-gateway-integration#before-you-start",
    section: "#before-you-start", guide: ["WordPress.com", "certificate path depend on your host", "Ask Trolleys for the right setup"],
  },
  {
    name: "another website for the same DBA requires account and domain confirmation",
    choices: ["Add a store or DBA", "Another website for the same DBA", "I already have a Trolleys merchant account"],
    brief: ["does not automatically require another MID", "Do not submit an additional location application solely because a domain changed"],
    link: "Review another storefront under one account", href: "/company/blog/add-storefront-domain-payment-account",
    section: "#same-owner", guide: ["same legal seller", "additional domain should be recorded", "A working connection does not establish that the new website is approved"],
  },
  {
    name: "a new DBA under the same company still needs its own approval",
    choices: ["Add a store or DBA", "A new DBA under the same legal company", "I already have a Trolleys merchant account"],
    brief: ["Keep the same legal company name", "additional MID is approved", "does not activate processing immediately"],
    link: "Follow the additional DBA steps", href: "/resources/merchant-account-setup#additional-mid",
    section: "#additional-mid", guide: ["same LLC or corporation", "different legal company", "Wait for the additional MID to be approved"],
  },
  {
    name: "a different company goes to the account team before choosing an application",
    choices: ["Add a store or DBA", "A different legal company", "I already have a Trolleys merchant account"],
    brief: ["confirm which application and account arrangement", "Do not use the same-company + Location process"],
    link: "Contact merchant support", href: "/company/contact#account-support",
    section: "#account-support", guide: ["support"],
  },
];

async function reveal(page: Page, target: Locator) {
  const parents = await target.evaluate(element => {
    const ids: string[] = [];
    for (let node: Element | null = element; node; node = node.parentElement) {
      if (node.tagName === "DETAILS" && node.id) ids.unshift(node.id);
    }
    return ids;
  });
  for (const id of parents) {
    const details = page.locator(`#${id}`);
    if (await details.getAttribute("open") === null) await details.locator(":scope > summary").click();
  }
}

for (const scenario of scenarios) test(`shared guidance: ${scenario.name}`, async ({ page }, testInfo) => {
  const errors: string[] = [], mutations: string[] = [];
  page.on("pageerror", error => errors.push(error.stack ?? error.message));
  await page.route("**/*", async route => {
    if (!["GET", "HEAD", "OPTIONS"].includes(route.request().method())) {
      mutations.push(`${route.request().method()} ${route.request().url()}`); await route.abort();
    } else await route.continue();
  });
  await page.addInitScript(() => Object.defineProperty(navigator, "clipboard", { configurable: true,
    value: { writeText: async (value: string) => { document.documentElement.dataset.reviewBrief = value; } } }));
  await page.goto("/agents#next-step");
  const helper = page.locator("#next-step");
  for (const choice of scenario.choices) await helper.getByRole("button", { name: choice, exact: true }).click();
  await expect(helper.locator("h2")).toBeFocused();
  await expect(helper.locator("h2")).toBeInViewport();
  await helper.getByRole("button", { name: "View your brief", exact: true }).click();
  const brief = helper.getByRole("textbox", { name: "Your next step brief" });
  await expect(brief).toHaveAttribute("readonly", "");
  const value = await brief.inputValue();
  for (const condition of scenario.brief) expect(value).toContain(condition);
  expect(value).toContain("not a verification of my account");
  expect(value).toContain("does not authorize signing in, changing accounts or running payments");
  expect(value).toContain(`https://etaildepot.com${scenario.href}`);
  await helper.getByRole("button", { name: "Copy brief", exact: true }).click();
  await expect(helper.getByRole("status")).toContainText("Copied");
  expect(await page.locator("html").getAttribute("data-review-brief")).toBe(value);
  expect(await page.evaluate(() => ({ local: localStorage.length, session: sessionStorage.length }))).toEqual({ local: 0, session: 0 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  await helper.getByRole("button", { name: "Hide your brief", exact: true }).click();
  const link = helper.getByRole("link", { name: scenario.link, exact: true });
  await expect(link).toHaveAttribute("href", scenario.href);
  await link.click();
  await expect.poll(() => new URL(page.url()).pathname + new URL(page.url()).hash).toBe(scenario.href);
  const section = page.locator(scenario.section);
  await reveal(page, section);
  for (const condition of scenario.guide) await expect(section).toContainText(condition);
  await section.getByRole("heading").first().scrollIntoViewIfNeeded();
  await expect(section.getByRole("heading").first()).toBeInViewport();
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  await page.screenshot({ path: testInfo.outputPath("human-guide.png") });
  expect(mutations).toEqual([]);
  expect(errors).toEqual([]);
});

test("shared guidance: Help gives separate next steps for a website and a DBA", async ({ page }) => {
  await page.goto("/resources/help#payments");
  const question = page.locator("summary").filter({ hasText: "Can I add another store or DBA under the same company?" });
  await question.click();
  const answer = question.locator("..");
  await expect(answer).toContainText("For a new DBA under the same company, use + Location");
  await expect(answer).toContainText("Another website for the same DBA does not automatically need another MID");
  await expect(answer.getByRole("link", { name: "additional DBA setup steps" })).toHaveAttribute("href", "/resources/merchant-account-setup#additional-mid");
  await answer.getByRole("link", { name: "additional storefront guidance" }).click();
  await expect(page).toHaveURL(/\/company\/blog\/add-storefront-domain-payment-account$/);
  await expect(page.locator("#same-owner")).toContainText("additional domain should be recorded");
});

test("shared guidance: every declared human section exists in the current export", async ({ request }) => {
  const map = loadGuidanceMap(fileURLToPath(new URL("../../", import.meta.url)));
  const cache = new Map<string, string>();
  for (const href of new Set(map.workflows.flatMap(workflow => workflow.guides))) {
    const [pathname, fragment] = href.split("#");
    if (!cache.has(pathname)) {
      const response = await request.get(pathname);
      expect(response.status(), href).toBe(200);
      cache.set(pathname, await response.text());
    }
    if (fragment) expect(cache.get(pathname), href).toContain(`id="${fragment}"`);
  }
});

test("agent task plans: every step source resolves to its actual exported section", async ({ request }) => {
  const links = new Set(setupScenarios().flatMap(item => setupPlan(item.result).steps.map(step => step.source.href)));
  const cache = new Map<string,string>();
  for (const href of links) {
    const [path, fragment] = href.split("#");
    if (!cache.has(path)) {
      const response = await request.get(path);
      expect(response.status(),href).toBe(200);
      cache.set(path,await response.text());
    }
    if (fragment) expect(cache.get(path),href).toContain(`id="${fragment}"`);
  }
});

test("agent task plans: all situations remain available without JavaScript", async ({ browser }) => {
  const context = await browser.newContext({javaScriptEnabled:false,viewport:{width:320,height:720}});
  const page = await context.newPage();
  try {
    await page.goto("http://127.0.0.1:3100/agents#task-reference");
    const reference = page.locator("#task-reference");
    const scenarios = setupScenarios();
    const referenceText = await reference.textContent();
    for (const {selections,result} of scenarios) {
      expect(referenceText).toContain(result.title);
      expect(referenceText).toContain(selections.at(-1)!.answer);
      for (const step of setupPlan(result).steps) expect(referenceText).toContain(step.complete);
    }
    const switching = page.locator("#tasks-switching");
    await switching.locator(":scope > summary").focus();
    await page.keyboard.press("Enter");
    const switchingEntry = switching.locator("details");
    await switchingEntry.locator(":scope > summary").focus();
    await page.keyboard.press("Enter");
    await expect(switchingEntry.locator("ul > li").first()).toHaveText("Switch payment providers");
    await expect(switchingEntry.getByRole("heading", { name: "Confirm what should improve", exact: true })).toBeVisible();
    await expect(switchingEntry.getByRole("heading", { name: "List what the current provider still handles", exact: true })).toBeVisible();
    const group = page.locator("#tasks-location");
    await group.locator(":scope > summary").focus();
    await page.keyboard.press("Enter");
    const entry = group.locator("details").filter({has:page.getByRole("heading",{name:"Request the additional DBA under the same company.",exact:true})});
    await entry.locator(":scope > summary").focus();
    await page.keyboard.press("Enter");
    await expect(entry.locator(":scope > ul > li")).toHaveText("A new DBA under the same legal company · I already have a Trolleys merchant account");
    await expect(entry.getByRole("heading",{name:"Wait for the separate account approval",exact:true})).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  } finally { await context.close(); }
});

test("agent task plans: saved and copied briefs carry the same plan and reset without stale steps", async ({ page }) => {
  const mutations: string[] = [], errors: string[] = [];
  page.on("pageerror",error => errors.push(error.message));
  await page.route("**/*", async route => {
    if (!["GET","HEAD","OPTIONS"].includes(route.request().method())) {mutations.push(route.request().url()); await route.abort();}
    else await route.continue();
  });
  await page.addInitScript(() => Object.defineProperty(navigator,"clipboard",{configurable:true,value:{writeText:async(value:string) => {document.documentElement.dataset.savedPlan=value;}}}));
  await page.goto("/agents");
  const helper=page.locator("#next-step");
  for (const label of ["Start or connect checkout","WooCommerce","My account is approved","Yes, the details match and I can sign in","WordPress.com with Visa Acceptance Solutions (without SMB)"]) await helper.getByRole("button",{name:label,exact:true}).click();
  await helper.locator("summary").filter({hasText:"View your action plan"}).click();
  const visibleSteps=helper.locator("ol > li");
  await expect(visibleSteps).toHaveCount(4);
  await helper.getByRole("button",{name:"View your brief",exact:true}).click();
  const brief=await helper.getByRole("textbox",{name:"Your next step brief"}).inputValue();
  for (const title of await visibleSteps.locator("h4").allTextContents()) expect(brief).toContain(title);
  await helper.getByRole("button",{name:"Copy brief",exact:true}).click();
  expect(await page.locator("html").getAttribute("data-saved-plan")).toBe(brief);
  const downloading=page.waitForEvent("download");
  await helper.getByRole("button",{name:"Save brief",exact:true}).click();
  const download=await downloading;
  expect(download.suggestedFilename()).toBe("trolleys-woocommerce-plan.txt");
  expect(await readFile((await download.path())!,"utf8")).toBe(brief);
  await expect(helper.getByRole("status")).toContainText("Download started");
  await helper.getByRole("button",{name:"Back",exact:true}).click();
  await helper.getByRole("button",{name:"Another host or plugin, or I’m not sure",exact:true}).click();
  await expect(helper.locator("details[open]")).toHaveCount(0);
  await expect(helper.getByRole("textbox")).toHaveCount(0);
  await helper.locator("summary").filter({hasText:"View your action plan"}).click();
  await expect(helper.locator("ol > li")).toHaveCount(2);
  await expect(helper).not.toContainText("Registered Webhooks");
  expect(await page.evaluate(() => ({local:localStorage.length,session:sessionStorage.length}))).toEqual({local:0,session:0});
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  expect(mutations).toEqual([]); expect(errors).toEqual([]);
});


test("agent task plans: returning from a guide preserves the plan without persistent storage", async ({ page }) => {
  await page.goto("/agents#next-step");
  const helper = page.locator("#next-step");
  for (const choice of ["Start or connect checkout", "Shopify", "I am planning to switch providers"]) {
    await helper.getByRole("button", { name: choice, exact: true }).click();
  }
  const result = helper.getByRole("heading", { name: "Plan the move before closing your current account.", exact: true });
  const plan = helper.locator("details").filter({ hasText: "View your action plan" });
  await plan.locator(":scope > summary").click();
  await helper.getByRole("button", { name: "View your brief", exact: true }).click();
  const brief = helper.getByRole("textbox", { name: "Your next step brief" });
  const originalBrief = await brief.inputValue();
  const migration = plan.getByRole("link", { name: "What moves and what stays", exact: true });
  await migration.scrollIntoViewIfNeeded();
  const departureY = await page.evaluate(() => scrollY);
  await migration.click();
  await expect(page).toHaveURL(/\/company\/blog\/switch-payment-processors#map-what-moves$/);
  await expect(page.getByRole("heading", { level: 1, name: "How to switch payment processors", exact: true })).toBeVisible();
  await expect(page.locator("#map-what-moves-title")).toBeInViewport();
  await page.goBack();
  await expect(page).toHaveURL(/\/agents#next-step$/);
  await expect(result).toBeVisible();
  await expect(plan).toHaveAttribute("open", "");
  await expect(brief).toHaveValue(originalBrief);
  await expect(migration).toBeInViewport();
  await expect.poll(() => page.evaluate(() => scrollY)).toBeCloseTo(departureY, 0);
  await page.goForward();
  await expect(page).toHaveURL(/\/company\/blog\/switch-payment-processors#map-what-moves$/);
  await expect(page.getByRole("heading", { level: 1, name: "How to switch payment processors", exact: true })).toBeVisible();
  await expect(page.locator("#map-what-moves-title")).toBeInViewport();
  await page.goBack();
  await expect(plan).toHaveAttribute("open", "");
  await plan.getByRole("link", { name: "Check launch readiness", exact: true }).click();
  await expect(page).toHaveURL(/\/developers\/testing#production-readiness$/);
  await page.goBack();
  await expect(result).toBeVisible();
  expect(await page.evaluate(() => ({ local: localStorage.length, session: sessionStorage.length }))).toEqual({ local: 0, session: 0 });
  await helper.getByRole("button", { name: "Start again", exact: true }).click();
  await expect(helper.getByRole("heading", { level: 2 })).toHaveText("What would you like to do?");
  await expect(plan).toHaveCount(0);
  await expect(brief).toHaveCount(0);
  await helper.getByRole("button", { name: "Add a store or DBA", exact: true }).click();
  await page.reload();
  await expect(helper.getByRole("heading", { level: 2 })).toHaveText("What would you like to do?");
});


test("agent task plans: a delayed clipboard failure cannot reopen the brief after leaving", async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(navigator, "clipboard", { configurable: true,
    value: { writeText: () => new Promise<void>((_resolve, reject) => {
      window.addEventListener("test-copy-failed", () => reject(new Error("Clipboard unavailable")), { once: true });
    }) } }));
  await page.goto("/agents#next-step");
  const helper = page.locator("#next-step");
  for (const choice of ["Start or connect checkout", "Shopify", "I am planning to switch providers"]) {
    await helper.getByRole("button", { name: choice, exact: true }).click();
  }
  await helper.locator("summary").filter({ hasText: "View your action plan" }).click();
  await helper.getByRole("button", { name: "Copy brief", exact: true }).click();
  await helper.getByRole("link", { name: "What moves and what stays", exact: true }).click();
  await expect(page).toHaveURL(/\/company\/blog\/switch-payment-processors#map-what-moves$/);
  await page.evaluate(() => window.dispatchEvent(new Event("test-copy-failed")));
  await page.goBack();
  await expect(helper.getByRole("heading", { level: 2 })).toHaveText("Plan the move before closing your current account.");
  await expect(helper.getByRole("textbox", { name: "Your next step brief" })).toHaveCount(0);
  await expect(helper.getByRole("button", { name: "View your brief", exact: true })).toHaveAttribute("aria-expanded", "false");
});


test("agent entry: direct switching supports keyboard Back and a clean restart", async ({ page }) => {
  await page.goto("/agents");
  const helper = page.locator("#next-step");
  const choice = helper.getByRole("button", { name: "Switch payment providers", exact: true });
  await choice.focus();
  await page.keyboard.press("Enter");
  await expect(helper.locator("h2")).toHaveText("Plan the move before closing your current account.");
  await helper.getByRole("button", { name: "View your brief", exact: true }).click();
  await expect(helper.getByRole("textbox")).toHaveValue(/Switch payment providers/);
  await helper.getByRole("button", { name: "Back", exact: true }).click();
  await expect(helper.locator("h2")).toBeFocused();
  await expect(choice).toBeVisible();
  await expect(helper.getByRole("textbox")).toHaveCount(0);
  await choice.click();
  await helper.getByRole("button", { name: "Start again", exact: true }).click();
  await helper.getByRole("button", { name: "Start or connect checkout", exact: true }).click();
  await helper.getByRole("button", { name: "Shopify", exact: true }).click();
  await expect(helper.locator("h2")).toHaveText("Where are you with your Trolleys account?");
});


test("agent entry: three main journeys precede guide links and other tasks", async ({ page }, testInfo) => {
  await page.goto("/agents");
  const helper = page.locator("#next-step");
  const panel = helper.locator("[data-setup-ready]");
  const primary = panel.getByRole("button");
  await expect(primary).toHaveCount(3);
  await expect(primary.nth(0)).toHaveAccessibleName("Switch payment providers");
  await expect(primary.nth(1)).toHaveAccessibleName("Add a store or DBA");
  await expect(primary.nth(2)).toHaveAccessibleName("Start or connect checkout");
  for (const button of await primary.all()) await expect(button).toHaveAccessibleDescription(/.+/);
  const guides = helper.getByRole("navigation", { name: "Browse guidance" });
  if (testInfo.project.name === "mobile") {
    expect((await guides.boundingBox())!.y).toBeGreaterThan((await panel.boundingBox())!.y + (await panel.boundingBox())!.height);
  }
  await primary.nth(2).focus();
  await page.keyboard.press("Tab");
  const other = panel.locator("summary").filter({ hasText: /^Other tasks$/ });
  await expect(other).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(panel.getByRole("button", { name: "Get help with a payment", exact: true })).toBeVisible();
  await expect(panel.getByRole("button", { name: "Offer payments through my software", exact: true })).toBeVisible();
});


test("store account plans: all twelve situations agree across the helper, brief and static reference", async ({ page }) => {
  await page.goto("/agents#next-step");
  const helper = page.locator("#next-step");
  const group = page.locator("#tasks-location");
  await group.locator(":scope > summary").click();
  const situations = setupScenarios().filter(item => item.answers[0] === "location");
  expect(situations).toHaveLength(12);
  for (const situation of situations) {
    for (const selection of situation.selections) {
      await helper.getByRole("button", { name: selection.answer, exact: true }).click();
    }
    await expect(helper.getByRole("heading", { level: 2 })).toHaveText(situation.result.title);
    await helper.getByRole("button", { name: "View your brief", exact: true }).click();
    const brief = await helper.getByRole("textbox", { name: "Your next step brief" }).inputValue();
    const entry = group.locator("details").filter({ has: page.getByRole("heading", { name: situation.result.title, exact: true }) });
    const applies = situation.selections.slice(1).map(item => item.answer).join(" · ");
    expect(await entry.locator(":scope > ul > li").allTextContents()).toContain(applies);
    for (const selection of situation.selections) expect(brief).toContain(selection.answer);
    for (const step of setupPlan(situation.result).steps) {
      await expect(entry).toContainText(step.title);
      await expect(entry).toContainText(step.complete);
      expect(brief).toContain(step.title);
      expect(brief).toContain(step.complete);
    }
    await helper.getByRole("button", { name: "Start again", exact: true }).click();
  }
});

test("store account plans: changing account status clears the old plan and brief", async ({ page }) => {
  const errors: string[] = [], mutations: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.route("**/*", async route => {
    if (!["GET", "HEAD", "OPTIONS"].includes(route.request().method())) {
      mutations.push(route.request().url()); await route.abort();
    } else await route.continue();
  });
  await page.goto("/agents#next-step");
  const helper = page.locator("#next-step");
  for (const choice of ["Add a store or DBA", "A new DBA under the same legal company", "I already have a Trolleys merchant account"]) {
    await helper.getByRole("button", { name: choice, exact: true }).click();
  }
  await helper.locator("summary").filter({ hasText: "View your action plan" }).click();
  await helper.getByRole("button", { name: "View your brief", exact: true }).click();
  await expect(helper.getByRole("textbox")).toHaveValue(/Use \+ Location beside the existing application/);
  await helper.getByRole("button", { name: "Back", exact: true }).click();
  await expect(helper.getByRole("heading", { level: 2 })).toHaveText("Where are you with Trolleys?");
  await expect(helper.getByRole("heading", { level: 2 })).toBeFocused();
  await expect(helper.getByRole("textbox")).toHaveCount(0);
  await expect(helper.getByRole("link", { name: "Follow the additional DBA steps", exact: true })).toHaveCount(0);
  await helper.getByRole("button", { name: "I am new to Trolleys and have not applied", exact: true }).click();
  await expect(helper.locator("details[open]")).toHaveCount(0);
  await expect(helper.getByRole("textbox")).toHaveCount(0);
  await expect(helper.getByRole("heading", { level: 2 })).toHaveText("Plan the merchant accounts for your stores.");
  await helper.getByRole("button", { name: "View your brief", exact: true }).click();
  const brief = await helper.getByRole("textbox", { name: "Your next step brief" }).inputValue();
  expect(brief).toContain("A new DBA under the same legal company");
  expect(brief).toContain("I am new to Trolleys and have not applied");
  expect(brief).not.toContain("I already have a Trolleys merchant account");
  expect(brief).not.toContain("+ Location");
  await helper.getByRole("button", { name: "Back", exact: true }).click();
  await helper.getByRole("button", { name: "An application for this store or change is under review", exact: true }).click();
  await expect(helper.getByRole("textbox")).toHaveCount(0);
  await helper.getByRole("button", { name: "View your brief", exact: true }).click();
  await expect(helper.getByRole("textbox")).toHaveValue(/You do not need another application just because review is still in progress/);
  await expect(helper.getByRole("textbox")).not.toHaveValue(/Use the confirmed application route|\+ Location/);
  expect(await page.evaluate(() => ({ local: localStorage.length, session: sessionStorage.length }))).toEqual({ local: 0, session: 0 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  expect(mutations).toEqual([]);
  expect(errors).toEqual([]);
});
