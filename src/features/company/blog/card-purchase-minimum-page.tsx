import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { cardPurchaseMinimumArticle } from "./card-purchase-minimum-content";

export function CardPurchaseMinimumPage() {
  return <BlogArticlePage article={cardPurchaseMinimumArticle}>

    <p>A customer brings a small purchase to checkout and presents a debit card. The sign says “$10 minimum for cards.” The employee points to the sign. The customer points to the word debit.</p>
    <p>The disagreement began before either person reached the counter. The business turned a limited permission into a broader policy, then left staff to explain it.</p>
    <section id="which-minimum" aria-labelledby="which-minimum-title">
      <h2 id="which-minimum-title">Decide which minimum you mean</h2>
      <p>A storewide order minimum concerns what the business will sell in one order, regardless of payment method. A credit card minimum concerns when the business will accept that method. They should not share a vague label in the checkout configuration.</p>
      <p>The FTC explains the U.S. protection for a credit card minimum of no more than $10, applied consistently across issuers and payment networks. That is not permission to impose the same minimum on debit cards. Mastercard’s merchant guidance expressly distinguishes debit from credit for this purpose.</p>
      <p>Visa’s U.S. rule also specifies the location of the merchant and the credit card’s issuer: the exception concerns qualifying U.S. or U.S. territory credit cards at merchants in those locations. A U.S. storefront alone is therefore not the whole analysis when a buyer presents a card issued abroad.</p>
      <p>Have the provider confirm the policy for the cards and channels the business actually accepts. Do not ask employees to guess funding type or issuer location from the artwork on a card. Nor should a web team infer it from the customer choosing a button labeled “credit.”</p>
      <p>A payment minimum is also not an extra fee. Adding a charge because the order falls below a threshold raises a separate question about customer charges. Calling that charge an adjustment does not make the acceptance review unnecessary.</p>
    </section>
    <section id="cost-of-refusal" aria-labelledby="cost-of-refusal-title">
      <h2 id="cost-of-refusal-title">Count the purchase you turn away</h2>
      <p>The permission to use a minimum does not tell you whether it is good business. Start with the return from a small purchase after the costs that actually change when you serve it. A transaction fee is one part of that calculation. So are product cost, packaging and the work of fulfilling the order.</p>
      <p>Consider a hypothetical purchase that leaves $2 after those variable costs. If the customer leaves because of the minimum, the business has given up that $2 of contribution. Avoiding the processing charge does not create a saving on top of it; the charge was already included in the calculation.</p>
      <p>Another customer may add a useful item and leave a better contribution. A third may postpone the purchase until next month. The right comparison includes all three responses, not just the larger average basket among people who still buy.</p>
      <p>For an online seller, a clearer shipping threshold, a practical multipack or a different product presentation may address the actual cost more directly. Each has its own tradeoffs. Our article on <Link href="/company/blog/order-minimum-small-basket-profitability" prefetch={false}>storewide order minimums</Link> follows those economics without confusing them with card acceptance.</p>
    </section>
    <section id="clear-at-checkout" aria-labelledby="clear-at-checkout-title">
      <h2 id="clear-at-checkout-title">Make the policy clear before the customer pays</h2>
      <p>Once the provider has confirmed the permitted arrangement, describe it precisely wherever customers decide how to pay. “Minimum card purchase” is a poor shortcut if the actual rule applies to only some transactions. Staff need both a usable explanation and a supported way to handle the cases outside it.</p>
      <p>Online, check the final payable amount after discounts and any supported wallet route. If the software cannot apply the approved distinction reliably, a general cart block is not an equivalent implementation. Resolve the limitation before enabling it.</p>
      <p>For a Trolleys merchant, discuss the proposed policy and accepted account terms first, then give the web team the confirmed behavior to check under <Link href="/developers/testing" prefetch={false}>checkout testing</Link>. This article does not turn on a minimum for an account.</p>
      <p>Review the result in lost purchases, support friction and contribution. The best payment policy is one the business can justify to itself as clearly as it explains it to the customer.</p>
    </section>
  </BlogArticlePage>;
}
