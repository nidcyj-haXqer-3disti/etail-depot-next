import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { separatePaymentFundingArticle } from "./separate-payment-funding-content";

export function SeparatePaymentFundingPage() {
  return <BlogArticlePage article={separatePaymentFundingArticle}>
    <p>A business finishes the day with a healthy sales total. The next deposit is smaller than expected, so someone starts searching for missing payments. The orders are there. The successful payments are there. The assumption that they should all arrive together may be the problem.</p>
    <p>A checkout brings payment choices together for the customer. It does not necessarily combine every funding agreement behind those choices. The cash forecast needs to retain the differences that the sales dashboard conveniently removes.</p>

    <section id="who-funds-the-payment" aria-labelledby="who-funds-the-payment-title">
      <h2 id="who-funds-the-payment-title">Start with who owes the deposit</h2>
      <p>A card brand by itself does not establish who will pay the merchant or when. Some account arrangements fund the accepted brands together. Others include transactions settled by a separate acquirer. The relevant distinction is the agreement and account configuration, not the logo the customer selected.</p>
      <p>Adyen documents this distinction in its external settlement report. Where a merchant has an agreement to receive funds directly from American Express or PayPal, the transactions can appear in Adyen’s reporting even though those funds come from the separate provider. The same documentation cautions that a transaction appearing in that report does not confirm payment by the external acquirer.</p>
      <p>That is an example of an arrangement, not a rule that American Express always funds separately. It illustrates why a visible payment record and an expected deposit must have an identified funding source.</p>
      <p>For each arrangement, the useful record connects the merchant account, currency, payment reference, funding provider and expected payout. If funds have already been sent, the transfer reference replaces an estimate with something that can be traced. A gateway success message cannot supply that evidence by itself.</p>
    </section>

    <section id="one-forecast-different-dates" aria-labelledby="one-forecast-different-dates-title">
      <h2 id="one-forecast-different-dates-title">Keep one forecast, with different dates</h2>
      <p>Card and ACH receipts can belong in the same cash forecast. They should not inherit a single timing assumption simply because they came from the same store. An initiated ACH debit, a captured card payment and an initiated merchant payout represent different stages.</p>
      <p>Consider a hypothetical day with $8,000 collected through one card arrangement and $2,000 initiated through an approved ACH arrangement. The business has $10,000 of customer activity to follow. It does not yet have evidence that $10,000 will reach its bank on the card arrangement’s expected funding date.</p>
      <p>Give each portion its own expected net receipt and date, using the actual account terms and current status. Keep unresolved payments visible as unresolved. As funding is confirmed, replace the forecast entry with the actual receipt rather than adding the deposit as another source of income.</p>
      <p>This is especially useful when sales are growing. A larger share of payments on a different schedule can make the same headline sales total support a different amount of near term spending. The business needs to see that change before committing money to inventory or a campaign.</p>
      <p>For Trolleys, an Etail Depot service, the accepted funding arrangement determines the schedule. <Link href="/services/ach-payments" prefetch={false}>ACH availability</Link> requires its own account approval. Neither a common portal nor a shared bank destination makes those terms identical. The distinction between <Link href="/company/blog/payment-settlement-and-payouts" prefetch={false}>settlement and payout</Link> remains useful even when the customer experiences one seamless checkout.</p>
      <p>For a Trolleys merchant comparing stores, keep each DBA and MID visible beside the payment method in that forecast. If an expected receipt remains unexplained, <Link href="/company/contact#account-support" prefetch={false}>contact account support</Link> with the affected account and the available payment or payout references. That gives the team a specific amount to trace instead of a combined sales total.</p>
    </section>

    <section id="part-of-an-order" aria-labelledby="part-of-an-order-title">
      <h2 id="part-of-an-order-title">The order may contain more than one receipt</h2>
      <p>The same discipline applies inside a single order when the store supports more than one payment contribution. A $200 purchase funded by two separate $100 payments still represents a $200 order. Each payment needs its own result and, where applicable, its own funding record. Marking the order paid does not give both contributions the same deposit date.</p>
      <p>Previously issued store credit makes the distinction sharper. Redeeming $50 of credit and collecting $150 by card does not generate a new $200 card receipt. The credit’s history belongs with the order, while the new card payment belongs in the current funding forecast.</p>
      <p>These are reporting examples, not a claim that every checkout or Trolleys integration offers split payments or store credit. The platform must support the arrangement, and the merchant must know how it records the parts.</p>
      <p>One report can still tell the owner how well the store sold. One cash forecast can still tell the owner what the business can fund next. They work together when every expected receipt has a source and a date, and no order total is counted again as though it were an additional payment.</p>
    </section>
  </BlogArticlePage>;
}
