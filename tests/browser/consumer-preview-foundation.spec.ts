import { configuredSalesBooking, exerciseSalesAction, salesActionHref, stubSalesBooking } from "./sales-contact";
import { expectReadOnlyPlatformExample } from "./platform-example";
import { isPublicContentPath } from "../../src/shared/site/public-page-inventory";
import {expect,test} from "@playwright/test";
import { openFooterGroup } from "./public-footer";
import { expectDecodedBrandMarks } from "./brand-marks";
import {closeMainNavigation, openMainNavigation} from "./public-header";


for (const path of ["/", "/use-cases/software-platforms", "/services/merchant-services", "/services/card-services", "/resources/help", "/company/privacy", "/company/terms"]) {
  test(`small brand marks render without separate downloads on ${path}`, async ({ page }) => {
    let releaseResources = () => {};
    let resourcesReady = Promise.resolve();
    await page.route("**/*", async route => {
      const request = route.request();
      // Simulate slow asset delivery and hydration. CSS can render the surrounding page normally.
      if (new URL(request.url()).pathname.startsWith("/brand/") || request.resourceType() === "script") await resourcesReady;
      await route.continue();
    });
    // Routing disables the HTTP cache, including on the second navigation.
    for (const refresh of [false, true]) {
      resourcesReady = new Promise<void>(resolve => { releaseResources = resolve; });
      try {
        if (refresh) await page.reload({ waitUntil: "commit" });
        else await page.goto(path, { waitUntil: "commit" });
        await expect(page.locator(".brand-logo")).toHaveCount(2);
        const marks = page.locator(".brand-logo, .network-mark:not(.network-mark-discover), .ledgix-wallet-card-logo");
        await expectDecodedBrandMarks(marks);
        const headerLogo = page.getByRole("banner").getByRole("img", { name: "Etail Depot", exact: true });
        await expect(headerLogo).toBeVisible();
        const headerBox = await headerLogo.boundingBox();
        expect(headerBox?.width).toBeGreaterThan(100);
        expect(headerBox?.height).toBeGreaterThan(20);
      } finally { releaseResources(); }
      await page.waitForLoadState("load");
      expect(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)).toBe(false);
    }
  });
}

for (const {name,path,selector} of [
  {name:"merchant",path:"/services/merchant-services",selector:".consumer-networks"},
  {name:"online business",path:"/use-cases/online-businesses",selector:".unified-preview-networks"},
]) {
test(`${name} network logos load with page styles and eager Discover delivery on a cold refresh`, async ({ page }) => {
  let releaseResources = () => {};
  let resourcesReady = Promise.resolve();
  let discoverRequested = false;
  await page.route("**/*", async route => {
    const request = route.request();
    if (/^\/_next\/static\/media\/discover\.[^/]+\.jpg$/.test(new URL(request.url()).pathname)) discoverRequested = true;
    if (["stylesheet", "script"].includes(request.resourceType())) await resourcesReady;
    await route.continue();
  });
  for (const refresh of [false, true]) {
    discoverRequested = false;
    resourcesReady = new Promise<void>(resolve => { releaseResources = resolve; });
    try {
      if (refresh) await page.reload({ waitUntil: "commit" });
      else await page.goto(path, { waitUntil: "commit" });
      await expect.poll(() => discoverRequested, { message: "The larger original Discover artwork must load without waiting for layout or hydration" }).toBe(true);
    } finally { releaseResources(); }
    await page.waitForLoadState("load");
    const logos = page.locator(`${selector} .network-mark`);
    await expect(logos).toHaveCount(4);
    await expectDecodedBrandMarks(logos);
    for (const network of ["Visa", "Mastercard", "American Express", "Discover"]) {
      await expect(page.locator(selector).getByRole("img", { name: network, exact: true })).toBeVisible();
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)).toBe(false);
  }
});
}

