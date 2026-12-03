import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { taxEstimateClarityArticle } from "./tax-estimate-clarity-content";

export function TaxEstimateClarityPage() {
  return <BlogArticlePage article={taxEstimateClarityArticle}>
    <p>The shopper enters a delivery address and the tax amount changes. The store sees a calculation using better information. The customer sees a price that moved just as they were ready to pay.</p>
    <p>The problem may be the earlier presentation rather than the new arithmetic. A number labeled “Total” can sound settled, even when the store still needs information to calculate part of it.</p>
    <p>Tax estimates are useful when they make a purchase more understandable. They become a source of distrust when the checkout gives an uncertain amount the appearance of certainty.</p>
    <section id="unknown-is-not-zero" aria-labelledby="unknown-is-not-zero-title">
      <h2 id="unknown-is-not-zero-title">An unknown amount is not a zero charge</h2>
      <p>Before the relevant address and order information are available, the interface may know the merchandise subtotal without knowing the applicable tax. Displaying “Tax $0.00” in that situation makes a different statement from “Tax calculated after address.” One describes an amount; the other describes unfinished work.</p>
      <p>If the system can offer a useful estimate, identify it as an estimate and explain the material basis in ordinary language. An estimate using a saved location should not quietly look final when the purchase will go somewhere else. Keep the distinction close to the amount rather than placing a general warning in the footer.</p>
      <p>Even familiar location details can have limits. California’s Department of Tax and Fee Administration notes that a mailing address or ZIP code alone does not always establish the correct sales tax rate and provides location lookup tools. That does not make every checkout a California tax problem. It illustrates why a location assumption can matter to a number shown before the final order details are known.</p>
      <p>The business still needs the right tax treatment for its products, customer and obligations. A checkout label cannot decide tax liability, exemptions or registration requirements. Have the responsible team establish those rules; the interface should describe what the configured process actually knows.</p>
    </section>
    <section id="show-the-change" aria-labelledby="show-the-change-title">
      <h2 id="show-the-change-title">Explain the change where the customer sees it</h2>
      <p>Keep the merchandise amount, delivery charge, tax and payable total distinguishable. If a corrected address changes the calculation, show the updated amount before the customer commits. If a discount changes both the item subtotal and tax, the customer needs to see the resulting order, not only a green promotion message.</p>
      <p>Tax included in a displayed price and tax added to that price are also different presentations. Shopify documents both approaches and settings that vary inclusion by customer region. Whichever applies to the store, the words and arithmetic should agree. A tax line describing an included amount should not make the shopper think it is being added a second time.</p>
      <p>A calculation failure deserves a different response from a legitimate zero result. If the tax service is unavailable, follow the approved platform and business fallback. Do not quietly replace missing information with zero simply to keep the payment button available. The customer should receive a clear next step appropriate to the actual state.</p>
      <p>Review the behavior after edits, not only on the first pass. A saved address, a pickup choice, an amended basket or a removed discount can leave the visible summary behind the current order. The relevant question is whether the customer can explain the amount they are now being asked to approve.</p>
    </section>
    <section id="payment-commitment" aria-labelledby="payment-commitment-title">
      <h2 id="payment-commitment-title">The payment decision needs its own clear amount</h2>
      <p>An early estimate is not permission to charge an unexplained later amount. At the supported point where the customer commits, show the current amount and what that action does. A normal full payment, a deposit and an authorization for later capture can have different meanings. The wording must match the actual approved arrangement.</p>
      <p>Google Pay makes a related distinction in its transaction options: an estimated total may change based on further details, while its immediate purchase option requires a final price. That is a specific integration requirement, not permission to relabel an estimate as final to enable a button. Our <Link href="/company/blog/checkout-button-pay-or-review" prefetch={false}>payment button article</Link> follows the difference between reviewing and buying.</p>
      <p>For Trolleys merchants, the store or its tax service prepares the order calculation; the payment connection needs the agreed amount for its supported flow. Include changed addresses and recalculated totals in the <Link href="/developers/testing" prefetch={false}>checkout testing</Link> the web team performs. A successful authorization does not establish that the earlier tax explanation was clear.</p>
      <p>A changing estimate can be honest. Let it look like an estimate while information is missing, and make the actual payment decision unmistakable when the customer reaches it.</p>
    </section>
  </BlogArticlePage>;
}
