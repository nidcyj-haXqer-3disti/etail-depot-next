import Link from "next/link";
import { Icon } from "@/shared/ui/icon";
import { ReadingGuide } from "@/shared/ui/reading-guide/reading-guide";
import { developerJsonLd } from "../metadata";
import { DeveloperNavigation } from "../navigation";
import { developerToolReferences, developerToolsArticle, developerToolsContents } from "./content";

function Source({ href, children }: { href: string; children: React.ReactNode }) {
  return <a className="docs-text-link" href={href} rel="noreferrer">{children}<Icon name="external" /></a>;
}

function IntegrationTools() {
  return <>
    <p>These are Cybersource resources for your checkout integration. Etail does not provide a separate API or SDK for this connection. No API integration with the Back Office Operations Portal is required for standard merchant checkout.</p>
    <dl className="docs-facts">
      <div><dt>Build the checkout flow</dt><dd>Use the current Unified Checkout guide for the server session, browser library and payment result.<br /><Source href={developerToolReferences.checkout}>Official Unified Checkout guide</Source></dd></div>
      <div><dt>Make server requests</dt><dd>Choose the official REST SDK for your server language. Check its current release, authentication support and installation instructions. Samples are a starting point; they do not supply your complete order, recovery or security system.<br /><Source href={developerToolReferences.sdks}>Cybersource REST SDKs and samples</Source></dd></div>
    </dl>
    <p>The REST SDK runs on your server. The separate Unified Checkout browser library displays the payment interface. Load its URL and integrity value from the session response; do not put server credentials into the browser.</p>
    <p>Using Shopify or WooCommerce? Start with the <Link prefetch={false} href="/developers/getting-started#checkout">platform setup path</Link> before selecting an SDK.</p>
    <Link prefetch={false} className="docs-text-link" href="/developers/api-reference">Follow our connection walkthrough</Link>
  </>;
}

function SandboxTools() {
  return <>
    <dl className="docs-facts">
      <div><dt>API reference</dt><dd>Inspect request fields and operation responses in the official interactive console. Confirm the test environment before sending a request; the console’s name does not make a request safe to run in production.<br /><Source href={developerToolReferences.api}>Open the Cybersource API reference</Source></dd></div>
      <div><dt>Postman and test data</dt><dd>The official sandbox utilities page links to Cybersource’s Postman collection and processor test guides. Use a private test environment and keep credentials out of shared collections or exports.<br /><Source href={developerToolReferences.sandbox}>Open sandbox utilities</Source></dd></div>
      <div><dt>Response codes</dt><dd>Read the operation status and reason as well as the HTTP response. A successful HTTP request is not enough to mark an order paid.<br /><Source href={developerToolReferences.reasons}>Unified Checkout reason codes</Source><br /><Source href={developerToolReferences.responses}>Other REST response codes</Source></dd></div>
    </dl>
    <Link prefetch={false} className="docs-text-link" href="/developers/testing#acceptance-tests">Run the checkout test scenarios</Link>
  </>;
}

function Troubleshooting() {
  return <>
    <div className="docs-details">
      <details><summary>The session request is rejected<span aria-hidden="true">+</span></summary>
        <p>Check the API host, gateway account, credential type and request fields. Read the response reason and field details. Correct the configuration before retrying; changing to live credentials is not a workaround for a sandbox error.</p>
        <Link prefetch={false} className="docs-text-link" href="/developers/api-reference#create-session">Check the session request</Link>
      </details>
      <details><summary>The payment form or a wallet does not appear<span aria-hidden="true">+</span></summary>
        <p>Check the exact HTTPS origin, session expiry, returned library and integrity value, mount container and blocked network or content security policy requests. For a wallet, also check account enablement, supported device and wallet setup. Keep security checks enabled while correcting the configuration.</p>
        <Source href={developerToolReferences.troubleshooting}>Check initialization and display problems</Source>
      </details>
      <details><summary>The SDK reports an error<span aria-hidden="true">+</span></summary>
        <p>A thrown or rejected <code>UnifiedCheckoutError</code> reports <code>reason</code>. A client <code>error</code> event reports <code>code</code>. Record which channel produced it and the available <code>correlationId</code>, without copying tokens or payment details.</p>
        <p>The error message alone does not establish the final payment outcome. If payment may have started, check the original attempt before offering another payment.</p>
        <Source href={developerToolReferences.errors}>Read the SDK error reference</Source>
      </details>
      <details><summary>The customer paid but the order is still waiting<span aria-hidden="true">+</span></summary>
        <p>Check the original operation in the correct gateway account, then inspect the browser result handler, notification receipt and saved processing work. A missing browser response or empty report does not prove a decline. Do not create a new charge to discover the result.</p>
        <Link prefetch={false} className="docs-text-link" href="/developers/api-reference#uncertain-result">Recover the original attempt</Link>
      </details>
      <details><summary>A payment notification is missing or rejected<span aria-hidden="true">+</span></summary>
        <p>Check subscription status, environment, organization scope and receiver reachability with the authorized operator. Then check decryption, signature verification, durable receipt and processing failures. Do not bypass verification to make a message pass.</p>
        <Link prefetch={false} className="docs-text-link" href="/developers/webhooks#event-handler">Check notification recovery</Link>
      </details>
    </div>
    <Link prefetch={false} className="docs-text-link" href="#support-handoff">Still blocked? Prepare a support request</Link>
  </>;
}

