import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { giftOrderPrivacyArticle } from "./gift-order-privacy-content";

export function GiftOrderPrivacyPage() {
  return <BlogArticlePage article={giftOrderPrivacyArticle}>
    <p>A buyer sends a birthday present to someone in another city. The parcel goes to the right address, but the order confirmation goes there too, complete with the price. The purchase worked. The surprise did not.</p>
    <p>A gift creates several roles inside one order: the person paying, the person receiving, and sometimes another person arranging delivery. A checkout that treats them as one customer can collect perfectly valid details and use them in the wrong place.</p>
    <p>The gift option therefore needs a promise the whole business can keep. A checkbox and a wrapping charge are only its visible beginning.</p>
    <section id="different-people" aria-labelledby="different-people-title">
      <h2 id="different-people-title">Let each detail keep its purpose</h2>
      <p>The shipping name identifies who should receive the parcel. The delivery address tells the carrier where to take it. Billing details belong to the payment account where required. A delivery phone number may reach the recipient, while the purchase receipt may need to reach the buyer. Asking for “your details” throughout the form leaves the shopper to untangle those roles.</p>
      <p>Use wording that answers the immediate question: who is this field about, and what will happen with it? If a recipient will receive a delivery message, say so before asking for their number or email. Do not silently make that person the account holder or send them the buyer’s purchase history.</p>
      <p>Keep the billing address correct for the payment. Where address verification is performed, submitted billing address details are compared with the card issuer’s record. Substituting a gift recipient’s address can create a mismatch. Our <Link href="/company/blog/billing-address" prefetch={false}>billing address article</Link> explains why differing delivery and billing addresses need interpretation.</p>
      <p>A saved wallet can make this distinction easy to miss. Its familiar address may be the buyer’s home, while this purchase is for someone else. Let the customer verify the destination and the contact receiving each message before committing. A gift choice should survive the wallet route as well as ordinary card entry.</p>
    </section>
    <section id="price-travels" aria-labelledby="price-travels-title">
      <h2 id="price-travels-title">Follow the price beyond the packing slip</h2>
      <p>Removing a price label is useful, but the amount can travel through other channels: a printed invoice, an automatic receipt, a shipping notification or an order link inside that notification. A parcel sent by a separate fulfillment partner may also use a different document template.</p>
      <p>Shopify’s order document tools distinguish invoices, packing slips and pick lists. Its packing slip reference separately exposes customer, billing and shipping information. That distinction is useful when deciding what belongs in the recipient’s parcel. It does not prove what a customized template, app or warehouse will actually print.</p>
      <p>Read the output for a real gift configuration. Check the parcel documents and the messages addressed to both people, including the destinations of their links. The buyer still needs an accurate receipt. Removing prices from their copy would solve the wrong problem.</p>
      <p>Keep the promise appropriately narrow. A store can offer a gift packing slip without promising that no price will ever be discoverable. Required shipping or customs documents, for example, need their proper information. Confirm the requirements for the shipment rather than deleting values to preserve the surprise. State any material limitation before the buyer pays for the gift service.</p>
    </section>
    <section id="after-delivery" aria-labelledby="after-delivery-title">
      <h2 id="after-delivery-title">Decide how the recipient gets help</h2>
      <p>A recipient may need another size without wanting to ask the giver what it cost. Decide whether the store offers a gift exchange, who can request it and what information they need. Give them a useful reference without unnecessarily exposing the buyer’s personal details or payment information.</p>
      <p>A gift return also needs a clear money destination. Receiving the item does not automatically entitle someone to redirect a card refund to a different account. For a Trolleys payment, find the original transaction in the correct store’s Cybersource account and check the permitted refund action, including earlier refunds or an open dispute. The <Link href="/services/refunds" prefetch={false}>refund guidance</Link> follows that payment adjustment. Explain the store’s separate gift exchange arrangement to the recipient.</p>
      <p>The commercial value lies in confidence. The buyer wants to know the right person will receive the right item, with the intended message and without avoidable embarrassment. Good gift checkout carries that intention all the way into the box.</p>
    </section>
  </BlogArticlePage>;
}
