import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { freeGiftCostArticle } from "./free-gift-cost-content";

export function FreeGiftCostPage() {
  return <BlogArticlePage article={freeGiftCostArticle}>
    <p>The supplier offers a small product that could become a free gift with purchase. It costs little, looks generous and fits the brand. The marketing proposal compares its cost with the value of an extra order.</p>
    <p>There is a missing group in that comparison: the customers who would have placed their orders anyway. They receive the gift, too.</p>
    <p>A gift offer has to pay for the whole promise. Its cost follows every qualifying order, while its benefit depends on the purchases or customer behavior it changes.</p>
    <section id="whole-promise" aria-labelledby="whole-promise-title">
      <h2 id="whole-promise-title">The existing customers also receive the gift</h2>
      <p>Imagine a promotion with 200 orders that would otherwise have qualified. Assume each order leaves $18 after its ordinary variable costs, and adding the gift costs $4 in product, handling and extra delivery costs. Those are invented USD figures for the comparison, not a forecast.</p>
      <p>The first $800 of gift cost goes to the 200 purchases the store would already have made. If the offer brings 40 genuinely additional orders with the same economics, those orders contribute $720 before their own gifts. Their gifts cost another $160. The extra $720 has to cover $960 of total gift costs, leaving the store $240 behind.</p>
      <p>Under these simplified assumptions, each additional order contributes $14 after its gift. It takes 58 additional orders to cover the $800 spent on the original group. That calculation assumes no displaced purchases, returns or extra campaign overhead, and excludes tax collected for authorities. Real results need those effects as well.</p>
      <p>The difficult word is “additional.” A redemption count cannot tell you which orders would have happened without the offer. A customer may buy early, move a planned purchase from another channel or accept a gift without changing anything. Use a comparable group where feasible and allow time for the next normal purchase before assigning value to repeat business.</p>
      <p>There can be another legitimate purpose. A gift may introduce customers to a new product or thank an existing group. Set a budget and a measure appropriate to that purpose. Calling every gift an acquisition cost obscures whether it acquired anyone.</p>
    </section>
    <section id="gift-delivery" aria-labelledby="gift-delivery-title">
      <h2 id="gift-delivery-title">Cost the gift as something you have to deliver</h2>
      <p>The supplier price is only the beginning. Someone must receive the stock, keep it available, select the right item and include it in the parcel. A glass sample may require protection. A bulky gift may change the carton. Stock in a different location may require another shipment. The <Link href="/company/blog/heavy-carts-free-shipping-costs" prefetch={false}>cost of changing the shipment</Link> deserves attention even when the item itself is inexpensive.</p>
      <p>Do a packing trial with the common qualifying basket. Ask what changes when the customer already has a full carton, or when a gift is missing from an order. A replacement shipment can cost much more than the original gift. Use observed incidents when evaluating the campaign instead of inventing a reassuringly small allowance.</p>
      <p>Stock already on the shelf also needs careful treatment. Its original purchase cost may be committed, so giving it away might require less new cash than buying a fresh gift. It still has a possible use: sale, another promotion or liquidation. Compare those realistic alternatives. Neither the printed retail price nor a claim that old stock is “free” is a reliable value by itself.</p>
      <p>The offer also needs to work as advertised. Shopify’s native Buy X get Y documentation says the customer must add the qualifying items and the gift to the cart; the gift is not inserted automatically by that discount alone. If the banner promises an automatic gift, confirm that the actual storefront delivers that experience. Do not assume a zero price creates the missing order item.</p>
      <p>Choose the limit deliberately: one gift per order is different from one for every qualifying unit. Set expectations for availability and show material conditions before payment. Plan what staff should do when the promised item runs out. A substitution may change both the customer’s reason for buying and your cost.</p>
      <p>The payment amount alone will not show a zero price item. Keep the gift in the fulfillment record and connect that order to its payment reference. Our <Link href="/company/blog/ecommerce-payment-processing" prefetch={false}>ecommerce payment processing guide</Link> explains why payment and order records need to agree without treating a successful charge as completed fulfillment.</p>
      <p>A generous offer can be worthwhile. The useful discipline is to budget the generosity across everyone who receives it, then look for evidence of the benefit you intended to create.</p>
    </section>
  </BlogArticlePage>;
}
