import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { shopifyPaymentFailureEvidenceArticle } from "./shopify-payment-failure-evidence-content";

export function ShopifyPaymentFailureEvidencePage() {
  return <BlogArticlePage article={shopifyPaymentFailureEvidenceArticle}>
    <p>A customer says the payment app failed. They saw its name just before checkout returned an error. The store’s developer checks the latest app change, while the payment provider asks for a transaction reference nobody has supplied.</p>
    <p>Each person has a plausible starting point. The merchant needs a shared account of one purchase before those starting points become competing explanations. The screen where an error appears can help locate the investigation without identifying who caused it.</p>

    <section id="find-the-purchase" aria-labelledby="find-the-purchase-title">
      <h2 id="find-the-purchase-title">Start where the purchase stopped</h2>
      <p>First establish whether Shopify created an order. For an existing order, its Timeline contains payment events that can be expanded for more detail, including Information from the gateway. A failed capture or refund belongs with the relevant operation in that history.</p>
      <p>When checkout was never completed, Shopify directs merchants to the abandoned checkout timeline instead. Searching only the order list can leave the most useful attempt history unseen. Recently abandoned activity can also take time to appear, so an empty search is an observation with a time attached.</p>
      <p>Imagine that the customer reached a delivery error before choosing a payment method. Compare that with a customer who submitted payment and then lost the return page. Both may describe an unsuccessful checkout. The first investigation concerns reaching the payment step; the second must establish what happened to an actual submission.</p>
      <p>A missing order alone cannot settle that second question. Shopify’s troubleshooting guidance specifically separates a completed charge from an authorization hold when a customer reports payment without an order. Preserve the purchase details and investigate the provider record before asking the buyer to pay again.</p>
    </section>

    <section id="shared-reference" aria-labelledby="shared-reference-title">
      <h2 id="shared-reference-title">Give both systems the same reference</h2>
      <p>The familiar Shopify order number is convenient for store staff. It may be the wrong search term for the payment provider. In the Cybersource Shopify app, the shared payment reference and Cybersource’s own Request ID have different jobs.</p>
      <p>Cybersource documents Shopify payment identifiers as the connection between the systems. Its Request ID remains available in Business Center, while the Shopify order number is not supplied to the payment app as that shared reference. Capture the identifier actually shown for the payment event, then match it in the correct provider account and environment.</p>
      <p>Our <Link href="/resources/shopify-gateway-integration" prefetch={false}>Shopify integration guide</Link> explains this comparison for the supported Trolleys connection. Keep the matched records together with the amount, currency and operation type. An authorization, capture and refund associated with one purchase are still different events.</p>
      <p>If staff search the wrong account or use the order number where a payment ID is required, a real payment can appear to be absent. That is a search problem to resolve before treating it as evidence that the app never contacted the gateway. A matching amount on another record is also insufficient to establish the relationship.</p>
    </section>

    <section id="separate-the-events" aria-labelledby="separate-the-events-title">
      <h2 id="separate-the-events-title">The visible error is one event in the story</h2>
      <p>Put the customer’s observation beside the verified events: where they entered checkout, what they submitted, the time and time zone, the payment reference, the result recorded by the provider and the state Shopify displayed. Preserve the exact error wording. Replacing it with “gateway down” adds a conclusion that the evidence may not support.</p>
      <p>Suppose the provider confirms an authorization but Shopify has no matching completed result. That narrows the question to how the result was returned or recorded. It does not establish a captured payment, identify which system lost the update or justify creating another authorization. The relevant teams still need to inspect that particular exchange.</p>
      <p>Conversely, a verified issuer decline is a payment result. A product option disappearing before submission is a different failure, even if both were reported after an app release. Compare affected methods and customer paths without combining unlike events into one supposed outage.</p>
      <p>When a request’s result remains unknown, follow the provider’s supported investigation process. Cybersource cautions against another payment action before resolving the original outcome. Reproducing a display problem should not become an uncontrolled series of new payment attempts.</p>
    </section>

    <section id="question-with-evidence" aria-labelledby="question-with-evidence-title">
      <h2 id="question-with-evidence-title">Send the next team a question it can answer</h2>
      <p>A useful handoff asks something specific: did this payment result reach the app, which reference did the app associate with the order, or why did this checkout never produce the expected submission? Supply the relevant references, environment, times and observed behavior through the approved support channel. Keep passwords, full card details and unrelated customer records out of the evidence.</p>
      <p>Leave one person responsible for the order and the next customer update while the suppliers investigate. An internal Timeline comment does not notify the buyer; Shopify keeps those comments private to staff. Explain what is confirmed, what remains uncertain and when the merchant will follow up.</p>
      <p>The investigation becomes useful when the same purchase can be followed across the records. That shared story lets each team examine its part without making the customer fund another attempt to discover what happened to the first.</p>
    </section>
  </BlogArticlePage>;
}
