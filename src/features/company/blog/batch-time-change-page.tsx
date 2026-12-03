import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { batchTimeChangeArticle } from "./batch-time-change-content";

export function BatchTimeChangePage() {
  return <BlogArticlePage article={batchTimeChangeArticle}>
    <p>The warehouse adds an evening dispatch run. More orders can leave today, which sounds like an uncomplicated improvement. But the payment captures now happen later too. Finance notices that part of the expected funding has moved, even though sales and shipments are on schedule.</p>
    <p>A processing clock can sit quietly inside an operating decision. Moving it deserves a conversation between the people releasing orders, maintaining checkout and planning cash. Each may otherwise be working from a different meaning of “today.”</p>

    <section id="which-clock-moves" aria-labelledby="which-clock-moves-title">
      <h2 id="which-clock-moves-title">First identify the clock being changed</h2>
      <p>A store’s capture run, the processor’s batch cutoff, a report’s generation time and the merchant’s payout schedule perform different jobs. Name the proposed change before predicting its benefit. Generating a report earlier cannot make the processor submit transactions earlier. Requesting more frequent payouts cannot make unsettled funds available sooner.</p>
      <p>Cybersource’s reporting documentation recommends allowing time after batching before generating a Payment Batch Detail report. It also explains that a request date and a batch date can differ. Those are instructions for obtaining a useful report, not controls for moving the underlying processing cutoff.</p>
      <p>Changing the actual batch time is a separate provider question. Visa Acceptance’s Cybersource guidance says batching follows the processor’s batch group. Its documented change process depends on the support package and an available processor group. A merchant should confirm eligibility and the supported change with the responsible team, rather than assume a preferred hour can be entered anywhere in Business Center.</p>
      <p>For a Trolleys merchant, begin with the accepted account schedule and <Link href="/company/contact#account-support" prefetch={false}>account support</Link>. Ask which party controls the relevant clock, what can change and when an approved change would take effect. The web team may own the store’s capture trigger while the funding provider owns a different part of the timing.</p>
    </section>

    <section id="the-late-capture" aria-labelledby="the-late-capture-title">
      <h2 id="the-late-capture-title">Follow the capture that crosses the boundary</h2>
      <p>Consider an illustrative account whose confirmed processing cutoff is 9 p.m. in its specified time zone. A capture moved from 8:30 p.m. to 9:30 p.m. crosses that boundary. Under an arrangement that assigns later captures to the next processing day, the same order now belongs to a later group. The customer’s original order time has not changed.</p>
      <p>The effect on the eventual bank credit still needs the funding schedule. Do not turn “next processing day” into a promise of exactly one more calendar day. Payout frequency, bank holidays and the receiving bank remain relevant. Stripe’s documentation provides a useful distinction: the schedule for sending payouts does not control when a pending balance becomes available.</p>
      <p>Use actual captures near the current cutoff to assess the proposed change. How much activity would move? Would a late warehouse run affect a small exception or most of the day’s orders? A change that simplifies operations may be worthwhile even if it moves some expected cash. The amount and the affected commitments should be visible before that tradeoff is accepted.</p>
      <p>Keep the agreed capture policy intact while evaluating it. Capturing before the appropriate fulfillment event merely to meet a preferred funding date can create a different problem. Our <Link href="/company/blog/payment-capture" prefetch={false}>payment capture article</Link> explains how the trigger, order changes and authorization deadline belong together. If a capture response is uncertain, investigate the original operation before another attempt.</p>
    </section>

    <section id="the-transition" aria-labelledby="the-transition-title">
      <h2 id="the-transition-title">Give the first changed period its own explanation</h2>
      <p>Record the old and new timing, the effective date, the time zone and the account involved. Confirm how the provider handles transactions around the change. Do not assume the first affected period will resemble every later period, or that changing the schedule retrospectively moves transactions already assigned to a batch.</p>
      <p>A written hour without its time basis is unfinished. Ask whether the relevant setting follows local clock changes or a fixed offset, and preserve the provider’s answer. The warehouse’s local time, the server’s clock and the account’s reporting time may differ. Converting them for a planning discussion should not erase the original timestamps.</p>
      <p>Have finance follow the boundary transactions into their actual batches after the change. Compare operation references and amounts, then connect the resulting eligible activity with funding records. A smaller first report is not enough to establish lost money. An unexpectedly larger report is not proof of extra sales.</p>
      <p>Preserve the original exports and their filters. For Trolleys merchants, <Link href="/services/reconciliation" prefetch={false}>reconciliation</Link> compares merchant account activity in the Back Office Operations Portal with gateway records in the store’s Cybersource Business Center. Confirming the eventual bank credit remains a separate funding check.</p>
    </section>

    <section id="the-business-result" aria-labelledby="the-business-result-title">
      <h2 id="the-business-result-title">Judge the change by the commitment it helps you meet</h2>
      <p>A proposed timing change should have a business purpose: accommodating a later dispatch run, reducing manual work or aligning an eligible funding period with a known cash need. Compare that purpose with the first affected week, including any supplier payment that depended on the former pattern.</p>
      <p>Use confirmed account terms for the decision. Trolleys’ <Link href="/company/legal/payouts-and-reserves#schedule" prefetch={false}>payout schedule</Link> requires supported and agreed changes; it does not include instant payouts or accelerated settlement. An earlier bank credit on a previous occasion does not establish a new commitment.</p>
      <p>After the first complete cycle, check whether the expected operational benefit appeared and whether the funding explanation holds. The useful outcome is a schedule that the warehouse, web team and finance team can all explain, including what happens to the order that arrives just too late.</p>
    </section>
  </BlogArticlePage>;
}
