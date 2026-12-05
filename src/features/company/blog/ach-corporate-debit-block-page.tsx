import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { achCorporateDebitBlockArticle } from "./ach-corporate-debit-block-content";

export function AchCorporateDebitBlockPage() {
  return <BlogArticlePage article={achCorporateDebitBlockArticle}>
    <p>The buyer approved the invoice. The finance team selected ACH. Your collection still came back.</p>
    <p>A familiar explanation arrives: the bank account has money in it. That may be entirely true. The unanswered question is whether the bank has been instructed to let this particular business collect from that account.</p>
    <p>Some business accounts use an ACH debit block or filter. A legitimate payment can run into that control when the customer has not added the collecting organization to its permitted list. The right response is a conversation between the customer, their bank and your payment provider. Asking the customer to turn off protection for the whole account is a poor shortcut.</p>

    <section id="two-approvals" aria-labelledby="two-approvals-title">
      <h2 id="two-approvals-title">The customer and the bank are answering different questions</h2>
      <p>Customer authorization establishes permission for your collection. A bank control determines whether an incoming debit fits the account holder’s instructions to the bank. Passing one does not automatically satisfy the other.</p>
      <p>Chase, for example, offers eligible business accounts a choice between blocking all ACH debits and allowing specified originators. Availability and the way a bank applies those instructions depend on the account and service. Do not assume every customer has the same protection or that every bank uses the same screen.</p>
      <p>Start by finding the actual return information. A customer’s suspicion that a filter caused the problem is useful context, but it is not a confirmed diagnosis. Ask the payment provider to identify what came back, and have the customer ask their bank what prevented that debit.</p>
      <p>The person who placed the order may not control those settings. In a business buying from you for the first time, purchasing, accounts payable and treasury can be different people. A reminder sent only to the buyer may keep circling the same invoice while the person who can resolve the bank instruction never sees it.</p>
      <p>This is why <Link href="/company/blog/ach-business-buyer-payer-authority" prefetch={false}>purchase approval and payment authority</Link> deserve separate attention. You need a clear handoff, not a stronger overdue notice.</p>
    </section>

    <section id="correct-identity" aria-labelledby="correct-identity-title">
      <h2 id="correct-identity-title">Give the bank the identity that actually travels with the payment</h2>
      <p>The name on your invoice is not enough to configure every debit filter. The bank may need the ACH Company ID used for the collection. Obtain the correct information for that payment arrangement from your provider; do not substitute a merchant ID, tax ID or customer reference because it looks official.</p>
      <p>Chase’s agreement specifically tells customers to confirm the ACH Company ID with each intended authorized originator. That illustrates the practical task: the account holder should enter verified collection information into their bank’s process. Your support team should not guess it or search another merchant’s instructions for a number to copy.</p>
      <p>Give the customer a concise explanation of why the bank needs that information, which payment it concerns and where to ask if it does not match the bank’s record. Keep account passwords and authentication codes out of the exchange. The customer should make the bank change through their own authorized staff and banking channel.</p>
      <p>If the customer uses an amount restriction or another filter condition, ask them to check whether the intended collection fits it. A larger legitimate invoice may need a review of the customer’s instructions. It does not justify advising them to approve unlimited withdrawals.</p>
      <p>A provider change deserves the same conversation before the first new collection. Confirm whether the originating details will change. An instruction that allowed the former arrangement should not be assumed to cover the replacement.</p>
    </section>

    <section id="returned-payment" aria-labelledby="returned-payment-title">
      <h2 id="returned-payment-title">Opening the gate does not bring back the returned payment</h2>
      <p>Once the customer corrects a bank setting, it is tempting to mark the invoice resolved. The original payment still has its own outcome. A change to future bank instructions does not turn a returned collection into retained funds.</p>
      <p>Keep the return attached to the invoice. Then ask your provider what is permitted for the actual return reason, including any required authorization and timing. Nacha restricts reinitiating returned debits to specified circumstances. Resolving a filter issue does not create a general exemption from those rules.</p>
      <p>Before arranging another collection, check whether the customer has already paid another way. The buyer may have sent a bank transfer while their treasury colleague was changing the filter. Without a shared record, solving the original problem can produce a duplicate payment.</p>
      <p>Agree on one next action and one owner. Record whether the next payment is planned, submitted or completed, and explain that status to the customer. Avoid the vague message that everything is “fixed” when the business has only confirmed that a setting changed.</p>
    </section>

    <section id="next-invoice" aria-labelledby="next-invoice-title">
      <h2 id="next-invoice-title">Make the first collection easier for the next customer</h2>
      <p>A brief question during payment setup can save a long exchange later: does your business bank require an approved originator before accepting ACH debits? If so, identify who handles that step and supply the provider’s verified instructions before the intended collection.</p>
      <p>For a Trolleys merchant using <Link href="/services/ach-payments" prefetch={false}>ACH for business invoices</Link>, keep the verified originator instructions with the account setup and give them to the customer’s finance team. Confirm them with the account team when the collection arrangement changes. If a debit has already returned, include its payment reference and return information so support can address that entry as well as the next collection.</p>
      <p>The commercial benefit is a smoother payment relationship. A capable business customer should be able to keep sensible bank controls and pay you successfully. Your job is to help the two sets of instructions agree.</p>
    </section>
  </BlogArticlePage>;
}
