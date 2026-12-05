import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { achDeliveryRecoveryArticle } from "./ach-delivery-recovery-content";

export function AchDeliveryRecoveryPage() {
  return <BlogArticlePage article={achDeliveryRecoveryArticle}>
    <p>The delivery confirmation closes the order for the warehouse. A later ACH return opens it again for the finance team.</p>
    <p>By then, the customer may be using the product. Your business has paid for stock, shipping or the hours spent doing the work. A payment problem that would have been inconvenient before delivery now leaves a commercial exposure.</p>
    <p>The response matters twice: for the money you may still be owed, and for the relationship you may want to keep. Calling it a collections problem before understanding the return can send both in the wrong direction.</p>

    <section id="what-is-still-owed" aria-labelledby="what-is-still-owed-title">
      <h2 id="what-is-still-owed-title">Separate the payment failure from the dispute over the sale</h2>
      <p>Start with the provider’s record. An initial successful submission is not proof that an ACH debit cannot return. Cybersource’s eCheck guidance describes later returns and the resulting settlement account adjustment. Find the original payment, the return reason and the actual amount affected before reopening the customer balance.</p>
      <p>Next, establish the commercial position. Did the customer receive the agreed goods? Was a cancellation accepted? Did a service problem lead to a promised credit? A returned payment and an unpaid debt are related questions, but the bank message does not answer every question about the sale.</p>
      <p>Consider two possible situations. A customer who wants to keep the order may have a temporary funds problem. Another customer may have asked your team to cancel before dispatch and then stopped the debit when the parcel arrived anyway. Both leave your bank collection unsuccessful. They call for different conversations.</p>
      <p>The first may lead to a permitted payment arrangement. The second may require your business to resolve a fulfillment or cancellation mistake. Sending the same firm reminder to both customers overlooks the fact that one of the problems may be yours.</p>
      <p>Keep the distinction visible for the staff who contact the customer. “Payment returned; reason being reviewed” is a more useful internal description than “bad customer.” A return code should direct an investigation, not become a label attached to a person.</p>
      <p>If the customer disputes authorization, preserve the permission and collection records. Do not promise that proof of delivery will reverse the bank’s action. Stripe’s ACH guidance, for example, distinguishes a proof of authorization inquiry from a final dispute that cannot be appealed through that process. Confirm the response available for your actual provider and entry.</p>
    </section>

    <section id="one-case" aria-labelledby="one-case-title">
      <h2 id="one-case-title">Bring the order and the payment into the same conversation</h2>
      <p>Recovery becomes harder when three teams maintain three versions of the story. Finance sees an open balance. Support sees a refund promise. Sales sees a customer who says they already paid again.</p>
      <p>Assign one person to connect the records before another money movement is requested. Keep the original invoice, delivery evidence, payment reference, return information and relevant customer messages together in the controlled case. Staff need enough context to make a decision, without copying full bank details into everyday email or a shared task board.</p>
      <p>Suppose the customer offers to settle by card. First establish the amount genuinely outstanding, whether the replacement method is supported and whether any ACH retry is already queued. If a permitted replacement is agreed, link it to the original obligation and prevent a separate employee from restarting collection of the same amount.</p>
      <p>A second payment must be authorized. A remaining debt does not by itself grant permission to use any saved payment method. Equally, Nacha’s limits on reinitiating ACH debits still apply when goods have been delivered. The urgency of recovering the sale does not remove the collection rules.</p>
      <p>Be precise about what the customer has agreed to do. Record an agreed payment date as an arrangement, not as money collected. Follow the replacement through its own result and keep any fees separate from the purchase balance. Our discussion of <Link href="/company/blog/ach-returns-and-ach-debit-return-charges" prefetch={false}>the full cost of an ACH return</Link> explains why those amounts should remain distinct.</p>
      <p>Some cases will not resolve through an ordinary payment conversation. A disputed contract, suspected impersonation or persistent nonpayment may need specialist review. Escalate the facts without improvising threats, bypassing a bank restriction or presenting a new debit as an administrative correction.</p>
      <p>Record the actual position: payment retained, an agreed credit applied, a balance still under review or another documented resolution. Keep the case open while a balance remains under review. “Contacted the customer” describes work done. It does not describe the financial outcome.</p>
    </section>

    <section id="next-order" aria-labelledby="next-order-title">
      <h2 id="next-order-title">Change the next delivery decision, not the past record</h2>
      <p>After the immediate case, review why fulfillment proceeded when it did. What payment status did the warehouse rely on? Did the website describe a submitted bank debit as a completed payment? Was the release intentional because the business accepted that customer’s credit risk, or did nobody make the decision?</p>
      <p>There is no universal waiting period that makes every ACH collection irreversible. Choose release conditions with your provider and the business’s risk owner. The value of the order, the cost of recovering goods and the customer relationship can make a practical difference. A rule that works for an established trade account may be a poor fit for an expensive first order.</p>
      <p>For Trolleys merchants, follow the <Link href="/services/ach-payments#ach-returns" prefetch={false}>ACH return guidance</Link> for the account: connect the original payment and later adjustment to the payout report, then check the bank deposit separately. Agree with the account team which recorded status the warehouse may rely on and who handles a later return. A funding record can help explain the money without making the collection irreversible.</p>
      <p>Keep the original evidence intact when you improve that policy. Today’s better release rule cannot explain yesterday’s decision. It can prevent the same misunderstanding from becoming tomorrow’s expensive parcel.</p>
      <p>A reliable recovery process does more than pursue missing money. It shows the customer that your business knows what was delivered, what was collected and what remains to be resolved.</p>
    </section>
  </BlogArticlePage>;
}
