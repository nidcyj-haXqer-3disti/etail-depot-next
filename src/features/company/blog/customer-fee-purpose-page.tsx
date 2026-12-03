import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { customerFeePurposeArticle } from "./customer-fee-purpose-content";

export function CustomerFeePurposePage() {
  return <BlogArticlePage article={customerFeePurposeArticle}>

    <p>An online store wants to recover its processing costs. The checkout extension offers a fee field, and “convenience fee” sounds more agreeable than “card surcharge.” The team changes the label and considers the problem solved.</p>
    <p>The customer still pays the same extra amount for the same reason. That reason matters more than the label.</p>
    <section id="what-triggers-fee" aria-labelledby="what-triggers-fee-title">
      <h2 id="what-triggers-fee-title">Start with what triggers the fee</h2>
      <p>A card surcharge concerns the use of a payment method. A convenience fee has a different basis under the relevant network rules. Visa describes the latter around an alternative payment channel outside the merchant’s customary channels, rather than simply the cost of accepting a card.</p>
      <p>That distinction is particularly important for an online business. Visa’s U.S. convenience-fee rules do not permit the fee when the merchant operates exclusively in a card-absent environment. The internet is not an alternative channel merely because it is convenient for the buyer.</p>
      <p>Those rules also call for a fixed amount, application across the payment forms accepted in that channel and disclosure before completion with an opportunity to cancel. Other conditions apply, including restrictions on recurring and installment transactions and combining the fee with a surcharge. A percentage copied from the processing statement is not a substitute for reviewing those requirements.</p>
      <p>Some merchant categories have separate service-fee programs. A provision for an eligible government or education payment does not automatically extend to an ordinary online store. Have the provider identify the actual program, if any, that fits your business.</p>
    </section>
    <section id="more-than-label" aria-labelledby="more-than-label-title">
      <h2 id="more-than-label-title">The implementation is larger than the label</h2>
      <p>If the proposal is a credit card surcharge, review it as one. Visa and Mastercard prohibit U.S. surcharges on their debit and prepaid cards. Their credit surcharge conditions include limits, notice and customer disclosures, and the network requirements are not identical. Applicable law also needs review.</p>
      <p>Ask who will correctly identify eligible transactions, calculate the permitted charge, present it before the customer commits and produce the required receipt and payment records. A fee extension that adds an amount to every card payment has not answered those questions.</p>
      <p>Check the less visible paths too: a customer changes payment method, uses a wallet, pays a remaining balance or receives a partial refund. The fee should follow the confirmed policy and supported provider behavior throughout. Testing only the first successful purchase leaves the most awkward customer conversations unexamined.</p>
      <p>Separate the charge to your customer from the amount your provider charges your business. The <Link href="/company/blog/merchant-discount-rate" prefetch={false}>merchant discount rate</Link> is not a ready-made instruction for a checkout fee. Nor does adding a fee establish that all processing costs have been recovered.</p>
      <p>For Trolleys merchants, the <Link href="/pricing" prefetch={false}>current pricing</Link> and accepted account terms describe the merchant arrangement. Do not treat them as approval to pass a fee to customers. Confirm the proposed fee and integration with the account team before asking the web team to configure it. This article does not establish fee-program availability for a Trolleys account.</p>
    </section>
    <section id="commercial-result" aria-labelledby="commercial-result-title">
      <h2 id="commercial-result-title">Measure the sale that remains</h2>
      <p>A permitted fee can still cost more in lost demand than it returns. Compare the additional amount retained with abandoned purchases, customer questions and the work of correcting mistakes. Keep tax and refund treatment consistent with the reviewed arrangement rather than treating every collected dollar as new margin.</p>
      <p>The customer sees the final price. A fee introduced late can make an otherwise competitive offer feel uncertain, even when the store explains it carefully. Test clarity as well as calculation: can a buyer understand the total and their choices before committing?</p>
      <p>Sometimes the better commercial answer is a simpler price or a different supported payment option. That choice should follow the economics of your customers, not the name of a field in the checkout editor.</p>
    </section>
  </BlogArticlePage>;
}
