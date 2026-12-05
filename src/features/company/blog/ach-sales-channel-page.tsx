import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { achSalesChannelArticle } from "./ach-sales-channel-content";

export function AchSalesChannelPage() {
  return <BlogArticlePage article={achSalesChannelArticle}>
    <p>A customer calls to order equipment. Your salesperson explains the price, then sends a secure page where the customer enters bank details and authorizes payment. The order began on the phone. The permission to collect arrived somewhere else.</p>
    <p>That sequence matters when your provider classifies the ACH entry and asks for evidence. A sales channel label in the CRM cannot stand in for what the customer actually did.</p>
    <p>The useful starting point is the full journey: whose account is involved, where permission is obtained, what it covers and how the resulting collection is submitted. Once that is clear, the provider can confirm the appropriate entry type and controls.</p>

    <section id="follow-the-authorization" aria-labelledby="follow-the-authorization-title">
      <h2 id="follow-the-authorization-title">Follow the authorization through the sale</h2>
      <p>For consumer debits, Nacha describes TEL for oral telephone authorization and WEB for authorization obtained through the internet or a mobile device. Its guide also describes written PPD authorizations and separate corporate entry types. These labels belong to the payment arrangement, not simply the department that closed the sale.</p>
      <p>If the salesperson talks through the offer but the customer authorizes the debit on a secure web page, preserve that online evidence. If a supported process obtains oral permission during the call, preserve the evidence required for that process. Having a phone number in the order record does not settle which happened.</p>
      <p>The same care applies to a paper form later scanned into your records. Scanning changes where the record is stored. It does not change how the customer originally authorized payment. Keep that history available instead of assigning a channel from the current file format.</p>
      <p>A voice interaction is not always a telephone authorization either. Nacha’s modernization guidance addresses oral authorizations communicated over the internet separately. Before adding video, chat or an assistant to the sales journey, have the provider review how the instruction is actually received.</p>
      <p>Document the handoff in terms staff can use: the salesperson sends the approved consent route, the customer completes it, and the payment team checks the resulting authorization reference before collection. That is more dependable than asking each employee to choose a technical code from memory.</p>
    </section>

    <section id="before-the-call" aria-labelledby="before-the-call-title">
      <h2 id="before-the-call-title">Decide what the phone team may actually do</h2>
      <p>Telephone ACH has eligibility conditions. TD Bank’s treasury glossary describes TEL use where there is an existing relationship or the account holder initiates the call. Have your provider establish the permitted situations for your own flow before the script reaches sales. Do not treat permission to accept phone payments from existing customers as permission to collect from unfamiliar people reached through outbound sales calls.</p>
      <p>Agree on the actual consent process, including the terms presented, customer response, evidence retained and customer copy or confirmation. Do not assume that recording every sales call automatically produces a valid authorization. A recording that captures an order but never clearly requests permission to debit leaves the main question unanswered.</p>
      <p>For a single orally authorized consumer entry, Nacha describes an audio record or written confirmation before settlement, with defined retention requirements. Recurring oral authorizations have additional requirements, including Regulation E compliance and evidence of the customer copy. Use the current process and retention instructions supplied for your arrangement.</p>
      <p>Regulation E’s commentary is particularly useful here: a payee cannot satisfy the written authorization requirement for covered recurring transfers merely by signing for the consumer after receiving oral permission. The customer’s authentication must come through a qualifying process. “Our salesperson filled it out” is not a substitute.</p>
      <p>Provide a clear alternative when the team cannot complete the approved flow. A supported online authorization route may be appropriate; another accepted payment method may be needed. Keep bank passwords and ordinary email collection of account details out of that workaround.</p>
    </section>

    <section id="later-instructions" aria-labelledby="later-instructions-title">
      <h2 id="later-instructions-title">A later payment can involve a different instruction</h2>
      <p>A repeat customer may authorize each order separately, agree to automatic recurring collection or use a supported standing authorization. Those arrangements give the next payment different starting points.</p>
      <p>Nacha’s standing authorization framework requires a further affirmative customer action for a subsequent entry, unlike recurring collection at regular intervals without another initiation. Its rules permit certain channel choices for those subsequent entries. A saved account alone does not establish that framework.</p>
      <p>If a customer agreed that later purchases could be initiated through a particular online action, your records need both the underlying authorization and the action for this purchase. The support team should be able to find why this collection happened, not only the date bank details were first entered.</p>
      <p>Ask the provider to document how it handles a customer who moves from phone to web or back again. Which existing permission applies? What new customer action is required? Which risk and security checks follow the selected entry type? The answers should be built into the supported process before staff encounter the exception.</p>
      <p>For regular billing, our <Link href="/company/blog/how-recurring-ach-payments-work" prefetch={false}>recurring ACH article</Link> covers schedule changes and results. A regular invoice date is still different from permission to collect it automatically.</p>
    </section>

    <section id="a-customer-can-understand" aria-labelledby="a-customer-can-understand-title">
      <h2 id="a-customer-can-understand-title">Train the explanation as carefully as the form</h2>
      <p>A customer should hear what the merchant will do with the account: collect the stated payment under the described terms. “We just need your bank information” can make a debit authorization sound like an administrative detail.</p>
      <p>Have staff distinguish permission for this payment, storing details where supported, and permission for future collections. Explain the amount or its agreed basis, the timing and the route for questions or changes using the approved wording. A confident explanation should not quietly widen the customer’s commitment.</p>
      <p>Rehearse the moments that interrupt a sale. The customer wants to change accounts. Another employee joins the call. The online consent is unfinished. The buyer says to use whatever is already on file. Staff need a useful next action for each, including when to pause collection and involve the payment team.</p>
      <p>Trolleys supports <Link href="/services/ach-payments" prefetch={false}>ACH payments for invoices and orders</Link>, with account types, channels and authorization requirements set by the approved arrangement. Your sales lead and implementation contact should agree which consent route staff may offer and what confirms it is complete. Telephone and recurring collection each need confirmation for the account before they become options in the sales script.</p>
      <p>The customer need not learn entry codes to complete a purchase. Your business does need to preserve the instruction behind the payment, wherever the conversation began.</p>
    </section>
  </BlogArticlePage>;
}
