import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { shopifyRoundingDifferenceArticle } from "./shopify-rounding-difference-content";

export function ShopifyRoundingDifferencePage() {
  return <BlogArticlePage article={shopifyRoundingDifferenceArticle}>
    <p>The Shopify order shows $26.72. A reconciliation worksheet shows $26.73. Someone writes “rounding” beside the difference and moves on.</p>
    <p>That may eventually be the right explanation. At this point it is only a label. The merchant has not yet established whether a customer paid the wrong amount, the worksheet rebuilt the total differently or two unlike records were compared.</p>
    <p>A cent is small enough to escape attention and precise enough to reveal where the records stopped agreeing.</p>

    <section id="same-money" aria-labelledby="same-money-title">
      <h2 id="same-money-title">First compare the same money</h2>
      <p>Start with the final purchase the customer approved and the actual payment operation. Match the Shopify payment reference to the correct gateway account, then compare the currency, amount and operation type. Our <Link href="/company/blog/shopify-payment-timeline-failure-evidence" prefetch={false}>Shopify payment investigation article</Link> explains why the familiar order number is not always the provider’s search reference.</p>
      <p>An authorization, a partial capture, a refund and a net payout answer different questions. So do the original charge currency and a converted reporting currency. A spreadsheet column labeled Total can conceal those differences. Identify what the column contains before examining its arithmetic.</p>
      <p>Use the order as it stood for that payment. An edited order or a fresh calculation using today’s product prices may produce a different total without explaining the original transaction. Preserve the original tax and discount allocation, shipping charge and any other payment component, such as a gift card, alongside the gateway amount.</p>
    </section>

    <section id="where-rounding-happened" aria-labelledby="where-rounding-happened-title">
      <h2 id="where-rounding-happened-title">Find the step that created the cent</h2>
      <p>Consider two separate hypothetical item lines priced at $12.49 each, with an illustrative tax rate of 7%. Each line produces $0.8743 in tax. Rounding each to the nearest cent gives $0.87 plus $0.87, or $1.74. Applying the same rate to the combined $24.98 first produces $1.7486, which rounds to $1.75.</p>
      <p>The resulting totals are $26.72 and $26.73. The inputs are the same; the point at which rounding happens is different. These figures illustrate arithmetic, not the tax rate or treatment for a particular location.</p>
      <p>Shopify’s US tax guidance describes rounding tax on each line and adding those results after the store updates its settings to use US tax features. A reporting tool that instead rebuilds tax from the combined subtotal can therefore disagree with the recorded order. The useful evidence is the store’s actual calculation and line amounts, not a general claim that Shopify always differs from a gateway by a cent.</p>
      <p>Discount allocation can expose the same need to preserve the recorded result. A hypothetical $1 reduction divided across three equal lines cannot be represented as three identical amounts in cents while still totaling $1. One possible allocation is $0.33, $0.33 and $0.34. Replacing that allocation with three copies of $0.33 loses a cent. Check the platform’s actual allocation rather than prescribing that example as its algorithm.</p>
      <p>Request precision is another question for the integration team. Cybersource documents truncation to the permitted decimal places for its total amount field. That is different from assuming the provider will round an overprecise value the same way as a spreadsheet. Have the responsible team inspect the actual submitted value and applicable field rules; the presence of a cent does not identify its cause.</p>
    </section>

    <section id="repair-the-right-record" aria-labelledby="repair-the-right-record-title">
      <h2 id="repair-the-right-record-title">Correct the record that is actually wrong</h2>
      <p>If the customer’s agreed order and verified payment both show $26.72, a worksheet that reconstructs $26.73 needs a reporting correction. Sending a new charge or refund would change a purchase that already agrees.</p>
      <p>If the actual charge differs from the agreed total, investigate and resolve that difference through the supported payment process. Quietly changing the invoice or discarding the cent does not establish that the customer was charged correctly. The <Link href="/company/blog/successful-payment-wrong-amount-currency" prefetch={false}>incorrect successful payment article</Link> addresses that remedy.</p>
      <p>Keep the explanation with the order: which values were compared, which calculation produced the difference and which record was corrected. Then examine other orders using the same calculation path and retest that path. A useful reconciliation tolerance can organize work, but it should not turn an unexplained pattern into an accepted fact.</p>
    </section>
  </BlogArticlePage>;
}
