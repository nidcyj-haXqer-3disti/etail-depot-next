import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { shopifyPaymentButtonProvidersArticle } from "./shopify-payment-button-providers-content";

export function ShopifyPaymentButtonProvidersPage() {
  return <BlogArticlePage article={shopifyPaymentButtonProvidersArticle}>
    <p>Two customers buy the same item from the same Shopify store. One enters a card number. The other chooses an accelerated payment button. The orders look ordinary to the packing team, yet the person reconciling payments may need different provider records to explain them.</p>
    <p>That difference can be intentional. A checkout presents the merchant’s offer as one purchase experience, while its enabled payment methods can have different processing arrangements. The store needs to understand those arrangements before a missing report entry becomes a missing money alarm.</p>

    <section id="method-and-provider" aria-labelledby="method-and-provider-title">
      <h2 id="method-and-provider-title">The customer chooses a method</h2>
      <p>A wallet name describes a way for the customer to pay. It does not, on its own, identify the merchant’s provider account. Equally, two different buttons do not prove that the store has two different processors.</p>
      <p>Cybersource’s Shopify integration supports Apple Pay and Google Pay within Shopify checkout, with Shopify managing the communication with those wallets. Seeing those buttons therefore does not establish that the underlying card payment uses Shopify Payments. The enabled integration and actual transaction supply that answer.</p>
      <p>Shopify also documents an arrangement in which an eligible store uses one direct third party provider alongside Shopify Payments. The third party remains primary for cards, while Shopify Payments handles additional methods such as Shop Pay. Wallet routing depends on whether the third party offers that wallet.</p>
      <p>This arrangement has conditions. Shopify Payments must be supported in the store’s country, the direct provider must be active, and applicable Shopify Plus contract terms must permit it. Multi entity setups are excluded. Confirm the store’s eligibility and current settings rather than assuming that every provider or Trolleys account can use the arrangement.</p>
      <p>Review the charges under both agreements too; a payment routed through a different provider can carry different fees.</p>
      <p>The practical question is what the merchant has agreed and enabled for each offered method. Write that down in terms the people handling orders can use: the customer method, the expected payment provider and account, and where its transaction can be investigated. A list of logos leaves too much unexplained.</p>
    </section>

    <section id="actual-payment-route" aria-labelledby="actual-payment-route-title">
      <h2 id="actual-payment-route-title">The transaction identifies where it went</h2>
      <p>Expected routing is useful context. The actual transaction is the evidence for a particular sale. Expand the payment event in Shopify’s order Timeline and inspect its gateway information. Match the relevant payment reference to the appropriate provider record, keeping the account, amount, currency and operation together.</p>
      <p>The distinction matters when a provider report appears to omit an order. First establish whether that provider was supposed to handle it and whether the report includes the relevant payment stage. A successful authorization in one screen and a captured amount in another are not interchangeable descriptions of collected funds.</p>
      <p>Shopify’s documented combined arrangement also includes automatic recovery for eligible failed card transactions through Shopify Payments. That recovery does not cover wallets, local payment methods or recurring subscription charges. Follow the recorded outcome; the feature is not an instruction for staff to resubmit an uncertain payment through another account.</p>
      <p>Consider the two hypothetical customers again. If their purchases took different supported routes, a report from only one provider would be an incomplete view of the store’s sales. If both used the same provider, the wallet’s appearance would be a poor reason to search somewhere else. Evidence resolves either case.</p>
      <p>When validating a checkout arrangement, include each enabled method that the business intends to offer. Use the provider’s documented test environment and separately authorize any live check. Confirm the resulting order and payment records, rather than accepting the appearance of a button as the whole result.</p>
    </section>

    <section id="one-store-several-records" aria-labelledby="one-store-several-records-title">
      <h2 id="one-store-several-records-title">Give the store one usable view of several records</h2>
      <p>The customer should still receive a coherent order and a clear explanation of payment. Behind that experience, staff need the original provider and payment reference available when a return, investigation or dispute arrives. Current checkout settings cannot reconstruct every earlier transaction’s route.</p>
      <p>A refund needs to follow the supported workflow for the original payment. Cybersource’s follow on refund, for example, links to the capture being refunded. Choosing whichever provider is easiest to access today cannot transfer that original collection into a different account.</p>
      <p>Reconciliation should connect each order with its payment components and the relevant provider reports. Keep report definitions and processing stages visible so that the same sale is not counted twice simply because Shopify and a provider both describe it. A later bank deposit is another record to reconcile, rather than a substitute for identifying the purchase.</p>
      <p>For payments through Trolleys, match the store’s Cybersource references with the corresponding assigned MID in Back Office. The <Link href="/services/reconciliation" prefetch={false}>reconciliation service</Link> helps investigate differences between those records. Payments handled by a separate provider need that provider’s records too. Give the person reviewing the store’s totals both sets, with each order’s actual route preserved.</p>
      <p>A row of payment buttons can remain simple for the shopper. The merchant earns that simplicity by keeping a precise account of where each completed payment went and who can act on it afterward.</p>
    </section>
  </BlogArticlePage>;
}
