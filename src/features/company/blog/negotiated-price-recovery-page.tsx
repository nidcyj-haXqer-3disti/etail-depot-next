import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { negotiatedPriceRecoveryArticle } from "./negotiated-price-recovery-content";

export function NegotiatedPriceRecoveryPage() {
  return <BlogArticlePage article={negotiatedPriceRecoveryArticle}>
    <p>Consider a buyer who agrees a price with the sales team and then receives a confirmed card decline. The next morning, another employee sends a replacement payment request. It contains the right products at their ordinary prices.</p>
    <p>The buyer now has two problems. They still need to complete payment, and they must prove that the business offered a different amount. A routine recovery has reopened a negotiation that both sides thought was finished.</p>
    <p>The remedy starts before sending another link. Give the person handling payment recovery a reliable record of what the customer was offered, which conditions apply and who can authorize a change.</p>

    <section id="recorded-offer" aria-labelledby="recorded-offer-title">
      <h2 id="recorded-offer-title">The replacement request needs a source of truth</h2>
      <p>A note saying “special price agreed” leaves too much work for the next employee. Was it a lower unit price, free delivery, a discount on the whole order or a fixed total including tax? Did it depend on a quantity, a particular specification or payment by a stated time?</p>
      <p>Keep the accepted version of the quotation or order where support can find it. The useful record connects the customer, items, quantities, currency, price adjustment and treatment of delivery and tax. Include any validity period and the person who approved the arrangement. That lets a colleague reproduce the actual offer instead of guessing from the last email.</p>
      <p>A confirmed decline tells the business that this payment attempt was not approved. It does not tell the employee whether the quote has expired or whether the merchant agreed to extend it. Resolve those commercial questions from the recorded terms and the person with authority, rather than from the error message.</p>
      <p>If an offer was conditional on payment by a deadline, decide what now applies before asking the buyer to pay again. An extension is a deliberate decision. A changed offer needs a clear explanation and the customer’s agreement. Neither should happen silently because someone generated a new checkout.</p>
    </section>

    <section id="rebuilding-the-order" aria-labelledby="rebuilding-the-order-title">
      <h2 id="rebuilding-the-order-title">A copied order can change the bargain</h2>
      <p>Starting again from the product catalogue can discard the very adjustment that made the sale possible. Even a duplicate command deserves inspection. Shopify documents that duplicated orders use current product information and do not carry over discounts or shipping rates. A familiar list of products is therefore insufficient evidence that the new request preserves the earlier purchase.</p>
      <p>Use the store’s supported order controls to represent the arrangement. Shopify, for example, supports custom line item prices and product price locks on eligible draft orders. The lock has exclusions, including bundles and subscription products. These are platform examples to check against the actual store, not capabilities supplied by the payment gateway.</p>
      <p>Shopify also exposes the product pricing lock when an invoice or checkout link is shared. Turning that setting off unlocks the draft’s product prices. The employee sending the request needs to understand that choice, particularly when catalogue prices have changed since the original conversation.</p>
      <p>The final comparison still belongs at the customer’s payment page. Check the whole total against the recorded offer, including delivery, tax and any other permitted adjustment. A product price lock does not, by itself, answer whether the customer selected a different shipping method or whether every part of a quoted total has been reproduced.</p>
    </section>

    <section id="before-capture" aria-labelledby="before-capture-title">
      <h2 id="before-capture-title">Check the agreed amount again before capture</h2>
      <p>The same problem can occur after authorization, while the order is waiting for capture. A promotion ends or an employee edits a quantity, and a recalculation removes the earlier discount. Compare the changed record with the accepted order before collecting anything. Today’s catalogue or promotion rules do not explain, by themselves, what this customer agreed to buy.</p>
      <p>Shopify warns that some discounts recalculate after order edits and others do not. It also limits editing in certain payment states. Review the supported adjustment and the final total instead of assuming that opening an old order preserves every price decision.</p>
      <p>A hypothetical $500 authorization followed by an agreed reduction to $460 leaves a $460 purchase to collect. The earlier approval is not a reason to restore the $500 price. Shopify’s capture guidance limits collection to the authorized value and permits eligible partial captures, but that technical limit does not choose the merchant’s agreed charge.</p>
      <p>Confirm the current amount available to capture, its deadline and the operation the account supports. If the actual purchase has changed again, obtain agreement to the new terms and resolve the payment accordingly. Silently deleting the discount is not a correction to a payment problem.</p>
    </section>

    <section id="one-purchase" aria-labelledby="one-purchase-title">
      <h2 id="one-purchase-title">Keep the recovery attached to one purchase</h2>
      <p>The payment investigation comes first when the earlier result is uncertain. A timeout is not a confirmed decline. Find the original attempt before creating another collection request; otherwise the merchant can preserve the price while accidentally asking for it twice.</p>
      <p>Once the result is established, keep the replacement tied to the same commercial record. Identify which request the customer should use and check whether any earlier link remains payable. Use the provider’s supported controls for obsolete requests rather than assuming that sending a newer message disables the older one.</p>
      <p>For Trolleys merchants with Pay by Link enabled, our <Link href="/company/blog/how-to-create-a-payment-link" prefetch={false}>payment link article</Link> explains checking the agreed amount and matching the result to the order. The merchant still owns the quote and its validity. A payment tool cannot decide which promise the sales team intended.</p>
      <p>Keep a price commitment separate from a stock reservation or delivery slot. Preserving one does not automatically preserve the others. If availability or timing has changed, explain it before the new payment. The <Link href="/company/blog/checkout-session-expiry-recovery" prefetch={false}>checkout expiry article</Link> covers why those deadlines need separate answers.</p>
      <p>The buyer should finish this conversation knowing the current offer and how to pay for it. A well kept order record makes that possible without requiring the original salesperson to be present every time a card fails.</p>
    </section>
  </BlogArticlePage>;
}
