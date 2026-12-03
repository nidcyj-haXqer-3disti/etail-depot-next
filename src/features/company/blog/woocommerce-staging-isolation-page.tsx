import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { wooCommerceStagingIsolationArticle } from "./woocommerce-staging-isolation-content";

export function WooCommerceStagingIsolationPage() {
  return <BlogArticlePage article={wooCommerceStagingIsolationArticle}>
    <p>Imagine a merchant approving a copy of the store so a developer can test a checkout repair. The copied orders look reassuringly familiar. Then an employee opens one and tries the usual payment action, assuming that everything on the staging address is simulated.</p>
    <p>The important question is what that copy can still reach. WooCommerce warns that a staging site can charge a payment method, send email, call webhooks or change data in connected services. Changing the address does not answer whether the underlying connections are live.</p>

    <section id="what-the-copy-can-do" aria-labelledby="what-the-copy-can-do-title">
      <h2 id="what-the-copy-can-do-title">Decide what the copy is allowed to do</h2>
      <p>Before the clone can accept test activity or run copied background work, agree its external connections with the host and developer. Which payment account will it use? Where will its messages go? Could an order update reach the real fulfillment service? Each answer should describe a verified destination or a deliberate disconnection.</p>
      <p>The copied order in the example may contain a reference to a real payment. Its appearance inside staging does not create a separate refundable balance. Keep production payment references out of test payment actions, and use purpose made test orders for the supported sandbox exercise.</p>
      <p>For the Visa Acceptance Solutions plugin for WooCommerce, the documented environment and account settings distinguish Test from Production and include corresponding merchant and key fields. Have the implementation team establish the approved test setup. A label added to the website cannot replace checking the selected environment and credentials.</p>
      <p>The <Link href="/resources/woocommerce-gateway-integration" prefetch={false}>Trolleys WooCommerce guide</Link> connects an approved live store and explicitly sends merchants to a separate sandbox arrangement for tests that do not move money. Copying its live configuration into another installation does not make that installation a sandbox.</p>
    </section>

    <section id="staging-safeguards" aria-labelledby="staging-safeguards-title">
      <h2 id="staging-safeguards-title">A staging safeguard has a specific scope</h2>
      <p>Some extensions recognize a copied site. WooCommerce Subscriptions records its live URL and can disable automatic subscription payments and related emails when it detects a different URL. That is a useful safeguard for that extension.</p>
      <p>Its documentation also explains an important limit: if Subscriptions is first activated on staging, it can regard that address as its live site. Verify its actual mode instead of inferring it from the hostname. Do not enable automatic payments merely to dismiss a notice while preparing a test copy.</p>
      <p>Even a confirmed Subscriptions staging mode does not establish that another payment method, shipping extension or external order connection is isolated. Ask the person responsible for each active integration to establish what the copied configuration can do. The merchant needs to know whether a simulated purchase could still become a genuine dispatch request or customer email.</p>
      <p>A password protecting the preview helps control who visits it. The separate question is which actions its installed software can initiate. Keep that distinction visible when the host describes the copy as private or safe for testing.</p>
    </section>

    <section id="evidence-from-the-copy" aria-labelledby="evidence-from-the-copy-title">
      <h2 id="evidence-from-the-copy-title">Keep the test useful after isolating it</h2>
      <p>Isolation should leave the team able to observe the behavior being tested. For a confirmation email, use a safe test destination and inspect the message. For a payment result, match the test order with the operation in the intended sandbox account. A disconnected service cannot prove its own successful handoff.</p>
      <p>Record intentional differences from production. If a fulfillment connection is disabled, the test can demonstrate the store’s order handling while leaving that external exchange unverified. If a cache or consent tool is omitted, say so before claiming the staging result reproduces the customer’s browser problem.</p>
      <p>Use test identities and only the customer information necessary for the work. A clone containing genuine order history remains a copy of that history. Give the people reviewing the repair enough context to understand it without turning the entire customer database into a demonstration dataset.</p>
    </section>

    <section id="return-the-change" aria-labelledby="return-the-change-title">
      <h2 id="return-the-change-title">Return the change without replacing today’s store</h2>
      <p>The live business keeps moving while the copy is tested. New orders, customer updates and product changes can make its database newer than staging. WordPress.com explicitly warns that syncing an older staging database back can erase those later records.</p>
      <p>Its documented sync tool separately protects production payment gateway settings from staging test settings. That protection belongs to that tool and does not preserve newer orders during a database replacement. Ask the host which files, records and settings the proposed deployment will actually change.</p>
      <p>Agree a supported deployment and restoration plan that preserves current business activity, with a current production backup and someone responsible for reconciling any interruption. Apply the reviewed change through that process, then verify the intended live account and customer path under the authorized validation procedure.</p>
      <p>A useful clone lets the team learn about the store without creating a second operating business by accident. Its work is complete when the repair reaches production with the current orders intact and the test copy’s remaining connections accounted for.</p>
    </section>
  </BlogArticlePage>;
}
