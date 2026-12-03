import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { customizationCaptureReviewArticle } from "./customization-capture-review-content";

export function CustomizationCaptureReviewPage() {
  return <BlogArticlePage article={customizationCaptureReviewArticle}>
    <p>The payment has succeeded. The uploaded artwork cannot be printed.</p>
    <p>A customer can complete a perfectly functioning checkout for an order the workshop has not yet accepted. Perhaps the file is unusable, the requested material is unavailable or the dimensions require a different price. If the store captures automatically, someone now has to explain why a paid purchase is still being negotiated.</p>
    <p>Collecting before production is not inherently wrong. A clearly agreed deposit or payment in advance can be part of an approved business model. The difficulty starts when the customer thinks the purchase is settled while the merchant thinks it is still a request for review.</p>
    <section id="what-was-accepted" aria-labelledby="what-was-accepted-title">
      <h2 id="what-was-accepted-title">What did the customer just buy?</h2>
      <p>A fixed product with a short engraving is different from a commission that needs a feasibility review. In the first case, the merchant may be able to establish the price and specifications before checkout. In the second, someone may still need to decide whether the work can be done at all.</p>
      <p>Give the customer an accurate description of that commitment. Is this payment for an accepted order, a defined design service, an agreed deposit or something else? State what review remains, what happens if the specification cannot be accepted and when the delivery estimate begins. Those are purchase terms, not details to reveal only after a difficult file arrives.</p>
      <p>For a Trolleys account, the approved activity and delivery arrangement must fit what the business sells. Substantial advance payments and extended delivery require the applicable written approval. Do not change an ordinary stocked product checkout into a lengthy custom production arrangement merely because it accepts the same card.</p>
      <p>Keep the customer’s final specification identifiable. The version they approve should be the version used for pricing and production. An email approving a proof means little if the workshop opens an earlier attachment or the order still contains the original measurements.</p>
    </section>
    <section id="make-review-consequential" aria-labelledby="make-review-consequential-title">
      <h2 id="make-review-consequential-title">A review needs to change what can happen</h2>
      <p>If the business promises not to collect until it has accepted the specification, its capture process needs to respect that promise. A review badge which blocks production but leaves automatic capture running does not do the job.</p>
      <p>Map the actual trigger with the web team. It might be checkout completion, a timer, a fulfillment event or an authorized staff action. Then identify the product review result that must exist before that trigger is allowed to collect. Payment approval, production feasibility and the customer’s approval of the proof are separate decisions.</p>
      <p>Supported options vary. Shopify distinguishes automatic and manual capture and warns that an app’s capture automation can conflict with the store’s own setting. Its options also depend on the payment provider and method. A manual setting therefore needs verification across the methods customers actually use; it is not a universal switch that changes every payment.</p>
      <p>Waiting has a cost too. Authorization periods are limited, and a customer may take longer to approve a proof than the available window permits. Ask the provider which arrangement fits that real delay. Do not capture solely to preserve an expiring approval while representing the order as still unpaid or unaccepted.</p>
      <p>Where advance collection is the agreed and approved arrangement, retain it honestly. Review then determines whether the order can proceed, whether the customer needs to approve a revised offer or whether the collected amount must be corrected. It should not make an unsuitable order disappear into an indefinite queue of paid work.</p>
    </section>
    <section id="test-the-unmakeable-order" aria-labelledby="test-the-unmakeable-order-title">
      <h2 id="test-the-unmakeable-order-title">Test an order the workshop cannot accept</h2>
      <p>A successful test purchase proves little about this problem. In the supported test environment, use an unreadable file, a specification requiring a price change and an approval that never arrives. Follow what the customer sees, when collection is attempted and what reaches production.</p>
      <p>Check that rejecting or reopening a specification prevents the wrong next action. If the revised amount needs another payment decision, use the supported process and the customer’s agreement. An uncertain earlier payment result must be resolved before another collection is attempted.</p>
      <p>The Trolleys <Link href="/developers/testing#customer-journey" prefetch={false}>order and payment checks</Link> give the web team a foundation. The merchant supplies the part a gateway cannot know: which specification it has agreed to make, at which price and within which delivery promise.</p>
      <p>A good custom order experience lets the customer understand the commitment and lets the workshop honor it. The payment should mark the right decision in that process, rather than force the team to invent an explanation afterward.</p>
    </section>
  </BlogArticlePage>;
}
