import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { accidentalRefundArticle } from "./accidental-refund-content";

export function AccidentalRefundPage() {
  return <BlogArticlePage article={accidentalRefundArticle}>
    <p>Two orders have the same total. A customer service employee opens one, approves the agreed refund and then realizes they were looking at the other customer’s purchase.</p>
    <p>The amount was correct. The destination was not. One customer may receive money they did not request, while the person who was promised a refund still has nothing.</p>
    <p>The next few minutes matter, particularly if the payment setup offers a limited opportunity to stop the instruction. But urgency is also what makes a second mistake attractive: charge the first customer again, send the intended refund and make the totals look right. Balanced totals would not establish that either customer was treated correctly.</p>
    <section id="establish-the-actual-refund" aria-labelledby="establish-the-actual-refund-title">
      <h2 id="establish-the-actual-refund-title">Find the payment that actually changed</h2>
      <p>Start with the provider record for the refund that was submitted. Match its reference to the original transaction, merchant account, amount, currency and current status. Then locate the order and payment the employee intended to refund. Keep those records distinct, even if the amounts, dates or customer names look similar.</p>
      <p>The mistake may be narrower than it first appears. A refund could have been entered against the correct gateway transaction but attached to the wrong support ticket. In that case the payment may be right and the internal record wrong. Sending a financial correction before establishing that distinction would create the very error the team feared.</p>
      <p>Preserve the original action and add the correction to its history. Replacing the transaction reference in a note makes the story cleaner while removing the evidence needed to understand it. Record who noticed the problem, what has been verified and who owns the next action. Colleagues using other channels need to know that this payment is being investigated before they act on it.</p>
      <p>An unknown result remains unknown. If the refund screen timed out, find the submitted request through the supported recovery process. Cybersource’s timeout guidance warns against treating an unanswered operation as a failed one. Neither a refund nor an attempted correction should be repeated simply to obtain a clearer confirmation screen.</p>
    </section>
    <section id="check-the-correction" aria-labelledby="check-the-correction-title">
      <h2 id="check-the-correction-title">An undo button is not a universal feature</h2>
      <p>Ask whether this particular refund can still be stopped, using its current state and the tools supported for the account. The fact that the customer has not seen a credit does not establish that the instruction can be recalled.</p>
      <p>Cybersource documents a void for a credit request that has not yet been submitted to the processor. Once the request has been sent, that void is declined. This is a specific processing boundary, not a promise that every refund can be reversed if staff react quickly.</p>
      <p>The storefront can impose a different practical limit. Shopify states that a refund initiated from its admin cannot be canceled or reversed there. Its guidance describes collecting a new payment after an accidental refund. A merchant therefore needs the supported route for the system that actually sent the instruction, rather than assuming a control described for another product is available in their screen.</p>
      <p>If a supported cancellation is attempted, retain its reference and confirm the result. A request to stop the credit and a confirmed stop are different events. Escalate an unresolved result to the account or integration team with the actual operation details; do not move between the store and gateway trying several corrections at once.</p>
      <p>If the credit cannot be stopped, an attempt to collect again is a separate payment decision. Explain the error through an appropriate customer contact and agree on any repayment through a supported route. The business’s mistake is not a reason to assume permission to charge a saved card. Keep the original sale, accidental refund and any authorized later payment traceable rather than disguising the later payment as a repair to the first record.</p>
    </section>
    <section id="keep-both-customers-visible" aria-labelledby="keep-both-customers-visible-title">
      <h2 id="keep-both-customers-visible-title">The original customer is still waiting</h2>
      <p>Resolving the accidental credit does not resolve the intended refund. Give that original request its own owner and verified status. Check the correct payment for previous refunds, pending activity and any dispute before acting. Do not let an investigation into one customer’s payment quietly become an indefinite delay for another customer’s agreed remedy.</p>
      <p>Each customer needs an explanation of their own record. The person expecting money needs an accurate update and the next action. The person affected by the mistake needs to understand what changed and what the business is asking them to do. Neither needs the other customer’s receipt, address or payment information.</p>
      <p>For Trolleys merchants, our <Link href="/services/refunds" prefetch={false}>refunds service</Link> keeps the eligible action and outcome connected to the original payment. When <Link href="/developers/developer-tools#support-handoff" prefetch={false}>asking for help</Link>, distinguish the transaction that was affected from the transaction that should have been. Provide the available references and current results, without credentials or full card details. Support can help investigate the account activity; it cannot make every submitted credit reversible.</p>
      <p>After the customers’ cases are understood, review why the wrong record was easy to select. Was an amount the only search clue? Did several locations share similar order numbers? Did a confirmation screen hide the original payment reference? Fix the specific point that allowed the mismatch. Telling everyone to be more careful leaves the same screen waiting for the next busy shift.</p>
    </section>
  </BlogArticlePage>;
}