test("home presents Etail brand artwork and local product discovery without account effects",async({page})=>{
  const unexpected:string[]=[],errors:string[]=[];
  page.on("pageerror",error=>errors.push(error.message));
  await page.route("**/*",async route=>{
    const request=route.request(),url=new URL(request.url());
    if(!["GET","HEAD","OPTIONS"].includes(request.method())||url.pathname.startsWith("/api/")||["trolleys.ai","merchantapp.io","ledgix.com"].includes(url.hostname)){
      unexpected.push(`${request.method()} ${url.origin}${url.pathname}`);
      await route.abort();
    }else await route.continue();
  });
  await page.goto("/");
  const initialStorage=await page.evaluate(()=>({local:{...localStorage},session:{...sessionStorage}}));
  await expect(page.locator('main .ec-company-section, main a[href="/company/about"]')).toHaveCount(0);
  const hero=page.locator(".ec-home-hero");
  const art=hero.locator("[data-company-art]");
  await expect(art).toBeVisible();
  const symbol=art.locator('.brand-image-symbol');
  await expect(symbol).toHaveCount(1);
  await expect(symbol).toBeVisible();
  await expect(symbol).toHaveCSS("aspect-ratio", "800 / 484");
  expect(await symbol.evaluate(mark => getComputedStyle(mark).content.startsWith('url("data:image/webp;base64,'))).toBe(true);
  await expectDecodedBrandMarks(symbol);
  await expect(art.locator('img[src*="everyday-sneaker"]')).toHaveCount(0);
  await expect(art).not.toContainText(/Designer sneaker|Studio Store|10482/);
  await expect(art).toHaveAccessibleName(/Etail Depot connects three service areas:.*Merchant accounts require approval/);
  const artBox=await art.boundingBox(),copyBox=await hero.locator("[data-home-copy]").boundingBox();
  expect(artBox).not.toBeNull();expect(copyBox).not.toBeNull();
  expect(artBox!.width).toBeGreaterThan(200);expect(artBox!.height).toBeGreaterThan(200);
  expect(artBox!.x).toBeGreaterThanOrEqual(0);
  expect(artBox!.x+artBox!.width).toBeLessThanOrEqual(page.viewportSize()!.width+1);
  // The art may sit beside or below the copy, but must never cover it.
  expect(artBox!.x >= copyBox!.x + copyBox!.width - 1 || artBox!.y >= copyBox!.y + copyBox!.height - 1).toBe(true);
  await expect(hero.locator("form,input,textarea,select,[contenteditable=true]")).toHaveCount(0);
  await expect(art.locator("a,button,input,form,textarea,select,[tabindex],[role=button]")).toHaveCount(0);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1)).toBe(false);
  await expect(hero.getByRole("link",{name:"Start now",exact:true})).toHaveAttribute("href","https://merchantapp.io/etaildepot/UserAccount/Login");
  await page.locator("#services").getByRole("link",{name:"Explore merchant services",exact:true}).click();
  await expect(page).toHaveURL(/\/services\/merchant-services$/);
  await expect(page.getByRole("heading",{level:1})).toBeVisible();
  await page.goto("/");
  const partnerLink=page.locator("#services").getByRole("link",{name:"Explore software platforms",exact:true});
  await expect(partnerLink).toHaveAttribute("href","/use-cases/software-platforms");
  await partnerLink.focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/use-cases\/software-platforms$/);
  await page.goto("/");
  await expect(page.locator("#card-services")).not.toContainText("Applications are not open");
  const cardLink=page.locator("#services").getByRole("link",{name:"Explore card services",exact:true});
  await expect(cardLink).toHaveAttribute("href","/services/card-services");
  await cardLink.click();
  await expect(page).toHaveURL(/\/services\/card-services$/);
  await expect(page.locator("[data-service-note]")).toHaveText("An inquiry is not an application.");
  await expect(page.locator("main").getByRole("link",{name:"Ask about card services",exact:true}).first()).toHaveAttribute("href","/company/contact#cards");
  expect(await page.evaluate(()=>({local:{...localStorage},session:{...sessionStorage}}))).toEqual(initialStorage);
  expect(unexpected).toEqual([]);expect(errors).toEqual([]);
});

