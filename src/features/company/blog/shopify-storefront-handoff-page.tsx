import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { shopifyStorefrontHandoffArticle } from "./shopify-storefront-handoff-content";

export function ShopifyStorefrontHandoffPage() {
  return <BlogArticlePage article={shopifyStorefrontHandoffArticle}>
    <p>Imagine a store that sells personalized aprons. The new theme displays the chosen color, embroidered name and gift message neatly inside a cart drawer. The owner approves the design. The first useful question for the payment review is less visual: will the person packing the order receive those same choices?</p>
    <p>A successful card payment can coexist with a missing gift message or the wrong personalization. The gateway may have processed exactly the amount it received. The merchant still has an incomplete sale to repair.</p>

    <section id="what-the-theme-controls" aria-labelledby="what-the-theme-controls-title">
      <h2 id="what-the-theme-controls-title">A theme change has a boundary</h2>
      <p>Shopify separates theme changes from the other parts of the store’s account. Replacing a storefront design is not itself a change of merchant account or payment provider. That distinction helps the business ask the right person to investigate a problem.</p>
      <p>The theme can still change how customers assemble the purchase and enter checkout. A different product form, cart drawer or express button can expose a route the old design did not emphasize. The payment service may remain unchanged while the information reaching it changes.</p>
      <p>Shopify warns that apps used with a theme need reactivation when the published theme changes. App blocks also depend on compatible themes and supported sections. Keep the installed app distinct from the part of it that actually appears and works in the replacement theme.</p>
      <p>A theme version update deserves a careful review too. Shopify can carry compatible custom code into an updated copy, but reports when code edits could not be included. That warning matters if an old customization carried a product instruction or controlled a route into checkout.</p>
    </section>

    <section id="carry-the-choice" aria-labelledby="carry-the-choice-title">
      <h2 id="carry-the-choice-title">Follow the choice beyond the cart drawer</h2>
      <p>For the apron store, use a purchase with a recognizable embroidered name and gift message. Change the color and quantity, edit the name, then continue from the drawer. Review the resulting checkout and order record. A drawer that redraws correctly has demonstrated its display; the later records establish what was actually submitted.</p>
      <p>Ask the product app’s supplier how each choice is stored. A product option, a separate paid item and a cart attribute are different mechanisms. The test should establish both what the customer is charged and what the merchant is expected to deliver. A correct total cannot substitute for the missing instructions.</p>
      <p>Shopify’s product page accelerated buttons can skip the cart, and its documentation says they do not support cart attributes. It also identifies possible conflicts with apps that interact with the cart. If the store relies on a cart attribute for a gift instruction or delivery choice, an attractive shortcut needs a compatibility decision before it becomes another way to buy.</p>
      <p>The actual storage method and purchase route determine what needs checking. Compare the ordinary cart route, the drawer and each enabled accelerated route the store offers. Our <Link href="/company/blog/product-page-wallet-checkout-cart" prefetch={false}>product page wallet article</Link> follows the separate question of which items a shortcut should purchase.</p>
    </section>

    <section id="checkout-extension" aria-labelledby="checkout-extension-title">
      <h2 id="checkout-extension-title">An installed checkout extension needs its own review</h2>
      <p>An app working in the storefront does not establish what it can do inside checkout. Shopify makes checkout UI extensions for the information, shipping and payment steps available only on Shopify Plus. Other extension locations have their own availability. Identify the particular place where the business needs the app to act.</p>
      <p>Suppose an extension displays a delivery instruction beside a payment option. Ask its supplier whether it supports the proposed provider, methods and customer path. A message designed for one method may be irrelevant when another method is selected, and a shortcut may change which parts of checkout the customer visits. Confirm what the extension actually reads or changes rather than inferring its behavior from its name.</p>
      <p>For Trolleys merchants, the <Link href="/resources/shopify-gateway-integration" prefetch={false}>Shopify guide</Link> covers the approved Cybersource connection. It cannot certify an unrelated theme, product app or checkout extension. Give each supplier the same proposed arrangement so that separate assurances describe the same purchase.</p>
    </section>

    <section id="evidence-before-publishing" aria-labelledby="evidence-before-publishing-title">
      <h2 id="evidence-before-publishing-title">Approve the order the new experience creates</h2>
      <p>Review the draft theme before publishing it, but keep the test environment explicit. A draft storefront is not a separate payment sandbox. Use the provider’s documented testing arrangement, and agree any live payment check separately. Etail’s <Link href="/developers/testing" prefetch={false}>testing guidance</Link> distinguishes those responsibilities.</p>
      <p>The evidence should follow the customer’s choices through the submitted order and its payment result, including a corrected selection and an unsuccessful attempt. Have the person who fulfills orders inspect the information they would actually receive. They are well placed to notice that a beautifully presented name never reached the packing instructions.</p>
      <p>Once the new theme is published, verify that the intended app configuration and customer routes are the ones now in use. Leave someone responsible for investigating a changed order, with a record of the theme and app changes. The design earns approval when it preserves the purchase the customer meant to make.</p>
    </section>
  </BlogArticlePage>;
}
