import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { freeShippingThresholdArticle } from "./free-shipping-threshold-content";
import s from "./blog.module.css";

const orders = [
  ["Product sales", "$60.00", "$75.00"],
  ["Shipping collected", "$6.00", "$0.00"],
  ["Product cost", "$36.00", "$45.00"],
  ["Carrier charge", "$8.00", "$8.00"],
  ["Packing and payment costs", "$3.00", "$3.50"],
  ["Contribution left", "$19.00", "$18.50"],
] as const;

export function FreeShippingThresholdPage() {
  return <BlogArticlePage article={freeShippingThresholdArticle}>
    <p>“Spend another $15 for free shipping” is a persuasive little sentence. It gives the customer a reason to keep shopping and the merchant an apparently measurable win: the order value rises.</p>
    <p>The awkward question arrives later, when someone compares the order with the carrier invoice. Did the extra purchase pay for the offer, or did the store sell more work at a lower contribution?</p>

    <section id="the-order" aria-labelledby="the-order-title">
      <h2 id="the-order-title">Where the extra money went</h2>
      <p>Consider a hypothetical store offering free shipping at $75. A customer with $60 of products adds a $15 item to qualify. The figures below are illustrative order costs, not Trolleys pricing or carrier quotes. Sales tax collected for authorities is excluded, and neither order has a return.</p>
      <table className={s.comparison}>
        <caption>Two possible orders from the same shopping visit</caption>
        <thead><tr><th scope="col">Order amount or cost</th><th scope="col">Original basket</th><th scope="col">Free shipping basket</th></tr></thead>
        <tbody>{orders.map(([label, original, expanded]) => <tr key={label}>
          <th scope="row">{label}</th>
          <td><span className={s.comparisonLabel} aria-hidden="true">Original basket</span>{original}</td>
          <td><span className={s.comparisonLabel} aria-hidden="true">Free shipping basket</span>{expanded}</td>
        </tr>)}</tbody>
      </table>
      <p>For the first order, $66 collected minus $47 of costs leaves $19. For the second, $75 minus $56.50 leaves $18.50. Product sales rose 25%, but the order left 50 cents less to cover overhead and profit. That remainder is <Link href="/company/blog/contribution-margin" prefetch={false}>contribution</Link>, not the store’s final net profit.</p>
      <p>The added product earned $6 before packing and payment costs: $15 of sales less $9 of product cost. All $6 replaced the shipping charge the customer no longer paid. The extra 50 cents of costs then put the larger order behind.</p>
      <p>Nothing in that calculation says the customer would definitely have completed the smaller order. It isolates the cost of the incentive. If free shipping persuaded someone who would otherwise have left, $18.50 could be a useful contribution from a purchase the store would not have received. Those are different explanations for the same sales result.</p>
    </section>

    <section id="the-threshold" aria-labelledby="the-threshold-title">
      <h2 id="the-threshold-title">The basket behind the threshold</h2>
      <p>For a purchase that would otherwise happen, the added goods need to earn enough to replace the shipping charge you give up and cover any extra order costs. In this comparison, that is $6.50. At a 40% product margin, $16.25 of additional product sales above the original $60 basket would cover it, bringing the basket to $76.25, assuming the carrier charge and extra 50 cents of costs stayed fixed. It is a starting calculation, not a universal threshold.</p>
      <p>The product chosen to cross the line matters. A lightweight accessory and a bulky discounted item can have the same selling price but leave very different amounts behind. UPS documents dimensional weight and other circumstances that can lead to additional shipping charges. Reprice the packed order, including its dimensions and destination, before treating the carrier charge as unchanged.</p>
      <p>Use actual baskets just below the proposed minimum. Add the products customers could plausibly choose, apply available discounts and calculate the resulting cost. A threshold that works only when the customer selects your most profitable item is a fragile offer.</p>
      <p>The storefront must also deliver the promise you have calculated. Shopify supports minimum order amounts for free shipping; stores using multiple shipping profiles can encounter combined rates at checkout. Check the rules in your store, including eligible destinations, discounted baskets and orders fulfilled from different locations. A banner should not promise free delivery to a basket the checkout excludes.</p>
    </section>

    <section id="the-result" aria-labelledby="the-result-title">
      <h2 id="the-result-title">What would make the offer worthwhile?</h2>
      <p>A threshold affects customers who change their baskets, customers it persuades to buy, and customers whose orders already qualify. That last group is easy to overlook. They receive the shipping benefit even when they buy nothing extra.</p>
      <p>Judge the offer across comparable groups of shopping visits, including visits that produce no order. Compare contribution per shopping visit after delivery costs, returns and additional campaign spending. Using the same number of visits on each side keeps a busier week from winning simply because more people arrived. A carefully run split test can help separate the offer’s effect from changes in traffic or season; a simple comparison with last month may not. Keep the measure long enough to include the returns and carrier adjustments that arrive after the sales report.</p>
      <p>Payment costs belong in that comparison at their actual amounts. Our article on <Link href="/company/blog/processing-fees-on-shipping-and-tax" prefetch={false}>processing fees on shipping and tax</Link> explains why the charged total can differ from product sales. Count those costs once. A payment fee already deducted in your calculation should not be deducted again because it also appears in a payout record.</p>
      <p>If this review prompts a change of payment provider, bring the order mix behind the promotion to the conversation. A conversation with Trolleys, an Etail Depot service, should start with those actual orders and the terms of your merchant account. Start with the <Link href="/use-cases/switch-merchant-services" prefetch={false}>costs, account terms and checkout changes involved in switching</Link>, rather than assuming a lower advertised rate will pay for free delivery.</p>
      <p>The shipping offer earns its place when the orders it brings in and the extra items it sells contribute enough to cover the benefit given away. A higher average basket is encouraging. It is the beginning of that calculation.</p>
    </section>
  </BlogArticlePage>;
}
