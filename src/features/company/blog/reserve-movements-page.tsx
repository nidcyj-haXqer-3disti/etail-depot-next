import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { reserveMovementsArticle } from "./reserve-movements-content";

export function ReserveMovementsPage() {
  return <BlogArticlePage article={reserveMovementsArticle}>
    <p>The reserve balance is $3,000 lower than it was last week. The bookkeeper looks for a $3,000 bank credit. There is none.</p>
    <p>That does not establish that the money is missing. It establishes that the reserve total cannot explain its own reduction. Some funds may have become available for payout, some may have covered an obligation, and a correction may have changed the earlier balance. The actual entries matter more than the difference between two screenshots.</p>
    <p>Until those entries are connected, the business cannot know whether it has more cash to spend, less exposure left to cover or an unresolved accounting question.</p>

    <section id="find-the-other-entry" aria-labelledby="find-the-other-entry-title">
      <h2 id="find-the-other-entry-title">Find the other side of the reduction</h2>
      <p>Ask for the movements between the opening and closing reserve balances, including any new withholding during the same period. Each reduction needs a reason, amount, date and reference. The explanation should say whether funds became available, were applied to an identified obligation or corrected an earlier entry.</p>
      <p>Stripe’s reserve reporting guidance distinguishes the net reserve balance from the transaction adjustments behind it. That is the useful reporting principle: a total describes the position, while the underlying entries explain the change. Use the equivalent records for your own account rather than looking for another provider’s screen labels.</p>
      <p>For a hypothetical example, start with $6,000 in reserve and no new withholding. Suppose $2,000 is released to the available balance and $1,000 is properly applied to an outstanding dispute obligation. The reserve ends at $3,000. Only the $2,000 release has entered the available balance in this example; the whole $3,000 reduction is not an incoming bank payment.</p>
      <p>Even that $2,000 has another journey to complete. A release to available funds, allocation to a payout, initiation of the transfer and receipt by the bank are different events. Square’s US reserve guidance expressly separates release to available balance from transfer under the account’s settings. Your own account schedule and remaining restrictions govern the next steps.</p>
      <p>A scheduled release date is useful for planning. A completed reserve release is stronger evidence about availability. Neither is a bank statement. Follow the eligible amount into the actual payout record, then confirm the credit at the receiving account. The article on <Link href="/company/blog/payment-settlement-and-payouts" prefetch={false}>settlement and payouts</Link> follows those stages.</p>
    </section>

    <section id="a-refund-is-not-spare-cash" aria-labelledby="a-refund-is-not-spare-cash-title">
      <h2 id="a-refund-is-not-spare-cash-title">A refund can release funds without creating spare cash</h2>
      <p>A release associated with a customer refund needs particular care. The word “release” can sound like money returning to the business, even when the funds are being used toward money owed to the customer.</p>
      <p>Stripe explains that a corresponding reserve can be released and used to cover a refunded or disputed transaction. Square describes a reserve release when a relevant refund is initiated, with the amount returning to reserve if the refund cannot be processed. These are documented provider behaviors, not a universal sequence or a promise that every account automatically adjusts reserves in the same way.</p>
      <p>Find the original payment, the amount held against it, the actual refund or dispute operation and the related reserve movement. Confirm the final outcome rather than stopping at the first adjustment. A partial refund also needs its own explanation; do not assume the whole hold was released or calculate a proportional release without support from the applicable record and terms.</p>
      <p>Then check for double counting. If reserved funds have already been applied to an obligation, that credit should be reflected when the remaining amount owed is calculated. Do not subtract the same obligation again merely because it appears in both a dispute report and a reserve report.</p>
      <p>For Trolleys merchants, the <Link href="/company/legal/payouts-and-reserves#recovery" prefetch={false}>recovery terms</Link> require the obligation, calculation and credits already applied to be identifiable. Ask about an unexplained deduction or an amount that appears to have been collected twice through <Link href="/company/contact#account-support" prefetch={false}>account support</Link>. Keep the original records available through the approved channel, without putting full bank or card details in ordinary correspondence.</p>
      <p>When a release enters a Trolleys payout, follow the funding record for the intended MID in Back Office and match the resulting credit at the bank. Update the <Link href="/company/blog/calculate-net-cash-flow" prefetch={false}>cash view</Link> from that confirmed movement, without adding a receipt for each earlier status. Your accountant can determine the entries in the books; a reserve report alone is not a finished accounting treatment.</p>
    </section>

    <section id="finish-the-reserve" aria-labelledby="finish-the-reserve-title">
      <h2 id="finish-the-reserve-title">Removing the reserve leaves a final accounting job</h2>
      <p>A notice that ends new withholding does not, by itself, explain every amount already held. Establish its effective date, which existing balances it covers and what conditions remain on their release. The business may have stopped adding to the reserve while older obligations still need to be resolved.</p>
      <p>Trolleys’ <Link href="/company/legal/payouts-and-reserves#release" prefetch={false}>review and release terms</Link> distinguish remaining reserves, released funds and unresolved adjustments. Closing the service does not erase earlier obligations, and a release estimate remains subject to its applicable conditions. Those terms do not establish one holding period for every merchant.</p>
      <p>Follow the remaining balance until the provider’s records explain it. A zero reserve could result from release, application to valid amounts owed, corrections or a combination. Confirm the treatment before assuming that the entire former balance should appear at the bank.</p>
      <p>The practical finish is a record the next person can understand: what was held, what became available, what was applied elsewhere and what is still awaiting an answer. The bank deposit then has an explanation of its own, rather than being asked to match a number that represented several different events.</p>
    </section>
  </BlogArticlePage>;
}
