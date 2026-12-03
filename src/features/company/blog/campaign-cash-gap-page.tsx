import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { campaignCashGapArticle } from "./campaign-cash-gap-content";

export function CampaignCashGapPage() {
  return <BlogArticlePage article={campaignCashGapArticle}>
    <p>The campaign has a budget, the supplier has stock and the expected orders cover the cost. Finance is shown the amount left at the end of the week. The launch gets a yes.</p>
    <p>The problem arrives on Thursday. The warehouse needs its extra staff paid before the merchant payout expected on Friday. The weekly total was not wrong. It answered the question too late.</p>
    <p>A promotion needs two commercial tests. Will the orders contribute enough after the discount and costs? Can the business pay for the work before the customer money becomes available? Passing the first does not settle the second.</p>

    <section id="the-lowest-cash-point" aria-labelledby="the-lowest-cash-point-title">
      <h2 id="the-lowest-cash-point-title">The difficult number is in the middle of the week</h2>
      <p>Consider a hypothetical campaign with $10,000 of bank cash available after other commitments have been allowed for. A $6,000 stock payment is due on Monday, $1,500 of advertising on Tuesday and $4,000 of additional staffing and fulfillment costs on Thursday. A $9,000 net merchant payout is expected on Friday.</p>
      <p>The projected balance falls to $4,000 on Monday and $2,500 on Tuesday. Thursday’s payment puts the forecast $1,500 below zero. Friday’s expected deposit brings the projected figure to $7,500. The end of the week looks comfortable only if the business can fund Thursday first.</p>
      <p>That negative forecast is a financing gap, not permission to overdraw the bank account. The figures assume the listed payments can actually be made; they do not establish that credit is available. Nor does the ending balance establish campaign profit. Inventory, costs, sales and cash have different accounting roles.</p>
      <p>The example is deliberately small enough to follow. A real plan also needs the ordinary obligations left outside the campaign budget, the actual payment preparation deadlines and the costs that increase when volume grows. Avoid subtracting an amount twice if the opening cash has already been reduced for it.</p>
      <p>Bank of America’s business guidance recommends forecasting payroll and expenses alongside the amounts and timing of bills and expected earnings. For a campaign, bring that timing close enough to the decision to expose the lowest point. A weekly total may suffice in an easy period. Around a tight launch, the order of events within the week can change the answer.</p>
    </section>

    <section id="the-sale-must-become-cash" aria-labelledby="the-sale-must-become-cash-title">
      <h2 id="the-sale-must-become-cash-title">An order forecast is not a bank receipt forecast</h2>
      <p>Marketing can estimate when customers will order. That does not establish when every payment is captured, becomes eligible for payout or reaches the bank. A preorder, an order waiting for stock and an order dispatched immediately may enter the payment process differently.</p>
      <p>Build the expected receipt from the account’s actual arrangement. Use the relevant cutoff, time zone, funds availability and payout schedule. Account for the fees, refunds, reserve movements and other permitted adjustments that affect the net amount. Do not place gross checkout sales on the bank calendar and subtract the same costs again when a net payout is recorded.</p>
      <p>For Trolleys, an Etail Depot service, the accepted <Link href="/company/legal/payouts-and-reserves#funding-record" prefetch={false}>funding terms</Link> identify the provider and account schedule. Changing payout frequency does not accelerate unsettled funds. A launch that depends on earlier funding needs a confirmed arrangement before that receipt belongs in the plan.</p>
      <p>Keep an expected receipt visibly separate from cash already available. Test what happens if the important payout arrives later or contains less than forecast. In the hypothetical campaign, delaying Friday’s deposit does not create Thursday’s shortage; it extends the period the business must cover. More sales during that gap could also bring more packing and fulfillment costs before their own funds arrive.</p>
      <p>Use the <Link href="/company/blog/calculate-working-capital" prefetch={false}>working capital article</Link> to examine the wider operating cycle. For this launch decision, the immediate question is narrower: which committed payment becomes difficult first, and what confirmed cash can meet it?</p>
    </section>

    <section id="change-the-commitment" aria-labelledby="change-the-commitment-title">
      <h2 id="change-the-commitment-title">Change the commitment before the campaign makes it</h2>
      <p>A gap found before launch leaves choices. The business could purchase stock in stages, agree a different supplier payment date, reduce the campaign’s initial volume or use funding already confirmed for the purpose. Each choice changes the plan. Moving a date in a spreadsheet does not obtain the supplier’s agreement.</p>
      <p>Check the cost of the solution as carefully as the shortage. A smaller purchase could lose a quantity discount. Phasing orders could add freight. Confirmed borrowing has its own cost and repayment obligation. Revisit the campaign’s <Link href="/company/blog/ecommerce-discounts" prefetch={false}>contribution calculation</Link> after the cash plan changes, so the solution does not quietly remove the reason to run the offer.</p>
      <p>Then set a launch limit the business can honor. If the plan depends on a certain stock allocation, staffing capacity or funding confirmation, identify who checks it before more orders are invited. A promotion that succeeds beyond its funded capacity creates more promises at the exact moment the business has less room to deliver them.</p>
      <p>After launch, replace expectations with actual receipts and payments, retaining the differences that explain the next decision. The campaign budget should tell you more than whether the week ends with money. It should show how the business reaches Friday without asking Thursday’s obligations to wait.</p>
    </section>
  </BlogArticlePage>;
}
