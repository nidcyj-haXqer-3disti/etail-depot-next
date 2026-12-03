import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { depositOrAuthorizationArticle } from "./deposit-or-authorization-content";

export function DepositOrAuthorizationPage() {
  return <BlogArticlePage article={depositOrAuthorizationArticle}>
    <p>A merchant wants the customer to commit before work starts. One suggestion is a deposit. Another is to authorize the full card payment and collect it when the order is ready.</p>
    <p>Both can sound like a way to reserve the job. They do different things to the customer’s money, the merchant’s records and the business’s ability to finish the work.</p>
    <p>Choose between them as part of the offer, rather than treating them as interchangeable checkout settings.</p>

    <section id="different-commitments" aria-labelledby="different-commitments-title">
      <h2 id="different-commitments-title">Start with what the customer is agreeing to</h2>
      <p>Consider a hypothetical $900 order. With an agreed $200 deposit, the business collects $200 and leaves a $700 balance under the agreed terms. With a $900 authorization, the payment system may reserve the whole $900 for a later eligible capture. The business has not collected a $200 deposit simply because no final charge appears yet.</p>
      <p>That difference is visible to the customer. A full hold can reduce the funds or credit available for other purchases. A smaller collected deposit takes less initially, but it leaves a later payment to arrange. “Only pay a deposit” should not describe a checkout that actually authorizes the entire purchase without explaining it.</p>
      <p>The merchant’s records should be equally clear. A successful deposit belongs against the full order as a partial payment, with the remaining amount still due. Shopify’s partial payment tools illustrate that separation by recording a Partially paid order rather than pretending the smaller amount was the whole sale. Availability depends on the product, plan and payment setup.</p>
      <p>Also say what the deposit secures, when the rest becomes due and how cancellation or changes are handled under the applicable agreement and customer rights. Calling an amount a deposit does not decide whether it can be retained in every circumstance.</p>
    </section>

    <section id="match-the-work" aria-labelledby="match-the-work-title">
      <h2 id="match-the-work-title">The work schedule should survive the payment choice</h2>
      <p>A full authorization can fit a supported arrangement where the final decision and collection happen within its valid window. It is not a way to reserve payment indefinitely for a job that may take weeks. Check the actual capture deadline and the supported response if the work is delayed.</p>
      <p>Stripe, for example, exposes the card authorization’s capture deadline and distinguishes an expired approval from a payment still available to capture. Other arrangements have their own rules. Do not select a familiar number of days from an unrelated example and use it as the delivery promise for your store.</p>
      <p>A collected deposit has a different problem to solve. It may help the business meet early costs, subject to funding timing and account terms, but the business still owes the agreed work. If materials cost more than the deposit and the balance is due only after completion, a successful first payment does not explain how the project will be funded in between.</p>
      <p>For Trolleys merchants, substantial advance payments and extended delivery outside the approved account scope require the applicable written approval. Bring the real schedule to the account team: what is collected, what remains to be delivered and when the next amount becomes due. Our <Link href="/company/blog/deposits-milestone-billing-merchant-review" prefetch={false}>deposit and milestone article</Link> explains why that unfinished obligation matters.</p>
      <p>Neither approach makes collection certain or eliminates disputes. The useful comparison is whether the proposed arrangement fits the work and can be explained honestly to the buyer.</p>
    </section>

    <section id="finish-the-balance" aria-labelledby="finish-the-balance-title">
      <h2 id="finish-the-balance-title">Make the later balance a real part of the offer</h2>
      <p>Do not assume that authorizing $900 and capturing $200 leaves an enduring right to collect the remaining $700 from that same approval. Stripe documents that most payments permit only one capture; eligible multiple capture arrangements are a separate capability. Confirm the account’s process before designing a deposit around a partial capture.</p>
      <p>The later balance may need a new customer payment step or an eligible stored credential arrangement with the required agreement. A successful deposit is not blanket permission for every later charge. The checkout and customer message should identify how the balance will be requested and what event makes it due.</p>
      <p>Keep the original order total, deposit result and outstanding amount connected. A revised specification may alter the balance. A refund may change what has actually been retained. Staff should not have to subtract two unrelated invoices and hope no one has already collected the difference.</p>
      <p>The deposit policy also needs an ending for money that is not applied to the completed purchase. Explain how the final account will identify payments received, the agreed amount due and any amount to return. A smaller final scope or a canceled part of the work can leave a different balance from the original estimate. Establish the permitted result under the agreement and applicable requirements; neither calling the money a deposit nor spending it earlier settles what the customer is owed. If a refund is due, do not silently turn it into credit for another job. A permitted carryover needs a clear customer agreement, an identifiable balance and terms for its use. Our <Link href="/company/blog/custom-order-cancellation-deposit-balance" prefetch={false}>custom order closeout article</Link> follows the separate decisions about work, entitlement and returning money.</p>
      <p>Before launch, walk through the less convenient version of the sale: the date moves, the customer changes the order, or the remaining payment fails. Confirm what the customer sees and who contacts them. The <Link href="/developers/testing#acceptance-tests" prefetch={false}>payment testing plan</Link> should follow the whole purchase, not stop at the deposit receipt.</p>
      <p>A deposit is a payment toward a promise. A card authorization is a payment approval with a deadline. The best choice is the one your business can honor all the way to the completed order.</p>
    </section>
  </BlogArticlePage>;
}
