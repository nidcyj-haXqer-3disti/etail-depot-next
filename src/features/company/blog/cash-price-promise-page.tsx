import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { cashPricePromiseArticle } from "./cash-price-promise-content";

export function CashPricePromisePage() {
  return <BlogArticlePage article={cashPricePromiseArticle}>
    <p>A customer sees a price in an advertisement, opens the product page and decides to buy. At checkout, the total rises because they select a card. The merchant calls the difference a cash discount.</p>
    <p>For the customer, nothing was discounted. The advertised purchase became more expensive.</p>
    <p>This is where a pricing program becomes a trust problem. The business may have a sensible reason to review payment costs, but the buyer is judging the offer they were shown. They should not have to reverse-engineer the store’s pricing policy at the last step.</p>

    <section id="the-price-before-checkout" aria-labelledby="the-price-before-checkout-title">
      <h2 id="the-price-before-checkout-title">Which price did the customer choose?</h2>
      <p>Visa’s U.S. guidance distinguishes a discount from an extra charge added to the displayed price for paying by card. Its cash discount guidance calls for showing the card price, or the card and cash prices together. A card fee added afterward can instead fall under surcharge requirements. The name in the checkout settings does not decide the treatment.</p>
      <p>Write down the offer as the buyer experiences it. What does the advertisement say? Which amount appears on the product page? What payment method produces that amount? Can this customer actually use the advertised alternative in this sales channel? A cash price has little practical meaning to a remote shopper if the store has no way to complete that purchase.</p>
      <p>These questions are especially useful when a vendor describes a program as eliminating processing costs. Ask to see the complete customer journey and the agreement governing it. A sales demonstration showing a lower merchant bill says nothing about whether your product prices, card types and refund process will work correctly.</p>
      <p>If the proposal is a surcharge, review it as a surcharge. Visa’s U.S. conditions include credit-card eligibility, limits, advance acquirer notice and disclosures at entry, purchase and receipt. Debit and prepaid cards are excluded. Other network requirements and applicable law must also be checked. This is not a feature to turn on because a store extension has a fee box.</p>
      <p>For Trolleys merchants, obtain the applicable instructions for the proposed arrangement before configuring it. The accepted account terms require that review; this article does not establish that a cash discount or surcharge program is available for a particular account. The <Link href="/company/blog/convenience-fee-vs-card-surcharge" prefetch={false}>fee-purpose article</Link> explains why renaming a charge does not change its basis.</p>
    </section>

    <section id="follow-the-price" aria-labelledby="follow-the-price-title">
      <h2 id="follow-the-price-title">Follow the price beyond the first screen</h2>
      <p>A price can appear in many places before it reaches checkout: a search result, product feed, social post, saved basket or staff quotation. Give the people maintaining those surfaces the same approved price structure. Otherwise marketing can keep advertising an amount that the checkout no longer offers in the way a reader expects.</p>
      <p>Then follow an order through the less convenient moments. The customer changes payment method. A promotional discount applies. Staff collect a remaining balance. One item is returned. The confirmed pricing and refund treatment need to remain understandable at each point, including what the receipt says. Test the supported behavior rather than asking staff to correct totals by hand.</p>
      <p>A short explanation near the payment choice can help. A page of terms several clicks away cannot do the work of a clear price. Look at the mobile view too: the qualifying words should not disappear beneath a sticky purchase button while the attractive number stays visible.</p>
      <p>Finally, judge the commercial result using the sale as a whole. Amounts recovered from completed orders are only part of it. Abandoned baskets, support questions, refund corrections and repeat purchases belong in the same discussion. Keep those observations separate from the processing charges on the statement so the business can see what changed.</p>
      <p>The strongest price is one the customer can understand early and recognize at the end. A payment-cost policy should preserve that continuity, not make the buyer wonder whether the first number was real.</p>
    </section>
  </BlogArticlePage>;
}
