import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { reportingDayArticle } from "./reporting-day-content";

export function ReportingDayPage() {
  return <BlogArticlePage article={reportingDayArticle}>
    <p>The shop stays open until 1 a.m. for an event. Its manager treats the whole evening as one trading day. Finance downloads a report ending at midnight and finds less activity. The event happened on the last night of the month, so the disagreement now affects two monthly reports as well.</p>
    <p>Nothing in that comparison yet establishes a missing payment. The manager and finance may have chosen different groups of records and given both groups the same name.</p>
    <p>A useful reporting day lets the business judge the event while preserving the dates needed to explain each payment. That requires more than agreeing what to call the evening.</p>

    <section id="one-evening-two-periods" aria-labelledby="one-evening-two-periods-title">
      <h2 id="one-evening-two-periods-title">One evening can belong to two reporting periods</h2>
      <p>Suppose a hypothetical late event has $1,200 in captured payments before local midnight and $300 afterward. An event report can show $1,500 for the evening. A report grouped by local calendar date places $1,200 on the earlier date and $300 on the next, assuming those are the only included payments.</p>
      <p>If midnight also starts a new month, adding the event total to the earlier calendar month would pull in activity from the next one. Keep an event or shift label alongside the original dates so staff can explain both views. A management grouping does not determine revenue recognition or authorize changing an accounting period. The person responsible for the books must apply the appropriate accounting basis.</p>
      <p>Provider batches add a separate boundary. Cybersource documents that a logical business day can span two batches and that a request date can differ from its batch date. Its Payment Batch Detail report selects activity using batch dates and times. The store closing at 1 a.m. does not make the provider’s processing day close then too.</p>
      <p>Name the question before joining the records. An event review might follow captures associated with that evening’s orders. A processing review follows the relevant operations and batches. A bank review follows deposits. The <Link href="/company/blog/transaction-details-reports" prefetch={false}>transaction report article</Link> explains why choosing the date field is as important as choosing the date range.</p>
    </section>

    <section id="translate-the-clock" aria-labelledby="translate-the-clock-title">
      <h2 id="translate-the-clock-title">Translate the clock without changing the event</h2>
      <p>Two timestamps can identify the same instant while showing different dates. Consider a payment recorded at 00:30 UTC on the first day of a month. If the relevant local offset at that instant is four hours behind UTC, it is 8:30 p.m. on the last day of the preceding month locally.</p>
      <p>That example has one payment, not a late copy of it. Preserve the original timestamp, its stated time basis and the operation reference. Add the converted value for the comparison instead of replacing the source value. Confirm the applicable location and offset for that event; a staff member’s laptop time is not evidence of the report’s time zone.</p>
      <p>Changing the display alone may leave the selection untouched. Stripe’s report API, for example, states that the output time zone affects the timestamps shown but does not change the report’s start and end interval parameters. A row excluded by the original interval does not reappear merely because the remaining rows now show local time.</p>
      <p>Compare the start and end instants as well as the visible dates. When adjacent exports use different time bases, their edges can overlap or leave a gap. Look at the actual records around those edges before concluding that a payment disappeared. Keep the conversion explanation with the working comparison so the next colleague can reproduce it.</p>
    </section>

    <section id="clock-change-day" aria-labelledby="clock-change-day-title">
      <h2 id="clock-change-day-title">A clock change can repeat an hour</h2>
      <p>Where the United States daylight saving rules apply, NIST explains that the spring change moves the local clock from 2 a.m. to 3 a.m., while the autumn change moves it from 2 a.m. back to 1 a.m. Some US locations do not observe those changes.</p>
      <p>A local calendar day containing one of these changes can have 23 or 25 elapsed hours. Two different payments may both show 1:30 a.m. during the repeated hour, with different UTC instants and offsets. A shared local clock reading is not evidence that one payment is a duplicate.</p>
      <p>Use the time zone rules for each event rather than subtracting the same number of hours throughout a period that crosses a clock change. Keep the offset or original UTC value where available. If a file contains only an ambiguous local time, retain the account and operation references and seek clarification instead of inventing which occurrence it means.</p>
      <p>The commercial comparison also needs that context. A store open through a repeated hour had a different amount of elapsed trading time from an ordinary night. A higher total does not, on its own, prove stronger demand. Preserve the actual trading hours and record count when judging the event, while leaving the underlying payment events intact.</p>
    </section>

    <section id="check-both-ends" aria-labelledby="check-both-ends-title">
      <h2 id="check-both-ends-title">Check both ends of the period</h2>
      <p>An End date control can mean something different from an ending timestamp. One report may include the selected final calendar date; another interval may stop before the instant supplied as its end. Stripe’s report API explicitly describes its ending timestamp as exclusive. That is a documented rule for that interface, not a rule to assume for every dashboard.</p>
      <p>For a period that includes its start and excludes the next period’s start, a payment exactly at the shared boundary belongs to the second period. If a report instead includes its ending instant, the same boundary may also appear in the preceding export. Confirm the documented treatment and examine boundary records so combining adjacent files does not count a payment twice or omit it.</p>
      <p>At month end, verify that the calendar month interval includes the intended final day and stops at the correct boundary with the next month. Keep any continuation of the trading event after midnight identifiable in the separate event view. Do not repair a short export by moving payment dates. Preserve the source reports behind both comparisons.</p>
      <p>For a Trolleys merchant, select the intended MID in Back Office and use the corresponding store’s Cybersource report. <Link href="/services/reconciliation" prefetch={false}>Compare payment references</Link> across the same currency and activity period, including the records on either side of midnight. Available fields depend on the account configuration. If a boundary remains unclear, keep both exports and their filters for account support to investigate.</p>
      <p>The account’s <Link href="/company/legal/payouts-and-reserves#calculation" prefetch={false}>funding cutoff</Link> still applies independently. A clearer daily comparison does not move a transaction into another batch, accelerate funding or prove bank receipt. It gives the team a defensible answer to the original question: which payments belong in this comparison, and where are the others?</p>
    </section>
  </BlogArticlePage>;
}
