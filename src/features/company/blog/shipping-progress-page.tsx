import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { shippingProgressArticle } from "./shipping-progress-content";

export function ShippingProgressPage() {
  return <BlogArticlePage article={shippingProgressArticle}>
    <p>“You are $10 away from free shipping” is more than encouragement. It tells the customer that taking a particular action will produce a particular result.</p>
    <p>If the shopper adds the suggested item and still faces a delivery charge, the problem is not solved by proving that the checkout calculated correctly. The storefront made a promise using a different picture of the order.</p>
    <p>The progress bar deserves the same care as the price beside the payment button. Its arithmetic, conditions and timing all contribute to what the customer believes they are buying.</p>

    <section id="what-counts" aria-labelledby="what-counts-title">
      <h2 id="what-counts-title">Count the purchase the offer actually covers</h2>
      <p>Consider a hypothetical store that offers free standard delivery at $75 of eligible physical goods. Its policy excludes gift cards. A basket contains $65 of those goods and a $20 gift card. The merchandise total is $85, but the qualifying amount is $65. A bar driven by the whole basket would announce success ten dollars too soon.</p>
      <p>This is an invented promotion rule, not a claim about every platform’s gift card treatment. Its purpose is to show why a plausible subtotal can still be the wrong input. Define the products, discount treatment, destination and delivery service the promise covers before deciding what to display.</p>
      <p>Discount treatment is a real configuration difference. WooCommerce documents a choice of checking the minimum before or after coupon discounts. Shopify’s shipping troubleshooting guidance says its price based rates use the discounted cart value before tax. Confirm your actual platform, apps and offer; do not copy one rule into a banner while checkout uses another.</p>
      <p>Even a correctly calculated gap can recommend the wrong addition. Suppose a qualifying subtotal is $3 below the minimum and another product receives a 10% discount. Adding a $3 product contributes only $2.70 toward that subtotal under the stated rule. The customer followed the prompt and still did not qualify.</p>
      <p>Evaluate recommended items using the value they add after applicable discounts and exclusions. If the interface cannot reliably predict the result, make the message conditional instead of presenting an exact promise. Our <Link href="/company/blog/coupon-field-discounts-shipping-total" prefetch={false}>coupon and shipping analysis</Link> explains the separate problem of a successful discount raising the final payment.</p>
    </section>

    <section id="what-is-known" aria-labelledby="what-is-known-title">
      <h2 id="what-is-known-title">Separate progress from confirmed eligibility</h2>
      <p>A cart can know what is in the basket while knowing little about the delivery. Until the destination is established, the customer may qualify for one area’s offer and fall outside another’s. A saved address may also be wrong for a gift purchase.</p>
      <p>Use wording that matches that uncertainty. Before the address is known, identify the eligible area and say that delivery eligibility will be confirmed. Once the address and basket meet the conditions, say which service is available free. When that service is selected and its charge is zero, the order summary can show that the benefit is applied.</p>
      <p>Those are different states. “Free standard delivery available” can be accurate while the customer has chosen a paid express service. “Shipping is free” is confusing beside a payable express charge. Keep the benefit attached to the option it actually covers.</p>
      <p>Product combinations matter as well as geography. Shopify’s troubleshooting guidance includes shipping profiles, fulfillment locations and the complete cart among the conditions to check. A threshold met by one set of items does not establish that every remaining delivery charge has disappeared. The promise must describe the actual basket.</p>
      <p>Useful wording can be short without hiding the condition. “Free standard delivery on eligible goods to this address” gives the customer something concrete to verify. It should appear only when those facts are established, not as a confident substitute for a rate the store has yet to calculate.</p>
    </section>

    <section id="when-it-changes" aria-labelledby="when-it-changes-title">
      <h2 id="when-it-changes-title">Explain the moment the promise changes</h2>
      <p>Removing an item, applying a code or changing the address should update the progress message and the delivery amount together. Explain the relevant change near the revised total. A celebration that stays visible after eligibility disappears leaves two competing statements on the same page.</p>
      <p>The update must also be understandable without watching the bar. W3C’s status message guidance explains how assistive technology can announce relevant changes without moving focus. Have the web team verify the actual text announcement and timing. Filling a bar with another color does not communicate why a shipping charge returned.</p>
      <p>Rehearse the moments when the offer changes, including a removed qualifying item and an expired code. Test returning to a saved cart as well as starting a fresh one. Shopify specifically warns that an abandoned checkout retains its earlier rates, so it should not be the sole evidence for testing current shipping settings.</p>
      <p>For a Trolleys merchant, compare the recalculated order amount with the verified operation in the correct store’s Cybersource account using the <Link href="/developers/testing#customer-journey" prefetch={false}>order and payment record checks</Link>. The message, delivery charge and payment should describe the same purchase. The progress message has done its job when the customer can explain the benefit they actually received.</p>
    </section>
  </BlogArticlePage>;
}
