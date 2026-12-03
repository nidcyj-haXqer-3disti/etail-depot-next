import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { recoveryOfferExpiryArticle } from "./recovery-offer-expiry-content";

export function RecoveryOfferExpiryPage() {
  return <BlogArticlePage article={recoveryOfferExpiryArticle}>
    <p>The sale ends on Sunday night. A shopper leaves a discounted basket unfinished shortly before midnight. On Monday, the store’s recovery email arrives with a picture of the product and an invitation to finish the purchase.</p>
    <p>The customer follows the link. The discount has disappeared.</p>
    <p>Both systems may have done exactly what the merchant configured. The promotion ended on schedule; the reminder waited its allotted time. Together, they invited someone back to a purchase the store no longer offered.</p>
    <section id="two-clocks" aria-labelledby="two-clocks-title">
      <h2 id="two-clocks-title">The message and the offer run on different clocks</h2>
      <p>The useful question is not whether every expired discount should be honored indefinitely. It is what this particular message promises. “Your items are waiting” and “Complete your order at this price” create different expectations. A product photograph beside yesterday’s discounted total can make a price promise even when the subject line does not mention a sale.</p>
      <p>On Shopify, a discount’s configured expiry uses the end date, end time and time zone shown in the admin. That deadline should be part of the recovery campaign review. Sending an email before expiry is not enough if a normal customer opens it after the deadline.</p>
      <p>A cart recovery link should not be treated as a reserved quotation. The restored cart may need to check current availability, delivery and eligibility. The <Link href="/company/blog/checkout-session-expiry-recovery" prefetch={false}>checkout expiry article</Link> explains why a saved basket, a price promise and a payment session are separate things.</p>
      <p>Consider a hypothetical $100 item with a 10% promotion, excluding delivery and tax. The recovery email shows $90, while the returning checkout asks for $100. The $10 difference is easy to calculate. The harder problem is that the store brought the shopper back using one amount and now expects consent to another.</p>
      <p>If the original promotion really has ended, the returning page should explain that before payment. Preserve the selected item where possible, identify the changed offer and show the current total. Do not make the customer compare an old email with a small order summary to discover why the price moved.</p>
    </section>
    <section id="make-the-choice" aria-labelledby="make-the-choice-title">
      <h2 id="make-the-choice-title">Choose the offer before the message goes out</h2>
      <p>The merchant can stop reminders that depend on an expired promotion. It can send a current reminder that does not quote the old price. Or it can deliberately extend an eligible offer for the returning customer. Those are commercial choices, not settings the email template should decide by accident.</p>
      <p>An extension needs its own boundaries: who qualifies, what items it covers, when it ends and whether it can combine with another offer. Use the platform’s supported controls. A sentence granting extra time cannot make an expired code work, and a broad reusable replacement code may give away more than the merchant intended.</p>
      <p>Check the whole order when replacing a discount. Shopify’s documented recovery discount flow can replace a code the customer entered earlier. A new recovery code is therefore not automatically an extra saving. It can change the offer the shopper selected. Our <Link href="/company/blog/coupon-field-discounts-shipping-total" prefetch={false}>coupon and checkout total article</Link> also shows how a merchandise discount can affect the delivery charge.</p>
      <p>Review an actual message and its destination near the campaign boundary. Open it before expiry, after expiry and after changing the basket. Check which price appears in the email, which reduction survives in checkout and what the customer is told when eligibility changes. This is more revealing than sending a preview email while every offer is still active.</p>
      <p>Keep support’s decision consistent with the campaign. If staff can grant a courtesy adjustment, define its scope and record what was offered. A customer should not have to contact three people to learn which version of the promotion applies.</p>
      <p>The recovery email has one job: bring someone back to an offer the store can stand behind. Sometimes that means a second chance at the old price. Sometimes it means an honest explanation that the sale has ended. Either is clearer than making the customer discover that two working automations disagree.</p>
    </section>
  </BlogArticlePage>;
}
