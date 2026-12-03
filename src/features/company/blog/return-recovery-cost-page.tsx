import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { returnRecoveryCostArticle } from "./return-recovery-cost-content";

export function ReturnRecoveryCostPage() {
  return <BlogArticlePage article={returnRecoveryCostArticle}>
    <p>A customer is owed a refund for a damaged item. The store can buy a return label for $9 and spend another $5 receiving and inspecting the parcel. After that work, the item is expected to recover only $6.</p>
    <p>In this hypothetical case, getting the product back consumes another $8 before considering any cost of selling it again. The return may be following the usual procedure while making the loss larger.</p>
    <p>That does not mean every inexpensive item should stay with the customer. It means the decision to recover an item deserves its own reason. The remedy owed to the customer and the value of bringing the goods back are related questions, but they are not the same question.</p>

    <section id="the-next-dollar" aria-labelledby="the-next-dollar-title">
      <h2 id="the-next-dollar-title">Compare the next cost with what comes back</h2>
      <p>Start with the customer’s claim and the remedy that follows from the purchase terms and applicable requirements. Do not make the refund smaller because the merchant finds the return expensive. Once the remedy is established, compare the available ways of completing it.</p>
      <p>For the illustration, assume the same full refund is owed whether the item comes back or the store waives the return. The label and handling would cost $14 to recover an item worth an estimated $6, leaving a negative $8 incremental result. Forgoing that recovery avoids those extra costs; it does not recover the original sale or make the refunded order profitable.</p>
      <p>Use realistic recovery value. The original selling price is not a reliable estimate for an opened, damaged or seasonal item. A returned product may need testing, missing parts, repacking or a discounted sale. Do not count the recovered item as cash already received, and avoid counting the same inventory value and later sales proceeds as two separate recoveries.</p>
      <p>Some costs have already happened. Outbound shipping and the original processing fee may remain whichever option the store chooses. Keep them in the overall order result, but do not present them as savings from skipping the return. Our article on <Link href="/company/blog/bundle-discounts-after-partial-returns" prefetch={false}>what remains after a partial return</Link> makes the same distinction between recovered stock, money and contribution.</p>
      <p>The numbers are estimates until the item is inspected. A representative history of comparable returns is more useful than the best resale outcome anyone remembers. Compare the cost and condition by product and return reason before deciding that all goods below a particular price should follow one rule.</p>
    </section>

    <section id="a-reason-to-recover" aria-labelledby="a-reason-to-recover-title">
      <h2 id="a-reason-to-recover-title">Sometimes the item matters more than its resale value</h2>
      <p>A recurring defect may need inspection. A supplier claim may require the actual item. A product could contain customer data or need controlled handling. Those are reasons to examine the recovery process even when another sale is unlikely. Record the reason rather than hiding it inside an assumption that every return will be resold.</p>
      <p>Safety requires a separate decision. Do not tell a customer to keep using, donate or casually discard a product simply because return freight is expensive. For a recalled consumer product, the CPSC directs people to the specific recall notice for the applicable remedy and instructions. A normal returns rule is not a substitute for those instructions.</p>
      <p>Sales channels can impose their own conditions. Walmart Marketplace documents Keep It rules that allow eligible refunds without a return and limits alternative resolutions to authorized arrangements. Its rules are an example of a controlled channel process. A merchant should not assume the same discretion exists on every marketplace or that a setting in one channel governs its own website.</p>
      <p>If inspection is necessary, choose a supported way to obtain it and explain the next step. If recovery is not necessary and your policy permits waiving it, be equally clear that the customer does not need to ship the item back. Avoid sending a label and a “keep the item” message from different teams for the same case.</p>
    </section>

    <section id="close-without-a-parcel" aria-labelledby="close-without-a-parcel-title">
      <h2 id="close-without-a-parcel-title">Close the case without inventing a warehouse arrival</h2>
      <p>A waived return still needs an order record. Identify the item, quantity, reason, approved remedy and the decision that no shipment is required. Record the actual financial result separately. A refunded order is not proof that the product arrived back in stock.</p>
      <p>Shopify, for example, permits a refund without creating a return and separately offers a restocking choice. The operator must still describe what happened accurately. Do not increase available inventory for a product that remains with the customer, or erase the complaint because there is no return tracking number.</p>
      <p>Check for earlier adjustments and any open payment dispute before carrying out the supported action. Another colleague should see that this item has already been dealt with. A repeated message from the customer may be about a missing confirmation, rather than a request for another refund.</p>
      <p>For a Trolleys merchant, <Link href="/services/refunds" prefetch={false}>refund handling</Link> connects the eligible payment action to its reference and outcome. Your store decides the physical return process. If the money cannot be traced, our team can help review the relevant merchant and gateway records; a payment result cannot establish the condition or whereabouts of the product.</p>
      <p>Review these cases together when the same product keeps causing trouble. A clearer description, sturdier packaging or a supplier correction may prevent the next complaint. Waiving return freight can be a sensible response to one order. It should not make a product problem disappear from the business’s view.</p>
      <p>Getting the box back is not always a recovery. Sometimes it is another expense. The better decision leaves the customer with the remedy they are owed and the merchant with an honest account of why the goods did, or did not, come back.</p>
    </section>
  </BlogArticlePage>;
}
