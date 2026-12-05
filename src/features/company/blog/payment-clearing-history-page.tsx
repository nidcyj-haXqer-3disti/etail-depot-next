import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { paymentClearingHistoryArticle } from "./payment-clearing-history-content";

export function PaymentClearingHistoryPage() {
  return <BlogArticlePage article={paymentClearingHistoryArticle}>
    <p>The new accounting system opens with the same $2,400 payment clearing balance as the old one. The migration team ticks off the account. A week later, money arrives at the bank and nobody can identify which part of that opening balance it settles.</p>
    <p>The number survived the move. Its explanation did not.</p>
    <p>A payment clearing account is useful when it connects events that happen at different stages. Its remaining balance should let the business follow unfinished payment movements. Copying the total without the supporting history can leave the next bookkeeper with an amount that is easy to carry forward and difficult to resolve.</p>

    <section id="meaning-of-the-balance" aria-labelledby="meaning-of-the-balance-title">
      <h2 id="meaning-of-the-balance-title">Decide what the balance represents</h2>
      <p>In a bookkeeping workflow that uses a payment clearing account, customer receipts and their later payout do not have to be treated as one event. The account connects the recorded payment activity with the deductions, adjustments and transfers that explain what happens next. Your accountant should define which events enter it and which events clear it.</p>
      <p>That definition matters before comparing a ledger balance with a provider dashboard. Does the accounting workflow clear a payout when the provider records it or when the bank confirms receipt? Where are restricted funds recorded? Which fees are deducted from the payment balance and which arrive on a separate bill? Different choices require different supporting comparisons.</p>
      <p>Stripe illustrates this distinction in its reporting guidance. Its Balance report supports treating the Stripe balance like a bank account, while its payout reconciliation report supports a temporary clearing account model for automatic payouts. Those are reporting approaches for that provider, not instructions to adopt the same accounts or a promise that another provider supplies identical reports.</p>
      <p>An amount remaining in payment clearing also does not automatically mean the customer still owes it. The customer may have paid while the later transfer remains unfinished. Our <Link href="/company/blog/erp-payment-system-integration" prefetch={false}>ERP payment article</Link> explains why using the net bank deposit as the customer receipt can leave a false invoice balance.</p>
    </section>

    <section id="detail-behind-the-remainder" aria-labelledby="detail-behind-the-remainder-title">
      <h2 id="detail-behind-the-remainder-title">A total needs a list behind it</h2>
      <p>Keep the account, currency, original references and relevant dates behind each remaining amount. Show what has already been allocated, what remains and which later event should resolve it. A supported amount awaiting its scheduled payout needs different follow up from an unexplained difference or a transfer already sent but not confirmed by the bank.</p>
      <p>For a simplified example, suppose the $2,400 consists of two identified net amounts of $1,500 and $900 awaiting payout, with all known deductions already reflected and no other activity. A later $1,500 bank receipt clears the first item only when the payout records establish that connection. The remaining supported item is $900. The matched receipt is not another sale, and the remainder is not an assumed fee.</p>
      <p>Actual payouts may combine older and newer activity. They can also include refunds, fees or other adjustments. Use the allocation in the account records rather than assigning receipts to whichever old balance is most convenient to remove. The article on <Link href="/company/blog/resumed-payouts-unpaid-batches" prefetch={false}>older unpaid batches</Link> follows that investigation when funding resumes.</p>
      <p>Stripe’s payout reconciliation report includes a separate breakdown of transactions still unsettled at the reporting period’s end. That illustrates why completed payout totals alone cannot explain everything left behind. Ask which records support the remainder for your own arrangement and preserve any gap that still needs an answer.</p>
    </section>

    <section id="carry-the-history" aria-labelledby="carry-the-history-title">
      <h2 id="carry-the-history-title">Move the explanation with the opening balance</h2>
      <p>A software change gives the balance a new location, not a new origin. Agree the conversion cutoff, map the old account to the new one and retain the completed reconciliation with its individual outstanding items. Keep the original dates and references even if the destination assigns new internal identifiers.</p>
      <p>Xero describes conversion balances as the previous system’s closing balances. Its guidance places the conversion date after the date through which the earlier accounts were balanced. Xero also takes transactions already entered before conversion into account when calculating its conversion journal. The starting total and the imported history therefore need to be planned together.</p>
      <p>Confirm how the chosen software handles that relationship. Will earlier receipts be imported as posted transactions, retained only as supporting detail or incorporated through its conversion process? Do not assume that copying an opening balance and importing all its original transactions are two independent jobs. The same economic activity must enter the resulting books once.</p>
      <p>Check the detail as well as the total before accepting the move. The new $2,400 should still lead to the same $1,500 and $900 items, their source records and current status. If an item was already cleared before conversion, it should not return as outstanding merely because an old export included it. If the earlier difference remains unexplained, record that uncertainty instead of giving it a fresh date and a clean label.</p>
    </section>

    <section id="first-receipt-after-conversion" aria-labelledby="first-receipt-after-conversion-title">
      <h2 id="first-receipt-after-conversion-title">The first new deposit tests the old history</h2>
      <p>Follow the first later payout back through the opening items and any new activity it includes. Confirm that the bank feed matches the intended transfer rather than creating another customer receipt. Then check what remains in clearing. A migration that copied the right opening total can still fail this first ordinary transaction.</p>
      <p>Preserve later refunds and corrections as identifiable events linked to their original payments. The finance team should determine the appropriate accounting treatment and period. Changing an old source amount until the new system agrees would make the earlier close harder to explain. The <Link href="/company/blog/accounting-reconciliation" prefetch={false}>accounting reconciliation article</Link> distinguishes supported corrections from unresolved differences.</p>
      <p>For a Trolleys account, <Link href="/services/reconciliation" prefetch={false}>match the store’s Cybersource references</Link> to merchant activity for the intended MID in Back Office and follow its funding records. Carry those references with the outstanding items through conversion. Your finance team and accounting software provider own the opening balances, posting rules and migration; these payment records support that work without supplying an accounting connector or deciding the journal entries.</p>
      <p>The useful acceptance test is whether another colleague can explain the balance after the next payout, not merely reproduce it on conversion day. When the history survives, an older amount can finally leave the account for a reason everyone can follow.</p>
    </section>
  </BlogArticlePage>;
}