test("software partners can review the payment experience and reach the fixed inquiry without account effects", async ({ page }) => {
  const unexpected: string[] = [], errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.route("**/*", async route => {
    const request = route.request(), url = new URL(request.url());
    if (!["GET", "HEAD", "OPTIONS"].includes(request.method()) || url.pathname.startsWith("/api/") || ["trolleys.ai", "merchantapp.io", "ledgix.com"].includes(url.hostname)) {
      unexpected.push(`${request.method()} ${url.origin}${url.pathname}`);
      await route.abort();
    } else await route.continue();
  });
  const response = await page.goto("/use-cases/software-platforms?partner_probe=private#visit");
  expect(response?.status()).toBe(200);
  const initialStorage = await page.evaluate(() => ({ local: { ...localStorage }, session: { ...sessionStorage } }));
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Merchant services for your software.");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://etaildepot.com/use-cases/software-platforms");
  await expectReadOnlyPlatformExample(page);
  await expect(page.locator("main")).not.toContainText(/\b(proposed|roadmap|sandbox|simulation)\b/i);
  const experience = page.locator("#payment-experience");
  await expect(experience.getByRole("heading", { level: 3 })).toHaveText(["A customer pays.", "The merchant sees the detail.", "The bank records the credit."]);
  await expect(experience.getByRole("figure")).toHaveAccessibleName(/A \$150 checkout is one of three payments totaling \$432.*payout P1048 is \$418\.57/);
  await expect(page.locator("#integration")).toContainText("Request the specifications and access for your approved setup from our integration team.");
  await experience.scrollIntoViewIfNeeded();
  await expect(experience).toBeInViewport();
  const art = page.locator("[data-attention-art=platform]");
  await expect(art).toBeVisible();
  await expect(art).toHaveAccessibleName(/Businesses and their merchant accounts/);
  await art.getByRole("radio", { name: "Pacific Freight, 3 merchant accounts", exact: true }).check();
  await expect(art.locator('[data-business-panel="freight"]')).toBeVisible();
  await expect(art.locator('[data-business-panel="cotton"]')).toBeHidden();
  await art.scrollIntoViewIfNeeded();
  await expect(art.locator("button,form,textarea,select,[role=button]")).toHaveCount(0);
  const box = await art.boundingBox();
  expect(box).not.toBeNull();
  expect(box!.width).toBeGreaterThan(200);
  expect(box!.x).toBeGreaterThanOrEqual(0);
  expect(box!.x + box!.width).toBeLessThanOrEqual(page.viewportSize()!.width + 1);
  const localInquiry = page.locator(".ec-platform-hero").getByRole("link", { name: "Discuss your platform", exact: true });
  const historyLength = await page.evaluate(() => history.length);
  await exerciseSalesAction(page, localInquiry, "/company/contact#platforms", true);
  if (configuredSalesBooking) {
    await expect(page).toHaveURL(/\/use-cases\/software-platforms\?partner_probe=private#visit$/);
    expect(await page.evaluate(() => history.length)).toBe(historyLength);
    await expect(localInquiry).toBeFocused();
  }
  expect(await page.evaluate(() => ({ local: { ...localStorage }, session: { ...sessionStorage } }))).toEqual(initialStorage);
  expect(await page.evaluate(() => Math.max(document.body.scrollWidth, document.documentElement.scrollWidth) - innerWidth)).toBeLessThanOrEqual(1);
  expect(unexpected).toEqual([]);
  expect(errors).toEqual([]);
});

test("software partner content and inquiry remain usable without JavaScript", async ({ browser, baseURL, viewport }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, reducedMotion: "reduce", baseURL, viewport });
  const page = await context.newPage();
  try {
    const response = await page.goto("/use-cases/software-platforms");
    expect(response?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Merchant services for your software.");
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
    await expectReadOnlyPlatformExample(page);
    const experience = page.locator("#payment-experience");
    await expect(experience.getByRole("heading", { level: 3 })).toHaveText(["A customer pays.", "The merchant sees the detail.", "The bank records the credit."]);
    await expect(experience.getByRole("figure")).toHaveAccessibleName(/A \$150 checkout is one of three payments totaling \$432.*payout P1048 is \$418\.57/);
    await experience.scrollIntoViewIfNeeded();
    await expect(experience).toBeInViewport();
    const art = page.locator("[data-attention-art=platform]");
    await art.scrollIntoViewIfNeeded();
    await expect(art).toBeVisible();
    await expect(art.locator("a,button,form,textarea,select,[tabindex],[role=button]")).toHaveCount(0);
    await expect(art).toHaveAccessibleName(/Businesses and their merchant accounts/);
    await art.getByRole("radio", { name: "Pacific Freight, 3 merchant accounts", exact: true }).check();
    await expect(art.locator('[data-business-panel="freight"]')).toBeVisible();
    await expect(art.locator('[data-business-panel="cotton"]')).toBeHidden();
    await expect(page.locator(".faq, .public-faq-section")).toHaveCount(0);
    const inquiry = page.locator(".ec-platform-hero").getByRole("link", { name: "Discuss your platform", exact: true });
    await expect(inquiry).toHaveAttribute("href", salesActionHref("/company/contact#platforms"));
    await stubSalesBooking(page);
    await inquiry.focus();
    await page.keyboard.press("Enter");
    if (configuredSalesBooking) {
      await expect(page).toHaveURL(configuredSalesBooking);
      await expect(page.getByRole("heading", { name: "Choose a time", exact: true })).toBeVisible();
    } else {
      await expect(page).toHaveURL(/\/company\/contact#platforms$/);
      await expect(page.locator("#platforms")).toBeInViewport();
    }
    expect(await page.evaluate(() => Math.max(document.body.scrollWidth, document.documentElement.scrollWidth) - innerWidth)).toBeLessThanOrEqual(1);
    expect(await context.cookies()).toEqual([]);
  } finally {
    await context.close();
  }
});

