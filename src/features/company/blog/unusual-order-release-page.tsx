import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { unusualOrderReleaseArticle } from "./unusual-order-release-content";

export function UnusualOrderReleasePage() {
  return <BlogArticlePage article={unusualOrderReleaseArticle}>
    <p>It is the biggest order of the week, placed by someone the store has never served. The buyer wants several identical items delivered tomorrow. The payment is approved, stock is available and the carrier cutoff is approaching.</p>
    <p>Sales sees a promising new customer. Fulfillment sees a parcel that needs to leave. The person reviewing the order sees questions that neither the payment approval nor the deadline answers.</p>
    <p>The useful response is not to treat a large first purchase as fraud. It is to give the uncertainty a place in the order before an irreversible delivery decision makes it harder to investigate. A good customer should experience a coherent business, not an accusation followed by an unexplained silence.</p>

    <section id="a-reason-to-review" aria-labelledby="a-reason-to-review-title">
      <h2 id="a-reason-to-review-title">Unusual is a reason to look, not a conclusion</h2>
      <p>Visa identifies first purchases, larger orders, repeated items, rush delivery and patterns across transactions among warning signs for card absent sales. These describe things worth examining. An office buying equipment for several employees can also look different from the store’s usual single item purchase.</p>
      <p>Start with what is unusual for this business and what remains unexplained. Is the quantity outside the normal range? Has the buyer changed the recipient? Is the urgency consistent with the requested delivery? Preserve the facts separately from the reviewer’s interpretation. “First purchase, next day delivery” is an observation. “Stolen card” is a conclusion that those facts do not establish.</p>
      <p>Read the available payment and risk results in their actual context. Shopify distinguishes individual fraud indicators from the overall recommendation, with availability depending on the order, plan and payment setup. Its guidance warns against deciding from one indicator or simply counting them. A missing assessment is not the same as a favorable assessment.</p>
      <p>A successful authorization answers another question. It does not establish that the person requesting the shipment is entitled to use the card or that a later dispute cannot arise. Our <Link href="/company/blog/card-authorization" prefetch={false}>authorization article</Link> explains the financial event; the store still needs a basis for releasing this purchase.</p>
      <p>Look at related orders when they are relevant. If a questioned purchase reappears as several smaller orders, the smaller totals do not answer the original concern. There may be an ordinary explanation, such as separate recipients or a corrected cart. Keep that explanation with the connected order references rather than treating every new order number as a clean start. Do not ask a customer to split a purchase to get around a control.</p>
    </section>

    <section id="before-value-leaves" aria-labelledby="before-value-leaves-title">
      <h2 id="before-value-leaves-title">Find the moment the business gives up control</h2>
      <p>For physical stock, that moment may be a warehouse accepting a release or a carrier collecting the parcel. For a digital product, it may be an access invitation or a download link becoming usable. A team that reviews only the shipping queue can miss the product that has already left by email.</p>
      <p>Confirm the actual release state while the review is open. A support note saying “checking order” is not necessarily a fulfillment hold. Use the supported controls for the store and delivery system, and establish whether they stopped the action. The <Link href="/company/blog/manual-payment-override-fulfillment" prefetch={false}>manual override article</Link> shows why changing a label and controlling a shipment are different jobs.</p>
      <p>Gift card purchases deserve particular attention to that sequence. A company buying gifts for its staff may have a legitimate reason for a large quantity, but the purchase can distribute usable value before anyone packs a box. Identify who should receive the cards, the approved quantity and what has already been issued or redeemed. Keep usable codes out of ordinary support messages and review notes.</p>
      <p>Shopify provides a concrete example of why the settings matter: gift cards are normally fulfilled when paid, but cards in orders assessed as medium or high risk are not automatically fulfilled. Manual fulfillment is still possible. That describes Shopify’s behavior, not a control available on every store or a Trolleys gift card service. Verify what the actual integration does before relying on a pause.</p>
      <p>Digital goods need the same distinction between review and delivery. The question is whether access has been released, not whether a warehouse has marked the order shipped. Preserve what the customer was promised about delivery, and communicate any delay instead of quietly replacing immediate access with an indefinite wait.</p>
    </section>

    <section id="close-the-question" aria-labelledby="close-the-question-title">
      <h2 id="close-the-question-title">Give the customer an answer the team can act on</h2>
      <p>A review should seek the information needed to resolve the specific concern. A request about quantities, recipients or a changed destination is more useful than asking the buyer to prove everything about themselves. Explain the reason for contact without exposing the internal rules an attacker could use to work around the check.</p>
      <p>Use an independently trustworthy contact route where the order’s contact details are in question. Do not assume that a reply from the same potentially compromised account settles the issue. Equally, do not turn routine order review into an invitation to email card photographs, security codes or identity documents. The FTC’s business guidance recommends keeping only information the business actually needs, with appropriate access restrictions.</p>
      <p>If the concern is resolved, record what established that and authorize the particular release through the proper process. If it is not resolved before the promised dispatch time, tell the customer what can happen next. A missed carrier cutoff is inconvenient; pretending the review has finished can create a different and more expensive problem.</p>
      <p>If the business cannot proceed, use the supported order cancellation and payment action for the actual state. Canceling the order, reversing an eligible authorization and refunding captured money are not interchangeable. Confirm the result before telling the buyer the money has been returned.</p>
      <p>For Trolleys merchants, bring unclear gateway results or account restrictions to our <Link href="/developers/developer-tools#support-handoff" prefetch={false}>account and integration support</Link> with the correct merchant account and payment references. Trolleys, an Etail Depot service, supports the payment relationship. The merchant’s team controls the stock, access and customer promise that the review is protecting.</p>
      <p>The biggest order of the week may become a valuable relationship. Give it a decision someone can explain, and a release that follows that decision.</p>
    </section>
  </BlogArticlePage>;
}
