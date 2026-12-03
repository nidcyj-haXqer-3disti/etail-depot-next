import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { bulkyDeliveryPromiseArticle } from "./bulky-delivery-promise-content";

export function BulkyDeliveryPromisePage() {
  return <BlogArticlePage article={bulkyDeliveryPromiseArticle}>
    <p>The customer has measured the room, chosen the cabinet and accepted the delivery charge. The disagreement begins later, when they learn that the service ends at ground level. They live upstairs.</p>
    <p>The store may have priced its carrier correctly. It has still sold something the customer understood differently. For a bulky purchase, “delivery” is part of the product decision, not merely a number added to the basket.</p>
    <p>A low charge for a service the buyer cannot use is not an attractive offer. It is an unresolved order.</p>
    <section id="service-behind-price" aria-labelledby="service-behind-price-title">
      <h2 id="service-behind-price-title">The price is for a particular service</h2>
      <p>Begin with where the item will be left and what the customer must arrange. Ground level delivery, placement inside a room, unpacking and assembly are different services. An appointment may establish when the customer needs to be present without promising any of the other work.</p>
      <p>FedEx Freight Direct, for example, describes separate levels for ground level delivery, delivery to a first ground level room and a premium service involving two people or a room of choice. Availability and conditions apply. The point for a merchant is not to copy those labels. It is to describe the service actually purchased under its own delivery arrangement.</p>
      <p>A customer choosing between two services needs the difference beside the price. Explain whether either includes carrying the product upstairs, removing packaging or assembling it. If an extra service is unavailable, say so before the buyer assumes that a larger charge will solve the problem.</p>
      <p>Ask for access information when it affects eligibility or cost. A residence with stairs, a commercial loading area and an address that the chosen vehicle cannot reach present different questions. Collect the details your delivery team will use, with a clear reason for asking. A generic notes box is a weak place to discover a condition that determines whether delivery is possible.</p>
      <p>Separate a delivery appointment from an arrival guarantee. A date requested at checkout is not necessarily a confirmed slot. Our article on <Link href="/company/blog/write-delivery-promise" prefetch={false}>delivery promises</Link> explains why preparation, transport and arrival need distinct treatment.</p>
    </section>
    <section id="unpriced-delivery" aria-labelledby="unpriced-delivery-title">
      <h2 id="unpriced-delivery-title">An unpriced delivery is still an unfinished decision</h2>
      <p>Some orders cannot be priced reliably from a product and ZIP code alone. The honest choice may be to obtain a delivery quote before asking the customer to authorize the purchase. Label that route as a quote request and explain what information is needed and what happens next.</p>
      <p>Do not display zero shipping because the rate service has no answer. Zero can mean the merchant is paying the delivery cost; an unavailable rate means the cost or service has not been established. Those situations should not produce the same customer promise.</p>
      <p>If the business offers a supported deposit or another staged arrangement, explain the agreed amount, what remains unresolved and when the customer will approve any further amount. That requires the actual account and ordering setup. An ordinary payment button is not permission to add an unknown delivery charge later.</p>
      <p>Mixed baskets deserve a deliberate decision. A small accessory might travel in the cabinet shipment or in a separate parcel. The customer should see whether adding it changes the charge or arrival plan. Showing one total is fine; hiding an essential difference inside it is not. The <Link href="/company/blog/mixed-cart-shipping-costs" prefetch={false}>mixed shipment article</Link> follows that distinction.</p>
    </section>
    <section id="same-purchase" aria-labelledby="same-purchase-title">
      <h2 id="same-purchase-title">Keep the delivery agreement with the order</h2>
      <p>The person answering a delivery inquiry needs more than the amount charged. Preserve the selected service, relevant access details, agreed price and any confirmed appointment with the order. The carrier instruction and customer confirmation should describe the same arrangement.</p>
      <p>A later request to change the destination or add carrying work needs its own review. Confirm whether it is possible, explain any new price and obtain the customer’s agreement before taking the next supported payment action. Do not quietly replace what the original charge was supposed to buy.</p>
      <p>For a Trolleys merchant, payment records help trace the amount and its status. They cannot establish which floor a cabinet belongs on. That promise lives in the store’s order and delivery records, and the merchant needs those records to agree.</p>
      <p>The customer should finish checkout able to picture the arrival: what comes, where it stops and what they still need to do. That is when the delivery charge becomes a price they can judge.</p>
    </section>
  </BlogArticlePage>;
}
