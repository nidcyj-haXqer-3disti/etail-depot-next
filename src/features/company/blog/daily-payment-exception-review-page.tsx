import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { dailyPaymentExceptionReviewArticle } from "./daily-payment-exception-review-content";

export function DailyPaymentExceptionReviewPage() {
  return <BlogArticlePage article={dailyPaymentExceptionReviewArticle}>
    <p>The morning list has an old refund awaiting its expected provider update, a paid order missing from today’s dispatch queue and a newer capture with an unknown result. Working from the oldest ticket is easy to explain. It may still leave the most urgent customer problem untouched.</p>
    <p>A payment exception queue earns its place by showing what needs a decision, who can make it and what happens if nobody does. Its value is the unfinished work it exposes, rather than the number of rows staff can clear.</p>

    <section id="unfinished-obligation" aria-labelledby="unfinished-obligation-title">
      <h2 id="unfinished-obligation-title">Follow the unfinished obligation</h2>
      <p>An unpaid order filter is too narrow. It can miss collected payments awaiting an order update, refunds still being investigated and unused authorizations attached to purchases the store considers complete. Start from unresolved payment activity as well as open orders, keeping the account, purchase and operation references connected.</p>
      <p>Consider an order whose merchandise lines have all been removed. That is a reason to inspect its history, not automatically send money back. A legitimate service purchase may never have contained physical merchandise. An amended retail order may instead have lost every item while retaining a capture. Compare the original purchase, agreed changes and payment operations before deciding what remains owed.</p>
      <p>For that amended order, establish whether goods already left, whether any charge still has a valid commercial basis and whether a correction is pending or complete. Preserve the earlier item record. An empty basket does not erase the payment, and creating an invented item to make the order look ordinary would hide the exception.</p>
      <p>A completed order can also retain an unused authorization from another attempt. Match each hold to its operation and current state before asking for a supported release. Do not refund an uncaptured amount to remove a bank hold. Cybersource’s void guidance explains that even a voided capture can leave an authorization in place, with reversal support depending on the processor.</p>
      <p>Keep any unfinished merchant action visible until its result is established. If the provider has confirmed the release request’s outcome but the issuer still displays a hold, record that distinction and the appropriate follow up. A closed order is not evidence that the customer’s available balance has already changed.</p>
    </section>

    <section id="next-consequence" aria-labelledby="next-consequence-title">
      <h2 id="next-consequence-title">Work backward from the next consequence</h2>
      <p>The paid order missing today’s carrier collection deserves attention because the business may still be able to keep its delivery promise. The unknown capture deserves prompt investigation because another employee could collect again or release goods using an assumption. The older refund remains owned, with a specific next update rather than indefinite silence.</p>
      <p>Priority should reflect those consequences alongside age, amount and customer impact. A small purchase with an imminent promised service can need action before a larger order that has no approaching decision. Confirmed payment does not make an unfulfilled order harmless, just as a prominent unpaid label does not prove collection failed.</p>
      <p>Set an escalation point early enough for the responsible team to respond before the real deadline. Check the actual authorization window, time zone, fulfillment decision and support availability. Stripe documents a payment’s capture deadline; it does not supply one universal lifetime for all authorizations. Escalation should leave room to establish the permitted action.</p>
      <p>A daily processing cutoff is another boundary, not permission to resolve uncertainty by force. Refresh a stale status against the relevant payment record and check report timing before acting. Passing a batch cutoff may move activity into a later processing period. It does not, by itself, establish failure, extend an authorization or justify an early capture.</p>
      <p>The daily review is a recurring safety net. Urgent exceptions still need attention between reviews. An internal target for someone to investigate or escalate must never become a rule that labels an unknown payment failed when its timer expires.</p>
    </section>

    <section id="handoff-evidence" aria-labelledby="handoff-evidence-title">
      <h2 id="handoff-evidence-title">A new note should add evidence</h2>
      <p>“Still checking” can make a case look recently handled without changing what anyone knows. Preserve when the original uncertainty began, when the payment state was last verified and when someone last contacted the customer. Adding a note should not reset the age of an unresolved operation.</p>
      <p>A useful shift handoff says which operation remains uncertain, what was checked, what action was already submitted and which reference identifies it. It names the next responsible person or team, the next decision point and any fulfillment or collection hold. The receiving colleague should not have to ask the customer to retell the case.</p>
      <p>Cybersource warns against another payment action before resolving the original unknown result. It also cautions against frequent transaction searches that can reach rate limits. More screen refreshes do not establish progress. Use the provider’s supported investigation route and escalate the missing fact through the appropriate team.</p>
      <p>For Trolleys merchants, use the store’s Cybersource account to inspect the original operation and the corresponding assigned MID in Back Office to follow merchant activity. Record which account and payment stage each result describes. If the records still leave a gap, the <Link href="/developers/developer-tools#support-handoff" prefetch={false}>support handoff guidance</Link> helps the next team continue that investigation. Keep credentials, full card details and unrelated customer exports out of the case notes.</p>
    </section>

    <section id="close-with-a-result" aria-labelledby="close-with-a-result-title">
      <h2 id="close-with-a-result-title">Close with a result the customer can understand</h2>
      <p>A case is ready to close when the relevant payment result, order treatment and necessary customer update are established. Submitting a refund, forwarding a ticket or changing an order label may advance the work without finishing it.</p>
      <p>Review what remains unresolved and why, including recurring causes. Our <Link href="/services/reconciliation" prefetch={false}>reconciliation service</Link> helps compare merchant and gateway records; the merchant still needs its order context and follow through. A smaller queue is useful when customers have fewer unfinished problems. It is a poor result if the same problems have merely become harder to find.</p>
    </section>
  </BlogArticlePage>;
}
