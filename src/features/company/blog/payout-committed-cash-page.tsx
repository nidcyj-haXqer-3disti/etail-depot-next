import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { payoutCommittedCashArticle } from "./payout-committed-cash-content";

export function PayoutCommittedCashPage() {
  return <BlogArticlePage article={payoutCommittedCashArticle}>
    <p>A deposit clears, and a stock purchase that looked difficult yesterday suddenly feels affordable. Before placing the order, finance needs to know which obligations the deposit also has to cover. The customer may have paid for more than the product.</p>
    <p>Employee tips, collected sales tax and shipping charges can all contribute to the amount processed. They do not have the same legal treatment or commercial purpose. Treating the whole deposit as free spending money can leave the business short when its next obligation falls due.</p>

    <section id="money-owed" aria-labelledby="money-owed-title">
      <h2 id="money-owed-title">Some amounts come with obligations</h2>
      <p>Employee tips are not simply extra revenue available to the employer. For employees covered by the Fair Labor Standards Act, the US Department of Labor explains that employers cannot keep employees’ tips. It also says the tips due must be paid by the regular payday; payment cannot be held up while the employer waits for the card company to reimburse it.</p>
      <p>A required service charge is different from a voluntary tip under that federal guidance. State requirements can provide additional protections, including restrictions on deducting card fees from tips. The business’s payroll arrangements need to follow the rules that apply to its workers, rather than treating every checkout line labeled “service” the same way.</p>
      <p>Collected sales tax creates another obligation, with rules that depend on jurisdiction. New York provides a clear example: its tax department describes a registered sales tax vendor as a trustee for the state and says collected tax cannot be used for other business or personal expenses. That is a New York rule, not a claim that every state has identical requirements.</p>
      <p>The practical point is not to estimate tax obligations from whatever the payment provider deposited. The underlying sale, applicable tax rules and any valid adjustments determine what the business must account for. A processing deduction does not by itself establish a smaller amount due to a tax authority or employee.</p>
    </section>

    <section id="shipping-commitment" aria-labelledby="shipping-commitment-title">
      <h2 id="shipping-commitment-title">Shipping is a cost commitment of a different kind</h2>
      <p>A shipping charge usually raises an operating question rather than the same ownership question as employee tips or tax collected in trust. Collecting $10 for delivery does not, by itself, turn that $10 into money legally held for a carrier. The business still has to deliver the order according to what it promised.</p>
      <p>The eventual cost might include postage, packaging, handling or a later carrier adjustment. It may be more or less than the amount charged to the customer. Calling the shipping line “reimbursement” does not make the cost exact, and a discounted or free delivery offer does not make the cost disappear.</p>
      <p>That difference matters during a sales surge. The extra deposits can arrive before a carrier invoice or before the next purchase of packaging. Spending the apparent surplus on another campaign can leave the successful first campaign expensive to finish.</p>
      <p>The merchant needs a realistic fulfillment cost in the cash plan. It should be labeled as that cost, not grouped with legally restricted funds as though the same rules apply to both.</p>
    </section>

    <section id="cash-available" aria-labelledby="cash-available-title">
      <h2 id="cash-available-title">Put the commitments beside the deposit</h2>
      <p>Suppose a hypothetical payout delivers $9,700 after the stated processing deductions. Separately verified records show $600 of tax still payable, $400 of employee tips still payable and $500 of delivery costs still to be paid. After allowing for those particular commitments, $8,200 remains before the business’s other costs and obligations.</p>
      <p>The figures are not tax or payroll calculations. They illustrate why a net payout is not the same thing as discretionary cash. Each amount needs its own supporting record and due date. If the business already paid a commitment, it should not subtract that same obligation again merely because the related customer payment arrives later.</p>
      <p>For Trolleys, an Etail Depot service, the <Link href="/company/legal/fees#calculation" prefetch={false}>fee schedule</Link> explains that the standard processing calculation includes tax, shipping and tips within the successfully captured total. That describes the processing charge. It does not perform the merchant’s payroll, tax calculation or fulfillment budgeting.</p>
      <p>The payment records can explain how sales became a payout. The merchant’s operating records explain what that money still has to do. Keeping the two connected makes a <Link href="/company/blog/calculate-net-cash-flow" prefetch={false}>cash flow review</Link> useful for the next decision, rather than just a reassuring picture of money that arrived.</p>
    </section>
  </BlogArticlePage>;
}
