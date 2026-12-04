import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { wooCheckoutCompatibilityArticle } from "./woo-checkout-compatibility-content";

export function WooCheckoutCompatibilityPage() {
  return <BlogArticlePage article={wooCheckoutCompatibilityArticle}>
    <p>“Compatible with WooCommerce” sounds like the end of a payment integration discussion. For a merchant commissioning a checkout, it is the beginning. The store may use a Checkout block, classic shortcodes, a checkout extension or custom code that changes how the payment method reaches the customer.</p>
    <p>The buying decision concerns that particular store. A plugin’s name in the payment settings is useful evidence, but the promised outcome is a customer who can finish the intended purchase and staff who can manage it afterward.</p>

    <section id="name-the-connection" aria-labelledby="name-the-connection-title">
      <h2 id="name-the-connection-title">Start with the exact connection</h2>
      <p>Record the plugin’s full name, publisher and installed version alongside the WooCommerce, WordPress and hosting environment. Similar gateway names can describe different products with different setup instructions. Advice for an older Cybersource extension should not silently become advice for the Visa Acceptance Solutions plugin.</p>
      <p>The <Link href="/resources/woocommerce-gateway-integration#before-you-start" prefetch={false}>Trolleys WooCommerce guide</Link> uses Visa Acceptance Solutions by Visa Acceptance Solutions, without “SMB” in its name. It starts after the correct merchant account is ready for live payments with Unified Checkout. Its file access and certificate walkthrough is specifically for WordPress.com. On another host, have the web team confirm the protected certificate location and access instructions before copying any server path.</p>
      <p>Keep that account decision separate from the website installation. Confirm the store’s processing MID and gateway account pairing, the intended environment, enabled methods and agreed capture behavior. Downloading the right plugin does not approve another business, enable every wallet or make test credentials suitable for live payments.</p>
      <p>Have the supplier check the current plugin requirements against the environment being proposed. A general compatibility claim made before the hosting or plugin version was chosen leaves a material part of the proposal unanswered.</p>
    </section>

    <section id="choose-the-checkout" aria-labelledby="choose-the-checkout-title">
      <h2 id="choose-the-checkout-title">Block and classic checkout are different integration choices</h2>
      <p>WooCommerce’s block checkout needs a payment integration for that experience. Support for a classic checkout alone does not establish it. WooCommerce warns that an incompatible gateway may not appear as a payment option, and advises checking the extension’s documentation even when no warning is visible.</p>
      <p>The current Visa Acceptance Solutions documentation explicitly lists WooCommerce Checkout Blocks as supported. That is a reason to evaluate the supported block setup, rather than assume that this plugin requires classic checkout. It is still necessary to check the installed release, required features and other extensions used by the store.</p>
      <p>Keeping classic checkout can be reasonable when a necessary extension or customization has a confirmed compatibility gap and the classic arrangement remains supported. Make the reason specific. Identify the missing capability, its owner and what would allow the store to reconsider. Otherwise, a temporary workaround can become a permanent restriction nobody remembers choosing.</p>
      <p>If a return to classic is the agreed route, WooCommerce advises treating cart and checkout together. Test the resulting purchase as a whole. Replacing one page to make a payment option reappear does not demonstrate that address changes, discounts, shipping and order creation now agree.</p>
    </section>

    <section id="match-the-identifiers" aria-labelledby="match-the-identifiers-title">
      <h2 id="match-the-identifiers-title">The visible payment name does not establish the connection</h2>
      <p>Custom checkout work can introduce a less visible mismatch. The shopper sees a payment label, while WooCommerce uses internal identifiers to connect the displayed component to the payment processing code. Changing the label is not a repair for a broken internal connection.</p>
      <p>WooCommerce’s developer documentation distinguishes the block integration from the gateway that processes payment. The block’s server and browser registrations must use the matching method name. Its processing identifier, <code>paymentMethodId</code>, should match the gateway’s server side ID. These software identifiers are also different from the merchant account identifier supplied by the payment provider.</p>
      <p>The merchant does not need to edit these values. Ask the developer responsible for a custom component or bridge to establish that the displayed choice reaches the intended gateway, then demonstrate the resulting order and payment reference. Copying an identifier from a similarly named plugin can conceal the mismatch rather than resolve it.</p>
      <p>For an unmodified supported plugin, this belongs with its maintainer’s implementation. It is not an invitation to add a snippet that declares compatibility or suppresses a warning. Establish the supported connection before changing the evidence shown about it.</p>
    </section>

    <section id="accept-the-workflow" aria-labelledby="accept-the-workflow-title">
      <h2 id="accept-the-workflow-title">Buy the workflow your team needs</h2>
      <p>Evaluate the proposed checkout with representative purchases in the approved test setup. Include the enabled payment methods and relevant customer paths, then have staff locate the order, match its payment reference and explain the capture or refund action they would use. A working card field does not settle those operating questions. The Trolleys guide’s <Link href="/resources/woocommerce-gateway-integration#match-payment" prefetch={false}>payment record check</Link> shows which WooCommerce reference to find in Cybersource.</p>
      <p>Keep unresolved results visible and establish who investigates them before another attempt. Agree who maintains the gateway and any checkout customization after launch, including the compatibility review when either changes. Use separately authorized live validation where required by the account setup.</p>
      <p>If you sell subscriptions, include a renewal in the agreed test. The plugin’s documentation lists WooCommerce Subscriptions support, but a successful first purchase does not demonstrate the next collection or the transfer of saved payment details from another provider. Confirm those separately before moving existing subscribers.</p>
      <p>A useful decision records why this checkout fits, what was demonstrated and which limitations the business accepted. That gives the merchant a supported way to sell and a clear basis for the next change, instead of relying on a broad promise that the platform names match.</p>
    </section>
  </BlogArticlePage>;
}
