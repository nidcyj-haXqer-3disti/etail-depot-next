import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { channelPaymentAttributionArticle } from "./channel-payment-attribution-content";

export function ChannelPaymentAttributionPage() {
  return <BlogArticlePage article={channelPaymentAttributionArticle}>
    <p>The website team counts a paid order. The shop counts the same order when the customer collects it. At the monthly meeting, both teams have a reasonable explanation for the work they did. The combined sales total is still wrong.</p>
    <p>The problem is not that either team should disappear from the story. It is that one purchase is being used to answer several questions without keeping those questions separate.</p>
    <p>A business selling through several channels needs to know what brought the order, how the customer paid and who fulfilled it. Those facts can point to different places. A useful comparison preserves all of them while counting the underlying purchase only once.</p>

    <section id="same-order-different-questions" aria-labelledby="same-order-different-questions-title">
      <h2 id="same-order-different-questions-title">The same order can answer different questions</h2>
      <p>Consider a hypothetical $120 order placed on the website, paid online by card and collected at a shop. The order contributes $120 to a view of website purchases. Its verified card payment contributes $120 to the corresponding payment view. A local sales summary might assign the shop another $120 for handling it. Adding those three values would not describe $360 of business.</p>
      <p>A sales channel describes where the order entered the business. A payment method describes how an amount was paid. A fulfillment location describes where the work happened. A merchant account identifies the processing arrangement behind a payment. One label called Store cannot reliably stand in for all four.</p>
      <p>Shopify’s reports illustrate the distinction. Its sales channel field identifies the channel or app used to place the order. Its finance reports separately group payment activity by method and channel. Shopify also explains that sales reports describe orders and can include unpaid activity, while payment reports follow payments. A channel sales total is therefore not automatically a total of money collected.</p>
      <p>If the same hypothetical order instead used $20 of gift card value and a $100 card payment, the purchase would still be $120. The card report should not be forced to match the full order amount. Our article on <Link href="/company/blog/store-credit-and-card-order-payments" prefetch={false}>credit and card contributions</Link> follows that allocation through returns.</p>
    </section>

    <section id="work-moves-history-stays" aria-labelledby="work-moves-history-stays-title">
      <h2 id="work-moves-history-stays-title">Moving the work should preserve its history</h2>
      <p>Now imagine an online shipping order initially assigned to the main warehouse. A second location has the stock and takes over fulfillment. That operational decision needs a record of who will ship the goods. It is not evidence that the second location collected the original payment.</p>
      <p>Shopify supports changing the fulfillment location for eligible unfulfilled orders and selected items. Its documented process excludes local delivery and store pickup orders. Use the supported procedure for the actual order instead of assuming every location change works alike.</p>
      <p>Preserve the original order and payment references while recording the fulfillment change. If the business allocates sales credit or handling costs internally, keep that allocation identifiable as an internal decision. Do not replace the original merchant ID with the receiving location’s ID merely to make a location report look tidy.</p>
      <p>The distinction becomes useful when the customer returns something. For a Trolleys payment, find the original transaction in the correct store’s Cybersource account and check the permitted refund action and amount. Another location shipping the parcel or accepting the item back does not change that payment’s account. Keep the handoff attached to the original reference so it does not depend on an employee remembering the transfer.</p>
      <p>Our <Link href="/company/blog/accept-payments-online-and-in-person" prefetch={false}>online and in person payment article</Link> covers the customer handoff. For management reporting, the extra decision is how to acknowledge the shop’s contribution without creating another sale or another payment.</p>
    </section>

    <section id="the-missing-phone-order" aria-labelledby="the-missing-phone-order-title">
      <h2 id="the-missing-phone-order-title">A phone order can be missing only from the filter</h2>
      <p>A customer calls, an employee creates the order and the customer pays through a supported online link. Everyone may describe it as an online payment, while the reporting system classifies the order differently from a normal website checkout.</p>
      <p>Shopify documents draft orders for telephone and email sales, including invoices with checkout links. Its channel reporting identifies orders that began as drafts as Draft Orders. A report filtered to Online Store can therefore omit a phone order whose customer paid online. That is a reporting distinction to check before declaring the payment missing.</p>
      <p>The reverse mistake is importing the phone order again to make it appear in the website total. Find the existing order and verified payment first. Keep its original channel and record any separate internal category used for analysis. A payment taken outside the ecommerce platform also needs its own source record; a local paid label does not prove collection.</p>
      <p>For a Trolleys merchant, <Link href="/services/reconciliation" prefetch={false}>merchant and gateway reconciliation</Link> begins with the corresponding accounts and payment records. The store supplies the channel and fulfillment context. Confirm the approved telephone or payment link workflow separately; a reporting category does not authorize a new way to collect card details.</p>
      <p>The monthly comparison becomes more informative once each total has a purpose. The website can show orders it brought in. The shop can show pickups it handled. Finance can trace what was collected through each account. The same purchase can explain all three contributions without becoming three purchases.</p>
    </section>
  </BlogArticlePage>;
}
