import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { bundleStockEconomicsArticle } from "./bundle-stock-economics-content";

export function BundleStockEconomicsPage() {
  return <BlogArticlePage article={bundleStockEconomicsArticle}>
    <p>The bundle began as a sensible way to sell a dispenser with spare refill bottles. Both were plentiful. Now the refills still fill a shelf, while only twelve dispensers remain before the next replenishment.</p>
    <p>The promotion report may still look healthy. The bundle sells at the planned price and earns a positive contribution. Yet every bundle uses a dispenser that could serve another purchase. The scarce component has changed the decision even though the offer has not changed on screen.</p>

    <section id="scarce-component" aria-labelledby="scarce-component-title">
      <h2 id="scarce-component-title">One component can become the real limit</h2>
      <p>Suppose a hypothetical bundle uses one dispenser and contributes $12 after its goods, packing, delivery and payment costs. A standalone dispenser order contributes $16 after its own variable costs. Tax collected for authorities is excluded; assume no returns or additional campaign costs for this comparison.</p>
      <p>If twelve bundles sell, those twelve dispensers support $144 of contribution. If twelve standalone orders sell instead, they support $192. The difference is $48. The bundle remains a positive sale, but it uses the limited stock in a way that leaves less contribution during this period.</p>
      <p>That conclusion has demanding assumptions. There must be enough demand for twelve standalone orders, the stock must not be replenished in time to serve both groups, and the fulfillment costs must reflect each real purchase. Otherwise, the alternative $192 may be a number the store could never earn. These are invented figures to expose the choice, not evidence of how your customers will behave.</p>
      <p>This is a short term stock allocation comparison. It does not mean changing accepted orders or refusing an item already promised to a customer. Nor does it establish the business’s final profit: contribution still has to cover fixed costs.</p>
      <p>The right comparison may also favor the bundle. It might be the only offer that sells the remaining refills, or the complete kit customers need. Estimate any benefit from clearing those refills separately and avoid counting their margin twice. A hoped for repeat purchase should remain an assumption until there is evidence for it.</p>
      <p>Our article on <Link href="/company/blog/smaller-bundle-processing-costs" prefetch={false}>smaller bundles</Link> asks whether a new pack adds demand or displaces a larger order. Here the immediate constraint is the component: which purchases can the remaining stock actually serve before more arrives?</p>
    </section>

    <section id="available-is-not-ready" aria-labelledby="available-is-not-ready-title">
      <h2 id="available-is-not-ready-title">Available stock is not necessarily a ready parcel</h2>
      <p>A complete bundle needs the right quantity of every component. Shopify’s documented calculation divides each component’s available inventory by the quantity needed, then uses the lowest whole number. Its treatment also depends on inventory tracking and whether a component can continue selling when out of stock. Check the settings behind the displayed availability.</p>
      <p>A store may have enough stock in total while lacking a complete set at the place that packs the order. Shopify Bundles documents overall stock tracking rather than tracking bundles by location. Its bundle guidance also says shipping rates follow the component products’ shipping profiles.</p>
      <p>That creates a practical review point, not a prediction that every bundle will split. Find where the actual components are held and how the order would be fulfilled. A transfer, a second parcel or a wait for replenishment can change the economics and delivery promise. A bundle badge does not make those movements disappear.</p>
      <p>Compare the proposed fulfillment arrangement with the original one. If sending a refill separately consumes the saving from packing products together, the old price may no longer support the offer. If waiting is acceptable, explain the supported timing before payment. Do not quietly treat the first available parcel as completion of the whole kit.</p>
    </section>

    <section id="changed-offer" aria-labelledby="changed-offer-title">
      <h2 id="changed-offer-title">Change the offer deliberately</h2>
      <p>Choose a response for future purchases before the last component disappears. You might pause promotion, limit the available quantity, build a different bundle or retain the offer because its customer value justifies the cost. Use the replenishment window and actual demand to decide. A permanent price change is a large response to a shortage that may be brief.</p>
      <p>If you substitute an item, revisit the whole proposition. Confirm compatibility, quantity, delivery and the comparison behind the advertised saving. Removing a component while retaining the old bundle name and saving asks the customer to buy a different purchase under the original promise.</p>
      <p>Price maintenance needs an owner as well. Shopify says changing a component’s price does not automatically update the Shopify Bundles price. After a component price or bundle content changes, check the offered total and any savings statement against the actual products customers can buy.</p>
      <p>Rehearse the basket change before accepting new orders. The <Link href="/company/blog/choosing-an-ecommerce-shopping-cart-for-your-store" prefetch={false}>shopping cart article</Link> covers stock changes and discount recalculation. For a Trolleys checkout, carry the changed bundle through <Link href="/developers/testing" prefetch={false}>payment testing</Link> so its final order and payment amount agree. The payment connection does not decide whether the substitute is a fair replacement.</p>
      <p>The bundle deserves a fresh decision when its limiting item changes. Keep the customer’s complete purchase in view, then ask what else the same stock could realistically do for the business.</p>
    </section>
  </BlogArticlePage>;
}
