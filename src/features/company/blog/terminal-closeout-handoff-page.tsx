import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { terminalCloseoutHandoffArticle } from "./terminal-closeout-handoff-content";

export function TerminalCloseoutHandoffPage() {
  return <BlogArticlePage article={terminalCloseoutHandoffArticle}>
    <p>The closing manager says the terminal was closed. The next morning, finance cannot find the expected payment activity. Both people may be accurately describing the screen they saw.</p>
    <p>The missing piece is the handoff between them. Closing the shop, finishing a point of sale session, requesting batch settlement and receiving a processing result are not interchangeable events. A useful closing record says which event happened and what remains to be checked.</p>

    <section id="what-did-close" aria-labelledby="what-did-close-title">
      <h2 id="what-did-close-title">What, exactly, did the closing shift finish?</h2>
      <p>Begin with the actual terminal product, store and processing account. Establish what its closeout result means under that connection. A shift report may describe staff activity. A settlement report describes a particular group of payment operations. Neither should silently stand in for the other.</p>
      <p>Poynt provides a useful example of why the contents matter. Its settlement guidance distinguishes transactions in the open batch from pending tips and authorization only transactions. Items left in those pending groups are excluded from the submitted batch. A successful closeout can therefore coexist with unfinished payments.</p>
      <p>Preserve the batch reference, transaction count, relevant totals, time zone and reported outcome. Record excluded or unresolved items separately. This gives the next person something more useful than a photograph of a confirmation message with no account or period attached.</p>
      <p>Then identify the next available evidence. Did the device only request submission, or does its documented result confirm the processor accepted the batch? If the meaning is unclear, ask the provider to trace that original batch. A printed total alone does not answer whether all its instructions reached the next stage.</p>
      <p>Cybersource’s Payment Batch Detail report, for example, describes sales and refunds submitted to the processor and includes batch and request references. Its capture guidance separately calls for reconciliation against processor reports. Those are useful records of the processing handoff, not substitutes for the eventual bank credit.</p>
      <p>For the broader comparison, our <Link href="/company/blog/how-batch-payment-processing-works" prefetch={false}>batch records article</Link> follows individual operations across reporting periods. Here, the operating question is simpler: can tomorrow’s team establish what tonight’s team actually completed?</p>
    </section>

    <section id="automatic-needs-an-owner" aria-labelledby="automatic-needs-an-owner-title">
      <h2 id="automatic-needs-an-owner-title">Automatic settlement still needs an owner</h2>
      <p>An automatic schedule removes a routine button press. It does not remove the need to recognize a missing result. Assign someone to compare the expected run with the actual history at a sensible point under the provider’s reporting arrangements.</p>
      <p>If the usual result is absent, check the effective configuration for the correct store and account. Confirm whether automatic settlement is enabled, which time zone governs it and whether someone already performed a supported manual close. Review recent authorized setting changes without assuming that the last person who touched the terminal caused the problem.</p>
      <p>The interaction can be product specific. Poynt’s reseller guidance says a manual settlement before the scheduled automatic time prevents that automatic settlement from running again. That documented behavior is a reason to inspect the history before diagnosing a failure, not a rule for every terminal.</p>
      <p>The person who can change the schedule also varies. Fiserv’s merchant support guidance directs its merchants to support for automatic batch settings. Ask the actual provider who owns the relevant configuration. Do not borrow menu instructions from a similar looking device or treat a local display setting as the processing account’s schedule.</p>
      <p>When a connection interruption leaves the outcome unknown, retain the original batch and transaction references. Cybersource’s timeout guidance explains why an unknown outcome cannot safely be treated as a failed payment. Follow the applicable provider’s recovery process before submitting anything again. One assigned owner should coordinate any manual action with automation that might resume.</p>
      <p>After a correction, observe the next expected result and reconcile any earlier exceptions. A saved setting establishes the intended configuration; the processing history establishes whether the operating handoff now works.</p>
    </section>

    <section id="empty-or-unfinished" aria-labelledby="empty-or-unfinished-title">
      <h2 id="empty-or-unfinished-title">An empty batch and a missing sale are different findings</h2>
      <p>A zero amount deserves a definition. If a report nets $40 of sales against $40 of refunds, its zero total describes offsetting activity. It does not describe an empty period. Inspect the counts and individual records before deciding that there was nothing to process.</p>
      <p>If there truly were no eligible transactions in the correct account and period, that batch alone gives no reason to expect a sales deposit. The useful check is whether the absence fits the business activity. A closed location may have no card sales. A busy location with approved purchases still needs an explanation of where those purchases went.</p>
      <p>They may belong to another period, remain authorized without capture or sit in a documented pending group. Check the original records rather than changing totals until the reports agree. A missing sale remains an exception even when the batch that was actually submitted completed successfully.</p>
      <p>For Trolleys merchants, confirm the approved connection with the implementation team before applying any terminal product’s guidance. The named terminal examples describe those products. Current Trolleys <Link href="/services/reconciliation" prefetch={false}>reconciliation guidance</Link> compares the appropriate merchant account and gateway records; available reports depend on the account.</p>
      <p>Once those records establish the activity, follow the separate <Link href="/services/payouts" prefetch={false}>payout record</Link> under the accepted schedule. The closing manager does not have to prove tomorrow’s bank deposit. They do need to leave finance a traceable result, an honest list of unfinished payments and someone responsible for resolving them.</p>
    </section>
  </BlogArticlePage>;
}
