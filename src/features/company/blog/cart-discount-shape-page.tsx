import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { cartDiscountShapeArticle } from "./cart-discount-shape-content";

export function CartDiscountShapePage() {
  return <BlogArticlePage article={cartDiscountShapeArticle}>
    <p>“Save $15” and “Save 15%” give the same discount on a $100 basket. A store whose average order is $100 might therefore treat them as interchangeable.</p>
    <p>Its customers do not all place the average order. One buys $60 of merchandise; another buys $200. The fixed offer gives both $15. The percentage offer gives them $9 and $30. An identical saving at the average conceals a different distribution of cost.</p>
    <p>Choosing between those offers is partly a decision about which baskets to subsidize. A discount cap makes that choice more explicit.</p>
    <section id="basket-distribution" aria-labelledby="basket-distribution-title">
      <h2 id="basket-distribution-title">Look on both sides of the average</h2>
      <p>A fixed amount becomes a smaller share of the purchase as the basket grows. In the example, $15 is 25% of a $60 purchase but 7.5% of a $200 purchase. A percentage discount keeps its share while the dollar cost grows with the eligible subtotal.</p>
      <p>That gives each form a different vulnerability. A fixed offer can consume much of the contribution on small qualifying orders. A percentage offer can become expensive on large orders, particularly where the additional products have little margin. Neither form is inherently safer.</p>
      <p>Start with actual basket values and product mix. Reprice recent eligible orders using each proposed offer, then deduct the costs each would incur. Keep the proportion of orders at each value visible instead of replacing the whole file with one average basket.</p>
      <p>This exercise estimates the cost of applying the offer to past behavior. It does not forecast customers’ response. Some may increase a basket to qualify; others may buy exactly what they planned at a lower price. The difference needs observation once the offer is tested.</p>
      <p>Set the minimum spend separately from the discount amount. A higher minimum can make a $15 offer less costly as a share of each order, but it can also exclude the customers you hoped to reach. Make sure the qualifying subtotal means the same thing in your calculation and checkout.</p>
    </section>
    <section id="cap" aria-labelledby="cap-title">
      <h2 id="cap-title">A cap limits the subsidy, not the risk of a loss</h2>
      <p>Consider a third offer: 15% off, with a maximum saving of $20. At $60, it gives the same $9 saving as the uncapped percentage. At $200, it gives $20 instead of $30. Beyond the point where the percentage reaches the cap, adding eligible merchandise does not increase that discount.</p>
      <p>For a hypothetical $200 basket contributing $50 before the offer, a $15 fixed discount leaves $35, an uncapped 15% leaves $20, and the capped offer leaves $30. This comparison holds costs constant to isolate the discount. In practice, recalculate payment fees and other costs that change, and exclude tax collected for authorities.</p>
      <p>The cap preserves $10 relative to the uncapped offer on that basket. It does not guarantee a profitable sale. A different $200 basket contributing only $18 before the offer would lose $2 after a $20 discount under the same assumption that costs do not change.</p>
      <p>Product eligibility therefore remains important. A cap bounds the discount dollars. It cannot repair a promotion applied to products that cannot support those dollars. Review exclusions and combinations alongside the cap, and consider whether a simpler fixed offer would communicate the intended value more clearly.</p>
      <p>Also distinguish a maximum saving from a maximum number of uses. Limiting a coupon to 100 redemptions limits how often it is used. It does not limit the discount on each redemption. Those controls solve different budgeting problems.</p>
    </section>
    <section id="offer-in-cart" aria-labelledby="offer-in-cart-title">
      <h2 id="offer-in-cart-title">The customer should recognize the offer in the total</h2>
      <p>Shopify documents percentage and fixed amount discounts, minimum requirements and usage controls. It also distinguishes a fixed product discount applied once per order from one applied to every eligible item. Confirm the setting you intend; a $15 reduction on each of three items is a different promotion from $15 off the order.</p>
      <p>A proposed dollar cap also needs confirmed support in the actual storefront or discount app. Do not assume that a usage limit implements it. Check eligible baskets below and above the cap, combinations with other offers, removed items and the currency shown to the customer.</p>
      <p>Put a material maximum saving with the offer before payment. A customer with a large basket should not need to discover the cap by investigating a disappointing checkout total. Our <Link href="/company/blog/coupon-field-discounts-shipping-total" prefetch={false}>coupon and total guidance</Link> covers that moment of uncertainty.</p>
      <p>Then judge the offers using contribution after returns and the purchases they actually generate. The <Link href="/company/blog/ecommerce-discounts" prefetch={false}>broader discount calculation</Link> provides that comparison. The choice between dollars, percentages and a cap should follow the baskets you want to serve and the subsidy you can justify, rather than the coincidence of one average order.</p>
    </section>
  </BlogArticlePage>;
}
