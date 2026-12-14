import { createHash } from "node:crypto";
import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { openMainNavigation } from "./public-header";
import { openFooterGroup } from "./public-footer";

const path = "/use-cases/no-code-checkout-experience";

test("no-code setup is readable, accessible and does not load a payment runtime", async ({ page, baseURL }) => {
  const origin = new URL(baseURL!).origin;
  const external: string[] = [];
  const errors: string[] = [];
  page.on("request", request => { if (new URL(request.url()).origin !== origin) external.push(request.url()); });
  page.on("pageerror", error => errors.push(error.message));
  await page.goto(path + "#setup");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://etaildepot.com" + path);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  const setup = page.locator("#setup");
  await expect(page.locator("#checkout-setup-title")).toBeInViewport();
  await expect(setup.locator("h3")).toHaveText(["Open Pay by Link", "Create your payment link", "Share the link or QR code", "Check the payment"]);
  await expect(setup.getByRole("link", { name: "No-code integration", exact: true })).toHaveAttribute("href", "/resources/no-coding-integration");
  await expect(setup.getByRole("link", { name: /Cybersource Business Center/ })).toHaveAttribute("href", "https://businesscenter.cybersource.com");
  await expect(page.locator("#checkout-options h3")).toHaveText(["Share a payment link.", "Send a customer an invoice.", "Collect payments on a schedule."]);
  await expect(page.locator("#invoicing").getByRole("link", { name: "See invoice guidance", exact: true })).toHaveAttribute("href", "/developers/developer-tools#payment-requests");
  await expect(page.locator("#recurring-billing").getByRole("link", { name: "See recurring billing guidance", exact: true })).toHaveAttribute("href", "/developers/developer-tools#payment-requests");
  await expect(page.locator("main input, main form, main iframe")).toHaveCount(0);
  const checkout = page.locator("[data-hosted-checkout]");
  await expect(checkout).toContainText("Live checkout");
  await expect(checkout.locator("#checkout-status")).toHaveText("Choose $1 USD or more. If you pay, Etail Depot receives a real payment for this experience. No product or automatic refund.");
  await expect(checkout.locator("button, input, form, iframe")).toHaveCount(0);
  await expect(checkout.getByRole("link")).toHaveCount(1);
  await expect(checkout.locator('a[href^="tel:"]')).toHaveCount(0);
  const link = checkout.getByRole("link", { name: "Open checkout in a new tab" });
  await expect(link).toHaveAttribute("aria-describedby", "checkout-status");
  await expect(link).toHaveAttribute("target", "_blank");
  await expect(link).toHaveAttribute("rel", "noopener noreferrer nofollow");
  await expect(link).toHaveAttribute("referrerpolicy", "no-referrer");
  const href = await link.getAttribute("href");
  expect(href).toMatch(/^https:\/\/businesscenter\.cybersource\.com\/ebc2\/payByLink\/pay\/[A-Za-z0-9_-]+$/);
  // Pin the independently decoded, operator-approved pair. Do not visit the live gateway in CI.
  expect(createHash("sha256").update(href!).digest("hex")).toBe("54020d698f7cc87471e16a74a6c1736d53409e2232a138ba4ebc48394cf10473");
  const qr = checkout.getByRole("img", { name: "QR code for the same Etail Depot checkout" });
  await expect(qr).toBeVisible();
  const qrUrl = new URL((await qr.getAttribute("src"))!, page.url());
  expect(qrUrl.origin).toBe(origin);
  const qrResponse = await page.request.get(qrUrl.href);
  expect(qrResponse.status()).toBe(200);
  expect(createHash("sha256").update(await qrResponse.body()).digest("hex")).toBe("b27679d70a2e5a9db1bd975b7bf4942a082b70ac54f1cf988c7577ab6e6d8835");
  await expect(setup).not.toContainText(/shared secret|API key|key file path|capture context/i);
  await page.reload();
  await expect(page.locator("#checkout-setup-title")).toBeInViewport();
  const disclosure = setup.locator("details");
  await disclosure.locator("summary").click();
  await expect(disclosure).toHaveAttribute("open", "");
  await expect(disclosure).toContainText("Paste your payment link into its destination field");
  const audit = await new AxeBuilder({ page }).include("main").analyze();
  expect(audit.violations).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  expect(external).toEqual([]);
  expect(errors).toEqual([]);
});

