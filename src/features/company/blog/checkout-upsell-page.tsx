import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { checkoutUpsellArticle } from "./checkout-upsell-content";
import s from "./blog.module.css";

const comparison = [
  ["Checkout starts", "1,000", "1,000"],
  ["Completed orders", "100", "94"],
  ["Extra items sold", "0", "30"],
  ["Average order value", "$80.00", "$83.83"],
  ["Total contribution", "$2,400", "$2,376"],
];

export function CheckoutUpsellPage() {
  return <BlogArticlePage article={checkoutUpsellArticle}>
    <p>A customer has chosen a product, entered a delivery address and reached the point of paying. The store asks one more question: would you like something else?</p>
    <p>Sometimes that is useful. A compatible accessory saves another search; a larger pack may suit the purchase better. But the offer also asks for attention at a moment when the customer was ready to finish.</p>
    <p>An upsell report usually makes the extra sales easy to see. The original purchases that never completed are harder to attribute. A sound decision needs both in view, whether the offer is a product upgrade or an additional item.</p>

    <section id="whole-checkout" aria-labelledby="whole-checkout-title">
      <h2 id="whole-checkout-title">Count the original orders, too</h2>
      <p>Consider a hypothetical comparison between two groups of 1,000 checkout starts. In the first group, 100 customers finish an $80 purchase. Each order leaves $24 after product, delivery, packing and payment costs. The group contributes $2,400 toward overhead and profit.</p>
      <p>The second group sees an optional $12 addition before payment. This time, 94 original purchases finish, and 30 of those orders include the extra item. Each addition contributes $4 after its product, fulfillment, payment and variable app costs.</p>
      <p>The extra items contribute $120. The 94 original baskets contribute $2,256. Together, that is $2,376: $24 less than the group without the offer, even though average order value has risen.</p>
      <table className={s.comparison}>
        <caption>Hypothetical checkout comparison in USD</caption>
        <thead><tr><th scope="col">Measure</th><th scope="col">Without the offer</th><th scope="col">With the offer</th></tr></thead>
        <tbody>{comparison.map(([label, without, withOffer]) => <tr key={label}>
          <th scope="row">{label}</th>
          <td><span className={s.comparisonLabel} aria-hidden="true">Without the offer</span>{without}</td>
          <td><span className={s.comparisonLabel} aria-hidden="true">With the offer</span>{withOffer}</td>
        </tr>)}</tbody>
      </table>
      <p>These are invented figures to explain the calculation, not merchant results or Trolleys rates. The comparison assumes identical delivery terms and no returns, and excludes tax collected for authorities. The higher average is $7,880 of product sales divided by 94 completed orders, rounded to cents.</p>
      <p>The useful boundary is easy to miss. At $24 per original order, the $120 of extra contribution covers five fewer purchases. Six fewer leaves the store behind. If all 100 original orders had completed and 30 included the addition, contribution would have increased to $2,520.</p>
      <p>This is why the offer deserves a measure that includes everyone assigned to it: total contribution divided by eligible checkout starts. Here, that is $2.40 without the offer and $2.376 with it. Counting only the customers who accepted removes the rest of the checkout experience from the decision.</p>
      <p>The arithmetic alone does not establish why six fewer purchases completed. Ordinary variation, different traffic or an unrelated payment problem could produce that difference. The calculation shows what to measure. Establishing whether the offer helped requires a fair comparison.</p>
    </section>

    <section id="fair-comparison" aria-labelledby="fair-comparison-title">
      <h2 id="fair-comparison-title">Give the offer a fair test</h2>
      <p>Where your storefront supports testing, assign comparable eligible visitors randomly to the existing checkout or the version with the offer. Keep a visitor’s assignment consistent. Count from the same point before the offer could affect progress, including people who leave before it loads. Comparing yesterday with today makes traffic and timing part of the experiment.</p>
      <p>Decide in advance how long to run it and what size of improvement would matter commercially. A small store may need more time to distinguish a useful effect from ordinary variation. A 1,000-start illustration is not a recommended sample size, and a difference between two totals is not, by itself, proof.</p>
      <p>Keep offer views, acceptances, checkout starts and completed orders distinct. If you use Google Analytics, its ecommerce documentation separates checkout events from purchases and explains how to associate refunds with transactions. Check the analytics against actual order and payment records. A click on an offer or a payment button is not enough to count a paid order.</p>
      <p>Use your own costs when the orders arrive. Allow the same follow-up period for returns and refunds in both groups. An extra product may need another parcel, carry a discount or generate a return. Deduct those effects, along with any incremental fixed app or campaign costs for the test period, before deciding whether to keep the offer. The <Link href="/company/blog/heavy-carts-free-shipping-costs" prefetch={false}>cost of a second shipment</Link> can consume a seemingly healthy product margin.</p>
      <p>Then watch someone decline the suggestion. Can they continue immediately, with their basket and entered details intact? On a phone, does the offer cover the payment button? Does a wallet payment still show the correct final amount? Baymard’s checkout research identifies intrusive cross-sells and promotions that interrupt progress as areas to examine. That is a reason to inspect the experience, not evidence that every suggestion is harmful.</p>
      <p>For a Trolleys merchant, the web team should include the changed checkout in <Link href="/developers/testing" prefetch={false}>payment testing</Link>. Try accepting and declining the offer, removing the added item and checking the final amount in the order and gateway records. Use the supported storefront and gateway integration. An upsell should not require an improvised payment flow.</p>
      <p>A relevant suggestion can help the customer buy well and help the merchant earn more. Let it earn its place on those terms. The number worth taking into the next trading meeting is what the whole checkout contributed, with the original purchases still in the picture.</p>
    </section>
  </BlogArticlePage>;
}
