import Link from "next/link";
import { LaunchArtwork } from "./launch-artwork";
import { Icon } from "@/shared/ui/icon";
import { ReadingGuide } from "@/shared/ui/reading-guide/reading-guide";
import { developerJsonLd } from "../metadata";
import { DeveloperNavigation } from "../navigation";
import { testingArticle, testingContents, testingReferences } from "./content";

function Source({ href, children }: { href: string; children: React.ReactNode }) {
  return <a className="docs-text-link" href={href} rel="noreferrer">{children}<Icon name="external" /></a>;
}

function TestSetup() {
  return <>
    <p>This checklist covers your merchant connection to Cybersource. There is no Etail test API. For Shopify or WooCommerce, follow the payment app’s test instructions alongside the relevant checks below.</p>
    <LaunchArtwork />
    <dl className="docs-facts">
      <div><dt>Separate accounts</dt><dd>Use sandbox credentials, records and notifications. Keep live keys and customer payment details out of the test setup. If you only have live access, ask the integration team for a suitable test account.</dd></div>
      <div><dt>Correct environment</dt><dd>For the Cybersource flow in this guide, create sessions on <code>https://apitest.cybersource.com</code>. Confirm the environment before sending any request. Use the browser library returned by that test session.</dd></div>
      <div><dt>Current test data</dt><dd>Use the provider’s test data for the selected method and processor. Follow the required expiry, security code and authentication instructions. If a published value is expired or rejected, ask for a current test value rather than inventing one.</dd></div>
    </dl>
    <div className="docs-context"><Source href={testingReferences.setup}>Unified Checkout test checklist</Source><Source href={testingReferences.cards}>Test cards and wallets</Source><Source href={testingReferences.processors}>Processor test scenarios</Source></div>
    <p>Confirm the <Link prefetch={false} href="/developers/getting-started#portal-access">account access from your welcome email</Link> before starting. A live portal login is not a sandbox credential.</p>
  </>;
}

function TestRecord() {
  return <div className="docs-details"><details>
    <summary>What to record for each test<span aria-hidden="true">+</span></summary>
    <p>Keep a small test log in your team’s private workspace. Use one entry per scenario.</p>
    <dl className="docs-facts">
      <div><dt>Test</dt><dd>Scenario, test or production, store, method, operation, website version, device and browser.</dd></div>
      <div><dt>Evidence</dt><dd>Expected result, observed order state, verified provider state, order and attempt references, operation ID and timestamp with time zone.</dd></div>
      <div><dt>Decision</dt><dd>Passed, failed or blocked, with tester, issue owner and retest result. Use not applicable only for a method or operation outside the agreed scope. An enabled method that you could not test is blocked.</dd></div>
    </dl>
    <p>Keep only the necessary redacted evidence. Do not retain card data, complete tokens, credentials or unredacted request dumps in the test log.</p>
  </details></div>;
}

function MethodChecks() {
  return <div className="docs-details"><details>
    <summary>Digital wallets and other enabled methods<span aria-hidden="true">+</span></summary>
    <p>Check the offered methods on supported devices and browsers, including cancellation and the final verified result. A wallet button appearing on screen does not prove that a payment works.</p>
    <dl className="docs-facts">
      <div><dt>Apple Pay</dt><dd>Prepare the sandbox tester, supported device and test card, then check payment, cancellation and card fallback. Confirm production enrollment and domain verification separately. Follow the <Link href="/resources/apple-pay-integration#test-apple-pay" prefetch={false}>Apple Pay testing steps</Link>.</dd></div>
      <div><dt>Google Pay and Click to Pay</dt><dd>Follow the provider’s test mode and wallet or test-profile requirements for the enabled method. Standard card-entry test data is not a substitute for every wallet or authentication scenario.</dd></div>
      <div><dt>ACH and other methods</dt><dd>If enabled for this connection, use their own test values and confirm pending, failed and completed outcomes. Do not apply card authorization or settlement assumptions to another payment method.</dd></div>
    </dl>
    <div className="docs-context"><Source href={testingReferences.wallets}>Wallet setup and testing</Source><Source href={testingReferences.apple}>Apple Pay sandbox instructions</Source></div>
  </details></div>;
}

function BillingChecks() {
  return <div className="docs-details"><details>
    <summary>Invoices and recurring billing, if used<span aria-hidden="true">+</span></summary>
    <p>Agree a test environment and the checks for the enabled service. On a live account, creating an invoice can produce a payable link or send an email; activating a subscription can schedule charges. Do not use live activation just to preview the form.</p>
    <dl className="docs-facts">
      <div><dt>Invoice</dt><dd>Check the recipient, currency, items or amount, discounts, due date and expiration. If partial payments are offered, verify the minimum and remaining balance. Match each payment to its own transaction reference.</dd></div>
      <div><dt>Subscription</dt><dd>Check the customer’s agreement, saved payment method, plan, start date, time zone, setup fee and ending condition. Test the agreed payment, failure, cancellation and reactivation scenarios. Confirm how missed payments are handled and that another app is not billing the same schedule.</dd></div>
      <div><dt>Emails and records</dt><dd>Confirm customer reminders, payment emails and merchant alerts reach the intended recipients. Check the gateway result and any scheduled reports. Email delivery, payment processing and report generation are separate checks.</dd></div>
    </dl>
    <p>A form that opens, an email preview or a saved plan is not an executed payment test. Record any required payment or delivery check that remains untested as blocked, then complete separately authorized live checks where required.</p>
    <Link prefetch={false} className="docs-text-link" href="/developers/developer-tools#payment-requests">Choose the portal billing tools</Link>
  </details></div>;
}

export function TestingPage() {
  return <ReadingGuide title="Testing" article={testingArticle} jsonLd={developerJsonLd("testing")}
    navigation={<DeveloperNavigation current="testing" />} contents={testingContents}
    heading={<span className="docs-audience">Cybersource Unified Checkout · Launch checklist</span>}
    sectionContent={{ "testing-and-launch-specifications": <TestSetup /> }}
    sectionDetails={{ "acceptance-tests": <><MethodChecks /><BillingChecks /></>, "customer-journey": <TestRecord /> }} />;
}
