import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { achAuthorizationRecordArticle } from "./ach-authorization-record-content";

export function AchAuthorizationRecordPage() {
  return <BlogArticlePage article={achAuthorizationRecordArticle}>
    <p>The request is short: provide the authorization for this ACH debit. Your team finds the customer’s account, the invoice and a successful payment result. Then someone opens the authorization form and notices that the wording changed last month.</p>
    <p>Which version did the customer accept?</p>
    <p>That is the difference between keeping documents and keeping evidence. A business can have a folder full of forms and still be unable to explain one collection.</p>

    <section id="the-record-you-need" aria-labelledby="the-record-you-need-title">
      <h2 id="the-record-you-need-title">The current form cannot explain an earlier payment</h2>
      <p>An authorization record needs to connect the terms, the customer’s action and the payment made under those terms. The live checkout page shows what a customer would see now. It does not necessarily show what a different customer saw when the payment was approved.</p>
      <p>Keep the accepted version with the relevant payment reference, rather than relying on a link to an editable policy page. Preserve the amount or agreed calculation, timing and account reference in the controlled record. If a later change required notice or new permission, retain that connection too.</p>
      <p>A timestamp can help place the event. It cannot explain the event on its own. A record that says “accepted at 10:14” still leaves questions if nobody knows what was accepted or how the action was associated with the customer.</p>
      <p>Nacha’s WEB authorization practices discuss evidence of both the terms and the authentication process. They give examples of linking the authorization wording with the consumer’s action. The relevant evidence depends on the process used; a screenshot or signature is not a universal substitute for every other part of the record.</p>
      <p>When a provider hosts the consent screen, find out which records it retains and how your team can retrieve them. An agreement that the provider handles checkout does not tell you whether the person answering a bank request can obtain the necessary evidence in time.</p>
    </section>

    <section id="a-copy-for-the-customer" aria-labelledby="a-copy-for-the-customer-title">
      <h2 id="a-copy-for-the-customer-title">A customer copy should survive checkout</h2>
      <p>A useful copy lets the customer recognize the business, the collection they approved and any relevant future instructions without reopening the original session. The customer should not need an employee to explain whether the document concerns one invoice or an ongoing arrangement.</p>
      <p>Nacha requires a consumer authorization copy and the ability to supply proof to the originating bank on request. Regulation E also requires a consumer copy for the covered preauthorized transfers it addresses. Confirm the delivery method and evidence needed for your specific authorization channel.</p>
      <p>A payment receipt and an authorization copy answer different questions. The receipt may say a payment was submitted or completed. The copy should preserve the permission behind it. Combining them in a single communication can be useful if the supported process actually includes the required terms; simply renaming the receipt does not add missing information.</p>
      <p>Test the customer’s experience after the session ends. Can the customer open the copy on a phone? Does an emailed link require an account they never created? Has the link expired while the authorization remains relevant? These are practical service problems even when the original approval screen was easy to use.</p>
      <p>Use the approved delivery and storage process. Ordinary support email should not become a second archive of complete bank details merely because someone asks for a copy. Provide access to the required record securely, with appropriate protection for account information.</p>
    </section>

    <section id="from-paper-to-record" aria-labelledby="from-paper-to-record-title">
      <h2 id="from-paper-to-record-title">Searchable does not always mean trustworthy</h2>
      <p>Scanning paper forms can make a growing business easier to run. The improvement depends on whether the scan preserves the evidence, not just whether the customer’s name appears in a search result.</p>
      <p>Check the whole form, including the reverse side and any attachments that formed part of the permission. Make sure the signature, date and collection terms are legible. An index created by text recognition can help someone find a form; it should not replace the actual image when the transcription is wrong.</p>
      <p>Associate the scan with the correct customer and collection without putting complete account numbers into ordinary filenames or shared spreadsheets. Restrict access to the people who need the record. A document becomes easier to misuse as well as easier to find when it is copied into an unrestricted folder.</p>
      <p>Do not discard paper originals merely because the upload succeeded. Confirm the applicable retention requirements and whether your bank or provider accepts the stored format. The authorization type, legal requirements and provider agreement affect what must be retained and for how long.</p>
      <p>The same caution applies when changing software. Test retrieval before the old system is closed. A migration that carries over a customer’s name and saved bank reference but loses the accepted terms has moved the collection capability without moving its explanation.</p>
    </section>

    <section id="answering-the-request" aria-labelledby="answering-the-request-title">
      <h2 id="answering-the-request-title">Answer the request for the actual collection</h2>
      <p>Identify the requested transaction before assembling documents. Match the provider reference, date and amount to the customer and the authorization that covered it. A recurring customer may have several agreements, changes and payment methods on file.</p>
      <p>Use the bank or provider’s specified channel and deadline. Ask promptly if the request is ambiguous or if the provider holds part of the evidence. Do not assume an interbank response period is the time available to your own team; your provider may need the record sooner to complete its response.</p>
      <p>Send the relevant evidence rather than an entire customer history. A concise explanation can connect the authorization, any applicable changes and the collection. It should identify a missing fact honestly instead of presenting the newest form as the original or trying to recreate a customer’s earlier consent.</p>
      <p>If the record does not support the payment, escalate the issue through the provider’s process. Locating a document is not the same as proving that the collection conformed to it. Equally, producing an authorization does not guarantee a particular dispute or return outcome.</p>
      <p>When the customer reports an unauthorized collection, preserve the original accepted terms, the collection instruction and relevant communications before anyone changes a template or customer record. Record later explanations separately, with their dates. A delivery receipt can help explain the sale, but it does not by itself prove permission to debit the account. Ask the provider whether it is requesting authorization evidence or reporting an already completed return; those situations do not offer the same response.</p>
      <p>For Trolleys merchants, keep the payment reference with the invoice and authorization as described in the <Link href="/services/ach-payments" prefetch={false}>ACH workflow</Link>. Assign a person to retain the accepted permission and confirm how to retrieve any evidence held by the provider. A payment visible in an account report does not establish that its authorization copy is stored there too. Check retrieval while setting up collection, before a bank request puts it under a deadline.</p>
      <p>A useful test is to choose one completed collection and ask a colleague who did not handle the sale to trace its permission. If the answer requires the original salesperson’s memory, the business has found a records problem before the bank has to find it.</p>
    </section>
  </BlogArticlePage>;
}
