import Link from "next/link";
import { Icon } from "@/shared/ui/icon";
import { ReadingGuide } from "@/shared/ui/reading-guide/reading-guide";
import { applePayArticle, applePaySessionFields, applePaySources } from "./content";
import { applePayJsonLd } from "./metadata";
import { GuideScreenshot } from "../no-coding/guide-screenshot";
import setupScreen from "./assets/apple-pay-setup.jpg";
import s from "./apple-pay-guide.module.css";

function Owner({ children }: { children: React.ReactNode }) {
  return <p className={s.owner}>{children}</p>;
}
function Detail({ title, children }: { title: string; children: React.ReactNode }) {
  return <details className={s.detail}><summary>{title}</summary><div>{children}</div></details>;
}
function Source({ href, children }: { href: string; children: React.ReactNode }) {
  return <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>;
}

export function ApplePayIntegrationPage() {
  return <ReadingGuide title="Apple Pay integration" article={applePayArticle} jsonLd={applePayJsonLd()}
    heading={<span className="docs-audience">Cybersource Unified Checkout · Merchant and web team</span>}
    notice={<div className={s.overview} role="group" aria-label="Apple Pay setup overview">
      <div><Icon name="business" /><strong>Business Center</strong><span>Enable and enroll</span></div>
      <div><Icon name="link" /><strong>Your website</strong><span>Publish and verify</span></div>
      <div><Icon name="card" /><strong>Checkout</strong><span>Configure and test</span></div>
    </div>}
    sectionContent={{
      "confirm-account": <div className={s.content}>
        <Owner>Merchant · Trolleys implementation team</Owner>
        <p>Ask Trolleys to confirm Apple Pay for the store’s gateway account, processor and card networks. Include the store or DBA, processing MID, checkout domains and whether you are preparing test or live checkout.</p>
        <p>Use the Organization ID and username paired with that store in your welcome email. Your Back Office Operations Portal login is separate.</p>
        <p>Start with a test account confirmed by the implementation team. A live account does not provide sandbox access automatically.</p>
        <p className={s.environment}><strong>Test first.</strong> Use the test account and test checkout through step 5. The screenshot below shows a sandbox account. Follow the setup available in your test Business Center; Apple does not require domain verification on its sandbox servers. For production, every checkout hostname needs verification. Complete the live setup in step 6.</p>
        <Detail title="Is this the right guide for my website?">
          <p>This guide covers Apple Pay inside an existing Unified Checkout integration. If checkout is not connected yet, begin with <Link href="/developers/getting-started" prefetch={false}>Getting started</Link>.</p>
          <p>For <Link href="/resources/shopify-gateway-integration" prefetch={false}>Shopify</Link>, <Link href="/resources/woocommerce-gateway-integration" prefetch={false}>WooCommerce</Link> or <Link href="/resources/no-coding-integration" prefetch={false}>Pay by Link</Link>, follow that integration’s supported wallet settings. Do not add custom session code to a hosted platform unless its integration requires it.</p>
        </Detail>
      </div>,
      "enroll-apple-pay": <div className={s.content}>
        <Owner>Merchant · Business Center</Owner>
        <div className={s.portals}>
          <Source href="https://businesscentertest.cybersource.com/ebc2/">Open test Business Center</Source>
          <Source href="https://businesscenter.cybersource.com/">Open live Business Center</Source>
        </div>
        <p>Use the sign-in address supplied for your account if it differs. Confirm the store and environment before continuing.</p>
        <ol className="docs-steps">
          <li><span className="docs-step-number" aria-hidden="true">1</span><div><h3>Open Unified Checkout</h3><p>Select <strong>Payment Configuration → Unified Checkout</strong>.</p></div></li>
          <li><span className="docs-step-number" aria-hidden="true">2</span><div><h3>Open Apple Pay and check the display name</h3><p>Select <strong>Set Up</strong> in the Apple Pay section. On the screen below, use <strong>Edit</strong> beside <strong>Display name</strong> to enter the name customers recognize for your store.</p></div></li>
          <li><span className="docs-step-number" aria-hidden="true">3</span><div><h3>Download the certificate</h3><p>Under <strong>1. Download Certificate</strong>, select <strong>Download the Apple Pay verification certificate here.</strong> Keep this screen open for the verification step.</p></div></li>
        </ol>
        <GuideScreenshot id="apple-pay-setup" image={{ image: setupScreen, variants: [setupScreen], displayWidth: 820 }} title="Apple Pay setup in Business Center" alt="Cybersource Apple Pay setup with Display name and Edit, followed by Download Certificate, Host the Certificate, and Verify the domain with a Verify domain button. The displayed business name is Sandbox Business Name." />
        <p>Cybersource calls this download a <strong>certificate</strong>. For this step, it is the public domain association file. The same setup file can be hosted on multiple checkout domains, but each domain still needs verification.</p>
        <div className={s.file}><Icon name="document" /><div><span>Keep the original filename</span><code>apple-developer-merchantid-domain-association</code></div></div>
        <p>Send the downloaded file to your web team unchanged. Do not add <code>.txt</code>. This file is public; it is not your private API key or a <code>.p12</code> certificate.</p>
        <Detail title="The screen asks for an Apple merchant ID or a CSR">
          <p>The setup shown above asks you to download, host and verify the domain file. If your screen instead asks you to create a certificate signing request or upload private key material, confirm the correct Unified Checkout enrollment with Trolleys before continuing.</p>
        </Detail>
      </div>,
      "verify-domain": <div className={s.content}>
        <Owner>Web team, then merchant</Owner>
        <p>Follow <strong>2. Host the Certificate</strong> on the setup screen. Publish the downloaded file at the root of the website where checkout runs, inside <code>.well-known</code>. Replace the sample hostname below with your checkout hostname.</p>
        <figure className={s.domain} aria-label="Apple Pay verification file location">
          <figcaption><Icon name="lock" /> The address Apple checks</figcaption>
          <code>https://<strong>checkout.example.com</strong>/.well-known/apple-developer-merchantid-domain-association</code>
          <dl><div><dt>Hostname</dt><dd>Where your checkout runs</dd></div><div><dt>Folder</dt><dd><code>.well-known</code> with the leading dot</dd></div><div><dt>File</dt><dd>The unchanged download from setup</dd></div></dl>
        </figure>
        <ol className="docs-steps">
          <li><span className="docs-step-number" aria-hidden="true">1</span><div><h3>Open the file address</h3><p>Check from another network if possible. It must return the file with <strong>HTTP 200</strong> over valid HTTPS, without a redirect, sign-in or security challenge. Your homepage appearing here is not a successful file check.</p></div></li>
          <li><span className="docs-step-number" aria-hidden="true">2</span><div><h3>Return to Apple Pay setup</h3><p>Under <strong>3. Verify the domain</strong>, select <strong>Verify domain</strong>, enter the matching domain name and complete the verification. Review any terms requested by the setup screen. Confirm success before continuing.</p></div></li>
        </ol>
        <p>Register each hostname that actually hosts Apple Pay. <code>example.com</code>, <code>www.example.com</code> and <code>checkout.example.com</code> are separate. Do not rely on one hostname redirecting to another.</p>
        <Detail title="Accepting nonprofit donations?">
          <p>Nonprofits need additional Apple Pay approval before accepting donations. Read <Source href="https://developer.apple.com/apple-pay/nonprofits/">Apple Pay for Donations</Source> and confirm your account’s eligibility with Trolleys before enabling it.</p>
        </Detail>
        <Detail title="My site editor cannot upload this file">
          <p>Ask your web host how to serve the exact verification address. An upload to the media library usually has a different URL. Keep the required file address accessible without opening private folders or disabling website security.</p>
        </Detail>
      </div>,
      "enable-checkout": <div className={s.content}>
        <Owner>Web team · Test checkout</Owner>
        <p>In your test checkout’s existing server integration, add <code>APPLEPAY</code> to the existing <code>allowedPaymentTypes</code> in the server request to <code>POST /uc/v1/sessions</code>. Keep <code>PANENTRY</code> for card entry and preserve other enabled methods already offered.</p>
        <figure className={s.code}><figcaption>Session fields for a checkout that currently offers card entry</figcaption><pre tabIndex={0} role="region" aria-label="Session JSON fragment. Scroll horizontally if needed."><code>{JSON.stringify(applePaySessionFields, null, 2)}</code></pre></figure>
        <p>This is a fragment, not a complete request. Keep the existing order data, processing configuration and account security controls. Match <code>targetOrigins</code> to the exact HTTPS checkout origin, including its subdomain and any port. Wildcards are not supported.</p>
        <p>Adding <code>APPLEPAY</code> does not activate the service on the account. Keep the card networks approved for your processor and Apple Pay setup.</p>
        <Detail title="Keep payment and order checks in place">
          <p>Use your existing <Link href="/developers/api-reference#payment-status" prefetch={false}>server verification and order matching</Link>. Check the transaction reference, amount, currency and payment status. A wallet confirmation or a transient token alone does not mean that the order is paid.</p>
          <p>If checkout already processes the payment through <code>completeMandate</code>, do not submit it again as a new payment. Follow your integration’s result contract and resolve an unclear outcome before retrying.</p>
        </Detail>
      </div>,
      "test-apple-pay": <div className={s.content}>
        <Owner>Web team · Merchant</Owner>
        <p>Use an Apple sandbox tester and Apple test card on a supported test device. Use Cybersource test credentials and the test API host. Personal cards belong in the separately authorized live check.</p>
        <Detail title="Prepare the Apple test device">
          <p>Your web team needs access to the Apple developer tools required for sandbox testing. Create a sandbox tester in App Store Connect, sign in on the test device as Apple directs and add an Apple test card to Wallet. A spare device avoids disrupting a personal Apple Account.</p>
          <p>Follow <Source href={applePaySources.testDevice}>Cybersource’s test-device setup</Source> and <Source href={applePaySources.sandbox}>Apple’s current sandbox instructions and test cards</Source>.</p>
          <p>The sandbox setup is separate from live enrollment. A sandbox payment does not prove that your production account and checkout domains are ready.</p>
        </Detail>
        <dl className={s.checks}>
          <div><dt>Pay</dt><dd>Complete a sandbox Apple Pay payment. Match its amount, currency, reference and actual authorization or capture status in <strong>Transaction Management → Transactions</strong>.</dd></div>
          <div><dt>Cancel</dt><dd>Close the Apple Pay sheet. The order must not be marked paid or fulfilled solely because the wallet opened. Check any payment already in progress before retrying.</dd></div>
          <div><dt>Use a card</dt><dd>Confirm ordinary card entry still works on phone and desktop, including when Apple Pay is unavailable.</dd></div>
          <div><dt>Return funds</dt><dd>Check the supported reversal or refund against the original sandbox transaction. A captured payment and an authorization hold need different actions.</dd></div>
        </dl>
        <p>Apple Pay availability depends on the integration, browser, device and eligible card. Supported third-party browsers can offer an iPhone code-scanning flow; confirm that your Unified Checkout version supports it before relying on that experience.</p>
        <p>Record the device, browser, environment, result and transaction reference. Resolve failed or blocked checks with the implementation team before launch.</p>
      </div>,
      "go-live": <div className={s.content}>
        <Owner>Merchant · Web team · Trolleys implementation team</Owner>
        <ol className="docs-steps">
          <li><span className="docs-step-number" aria-hidden="true">1</span><div><h3>Confirm production enrollment</h3><p>Check Apple Pay on the correct live gateway account. Use the association file supplied for that setup and verify each live checkout hostname.</p></div></li>
          <li><span className="docs-step-number" aria-hidden="true">2</span><div><h3>Check the live connection</h3><p>Use live credentials, the production API host and the live HTTPS origins. Keep test credentials and test cards out of production.</p></div></li>
          <li><span className="docs-step-number" aria-hidden="true">3</span><div><h3>Agree one real payment check</h3><p>With the merchant’s authorization, use a real card for a small payment. Confirm its actual status, then arrange the appropriate reversal or refund. Live checks move real money and may incur fees.</p></div></li>
        </ol>
        <p>Keep the domain file available after launch. Include it in hosting moves and website changes, and recheck the setup when you add another checkout domain.</p>
        <Link className="docs-text-link" href="/developers/testing#production-readiness" prefetch={false}>Review the launch handoff</Link>
      </div>,
      troubleshooting: <div className={s.content}>
        <Detail title="Apple Pay or Set Up is missing">
          <p>Ask Trolleys to check the store’s gateway account, Unified Checkout and Apple Pay enablement, and your user permissions. Account approval alone does not confirm every payment method is ready.</p>
        </Detail>
        <Detail title="Domain verification fails">
          <p>Check the exact hostname, unchanged filename, valid HTTPS and direct file response. Remove unintended redirects or access challenges for this public file. Confirm that you are following the intended account’s setup.</p>
        </Detail>
        <Detail title="The button is missing or payment fails">
          <p>Check account enablement, payment types, checkout origins and supported browser, device and card. For a decline, review the gateway result before assuming a card brand is unsupported. For an unclear result, inspect the original transaction before another attempt.</p>
        </Detail>
        <p>For help, give <Link href="/company/contact#integration" prefetch={false}>Trolleys integration support</Link> the store, environment, checkout domain, device/browser and a redacted screenshot. Never send passwords, private keys, full card details or complete payment tokens.</p>
        <div className={s.sources}><p>Sources</p><ul>
          <li><Source href={applePaySources.enrollment}>Cybersource: Apple Pay enrollment</Source></li>
          <li><Source href={applePaySources.paymentTypes}>Cybersource: payment types</Source> · <Source href={applePaySources.origins}>checkout origins</Source> · <Source href={applePaySources.configuration}>configuration priority</Source></li>
          <li><Source href={applePaySources.domain}>Apple: domain verification</Source> · <Source href={applePaySources.browsers}>browser support</Source></li>
        </ul></div>
      </div>,
    }}
  />;
}
