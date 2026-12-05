import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { heavyCartShippingArticle } from "./heavy-cart-shipping-content";

export function HeavyCartShippingPage() {
  return <BlogArticlePage article={heavyCartShippingArticle}>
    <p>A customer adds a refill bottle to a basket that would otherwise fit in one parcel. On the website, the change is a line of text and a higher total. At the packing bench, it may mean a different carton, more protection or a second parcel.</p>
    <p>The customer still sees “free shipping.” The merchant is now paying to deliver a different shipment.</p>
    <p>Our <Link href="/company/blog/free-shipping-threshold-margin" prefetch={false}>free shipping threshold article</Link> asks whether extra sales cover the delivery charge a store gives up. This is the problem that can follow even when the original order was large enough: the delivery cost itself jumps.</p>

    <section id="another-parcel" aria-labelledby="another-parcel-title">
      <h2 id="another-parcel-title">One more item, a different shipment</h2>
      <p>Consider a hypothetical $90 order that already qualifies for free delivery. Product cost is $54, the carrier charge is $8, and packing and payment costs total $4. The order leaves $24 to cover overhead and profit. These are illustrative costs, not carrier quotes or Trolleys rates; tax collected for authorities and returns are excluded.</p>
      <p>The customer adds an $18 item. Suppose the original carton is full and the store’s packing requirements mean sending the addition separately. The change adds:</p>
      <ul>
        <li><strong>$10</strong> for the product itself.</li>
        <li><strong>$9</strong> in additional carrier charges.</li>
        <li><strong>$1</strong> in additional packing and payment costs.</li>
      </ul>
      <p>The extra $18 of sales creates $20 of costs. The $108 order now contributes $22, compared with $24 before the addition. The order is still making a positive contribution. The last item has made that contribution smaller.</p>
      <p>If the same item could travel safely in the original parcel without increasing the carrier charge, it would add $7 under the other stated assumptions. What changed was the shipment, not the price or product margin. That is why the packing decision belongs in the offer’s economics.</p>
      <p>A second parcel is the obvious case. A larger single box can also change the bill. UPS explains that dimensional weight can matter when a package is large relative to its weight, and that handling requirements can create additional charges. Use the rules and rates for your actual service. A heavier basket does not produce the same cost increase on every route.</p>
    </section>

    <section id="packing-change" aria-labelledby="packing-change-title">
      <h2 id="packing-change-title">Find the point where packing changes</h2>
      <p>A storewide average shipping cost smooths out precisely the event you need to see. Orders that fit comfortably in one box can conceal the few combinations that need another. The useful question is what happens at that boundary.</p>
      <p>Take a common order and pack it as the team actually would. Add one of the products your cart recommends. Record whether the carton, protection, packed weight or parcel count changes. Price both versions for representative destinations using the service you promise customers. Keep product weights separate from the weight and dimensions of the packed shipment.</p>
      <p>Do the same for items that cannot travel together under your packing requirements and for stock held at another fulfillment location. Two individually inexpensive products can become an expensive order when they leave different places.</p>
      <p>The checkout’s shipping amount is not proof of the number of carrier charges. Shopify documents a case where orders fulfilled from multiple locations in the same location group receive one flat shipping charge. Other profile arrangements can combine rates. The amount a customer sees and the cost of dispatching the order answer different questions.</p>
      <p>The result of this exercise should be a small set of known trouble spots: this combination needs another parcel; this item changes the carton; this destination makes the promotion uneconomic. Those findings are more useful than declaring every heavy product unsuitable for free shipping.</p>
    </section>

    <section id="the-offer" aria-labelledby="the-offer-title">
      <h2 id="the-offer-title">Fix the offer before the customer pays</h2>
      <p>Start with changes that preserve the order’s value. A different recommended item may fit the existing parcel. Packaging designed for a common bundle may avoid a second box without sacrificing protection. A promotion limited to products and destinations you have priced may be more dependable than a blanket promise.</p>
      <p>Raising the spending minimum alone may not solve the problem. A customer can reach a higher minimum with more of the same costly products. Decide which baskets the offer can support before choosing the number for the banner.</p>
      <p>Make any delivery exclusions, charges and service limits clear before payment, then test the actual basket in checkout. A packing discovery after the order is paid should prompt a review of the offer and a customer conversation where needed. It should not silently become an extra charge.</p>
      <p>After dispatch, compare the quoted delivery cost with the carrier’s billed amount. UPS notes that inaccurate shipment details can lead to correction charges after delivery. Connect those adjustments to the original order so the next promotion uses the cost you paid, not just the label price you expected.</p>
      <p>Keep the payment side equally traceable. Trolleys merchants can match the store’s Cybersource payment reference with activity for its assigned MID in Back Office. The <Link href="/services/reconciliation" prefetch={false}>reconciliation page</Link> explains how to compare those records. Bring in fulfillment invoices separately when assessing the order’s contribution. Matching payment totals will not reveal the cost of that second parcel.</p>
      <p>The most useful warning may be sitting on the packing bench: the ordinary carton no longer closes. Before celebrating the bigger basket, find out what that extra item has asked the business to deliver.</p>
    </section>
  </BlogArticlePage>;
}
