import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { uncollectedPickupArticle } from "./uncollected-pickup-content";

export function UncollectedPickupPage() {
  return <BlogArticlePage article={uncollectedPickupArticle}>
    <p>The bag is still behind the counter. The customer received a ready message days ago, and staff have moved the order twice to make room for newer purchases.</p>
    <p>An uncollected pickup order asks the business to make three decisions: how long to keep the goods, what to tell the customer and what to do with the payment. Closing one of those tasks does not automatically close the others.</p>

    <section id="ready-is-not-received" aria-labelledby="ready-is-not-received-title">
      <h2 id="ready-is-not-received-title">The customer was invited to collect. They did not collect.</h2>
      <p>Start by checking the invitation. Was the order actually ready at the selected location? Did the message identify that location and its opening hours? Did the customer ask for more time or report a problem reaching the store? A missing collection is easier to understand when support can see the conversation.</p>
      <p>Keep readiness and handover distinct. Shopify’s pickup flow separates Ready for pickup from Picked up, with the latter recorded after collection. Marking an abandoned order picked up may clear a queue, but it creates a false history for the next employee and the customer.</p>
      <p>The same distinction matters if the customer later disputes receipt. Visa’s current rules identify pickup acknowledgment among the evidence relevant to certain merchandise not received cases. A ready notification records an invitation to collect, not the handover itself. Preserve the accurate record even when it is less convenient.</p>
      <p>Sometimes the order left the counter with someone other than the buyer. A note saying “friend collected” leaves the important connection unexplained. Keep the customer’s actual instruction authorizing that person, the handover record and how staff matched the collection to this order. Record what was handed over, when and at which location, using the evidence that exists. Visa’s merchandise not received rules recognize acknowledgment from the cardholder or an authorized person. That does not make every person holding an order confirmation authorized. If the customer denies receiving the goods, investigate the permission and the handover together; a paid status proves neither.</p>
      <p>Contact the customer with a usable choice under the store’s terms: the confirmed collection arrangement, any permitted extension, or the applicable cancellation process. Avoid sending repeated reminders that never say what will happen next.</p>
    </section>

    <section id="the-payment-still-needs-a-decision" aria-labelledby="the-payment-still-needs-a-decision-title">
      <h2 id="the-payment-still-needs-a-decision-title">Look at the payment before closing the order</h2>
      <p>Some pickup orders were captured at checkout. Others may still have an uncaptured authorization under the merchant’s supported setup. Treating both as “paid online” hides the difference that determines the next action.</p>
      <p>For an uncaptured order, the authorization has a validity limit. A collection extension does not extend that limit. Do not capture solely to stop the authorization expiring while quietly changing a promise to charge on collection. Confirm the permitted payment plan and tell the customer if their action is needed.</p>
      <p>For money already captured, cancellation may require a refund or another supported action. Follow the actual order terms, applicable requirements and account process. The cost of picking and storing an order does not, by itself, establish the right to keep the whole payment or introduce a new cancellation fee.</p>
      <p>Shopify illustrates why the settings deserve attention: a paid, unfulfilled order can be canceled with a refund immediately or with the refund left for later. That later option leaves work outstanding. Whoever closes the pickup task should know whether the financial task has also been completed.</p>
      <p>For a Trolleys pickup order, find the original payment in the store’s Cybersource account before choosing the available action. The <Link href="/services/refunds" prefetch={false}>refunds and reversals guidance</Link> helps distinguish an unused authorization from money already captured. Keep the action and its confirmed result with the order. The cancellation message can confirm what the store has done; it cannot establish when the customer’s bank will post a credit.</p>
    </section>

    <section id="return-the-goods-not-the-confusion" aria-labelledby="return-the-goods-not-the-confusion-title">
      <h2 id="return-the-goods-not-the-confusion-title">Return the goods to stock with the order resolved</h2>
      <p>A shelf deadline is an operating rule. It should be supported by the customer terms and communicated at a useful point, rather than invented when the counter becomes crowded. Perishable or personalized goods need an appropriate policy of their own; the treatment of an ordinary unopened item may not fit them.</p>
      <p>When the business ends the pickup arrangement, ensure the item is no longer simultaneously reserved for that customer and offered to someone else. Record whether it returned to sellable stock, required disposal or remained subject to an agreed exception. Those are inventory decisions, separate from whether money was returned.</p>
      <p>Review why orders remain uncollected before making the policy harsher. Wrong location choices, premature ready messages and inconvenient hours can create a customer problem that looks like customer neglect. Our <Link href="/company/blog/store-pickup-shipping-costs" prefetch={false}>pickup economics article</Link> considers that work and convenience together.</p>
      <p>The goal is a clear ending. The customer knows whether the order is waiting or canceled, the staff know what to do with the goods, and the payment record describes what actually happened.</p>
    </section>
  </BlogArticlePage>;
}
