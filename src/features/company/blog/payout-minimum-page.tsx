import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { payoutMinimumArticle } from "./payout-minimum-content";

export function PayoutMinimumPage() {
  return <BlogArticlePage article={payoutMinimumArticle}>
    <p>The store has gone quiet, but a small positive balance remains in the payment account. The usual payout date passes. Nothing arrives at the bank, and the owner wonders whether the account has been placed on hold.</p>
    <p>The amount may be small enough to ignore for a busy week. It is still part of the business’s money record. Leaving it unexplained becomes more awkward when the store closes, a provider is replaced or someone else takes over the books.</p>
    <p>The next step depends on what stopped the payout. A minimum transfer amount is one possibility. It is not a diagnosis that can be made from a positive total alone.</p>

    <section id="which-balance" aria-labelledby="which-balance-title">
      <h2 id="which-balance-title">Positive does not tell you which balance is available</h2>
      <p>Check the balance’s definition, account and currency. A sales total, pending payment balance, reserve and amount available for payout describe different positions. The money shown may not yet have reached the stage that a payout threshold applies to.</p>
      <p>Then look for an actual payout record. If a transfer was created and sent, its reference and bank outcome need investigation. If no transfer was initiated, searching the bank for it cannot establish why the provider kept the balance. Our <Link href="/company/blog/payment-settlement-and-payouts" prefetch={false}>settlement and payouts article</Link> separates those stages.</p>
      <p>Stripe documents minimum payout amounts that vary by the relevant country and currency arrangement. A balance below the applicable minimum stays in the Stripe account until it increases enough. Its separate multicurrency settlement arrangements can have different thresholds. Those are examples of provider rules, not a minimum that should be assumed for a Trolleys account.</p>
      <p>Ask which rule applies to the actual amount waiting. A dollar figure copied from another country’s help page can send the investigation in the wrong direction. So can comparing a threshold with gross sales when only part of those sales has become available.</p>
    </section>

    <section id="different-minimums" aria-labelledby="different-minimums-title">
      <h2 id="different-minimums-title">Two minimums can mean different things</h2>
      <p>A minimum payout amount is the smallest transfer the applicable arrangement supports. A retained minimum balance is an amount kept behind when an automatic payout is calculated. One concerns the transfer; the other concerns what remains in the payment account.</p>
      <p>Stripe offers a documented minimum balance setting that retains funds for potential refunds, disputes and fees. Automatic payouts send the amount above that setting. That is a separate product feature from its smallest permitted payout. The same word in two places does not make them the same condition.</p>
      <p>A reserve adds another distinction. Its holder, calculation, purpose and release conditions belong in the applicable notice. It should not be explained away as an ordinary transfer minimum. A verification restriction or unpaid account obligation also needs its own explanation. Increasing sales does not necessarily resolve any of those conditions.</p>
      <p>Changing the payout cadence is not a general solution either. A more frequent schedule does not make pending funds available sooner. It also does not remove a threshold or authorize the release of funds held under another condition. Read the reason before changing a setting.</p>
      <p>For a Trolleys merchant, select the affected MID in Back Office and check its funding activity against the accepted <Link href="/company/legal/payouts-and-reserves#funding-record" prefetch={false}>account funding terms</Link>. If no transfer explains the balance, ask <Link href="/company/contact#account-support" prefetch={false}>account support</Link> which condition applies to that amount. This inquiry should identify the account and balance being questioned, without assuming it has another provider’s minimum balance setting.</p>
    </section>

    <section id="the-last-payout" aria-labelledby="the-last-payout-title">
      <h2 id="the-last-payout-title">Finish the small balance before forgetting the account</h2>
      <p>If ordinary new business will increase the eligible balance, record that expectation and check the next payout. If the store has stopped trading, explain that no further receipts are expected and ask for the supported final payout process. Do not create a payment without a genuine transaction merely to make a number cross a threshold.</p>
      <p>Preserve the statement and any explanation of what remains. Separate money available but not transferred from reserves, disputed adjustments and amounts still pending. A positive balance in one category should not be used to cancel an unexplained amount in another.</p>
      <p>Trolleys’ <Link href="/company/legal/payouts-and-reserves#release" prefetch={false}>closure terms</Link> require final accounting to distinguish released funds, remaining reserves and unresolved adjustments. They do not promise that every remaining amount becomes immediately payable when new sales stop. The article on <Link href="/company/blog/reserve-balance-reduction-payout-records" prefetch={false}>reserve reductions</Link> explains why a lower held balance also needs a matching destination.</p>
      <p>Keep the receiving account and contact arrangements suitable for the agreed remaining work. Confirm the final transfer and reconcile it when it arrives. The small balance is finished when the records explain its treatment, not when its owner stops opening the dashboard.</p>
    </section>
  </BlogArticlePage>;
}
