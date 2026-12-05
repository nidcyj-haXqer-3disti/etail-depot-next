import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { negativeMerchantBalanceArticle } from "./negative-merchant-balance-content";

export function NegativeMerchantBalancePage() {
  return <BlogArticlePage article={negativeMerchantBalanceArticle}>
    <p>The sale notification arrives. Another follows. The business is taking orders again, yet the payout balance has barely moved. A negative opening balance can explain the difference: incoming funds are first meeting obligations from earlier activity.</p>
    <p>That can be painful after a seasonal peak. The money from the busy period has already funded stock, wages and advertising. Returns arrive in a quieter period, when fewer new sales are available to cover them. The business now needs cash for both yesterday’s promises and today’s orders.</p>

    <section id="earlier-sales" aria-labelledby="earlier-sales-title">
      <h2 id="earlier-sales-title">The return belongs to an earlier sale</h2>
      <p>A refund deducted this week may relate to a payment funded last month. The same is true of some later adjustments and fees. A report limited to this week’s new orders will not explain the entire change in the merchant balance.</p>
      <p>Look at the actual amounts, not only the number of affected orders. A $40 partial refund on a $200 purchase creates a different funding obligation from a full $200 refund. The remaining sale is still part of the customer’s purchase history, even though the refund may reduce a later funding period. The article on <Link href="/company/blog/partial-refunds" prefetch={false}>partial refunds</Link> explains how to keep that customer record intact.</p>
      <p>Fee timing adds another layer. A fee can be incurred during one period and collected during another. An invoice or statement might describe an amount already deducted, or identify a new amount still payable. The collection record must establish which occurred. Counting the statement and its settlement deduction as two charges would invent a second obligation.</p>
      <p>Current profitability does not remove those older obligations. Equally, a negative merchant balance does not prove that the latest orders are unprofitable. The owner needs the history behind the opening position before deciding whether the problem is returns, cost, timing or an error.</p>
    </section>

    <section id="deficit-forward" aria-labelledby="deficit-forward-title">
      <h2 id="deficit-forward-title">Carry the deficit forward once</h2>
      <p>Where the account arrangement permits earlier amounts due to be met from later eligible proceeds, new sales can reduce the deficit before they produce a payable balance. Adyen documents a specific example of this mechanism: a negative payout balance can be transferred into the following settlement batch, with records connecting the two batches. That is evidence of a carryforward, not another refund of the original sale.</p>
      <p>Consider a hypothetical account that opens with a $1,200 deficit. Its next eligible credits total $900 after all deductions included in this example. There are no other movements. The closing deficit is $300, so those credits create no positive balance for payout. A later $500 net eligible credit then clears the remaining $300 and leaves $200.</p>
      <p>The $200 is not a promised bank deposit. Other applicable funding conditions and the payout schedule still matter. The example simply shows why $1,400 of new eligible credits can create only $200 of positive balance when the period starts below zero.</p>
      <p>The original $1,200 must not be subtracted again in every report. Each period starts with the preceding closing position, then records the new movements. Preserve the reference connecting a carried balance to its source so that an old refund does not become an apparent new charge whenever a batch closes.</p>
      <p>This is a merchant account position. It is not automatically a bank overdraft or evidence that customers’ cards are being declined. Keep those separate outcomes separate when explaining the problem inside the business.</p>
    </section>

    <section id="recovery-in-progress" aria-labelledby="recovery-in-progress-title">
      <h2 id="recovery-in-progress-title">Check what is already being recovered</h2>
      <p>Before sending additional funds, establish how the outstanding amount is being collected. Later sales may already be reducing it. A separately authorized bank debit may be pending. Funds may have been applied from a permitted reserve. A transfer in progress is not the same as a completed credit, but ignoring it can lead to unnecessary duplicate funding.</p>
      <p>For Trolleys, an Etail Depot service, the <Link href="/company/legal/payouts-and-reserves#recovery" prefetch={false}>recovery terms</Link> require a traceable basis for amounts due and credit for recoveries already made. A bank debit requires its own valid authorization. A negative balance does not create unlimited collection rights or permission to use another company’s funds.</p>
      <p>Start with the affected MID’s merchant activity and funding records in Back Office. Where a deduction concerns a refund, match its original payment reference to the correct store’s Cybersource records. Bring the opening amount, credits already applied and any pending collection to <Link href="/company/contact#account-support" prefetch={false}>account support</Link> if they do not reconcile. Keep the difference visible until it is corrected or substantiated.</p>
      <p>The business decision comes after that explanation. Forecast the cash needed to fulfill new orders separately from the proceeds expected to clear the old balance. A new campaign may produce more sales while leaving very little new spending money until the deficit is resolved. Knowing that before placing the next stock order is more useful than discovering it in another unexpectedly small payout.</p>
    </section>
  </BlogArticlePage>;
}
