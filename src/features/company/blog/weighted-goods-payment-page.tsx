import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { weightedGoodsPaymentArticle } from "./weighted-goods-payment-content";

export function WeightedGoodsPaymentPage() {
  return <BlogArticlePage article={weightedGoodsPaymentArticle}>
    <p>The customer orders two pounds. The portion on the scale weighs a little more. The price per pound has not changed, yet the final bill has.</p>
    <p>That is ordinary work for a butcher, produce seller or any merchant selling quantities that are finalized during preparation. Online, it exposes a gap between three amounts: the estimate the buyer saw, the amount the payment system approved and the price of what the business will actually supply.</p>
    <p>A good checkout makes that variation understandable. A reliable payment process makes sure the final collection is supported.</p>

    <section id="agree-the-variable-price" aria-labelledby="agree-the-variable-price-title">
      <h2 id="agree-the-variable-price-title">The estimate should explain how it can change</h2>
      <p>Consider an illustrative item priced at $12 per pound, before any applicable tax or other charges. Two pounds costs $24. A final weight of 2.2 pounds costs $26.40. Showing only the final number leaves the customer to work out whether the store changed its price or supplied more product.</p>
      <p>Show the unit price, estimated quantity and calculation before the customer agrees to buy. Explain the permitted variation and what choice they have if the prepared quantity or a substitution changes the order. Use a clear ceiling where that fits the offer, and obtain a new agreement when the change falls outside what was accepted.</p>
      <p>For a supported Visa estimated authorization, the estimate must reflect the expected purchase rather than an arbitrary buffer. Visa also calls for telling the customer the estimated authorization amount and that further authorizations may occur. An estimate is something to explain, not extra room to charge without discussion.</p>
      <p>Keep the customer’s approval of a larger purchase distinct from payment authorization. A message accepting the extra quantity establishes an order decision. It does not establish that the issuer approved a higher amount or that the gateway permits a larger capture.</p>
      <p>The same distinction applies to an added accessory or delivery upgrade. Preserve the revised items, total and agreement instead of merely increasing a payment field. The receipt should tell the same story as the order the customer accepted.</p>
    </section>

    <section id="the-approved-amount" aria-labelledby="the-approved-amount-title">
      <h2 id="the-approved-amount-title">The scale cannot increase an authorization</h2>
      <p>In the example, an authorization for $24 should not be treated as approval to collect $26.40. The merchant needs the supported payment process for the revised amount. That might involve an eligible adjustment, a new customer payment step or reducing the order to the agreed quantity. The account and integration determine what is available.</p>
      <p>Do not build the business rule around a generic percentage that a payment system might tolerate. Adyen’s authorization adjustment documentation, for example, distinguishes adjustable preauthorizations from final authorizations and limits availability by payment method and merchant category. Those provider rules are not blanket permission for every retailer to increase a charge.</p>
      <p>For Trolleys merchants, confirm the exact processor, account eligibility and integration before promising a variable final charge. Our <Link href="/developers/developer-tools#support-handoff" prefetch={false}>integration support guidance</Link> helps frame that conversation around the actual store and order flow. The useful question is whether your approved connection can handle this purchase, not whether a gateway lists a feature somewhere in its documentation.</p>
      <p>A smaller final quantity needs attention too. Keep the final total and the supported capture or refund action consistent. A reduced uncaptured amount is not the same as refunding money already collected. The customer’s pending display may also take time to update, so explain the confirmed action without promising an exact release time.</p>
    </section>

    <section id="the-increase-was-declined" aria-labelledby="the-increase-was-declined-title">
      <h2 id="the-increase-was-declined-title">If the increase is declined, keep the smaller approval separate</h2>
      <p>In an eligible incremental authorization setup, the request to increase an amount can still be declined. That result concerns the attempted increase. It should not be used to label the revised order fully paid or to assume every earlier payment record has disappeared.</p>
      <p>Stripe’s documented incremental authorization operation illustrates the distinction: after a declined increase, its PaymentIntent remains capturable for the previously approved amount. That is Stripe’s specified behavior, not a guarantee for another provider, an expired authorization or a different adjustment operation. Check the current record and applicable rules for the actual payment.</p>
      <p>The merchant now has an order decision to make with the customer. Can the goods be adjusted to the accepted, supported amount? Does the customer want to use an approved payment route for the remaining purchase? Or should the order be canceled under its terms? Do not dispatch the larger order while silently assuming the difference will collect later.</p>
      <p>If the response was lost rather than declined, resolve it before another attempt. Two requests to increase the amount are not a substitute for knowing whether the first one worked. Our <Link href="/company/blog/payment-api-retries" prefetch={false}>payment retry article</Link> explains why a missing answer and a confirmed refusal require different treatment.</p>
      <p>The final receipt should make the change unsurprising: quantity supplied, unit price, relevant adjustments and the resulting total. Variable weight can be part of the product. Unexplained payment behavior should not be.</p>
    </section>
  </BlogArticlePage>;
}
