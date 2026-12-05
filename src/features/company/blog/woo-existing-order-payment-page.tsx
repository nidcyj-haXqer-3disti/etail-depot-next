import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { wooExistingOrderPaymentArticle } from "./woo-existing-order-payment-content";

export function WooExistingOrderPaymentPage() {
  return <BlogArticlePage article={wooExistingOrderPaymentArticle}>
    <p>A merchant agrees a replacement part over the phone, creates a WooCommerce order and emails the customer a way to pay. During a later site migration, the team demonstrates a successful purchase through the new cart. The earlier order is still waiting in the customer’s inbox.</p>
    <p>That hypothetical sale has a different starting point. Its products and customer may already be recorded, and its payment link may have been sent before the change. The merchant needs to accept that journey on its own terms.</p>

    <section id="right-customer" aria-labelledby="right-customer-title">
      <h2 id="right-customer-title">Review the link as the customer who owns the order</h2>
      <p>WooCommerce provides several routes for paying an eligible unpaid order: an invoice email link, the Pay action in the customer’s account and the Customer payment page link available to staff. These routes lead to an existing order rather than asking the customer to assemble the basket again.</p>
      <p>The order’s ownership matters. When it is assigned to a registered customer, that customer must sign in to pay. An administrator opening the link under a different account can encounter a refusal because they are not the assigned customer. That result does not, by itself, establish a gateway failure.</p>
      <p>Use a designated test customer to review the assigned order through the supported test arrangement. For a guest order, WooCommerce can ask for its billing email before showing the payment form, depending on the session and order age. A guest route therefore needs its own review, including the verification the customer may encounter later.</p>
      <p>Keep those ownership checks intact. If a business customer wants a colleague to handle payment, establish the supported arrangement instead of removing verification or assigning the order to the store administrator to make a test pass. The person who can edit an order is not necessarily the person entitled to pay it through the customer page.</p>
    </section>

    <section id="existing-purchase" aria-labelledby="existing-purchase-title">
      <h2 id="existing-purchase-title">The payment page inherits an existing purchase</h2>
      <p>A manually created order needs a deliberate commercial review. Confirm the intended customer, items, agreed prices, shipping, tax, discounts and final currency before sending the request. The customer is arriving at a purchase your staff prepared, so a mistake can survive without the ordinary cart choices drawing attention to it.</p>
      <p>WooCommerce’s manual order workflow uses Pending payment when the customer still needs to pay. Creating the order, selecting a payment method or sending its details is not evidence of collection. Keep the amount requested separate from any payment already verified.</p>
      <p>If the customer has paid by another route, reconcile that fact before sending another request. If an earlier attempt has an unknown result, investigate it first. The invoice should not become a convenient way to start over while the original payment remains unexplained.</p>
      <p>The method attached to the order also deserves attention after a gateway change. WooCommerce retains a saved method on the order and can show it as Other when that method is no longer enabled. Ask the integration team how the actual existing order will use a supported payment route. A new cart successfully choosing the new gateway cannot answer that question.</p>
    </section>

    <section id="older-email" aria-labelledby="older-email-title">
      <h2 id="older-email-title">An older email remains part of the store</h2>
      <p>A migration can improve the current page while leaving previously sent messages untouched. Include a representative earlier invoice in the review, using safe test records. Follow its link through the expected site, any sign in or verification and the payment page. Arriving at the new homepage is an incomplete result.</p>
      <p>Check the amount still due and the order identity at the destination. An invoice link is useful because it connects the customer with a particular obligation. A route that quietly opens a new basket or a different order loses that connection even if the customer can eventually make a payment.</p>
      <p>WooCommerce documents a separate order payment endpoint. Have the web team review the assigned checkout page, endpoint and relevant customizations for the installed gateway. Do not assume that support for the store’s main Checkout block or classic checkout proves every existing order payment path works.</p>
      <p>If an older link cannot be preserved through the supported migration, give the customer a verified replacement for the same outstanding order and explain the change. Keep the request recognizable through the business’s usual contact route. Never ask for card details in an email reply as a workaround.</p>
    </section>

    <section id="finish-original-order" aria-labelledby="finish-original-order-title">
      <h2 id="finish-original-order-title">Finish against the original order</h2>
      <p>Complete the supported test flow and verify the resulting payment reference, amount, currency and order state. Distinguish authorization from capture and check what the customer sees afterward. For Trolleys merchants, the <Link href="/resources/woocommerce-gateway-integration" prefetch={false}>WooCommerce guide</Link> explains the approved Visa Acceptance Solutions connection and the corresponding gateway records.</p>
      <p>If the return is interrupted, preserve the existing operation and establish its outcome before requesting payment again. Cybersource’s guidance treats uncertainty as a reason to investigate, rather than evidence that a new invoice should be collected.</p>
      <p>The earlier invoice is part of the migration until its customer can finish the same purchase and staff can trace the result. Keep outstanding orders in the handover, so an email sent before the change does not become a sale nobody can finish afterward.</p>
    </section>
  </BlogArticlePage>;
}
