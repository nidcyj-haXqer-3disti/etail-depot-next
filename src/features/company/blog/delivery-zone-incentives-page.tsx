import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { deliveryZoneIncentivesArticle } from "./delivery-zone-incentives-content";

export function DeliveryZoneIncentivesPage() {
  return <BlogArticlePage article={deliveryZoneIncentivesArticle}>
    <p>Two customers buy the same products at the same price. Both qualify for free delivery. One parcel costs the store much more to send.</p>
    <p>A single average shipping cost makes those orders look alike in the promotion report. A rule that excludes every expensive destination makes the opposite mistake: it assumes the delivery bill tells the whole story about the customer.</p>
    <p>The useful question sits between those responses. What does the order contribute after serving that destination, and how much of that contribution is the proposed incentive giving away?</p>

    <section id="two-costs" aria-labelledby="two-costs-title">
      <h2 id="two-costs-title">The delivery cost and the offer cost are different</h2>
      <p>Consider an illustrative $90 merchandise order. The goods cost $54, and packing and payment costs total $4. Delivery costs $8 to one destination and $18 to another. Assume the store normally charges the customer $6 for either delivery.</p>
      <p>The first order leaves $30 after those variable costs: $96 received less $66 spent. The second leaves $20: the same $96 received less $76 spent. These figures exclude tax collected for authorities, returns and additional campaign spending. They are invented examples, not carrier quotations or Trolleys pricing.</p>
      <p>Waiving the $6 delivery charge leaves $24 on the first order and $14 on the second. Both lose $6 compared with the same purchase under the existing offer. The expensive route already had a larger delivery subsidy before the promotion began.</p>
      <p>This distinction prevents a costly misunderstanding. Calling the entire $18 carrier bill the new promotion cost exaggerates the change for an order that would otherwise have paid $6 shipping. Ignoring that $18 when judging the resulting order exaggerates what the business earns. Keep both calculations.</p>
      <p>The example holds the other costs constant to isolate the shipping choice. Recalculate payment fees if the charged amount changes. If the incentive changes the products, parcel count or service, those costs change too. Our <Link href="/company/blog/free-shipping-threshold-margin" prefetch={false}>threshold analysis</Link> follows the extra goods needed to fund an offer.</p>
      <p>A distant order that would otherwise not happen might contribute a useful $14. An existing distant customer who would have bought anyway now leaves $6 less. The destination identifies a cost difference; it cannot establish which purchase the offer caused.</p>
    </section>

    <section id="choose-the-policy" aria-labelledby="choose-the-policy-title">
      <h2 id="choose-the-policy-title">Decide what the business is willing to fund</h2>
      <p>A uniform promise can be a deliberate commercial choice. Perhaps one simple offer is easier to explain, or serving a wider area matters to the business. The contribution from cheaper deliveries may support that choice. Make the transfer visible in the budget instead of treating every order as equally rewarding.</p>
      <p>Start with the destinations and basket types you actually serve. Compare the delivery service promised, packed order cost and contribution left in each group. A regional average that mixes small accessories with bulky furniture is little more useful than a national one. Use billed delivery costs when available, including later adjustments.</p>
      <p>Then choose the offer the store can explain and maintain. A higher regional minimum might work if plausible additional purchases earn enough. A reduced delivery charge might be more realistic where a completely free service would consume too much contribution. A different service may help where the customer can accept its actual timing. None is automatically the right answer.</p>
      <p>Raising a minimum without examining the products added can make the parcel more expensive again. Equally, withholding an incentive from an entire region may give up worthwhile orders. Compare the resulting contribution and customer response, rather than making either blanket promise the default.</p>
      <p>Review the policy within destination groups as well as across the whole store. If more orders come from expensive routes, total shipping cost can rise even when the offer performs as intended within each group. Separate that change in order mix from a change in the cost of serving the same basket.</p>
    </section>

    <section id="before-the-address" aria-labelledby="before-the-address-title">
      <h2 id="before-the-address-title">The promise starts before you know the address</h2>
      <p>The cart may invite another purchase before it knows where the parcel is going. If the offer varies by destination, an unconditional free delivery message is premature. State the relevant area alongside the offer, and confirm eligibility when the customer supplies the address.</p>
      <p>Shopify documents rates that depend on shipping zones and order conditions; applicable checkout rates appear after a delivery address is entered. WooCommerce adds free shipping as a method within a shipping zone. These are platform examples, not confirmation that a particular store’s apps and settings agree.</p>
      <p>Test an address inside each offered area, a boundary address and an excluded destination. Change the address after the basket qualifies. The customer should see the revised delivery choice and total before paying, with a clear explanation of any lost benefit.</p>
      <p>For a Trolleys merchant, include those changing totals in the web team’s <Link href="/developers/testing" prefetch={false}>payment testing</Link>. The storefront owns the offer; the payment request must carry the final agreed amount.</p>
      <p>A distant customer does not need to understand your subsidy calculation. They need an offer you can honor. The business needs to know what honoring it leaves behind.</p>
    </section>
  </BlogArticlePage>;
}
