import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { achCorrectionChoiceArticle } from "./ach-correction-choice-content";

export function AchCorrectionChoicePage() {
  return <BlogArticlePage article={achCorrectionChoiceArticle}>
    <p>A customer sends a message with two amounts circled: you collected the invoice twice.</p>
    <p>The instinct to correct it immediately is right. The danger is that support sends a refund while another colleague asks the provider to reverse the duplicate, and the customer’s bank is already returning one of the debits. Several people can be trying to fix the same mistake without knowing what the others have started.</p>
    <p>The goal is simple: leave the customer with the amount they actually agreed to pay. Getting there requires one coordinated correction, tied to the original entries.</p>

    <section id="identify-the-error" aria-labelledby="identify-the-error-title">
      <h2 id="identify-the-error-title">First establish whether there really are two collections</h2>
      <p>Take the customer’s report seriously, then match it to the payment records. Two similar rows on a screenshot are a starting point. They could concern two submitted debits, different invoices, or a bank display that needs explanation. Ask the provider to establish the underlying entries before choosing which one to correct.</p>
      <p>Use the amount, collection date, merchant account and transaction references. If both entries genuinely concern one obligation, identify the duplicate precisely. Do not guess from whichever transaction appears last in the dashboard.</p>
      <p>Prevent further avoidable attempts while the case is reviewed. A billing job waiting to run again can add a third collection to a two payment problem. Check the queue and related instructions through the supported process; changing the order’s visible label may not stop a payment already submitted elsewhere.</p>
      <p>Preserve the original records and any error that caused the duplicate. A correction should explain what happened. Editing history until the screen looks tidy leaves the customer and the next employee without a reliable account of the money movements.</p>
    </section>

    <section id="choose-the-action" aria-labelledby="choose-the-action-title">
      <h2 id="choose-the-action-title">Three actions that do different work</h2>
      <p>A bank return follows the ACH return process and reports a reason for sending an entry back. A merchant refund gives money back through the provider’s supported refund process. An ACH reversal corrects a qualifying erroneous entry under the network rules. None is a universal word for canceling a sale.</p>
      <p>Nacha identifies duplicate entries, incorrect recipients and incorrect amounts among the permitted reasons for reversal. Certain date errors also qualify. Its published rule explanation requires the reversal to reach the receiving bank within five banking days following settlement of the erroneous entry. Your provider may need your request earlier to meet that requirement.</p>
      <p>That makes prompt escalation important. It does not mean a merchant should create a reversing instruction independently or assume every correction is still eligible. Give the provider the exact error and original reference, and ask which process applies.</p>
      <p>A reversal cannot be used simply because the originator failed to fund the original payment, and it is not a general mechanism for changing your mind about a transaction. Improper reversals can themselves be returned. The reason, timing and relationship to the original entry matter.</p>
      <p>Refund support also depends on the product. Cybersource’s eCheck documentation requires the original transaction ID and sufficient available settlement funds for its refund process. Confirm what your approved account supports. A general page describing a provider’s features is not confirmation that every merchant can send every kind of credit.</p>
      <p>The useful instruction from your team is therefore specific: identify the erroneous collection, explain why it is wrong and request the supported correction. The provider should not have to infer the intended money movement from a note that says “please cancel.”</p>
    </section>

    <section id="two-credits" aria-labelledby="two-credits-title">
      <h2 id="two-credits-title">A refund can cross a return already on its way</h2>
      <p>Ask whether the customer has already contacted their bank and whether your own team has requested any other correction. This is coordination, not a request that the customer give up their banking rights.</p>
      <p>Stripe’s ACH documentation warns that a refund does not stop a dispute from being processed. Both can credit the customer for the same payment. It also explains that its ACH refunds are separate credits, rather than reversals of the original debit. The visible result may therefore be several bank entries, not an original line that simply disappears.</p>
      <p>If a return arrives after you issued a refund, do not send another credit because the latest status says Failed. Connect the refund and return to the same original debit, establish their actual outcomes and work with the provider on the resulting balance.</p>
      <p>Nor should a suspected double credit trigger an improvised debit to take money back. Confirm what happened and what resolution is permitted. A customer conversation or a bookkeeping adjustment does not automatically authorize a new withdrawal.</p>
      <p>One person should own the decision while others can see its status. That small operational choice reduces the chance that two well intentioned employees solve the same problem twice.</p>
    </section>

    <section id="close-the-loop" aria-labelledby="close-the-loop-title">
      <h2 id="close-the-loop-title">Explain the correction the customer will actually see</h2>
      <p>Tell the customer which collection is affected, what action has been requested and how the result will be confirmed. Use the provider’s current timing for the actual process. “Refunded” is premature when the only confirmed event is that an employee submitted a request.</p>
      <p>Keep the original debit, its correction and any return linked in your records. Verify the resulting customer balance and the merchant account adjustment separately. An email saying the case is closed does not reconcile the money.</p>
      <p>For Trolleys merchants, bring the affected store, account and original payment references to <Link href="/company/contact#account-support" prefetch={false}>account support</Link>, together with any refund or return already recorded. Use the approved secure channel for sensitive records. Our team can help identify the supported correction for that account; keep one owner for the decision and confirm the result before telling the customer it is complete.</p>
      <p>Finally, correct the cause. A repeated submission, an unclear handoff or a retry that ignored the first result can affect more than the customer who reported it. Review the other instructions created by the same process. The best apology is a correct balance and a process corrected at the point that caused the mistake.</p>
    </section>
  </BlogArticlePage>;
}
