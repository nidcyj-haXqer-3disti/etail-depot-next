import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { holidayFundingWeekArticle } from "./holiday-funding-week-content";

export function HolidayFundingWeekPage() {
  return <BlogArticlePage article={holidayFundingWeekArticle}>
    <p>The promotion runs through a long weekend. Orders keep arriving, the warehouse keeps working and the owner expects the extra sales to fund the next inventory delivery. The supplier’s payment deadline, however, falls before the deposit the owner has in mind.</p>
    <p>A holiday can expose a cash assumption that stayed hidden during ordinary weeks. The business has treated a familiar pattern as a fixed promise: Friday sales arrive together, Monday restores the normal schedule, and the incoming money will be usable before the next outgoing payment.</p>
    <p>Planning the week means testing those assumptions against the account’s actual funding arrangement. A calendar reminder alone cannot establish which funds will be ready.</p>

    <section id="which-calendar" aria-labelledby="which-calendar-title">
      <h2 id="which-calendar-title">Use the calendar for the transfer that will actually happen</h2>
      <p>Start with the holiday notice from the funding provider and the transfer method used for your merchant payout. In the United States, the Federal Reserve publishes a specific FedACH holiday processing schedule. Its processing end and resume times are network information. They are not a merchant’s payout cutoff or a promise that funds appear in the bank when processing resumes.</p>
      <p>A store can accept a card payment while a later bank transfer follows a different calendar. Even the receiving bank being open does not establish that a particular transfer will settle or post that day. Ask which event the quoted date describes: funds becoming eligible, the payout being initiated or the bank making the credit available.</p>
      <p>For Trolleys merchants, the accepted <Link href="/company/legal/payouts-and-reserves#calculation" prefetch={false}>US funding terms</Link> define business days as Monday through Friday excluding US banking holidays. Transactions after the recorded cutoff enter the next processing day. Apply the cutoff and time zone for the account, then use its funding schedule; do not borrow another merchant’s deposit pattern.</p>
      <p>Keep the expected date qualified when another stage remains unconfirmed. “The provider expects to initiate this payout on Tuesday” is more useful than “the money is here Tuesday” if nobody has established bank receipt. That precision helps the person deciding whether to release a supplier payment.</p>
    </section>

    <section id="friday-is-not-a-payout" aria-labelledby="friday-is-not-a-payout-title">
      <h2 id="friday-is-not-a-payout-title">Friday is a sales date, not a deposit reference</h2>
      <p>Friday’s orders need not all reach the same processing boundary. Some may be captured before the cutoff and others afterward. Some may remain authorized while goods await dispatch. A checkout sales total groups customer purchases; the funding record groups the activity eligible under the provider’s arrangement.</p>
      <p>The payout model also matters. Adyen documents that its Pass through model can distribute one sales day across several payout batches as funds arrive from schemes or payment methods. Its Sales day model groups activity differently. These are examples of different provider arrangements, not options assumed to exist on a Trolleys account.</p>
      <p>Adyen also explains that a holiday can affect more than the day a payout is sent. Under its Pass through model, a holiday between capture and payout can affect the settlement timeline. That is a reason to read the relevant model’s notice rather than add one day to every expected deposit by habit.</p>
      <p>Suppose a merchant expects $12,000 from a Friday cohort and sees a $7,000 deposit after the weekend. These are illustrative amounts. The remaining $5,000 is not automatically missing, withheld or lost. First determine whether the deposit actually contains that cohort, which transactions remain for another payout and which adjustments explain the net amount. The same $7,000 could include older activity.</p>
    </section>

    <section id="plan-the-gap" aria-labelledby="plan-the-gap-title">
      <h2 id="plan-the-gap-title">Find the commitment that falls before the money</h2>
      <p>Set the expected receipts beside the obligations falling around the holiday. Use the cash already available at the bank, the payouts expected under confirmed terms and the payments the business has committed to make. Keep those categories separate so an expected receipt does not quietly become spending money.</p>
      <p>If a supplier needs payment before the expected funding arrives, address that particular gap. The merchant might phase an inventory purchase, agree a different payment date or use an already available source of cash. Moving the supplier’s date in a forecast does not obtain the supplier’s agreement. The useful decision happens before the deadline.</p>
      <p>Consider the outgoing payment’s preparation deadline too. A supplier due date does not tell your bank when its instruction must be accepted, and a payroll provider can have its own submission requirements. Confirm those dates with the actual service. The incoming merchant payout and the outgoing obligation may use different processing arrangements.</p>
      <p>Test a delayed receipt separately from the expected case. If the expected payout slips, which commitment becomes difficult first? A weekly total can conceal a shortage on a specific morning. Our <Link href="/company/blog/forecast-accounts-payable" prefetch={false}>supplier payment forecast article</Link> explains why amounts and payment dates must remain connected.</p>
      <p>For a Trolleys account, changing payout frequency does not accelerate unsettled funds. The published schedule does not include instant payouts or accelerated settlement. Build the holiday plan around the supported arrangement instead of assuming an emergency timing feature will be available.</p>
    </section>

    <section id="after-the-holiday" aria-labelledby="after-the-holiday-title">
      <h2 id="after-the-holiday-title">Explain what arrived and keep the remainder visible</h2>
      <p>When credits appear, match each amount and reference with the corresponding payout. Then follow its included transactions and adjustments. Trolleys’ <Link href="/services/payouts" prefetch={false}>payout guidance</Link> connects those records with the bank deposit. A familiar day of the week is a useful expectation, but it is not a reliable match between records.</p>
      <p>A holiday should explain a documented timing difference, not become a reason to ignore every exception. If a payout is overdue under the account’s confirmed expectations, find its current status. A scheduled transfer, a paused release and a sent transfer awaiting bank investigation need different follow up.</p>
      <p>Keep any unresolved amount, original reference and next owner visible after normal operations resume. The holiday week is understood when the deposits and remaining exceptions are explained, and the next purchase decision uses cash the business can actually rely on.</p>
    </section>
  </BlogArticlePage>;
}
