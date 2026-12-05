import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { storeGrowthComparisonArticle } from "./store-growth-comparison-content";
import s from "./blog.module.css";

const storeActivity = [
  ["First existing store", "$40,000", "$36,000"],
  ["Second existing store", "$60,000", "$54,000"],
  ["New store", "Not open", "$30,000"],
  ["Business total", "$100,000", "$120,000"],
] as const;

export function StoreGrowthComparisonPage() {
  return <BlogArticlePage article={storeGrowthComparisonArticle}>
    <p>The new online store has opened, the group’s payment volume is up and the launch appears to have worked. At the review meeting, someone suggests increasing advertising across every store.</p>
    <p>Before approving the campaign, look at what happened to the stores that were already trading. A successful opening can lift the group total while concealing a decline in the existing business. Those are two different management questions, even when both fit into one dashboard tile.</p>

    <section id="two-results-one-total" aria-labelledby="two-results-one-total-title">
      <h2 id="two-results-one-total-title">The total and the existing stores tell different stories</h2>
      <p>Consider two hypothetical periods of 28 days. The figures below are USD captured card amounts before refunds, fees or other deductions, using the same definition in both periods. Both existing stores traded throughout; the new store opened for the second period.</p>
      <table className={s.comparison}>
        <caption>One expansion, two different results</caption>
        <thead><tr><th scope="col">Store</th><th scope="col">Earlier period</th><th scope="col">Later period</th></tr></thead>
        <tbody>{storeActivity.map(([store, earlier, later]) => <tr key={store}>
          <th scope="row">{store}</th>
          <td><span className={s.comparisonLabel} aria-hidden="true">Earlier period</span>{earlier}</td>
          <td><span className={s.comparisonLabel} aria-hidden="true">Later period</span>{later}</td>
        </tr>)}</tbody>
      </table>
      <p>Total captured volume grew 20%, from $100,000 to $120,000. The same two existing stores fell 10%, from $100,000 to $90,000. The new store contributed $30,000 while the existing stores lost $10,000 of volume. Together, those movements explain the $20,000 increase.</p>
      <p>The new store’s contribution is real. So is the decline elsewhere. Neither result establishes why it happened. Customers may have moved between the company’s stores, a product may have gone out of stock, or a payment method outside this card comparison may have become more popular. The aggregate number cannot choose among those explanations.</p>
      <p>Keep the whole business result beside the result for the existing stores. Then connect each to order counts, basket values, product availability and the relevant payment mix. Our <Link href="/company/blog/payment-analytics" prefetch={false}>payment analytics article</Link> explains why attempts, approvals and captured payments also need separate definitions. This comparison is a management view of payment activity, not a calculation of profit or available bank funds.</p>
    </section>

    <section id="keep-the-business-identifiable" aria-labelledby="keep-the-business-identifiable-title">
      <h2 id="keep-the-business-identifiable-title">A new account number is not a new store</h2>
      <p>Choose the stores included in the comparison before judging the result. Record the covered periods, trading days and treatment of openings, closures and interruptions. A store open for only part of one period should not quietly inherit a full period’s comparison.</p>
      <p>Keep excluded stores visible in the explanation. If a location closed, an existing-store view that removes it from both periods can describe the continuing locations, but it does not explain the business volume lost through closure. The full result still needs that contribution. Do not change the group of stores merely because the first comparison looks disappointing.</p>
      <p>The identity needs to survive administrative changes too. A renamed DBA, replacement merchant account or gateway migration does not by itself establish that a new business began trading. Keep the original payment references and account identifiers, then use a separate mapping to connect the history of the continuing store. Relabeling old transactions with the replacement MID would damage the record you need to investigate them.</p>
      <p>For Trolleys merchants, the welcome details pair the store and processing MID with its gateway account. Use that <Link href="/developers/getting-started#integration-access" prefetch={false}>store and account mapping</Link> to select each assigned MID in Back Office, then open the paired Cybersource account through authorized access. Keep the account identifiers with the exports. The merchant’s management records still need to explain openings, brand changes and which stores belong in the comparison.</p>
      <p>If the connection between old and new records is uncertain, show the limitation. A gap in the account mapping is not evidence that the older store stopped selling or that the replacement account created new demand.</p>
    </section>

    <section id="keep-the-measure-consistent" aria-labelledby="keep-the-measure-consistent-title">
      <h2 id="keep-the-measure-consistent-title">Check whether the measurement changed too</h2>
      <p>Even an unchanged store list can produce a misleading trend when the report definition changes. One period might show captures before refunds while another shows a net amount after refunds. A new dashboard label does not make those amounts comparable.</p>
      <p>A renamed field is a different situation. Shopify, for example, documents that several fields formerly labeled returns were renamed as sales reversals or reversed quantity while continuing to measure the same adjustments. Read the definition before treating a new label as a new business event, or assuming that an unchanged label still means what it did last month.</p>
      <p>When a calculation changes, use the same underlying records to compare the old and new definitions where possible. That shows the effect of the measurement separately from a change in trading. If both periods can be recalculated consistently, retain the earlier result and explain the revision. If the necessary detail is unavailable, mark the break in the comparison rather than presenting one continuous growth rate.</p>
      <p>Trolleys’ <Link href="/services/reconciliation" prefetch={false}>reconciliation service</Link> compares the corresponding merchant and gateway records. Those records help establish the payment activity behind the business review. They do not establish that a campaign caused growth, that each store improved or that a larger volume produced a larger profit.</p>
      <p>The useful result of the meeting may be to keep investing in the new store while investigating the older ones. A single rising total would not have suggested both actions. A good comparison leaves the owner with a better decision, not merely a better looking percentage.</p>
    </section>
  </BlogArticlePage>;
}
