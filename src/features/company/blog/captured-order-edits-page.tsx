import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { capturedOrderEditsArticle } from "./captured-order-edits-content";

export function CapturedOrderEditsPage() {
  return <BlogArticlePage article={capturedOrderEditsArticle}>
    <p>A customer has paid, then asks to swap an item before it ships. It is the sort of request a good merchant wants to accommodate. The danger is that changing the order looks like finishing the job.</p>
    <p>The person answering the customer sees an updated basket. Finance still has the original capture. The warehouse may have downloaded yesterday’s picking list. All three can be looking at accurate records of different versions of the purchase.</p>
    <section id="one-order-two-records" aria-labelledby="one-order-two-records-title">
      <h2 id="one-order-two-records-title">A new total does not rewrite a payment</h2>
      <p>Consider a simple example with no tax or shipping change. A store has captured $180. The customer chooses a different item and agrees to a new total of $210. Saving $210 on the order has not collected the additional $30. The original $180 capture remains part of the payment history.</p>
      <p>The opposite matters just as much. Reducing that paid order to $150 does not itself return $30. Shopify explicitly separates updating an order from issuing the resulting refund or collecting an additional amount. Other platforms have their own controls, but the merchant still needs evidence of the financial action.</p>
      <p>Keep the original purchase, the agreed revision and each payment operation connected. A paid label that meant “the original amount was collected” should not quietly become evidence that the revised order is fully paid.</p>
    </section>
    <section id="agree-the-whole-change" aria-labelledby="agree-the-whole-change-title">
      <h2 id="agree-the-whole-change-title">Agree to the whole change</h2>
      <p>A product swap can change more than the product price. It may remove a quantity discount, require a larger parcel or move the dispatch date. Show the customer the revised items, final total and material delivery changes before proceeding. Keep their agreement with the order.</p>
      <p>Do not assume the order editor has recalculated every consequence. Shopify warns that some discounts need review and shipping rates do not automatically recalculate when an order is edited. The responsibility is to check the actual store configuration, rather than infer correctness from a neatly updated total.</p>
      <p>The customer’s agreement to a higher price and permission to use a particular payment method are separate questions. Use the supported checkout or collection process for the difference. A successful earlier payment is not blanket authority to debit the same card again. Do not ask a customer to send card details in a support message.</p>
      <p>Nor should staff cancel and recreate every paid order just to make its totals look tidy. That can introduce a refund, a new payment and a second order for the warehouse to distinguish. Use the supported amendment process where it fits; if a replacement order is necessary, make the connection and treatment of the original explicit.</p>
    </section>
    <section id="close-the-adjustment" aria-labelledby="close-the-adjustment-title">
      <h2 id="close-the-adjustment-title">Finish the financial adjustment</h2>
      <p>Assign the extra collection or refund to someone who can verify its result. Sending an invoice leaves an amount due. Submitting a refund leaves an operation to follow through. Neither should disappear because the customer conversation has been marked resolved.</p>
      <p>Before returning money, check earlier and pending refunds and any open dispute. If a response is lost, investigate that operation before repeating it. A customer following up twice should not receive two credits for the same edit. Our <Link href="/developers/api-reference#refund-payment" prefetch={false}>payment adjustment guidance</Link> keeps that check tied to the original capture.</p>
      <p>For a Trolleys merchant, match the original capture and adjustment in the store’s Cybersource account to the corresponding MID’s activity in Back Office. Keep both references with the amended order. In the $180 to $210 example, the records should explain the original $180 and the separate $30 collection. Treat the revised $210 as the value of that same purchase when reconciling, so the amendment does not become a second sale.</p>
    </section>
    <section id="send-the-right-order" aria-labelledby="send-the-right-order-title">
      <h2 id="send-the-right-order-title">Make sure the warehouse gets the same answer</h2>
      <p>A financially correct amendment can still deliver the wrong parcel. Shopify notes that some connected apps do not recognize order edits. Confirm that the fulfillment service has received the revision, especially if picking has already begun.</p>
      <p>Ask the team to walk through one realistic change in its supported test environment: a captured order, a replacement item, an additional amount or refund, and the final fulfillment instruction. Verify the customer message as well as the payment result. The outcome should be one recognizable purchase, with an understandable history of what changed.</p>
      <p>Flexibility is valuable to customers. The merchant earns that flexibility by keeping the promise, the money and the parcel in agreement.</p>
    </section>
  </BlogArticlePage>;
}
