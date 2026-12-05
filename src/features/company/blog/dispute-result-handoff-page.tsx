import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { disputeResultHandoffArticle } from "./dispute-result-handoff-content";

export function DisputeResultHandoffPage() {
  return <BlogArticlePage article={disputeResultHandoffArticle}>
    <p>The email says the dispute was decided in the merchant’s favor. Finance finds a credit. Customer support closes its ticket. The warehouse still has a replacement marked for dispatch.</p>
    <p>Everyone has acted on good news. Nobody has checked whether they mean the same thing by finished.</p>
    <p>A dispute result settles a particular payment question through the applicable process. The business still has to connect that result to the money, the order and anything it told the customer it would do.</p>

    <section id="read-the-result" aria-labelledby="read-the-result-title">
      <h2 id="read-the-result-title">Read the result before changing the order</h2>
      <p>Open the actual case and match it to the merchant account, original payment and disputed amount. Read the current stage and any further instructions. An email subject, a credit entry and a final decision can arrive at different points in the process. Keep the provider’s notice with the case rather than translating every positive update into Won.</p>
      <p>Adyen’s dispute flow illustrates the distinction: a chargeback reversal can return money while the issuer is still reviewing the defense. Its documentation distinguishes that financial event from the final dispute status. The example does not establish the status names or sequence for a Trolleys account. It explains why the relevant provider’s definition matters.</p>
      <p>Check how much the result covers. Suppose a customer disputed $60 of a $240 purchase and the merchant recovered that $60. Recording $240 as recovered would overstate the result. The other $180 was outside this claim. If the order has other disputed payments or the case moves to a later stage, keep those connections visible instead of closing everything attached to the order number.</p>
      <p>The notice may include a reason or additional documents. Retain what is available. If the explanation is limited, record that limitation rather than inventing a conclusion about why the issuer agreed or disagreed. Ask the provider about an unclear stage or amount while keeping any remaining action assigned.</p>
    </section>

    <section id="match-the-money" aria-labelledby="match-the-money-title">
      <h2 id="match-the-money-title">A recovered payment is not another sale</h2>
      <p>Follow the original chargeback debit to the later adjustment, using the case and payment references in the account records. The reversal restores money associated with an earlier sale; it does not represent a new customer purchase. Keep both events so the history remains understandable when someone reviews a prior period.</p>
      <p>In the $60 example, identify the original $60 deduction, the subsequent $60 credit and any separate fees. The net effect on the disputed principal may be zero while a cost remains. A fee credit is another entry to verify under the account terms, not something to infer from the principal returning. Our article on <Link href="/company/blog/compare-payment-dispute-fees" prefetch={false}>dispute and response fees</Link> explains that distinction.</p>
      <p>Cybersource’s reporting definitions distinguish adjustment amounts, fees, debit or credit impact and resolution information. Available fields depend on the report and account. Use their documented meaning to match the records; do not treat similar amounts or neighboring rows as proof that entries belong together.</p>
      <p>An expected credit that has not appeared should remain an open reconciliation item. Record the notice, expected amount and currency, relevant account and follow-up owner. Ask about the specific missing entry rather than adding a balancing amount to make the report agree. Confirming a merchant account credit also does not, by itself, confirm a bank deposit.</p>
      <p>For Trolleys merchants, select the case’s MID in Back Office to follow the account adjustment, then connect the original payment to the corresponding Cybersource record. Our <Link href="/services/reconciliation" prefetch={false}>reconciliation service</Link> helps investigate differences between those records. Bring the case reference and the reports that disagree, including their dates and account scope. Preserve both the original deduction and the later adjustment.</p>
    </section>

    <section id="finish-the-customer-work" aria-labelledby="finish-the-customer-work-title">
      <h2 id="finish-the-customer-work-title">The customer relationship has its own unfinished work</h2>
      <p>Return to the replacement waiting in the warehouse. Was it merely proposed, accepted by the customer, already dispatched or canceled through an agreed resolution? A favorable payment decision does not answer those questions. Neither does a lost dispute automatically establish that the goods came back.</p>
      <p>Review any refund, replacement, return or service promise with the responsible team before changing its status. Coordinate the next action under the agreement and provider instructions so a refund is not issued twice or an accepted remedy silently abandoned. Where the commercial obligation remains unclear, obtain appropriate advice rather than treating the case label as a complete answer.</p>
      <p>Keep the order record factual. It can identify the dispute decision, the verified financial adjustment and an outstanding customer action separately. Avoid marking an undelivered replacement fulfilled simply to close the order. Do not release a payment reminder or initiate another charge solely because a dispute was lost.</p>
      <p>One person should confirm that finance, customer support and fulfillment received the result and know what remains. Trolleys, an Etail Depot service, supports the <Link href="/services/disputes" prefetch={false}>case and account process</Link>; your business supplies the order history and carries out its customer commitments. Closing the case file should preserve the original evidence, submitted response, notices and adjustments for the team that needs them later.</p>
    </section>

    <p>The useful ending is more specific than “we won.” The amount has been traced, the order tells the truth and the next person knows whether anything is still owed or promised. That is a result the whole business can work with.</p>
  </BlogArticlePage>;
}
