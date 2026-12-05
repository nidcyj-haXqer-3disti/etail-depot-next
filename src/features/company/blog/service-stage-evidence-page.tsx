import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { serviceStageEvidenceArticle } from "./service-stage-evidence-content";

export function ServiceStageEvidencePage() {
  return <BlogArticlePage article={serviceStageEvidenceArticle}>
    <p>The project folder contains a signed agreement, design approval, equipment receipts and a long exchange of helpful messages. The customer is disputing the final installation charge.</p>
    <p>Most of that folder may be accurate. Much of it may answer a different question.</p>
    <p>A service business needs to show how the particular payment connects to the work under dispute. A well documented relationship is useful context, but a completed design cannot stand in for an unfinished installation.</p>

    <section id="locate-the-disputed-stage" aria-labelledby="locate-the-disputed-stage-title">
      <h2 id="locate-the-disputed-stage-title">Locate the stage behind the payment</h2>
      <p>Consider a hypothetical project priced at $2,400, with separate charges of $400 for design, $1,400 for equipment and $600 for installation. The customer disputes the $600 payment because the equipment still does not operate. The first task is to read the notice and the customer’s explanation: are they claiming the service was never provided, that the work was defective or that the amount was wrong?</p>
      <p>That distinction determines what needs an answer. A record showing that an installer visited may matter to a claim that nobody attended. It does not establish that the installed equipment worked. The invoice and signed scope can explain the promised result; the work record needs to explain the result actually delivered.</p>
      <p>Match the case to its original payment, merchant account and job reference. The contract, invoice and gateway transaction may each use a different identifier. Explain their connection, including the stage and amount allocated to this payment. Cybersource’s reporting definitions distinguish the case amount, reason and response date; keep those case facts separate from the total contract value.</p>
      <p>If a single payment covered several services and the claim concerns only some of them, show the original allocation and what was received. Stripe’s service evidence guidance recognizes cases where the disputed amount exceeds the value of services not received. That can be relevant to the response; it is not a promise that a particular amount will be recovered.</p>
      <p>Do not create a convenient allocation after the dispute. If the agreement priced one combined result and did not separately value the stages, describe that arrangement and seek case guidance. Hours spent or costs incurred may explain the merchant’s work, but they do not automatically establish what the customer received or what the disputed portion is worth.</p>
    </section>

    <section id="read-the-completion-record" aria-labelledby="read-the-completion-record-title">
      <h2 id="read-the-completion-record-title">Read what the completion record actually says</h2>
      <p>A signed work order needs to identify the right job. Check the customer, site, service date, agreed scope and any revisions against the disputed purchase. Where the signer and payer differ, explain the recorded relationship without assuming that any signature establishes the cardholder’s agreement.</p>
      <p>Read the words beside the signature. Acknowledging attendance, receiving equipment and accepting a finished installation are different statements. So are an employee’s internal completion check and the customer’s acknowledgment. Visa recommends seeking acknowledgment when a service is completed, but the meaning and supporting records still matter.</p>
      <p>The service record should make the result understandable: what work was performed, when and where, which deliverable or equipment it concerned, and any tests, exceptions or work left open. Use the actual job notes and records created as the work occurred. A status reading “closed” becomes less reassuring if the technician’s note says a missing part requires another visit.</p>
      <p>For work delivered electronically, connect the actual deliverable version and delivery record to the agreed stage. Sending a file, making it available and receiving an acceptance message are separate events. A reply approving an early draft should not be presented as acceptance of a later version that the customer is questioning.</p>
      <p>Include a qualification that changes the meaning. “Installation accepted, but the upstairs unit still needs repair” cannot fairly become “installation accepted.” If the existing record is incomplete, identify the gap. A later explanation can help someone understand the file, but it should be dated as a later explanation and should not replace the original service record.</p>
      <p>Our article on <Link href="/company/blog/payment-after-installation" prefetch={false}>payment after installation</Link> explores defining completion before it triggers billing. A dispute makes the same question immediate: did this charge follow the event the customer was promised?</p>
    </section>

    <section id="explain-the-agreed-change" aria-labelledby="explain-the-agreed-change-title">
      <h2 id="explain-the-agreed-change-title">A changed price needs the agreement behind it</h2>
      <p>Suppose the installation stage rises from $600 to $750 after the customer requests an additional outlet. The final invoice shows $750, but the complaint says only $600 was agreed. The invoice records what the business charged. It cannot supply the missing approval of the extra $150.</p>
      <p>Follow the change from the original scope to the proposed addition, its price and timing, then to the customer’s recorded decision. Connect the accepted version to the work performed and the resulting charge. A message saying “please go ahead” needs the proposal it answered. If two revised prices were discussed, do not leave the reviewer to guess which one the message accepted.</p>
      <p>Check who made the decision and what the agreement required for approval. A site contact may be authorized to let the installer in without authority to increase the price. Equally, a genuine approval may be held by the project manager while billing sees only the original quote. Establish the record before deciding that the increase was agreed or unsupported.</p>
      <p>Keep price agreement separate from the authority and supported process used to collect it. An earlier successful card payment is not blanket permission to take an additional amount. Our <Link href="/company/blog/contract-invoices" prefetch={false}>contract invoice article</Link> explains making changes and current charges clear before billing. In the dispute response, show the relevant history without rewriting the initial deal.</p>
      <p>Once the records are connected, decide what they support. An incomplete stage, an unsupported increase or an already issued credit may change the appropriate response. Read any issuer explanation available and follow the case’s instructions and deadline. Keep a customer conversation about repairs separate from the formal dispute process.</p>
      <p>For a Trolleys merchant, bring the case reference, original payment and stage evidence to our <Link href="/company/contact#account-support" prefetch={false}>dispute support team</Link>. Trolleys, an Etail Depot service, helps organize the account response; your business establishes what was agreed and delivered. A full project folder is useful only when the relevant part can be followed.</p>
    </section>
  </BlogArticlePage>;
}
