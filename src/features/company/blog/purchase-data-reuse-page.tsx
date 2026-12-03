import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { purchaseDataReuseArticle } from "./purchase-data-reuse-content";

export function PurchaseDataReusePage() {
  return <BlogArticlePage article={purchaseDataReuseArticle}>
    <p>A store wants to thank customers who have bought twice. The proposed loyalty service offers a quick connection: import the customer list and order history, then let the campaign begin.</p>
    <p>The owner has approved a reward for repeat business. The connection may be asking for much more than the information needed to deliver it.</p>
    <p>That gap matters before the first import. A purchase record was created to fulfill an order, explain a payment and support the customer afterward. Using it to choose an audience or build a loyalty profile introduces another purpose, another recipient and another set of decisions about the customer relationship.</p>

    <section id="what-the-offer-needs" aria-labelledby="what-the-offer-needs-title">
      <h2 id="what-the-offer-needs-title">Start with the offer, then choose its records</h2>
      <p>Describe the reward in ordinary terms. Does eligibility depend on two completed purchases, spending above a threshold or buying a particular product? Those are different questions. A service deciding whether someone qualifies may need a customer reference and an eligibility result rather than every line item, address and staff note.</p>
      <p>Ask the supplier which fields are necessary, which are optional and whether the supported connection can send less. Do not approve a full export merely because it is the default. The FTC recommends retaining personal information only where there is a legitimate business need. Apply that question to the new recipient as well as the store that originally collected it.</p>
      <p>Keep the reward tied to the right person. A payer, a gift recipient and a company’s billing contact can appear on the same order without having the same relationship to the store. An email address in the delivery instructions should not quietly become the campaign recipient. A shared customer profile also needs its correct store or brand association.</p>
      <p>Payment credentials do not belong in this audience file. Full card numbers, security codes and credentials that operate the payment account have no place in an ordinary campaign import. Use the supported customer and order records for the approved purpose. A successful purchase can establish eligibility without giving the marketing service a way to charge the buyer.</p>
      <p>Clarify whether the supplier acts only for your program or also proposes to use the information for its own purposes. That is a commercial choice to understand before connection. A convenient integration does not answer it.</p>
    </section>

    <section id="customer-choices-travel" aria-labelledby="customer-choices-travel-title">
      <h2 id="customer-choices-travel-title">Customer choices need to travel with the connection</h2>
      <p>Review what the customer was told when the information was collected and what they have chosen since. The FTC advises businesses to honor their privacy promises. Have the person responsible for privacy assess the proposed use, applicable requirements and any notice or permission needed before old purchase history is repurposed. Changing a connector setting is not that review.</p>
      <p>For US commercial email, a past purchase or loyalty membership does not turn every later message into a transaction update. The FTC’s CAN-SPAM guidance distinguishes promotional messages from narrowly defined transactional or relationship messages. Members retain their ability to opt out of marketing. The federal rule is not a universal requirement for advance permission to send every marketing email; other applicable requirements and the store’s own promises still need separate consideration.</p>
      <p>Keep a receipt and a promotional invitation recognizable as different messages. Adding an offer to a receipt can affect the email’s primary purpose under CAN-SPAM. Review the actual subject and content instead of assuming that the receipt template settles its classification.</p>
      <p>Now follow an ordinary change: a customer stops marketing emails but continues to buy. The next order import should preserve that choice rather than recreate the person as a fresh marketing contact. Check the supported suppression process in the sending service. Keep whatever limited record is appropriately needed to honor the choice; deleting a contact and forgetting why they were removed can cause the next import to undo it.</p>
    </section>

    <section id="when-the-purchase-changes" aria-labelledby="when-the-purchase-changes-title">
      <h2 id="when-the-purchase-changes-title">A return is a useful test of the arrangement</h2>
      <p>Suppose the customer’s second purchase is later refunded. The store needs to know whether the program terms change their reward and whether the connection reflects that change. A payment refund, a loyalty adjustment and a marketing audience update are separate events. Establish which system handles each rather than asking support to reconcile three versions of the customer by hand.</p>
      <p>Use suitable test records to follow a purchase, a refund and a changed marketing preference through the proposed setup. Check what reaches the recipient and what remains after the connection is removed. Give someone responsibility for answering a customer who asks about a reward or an unexpected message.</p>
      <p>For Trolleys merchants, begin with the confirmed payment and its correct store and account references. The store’s loyalty or marketing supplier must establish its own supported connection and rules; a gateway connection does not establish those features. Our <Link href="/company/blog/crm-payment-processing" prefetch={false}>CRM article</Link> explains why the relationship between the customer, order and payment must remain intact.</p>
      <p>A well chosen reward can make the customer feel remembered. The business should be able to explain what it remembered, why the offer reached that person and how their choice changes the next message.</p>
    </section>
  </BlogArticlePage>;
}
