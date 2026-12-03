import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { scarceCartReservationArticle } from "./scarce-cart-reservation-content";

export function ScarceCartReservationPage() {
  return <BlogArticlePage article={scarceCartReservationArticle}>
    <p>Two people are buying the last item. One has reached payment. The other has finished typing a delivery address. Each sees the same product in the order summary.</p>
    <p>Only one can receive it. The merchant’s stock policy decides when that becomes clear and how much work the other customer loses.</p>
    <p>A countdown might make the checkout feel decisive. It does not, by itself, reserve anything. Before changing the timer, establish which event the inventory system actually recognizes.</p>
    <section id="when-it-belongs" aria-labelledby="when-it-belongs-title">
      <h2 id="when-it-belongs-title">Decide when the item belongs to an order</h2>
      <p>Adding to a cart, starting checkout, submitting payment and confirming a paid order are different events. A store that reserves at the first event can keep stock away from other buyers while someone is merely browsing. A store that waits until later can let a customer complete several steps before learning that the item has gone.</p>
      <p>The platform may already define that behavior. Shopify documents inventory checks during checkout and says inventory is held when the customer submits payment information, rather than simply when the product enters the cart. WooCommerce’s stock holds depend on checkout and order state; its Hold stock setting can release inventory when eligible Pending payment orders are canceled after the configured interval. Extensions and payment flows need checking against the actual installation.</p>
      <p>Describe the behavior the store has. “In your cart” is not the same as “Reserved for you.” If there is a supported reservation, identify what ends it. If there is none at that stage, avoid artwork or wording that implies the customer has secured the last unit.</p>
    </section>
    <section id="hold-length" aria-labelledby="hold-length-title">
      <h2 id="hold-length-title">The longest hold is not necessarily the fairest one</h2>
      <p>A longer hold gives an active buyer time to finish. It also keeps the item unavailable if that buyer leaves. A shorter hold releases stock sooner but may interrupt someone correcting an address or completing a genuine payment verification.</p>
      <p>Look at those groups separately. How long do completed purchases need from the reservation event? Which payment methods take longer to produce a result? How much scarce stock is tied up in orders that never finish? The median completion time alone cannot answer what happens to customers who need more time.</p>
      <p>Nor should the timer reset endlessly because the browser refreshes. That could let one unfinished purchase occupy stock throughout a busy sale. Ask the platform team how it handles extensions, multiple tabs and repeated attempts before publishing a promise the store cannot enforce.</p>
      <p>Time limits also need accessibility review. W3C’s guidance provides ways to turn off, adjust or extend applicable content time limits, alongside defined exceptions. Scarcity does not automatically settle which rule applies. The web team should review the actual activity and provide a usable warning or extension where required and supported.</p>
      <p>The result should be a defensible policy for this store, not a copied ten-minute countdown. State the actual limit clearly and preserve permitted unfinished work if it ends. Our <Link href="/company/blog/checkout-session-expiry-recovery" prefetch={false}>checkout expiry article</Link> covers that return path.</p>
    </section>
    <section id="last-item" aria-labelledby="last-item-title">
      <h2 id="last-item-title">Follow the last item through the payment result</h2>
      <p>Before payment submission, an unavailable item should lead to an explicit choice. Keep the remaining basket where possible. Offer an available alternative or remove the item with the customer’s knowledge, then recalculate delivery, discounts and the final amount. A substitution is a new choice, not a silent stock correction.</p>
      <p>After submission, the system needs to establish what happened to the original payment. A timeout or canceled local order does not prove that the provider declined the charge. Do not invite another purchase or assume the stock can be sold again merely because the browser stopped waiting.</p>
      <p>Have the team <Link href="/company/blog/last-item-simultaneous-checkout-payments" prefetch={false}>test two competing orders for the last unit</Link>, an abandoned reservation, a confirmed decline and a payment result that arrives late. The purpose is to see how stock allocation and the payment record reach one consistent outcome. If the store has accepted money for an item it cannot supply, someone must own the customer remedy and the supported payment action.</p>
      <p>For Trolleys merchants, the <Link href="/developers/testing" prefetch={false}>payment testing guidance</Link> covers verifying results across the store and gateway. The inventory policy still belongs to the merchant’s ecommerce system. A successful charge does not prove there is a product left to send.</p>
      <p>The best hold is long enough to support the purchase and bounded enough to release genuinely abandoned stock. More importantly, its ending should leave the customer with an answer about both the item and the payment.</p>
    </section>
  </BlogArticlePage>;
}
