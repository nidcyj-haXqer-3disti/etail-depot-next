import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { headlessShopifyRouteArticle } from "./headless-shopify-route-content";

export function HeadlessShopifyRoutePage() {
  return <BlogArticlePage article={headlessShopifyRouteArticle}>
    <p>The proposed storefront has the product experience you wanted: different navigation, a carefully designed configurator and no resemblance to the old theme. Before approving the build, follow the demonstration one step further. Establish where the customer will actually pay.</p>
    <p>Headless Shopify separates the customer facing storefront from the commerce system behind it. That gives the project room to change how people discover products and assemble a cart. The payment connection still needs a supported account, checkout route and way to produce an order your staff can manage.</p>

    <section id="name-the-checkout" aria-labelledby="name-the-checkout-title">
      <h2 id="name-the-checkout-title">Make the payment route part of the proposal</h2>
      <p>Shopify’s documented Storefront API cart flow provides a <code>checkoutUrl</code> that takes the buyer to Shopify’s web checkout. In that arrangement, the custom storefront hands the purchase to Shopify checkout. Selecting a frontend framework does not select a different payment provider.</p>
      <p>The proposal should name that destination and the payment connection intended for the store. Shopify manages provider activation through its payment settings, with the store owner responsible for adding or changing the provider. Confirm the exact supported setup before a designer makes promises about the final payment screen or a developer budgets for a replacement.</p>
      <p>For a Trolleys merchant using the approved Shopify connection, start with the <Link href="/resources/shopify-gateway-integration" prefetch={false}>Shopify gateway guide</Link>. The store and gateway account must be correctly paired, and the intended methods, currencies and capture arrangement confirmed. Custom presentation does not widen an account’s approval or enable every capability shown in a provider’s general documentation.</p>
      <p>A useful project brief therefore describes a complete purchase in ordinary language: the buyer chooses products here, completes checkout there, and the resulting order appears in the system the team uses. Resolve any disagreement about that sequence before estimating custom payment work.</p>
    </section>

    <section id="preserve-the-purchase" aria-labelledby="preserve-the-purchase-title">
      <h2 id="preserve-the-purchase-title">The handoff has to preserve the purchase</h2>
      <p>The boundary between storefront and checkout is part of the customer experience. A buyer who selected a particular variant, quantity or delivery destination should be able to understand the purchase that arrives at checkout. An attractive cart is little comfort when the customer has to reconstruct the order after leaving it.</p>
      <p>Shopify describes cart costs as estimates that can change at checkout. Its cart buyer identity also influences international pricing. Establish which information the storefront has collected and what checkout still needs, then make any change in the final price or currency clear before payment.</p>
      <p>Review the actual handoff with representative purchases. Follow a customer who changes the cart, a customer using a different shipping destination and, where supported, a returning customer who expects to remain recognized. These are acceptance cases for the implemented connection. A screenshot of each screen separately cannot show that the same purchase survived the journey.</p>
      <p>Shopify also advises requesting the checkout URL when the buyer is ready to proceed and refreshing it if stale. Your team does not need to prescribe the code. It does need a named owner for the handoff and a demonstrated recovery when a customer returns to an earlier cart.</p>
    </section>

    <section id="a-different-arrangement" aria-labelledby="a-different-arrangement-title">
      <h2 id="a-different-arrangement-title">An embedded payment form changes the question</h2>
      <p>A supplier may instead propose putting a gateway’s payment form directly into the custom site. Treat that as a separate integration proposal. Ask how it is supported with the chosen commerce arrangement, where the authoritative order lives and how payment results reach it.</p>
      <p>In Trolleys’ documented custom website route, the merchant’s server creates an authenticated Cybersource Unified Checkout session, the website displays hosted payment fields and the server verifies the result before fulfillment. That route needs its own account enablement and order handling. Inserting the fields into a headless storefront does not establish a supported Shopify payment connection.</p>
      <p>Etail’s <Link href="/developers/api-reference" prefetch={false}>custom checkout integration guide</Link> and Shopify guide describe different routes. Confirm the proposed arrangement with the responsible platform and payment teams before treating either guide as permission to combine them. A separate design may introduce work for order creation, status updates, cancellations and refunds that the original storefront estimate never included.</p>
    </section>

    <section id="accept-the-operating-store" aria-labelledby="accept-the-operating-store-title">
      <h2 id="accept-the-operating-store-title">Accept a store your team can operate</h2>
      <p>The acceptance demonstration should finish with the staff workflow. Have the team find the resulting Shopify order and its gateway reference, explain whether the payment is authorized or captured, and follow the supported correction or refund process. Use the agreed test environment and authorized validation procedure for that connection.</p>
      <p>Include a result that remains uncertain. Establish who investigates the original payment and how the store avoids another collection or premature fulfillment while that investigation continues. A customer returning to the storefront should not force staff to guess what happened in checkout.</p>
      <p>The final handover should leave the merchant with account access, the supported route, maintenance ownership and evidence from those purchases. That is the point at which the new storefront becomes a working business asset: the team can sell through it, explain its orders and resolve a payment without reconstructing the developer’s assumptions.</p>
    </section>
  </BlogArticlePage>;
}
