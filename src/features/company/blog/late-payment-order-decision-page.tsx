import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { latePaymentOrderDecisionArticle } from "./late-payment-order-decision-content";

export function LatePaymentOrderDecisionPage() {
  return <BlogArticlePage article={latePaymentOrderDecisionArticle}>
    <p>A shopper presses Pay and waits. The screen never confirms the purchase. They contact the store to cancel, and the reserved item returns to available stock. Another customer buys it. Then the first payment result arrives.</p>
    <p>The business now knows more about the money and less about what it can promise. Treating that late result as an ordinary successful checkout can send a confirmation for an item no longer available, or restart an order the customer believes was stopped.</p>
    <p>The payment still belongs in the record. What needs review is the action that follows it.</p>

    <section id="what-arrived-late" aria-labelledby="what-arrived-late-title">
      <h2 id="what-arrived-late-title">Find out what actually arrived late</h2>
      <p>A late notification does not necessarily mean the issuer made a late decision. The payment may have been approved earlier while its response or the store update was delayed. Keep the payment event time, the time your store learned about it and the customer’s cancellation request distinct. Those details explain why each person acted as they did.</p>
      <p>Cybersource’s timeout guidance treats a missing definitive response as an unknown outcome. It calls for verification of the original transaction before another payment action. Closing a browser, abandoning a waiting page or expiring a cart does not provide that verification.</p>
      <p>Check the original payment in the correct gateway account, including its amount, currency and subsequent operations. An authorization approval, a capture and a later correction are different facts. The message that reached the store might describe an earlier stage while the payment has already moved further.</p>
      <p>Also distinguish the customer leaving checkout from an actual cancellation request. A closed tab alone does not tell you whether the customer still wants the order. Conversely, a clear cancellation cannot be silently erased because a successful payment message subsequently reached the application.</p>
      <p>Give support one current account of the situation. “The payment result arrived after we accepted your cancellation” identifies an issue the business must resolve. “Your payment succeeded” leaves the customer wondering whether the cancellation still counts and whether something will ship.</p>
    </section>

    <section id="the-order-changed" aria-labelledby="the-order-changed-title">
      <h2 id="the-order-changed-title">Approval cannot restore the original promise</h2>
      <p>The store’s stock reservation and the payment’s progress are separate. Releasing an item can be a reasonable inventory decision under the store’s policy, but it does not prove that the payment failed. Keep an unresolved payment visible after the reservation ends so it does not disappear with an abandoned cart.</p>
      <p>When the result becomes known, review what can actually be supplied. Is the original item still available? Can the agreed delivery be met? Has support already confirmed a cancellation? The answer determines the order treatment. The payment status cannot answer those commercial questions.</p>
      <p>Suppose the last blue jacket has sold, but the same size remains in green. A valid payment for the blue jacket is not the customer’s agreement to the green one. If an alternative or later delivery is appropriate, explain it and obtain the necessary agreement under the order’s terms. Preserve that conversation with the original purchase.</p>
      <p>Where the original order can still proceed and the customer has not canceled it, restore the ordinary process only after resolving any hold and checking the current payment state. Do not collect again merely because the order was locally marked unpaid. Nor should a newly discovered authorization automatically trigger capture for an order that remains under review.</p>
      <p>The web team needs the same distinction. A recovered payment result should update the existing payment history and meet the order’s current state. It should not replay the old instruction to release goods without checking what changed. Our <Link href="/company/blog/consuming-webhooks" prefetch={false}>article on delayed payment updates</Link> explains why accepting a notification and completing the order are separate responsibilities.</p>
    </section>

    <section id="finish-both-decisions" aria-labelledby="finish-both-decisions-title">
      <h2 id="finish-both-decisions-title">Resolve the money and the order together</h2>
      <p>If the purchase will not proceed, identify the supported payment correction from its current state. An unused authorization may need reversal. A capture may still qualify for a void. An eligible collected payment may need a refund. Account permissions and processor rules determine the available action.</p>
      <p>Cybersource’s documented void process stops being available once the capture has been sent to the processor. It also warns that voiding a capture can leave the authorization hold in place. A successful correction therefore needs an explanation precise enough to avoid promising that the customer’s available balance has already changed.</p>
      <p>Check for an earlier correction before sending another, and follow the chosen operation through to its verified outcome. Keep its reference alongside the original payment. A canceled order with an unresolved refund or reversal remains unfinished work even when the warehouse has nothing to send.</p>
      <p>For Trolleys merchants, the <Link href="/developers/developer-tools#support-handoff" prefetch={false}>account and integration support handoff</Link> brings the store, order and gateway references together. The merchant retains the customer’s instructions and fulfillment decision; the payment investigation establishes what happened to the relevant operation.</p>
      <p>Rehearse this case with the web and operations teams in the supported test environment: the customer leaves, inventory is released, a result arrives and the original order has changed. A useful demonstration ends with an explainable payment history and the right customer message. A late approval should resolve uncertainty about the payment without creating a new uncertainty about the purchase.</p>
    </section>
  </BlogArticlePage>;
}