test("public service discovery explains eligibility and card inquiries without local account access",async({page})=>{
  const changes:string[]=[],privateReads:string[]=[],errors:string[]=[];
  page.on("pageerror",error=>errors.push(error.message));
  await page.route("**/*",async route=>{
    const request=route.request();
    if(!["GET","HEAD","OPTIONS"].includes(request.method())){
      changes.push(`${request.method()} ${request.url()}`);
      await route.abort();
    }else if(new URL(request.url()).pathname.startsWith("/api/")){
      privateReads.push(request.url());
      await route.abort();
    }else await route.continue();
  });
  for(const path of ["/","/use-cases/software-platforms","/services/card-services","/services/merchant-services","/pricing","/resources/help"]){
    await page.goto(path);
    const mainNavigation=await openMainNavigation(page);
    await expect(mainNavigation.locator("a")).toHaveCount(28);
    for(const [name,href] of [["Merchant onboarding","/services/merchant-onboarding"],["Software platforms","/use-cases/software-platforms"],["Online businesses","/use-cases/online-businesses"],["Card services","/services/card-services"],["Getting started","/developers/getting-started"],["Guides","/resources/guides"],["Pricing","/pricing"],["For agents","/agents"]]){
      await expect(mainNavigation.getByRole("link",{name,exact:true,includeHidden:true})).toHaveAttribute("href",href);
    }
    await expect(page.getByRole("banner").getByRole("link",{name:"Help center",exact:true,includeHidden:true})).toHaveAttribute("href","/resources/help");
    await closeMainNavigation(page);
    await expect(page.getByRole("heading",{level:1})).toBeVisible();
    await expect(page.locator(".sandbox-badge, .service-availability")).toHaveCount(0);
    await expect(page.getByRole("banner")).not.toContainText(/\bsandbox\b/i);
    await expect(page.locator("form, iframe")).toHaveCount(0);
    if(path==="/pricing"){
      await expect(page.locator("input")).toHaveCount(1);
      await expect(page.locator('.fee-estimate input#payment-amount[type="text"]')).toHaveCount(1);
      await expect(page.locator('.fee-estimate input[type="checkbox"]')).toHaveCount(0);
    }else if(path==="/use-cases/software-platforms") await expectReadOnlyPlatformExample(page);
    else await expect(page.locator("input")).toHaveCount(0);
    await expect(page.getByRole("region",{name:"Cards dashboard",exact:true})).toHaveCount(0);
    await expect(page.getByRole("region",{name:"Payments dashboard",exact:true})).toHaveCount(0);
    const localAccountLinks=await page.locator("a[href]").evaluateAll(links=>links.map(link=>new URL(link.getAttribute("href")!,location.href)).filter(url=>url.origin===location.origin&&/^\/(?:login|services|profile|cardholder-services|merchant-services|money-accounts)(?:\/|$)/.test(url.pathname)).map(url=>url.pathname));
    expect(localAccountLinks.filter(path => !isPublicContentPath(path))).toEqual([]);
    const portalLinks=page.locator('a[href^="https://merchantapp.io/etaildepot/"]');
    expect(await portalLinks.count()).toBeGreaterThan(0);
    if(path==="/services/card-services") await expect(page.locator('main a[href="https://merchantapp.io/etaildepot/UserAccount/Login"]')).toHaveCount(0);
    for(const link of await portalLinks.all()){
      await expect(link).toHaveAttribute("referrerpolicy","no-referrer");
      await expect(link).toHaveAttribute("rel",/\bnoreferrer\b/);
    }
    const footer=page.getByRole("contentinfo");
    await openFooterGroup(page, "Services");
    const productPage=path==="/services/card-services"||path==="/services/merchant-services";
    await expect(footer.getByRole("navigation",{name:"Footer services"}).getByRole("link",{name:"Merchant onboarding",exact:true})).toHaveAttribute("href","/services/merchant-onboarding");
    await expect(footer.getByRole("navigation",{name:"Footer services"}).getByRole("link",{name:"Card services",exact:true,includeHidden:true})).toHaveAttribute("href","/services/card-services");
    await openFooterGroup(page, "Use cases");
    await expect(footer.getByRole("navigation",{name:"Footer use cases"}).getByRole("link",{name:"Software platforms",exact:true})).toHaveAttribute("href","/use-cases/software-platforms");
    await openFooterGroup(page, "Developers");
    await expect(footer.getByRole("navigation",{name:"Footer developers"}).getByRole("link",{name:"Getting started",exact:true})).toHaveAttribute("href","/developers/getting-started");
    await openFooterGroup(page, "Resources");
    const resourceLinks = footer.getByRole("navigation", {name:"Footer resources"}).getByRole("link");
    await expect(resourceLinks).toHaveText(["Merchant account setup", "Shopify integration", "WooCommerce integration", "Guides", "Help center"]);
    for (const [index, href] of ["/resources/merchant-account-setup", "/resources/shopify-gateway-integration", "/resources/woocommerce-gateway-integration", "/resources/guides", "/resources/help"].entries()) await expect(resourceLinks.nth(index)).toHaveAttribute("href", href);
    await expect(footer.locator(".public-footer-company")).toHaveText(`© ${new Date().getUTCFullYear()} Etail Depot US, Inc. All rights reserved.`);
    if(productPage){
      await expect(page.locator("main")).not.toContainText(path==="/services/card-services"?"Trolleys":"Ledgix",{useInnerText:true});
      await expect(page.locator(".consumer-final")).toHaveCount(0);
    }
    if(path==="/"){
      const payments=page.locator(".ec-home-hero");
      await expect(payments.getByRole("heading",{level:1})).toHaveText("Merchant services. For your business.");
      await expect(payments).toContainText("Credit card processing and ACH payments for US businesses and software platforms, from online checkout to payout reporting.");
      await expect(payments.getByRole("link",{name:"Start now",exact:true})).toHaveAttribute("href","https://merchantapp.io/etaildepot/UserAccount/Login");
      await expect(page.getByRole("banner").getByRole("link",{name:"Sign in to Trolleys",exact:true,includeHidden:true})).toHaveAttribute("href","https://merchantapp.io/etaildepot/UserAccount/Login");
      await expect(page.getByRole("tablist")).toHaveCount(0);
      const serviceAreas=page.locator("#services");
      await expect(serviceAreas.getByRole("heading",{level:2})).toHaveText(["Merchant services","Software platforms","Card services"]);
      for (const [name,href] of [["Explore merchant services","/services/merchant-services"],["Explore software platforms","/use-cases/software-platforms"],["Explore card services","/services/card-services"]]) await expect(serviceAreas.getByRole("link",{name,exact:true})).toHaveAttribute("href",href);
      await expect(serviceAreas.locator("button,input,form,textarea,select")).toHaveCount(0);
      await expect(page.locator("#card-services")).not.toContainText("Applications are not open");
      await expect(payments).toContainText("Merchant accounts require approval.");
      await openFooterGroup(page, "Services");
      await expect(footer.getByRole("link",{name:"Card services",exact:true})).toHaveAttribute("href","/services/card-services");
    }else if(path==="/services/card-services"){
      await expect(page.getByRole("banner").getByRole("link",{name:"Sign in to Trolleys",exact:true,includeHidden:true})).toHaveAttribute("href","https://merchantapp.io/etaildepot/UserAccount/Login");
      await expect(page.locator("[data-service-note]")).toBeVisible();
      await expect(page.locator("[data-service-note]")).toHaveText("An inquiry is not an application.");
      const cardContacts = page.locator("main").getByRole("link", { name: "Ask about card services", exact: true });
      expect(await cardContacts.count()).toBeGreaterThan(0);
      for (const contact of await cardContacts.all()) {
        await expect(contact).toHaveAttribute("href", "/company/contact#cards");
      }
      await expect(page.locator("[data-service-note]")).toContainText("An inquiry is not an application.");
      await expect(page.locator("main").getByRole("link",{name:/apply|create|sign in/i})).toHaveCount(0);
    }else if(path==="/services/merchant-services"){
      await expect(page.locator(".merchant-hero")).toContainText("Credit card processing and ACH for US businesses in USD, with account setup, online checkout and payment reporting.");
      await expect(page.locator(".merchant-hero [data-attention-copy]")).toContainText("Account approval and setup apply.");
      await expect(page.locator(".cw-merchant-art")).toBeVisible();
      await expect(page.locator(".merchant-hero").getByRole("link")).toHaveCount(2);
      await expect(page.locator(".merchant-hero").getByRole("link",{name:"Start now",exact:true})).toHaveAttribute("href","https://merchantapp.io/etaildepot/UserAccount/Login");
      await expect(page.locator("#fees").getByRole("link", { name: "See all fees and calculate your costs", exact: true })).toHaveAttribute("href", "/pricing#fees");
      await expect(page.locator("main").getByRole("link",{name:"Explore merchant services",exact:true})).toHaveCount(0);
    }
    expect(await page.evaluate(()=>document.documentElement.scrollWidth>window.innerWidth)).toBe(false);
  }
  await page.goto("/");
  await openFooterGroup(page, "Services");
  const merchantNavigationLink=page.getByRole("navigation",{name:"Footer services"}).getByRole("link",{name:"Merchant onboarding",exact:true});
  await merchantNavigationLink.focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/services\/merchant-onboarding$/);
  await page.getByRole("banner").getByRole("link", { name: "Etail Depot home", exact: true }).click();
  await page.locator("main").getByRole("link", { name: "Explore merchant services", exact: true }).click();
  await expect(page).toHaveURL(/\/services\/merchant-services$/);
  const useCaseNavigation = await openMainNavigation(page, "Use cases");
  await useCaseNavigation.getByRole("link",{name:"Online businesses",exact:true}).click();
  await expect(page).toHaveURL(/\/use-cases\/online-businesses$/);
  const explorer=page.locator(".payment-service-explorer");
  const views=explorer.getByRole("tablist",{name:"Payment journey views",exact:true});
  await expect(views.getByRole("tab")).toHaveText(["Onboarding","Checkout","Card record","Card payout"]);
  await views.getByRole("tab",{name:"Checkout",exact:true}).focus();
  await page.keyboard.press("ArrowRight");
  await expect(views.getByRole("tab",{name:"Card record",exact:true})).toBeFocused();
  await expect(views.getByRole("tab",{name:"Card record",exact:true})).toHaveAttribute("aria-selected","true");
  await expect(explorer.getByRole("tabpanel",{name:"Card record",exact:true})).toBeVisible();
  await expect(explorer.getByRole("tabpanel",{name:"Card record",exact:true})).toContainText("Capture does not confirm that money has reached the merchant’s bank.");
  await page.keyboard.press("End");
  await expect(views.getByRole("tab",{name:"Card payout",exact:true})).toBeFocused();
  await expect(views.getByRole("tab",{name:"Card payout",exact:true})).toHaveAttribute("aria-selected","true");
  await expect(explorer.getByRole("tabpanel",{name:"Card payout",exact:true})).toBeVisible();
  await expect(explorer.locator("a,input,form,textarea,select,iframe")).toHaveCount(0);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1)).toBe(false);
  const onlineBusinessActions = page.locator(".online-business-actions");
  const onlineBusinessSales = onlineBusinessActions.getByRole("link", { name: "Discuss your store setup", exact: true });
  await expect(onlineBusinessSales).toHaveAttribute("href", salesActionHref("/company/contact#payment-review"));
  if (configuredSalesBooking) await expect(onlineBusinessSales).toHaveAttribute("referrerpolicy", "no-referrer");
  const onlineBusinessApplication = onlineBusinessActions.getByRole("link", { name: "Start now", exact: true });
  await expect(onlineBusinessApplication).toHaveAttribute("href", "https://merchantapp.io/etaildepot/UserAccount/Login");
  await expect(onlineBusinessApplication).toHaveAttribute("referrerpolicy", "no-referrer");
  const navigation=await openMainNavigation(page);
  await expect(navigation.getByRole("link",{name:"Online businesses",exact:true,includeHidden:true})).toHaveAttribute("aria-current","page");
  const onlineBusinessCopy = page.locator(".online-business-copy");
  await expect(onlineBusinessCopy).toContainText("Trolleys, an Etail Depot service");
  await expect(page.locator("#plan-your-store")).toContainText("Another website for the same company and DBA does not automatically need another merchant ID (MID).");
  await expect(page.locator("#plan-your-store")).toContainText("Existing Trolleys merchants can use + Location");
  await expect(page.locator("#plan-your-store")).toContainText("Approval and checkout setup are required.");
  await expect(page.locator(".online-business-note")).toContainText("Account approval and setup apply.");
  await navigation.getByRole("link",{name:"Card services",exact:true}).focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/services\/card-services$/);
  await openMainNavigation(page);
  await expect(page.getByRole("navigation",{name:"Main navigation"}).getByRole("link",{name:"Card services",exact:true,includeHidden:true})).toHaveAttribute("aria-current","page");
  await closeMainNavigation(page);
  await expect(page.locator("[data-service-actions]").getByRole("link", { name: "Ask about card services", exact: true })).toHaveAttribute("href", "/company/contact#cards");
  await expect(page.locator("[data-service-note]")).toHaveText("An inquiry is not an application.");
  expect(changes).toEqual([]);expect(privateReads).toEqual([]);expect(errors).toEqual([]);
});

