import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { disputeSubmissionFailureArticle } from "./dispute-submission-failure-content";

export function DisputeSubmissionFailurePage() {
  return <BlogArticlePage article={disputeSubmissionFailureArticle}>
    <p>The delivery record is ready. So are the customer’s messages and the explanation linking them to the disputed order. Then the attachment fails to upload.</p>
    <p>Someone emails support, marks the task as sent and turns to the next order. The case may still be waiting for a formal response.</p>
    <p>This is an operational gap that good evidence alone cannot close. Your team needs to establish what reached the provider, what still needs doing and how much time remains.</p>

    <section id="find-the-unfinished-step" aria-labelledby="find-the-unfinished-step-title">
      <h2 id="find-the-unfinished-step-title">Find the step that did not finish</h2>
      <p>Start by opening the correct case through the account’s normal route. For a Trolleys merchant, select the intended MID in the Back Office Operations Portal and follow that case’s notice. Read its current status and available actions. A document visible in a draft is different from a completed response; a completed response is different from a decision. Do not repeat a final action merely because the previous screen disappeared.</p>
      <p>Record the error before changing the file. Did the portal reject a format, report a size limit or prevent submission for another reason? Was one attachment rejected while others remained saved? Those differences determine whether you need to repair a file, finish the response or ask the provider to establish its state.</p>
      <p>Follow the limits shown for the actual case. Stripe, for example, documents an evidence limit that can include both text and uploaded documents in the compiled response. A single attachment being small enough does not establish that the whole response fits. That example does not set a limit for a Trolleys account or another provider.</p>
      <p>Keep the original and create a readable submission copy. Remove repeated pages or irrelevant material before shrinking every word into something nobody can read. Open the converted file and check that dates, headings and the part answering the complaint survived. If a required record will not fit the permitted format, ask how it can be provided.</p>
      <p>Do not put customer records on a public file-sharing page to get around a portal error. Use the approved channel and relevant information. Adyen’s published requirements, for instance, reject certain sensitive and unrelated documents. A bigger packet is not necessarily an acceptable packet.</p>
    </section>

    <section id="ask-a-question-that-can-be-answered" aria-labelledby="ask-a-question-that-can-be-answered-title">
      <h2 id="ask-a-question-that-can-be-answered-title">Make the support question specific</h2>
      <p>“The upload does not work” leaves support searching for the same facts you already have. Identify the merchant account, case reference, deadline and current status. Describe the attempted action, the time it occurred and the exact error. Say whether any files appear saved and what you have already tried. Share screenshots through the requested channel, without passwords or full card details.</p>
      <p>Ask what remains necessary to complete the response. If another approved submission route exists for this case, obtain its instructions and confirmation of what it accepts. An ordinary support email should not be treated as evidence submitted to the dispute process unless the responsible provider confirms that role.</p>
      <p>Keep a person responsible while the question is open. A support ticket number records a request for assistance; it does not establish an extension. Cybersource’s reporting definitions distinguish the response date from the case reference because the item must reach the chargeback processor in time for the next stage.</p>
      <p>For a Trolleys merchant, bring the case and the failed step to <Link href="/company/contact#account-support" prefetch={false}>account support</Link>. Trolleys, an Etail Depot service, helps merchants follow the <Link href="/services/disputes" prefetch={false}>response and account process</Link>. Do not assume support can reopen a closed response or guarantee extra time.</p>
    </section>

    <section id="when-the-record-arrives-later" aria-labelledby="when-the-record-arrives-later-title">
      <h2 id="when-the-record-arrives-later-title">When the missing record arrives later</h2>
      <p>A warehouse colleague finds the signed delivery record after the response has been sent. Keep it with the original date and record when your team obtained it. Do not silently replace the retained submission copy with a more complete version and lose the history of what was actually sent.</p>
      <p>Check whether the current stage permits anything further. Shopify Payments, for example, prevents further edits after early final submission. A future deadline on the calendar does not necessarily mean a submitted response remains editable. Provider and case instructions matter more than the assumption that there must be another upload button.</p>
      <p>If the provider asks for additional information, read the request against the earlier response. Is it asking for a clearer copy, an explanation of an amount or a response at another stage? Identify the requested item, deadline and submission route. Answer that gap rather than resending a larger version of the same folder. A familiar case number does not make a new action request redundant.</p>
      <p>When no additional evidence can be accepted, retain the record and the provider’s answer. Use the experience to change when that document is collected for future cases. Finding it sooner is useful; rewriting the history of the closed submission is not.</p>
    </section>

    <p>The job is finished for now when the required response has been confirmed and the next action has an owner. Having the right files was only part of it.</p>
  </BlogArticlePage>;
}
