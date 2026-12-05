import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { newAccountFundingArticle } from "./new-account-funding-content";

export function NewAccountFundingPage() {
  return <BlogArticlePage article={newAccountFundingArticle}>
    <p>The first store has a familiar rhythm. Finance knows which deposits usually arrive before the next stock purchase. When a second store opens, the forecast copies that rhythm and adds the new sales.</p>
    <p>The expansion may be commercially sound while that particular assumption is wrong. A new merchant account can have its own funding conditions. A changed sales channel can alter when payments enter the process even if the account stays the same.</p>
    <p>The useful question is how the new activity becomes cash the business can plan around. Answer it before making the second store’s commitments depend on the first store’s history.</p>

    <section id="what-the-new-account-inherits" aria-labelledby="what-the-new-account-inherits-title">
      <h2 id="what-the-new-account-inherits-title">The new store does not inherit a deposit promise</h2>
      <p>Start with the approved arrangement for the expansion. Another physical location, another trading name and another website do not necessarily require the same account structure. Establish which legal merchant, store, merchant ID and gateway account belong together before interpreting their reports.</p>
      <p>An existing Trolleys merchant can use <Link href="/resources/merchant-account-setup#additional-mid" prefetch={false}>+ Location to request another MID</Link> for a new DBA under the same LLC or corporation. Keep the legal company name and enter the new DBA and website for review. Approval and checkout setup follow separately; another website does not automatically require another MID. This process does not cover a different legal company.</p>
      <p>Keep the funding terms with that account mapping. Confirm the responsible provider, verified bank destination, currency, cutoff and time zone, funds availability, payout frequency and first payout conditions. Resolve any missing detail with the account team before using it in the forecast. Matching the existing store’s provider or bank destination does not establish that all those terms match.</p>
      <p>Initial funding deserves a separate expectation. Stripe’s payout documentation, for example, distinguishes its first payout from subsequent payouts under the account’s schedule. That illustrates a question to resolve with the responsible provider; it does not supply a waiting period for Trolleys. Use the conditions confirmed for the actual account.</p>
    </section>

    <section id="changed-sales-channel" aria-labelledby="changed-sales-channel-title">
      <h2 id="changed-sales-channel-title">The same sales total can travel through a different calendar</h2>
      <p>Suppose an established shop takes payment when a customer collects an item. Its new website instead uses an approved arrangement in which payment is authorized at order placement and captured when the item ships. This is an illustrative difference between two arrangements, not a suggestion to change capture timing without approval.</p>
      <p>The shop’s sales report might place both purchases on Monday. The shipped order may enter capture later. Copying the old interval from order date to deposit would overlook the work between those events. A change in fulfillment can therefore affect the cash forecast without changing the total customers ordered.</p>
      <p>A different payment mix can add another change. If the new channel offers separately approved methods with different funding arrangements, preserve those differences inside the forecast. The <Link href="/company/blog/one-sales-report-separate-payment-funding" prefetch={false}>separate funding article</Link> explains why a single checkout report need not become one deposit.</p>
      <p>Record what actually changed: the account, the method, the point of capture or the timing of activity around a cutoff. A new channel does not automatically delay funding, and an unchanged channel does not guarantee identical account terms. For Trolleys, material changes to the approved business, payment flow or account use require written approval before processing the changed activity.</p>
    </section>

    <section id="first-relevant-receipt" aria-labelledby="first-relevant-receipt-title">
      <h2 id="first-relevant-receipt-title">Find the deposit that actually belongs to the change</h2>
      <p>The bank balance rising after launch is encouraging. It does not identify which operation supplied the money. During an expansion or account change, earlier activity can keep producing deposits while the new account has yet to complete its first payout.</p>
      <p>For two separately approved Trolleys DBAs, each store uses its assigned gateway credentials. An authorized user selects the new store’s MID in Back Office and follows its funding record. Match the included activity to the corresponding Cybersource payment references, then follow the <Link href="/services/payouts" prefetch={false}>payout</Link> to the bank credit. The amount, currency and transfer reference establish which store’s first receipt arrived.</p>
      <p>Consider hypothetical bank credits totaling $12,000 after an expansion. Matched records show $9,000 belongs to the established store and $3,000 to the new one. If the new store’s forecast expected $5,000 by then, the combined bank total does not explain the remaining $2,000. It may relate to a later payout or an adjustment, but the records must establish the answer.</p>
      <p>Keep that difference visible against the new account rather than covering it with the older store’s receipt. A company cash forecast may combine both stores’ available cash, while the funding review still needs to explain each account. Combining the cash for planning should preserve the evidence of where it came from.</p>
      <p>A matched first receipt confirms that particular transfer. It does not approve every intended activity, establish a permanent deposit date or show that every sale since opening has been funded. If a payout is overdue under the confirmed arrangement, raise the specific account and payout reference through <Link href="/company/contact#account-support" prefetch={false}>account support</Link>.</p>
    </section>

    <section id="ordinary-funding-pattern" aria-labelledby="ordinary-funding-pattern-title">
      <h2 id="ordinary-funding-pattern-title">Build the ordinary pattern after the first receipt</h2>
      <p>Use the accepted terms as the starting forecast, then compare them with representative completed cycles. Keep the relevant sales and capture periods, payout calculations and actual bank receipts connected. An opening promotion, a partial first period or a bank holiday should remain identifiable so it does not become the definition of normal.</p>
      <p>There is no useful fixed number of deposits that proves the pattern for every business. The review needs to cover the timing differences the store actually relies on, such as activity on either side of its cutoff or the days on which it dispatches orders. One ordinary week might reveal the issue; a monthly payout arrangement needs a different observation period.</p>
      <p>Separate timing differences from amount differences. Fees, refunds, disputes and reserve movements can change the net receipt. A smaller deposit is not necessarily a slower one. An amount still unsettled is not a processing cost simply because it has not arrived. Trolleys’ <Link href="/company/legal/payouts-and-reserves#calculation" prefetch={false}>funding calculation</Link> requires traceable adjustments and distinguishes payout initiation from bank receipt.</p>
      <p>Put the resulting expected receipts beside the new store’s actual commitments. A supplier payment due before the first dependable receipt needs available cash or another confirmed arrangement; it cannot be funded by copying a date from the older store. Keep unresolved timing visible until the responsible provider explains it.</p>
      <p>The expansion is easier to manage when finance can explain both stores independently and then combine them. The established business contributes experience. The new activity earns a place in the cash forecast through its own terms and records.</p>
    </section>
  </BlogArticlePage>;
}