test("payment entry points hand off to the welcome page without queries or referrers",async({page,isMobile})=>{
  test.setTimeout(60_000);
  const handoffs:{url:string;method:string;referer:string|null}[]=[],changes:string[]=[],errors:string[]=[];
  page.on("pageerror",error=>errors.push(error.message));
  await page.route("**/*",async route=>{
    const request=route.request();
    if(!["GET","HEAD","OPTIONS"].includes(request.method())){
      changes.push(`${request.method()} ${request.url()}`);
      await route.abort();
    }else if(new URL(request.url()).origin==="https://merchantapp.io"){
      // Capture the browser handoff locally; never load or operate the provider account.
      if(!request.isNavigationRequest()){await route.fulfill({status:204,body:""});return;}
      handoffs.push({url:request.url(),method:request.method(),referer:await request.headerValue("referer")});
      await route.fulfill({status:200,contentType:"text/html",body:"<html><head><title>Captured handoff</title></head><body><h1>Payment service handoff captured</h1></body></html>"});
    }else await route.continue();
  });
  const entries=[
    {path:"/",scope:"header",label:"Sign in to Trolleys"},
    {path:"/use-cases/software-platforms",scope:"header",label:"Sign in to Trolleys"},
    {path:"/services/card-services",scope:"header",label:"Sign in to Trolleys"},
    {path:"/services/merchant-services",scope:".merchant-hero",label:"Start now"},
    {path:"/resources/help",scope:"#payments",label:"Sign in to Trolleys"},
    {path:"/",scope:"footer",label:"Sign in to Trolleys"},
    {path:"/",scope:".ec-home-hero",label:"Start now"},
    {path:"/services/merchant-onboarding",scope:"[data-service-actions]",label:"Start now"},
    {path:"/use-cases/online-businesses",scope:".online-business-actions",label:"Start now"},
    {path:"/pricing",scope:".commercial-action",label:"Start now"},
    {path:"/company/contact",scope:"#merchant-application",label:"Start now"},
    {path:"/resources/merchant-account-setup",scope:"#create-account",label:"Start now"},
    {path:"/resources/merchant-account-setup",scope:"#sign-in",label:"Sign in to Trolleys"},
    ...(isMobile ? [{path:"/",scope:"header",label:"Start now"}] : []),
  ];
  for(const [index,entry] of entries.entries()){
    await page.goto(`${entry.path}?handoff_probe=public-entry-${index}#visit`);
    if(entry.scope==="header")await openMainNavigation(page);
    const link=page.locator(entry.scope).getByRole("link",{name:entry.label,exact:true});
    const destination = "https://merchantapp.io/etaildepot/UserAccount/Login";
    await expect(link).toHaveAttribute("href",destination);
    await expect(link).toHaveAttribute("referrerpolicy","no-referrer");
    await expect(link).toHaveAttribute("rel",/\bnoreferrer\b/);
    await link.click();
    await expect(page).toHaveURL(destination);
    await expect(page.getByRole("heading",{name:"Payment service handoff captured",exact:true})).toBeVisible();
    expect(handoffs).toHaveLength(index+1);
    expect(handoffs[index]).toEqual({url:destination,method:"GET",referer:null});
  }
  expect(changes).toEqual([]);expect(errors).toEqual([]);
});


