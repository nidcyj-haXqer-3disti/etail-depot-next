import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { splitWarehousePaymentArticle } from "./split-warehouse-payment-content";

export function SplitWarehousePaymentPage() {
  return <BlogArticlePage article={splitWarehousePaymentArticle}>
    <p>The first warehouse reports that its parcel has left. The second is still waiting for stock. Customer support sees one order and a payment label that was set before either team started picking.</p>
    <p>Now someone asks whether the rest of the order is paid for.</p>
    <p>Sending goods from several locations is an inventory decision. Collecting the right amount, at the agreed time, is a payment decision. The two need to communicate without becoming several independent instructions to charge the same customer.</p>

    <section id="one-commercial-order" aria-labelledby="one-commercial-order-title">
      <h2 id="one-commercial-order-title">Shipping responsibility can split. Payment responsibility cannot disappear.</h2>
      <p>Shopify can divide an order between locations when no single location can supply everything. That tells the fulfillment teams which goods to send. It does not, by itself, establish the payment arrangement for those goods.</p>
      <p>Give one person or approved order system responsibility for the financial state of the whole purchase. Warehouses report their assigned items, quantities and actual fulfillment events. The payment owner determines what those events permit under the account’s capture policy.</p>
      <p>That separation matters even when everything is automated. Shopify distinguishes capture after the entire order is fulfilled from capture per fulfillment. The latter has plan and provider requirements, and a payment method that does not support multiple partial captures can behave differently. A setting called fulfillment is not enough information to design the handoff.</p>
      <p>Nor should a store and its fulfillment app each independently decide when to collect. Shopify warns that overlapping automatic capture arrangements can conflict. Establish which integration sends the payment instruction and which systems only report progress.</p>
      <p>For Trolleys merchants, confirm that arrangement against the actual gateway, processor and store connection. Two shipping warehouses do not automatically require two merchant accounts. Keep the approved selling business and account mapping separate from the location that packed the parcel.</p>
    </section>

    <section id="amount-behind-each-parcel" aria-labelledby="amount-behind-each-parcel-title">
      <h2 id="amount-behind-each-parcel-title">Each parcel needs an amount that can be explained</h2>
      <p>Imagine an agreed order total of $240. Under the store’s supported allocation, $150 belongs to the first shipment and $90 to the second, including the relevant discounts and other order charges. A successful $150 capture does not make the entire $240 purchase paid.</p>
      <p>Keep the shipment reference connected to its line items, allocated amount, authorization reference and capture result. Preserve the relationship if a warehouse substitutes an item, splits a parcel again or cancels part of its assignment. A parcel number alone cannot explain which part of the sale was collected.</p>
      <p>Allocate shared charges deliberately. Applying the full shipping charge or an order discount separately to each parcel can make the captures add up to the wrong purchase. The store’s supported calculation should explain how tax, discounts, shipping and rounding reach the agreed total. Do not improvise a new tax calculation in the payment queue.</p>
      <p>A tax correction needs the same handoff. First confirm the corrected tax treatment through the store’s responsible tax process, then revise the order and shipment allocations and give the customer an accurate total. A corrected invoice does not increase an existing card approval. Check whether the revised amount can be collected through the supported payment process before either warehouse treats it as ready.</p>
      <p>If the correction reduces an uncaptured amount, update the eligible capture instruction and check what happens to any unused hold. If the affected amount was already collected, a smaller revised order does not itself return it. Keep the necessary payment adjustment separate from the corrected tax record.</p>
      <p>Then confirm what the authorization permits. Some eligible arrangements support several captures against one approval; others require another authorization for a later shipment. Cybersource’s Global Payments capture guidance describes the latter approach for partial fulfillment. Generic multiple capture documentation is not evidence that your account has that capability.</p>
      <p>The customer needs a readable version of the same record. Where separate shipments produce separate charges, explain which items and amount each covers. Stripe’s multiple capture guidance recommends communicating shipment amounts before purchase and again when each shipment goes out. That is more helpful than asking the customer to recognize an unexplained sequence of payments.</p>
    </section>

    <section id="own-the-unfinished-part" aria-labelledby="own-the-unfinished-part-title">
      <h2 id="own-the-unfinished-part-title">The remaining shipment is where the policy gets tested</h2>
      <p>The difficult case is often the second parcel. Its authorization may be approaching expiry, the customer may have canceled an item, or a capture request may have lost its response. The first warehouse’s completed status answers none of those questions.</p>
      <p>Keep unfinished shipments visible alongside the verified financial state. If a response is missing, investigate the original request before another team tries again. If the goods will not be supplied, determine whether the relevant amount is still authorized or already captured before choosing the supported correction.</p>
      <p>Ask the web team to test that awkward sequence: first parcel complete, second delayed, customer amendment, then a missing payment confirmation. Our <Link href="/developers/testing#acceptance-tests" prefetch={false}>checkout testing guidance</Link> gives that work a place in the launch review. Each participant should know what to report and who resolves the exception.</p>
      <p>Reconciliation should still reach one understandable purchase. Match the individual capture records to the order and then compare gateway and merchant account activity through the <Link href="/services/reconciliation" prefetch={false}>reconciliation process</Link>. A shipment marked complete is evidence about fulfillment, not a replacement for a confirmed financial result.</p>
      <p>The customer bought from one business. Several warehouses can help that business deliver. They should not leave the customer or the support team to assemble the payment story afterward.</p>
    </section>
  </BlogArticlePage>;
}