test("the website button instructions work without JavaScript at phone and desktop widths", async ({ browser, baseURL }) => {
  for (const width of [320, 1440]) {
    const context = await browser.newContext({ baseURL, javaScriptEnabled: false, viewport: { width, height: 900 } });
    try {
      const page = await context.newPage();
      await page.goto(path + "#share-payment-link");
      const checkout = page.locator("[data-hosted-checkout]");
      const button = checkout.getByRole("link", { name: "Open checkout in a new tab" });
      const qr = checkout.locator("figure img");
      await expect(button).toBeVisible();
      await expect(qr).toBeVisible();
      const [buttonBox, qrBox] = await Promise.all([button.boundingBox(), qr.boundingBox()]);
      if (!buttonBox || !qrBox) throw new Error("Missing checkout button or QR code");
      if (width === 1440) {
        expect(qrBox.x).toBeGreaterThan(buttonBox.x + buttonBox.width);
      } else {
        expect(qrBox.y).toBeGreaterThan(buttonBox.y + buttonBox.height);
      }
      await expect(checkout.locator("#checkout-status")).toContainText("real payment");
      const disclosure = page.locator("#share-payment-link details");
      await disclosure.locator("summary").focus();
      await page.keyboard.press("Enter");
      await expect(disclosure).toHaveAttribute("open", "");
      await expect(disclosure.getByText("Open the button to check that it leads to the correct payment page.")).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
      await page.locator("#setup").getByRole("link", { name: "Set up your account", exact: true }).focus();
      await page.keyboard.press("Enter");
      await expect(page).toHaveURL(/\/resources\/merchant-account-setup$/);
    } finally { await context.close(); }
  }
});

test("no-code checkout belongs to Use cases in the text-only header and branded footer", async ({ page }) => {
  await page.goto("/");
  const navigation = await openMainNavigation(page, "Use cases");
  const useCases = navigation.locator("details").filter({ has: page.locator("summary").filter({ hasText: /^Use cases$/ }) });
  const headerLink = useCases.getByRole("link", { name: "No code checkout experience", exact: true });
  await expect(headerLink).toHaveAttribute("href", path);
  await expect(headerLink.locator("img, svg, .inline-brand-image")).toHaveCount(0);
  const resources = navigation.locator("details").filter({ has: page.locator("summary").filter({ hasText: /^Resources$/ }) });
  await expect(resources.locator("a")).toHaveText(["Merchant account setup", "No-code integration", "Shopify integration", "WooCommerce integration", "Apple Pay integration", "Guides", "Help center"]);
  await headerLink.click();
  await expect(page).toHaveURL(new RegExp(path + "$"));
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Accept payments with a link or QR code.");
  const closedNavigation = page.getByRole("banner").getByRole("navigation", { name: "Main navigation", includeHidden: true });
  await expect(closedNavigation.locator("summary").filter({ hasText: /^Use cases$/ })).toHaveClass("is-current");
  const footerGroup = await openFooterGroup(page, "Use cases");
  await expect(footerGroup.locator("a")).toHaveText(["Online businesses", "Software platforms", "Switch merchant services", "No code checkout experience"]);
  const footerLink = footerGroup.getByRole("link", { name: "No code checkout experience", exact: true });
  await expect(footerLink).toHaveAttribute("href", path);
  await expect(footerLink.locator(".public-footer-guide-brand")).toHaveCount(0);
  await expect(page.locator(".public-footer-navigation .public-footer-guide-brand")).toHaveCount(4);
  await expect(page.getByRole("contentinfo").locator('a[href="/resources/no-code-checkout-experience"]')).toHaveCount(0);
  await footerLink.click();
  await expect(page).toHaveURL(new RegExp(path + "$"));
});

