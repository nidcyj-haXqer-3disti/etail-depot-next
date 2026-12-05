import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { paymentOrderLinksArticle } from "./payment-order-links-content";

export function PaymentOrderLinksPage() {
  return <BlogArticlePage article={paymentOrderLinksArticle}>
    <p>Support finds a payment in the gateway, but searching the store produces no order. A colleague spots an unpaid purchase for the same amount and suggests attaching the payment to it. The screen would finally look complete.</p>
    <p>That convenient match could be right. It could also move the payment away from the customer who made it. The problem is a missing relationship, and changing an order label cannot establish that relationship.</p>

    <section id="keep-the-unmatched-payment" aria-labelledby="keep-the-unmatched-payment-title">
      <h2 id="keep-the-unmatched-payment-title">A missing order number does not erase the payment</h2>
      <p>The gateway may have accepted an operation before the store finished creating its customer order number. The order might exist in another store, environment or earlier checkout record. Begin with what is known, preserving the payment reference and current status while the application team investigates the missing connection.</p>
      <p>Keep the case visible even if the usual support form requires an order number. An internal investigation reference can organize the work without inventing a completed order. A merchant should be able to investigate its own payment activity before asking the customer to repeat a purchase.</p>
      <p>Cybersource distinguishes the merchant’s supplied order or tracking reference from the gateway identifier for a submitted request. Its search fields also include merchant account, amount, currency and submission time. These references have different jobs. A tracking value is useful evidence of what the integration submitted, but a mistaken value can be repeated consistently across several screens.</p>
      <p>Establish what “approved” means in this case. An authorization alone does not establish completed collection. If the original outcome remains uncertain, resolve it through the supported recovery process before requesting another payment or returning money. A missing local order cannot decide either action.</p>
    </section>

    <section id="prove-the-relationship" aria-labelledby="prove-the-relationship-title">
      <h2 id="prove-the-relationship-title">A matching amount is only a clue</h2>
      <p>Imagine two USD orders for $84 in the same afternoon. One contains a shirt and the other a pair of shoes. Matching only the total could release the shoes using the shirt customer’s payment while leaving the shirt order apparently unpaid.</p>
      <p>Follow the original checkout attempt into the gateway request and back to the purchase details. Compare the correct account and environment, references, time and amount with the store’s permitted order history. Use customer information already available through approved access where needed; do not solve the gap by collecting full card numbers or bank login details.</p>
      <p>Where a reference was attached to the wrong order, preserve the mistaken link and the evidence supporting the correction. Check both orders before releasing either. The wrongly marked paid order may already have triggered a receipt, access grant or warehouse instruction. Repairing its display does not recall those actions.</p>
      <p>Do not move a payment between different merchant accounts merely because the company owns both stores. Correct account mapping is part of the investigation. A local reassignment does not change where the gateway processed the transaction or what operations that account permits.</p>
    </section>

    <section id="count-the-actual-operations" aria-labelledby="count-the-actual-operations-title">
      <h2 id="count-the-actual-operations-title">Two records can mean very different problems</h2>
      <p>One payment appearing on two orders may reflect a duplicate order created during recovery. It may instead be one receipt incorrectly credited to two genuine purchases. Establish which purchase the payment was intended to cover, whether the orders represent the same customer request and what has already been delivered.</p>
      <p>Copying a $90 payment reference onto two separate $90 orders does not collect $180. If a supported business arrangement intentionally allocates one payment across several orders, record the actual allocation and remaining balances. The same amount must not count in full twice. Otherwise, correct the wrong association and resolve any genuinely unpaid order through the agreed customer process.</p>
      <p>Two payment records on one order need a different investigation. They may be an authorization and its capture, separate partial collections, or repeated copies of one operation in overlapping reports. None is automatically a second full payment. Inspect the operation identities, amounts and current results before calling the customer twice charged.</p>
      <p>If two distinct completed collections do pay for the same purchase unintentionally, identify the intended payment and the confirmed extra operation. Check for existing or pending corrections and an open dispute before acting. Use the supported void or refund route appropriate to that extra operation’s current state; do not refund whichever reference happens to appear first.</p>
      <p>Cybersource links a follow on refund to the original capture through its request ID. Retain that connection and verify the correction’s result. If its response is lost, investigate that refund rather than submitting another. Our <Link href="/company/blog/card-payment-refunds" prefetch={false}>refund article</Link> follows the distinction between requesting a return and confirming what happened.</p>
    </section>

    <section id="leave-a-repairable-history" aria-labelledby="leave-a-repairable-history-title">
      <h2 id="leave-a-repairable-history-title">The repair needs its own history</h2>
      <p>The person handling the next customer message should see the original payment, the order it belongs to, any incorrect association and the verified correction. Leave unresolved outcomes visible. Changing yesterday’s reference without explaining why makes tomorrow’s investigation harder.</p>
      <p>For a Trolleys payment, find the original operation in the store’s Cybersource account, then select the corresponding assigned MID in Back Office and match the payment reference. Our <Link href="/services/reconciliation" prefetch={false}>reconciliation service</Link> supports that comparison and investigation of unmatched records. The store’s team supplies the order context and repairs its application’s associations. Agreement between payment reports does not establish that the right parcel was sent.</p>
      <p>After correcting the case, ask the web team to reproduce the break in its supported test environment. A delayed response, repeated result or interrupted order creation should recover the existing purchase without collecting or fulfilling it again. The useful repair restores one understandable history of what the customer bought and how it was paid for.</p>
    </section>
  </BlogArticlePage>;
}