test("opening artwork symbols use embedded styles or early image requests on first visit and refresh", async ({ page }) => {
  test.setTimeout(60_000);
  let releaseResources = () => {};
  let resourcesReady = Promise.resolve();
  let symbolRequested = false;
  let symbolName = "symbol";
  // WebKit can reuse decoded images without another request, including SVG image elements.
  // Observe successful native loads rather than starting a request from the test itself.
  await page.addInitScript(() => {
    const loaded = new WeakSet<Element>();
    (window as Window & { __etailLoadedSvgImages?: WeakSet<Element> }).__etailLoadedSvgImages = loaded;
    document.addEventListener("load", event => {
      if (event.target instanceof SVGImageElement) loaded.add(event.target);
    }, true);
  });
  await page.route("**/*", async route => {
    const request = route.request();
    if (new RegExp(`/_next/static/media/${symbolName}\\.[^/]+\\.png$`).test(new URL(request.url()).pathname)) symbolRequested = true;
    if (["stylesheet", "script"].includes(request.resourceType())) await resourcesReady;
    await route.continue();
  });
  for (const path of ["/", "/use-cases/software-platforms", "/use-cases/switch-merchant-services", "/services/merchant-onboarding", "/use-cases/software-platforms/partnerships", "/use-cases/software-platforms/payment-models", "/services/payment-facilitator", "/company/contact"]) {
    const embedded = ["/", "/use-cases/software-platforms", "/use-cases/switch-merchant-services", "/use-cases/software-platforms/partnerships", "/services/payment-facilitator"].includes(path);
    symbolName = path === "/services/merchant-onboarding" ? "trolleys-portal-logo" : "symbol";
    for (const refresh of [false, true]) {
      symbolRequested = false;
      resourcesReady = new Promise<void>(resolve => { releaseResources = resolve; });
      try {
        if (refresh) await page.reload({ waitUntil: "commit" });
        else await page.goto(path, { waitUntil: "commit" });
        if (!embedded && path !== "/services/merchant-onboarding") {
          await expect.poll(async () => symbolRequested || page.locator(`img[src*="/${symbolName}."], image[href*="/${symbolName}."]`).evaluateAll(images => {
            const loaded = (window as Window & { __etailLoadedSvgImages?: WeakSet<Element> }).__etailLoadedSvgImages;
            return images.some(image => image instanceof HTMLImageElement ? image.complete && image.naturalWidth > 0 : loaded?.has(image) === true);
          }), { message: `${path} must request or already have its opening symbol before layout and hydration` }).toBe(true);
        }
      } finally { releaseResources(); }
      await page.waitForLoadState("load");
      const preloads = page.locator(`head link[rel="preload"][as="image"][href*="/${symbolName}."]`);
      if (path === "/services/merchant-onboarding") {
        expect(symbolRequested).toBe(false);
        await expect(page.locator("main .brand-image-trolleys")).toHaveCSS("content", /url\("data:image\/webp;base64,/);
        await expect(preloads).toHaveCount(0);
      } else if (embedded) {
        const mark = page.locator('[data-company-art] .brand-image-symbol, [data-attention-art] .brand-image-symbol, [data-service-workflow="partnerships"] .brand-image-symbol, .facilitator-brand');
        await expect(mark).toHaveCount(1);
        await expect(mark).toHaveCSS("content", /url\("data:image\/webp;base64,/);
        await expectDecodedBrandMarks(mark);
        // Other artwork and selectively prefetched routes may still use the PNG.
        // Only the opening artwork has switched to embedded delivery.
        await expect(page.locator('[data-company-art] img[src*="/symbol."], [data-attention-art] img[src*="/symbol."], [data-service-workflow="partnerships"] img[src*="/symbol."], .facilitator-etail img[src*="/symbol."]')).toHaveCount(0);
        if (["/use-cases/software-platforms/partnerships", "/services/payment-facilitator"].includes(path)) {
          expect(symbolRequested).toBe(false);
          await expect(preloads).toHaveCount(0);
        }
      } else await expect(preloads).toHaveCount(1);
      await expect(page.locator(`img[src*="/${symbolName}."][loading="lazy"]`)).toHaveCount(0);
      expect(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)).toBe(false);
    }
  }
});