const integrationGuide = "/resources/no-coding-integration";

test("No-code integration has a complete, accessible screenshot walkthrough", async ({ page, baseURL }) => {
  const external: string[] = [];
  const errors: string[] = [];
  page.on("request", request => { if (new URL(request.url()).origin !== new URL(baseURL!).origin) external.push(request.url()); });
  page.on("pageerror", error => errors.push(error.message));
  await page.goto(integrationGuide);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("No-code integration");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://etaildepot.com" + integrationGuide);
  const article = page.locator("main article");
  await expect(article.locator("section > h2")).toHaveText([
    "1. Open Pay by Link", "2. Set your checkout branding", "3. Create a payment link",
    "4. Share your checkout", "5. See what customers do", "6. Check the payment",
  ]);
  await expect(article).toContainText("check authorization and settlement separately.");
  await expect(article.locator("form, input, iframe")).toHaveCount(0);
  await expect(article.getByRole("link", { name: /Open Cybersource Business Center/ })).toHaveAttribute("href", "https://businesscenter.cybersource.com");
  const screenshot = article.getByRole("link", { name: "Enlarge Pay by Link → Manage Links", exact: true });
  await screenshot.click();
  const dialog = page.getByRole("dialog", { name: "Pay by Link → Manage Links", exact: true });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("button", { name: "Close", exact: true })).toBeFocused();
  await expect.poll(() => dialog.locator("img").evaluate(image => {
    const img = image as HTMLImageElement;
    return img.complete && img.naturalWidth > 0 && Math.abs(img.getBoundingClientRect().width - img.naturalWidth) < 1;
  })).toBe(true);
  const dialogAudit = await new AxeBuilder({ page }).include('dialog[open]').analyze();
  expect(dialogAudit.violations).toEqual([]);
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
  await expect(screenshot).toBeFocused();
  const optional = article.locator("details").filter({ has: page.getByText("Optional settings: result pages and extra fields", { exact: true }) });
  await optional.locator("summary").click();
  await expect(optional).toContainText("leave the result URLs blank");
  await expect(optional.getByRole("link", { name: "Enlarge Settings → Custom Fields", exact: true })).toBeVisible();
  await expect.poll(() => article.locator("figure > a img").evaluateAll(images => images.every(image => {
    const img = image as HTMLImageElement;
    return img.complete && img.naturalWidth > 0 && img.width > 0;
  }))).toBe(true);
  const audit = await new AxeBuilder({ page }).include("main").analyze();
  expect(audit.violations).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  expect(external).toEqual([]);
  expect(errors).toEqual([]);
});

