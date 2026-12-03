import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { promotionOrderReviewArticle } from "./promotion-order-review-content";

export function PromotionOrderReviewPage() {
  return <BlogArticlePage article={promotionOrderReviewArticle}>
    <p>The email is approved. The banner is scheduled. The store accepted orders yesterday, so the team assumes it is ready for tomorrow’s promotion.</p>
    <p>But tomorrow’s customer is being offered a different purchase. A discount changes the subtotal. A free gift adds an item. A delivery promise depends on a cutoff. The checkout may work perfectly according to its existing rules while failing the promise in the campaign.</p>
    <p>The final review needs someone to buy the offer in a controlled test, starting where the customer starts. Reviewing the banner and testing a normal payment are useful tasks. Neither proves that they agree.</p>
    <section id="changed-promise" aria-labelledby="changed-promise-title">
      <h2 id="changed-promise-title">Follow the promise that changed</h2>
      <p>Suppose a campaign advertises a gift above a spending threshold and faster delivery for orders placed before a deadline. The attractive basket is not the only one that matters. An order just below the threshold, a discounted basket that crosses it and a customer arriving after the cutoff reveal what the rules actually mean.</p>
      <p>Write the expected result before running those purchases. Otherwise, a team can watch the software produce a total and mistake that output for the intended policy. Marketing should be able to explain the eligible purchase; operations should be able to fulfill it; the web team should show the same decision in the storefront.</p>
      <p>Use the actual campaign entry route. A customer following a product link from a message might use an express checkout that skips the basket where the offer is explained. A returning shopper might have a previous discount in the cart. The question is whether the advertised terms survive those supported paths, not whether every screen was visited in the tester’s preferred order.</p>
      <p>Include the end of the offer. A scheduled campaign can stop advertising before a cached message, saved basket or recovery link stops referring to it. Decide which terms apply, then verify the explanation shown to a returning customer. A surprise at the end of the promotion is still part of the promotion’s experience.</p>
      <p>Our <Link href="/company/blog/ecommerce-discounts" prefetch={false}>discount article</Link> covers eligibility, combinations and contribution. This review puts that chosen policy into an order someone can inspect.</p>
    </section>
    <section id="whole-order" aria-labelledby="whole-order-title">
      <h2 id="whole-order-title">The payment result is one part of the purchase</h2>
      <p>Keep the order after the test reaches its last screen. Does it contain the correct variant, gift, discount allocation, delivery choice and customer promise? Can the person packing it recognize what the buyer was offered? Can support explain the same order without reopening the campaign planning document?</p>
      <p>Shopify’s published launch checklist includes different discounts, shipping arrangements, devices and failed transactions, followed by notification, fulfillment and refund checks. That breadth is useful even when a store is already trading: a payment result does not establish that the rest of the purchase is ready.</p>
      <p>Use the test method supported by your actual platform and gateway. A zero total order may exercise an order workflow without exercising the card payment route. Test mode and live processing are different settings; keep the test identifiable and confirm the intended live configuration before opening the campaign.</p>
      <p>For a Trolleys merchant, our <Link href="/developers/testing" prefetch={false}>payment testing guidance</Link> covers the approved connection, returned results and account records. Any real charge needs separate agreement with the appropriate account owner and cardholder. Testing the merchant gateway does not automatically validate promotion logic or warehouse instructions.</p>
      <p>A campaign that changes a bundle or adds a gift also deserves a return scenario. The customer’s original discounted order should remain the basis for the applicable refund and inventory treatment. Finding that a return cannot be explained after the campaign is much more disruptive than finding it during preparation.</p>
    </section>
    <section id="launch-decision" aria-labelledby="launch-decision-title">
      <h2 id="launch-decision-title">Decide what would stop the launch</h2>
      <p>Name the person who can delay the message or withdraw the offer when the tested order is wrong. A team that discovers a broken promise but cannot stop its announcement has completed the review without giving it any authority.</p>
      <p>Separate a cosmetic issue from a wrong amount, unavailable delivery promise, missing paid order or uncertain payment result. A launch decision needs the business consequence, the responsible person and the verified correction. It does not need every defect described as equally urgent.</p>
      <p>Record the configuration that passed and the changes made afterward. A last minute amendment to the threshold, gift, shipping rule or payment connection should trigger the relevant purchase checks again. It need not restart every unrelated task.</p>
      <p>Keep a way to handle customers who already saw or used the offer if it must be paused. Removing a banner does not resolve accepted orders or erase their terms. The response belongs to the merchant’s actual obligations and order history.</p>
      <p>The strongest final approval is an order the whole team can explain. It shows that the campaign is more than ready to be seen. It is ready to be bought.</p>
    </section>
  </BlogArticlePage>;
}
