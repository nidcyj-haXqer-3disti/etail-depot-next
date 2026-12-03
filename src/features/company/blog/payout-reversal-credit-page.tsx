import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { payoutReversalCreditArticle } from "./payout-reversal-credit-content";

export function PayoutReversalCreditPage() {
  return <BlogArticlePage article={payoutReversalCreditArticle}>
    <p>Finance matched the merchant payout on Tuesday and released a supplier payment. On Thursday, the bank shows a debit for the same amount. Someone changes the payout status back to “waiting” and moves its expected arrival to next week.</p>
    <p>That loses an important fact. If the original credit posted and a later debit removed it, the business has two bank events to explain. It may also have committed money on the strength of a receipt that no longer supports the plan.</p>
    <p>The useful question is no longer just where the payout is. It is what happened to the money after the apparent arrival, and what result will actually resolve it.</p>

    <section id="what-changed" aria-labelledby="what-changed-title">
      <h2 id="what-changed-title">Establish what changed at the bank</h2>
      <p>Begin with the bank’s own record. Was the original amount a posted credit, a pending indication or an item shown only in an imported bank feed? Does the later change appear as a separate debit, a corrected entry or the disappearance of a pending item? Keep the original observation and ask the bank to explain the actual entries.</p>
      <p>A bookkeeping import disappearing does not prove that the bank reversed a transfer. Equally, a posted debit deserves more than another search for a missing credit. Record the account, amount, currency, posting dates and available references for each event. Compare them with the provider’s original payout record and current explanation.</p>
      <p>The same amount is a useful clue, not a completed match. A debit might collect a different account obligation. Do not attach it to the payout merely because both equal $3,000. Ask which original instruction or obligation the debit concerns, who initiated it and how the two records connect.</p>
      <p>Stripe’s Connect documentation illustrates a specific payout reversal: funds move from an external bank account back to a connected account balance. Its process depends on the platform arrangement and eligibility. It also distinguishes a requested reversal from its later outcome; a reversing payout can itself fail. Those facts do not establish a reversal facility or the same status labels on a Trolleys account.</p>
      <p>For a payout that never reached the bank, the <Link href="/company/blog/payment-settlement-and-payouts" prefetch={false}>settlement and payout investigation</Link> starts at the last confirmed stage. For money that arrived and was then removed, retain both movements. Do not rewrite the history as though nothing happened.</p>
    </section>

    <section id="reason-and-authority" aria-labelledby="reason-and-authority-title">
      <h2 id="reason-and-authority-title">The reason determines the next action</h2>
      <p>A duplicate deposit being corrected, a bank returning an unsuccessful transfer and a provider collecting an earlier obligation are different explanations. Each needs its own supporting record. The word “reversal” in a message cannot establish which occurred or whether the amount is correct.</p>
      <p>For US ACH entries, Nacha limits reversals to permitted corrections of erroneous entries. Its guidance identifies errors such as a duplicate, an incorrect receiver or an incorrect amount, and explains that failure to fund the original entry is not a permitted reason. These are ACH rules, not a general right to withdraw any merchant deposit or a rule for every transfer method.</p>
      <p>Raise an unexplained bank debit promptly with the bank and responsible funding provider. Ask about the procedure and applicable deadline for questioning that particular entry. A business account should not be treated as though it automatically has the same protections or response periods as a consumer account. The bank can identify the process relevant to its record.</p>
      <p>For Trolleys, an Etail Depot service, the <Link href="/company/legal/payouts-and-reserves#recovery" prefetch={false}>recovery terms</Link> require the obligation, calculation and credits already applied to be identifiable. A bank debit requires its own valid authority. A request to return money paid in error must explain the error and amount owed.</p>
      <p>Check whether another recovery is already under way before sending anything separately. The same obligation might also appear in a settlement deduction or reserve application. If the bank debit has completed, it must be included when calculating what remains. If it is still pending, preserve that uncertainty and have the responsible team establish its outcome before arranging a potentially duplicate payment.</p>
      <p>An actual duplicate payout may leave no replacement amount due once the extra credit is corrected. A removal of the only valid payout may leave an unresolved funding obligation. The next step follows the explanation; “send the payout again” is not a safe default for both.</p>
    </section>

    <section id="separate-correction" aria-labelledby="separate-correction-title">
      <h2 id="separate-correction-title">A separate credit needs its own allocation</h2>
      <p>A funding correction may need to be matched outside the ordinary payout total. Ask whether the promised correction is an adjustment inside the merchant balance, part of a later payout or a separately initiated transfer. A credit in a provider report is not necessarily a new credit at the bank.</p>
      <p>Adyen’s Company Payout report makes one such distinction visible: a returned merchant payout has its original bank instruction reference and a date when the amount was booked back into the payable balance. That describes funds returning to the provider’s payable record. It does not establish that a replacement reached the merchant’s bank.</p>
      <p>Consider a hypothetical $3,000 payout that posted at the bank, followed by a confirmed $3,000 removal. The provider later confirms that $2,700 has been sent as a correction and that the remaining $300 is still being investigated. If the $2,700 bank credit is matched to that correction, the identified unresolved amount is $300. The new credit does not explain the missing $300 or turn it into an accepted fee.</p>
      <p>Keep the correction’s reference, amount and reason connected to the original payout and removal. If it arrives beside a routine payout, match each credit separately. If it is included inside one combined deposit, use the payout detail to allocate the parts. Equal amounts or a familiar bank description cannot replace that evidence.</p>
      <p>Then update the open item by the confirmed correction once. Do not leave the full $3,000 waiting in the forecast after recognizing $2,700, and do not record the correction as another customer sale. The underlying transactions and accounting treatment remain with their original records. An accountant can determine the entries needed for the actual correction.</p>
    </section>

    <section id="cash-commitment" aria-labelledby="cash-commitment-title">
      <h2 id="cash-commitment-title">Reopen the cash decision as well as the case</h2>
      <p>The supplier payment approved on Tuesday may already have left the account. Removing the receipt on Thursday does not undo that commitment. Tell the person managing cash which bank movement is confirmed, which correction remains expected and which obligation now lacks the funding previously assigned to it.</p>
      <p>Rebuild the immediate cash plan from the current available bank position and the commitments it still has to cover. Keep a proposed correction separate until the records support its status. If recovery of an earlier obligation also affects later sales, the article on <Link href="/company/blog/negative-merchant-balance-new-sales" prefetch={false}>negative merchant balances</Link> explains why new orders may produce less spending money than expected.</p>
      <p>For a failed or returned Trolleys payout, the <Link href="/company/legal/payouts-and-reserves#bank-account" prefetch={false}>replacement process</Link> requires the responsible provider to establish the original status first. Any receiving account correction uses the secure account process. A support reply is not permission to redirect funds to bank details supplied in an unfamiliar message.</p>
      <p>Close the case when the original movement, removal, correction and remaining amount have an explanation supported by the relevant records. That may confirm a replacement receipt, a valid correction of an extra deposit or another documented outcome. The business needs a cash position it can act on and a history that still makes sense when the next statement arrives.</p>
    </section>
  </BlogArticlePage>;
}
