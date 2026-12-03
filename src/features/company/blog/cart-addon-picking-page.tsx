import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { cartAddonPickingArticle } from "./cart-addon-picking-content";

export function CartAddonPickingPage() {
  return <BlogArticlePage article={cartAddonPickingArticle}>
    <p>The accessory looks ideal beside the main product. It is inexpensive, useful and easy to add to the basket. The warehouse team has a less enthusiastic view: it lives at the other end of the building, comes in several similar versions and needs a separate check before packing.</p>
    <p>Both views can be right. A recommendation can make sense to the customer while leaving very little for the merchant once someone has found, checked and packed it.</p>
    <p>Before making that accessory the default suggestion, follow one ordinary order through fulfillment. The important difference may be a few minutes that never appear on the product margin report.</p>
    <section id="additional-work" aria-labelledby="additional-work-title">
      <h2 id="additional-work-title">Price the work the extra item creates</h2>
      <p>Begin with the selling price after any discount. Subtract the item’s product cost and the additional payment, packaging and delivery costs it creates. Then identify the extra labor: walking to another location, confirming compatibility, scanning a separate item or adding protection.</p>
      <p>Consider an invented example in USD. An $8 accessory costs $3 to buy. Its additional payment and packaging costs are $0.60, with no increase in the carrier charge. Before picking labor, it leaves $4.40.</p>
      <p>Suppose the store uses $24 per working hour as its planning cost for fulfillment labor. That is an assumption, not a wage benchmark. A two minute additional pick costs $0.80 on that basis, leaving $3.60. A seven minute process costs $2.80, leaving $1.60. The item and selling price are identical. The work is different.</p>
      <p>These figures exclude returns, tax collected for authorities and fixed overhead. They also assume the accessory is included in the original payment. Do not assign it another fixed transaction charge unless another charging event actually occurs under your agreement.</p>
      <p>Separate a planning allowance from an immediate cash saving. A salaried employee may receive the same pay whether this order takes two minutes or seven. Counting their time still helps compare uses of limited capacity. It does not mean removing the accessory would instantly reduce payroll.</p>
    </section>
    <section id="busy-period" aria-labelledby="busy-period-title">
      <h2 id="busy-period-title">A profitable pick can still crowd out better work</h2>
      <p>On a quiet morning, the additional task may fit comfortably into the shift. Near the carrier cutoff, the same task can compete with orders that need to leave today. The decision then includes what the team could otherwise finish.</p>
      <p>At seven minutes each, 30 accessory picks occupy three and a half hours. Under the example’s assumptions, they leave $48 after the planning labor allowance. That is not automatically a poor result. It is a reason to ask whether those hours are available and whether the offer requires overtime or delays other paid orders.</p>
      <p>Time several real examples rather than the quickest demonstration. Include a missing shelf label, a nearly empty bin and an order containing several versions of the main product. Keep unusual failures visible without treating every worst case as normal.</p>
      <p>Shopify’s fulfillment guidance includes order review, packaging and carrier handoff in fulfillment time. That wider view is useful here: measuring only the moment an item is lifted from a shelf misses the work surrounding it.</p>
      <p>The answer may be to improve the pick. Move a suitable accessory nearer the main product, simplify the offered variants or prepare a compatible set in advance. Check the cost of preparing and replenishing that set, too. Work moved to an earlier shift has not disappeared.</p>
    </section>
    <section id="recommendation" aria-labelledby="recommendation-title">
      <h2 id="recommendation-title">Recommend the item the operation can support</h2>
      <p>Compare a small number of genuinely useful additions. A slightly lower margin item that is easy to identify and fits the existing pack may leave more than a higher margin item requiring special attention. Compatibility and customer usefulness still come first. An easy pick that the buyer does not need is a weak recommendation.</p>
      <p>Review returns and picking mistakes after the offer starts. If the wrong version is often selected, a better product explanation may help more than a lower price. If errors happen at the shelf, changing the checkout wording will not fix them.</p>
      <p>Keep this review connected to the <Link href="/company/blog/checkout-upsell-contribution" prefetch={false}>effect of the offer on the whole checkout</Link>. A strong contribution from accepted additions does not establish that the suggestion improves the overall result. The original purchases still matter.</p>
      <p>For a Trolleys merchant, include the changed basket in the web team’s <Link href="/developers/testing" prefetch={false}>payment checks</Link>. Adding, removing or changing the accessory should leave the order and approved payment amount in agreement. The warehouse calculation belongs beside those records.</p>
      <p>The best cart addition does more than raise the total. It helps the buyer finish a useful purchase and gives the team work worth doing.</p>
    </section>
  </BlogArticlePage>;
}
