import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { wooTestOrderCampaignsArticle } from "./woo-test-order-campaigns-content";

export function WooTestOrderCampaignsPage() {
  return <BlogArticlePage article={wooTestOrderCampaignsArticle}>
    <p>Imagine a developer completing a sandbox purchase with a staff test address. The payment is simulated and the order receipt is blocked. Later, the marketing team finds that address in a campaign for customers who bought the test product.</p>
    <p>No real sale occurred, but the connected marketing system received something it could treat as purchase history. Checking whether an email arrived during checkout missed the effect that mattered later.</p>

    <section id="the-order-becomes-data" aria-labelledby="the-order-becomes-data-title">
      <h2 id="the-order-becomes-data-title">The order can become marketing data</h2>
      <p>WooCommerce’s test order guidance warns that test purchases have no special core status that reliably separates them for other integrations. Those integrations may be unable to distinguish them from ordinary orders. Payment test mode therefore cannot stand in for checking the marketing connection.</p>
      <p>Mailchimp documents that its WooCommerce integration adds customers and order information to an audience. That data can support purchase based segments and automated messages. This is a concrete example of a connection whose purpose extends beyond sending the store’s receipt.</p>
      <p>The merchant needs to distinguish the message from the record that could trigger another message. Blocking one sender does not establish whether another system received an order event, changed a customer profile or placed a contact in an audience.</p>
    </section>

    <section id="agree-the-destination" aria-labelledby="agree-the-destination-title">
      <h2 id="agree-the-destination-title">Agree where the test is allowed to travel</h2>
      <p>Bring the person responsible for customer campaigns into test planning. The web team can identify the installed connection; marketing can explain what the receiving account does with a new purchase. Together, identify the destination account, audience and active workflows that are relevant to the test.</p>
      <p>Use a controlled test contact and the approved, supported test environment. Do not borrow a real customer’s profile as convenient sample data. Our <Link href="/company/blog/woocommerce-staging-live-payment-settings" prefetch={false}>staging isolation article</Link> explains why a copied store’s connections require their own checks.</p>
      <p>If marketing synchronization is outside the test’s purpose, arrange its supported isolation before creating orders. If it is part of acceptance, agree a controlled destination or documented exclusion that the actual integration supports. A label such as “test” is useful only when the receiving rules recognize and act on it.</p>
    </section>

    <section id="inspect-the-marketing-result" aria-labelledby="inspect-the-marketing-result-title">
      <h2 id="inspect-the-marketing-result-title">Inspect the result beyond the inbox</h2>
      <p>Klaviyo’s WooCommerce testing instructions illustrate the wider acceptance check. They ask users to inspect checkout and order events and the test profile’s membership in lists selected through the consent configuration. The expected membership depends on the choices made and, where applicable, confirmation of the subscription. A purchase event and a marketing subscription are separate findings.</p>
      <p>For the store’s actual marketing service, inspect the corresponding test profile, purchase record and any affected audience or queued message. Confirm the intended exclusions at the destination. No message received yet may mean a delay or a rule waiting for another event; it does not establish that the test was excluded.</p>
      <p>Preserve the test’s order reference and the receiving system’s matching evidence. If the connection was deliberately disabled, record that limit: the exercise verified checkout without verifying marketing synchronization. That is a useful result when its scope is clear.</p>
    </section>

    <section id="close-the-test" aria-labelledby="close-the-test-title">
      <h2 id="close-the-test-title">Close the test in every affected system</h2>
      <p>Do not assume deleting a WooCommerce test order retracts every record or queued action elsewhere. Ask the receiving service’s owner to verify what remains and use its supported cleanup process. Mailchimp, for example, treats retaining or deleting synchronized store data as an explicit choice when disconnecting its integration.</p>
      <p>Keep cleanup limited to the identified test activity. Preserve genuine customer history and the evidence needed to explain the test. Confirm that any temporary restrictions are returned to the intended operating arrangement by their owner.</p>
      <p>The sandbox result answers the payment question. The campaign owner must answer the remaining one: can this test purchase still place the contact in an audience or send a later message? Close the test when its data has reached only the agreed destinations and any cleanup has been verified.</p>
    </section>
  </BlogArticlePage>;
}
