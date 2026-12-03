import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { shopifyDraftPaymentRouteArticle } from "./shopify-draft-payment-route-content";

export function ShopifyDraftPaymentRoutePage() {
  return <BlogArticlePage article={shopifyDraftPaymentRouteArticle}>
    <p>A customer calls to agree a purchase the storefront does not normally assemble. The merchant creates a Shopify draft order, adds the agreed items and sends an invoice. The customer will pay from the link in that message.</p>
    <p>The store’s ordinary cart may already have passed payment testing. That evidence is useful, but it does not show what this customer will see. The draft begins with staff decisions about the purchase, then asks checkout to carry them through to payment. That handoff deserves its own acceptance case.</p>

    <section id="which-payment-route" aria-labelledby="which-payment-route-title">
      <h2 id="which-payment-route-title">Name the route being tested</h2>
      <p>Shopify allows a draft order invoice or checkout link to take the customer to online checkout, where the customer enters their own payment information. That is the route to demonstrate when the business intends to collect through an invoice.</p>
      <p>Manually entering a card in the Shopify admin is a different route. Shopify limits that draft order feature to Shopify Payments. A Trolleys merchant should not read the presence of a Collect payment control as confirmation that its Cybersource connection supports the same administrative action.</p>
      <p>Mark as paid has another purpose: recording payment already received. Shopify says it does not capture that amount again. Using it to finish a test creates an order record without demonstrating the customer’s payment journey. It can also make the invoice link unusable. Our <Link href="/company/blog/manual-payment-override-fulfillment" prefetch={false}>manual payment override article</Link> follows the consequences when a status change releases fulfillment.</p>
      <p>For the intended invoice route, confirm the provider and enabled methods with the account team, then use the documented test arrangement. Cybersource supplies separate Shopify production and testing apps. A draft order is a kind of order, not a declaration that a payment is simulated. Agree any live validation separately.</p>
    </section>

    <section id="invoice-purchase" aria-labelledby="invoice-purchase-title">
      <h2 id="invoice-purchase-title">The link must still describe the agreed purchase</h2>
      <p>Use a representative draft with the actual kind of negotiated price, shipping choice or custom item the business sells. Write down what the customer should be asked to pay before opening the link. A plausible total at the end is weaker evidence than a match to the agreed offer.</p>
      <p>Shopify gives draft invoices choices about product price locking and customer discount codes. It also documents that checkout payment method customizations apply to draft checkouts even though the draft’s admin view does not show them. Review those choices from the customer’s checkout, where they affect the available route and final purchase.</p>
      <p>Include a draft that changes before payment. Shopify warns that adding a product after an invoice has been sent does not automatically update calculated shipping rates. An edited product list can therefore look current while its delivery price still needs attention. Confirm the revised offer and the link the customer is being asked to use.</p>
      <p>The test should preserve the customer relationship too. Use the intended contact and delivery details, then verify the resulting confirmation and order. If the invoice is for an existing customer, a successful payment under an unrelated test profile does not prove that their agreed treatment followed them into checkout.</p>
    </section>

    <section id="finish-with-evidence" aria-labelledby="finish-with-evidence-title">
      <h2 id="finish-with-evidence-title">Finish with the order and the payment</h2>
      <p>After the supported test purchase, find the resulting Shopify order and its provider reference. Compare the final amount and currency with the expected invoice, and establish the actual authorization or capture result for the configured flow. Sending an invoice, opening its link and creating an order are not interchangeable evidence of collection.</p>
      <p>Try an unsuccessful or interrupted attempt through the provider’s approved scenarios as well. Keep the original attempt traceable and check its result before asking the customer to use another link. Replacing the draft merely because confirmation was lost can leave two routes to collect for one agreed sale.</p>
      <p>The <Link href="/resources/shopify-gateway-integration" prefetch={false}>Trolleys Shopify guide</Link> explains the account and reference checks. The store’s team supplies the invoice, customer terms and order context. Acceptance is complete when those records tell the same story and staff can handle the next invoice without substituting a manual Paid label for the payment they meant to test.</p>
    </section>
  </BlogArticlePage>;
}
