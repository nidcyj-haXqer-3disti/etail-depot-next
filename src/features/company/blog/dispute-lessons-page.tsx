import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { disputeLessonsArticle } from "./dispute-lessons-content";

export function DisputeLessonsPage() {
  return <BlogArticlePage article={disputeLessonsArticle}>
    <p>The merchant won the chargeback. The customer had received the order, and the delivery record established it. At the next meeting, someone offers the case as proof that the business handled everything correctly.</p>
    <p>But the parcel arrived after the date support promised. Two messages went unanswered. The customer disputed the payment before anyone explained the delay.</p>
    <p>The response protected the payment. The customer experience still needs work. A win and a useful lesson can belong to the same case.</p>

    <section id="separate-the-findings" aria-labelledby="separate-the-findings-title">
      <h2 id="separate-the-findings-title">A result is not a score for every part of the sale</h2>
      <p>Review what the customer claimed, what happened to the order and what the business actually submitted. These are related records, but they answer different questions. The decision concerns the dispute under its applicable process. It does not grade every interaction with the customer or explain every weakness in the response.</p>
      <p>A lost case deserves the same care. The business may have accepted a valid complaint, missed the response deadline or submitted evidence that did not establish its position. Those situations call for different changes. Stripe’s analytics, for example, describes Lost as including challenged disputes upheld for the cardholder and cases not challenged within the response window. Read the actual history before calling every loss an evidence problem.</p>
      <p>Open the submitted packet, not the improved folder assembled afterward. Was the right payment identified? Did the documents address the claim? Were they readable and sent through the required route in time? If a good record existed but never reached the response, the defect is in the handoff. If the underlying service was incomplete, a clearer cover letter would not have completed it.</p>
      <p>Where the issuer provides an explanation, retain it. Where none is available, distinguish an observed gap from a theory about why the case was lost. “The response omitted the delivery date” is a finding you can verify. “That omission caused the decision” may remain unknown. This distinction makes the review more useful and less likely to become a search for someone to blame.</p>
    </section>

    <section id="count-the-work" aria-labelledby="count-the-work-title">
      <h2 id="count-the-work-title">Find the work the case created</h2>
      <p>A ten-day response process does not necessarily represent ten days of staff effort. It may contain an hour of useful work and nine days waiting for someone to find a file. Record the important handoffs well enough to tell the difference.</p>
      <p>For a small review, choose a defined group of completed cases and follow the work from notice to closure. Note time spent finding records, deciding the response, preparing and checking it, submitting it and matching the eventual adjustment. Separately identify time waiting for access, an approval or a colleague’s answer. Missing time records should remain unknown rather than being reconstructed with false precision.</p>
      <p>Consider a hypothetical case that took 20 minutes to locate the order, 45 minutes to obtain a warehouse record and 25 minutes to prepare and check the response. That is 90 minutes of recorded work. If it also waited three days for an authorized submitter, reducing drafting time alone leaves the largest calendar delay untouched.</p>
      <p>Repeated work matters too. If finance asks for the same receipt that support already collected, establish whether the record was inaccessible, unrecognizable or never handed over. The fix might be a common case reference and a confirmed recipient, not another reminder email. Our article on <Link href="/company/blog/chargeback-notice-staff-leave" prefetch={false}>dispute ownership during staff absence</Link> explains why a named backup also needs access and authority.</p>
      <p>Keep staff effort separate from fees and disputed money. The <Link href="/company/blog/compare-payment-dispute-fees" prefetch={false}>cost of responding</Link> includes more than the initial charge. A smaller case with a valid customer complaint may warrant acceptance; a larger one with sound records may justify a response. A time target should help the team make that decision, not pressure it to omit relevant facts or challenge every claim.</p>
    </section>

    <section id="change-the-next-sale" aria-labelledby="change-the-next-sale-title">
      <h2 id="change-the-next-sale-title">Make one change you can later recognize</h2>
      <p>Choose an observed problem and give its correction an owner. “Improve evidence” is too vague if the repeated failure is a warehouse photo without an order reference. “Improve service” is too vague if customers receive a refund promise that no one is assigned to fulfill. Specify the event, record or handoff that should work differently.</p>
      <p>Visa’s prevention guidance emphasizes clear policies, recognizable merchant names and updates when delivery is delayed. Those are ordinary customer-facing improvements. They do not require waiting for another case to be decided. The lesson from the delivered parcel may be to send a timely delay notice and answer the customer, even though the merchant recovered the money.</p>
      <p>Record when the change took effect and which orders it applies to. Then look for the expected difference: fewer unanswered contacts about those orders, fewer missing records or less waiting for approval. Allow enough time for later complaints and disputes to appear. Our <Link href="/company/blog/average-chargeback-rate" prefetch={false}>chargeback rate article</Link> explains why recent sales and older disputed orders cannot simply be treated as the same group.</p>
      <p>Use outcomes with their definitions. A win rate limited to challenged cases says nothing about disputes the business accepted, and recent unresolved cases can distort a comparison. Stripe documents both limitations in its submission reporting. Keep case counts, response decisions and pending outcomes visible rather than improving the percentage by quietly excluding inconvenient work.</p>
      <p>Trolleys powered by Etail Depot helps merchants <Link href="/services/disputes" prefetch={false}>follow the case and its account outcome</Link>. Your team can turn that record into a better operation by bringing recurring account questions to support and fixing the customer or fulfillment problems it can substantiate. The next review should be able to name what changed, not merely announce another win rate.</p>
    </section>
  </BlogArticlePage>;
}
