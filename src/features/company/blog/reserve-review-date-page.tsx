import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { reserveReviewDateArticle } from "./reserve-review-date-content";

export function ReserveReviewDatePage() {
  return <BlogArticlePage article={reserveReviewDateArticle}>
    <p>The owner marked Friday on the calendar. That was the date in the reserve email. On Monday, the balance is still restricted and a supplier payment is due.</p>
    <p>The reply from support says the account is being reviewed. It confirms that someone is looking, but it does not tell the owner which cash commitments can now be made.</p>
    <p>Before asking when the money will arrive, return to the original notice. A date to review the account, a condition for releasing funds and an expected bank receipt are different commitments. The next conversation should establish which one has passed and what actually happened.</p>

    <section id="which-date-passed" aria-labelledby="which-date-passed-title">
      <h2 id="which-date-passed-title">First establish which date passed</h2>
      <p>Read the words around the date, including any later amendment. Does it describe a scheduled review, an estimated holding period, a conditional release or a confirmed payout? Keep the relevant account reference and notice version with the question. A remembered date from a phone call is harder to resolve than the provision everyone can read.</p>
      <p>Stripe’s reserve FAQ describes a credit review before an expected reserve expiry, with possible removal, reduction or increase. That is a specific provider’s arrangement, but it illustrates why reaching a review point does not predetermine the result. The actual notice and accepted account terms govern the merchant’s position.</p>
      <p>This distinction does not make a missed commitment unimportant. If a stated review has not happened, ask whether it is complete, pending or waiting for information, and who is responsible for the next step. If a promised update has not arrived, identify that update directly. Do not let a generic response replace the particular question that remains unanswered.</p>
      <p>If funds have already been released under the account process, the investigation changes. Ask which payout includes them and follow its reference and status. Continuing to request a reserve review will not locate a transfer that is already at the bank stage. Conversely, no bank trace can establish the outcome of a reserve decision that has not been made.</p>
    </section>

    <section id="decision-not-reassurance" aria-labelledby="decision-not-reassurance-title">
      <h2 id="decision-not-reassurance-title">Ask for a decision the business can use</h2>
      <p>The useful answer identifies the responsible decision maker, the current conditions and what remains unresolved. A statement that the account is healthy or that the team is working on it may be reassuring. It is not an instruction finance can apply to a restricted balance.</p>
      <p>If the reserve continues, ask for the applicable reason where it can be disclosed and the conditions being assessed. If the amount or method changes, obtain the updated notice and effective date. Establish how the change treats both future withholding and the existing balance. A lower percentage on tomorrow’s sales does not necessarily release money already held.</p>
      <p>An increase deserves the same precision. Keep the earlier notice and the new one together. Identify what changed in the calculation, the activity it applies to and the explanation supplied. A large number on a balance screen does not reveal whether it reflects a changed reserve rate, new sales, a separate adjustment or a different reporting period.</p>
      <p>Document the relevant business changes accurately. Longer delivery, a new product, a concentrated sales period or unresolved refunds can describe different situations. If the provider’s assessment relies on an outdated fact, correct that fact with the current supporting record. Do not claim that improving one measure requires a particular reserve result.</p>
      <p>Trolleys’ <Link href="/company/legal/payouts-and-reserves#reserves" prefetch={false}>reserve terms</Link> require changes to be recorded and explained where permitted. They identify review arrangements and release conditions as information that belongs in the notice. The funding provider and reserve holder act within their assigned authority; a support colleague should not be assumed to have power to release funds merely because they can see the account.</p>
      <p>Where further information is requested, answer the actual question through the designated secure channel. Keep the request, the responsible colleague and the supporting period together. Our article on <Link href="/company/blog/respond-merchant-underwriting-questions" prefetch={false}>responding to merchant review questions</Link> explains why sending files and resolving the underlying question are separate events.</p>
    </section>

    <section id="finance-needs-current-terms" aria-labelledby="finance-needs-current-terms-title">
      <h2 id="finance-needs-current-terms-title">Give finance the current position</h2>
      <p>The bookkeeper needs a dated record that distinguishes the balance held, any amount confirmed for release, amounts applied to identified obligations and questions still open. Those categories should come from the actual account records. Do not turn an unexplained decrease into income received or treat a reserve change as another customer sale.</p>
      <p>Carry the decision into the cash forecast only to the extent it supports. A scheduled review can be tracked as an event without becoming a guaranteed cash receipt. A confirmed release follows the applicable payout process. Keep the supplier’s payment date separate so an unresolved reserve does not disappear inside an optimistic forecast.</p>
      <p>If the promised response or applicable review date passes again, use the account’s stated escalation or complaint route and retain the prior correspondence. Identify the unresolved commitment and the business consequence. There is no universal reserve review deadline or appeal process that can be borrowed from another provider’s website.</p>
      <p>For Trolleys merchants, the <Link href="/company/legal/payouts-and-reserves#release" prefetch={false}>release terms</Link> call for review against remaining exposure and applicable requirements, with an updated reason and notice where an extension requires them. Bring an unexplained difference to the contact identified for the account. Relevant information can support review; it does not guarantee a release date.</p>
      <p>Keep the resulting decision with the <Link href="/company/blog/retain-merchant-approval-records" prefetch={false}>account’s approval and amendment records</Link>. The next colleague should be able to tell which conditions apply without reconstructing the story from reminders.</p>
      <p>Friday’s calendar entry was a reason to ask. The finished task is an answer the merchant can act on, including a clear statement of what is still undecided.</p>
    </section>
  </BlogArticlePage>;
}
