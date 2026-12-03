import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { storeCreditCardOrderArticle } from "./store-credit-card-order-content";

export function StoreCreditCardOrderPage() {
  return <BlogArticlePage article={storeCreditCardOrderArticle}>
    <p>A hypothetical $100 order uses $35 of store credit and a successful $65 card payment. Someone comparing the order total with the gateway report finds a $35 gap.</p>
    <p>Nothing is necessarily missing. The customer used an existing balance for part of the purchase. Asking them for another $35 would turn an incomplete reconciliation into an extra collection.</p>
    <p>The order needs to explain both sources of payment. The card gateway cannot supply the whole story when part of that story belongs to the store’s customer credit record.</p>

    <section id="what-paid-the-order" aria-labelledby="what-paid-the-order-title">
      <h2 id="what-paid-the-order-title">The smaller card payment can be correct</h2>
      <p>In this example, $35 plus $65 covers the agreed $100 total. The store credit entry should identify the balance used and its connection to the order. The card record should identify the $65 operation and its verified state. Together, they explain the purchase without pretending the gateway collected $100.</p>
      <p>Keep the mechanisms distinct. A discount reduces the amount charged for the purchase. Store credit applies an existing customer balance to that charge. A gift card is another product with its own redemption record; Shopify, for example, uses a unique code for a gift card while store credit belongs to a customer account. Do not label all three Coupon and assume they will behave alike.</p>
      <p>With a Shopify gift card, the balance applies to the whole order, including tax and shipping. If it is too small, checkout asks for another payment method for the remainder, which can include another gift card. A later final tax calculation can also leave a difference to pay. A $35 gift card and a $65 card payment can therefore complete the same hypothetical $100 purchase. Preserve the gift card redemption alongside the verified card result, and inspect the gift card’s own rules for recovery or returns.</p>
      <p>This is also different from partial card authorization. Here the intended card request is $65 because the store credit covers the other $35. An issuer approving only $65 against a $100 request leaves a different problem, as the <Link href="/company/blog/partial-card-authorization-order-balance" prefetch={false}>partial authorization article</Link> explains.</p>
      <p>Read the actual platform restrictions before offering the combination. Shopify’s store credit has customer access and currency conditions, among other limits. The ability to issue credit in an administration screen does not prove that the customer’s chosen checkout route can spend it. Confirm the supported route and what amount the buyer can apply.</p>
      <p>Reconciliation should retain the full order and each source that cleared it. The $65 card amount is not an unexplained shortfall, and the $35 credit use is not a new card receipt. Give the bookkeeper the underlying credit history as well as the current sale so its treatment follows how the credit arose.</p>
    </section>

    <section id="when-the-card-fails" aria-labelledby="when-the-card-fails-title">
      <h2 id="when-the-card-fails-title">A failed card attempt leaves two records to inspect</h2>
      <p>Now change one fact: the $65 card attempt does not complete. Before rebuilding the basket, establish the payment result and what happened to the $35 credit. It may still be available, reserved or already applied under the store’s actual process. Test and inspect that behavior instead of assuming a decline restores every balance automatically.</p>
      <p>The return path should not consume the same credit twice or ask the card for the full $100 while retaining the earlier credit deduction. Match the current balance and each attempt to the same purchase. If the card outcome is unknown, investigate it before another submission.</p>
      <p>Shopify provides store credit transaction history, including the originating event and relevant order link where available. That is more useful than looking only at today’s balance. A balance can change because the customer made another purchase or staff issued a separate adjustment while this case was being investigated.</p>
      <p>If the customer abandons the purchase, resolve both sides using the supported workflow. A canceled local order is not enough evidence that credit was restored or that a card hold was released. Confirm the actual entries and explain any unfinished action to the buyer.</p>
    </section>

    <section id="return-the-right-value" aria-labelledby="return-the-right-value-title">
      <h2 id="return-the-right-value-title">A return needs a destination for each amount</h2>
      <p>Suppose the original $100 purchase completed and the customer later returns an eligible $20 item. Knowing that $20 is due does not, by itself, say which payment component should receive it. Apply the agreed return terms, applicable requirements and supported allocation for the actual payment methods.</p>
      <p>Shopify displays a suggested allocation for a partial refund on an order with multiple transactions and permits adjustments within each method’s available amount. That is a platform behavior to inspect, not a universal rule that store credit or the card must always be refunded first.</p>
      <p>A gift card needs particular attention in that screen. Shopify’s suggested allocation tries to refund the gift card first, up to its available refund amount, before applying the rest elsewhere. Staff can adjust the amounts within each method’s limit. Check the actual allocation before confirming it, then tell the customer which balance or card to look at. A buyer searching only their card statement may miss value returned to the gift card.</p>
      <p>The same order record matters when two cards, or cash and a card, paid for the purchase. Keep each collection and its remaining refundable amount separate. A refund against one card does not settle the other card’s portion. If the agreed return includes cash, record the amount actually handed back alongside the card refund and its status. Cash returned at the counter will not appear as a card refund in the gateway. Neither an order total nor an inconvenient payment method authorizes moving the whole refund to a different destination.</p>
      <p>The customer should hear the result plainly: how much is going back through the card payment, how much is restored or issued as store credit and whether either action remains pending. The original card collection and earlier refunds still limit the available card refund. The order total alone does not create more money refundable against that transaction.</p>
      <p>Check for an existing credit adjustment before issuing another remedy. Shopify specifically warns that a later refund to the original method does not automatically reverse store credit already issued. An accidental combination can give back the same value twice. Our <Link href="/company/blog/credit-notes" prefetch={false}>credit note article</Link> explains the related difference between reducing a balance and returning money.</p>
      <p>For Trolleys merchants, <Link href="/services/reconciliation" prefetch={false}>payment reconciliation</Link> connects the supported gateway and merchant records. The store still supplies its credit history and order allocation. The finished explanation should account for the customer’s whole $100 purchase, even though only $65 ever traveled through the card payment.</p>
    </section>
  </BlogArticlePage>;
}
