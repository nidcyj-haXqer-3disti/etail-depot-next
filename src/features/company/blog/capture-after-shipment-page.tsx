import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { captureAfterShipmentArticle } from "./capture-after-shipment-content";

export function CaptureAfterShipmentPage() {
  return <BlogArticlePage article={captureAfterShipmentArticle}>
    <p>The carrier has the parcel. The order says shipped. Then someone notices that the payment never reached a confirmed capture.</p>
    <p>The uncomfortable part is not just the missing money. The warehouse has finished its work, the customer expects delivery and the payment team is trying to reconstruct a decision that should have been settled before dispatch.</p>
    <p>That pressure can turn one unresolved payment into two. Before sending a new invoice or pressing Capture again, establish what actually happened to the original operation.</p>

    <section id="find-the-original-result" aria-labelledby="find-the-original-result-title">
      <h2 id="find-the-original-result-title">An unanswered request is not an unpaid order</h2>
      <p>There are at least two very different possibilities. Capture may have failed, leaving a genuine collection problem. Or it may have succeeded while the confirmation failed to reach the store. The parcel looks the same in both cases. The next financial action does not.</p>
      <p>Cybersource’s timeout guidance distinguishes those outcomes and calls for checking the original transaction before another request. An unresolved status may need reporting and reconciliation evidence. Do not turn a missing response into a customer demand while that investigation is open.</p>
      <p>Bring the store’s order, gateway account, original authorization and capture references together. Add the dispatch event and the amount actually shipped. Assign one person to coordinate recovery so the warehouse, finance team and customer support do not each start a separate payment attempt.</p>
      <p>For a Trolleys merchant, <Link href="/developers/api-reference#uncertain-result" prefetch={false}>the payment recovery guidance</Link> explains how the web team should investigate the existing attempt. If the capture is confirmed, repair the store’s payment record and stop there. A second charge does not correct a missing confirmation.</p>
    </section>

    <section id="when-collection-really-failed" aria-labelledby="when-collection-really-failed-title">
      <h2 id="when-collection-really-failed-title">If collection failed, the shipment does not repair it</h2>
      <p>A verified failure needs its own explanation. An expired authorization, a changed amount and an unavailable capture function are not interchangeable faults. The remedy must fit the provider’s result and the account’s permitted operation. Repeating the original request cannot make an expired approval current or make an unsupported action available.</p>
      <p>The shipping record still matters. It establishes what left the business, when it left and whether anything remains under the merchant’s control. It does not authorize a new charge. If a replacement payment is needed, agree the supported route with the payment team and explain the actual situation to the customer.</p>
      <p>Keep that conversation about the existing purchase. Identify its reference and amount, explain why action is needed and use the approved payment channel. Never ask the customer to email card details. Do not describe a replacement as a second order or promise that an earlier pending entry will disappear at a specific time.</p>
      <p>Meanwhile, keep the unresolved amount visible internally. Marking the order paid because the goods are gone hides the loss; canceling it to clear a queue may trigger other unintended actions. On Shopify, for example, cancellation has different consequences according to payment and fulfillment state. A cancellation control is not a substitute for investigating a shipped order.</p>
    </section>

    <section id="repair-the-handoff" aria-labelledby="repair-the-handoff-title">
      <h2 id="repair-the-handoff-title">Find the event that let the parcel leave</h2>
      <p>Once the immediate case is understood, follow the order backward. Did fulfillment rely on an authorization label, an HTTP success response, a printed label or a manual override? Was the capture request still pending when the dispatch queue accepted the order?</p>
      <p>The aim is not to delay every shipment until a bank deposit arrives. Authorization, capture, settlement and payout remain different events. The aim is for dispatch to rely on the verified payment state required by the merchant’s agreed fulfillment policy.</p>
      <p>Ask the web team to test that exact handoff, including a lost capture response and a later failure. Our <Link href="/developers/testing" prefetch={false}>testing guidance</Link> connects verified payment results to order actions. A useful test leaves the uncertain order with someone who can resolve it, instead of allowing either another charge or an unnoticed shipment.</p>
      <p>The order is finished when the customer’s purchase and its payment history both make sense. A tracking number settles only one part of that story.</p>
    </section>
  </BlogArticlePage>;
}
