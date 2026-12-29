import Link from "next/link";
import { PaymentRecoveryArtwork, PortalPaymentToolsArtwork, ToolResponsibilitiesArtwork } from "./tool-responsibilities-artwork";
import type { ReactNode } from "react";
import styles from "./troubleshooting.module.css";
import { Icon } from "@/shared/ui/icon";
import { ReadingGuide } from "@/shared/ui/reading-guide/reading-guide";
import { developerJsonLd } from "../metadata";
import { DeveloperNavigation } from "../navigation";
import { assistantToolSetup, developerToolReferences, developerToolsArticle, developerToolsContents } from "./content";

function Source({ href, children }: { href: string; children: React.ReactNode }) {
  return <a className="docs-text-link" href={href} rel="noreferrer">{children}<Icon name="external" /></a>;
}

function IntegrationTools() {
  return <>
    <p>These are Cybersource resources for your checkout integration. Etail does not provide a separate API or SDK for this connection. No API integration with the Back Office Operations Portal is required for standard merchant checkout.</p>
    <ToolResponsibilitiesArtwork />
    <dl className="docs-facts">
      <div><dt>Build the checkout flow</dt><dd>Use the current Unified Checkout guide for the server session, browser library and payment result.<br /><Source href={developerToolReferences.checkout}>Official Unified Checkout guide</Source></dd></div>
      <div><dt>Make server requests</dt><dd>Choose the official REST SDK for your server language. Check its current release, authentication support and installation instructions. Samples are a starting point; they do not supply your complete order, recovery or security system.<br /><Source href={developerToolReferences.sdks}>Cybersource REST SDKs and samples</Source></dd></div>
    </dl>
    <p>Using Shopify or WooCommerce? Start with the <Link prefetch={false} href="/developers/getting-started#checkout">platform setup path</Link> before selecting an SDK.</p>
    <Link prefetch={false} className="docs-text-link" href="/developers/api-reference">Follow our connection walkthrough</Link>
  </>;
}