function AccountRecords() {
  return <>
    <dl className="docs-facts">
      <div><dt>Cybersource Business Center</dt><dd>Use the gateway account for the store. Inspect the transaction and related operations, check payment configuration and manage API credentials through authorized roles.</dd></div>
      <div><dt>Back Office Operations Portal</dt><dd>Use your assigned merchant access to review activity, funding, disputes and account maintenance. Select the correct MID and DBA. Reporting periods and available records can differ from the gateway.</dd></div>
    </dl>
    <Link prefetch={false} className="docs-text-link" href="/developers/getting-started#portal-access">Open the correct merchant portal</Link>
    <div className="docs-details"><details>
      <summary>Transaction lookup for developers<span aria-hidden="true">+</span></summary>
      <p>Cybersource’s Transaction Search and Details API supports reporting and investigation. Use the original request ID or order reference and check account scope, dates and time zone. It is not a real-time payment authorization service.</p>
      <p>Records can take time to appear. An empty search result does not establish that a payment failed or that it is safe to charge again. Preserve the unresolved attempt and use the recovery procedure for the original operation.</p>
      <div className="docs-context"><Source href={developerToolReferences.transactions}>Transaction Search and Details API</Source><Link prefetch={false} className="docs-text-link" href="/developers/api-reference#uncertain-result">Recover an uncertain payment</Link></div>
    </details></div>
  </>;
}

function HostedTools() {
  return <>
    <dl className="docs-facts">
      <div><dt>Virtual Terminal</dt><dd>An authorized merchant user can enter a payment in the Business Center when the account permits it. It is not the customer’s website checkout and does not require a Unified Checkout integration.</dd></div>
      <div><dt>Hosted links and invoices</dt><dd>Availability depends on the provider service and account setup. Do not assume Pay by Link or invoicing is included because you can sign in. Confirm access, supported payment methods and the setup process before offering a hosted page or QR code.</dd></div>
    </dl>
    <div className="docs-details"><details>
    <summary>If hosted payment requests are enabled<span aria-hidden="true">+</span></summary>
    <p>For Pay by Link, follow <Link prefetch={false} href="/resources/no-coding-integration">No-code integration</Link> to set your branding, create a link and share it with customers.</p>
    <p>Review the business identity, purchase, amount, currency, reference and customer terms before sharing the provider’s link. Check expiry and reuse settings. A QR code opens the same hosted destination; it is not a different payment integration.</p>
    <p>Opening a link, scanning a QR code or viewing an invoice does not prove payment. Match the verified operation, account, amount and currency to the order before fulfillment.</p>
    <p>If payment is uncertain, investigate the original attempt before sending another request. A canceled invoice or edited link does not reverse a payment already processed. Keep the invoice and each payment operation’s references together.</p>
  </details></div></>;
}

function ChangeBrief() {
  return <>
    <div className="docs-details"><details>
      <summary>Planning a checkout change?<span aria-hidden="true">+</span></summary>
      <p>Share these four details with your web team and Trolleys implementation contact before development begins.</p>
      <dl className="docs-facts">
        <div><dt>What is changing</dt><dd>Name the current and planned checkout connection, your platform or custom stack, and the affected domains. State whether you are switching providers, adding a website or DBA, or setting up a different legal company.</dd></div>
        <div><dt>Accounts and access</dt><dd>Match each store and DBA to its approved processing MID, gateway account and test or production environment. Flag missing approval, access or wallet setup before implementation.<br /><Link prefetch={false} className="docs-text-link" href="/developers/getting-started#integration-access">Confirm the store and account mapping</Link></dd></div>
        <div><dt>Earlier payments</dt><dd>Identify who will handle earlier orders, refunds, disputes and any recurring payments. Keep the access they need. Saved payment details and subscriptions do not move automatically.<br /><Link prefetch={false} className="docs-text-link" href="/use-cases/switch-merchant-services#service-section-3">Plan for existing payment obligations</Link></dd></div>
        <div><dt>Owners and launch</dt><dd>Name the merchant contact, web developer and implementation contact. Agree who will build, test, approve launch and monitor the connection. Confirm the scope and authorization for live checks before moving new payments.<br /><Link prefetch={false} className="docs-text-link" href="/developers/testing#production-readiness">Agree the live checks and launch decision</Link></dd></div>
      </dl>
    </details></div>
    <h3>Reporting a checkout problem</h3>
  </>;
}

export function DeveloperToolsPage() {
  return <ReadingGuide title="Tools" article={developerToolsArticle} jsonLd={developerJsonLd("developer-tools")}
    navigation={<DeveloperNavigation current="developer-tools" />} contents={developerToolsContents}
    heading={<span className="docs-audience">Cybersource resources · Merchant account tools</span>}
    sectionContent={{ "integration-tools": <IntegrationTools />, "sandbox-tools": <SandboxTools />, "troubleshooting": <Troubleshooting />, "account-records": <AccountRecords />, "payment-requests": <HostedTools />, "support-handoff": <ChangeBrief /> }} />;
}
