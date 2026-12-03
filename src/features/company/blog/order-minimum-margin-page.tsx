import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { orderMinimumMarginArticle } from "./order-minimum-margin-content";

export function OrderMinimumMarginPage() {
  return <BlogArticlePage article={orderMinimumMarginArticle}>
    <p>A regular customer needs one refill. The store now requires a larger order, so the customer adds another item, waits until next month or buys somewhere else. All three responses can raise the average value of the orders the store still receives.</p>
    <p>That makes average order value an incomplete verdict on an order minimum. The merchant needs to know what happened to the customers whose intended purchases no longer qualified.</p>
    <p>This is a storewide purchasing rule, applied regardless of payment method. A minimum that applies only to a particular card payment is a separate acceptance question.</p>
    <section id="minimum-purpose" aria-labelledby="minimum-purpose-title">
      <h2 id="minimum-purpose-title">Identify the cost the minimum should solve</h2>
      <p>Small orders may carry a packing, handling and delivery cost that changes little with their value. But the smallest basket is not necessarily the least attractive. A light, simple replenishment order may leave more than a larger basket of discounted products.</p>
      <p>Take recent orders below the proposed threshold and calculate what each retained after product and variable order costs. Include any delivery charge collected, and exclude tax collected for authorities. Separate a genuinely negative contribution from an order that contributes something but falls short of the return you want.</p>
      <p>That distinction changes the decision. Removing an order that loses money can improve the immediate result. Removing a positive contribution gives up money that was available for overhead and profit, unless capacity is better used elsewhere.</p>
      <p>A minimum can also make customers combine purchases into fewer shipments. That is a possible operating benefit, but it needs to happen in the records. A larger order today followed by a longer gap before the next purchase may simply bring future sales forward.</p>
    </section>
    <section id="missing-orders" aria-labelledby="missing-orders-title">
      <h2 id="missing-orders-title">Give the missing orders a place in the comparison</h2>
      <p>Imagine 100 purchases that would each have been $18, leaving $3 per order after their variable costs. Together they would produce $1,800 of revenue and $300 of contribution. These are hypothetical USD amounts, not observed merchant results.</p>
      <p>Now suppose a $25 minimum causes 60 customers to place $26 orders. Each larger order contributes $5. The other 40 make no purchase during the period. Revenue falls to $1,560, while contribution stays at $300.</p>
      <p>The business fulfills fewer orders for the same contribution. That may be worthwhile if it releases scarce working time. It is not an increase in contribution, and it says nothing yet about whether those 40 customers return.</p>
      <p>If only 50 customers place the larger order, contribution falls to $250. Under these assumptions, 60 completed orders is the point needed to preserve the original $300. The threshold’s success depends on the number and economics of the purchases that remain, not on the new $26 average.</p>
      <p>Actual customers will not all respond identically. Some add a profitable item; others add the cheapest eligible product. Some were about to buy enough anyway. Compare groups exposed to the rule from before it can affect their behavior, and follow repeat purchasing over a normal buying cycle. Use a fair test where your storefront and traffic permit it; a busier season is not proof that the minimum worked.</p>
    </section>
    <section id="rule-design" aria-labelledby="rule-design-title">
      <h2 id="rule-design-title">Make the rule fit the way people buy</h2>
      <p>A single threshold may be too blunt for a store with both low cost refills and bulky products. Consider whether a different pack size, clearer delivery charge or practical collection option addresses the expensive part of serving the order. These alternatives have costs and limitations of their own. The useful choice is the one customers can understand and the operation can support.</p>
      <p>State what counts toward the minimum before customers invest time in checkout. Define how discounts, excluded products and delivery charges affect it. A discount qualification threshold is not the same as a rule that blocks the entire purchase.</p>
      <p>Shopify, for example, documents cart and checkout validation that can prevent completion when business rules are not met. The merchant’s actual implementation still needs review. A message beside the cart total does not establish that every route into checkout applies the intended rule.</p>
      <p>For a Trolleys merchant, ask the web team to include orders just below, at and above the threshold in <Link href="/developers/testing" prefetch={false}>checkout payment testing</Link>. Include a discount, a removed item and an enabled wallet route. Customers should see the same rule and correct final amount throughout the journey.</p>
      <p>Keep the review grounded in the <Link href="/company/blog/how-smaller-orders-change-processing-costs" prefetch={false}>work of serving smaller orders</Link>. A minimum is useful when it improves that work’s return without losing more valuable demand than it creates. The customers who leave are part of that calculation, even though they never appear in the new average order value.</p>
    </section>
  </BlogArticlePage>;
}
