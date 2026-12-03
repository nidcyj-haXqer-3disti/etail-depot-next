import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { installationCaptureArticle } from "./installation-capture-content";

export function InstallationCapturePage() {
  return <BlogArticlePage article={installationCaptureArticle}>
    <p>“You pay after installation” is a useful promise. It tells a customer buying equipment and a service that the charge follows a result, not just a booking.</p>
    <p>It is also more specific than a payment setting. The installer must know what counts as finished, the office must receive that information and the payment arrangement must still work when the job reaches that point.</p>
    <p>A checkout configured to authorize today and capture later does not, on its own, settle any of those questions.</p>

    <section id="check-the-promise-first" aria-labelledby="check-the-promise-first-title">
      <h2 id="check-the-promise-first-title">Agree the billing model before advertising it</h2>
      <p>A short delay between ordering and installation can look very different from a job scheduled months ahead. An authorization has a limited life, and its valid capture window depends on the processing arrangement and transaction. A stored payment method, if supported and properly agreed, is a different way to arrange a later payment. Neither should be substituted for the other without understanding the requirements.</p>
      <p>Ask the account and integration teams to confirm the proposed flow: when a payment is authorized, when collection is permitted, what happens if installation moves and which customer action may be needed. Do this before the sales page promises a timing that the configured account cannot support.</p>
      <p>For a Trolleys merchant, that discussion belongs with the <Link href="/developers/getting-started" prefetch={false}>approved account and checkout setup</Link>. A gateway’s documentation may describe several capture and stored credential options without establishing that all are enabled for your business or integration.</p>
      <p>Then explain the arrangement accurately to the buyer. If an initial authorization may appear as a pending amount, “nothing happens to your card until installation” would be misleading. The customer should understand the difference between a reservation and the later charge without needing to learn payment terminology.</p>
    </section>

    <section id="define-completed-work" aria-labelledby="define-completed-work-title">
      <h2 id="define-completed-work-title">A closed work order needs a meaning</h2>
      <p>An installer can finish the visit while leaving the job unfinished. A missing part, inaccessible site or failed commissioning check may require another appointment. If closing the work order automatically triggers collection, the software may interpret “today’s visit ended” as “the promised service was delivered.”</p>
      <p>Define the completion event around the purchase. Keep the agreed scope, work performed, date, relevant equipment or job reference and any remaining work together. Where appropriate, record the customer’s acknowledgment and what it acknowledges. A signature saying someone attended is not the same as acceptance of a completed installation.</p>
      <p>That record serves more than billing. Visa’s dispute rules recognize evidence that agreed services were received when assessing certain nonreceipt cases. It does not follow that any signed form guarantees a successful defense. The record needs to answer the actual claim.</p>
      <p>For staged work, separate the stages and amounts in advance. Delivering equipment and completing installation may be different obligations. Do not assume one authorization supports several partial captures, or that the first capture leaves the rest available. Confirm the permitted payment structure before the first stage begins.</p>
    </section>

    <section id="a-delay-needs-two-updates" aria-labelledby="a-delay-needs-two-updates-title">
      <h2 id="a-delay-needs-two-updates-title">Moving the appointment also changes the payment plan</h2>
      <p>The scheduling team may give the customer a later date while the payment team still works from the original one. Make the change visible to both. If the original authorization will no longer support collection, resolve the next payment step before treating the appointment as ready.</p>
      <p>Do not bring the charge forward simply to beat a deadline while leaving the customer’s pay after installation promise unchanged. If the arrangement needs to change, address that openly with the customer and the account team. Operational inconvenience does not rewrite the offer.</p>
      <p>At completion, retain both the work evidence and the financial result. A successful visit cannot prove capture succeeded; a capture cannot prove the equipment works. If the payment response is uncertain, investigate the original attempt instead of asking the installer to collect again.</p>
      <p>Our <Link href="/company/blog/payment-capture" prefetch={false}>capture article</Link> covers the payment states behind that decision. For the business, the practical test is simpler: can the office show what was promised, what was completed and why this amount was collected at this time?</p>
      <p>That is how pay after installation becomes a dependable service promise rather than a sentence the systems cannot honor.</p>
    </section>
  </BlogArticlePage>;
}