test("No-code integration is reachable through Resources on desktop and mobile", async ({ page }) => {
  await page.goto("/");
  const nav = await openMainNavigation(page, "Resources");
  const link = nav.getByRole("link", { name: "No-code integration", exact: true });
  await expect(link.locator("img, svg, .inline-brand-image")).toHaveCount(0);
  await link.click();
  await expect(page).toHaveURL(new RegExp(integrationGuide + "$"));
  const resources = await openFooterGroup(page, "Resources");
  const footerLink = resources.getByRole("link", { name: "No-code integration", exact: true });
  await expect(footerLink).toHaveAttribute("href", integrationGuide);
  await expect(footerLink.locator(".public-footer-guide-brand")).toBeVisible();
  await page.goto(path + "#setup");
  await page.locator("#setup").getByRole("link", { name: "No-code integration", exact: true }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("No-code integration");
});

test("No-code integration steps and full-size screenshots remain usable without JavaScript", async ({ browser, baseURL }) => {
  for (const width of [320, 1440]) {
    const context = await browser.newContext({ baseURL, javaScriptEnabled: false, viewport: { width, height: 900 } });
    try {
      const page = await context.newPage();
      await page.goto(integrationGuide + "#create-payment-link");
      await expect(page.locator("#create-payment-link-title")).toBeInViewport();
      const screenshot = page.getByRole("link", { name: "Enlarge Create pay by link → Item Details", exact: true });
      const imageResponse = await context.request.get((await screenshot.getAttribute("href"))!);
      expect(imageResponse.ok()).toBe(true);
      expect(imageResponse.headers()["content-type"]).toContain("image/webp");
      await page.getByText("Optional settings: result pages and extra fields", { exact: true }).click();
      await expect(page.getByRole("heading", { name: "Collect an extra detail" })).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
    } finally { await context.close(); }
  }
});

test("No-code integration supports every step link and screenshot on a complete walkthrough", async ({ page }, testInfo) => {
  const steps = ["open-business-center", "brand-checkout", "create-payment-link", "share-payment-link", "customer-checkout", "check-payment"];
  await page.goto(integrationGuide);
  for (const [index, id] of steps.entries()) {
    const mobileContents = page.locator(".docs-mobile-toc");
    const useMobileContents = await mobileContents.isVisible();
    if (useMobileContents && await mobileContents.getAttribute("open") === null) await mobileContents.locator("summary").click();
    const contents = page.locator(useMobileContents ? ".docs-mobile-toc" : ".docs-toc");
    await contents.locator(`a[href="#${id}"]`).click();
    await expect(page).toHaveURL(new RegExp(`#${id}$`));
    const heading = page.locator(`#${id}-title`);
    await expect(heading).toBeInViewport();
    await page.reload();
    await expect(heading).toBeInViewport();
    await expect.poll(() => page.locator(`#${id} figure > a img`).evaluateAll(images => images.every(image => {
      const img = image as HTMLImageElement;
      return img.complete && img.naturalWidth > 0;
    }))).toBe(true);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
    if (process.env.NO_CODING_GUIDE_EVIDENCE_DIR) await page.screenshot({ path: `${process.env.NO_CODING_GUIDE_EVIDENCE_DIR}/${testInfo.project.name}-step-${index + 1}.png` });
  }

  const article = page.locator("main article");
  for (const details of await article.locator("section details").all()) {
    if (await details.getAttribute("open") === null) await details.locator("summary").click();
  }
  const screenshots = article.locator("figure > a");
  await expect(screenshots).toHaveCount(14);
  for (const [index, screenshot] of (await screenshots.all()).entries()) {
    const imageResponse = await page.request.get((await screenshot.getAttribute("href"))!);
    expect(imageResponse.status()).toBe(200);
    expect(imageResponse.headers()["content-type"]).toContain("image/webp");
    await screenshot.click();
    const dialog = page.locator("dialog[open]");
    await expect(dialog).toHaveCount(1);
    await expect(dialog.getByRole("button", { name: "Close", exact: true })).toBeFocused();
    await expect.poll(() => dialog.locator("img").evaluate(image => {
      const img = image as HTMLImageElement;
      return img.complete && img.naturalWidth > 0;
    })).toBe(true);
    const scrollRegion = dialog.getByRole("region");
    await scrollRegion.focus();
    await scrollRegion.scrollIntoViewIfNeeded();
    await expect(scrollRegion).toBeFocused();
    const hasHorizontalOverflow = await scrollRegion.evaluate(region => region.scrollWidth > region.clientWidth);
    if (hasHorizontalOverflow) {
      // WebKit needs a sustained native keypress to start keyboard scrolling.
      await scrollRegion.press("ArrowRight", { delay: 200 });
      await expect.poll(() => scrollRegion.evaluate(region => region.scrollLeft)).toBeGreaterThan(0);
    }
    if (index % 2) await dialog.getByRole("button", { name: "Close", exact: true }).click();
    else await page.keyboard.press("Escape");
    await expect(dialog).toHaveCount(0);
    await expect(screenshot).toBeFocused();
  }

  const support = article.getByRole("link", { name: "contact Trolleys support", exact: true });
  await support.click();
  await expect(page).toHaveURL(/\/company\/contact#account-support$/);
  await expect(page.locator("#account-support")).toBeInViewport();
  await page.goBack();
  await expect(page.getByRole("heading", { name: "No-code integration", exact: true })).toHaveCount(1);
});
