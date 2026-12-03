import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { customerPaymentRecordsArticle } from "./customer-payment-records-content";

export function CustomerPaymentRecordsPage() {
  return <BlogArticlePage article={customerPaymentRecordsArticle}>
    <p>A customer closes their store account, then asks for a copy of the payment information the business still holds. Support sees an inactive profile. Finance sees invoices and refunds. The payment provider has its own transaction records.</p>
    <p>None of those views alone answers the customer’s question. Closing the place where someone signs in is different from establishing what information remains, why it remains and what the business must do when that person asks about it.</p>
    <p>The difficult part is rarely finding a download button. It is giving one coherent answer when the purchase has left records in several systems.</p>

    <section id="understand-the-request" aria-labelledby="understand-the-request-title">
      <h2 id="understand-the-request-title">Find out what the customer is asking without making them start again</h2>
      <p>A replacement receipt, an explanation of a charge and a request for personal information can arrive in similar language. Read the whole message. If the customer asks where their information went or wants it deleted, sending another receipt may leave the real request unanswered.</p>
      <p>Route the request to the person responsible for privacy requests, while continuing any ordinary payment support that is needed. Record when it arrived and establish the applicable response obligations. Clarify genuine uncertainty without making the customer repeat the story to every team or use a particular legal phrase before anyone takes responsibility.</p>
      <p>The rules depend on the business, information and jurisdiction involved. California’s Attorney General, for example, explains rights to know and delete under the CCPA for covered businesses, along with exceptions and verification requirements. That is not a universal rule for every merchant or every record. Have the responsible adviser establish which requirements govern the request and any time limit.</p>
      <p>Verify the requester through the appropriate process before disclosing personal records or carrying out a deletion that requires verification. A familiar email address or a transaction reference may help find the purchase without proving authority over all related information. Where a representative acts for the customer, establish the authority required for that request.</p>
      <p>Verification should not become a reason to collect a fresh dossier. California’s privacy regulator has specifically warned covered businesses about requesting excessive information when processing consumer requests. Its guidance distinguishes requests that require verification from opt out requests that do not. Use a method suited to the actual request and collect only what that method needs.</p>
    </section>

    <section id="follow-the-purchase-records" aria-labelledby="follow-the-purchase-records-title">
      <h2 id="follow-the-purchase-records-title">Follow the purchase beyond the visible customer profile</h2>
      <p>Establish which information the store holds and which organizations hold related records. A storefront may retain order and delivery details, an accounting system may retain invoices and adjustments, and a payment provider may hold transaction information. Those are examples to investigate, not an assumed description of every integration.</p>
      <p>Include the ordinary copies your team makes: customer support tickets, receipt delivery records and approved report exports. Ask the people responsible for each system how the request reaches their records. Do not create a new collection of full card details merely to prove that the search was thorough.</p>
      <p>The <Link href="/company/blog/card-data-flow-changing-pci-scope" prefetch={false}>payment data mapping article</Link> provides a useful starting point, but a privacy request can concern information beyond cardholder data. A gift message or support note may be relevant even when it has no place in a card processing diagram.</p>
      <p>Determine each provider’s role from the actual service and agreements. California’s guidance distinguishes a covered business responding to a request from a service provider assisting that business. Do not assume every payment organization has the same role or that forwarding the customer’s email transfers all responsibility. Obtain the needed cooperation through the established process and keep one owner for the response.</p>
      <p>Prepare the response for its recipient. Separate the customer’s information from another person’s records, internal credentials and information that must not be disclosed. California’s guidance specifically identifies sensitive numbers and passwords that businesses must not return as raw data in a response to know. An unrestricted dashboard export is therefore a poor substitute for a reviewed response.</p>
    </section>

    <section id="give-retained-records-a-reason" aria-labelledby="give-retained-records-a-reason-title">
      <h2 id="give-retained-records-a-reason-title">Give each retained record a reason that can be explained</h2>
      <p>The finance team may need evidence supporting the books. Support may still be resolving an order. A customer may reasonably want unnecessary information removed. Resolve those needs at the level of the record and its purpose, rather than choosing between “keep everything” and “delete the account.”</p>
      <p>The IRS says retention depends on the action, expense or event documented, and notes that requirements outside tax can continue after a tax need ends. That does not create one retention period for all customer payment information. Have the accountant and responsible legal or privacy adviser identify the relevant record, required fields, reason, period and any preservation instruction.</p>
      <p>A record needed to explain a sale does not automatically need every detail originally collected at checkout. Ask whether the required evidence can be retained while removing unrelated information and restricting further use. A reason to preserve an invoice should not silently preserve its marketing profile, an obsolete working export and every support attachment too.</p>
      <p>PCI SSC likewise does not prescribe a universal minimum or maximum retention period for cardholder data. It requires storage to be limited to justified business, legal or regulatory needs, protected while retained and securely removed when no longer needed. Sensitive authentication data, including card security codes, must not be kept after authorization. An ordinary desire to preserve a payment history does not override that prohibition.</p>
      <p>Where requirements appear to conflict, record the specific issue and have the responsible advisers resolve it before promising an outcome. A limited exception should identify the information it actually covers. Keep a review point for a temporary preservation need so that “there is an open issue” does not become an unexplained permanent setting.</p>
    </section>

    <section id="describe-what-deletion-does" aria-labelledby="describe-what-deletion-does-title">
      <h2 id="describe-what-deletion-does-title">Describe what deletion changes in each system</h2>
      <p>Establish what the customer account control actually does. It might end sign in, remove a profile or start a separate request process. Do not infer the result for invoices, payment references, saved payment arrangements or provider records from the disappearance of one screen.</p>
      <p>For an approved deletion, obtain confirmation from the relevant system owners and providers. Ask how retained copies and backups are handled, including what happens if an older backup is restored. Avoid promising immediate erasure everywhere unless that outcome has been established and is the correct response under the applicable requirements.</p>
      <p>Where information must lawfully remain, explain the relevant categories and reason through the response process, together with any remaining action. California’s deletion right, for example, has exceptions including certain transaction, security and legal needs. An exception is a reason to assess particular information, not a ready made refusal of the entire request.</p>
      <p>Keep related customer tasks visible. Removing an account should not make an unfinished refund disappear from the team’s work. Equally, resolving a refund should not cause the privacy request to be marked complete without its own response. Link the cases where helpful while preserving their different decisions.</p>
    </section>

    <section id="make-the-explanation-match-the-service" aria-labelledby="make-the-explanation-match-the-service-title">
      <h2 id="make-the-explanation-match-the-service-title">Explain where the information goes before the next request arrives</h2>
      <p>The investigation is also a test of what the store tells customers. Can the team explain what it collects for the purchase, which kinds of providers receive it, why they receive it and how the customer can raise a question? Build that explanation from the verified arrangement, with the required notices reviewed by the responsible adviser.</p>
      <p>A payment provider receiving card details directly does not establish that the merchant holds no customer information. The store may still hold an order, delivery address and support history. Explain those distinctions without exposing security details or promising control over another organization’s independent records. The FTC reminds businesses to honor their privacy promises; a reassuring sentence needs to match the service behind it.</p>
      <p>For Trolleys merchants, the <Link href="/developers/developer-tools#account-records" prefetch={false}>account record guidance</Link> distinguishes merchant activity from Cybersource gateway records. Use the <Link href="/company/contact#account-support" prefetch={false}>established account support route</Link> for questions about the approved service. Trolleys, an Etail Depot service, should not be assumed to erase a merchant’s storefront, accounting or support records.</p>
      <p>The customer should receive an understandable account of what the business did, any justified limits and what happens next. That answer is more useful than either a silent account closure or a large attachment nobody reviewed.</p>
    </section>
  </BlogArticlePage>;
}
