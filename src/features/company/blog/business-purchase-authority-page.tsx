import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { businessPurchaseAuthorityArticle } from "./business-purchase-authority-content";

export function BusinessPurchaseAuthorityPage() {
  return <BlogArticlePage article={businessPurchaseAuthorityArticle}>
    <p>Imagine an equipment supplier receiving a purchase order for 80 monitors. The document carries a familiar company logo. The sender knows the product, accepts the price and asks for delivery before a new office opens. Sales is pleased. The warehouse starts planning the shipment.</p>
    <p>One question is still unanswered: did that company place this order?</p>
    <p>Looking up the company and finding a real business does not answer it. Nor does finding the named employee online. The seller needs to connect the actual request to someone authorized to make it, before a recognizable name becomes a reason to release valuable stock.</p>

    <section id="outside-the-email" aria-labelledby="outside-the-email-title">
      <h2 id="outside-the-email-title">Reach the company outside the sales conversation</h2>
      <p>The FBI has documented criminals impersonating company employees to obtain goods from vendors. Its 2023 warning describes false purchase orders supported by fake credit references and tax forms, sometimes on terms that postpone payment. The paperwork can be part of the deception rather than an independent answer to it.</p>
      <p>That does not make every new business inquiry suspicious. It makes the route used to confirm it important. The FBI recommends contacting the business through its main phone line instead of relying on contact numbers supplied in the email. An established customer relationship may already provide a trusted procurement contact. For a new buyer, obtain that route independently.</p>
      <p>Explain the commercial question plainly: your team has received a purchase request and wants to confirm the correct purchasing contact. Avoid sending the entire order file to an unverified address just because someone answered the phone. Reach the appropriate person through the company’s established process.</p>
      <p>A legitimate employee may have introduced the purchase without being the person who can approve it. Ask how this buyer’s purchasing process works. Does the request require a procurement reference, a manager’s approval or submission through an established supplier portal? Use the process the company confirms, rather than inventing a universal document every business must produce.</p>
      <p>The same care applies to familiar customers. The FBI notes that compromised email accounts can expose genuine business conversations. A reply in a convincing thread is useful context, but it is not independent confirmation of an unusual new instruction.</p>
    </section>

    <section id="confirm-the-purchase" aria-labelledby="confirm-the-purchase-title">
      <h2 id="confirm-the-purchase-title">Verify the purchase, without collecting a personal dossier</h2>
      <p>In the imagined monitor order, confirming that the sender works at the company is only the first part. The purchasing contact should recognize this order, its quantity and value, the delivery location and the proposed payment terms. An employee can be genuine while a purchase request is mistaken, altered or outside that person’s responsibility.</p>
      <p>Keep the check tied to the unanswered business question. A passport copy or personal bank statement collected by a sales employee does not, by itself, establish the buyer’s purchasing authority. The FTC advises businesses to collect sensitive personal information only where there is a legitimate business need. Ask for the necessary business confirmation through a suitable channel, not an expanding collection of personal documents.</p>
      <p>Record who confirmed the purchase, their business role, when the confirmation occurred and how your team reached them. Retain the relevant approved order or reference under your normal record policy. Restrict access to the people who need it; customer support does not need a folder of identity documents to answer whether an order is waiting for procurement approval.</p>
      <p>If the customer changes the quantity, receiving site or courier after confirmation, return to the part that changed. The original approval should remain visible alongside the revised instruction and its confirmation. A real branch address does not establish that the buyer asked to ship there, just as an unfamiliar address does not automatically establish fraud.</p>
      <p>Make the request manageable for the customer. Name the detail that needs confirmation and give a reliable next update. Repeatedly asking for “more verification” without explaining what remains unresolved wastes time for both businesses and encourages staff to collect material that does not answer the question.</p>
    </section>

    <section id="before-the-shipment" aria-labelledby="before-the-shipment-title">
      <h2 id="before-the-shipment-title">Let the confirmed agreement govern the shipment</h2>
      <p>Confirming a purchase does not decide whether your business should extend credit. If the buyer requests payment after delivery, the person authorized to approve those terms still needs to assess and record that decision. A customer printing Net 30 on a purchase order does not mean your company has agreed to finance the sale.</p>
      <p>Payment approval answers another question. Cybersource describes card authorization as an issuer decision that can reserve funds for later capture. It does not establish whether the buyer’s procurement team approved this particular purchase. Follow the complete <Link href="/company/blog/card-authorization" prefetch={false}>payment result and capture requirements</Link> while preserving the separate commercial approval.</p>
      <p>Before release, the warehouse needs the confirmed order, destination and applicable hold status. A sales note saying “large customer” is not an instruction to bypass an unresolved review. If the promised dispatch time cannot be met while the question is resolved, tell the customer and agree on the next step instead of letting urgency decide by default.</p>
      <p>For Trolleys merchants, match the order to its transaction in the store’s Cybersource account and to merchant activity under the corresponding MID in Back Office. If those records do not agree, the <Link href="/developers/developer-tools#support-handoff" prefetch={false}>support handoff guidance</Link> explains which references to provide. Your business remains responsible for verifying its buyer, agreeing on credit terms and controlling the shipment. The <Link href="/company/blog/b2b-payment-methods" prefetch={false}>B2B payment methods article</Link> covers how to connect the resulting payment to the invoice.</p>
      <p>A good business relationship deserves an orderly beginning. The useful result is a purchase both sides recognize, a payment arrangement both sides understand and a shipment your team can explain without pointing only to the logo on the order.</p>
    </section>
  </BlogArticlePage>;
}
