import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { shopifyFinalAmountArticle } from "./shopify-final-amount-content";

export function ShopifyFinalAmountPage() {
  return <BlogArticlePage article={shopifyFinalAmountArticle}>
    <p>Suppose a Shopify test order reaches its confirmation page, the payment is recorded and the total looks reasonable. The team marks the shipping app as tested. But the rate used for that purchase came from a fallback after the intended app failed to supply a quote.</p>
    <p>That is a possible outcome under Shopify’s documented backup rate behavior. It illustrates a gap in payment acceptance: a successful transaction can prove that an amount was accepted without proving how the store arrived at that amount. The missing evidence concerns the purchase the team intended to exercise.</p>

    <section id="which-shipping-rate" aria-labelledby="which-shipping-rate-title">
      <h2 id="which-shipping-rate-title">Establish which delivery price reached checkout</h2>
      <p>Shopify says backup shipping rates appear when all app or carrier calculated rates for a shipment fail and no other eligible rate is available. If another eligible rate exists, that rate can appear instead. An available flat rate can also be shown while calculated rates are working. A completed checkout alone cannot establish which dependency succeeded.</p>
      <p>For a test of a particular shipping app, preserve the selected service, price, destination and relevant quote evidence. Ask the person responsible for the app to establish that the expected response supplied that rate. A familiar delivery label or a plausible total is too little evidence when several paths can produce an offer.</p>
      <p>Also decide what a fallback is allowed to promise. The store must still be able to deliver the service the customer selected at a cost the business accepts. Successfully keeping checkout open does not settle whether that delivery promise works commercially.</p>
      <p>Evaluate the intended quote and the agreed failure behavior as separate cases using a supported test arrangement. Do not deliberately disrupt live shipping to manufacture a failure. When a quote is missing, keep that unresolved test visible even if another route lets the purchase finish. The working fallback is useful evidence about continuity, not a substitute for the missing app result.</p>
    </section>

    <section id="discount-actually-applied" aria-labelledby="discount-actually-applied-title">
      <h2 id="discount-actually-applied-title">Follow the discount into the order</h2>
      <p>A discount introduces another route to a reasonable looking total. The code may be present while its combination with another offer is ineligible, or the final purchase may receive a different eligible combination. The assertion to test is the saving the customer should receive on this purchase.</p>
      <p>Shopify documents product, order and shipping discount classes, with product discounts applied before order discounts and shipping discounts afterward. Combinations depend on the configured eligibility and supported rules. App supplied discounts also need support for those combinations. Do not infer the final saving by adding percentages printed on campaign artwork.</p>
      <p>Write the expected merchandise reduction and delivery charge before running the case. Then inspect what actually applied after the customer’s last relevant change, such as quantity, address or delivery selection. Include an eligible purchase and a deliberately ineligible comparison so that a discount appearing everywhere cannot pass as success.</p>
      <p>Keep the resulting order’s discount allocation with the final amount and currency. That record is more useful than a screenshot showing that a code was entered. If the result is wrong, establish whether eligibility, the combination or the payment amount diverged before assigning the problem to the gateway.</p>
    </section>

    <section id="recognize-the-tax-customer" aria-labelledby="recognize-the-tax-customer-title">
      <h2 id="recognize-the-tax-customer-title">Prove the intended tax treatment</h2>
      <p>A tax exemption test needs the intended customer as well as the intended basket. Shopify’s customer exemption guidance requires checkout with the email address on that customer’s record. An exempt test profile provides little evidence if the purchase uses another identity.</p>
      <p>Have the person responsible for the store’s tax setup establish the expected treatment for the customer, products, shipping address and price configuration. Use a taxable comparison where appropriate. This is a check that the approved configuration behaves as intended, not a way to determine who legally qualifies for an exemption.</p>
      <p>Check the tax component as well as the total. Shopify notes that a tax exempt customer can still pay the full listed product price when taxes are included. Its dynamic country based pricing has further qualifications. A lower total is therefore not a universal acceptance rule for an exemption, and equal totals do not prove that two purchases received the same tax treatment.</p>
      <p>Preserve the relevant configuration and final order evidence. If they disagree, investigate the identity and pricing setup rather than changing a real customer’s exemption merely to obtain the desired test result.</p>
    </section>

    <section id="accept-the-result" aria-labelledby="accept-the-result-title">
      <h2 id="accept-the-result-title">Accept the complete result</h2>
      <p>At the end, compare the expected purchase with the final Shopify order and the verified payment operation. Preserve the charged currency and distinguish the authorized amount from any later captured amount. An earlier cart estimate or a reporting conversion cannot replace those records.</p>
      <p>A zero total can validate a discount or order workflow, but it does not demonstrate card authorization. An uncertain payment result also remains uncertain even when the pricing calculation is correct. Resolve the original attempt before asking for another payment.</p>
      <p>For the approved Trolleys connection, the <Link href="/resources/shopify-gateway-integration" prefetch={false}>Shopify gateway guide</Link> explains the separate test and live routes and how to match the order’s payment reference with the gateway. Use the authorized validation procedure for that setup; installing a shipping or discount app does not expand the payment account’s supported capabilities.</p>
      <p>The acceptance record should let someone say which pricing path ran, which purchase it produced and what happened to its payment. That gives the merchant a sound basis for launch, including an honest account of anything the successful order did not establish.</p>
    </section>
  </BlogArticlePage>;
}
