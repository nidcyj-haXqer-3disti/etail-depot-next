import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { wooVirtualOrderCaptureArticle } from "./woo-virtual-order-capture-content";

export function WooVirtualOrderCapturePage() {
  return <BlogArticlePage article={wooVirtualOrderCaptureArticle}>
    <p>Consider a hypothetical store selling a remote fitting appointment and a downloadable sizing chart. Neither purchase needs a parcel. One still needs a person to deliver a service; the other needs a working file and access permission.</p>
    <p>A payment process built around the warehouse can overlook both. There may be no shipment event to prompt collection, while a product setting may already have triggered it automatically. The merchant needs a capture decision that matches what was actually sold.</p>

    <section id="what-virtual-means" aria-labelledby="what-virtual-means-title">
      <h2 id="what-virtual-means-title">Virtual describes shipping, not the whole promise</h2>
      <p>WooCommerce’s Virtual setting removes the product’s shipping requirements. Downloadable is a separate setting that defines a file the customer can obtain. A product can be downloadable while still requiring shipping, such as a physical item supplied with a digital manual.</p>
      <p>The fitting appointment may be virtual without being downloadable. Marking it virtual does not mean the appointment has happened, nor does it establish that immediate collection is the agreed commercial arrangement. Keep the promised service and its delivery decision visible outside the shipping workflow.</p>
      <p>WooCommerce also distinguishes the normal order paths. After payment, an order made entirely of products that are both virtual and downloadable can go directly to Completed. A virtual service alone does not establish that same condition. Extensions and manual actions can change the path, so inspect the actual store’s behavior.</p>
      <p>These distinctions matter when staff copy a product or add a new variation. Choosing flags to remove a shipping field can affect more than the appearance of checkout. Classify the product according to what the business will deliver, then review the payment and access consequences.</p>
    </section>

    <section id="capture-trigger" aria-labelledby="capture-trigger-title">
      <h2 id="capture-trigger-title">Choose the event that actually collects the payment</h2>
      <p>The Visa Acceptance Solutions plugin for WooCommerce documents a Charge Virtual-Only Orders setting. When enabled, it automatically captures approved payments for qualifying orders containing only digital or virtual items. Confirm how the installed plugin classifies the store’s actual product combinations and whether that behavior matches the account’s agreed capture policy.</p>
      <p>A separate setting, Capture Paid Order, sends capture requests when an order is marked Processing or Completed. These are different triggers to understand together. Staff should know what an order status change can request before using it as an administrative shortcut.</p>
      <p>For the fitting appointment, decide when collection is appropriate with the account team. If capture is intended later, identify the supported event and its owner because a warehouse will never dispatch this service. If immediate capture is the approved arrangement, verify that it occurred rather than assuming an authorization proves it.</p>
      <p>Do not add an extra manual capture merely because a colleague is used to collecting when goods leave. Inspect the original operation and any pending capture first. The <Link href="/resources/woocommerce-gateway-integration" prefetch={false}>Trolleys WooCommerce guide</Link> calls for agreement on both capture settings and comparison of order and gateway records.</p>
    </section>

    <section id="access-and-result" aria-labelledby="access-and-result-title">
      <h2 id="access-and-result-title">A download and a payment need their own evidence</h2>
      <p>The sizing chart introduces another decision: when the buyer receives access. WooCommerce’s download settings can permit access after payment while an order is Processing or Completed, or require Completed status. The order also needs the correct file and download permission.</p>
      <p>A missing download link is therefore not automatically a missing payment. WooCommerce advises verifying payment before changing status or granting access, then checking the order’s permissions and current file. Moving an order to Completed just to make an email look right can conceal the real problem and, under a configured capture trigger, request a payment action.</p>
      <p>For an acceptance review, follow the customer’s purchase through the verified authorization and any capture, the resulting order state and the usable access or service instruction. A working file does not establish collection. A captured payment does not establish that the buyer received the right file or appointment details.</p>
      <p>Keep uncertainty visible on either side. If the payment result is unresolved, follow the supported investigation before another collection. If the payment is confirmed but access failed, repair that delivery against the original order instead of making the customer buy the product again.</p>
    </section>

    <section id="mixed-purchase" aria-labelledby="mixed-purchase-title">
      <h2 id="mixed-purchase-title">Review the purchase when its contents change</h2>
      <p>Now add a physical measuring tape to the same hypothetical basket. The purchase has a shipping obligation and no longer consists entirely of virtual items. That change deserves a new review of the effective capture and fulfillment path; a successful chart-only order has not tested it.</p>
      <p>Include the service alone, the downloadable item alone and the combination the store really offers in the approved test arrangement. Record which event requested capture and which event released access or work. Compare the amount and currency with the agreed purchase, including any delivery charge added by the physical item.</p>
      <p>The merchant’s rule should remain understandable after the product catalog grows. Each sale needs an owner for collection and an owner for delivery, even when there is nothing to pack. Virtual products remove a parcel from the story. They leave the payment and customer promise to finish.</p>
    </section>
  </BlogArticlePage>;
}
