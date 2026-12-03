import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { paymentIncidentCustomerMessageArticle } from "./payment-incident-customer-message-content";

export function PaymentIncidentCustomerMessagePage() {
  return <BlogArticlePage article={paymentIncidentCustomerMessageArticle}>
    <p>A customer who cannot complete an order may have two immediate questions: did the payment go through, and is it safe to try again? During an investigation into suspected checkout compromise, the team may still be establishing both answers.</p>
    <p>Silence leaves the customer to guess. An assurance that everything is safe can go further than the evidence. Describing every unexplained error as a data breach creates a different problem.</p>
    <p>The useful response begins with separating the customer’s purchase from the wider security question. The store may be able to verify an order while the investigation continues. It may also need to restrict an affected payment route before it knows exactly what happened.</p>

    <section id="say-what-is-known" aria-labelledby="say-what-is-known-title">
      <h2 id="say-what-is-known-title">Give the customer a fact they can use</h2>
      <p>If checkout has been paused, staff can explain that actual restriction and the supported way to ask about an existing order. If a particular payment result remains unknown, say that it is being checked. Do not turn an unresolved result into an instruction to pay again.</p>
      <p>The same discipline applies to the security explanation. A suspicious change, confirmed unauthorized access and confirmed exposure of customer information are different findings. Use the finding the responsible team can support at that time. A concern under investigation is neither proof of a breach nor proof that nothing happened.</p>
      <p>The FTC recommends accurate breach communications that give people useful protective information without exposing them to further risk. That leaves room for a direct, limited answer. It does not justify filling gaps with reassuring language simply because the final explanation is not ready.</p>
      <p>For example, an authorized update might establish that a particular checkout route is unavailable and existing orders are being reviewed. That statement should only be used if both facts are true. It should not acquire an extra claim that no payment information was affected unless the investigation supports it.</p>
      <p>Keep the affected period and service precise when they are known. A problem in one store does not automatically describe every brand the company operates. Conversely, one restored page does not establish that every connected service has been checked. Revise the scope as verified findings change.</p>
      <p>The customer does not need a copy of the investigation. Internal logs may contain account information, security details or data about other people. Use the approved support process for an individual purchase and keep public updates focused on facts and actions appropriate for their audience.</p>
    </section>

    <section id="different-notices" aria-labelledby="different-notices-title">
      <h2 id="different-notices-title">A service update does not settle notification duties</h2>
      <p>An order email, a public status message and a legally required breach notice serve different purposes. NIST’s incident response guidance separates response coordination, formal notification and public communication. Publishing one kind of message does not establish that the other obligations have been met.</p>
      <p>Have qualified legal and security advisers determine the applicable requirements using the affected information, people, locations and agreements. Required recipients, wording, timing and any permitted delay depend on those requirements. Do not assume the business can wait for a completed forensic report before any notice is due.</p>
      <p>Nor should a routine interruption automatically trigger a claim that customer data was stolen. The responsible team needs to assess the evidence and the applicable duties promptly. Calling a situation “unconfirmed” is a description of current knowledge, not an exemption from that work.</p>
      <p>The merchant’s account provider also needs the appropriate report. For Trolleys merchants, use the <Link href="/company/legal/security-policy#incident" prefetch={false}>security incident route</Link> and the agreed provider process. Telling customers that the issue has been reported does not transfer responsibility for the merchant’s own systems or communications.</p>
      <p>Keep payment answers tied to actual records. A completed refund can be confirmed separately from the security investigation. An unresolved authorization cannot be described as returned money merely because checkout was disabled. Our <Link href="/company/blog/payment-confirmation-pages" prefetch={false}>payment confirmation article</Link> explains why the screen shown to a buyer is not always the final payment result.</p>
    </section>

    <section id="keep-the-answer-current" aria-labelledby="keep-the-answer-current-title">
      <h2 id="keep-the-answer-current-title">The next employee should give the same current answer</h2>
      <p>Assign responsibility for the customer update and give staff the current approved explanation. Include what they can confirm, what remains under review and where new reports should go. A support employee should not have to choose between an old script and an improvised technical theory.</p>
      <p>Use a known place for updates and make the time of each update clear. If the business commits to another update, assign someone to deliver it even when the investigation is unfinished. Explain what has changed rather than silently replacing an earlier statement with a materially different one.</p>
      <p>A security message can itself become an opportunity for impersonators. The FTC recommends explaining how the business will contact people after a breach. Make the legitimate route recognizable and do not ask customers to email passwords, sign in codes or complete card details to prove they are affected. Protective advice should match the information actually at risk.</p>
      <p>Keep listening. A customer’s report of an unfamiliar order or account change may add evidence the technical team has not seen. Route it through the approved private channel instead of asking the person to publish their details in a public comment. A customer asking a difficult question is not an obstacle to closing the incident.</p>
      <p>The store earns trust by making its next statement dependable. Explain the verified fact, the action the customer can safely take and how they will learn more. A confident answer that later proves wrong asks the customer to absorb another consequence of the incident.</p>
    </section>
  </BlogArticlePage>;
}
