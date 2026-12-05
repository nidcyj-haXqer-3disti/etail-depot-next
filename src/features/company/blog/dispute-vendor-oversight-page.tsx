import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { disputeVendorOversightArticle } from "./dispute-vendor-oversight-content";

export function DisputeVendorOversightPage() {
  return <BlogArticlePage article={disputeVendorOversightArticle}>
    <p>The response looks professional. It contains the receipt, a delivery record and a confident explanation that the order reached the customer. An outside service assembled it, and the merchant is relieved that someone handled the case.</p>
    <p>But suppose the purchase contained a $240 item and a $60 accessory. Only the main item arrived. The customer disputed the missing accessory, while the response described the whole purchase as delivered.</p>
    <p>The problem is not the quality of the writing. It is who checked the account of the sale before that writing became the merchant’s response.</p>

    <section id="what-the-service-can-see" aria-labelledby="what-the-service-can-see-title">
      <h2 id="what-the-service-can-see-title">The service can only use the facts it receives</h2>
      <p>Outsourcing can remove repetitive work: retrieving records, formatting a response and watching a deadline. It does not give the supplier knowledge of a conversation that never reached the order system. A promise in the support inbox, a partial shipment in the warehouse and a credit approved but not completed can all change the account of what happened.</p>
      <p>Ask a prospective service to explain which records it receives and which it expects your team to supply. Reading gateway activity is different from reading the order, customer messages or fulfillment history. Identify the people who can resolve a contradiction between those systems. “Connected” is not a description of how complete the evidence will be.</p>
      <p>An automated draft needs the same scrutiny. In the accessory example, a system could copy the main item’s delivery status into a response about the missing accessory. Ask how your team can correct that connection before submission and how the service handles records that arrive after it prepared the draft. Automation changes who assembles the packet; someone still needs to establish what the evidence says.</p>
      <p>Bring a redacted, previously resolved case to a service discussion, or use a clearly fictional one. Include the awkward detail: two parcels, a later refund or a policy that changed after purchase. Ask what the service would need to know. A useful answer identifies the missing record and the person who can provide it, rather than promising that a standard template covers every dispute.</p>
    </section>

    <section id="before-the-response-leaves" aria-labelledby="before-the-response-leaves-title">
      <h2 id="before-the-response-leaves-title">Decide who can send the response before one is due</h2>
      <p>Agree which decisions the service can make. Preparing a draft, submitting it, accepting a claim and recommending further escalation are different responsibilities. Record how your business can correct a factual error or stop a proposed response, and what happens if the reviewer does not answer. Silence should not acquire a meaning that the merchant discovers afterward.</p>
      <p>Set the review handoff against the actual case deadline. A supplier sending the draft near its own cutoff may leave no useful time for the warehouse to correct it. Name the person reviewing the facts and the backup when that person is away. The <Link href="/company/blog/chargeback-notice-staff-leave" prefetch={false}>dispute ownership article</Link> explains why receiving a notification is not the same as accepting that job.</p>
      <p>Check the proposed response against the complaint, not just the order. In the accessory example, the main item’s delivery record belongs in the history, but it cannot establish delivery of the accessory. The response should acknowledge what the records show. An inaccurate sentence should be corrected even when it would make the merchant’s position sound stronger.</p>
      <p>Review before the irreversible step. Stripe’s response guidance, for instance, says the merchant cannot add files or edit its response after final submission. Confirm the actual provider’s process instead of assuming another upload will always be possible. Retain the text and attachments that were sent, the submission confirmation and any later request. A supplier’s editable working folder is not a reliable substitute for that record.</p>
      <p>Access needs its own agreement. Use authorized roles and approved transfer channels, with only the information necessary for the work. Do not hand over an owner’s login or a bulk customer export merely because it is convenient. Where an arrangement involves account data or payment processing, confirm the applicable security obligations. PCI SSC explicitly states that outsourcing processing does not remove the merchant’s responsibility to ensure the provider protects account data.</p>
    </section>

    <section id="review-the-work-you-bought" aria-labelledby="review-the-work-you-bought-title">
      <h2 id="review-the-work-you-bought-title">Review the work as well as the recovered amount</h2>
      <p>A monthly recovery figure cannot tell you whether a response addressed the right claim. Review selected completed cases from the notice through the submitted evidence and result. Include both favorable and unfavorable decisions, cases the supplier declined to contest and any missed or uncertain submissions. Otherwise, the review may describe only the work that looked successful.</p>
      <p>Read commercial results against the agreed charges. Ask what counts as recovery, when a fee becomes due and how a later reversal is treated. Keep returned principal separate from fees, credits and your staff’s remaining work. A change in the mix of cases can change the reported win rate without establishing that responses became better.</p>
      <p>Keep a route for unresolved problems and for the relationship ending. Someone must receive subsequent notices, preserve accessible case records and remove access that is no longer authorized. An invoice marking the supplier’s work complete does not establish that every payment case has ended.</p>
      <p>For Trolleys merchants, confirm any proposed outside response arrangement with our <Link href="/company/contact#account-support" prefetch={false}>account support team</Link> before granting access or relying on its submission route. Trolleys, an Etail Depot service, helps merchants <Link href="/services/disputes" prefetch={false}>follow the claim, response and account outcome</Link>. An outside supplier does not replace the account’s required process or guarantee a decision.</p>
      <p>The right service makes the merchant’s facts easier to verify and the work easier to manage. The test is whether you can see what was sent, why it was sent and who checked it.</p>
    </section>
  </BlogArticlePage>;
}