function AssistantTools() {
  return <>
    <p>The server covers the official Java, Python, PHP, Node.js and Ruby SDKs. It is a Cybersource tool that runs on your developer’s computer. Etail does not provide a separate MCP server, API or SDK.</p>
    <div className="docs-context"><Source href={developerToolReferences.mcpSdk}>Cybersource Developer MCP SDK</Source><Source href={developerToolReferences.mcpPackage}>Package listing on PyPI</Source></div>
    <h3>Add it to your MCP client</h3>
    <p>The published setup runs <code>uvx</code> with the arguments <code>cybersource-developer-mcp start</code>. It needs Python 3.10 or later and the uv installer. Paste this block into your client’s MCP settings. Claude Desktop, Cline and most other MCP clients read this format.</p>
    <figure className={styles.code}>
      <figcaption>MCP client configuration</figcaption>
      <pre tabIndex={0} role="region" aria-label="MCP client configuration. Scroll horizontally if needed."><code>{assistantToolSetup.config}</code></pre>
    </figure>
    <p>Last verified {assistantToolSetup.verified} against version {assistantToolSetup.packageVersion} of the package. Check the Cybersource page if your client uses a different settings format.</p>
    <p>The first start downloads SDK documentation and can take a few minutes. If your client stops waiting, raise its server timeout and start it again.</p>
    <h3>Accounts and credentials</h3>
    <p>The configuration above contains no account keys. Keep API keys, shared secrets and certificates out of prompts and shared settings files.</p>
    <dl className="docs-facts">
      <div><dt>Production account</dt><dd>The production processing account that Etail sets up for you requires a live merchant ID. That merchant ID serves as both the gateway MID and the processing MID.</dd></div>
      <div><dt>Keys</dt><dd>The Cybersource Business Center issues the API keys. An authorized user creates them in the store’s gateway account.</dd></div>
      <div><dt>Sandbox and live</dt><dd>Sandbox and live credentials are different. A sandbox key does not work in production, and a live key does not belong in a test.</dd></div>
    </dl>
    <Link prefetch={false} className="docs-text-link" href="/developers/getting-started#integration-access">Confirm the store and account mapping</Link>
    <h3>Give the assistant your setup brief</h3>
    <p>The Cybersource tool explains the SDKs. It does not know your store, account or launch plan. The <Link prefetch={false} href="/agents">For agents</Link> page prepares a short setup brief for your web team or assistant. Ask the assistant to read that brief alongside the Cybersource tool.</p>
    <Link prefetch={false} className="docs-text-link" href="/agents">Prepare the setup brief</Link>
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

function CheckoutProblem({ id, title, code, children }: { id: string; title: string; code?: string; children: ReactNode }) {
  return <details className={styles.problem} data-reading-disclosure={id}>
    <summary className={styles.summary}><h3>{title}{code && <code>{code}</code>}</h3><span aria-hidden="true">+</span></summary>
    {/* A fragment inside the disclosure lets the browser open it without JavaScript. */}
    <div id={id} className={styles.body}>
      {children}
      <a className={styles.permalink} href={`#${id}`}>Link to this problem</a>
    </div>
  </details>;
}

function ConfirmResult({ children }: { children: ReactNode }) {
  return <div className="docs-outcome"><Icon name="check" /><div><strong>Confirm the result</strong><p>{children}</p></div></div>;
}

function Troubleshooting() {
  return <>
    <div className={styles.problems}>
      <CheckoutProblem id="duplicate-request" title="A duplicate payment request" code="DUPLICATE_REQUEST">
        <DuplicateRequest />
      </CheckoutProblem>
      <CheckoutProblem id="session-rejected" title="The session request is rejected">
        <p>The server cannot create a checkout session. Start with the reason and field details in the API response.</p>
        <h4>Check and fix</h4>
        <p>Check the API host, gateway account, credential type and request fields. Correct the configuration before retrying; changing to live credentials is not a workaround for a sandbox error.</p>
        <ConfirmResult>The session request succeeds in the intended environment and returns the values needed to initialize checkout. This does not confirm a payment.</ConfirmResult>
        <Link prefetch={false} className="docs-text-link" href="/developers/api-reference#create-session">Check the session request</Link>
      </CheckoutProblem>
      <CheckoutProblem id="payment-form-missing" title="The payment form does not appear">
        <p>A session was created, but the checkout interface has not loaded.</p>
        <h4>Check and fix</h4>
        <p>Check the exact HTTPS origin, session expiry, returned library and integrity value, mount container and blocked network or content security policy requests. Keep security checks enabled while correcting the configuration.</p>
        <ConfirmResult>The form loads on the intended checkout page, with no initialization or blocked resource errors. Continue with the checkout test scenarios before launch.</ConfirmResult>
        <Source href={developerToolReferences.troubleshooting}>Check initialization and display problems</Source>
      </CheckoutProblem>
      <CheckoutProblem id="wallet-missing" title="Apple Pay or another wallet does not appear">
        <p>The checkout form loads, but the expected wallet option is missing.</p>
        <h4>Check and fix</h4>
        <p>Check that the wallet is enabled for the store’s gateway account and that the device, browser and wallet setup are supported. For production Apple Pay, verify the actual checkout hostname. In sandbox, follow the setup required by your Cybersource test account.</p>
        <ConfirmResult>The wallet appears and its checkout flow works in a supported test setup. A visible button alone does not confirm a successful payment.</ConfirmResult>
        <Link prefetch={false} className="docs-text-link" href="/resources/apple-pay-integration">Follow the Apple Pay setup guide</Link>
        <Source href={developerToolReferences.troubleshooting}>Check wallet display requirements</Source>
      </CheckoutProblem>
      <CheckoutProblem id="sdk-error" title="The SDK reports an error">
        <p>The browser library reports an exception or a client error event.</p>
        <h4>Check and fix</h4>
        <p>A thrown or rejected <code>UnifiedCheckoutError</code> reports <code>reason</code>. A client <code>error</code> event reports <code>code</code>. Record which channel produced it and the available <code>correlationId</code>, without copying tokens or payment details.</p>
        <p>The error message alone does not establish the final payment outcome. If payment may have started, check the original attempt before offering another payment.</p>
        <ConfirmResult>The reported cause is addressed and any original payment outcome is resolved before another attempt. Use the SDK reference for the specific error.</ConfirmResult>
        <Source href={developerToolReferences.errors}>Read the SDK error reference</Source>
      </CheckoutProblem>
      <CheckoutProblem id="payment-result-unknown" title="The payment result is unclear or the order is still waiting">
        <p>The customer has tried to pay, but your order has no confirmed result.</p>
        <h4>Check and fix</h4>
        <p>Check the original operation in the correct gateway account, then inspect the browser result handler, notification receipt and saved processing work. A missing browser response or empty report does not prove a decline. Do not create a new charge to discover the result.</p>
        <ConfirmResult>The order reflects the verified original operation. If the outcome remains unresolved, keep it pending and continue recovery instead of asking the customer to pay again.</ConfirmResult>
        <Link prefetch={false} className="docs-text-link" href="/developers/api-reference#uncertain-result">Recover the original attempt</Link>
      </CheckoutProblem>
      <CheckoutProblem id="notification-missing" title="A payment notification is missing or rejected">
        <p>An expected event has not reached your application or has failed verification.</p>
        <h4>Check and fix</h4>
        <p>Check subscription status, environment, organization scope and receiver reachability with the authorized operator. Then check decryption, signature verification, durable receipt and processing failures. Do not bypass verification to make a message pass.</p>
        <ConfirmResult>The event is verified, safely recorded and processed once for its intended effect. Reconcile its authoritative transaction record before updating the order.</ConfirmResult>
        <Link prefetch={false} className="docs-text-link" href="/developers/webhooks#event-handler">Check notification recovery</Link>
      </CheckoutProblem>
    </div>
    <Link prefetch={false} className="docs-text-link" href="#support-handoff">Still blocked? Prepare a support request</Link>
  </>;
}

function DuplicateRequest() {
  return <>
    <p>If a Payments API response says <code>DUPLICATE_REQUEST</code> and the transaction identifier was used in the last 60 days, check <code>clientReferenceInformation.<wbr />transactionId</code>. The same value may be coming from a constant, cached generator or replayed request.</p>
    <aside className="docs-note" aria-label="Check before retrying"><Icon name="info" /><div><strong>Check before retrying</strong><p>A timeout leaves the original payment unresolved. Do not change identifiers and submit again just to get past this error. Confirm the original result first, even if the customer saw an error.</p></div></aside>
    <PaymentRecoveryArtwork />
    <ConfirmResult>The original payment is resolved, each legitimate new attempt has its own saved ID, and a repeated submission cannot create another charge. Use the sandbox checks below before release.</ConfirmResult>
    <Link prefetch={false} className="docs-text-link" href="/developers/api-reference#uncertain-result">Follow the payment recovery procedure</Link>
    <div className="docs-details">
      <details data-reading-disclosure="duplicate-request-investigation"><summary>Investigate the requests and correct the ID generator<span aria-hidden="true">+</span></summary>
      <ol>
        <li><div><strong>Compare the requests</strong><p>In the store’s Cybersource Business Center, find the affected transactions by time and order reference. Compare two or three attempts with redacted server diagnostics. Check the complete error reason and message, not only HTTP status or reason code 104.</p></div></li>
        <li><div><strong>Resolve the original payment</strong><p>Look up the original provider request ID or merchant reference. An empty search can reflect a reporting delay. Keep the attempt pending until the result or required recovery is confirmed. An approved payment must not become a second charge.</p></div></li>
        <li><div><strong>Correct the request builder</strong><p>Find where <code>transactionId</code> is assigned. Remove fixed sample values, hashes of unchanging data and IDs created only once at startup. Create and save a unique ID for each legitimate new payment attempt. Keep that saved ID for lookup and any supported reversal or void.</p></div></li>
      </ol>
      </details>
      <details data-reading-disclosure="duplicate-request-fields"><summary>Which ID should change?<span aria-hidden="true">+</span></summary>
        <dl className="docs-facts">
          <div><dt><code>clientReferenceInformation.<wbr />transactionId</code></dt><dd>Your system’s transaction identifier. Cybersource documents the 60-day duplicate message for this field, with alphanumeric characters and a 30-character limit for non-PIN transactions. PIN debit has a 15-character limit. Requirements and recovery support depend on the processor and operation.</dd></div>
          <div><dt><code>clientReferenceInformation.<wbr />code</code></dt><dd>Your merchant reference. A separate, configurable duplicate-authorization check can apply within 15 minutes. It is not a general idempotency guarantee. Do not add a suffix solely to bypass duplicate protection.</dd></div>
          <div><dt>Provider and processor IDs</dt><dd>The response <code>id</code> and <code>processorInformation.<wbr />transactionId</code> identify provider or processor records. They are not the request generator you are fixing.</dd></div>
        </dl>
        <p>For a confirmed non-PIN flow that accepts 30 alphanumeric characters, a Node.js generator can use <code>randomBytes(15).toString(&quot;hex&quot;)</code> from <code>node:crypto</code>. Generate it when creating the saved payment attempt, not when replaying an uncertain request. Enforce uniqueness in your application and keep concurrent submissions from creating multiple attempts for one purchase.</p>
        <p>Do not remove the field or send an empty value as a general fix. Confirm its requirements with your Trolleys implementation contact. If Unified Checkout already processes the payment through <code>completeMandate</code>, do not add a second Payments API call.</p>
      </details>
      <details data-reading-disclosure="duplicate-request-tests"><summary>Test the fix before release<span aria-hidden="true">+</span></summary>
        <ul>
          <li>Use two separate sandbox orders. Check that each new attempt gets a different valid ID and the expected operation result.</li>
          <li>Test a double click and a timeout. Confirm the application preserves the original attempt and checks its result before another payment action.</li>
          <li>Where the sandbox configuration supports it, deliberately replay a completed test request and verify duplicate protection. Never run this replay check in live mode.</li>
          <li>Match the saved attempts to Business Center records. Plan any live validation with the merchant and implementation team.</li>
        </ul>
      </details>
    </div>
    <p>Still blocked? Send the affected store and environment, timestamps with time zone, exact error reason and message, and necessary redacted order and transaction references through the approved support channel. Keep card data, wallet payloads, tokens and credentials out of the report.</p>
    <Link prefetch={false} className="docs-text-link" href="#support-handoff">Prepare the integration support request</Link>
    <div className="docs-context"><Source href={developerToolReferences.transactionId}>Transaction ID field reference</Source><Source href={developerToolReferences.timeouts}>Cybersource timeout and duplicate guidance</Source></div>
  </>;
}

function AccountRecords() {
  return <>
    <dl className="docs-facts">
      <div><dt>Cybersource Business Center</dt><dd>Use the gateway account for the store. Inspect the transaction and related operations, check payment configuration and manage API credentials through authorized roles.</dd></div>
      <div><dt>Back Office Operations Portal</dt><dd>Use your assigned merchant access to review activity, funding, disputes and account maintenance. Select the correct MID and DBA. Reporting periods and available records can differ from the gateway.</dd></div>
    </dl>
    <p>Scheduled reports are configured separately under <strong>Reports → Downloadable Reports → Report Subscription Management</strong>. Confirm the enabled report, period, time zone, format and person responsible for checking it. Access to a report screen does not mean a recurring report is enabled.</p>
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
    <PortalPaymentToolsArtwork />
    <div className="docs-details"><details>
    <summary>If hosted payment requests are enabled<span aria-hidden="true">+</span></summary>
    <p>For Pay by Link, follow <Link prefetch={false} href="/resources/no-coding-integration">No-code integration</Link> to set your branding, create a link and share it with customers.</p>
    <p>Review the business identity, purchase, amount, currency, reference and customer terms before sharing the provider’s link. Check expiry and reuse settings. A QR code opens the same hosted destination; it is not a different payment integration.</p>
    <p>Opening a link, scanning a QR code or viewing an invoice does not prove payment. Match the verified operation, account, amount and currency to the order before fulfillment.</p>
    <p>If payment is uncertain, investigate the original attempt before sending another request. A canceled invoice or edited link does not reverse a payment already processed. Keep the invoice and each payment operation’s references together.</p>
    <p>Under <strong>Invoicing → Manage Invoices</strong>, choose a standard invoice with items or an amount-only invoice.</p>
    <p>For invoices, review <strong>Settings → Email</strong> for customer reminders and merchant payment notifications. These are separate choices. Check the recipient and actual delivery; an email preview does not prove that a message arrived.</p>
    <div className="docs-context"><Source href={developerToolReferences.invoicing}>Invoicing in the Business Center</Source></div>
  </details><details>
    <summary>Before starting recurring billing<span aria-hidden="true">+</span></summary>
    <p>The account needs Recurring Billing and Token Management Service configured. A checkout session or transient token is not a recurring billing customer token.</p>
    <p>Use the Business Center for the intended store. Confirm access with Trolleys and obtain the customer’s agreement to the amount, schedule and saved payment method before activating payments.</p>
    <ol>
      <li>Under <strong>Recurring Billing → Manage Plans</strong>, check the amount, currency, frequency, any setup fee and whether billing ends after a set number of cycles.</li>
      <li>Under <strong>Manage Subscriptions</strong>, select the intended customer, saved payment method, plan and start date. A plan alone does not schedule a customer payment. Creating the subscription can schedule live charges.</li>
      <li>Review customer notifications and the missed-payment setting before reactivating a suspended subscription. Reactivation can collect missed payments as well as resume future billing.</li>
    </ol>
    <p>Keep the customer, subscription and individual payment references together. Before adding another subscription or retrying a payment, check the existing one. If your store app already manages subscriptions, agree which system owns the schedule so both do not charge the customer.</p>
    <div className="docs-context"><Source href={developerToolReferences.recurringRequirements}>Account and token requirements</Source><Source href={developerToolReferences.recurringPlans}>Billing plans</Source><Source href={developerToolReferences.recurringSubscriptions}>Customer subscriptions</Source><Source href={developerToolReferences.reactivation}>Missed payments on reactivation</Source></div>
  </details><details>
    <summary>Using Virtual Terminal<span aria-hidden="true">+</span></summary>
    <p>Virtual Terminal is for authorized merchant users when the account permits it. It is not the customer’s website checkout and does not require a Unified Checkout integration.</p>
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
    sectionContent={{ "integration-tools": <IntegrationTools />, "ai-assistant": <AssistantTools />, "sandbox-tools": <SandboxTools />, "troubleshooting": <Troubleshooting />, "account-records": <AccountRecords />, "payment-requests": <HostedTools />, "support-handoff": <ChangeBrief /> }} />;
}
