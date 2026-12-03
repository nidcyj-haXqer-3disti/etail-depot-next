import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { deliveryDateCommitmentArticle } from "./delivery-date-commitment-content";

export function DeliveryDateCommitmentPage() {
  return <BlogArticlePage article={deliveryDateCommitmentArticle}>
    <p>A customer chooses Friday because someone will be home to receive the order. The checkout accepts the date. In the warehouse, the same field appears as a note that nobody checks until the parcel is ready to leave.</p>
    <p>The form worked. The commitment did not.</p>
    <p>A delivery calendar is worth adding when the choice changes what the business will do. Otherwise it can turn a useful estimate into an apparent promise, without giving the team any way to keep it.</p>
    <section id="what-the-date-means" aria-labelledby="what-the-date-means-title">
      <h2 id="what-the-date-means-title">Decide what choosing a date actually does</h2>
      <p>An estimated arrival tells the customer what is likely under the current plan. A preferred date tells the business what the customer would like. A confirmed delivery slot commits specific capacity. Those are different products, even when the same calendar control could display all three.</p>
      <p>If the store only knows a carrier’s expected transit range, an honest range may be better than an unrestricted date picker. Shopify’s manual delivery dates, for example, calculate estimates using fulfillment time and transit time. That calculation is not evidence that a customer has booked a particular delivery appointment.</p>
      <p>If the business accepts requests but confirms them later, say so before payment and identify the next step. Consider whether taking payment before confirming a date makes sense for this purchase. For a customer buying for an event, the date may be the reason to buy at all.</p>
      <p>A booked slot needs a different process. The business must be able to commit the stock, preparation and delivery capacity needed for that order. A customer should not select an apparently available appointment and then discover that the calendar was only collecting suggestions.</p>
    </section>
    <section id="capacity" aria-labelledby="capacity-title">
      <h2 id="capacity-title">Let the operation define the available choices</h2>
      <p>Start with the limiting work. A flower order may depend on the delivery route, while a large furniture order may need a crew, vehicle and customer access arrangement. The calendar should reflect the constraint that can actually prevent fulfillment, not just the dates the warehouse is open.</p>
      <p>Availability must apply to the full basket. A ready item and an item awaiting production cannot share the earlier arrival promise merely because the first one qualifies. If separate deliveries are supported, show which items belong to each date and what that costs. Our <Link href="/company/blog/mixed-cart-shipping-costs" prefetch={false}>mixed cart article</Link> explains why one delivery label can conceal several different promises.</p>
      <p>Preparation time and order cutoffs also matter. A date available at noon may no longer be possible later that afternoon. Recheck when the customer changes quantity, destination or delivery option, and again before the purchase is committed. If another customer has taken the final slot, offer the remaining choices without silently assigning a different day.</p>
      <p>A slot can be temporarily held or confirmed later, depending on the supported system. Establish that behavior with the web and operations teams. Do not display a reservation countdown if the calendar cannot actually hold capacity, and do not use a successful payment as a substitute for an unconfirmed booking.</p>
    </section>
    <section id="same-date" aria-labelledby="same-date-title">
      <h2 id="same-date-title">Keep one meaning from selection to confirmation</h2>
      <p>The date should remain attached to its destination. A person ordering from another time zone may be buying a delivery for someone at home. Show the selected delivery day in the destination’s calendar. Where the promise includes a time window, identify the applicable local time zone rather than relying on the buyer’s current device setting.</p>
      <p>Order cutoffs describe a different event. A warehouse cutoff can use the shipping origin’s time zone while the delivery appointment uses the destination’s. Explain each where it matters. Avoid an unqualified “today” that could refer to different dates for the customer and the business.</p>
      <p>Make the selection usable without precise tapping or a mouse. W3C’s date picker example addresses keyboard navigation, focus and announcements, but it is an implementation example rather than a certification of a store’s calendar. Test the actual control on phones and with assistive technology, including unavailable dates and changing an earlier choice.</p>
      <p>The final summary, saved order and customer message should all say whether the date is requested, estimated or confirmed. Save the selection and its meaning with that order. Today’s calendar cannot explain what a customer agreed to last week.</p>
      <p>Then follow a purchase all the way to the person scheduling the work. If that person cannot see and act on the date, the calendar has added confidence to the checkout without adding reliability to the sale.</p>
    </section>
  </BlogArticlePage>;
}
