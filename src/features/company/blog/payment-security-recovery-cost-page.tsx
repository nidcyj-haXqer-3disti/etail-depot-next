import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { paymentSecurityRecoveryCostArticle } from "./payment-security-recovery-cost-content";

export function PaymentSecurityRecoveryCostPage() {
  return <BlogArticlePage article={paymentSecurityRecoveryCostArticle}>
    <p>The checkout is accepting orders again. The developer sends the emergency repair invoice. It would be convenient if that were the entire cost of the incident.</p>
    <p>Someone still has to answer the customers who paid during the interruption. Someone has to establish which orders can ship, deal with canceled purchases and explain why a security investigation is still running. The owner may be paying for that work while revenue is below its usual level.</p>
    <p>A useful recovery budget follows those obligations past the moment the website returns. It also separates money the business must have available now from money an insurer might reimburse later.</p>

    <section id="sales-are-not-the-loss" aria-labelledby="sales-are-not-the-loss-title">
      <h2 id="sales-are-not-the-loss-title">A missing hour of sales is not the whole calculation</h2>
      <p>Start with the interruption you can establish: which store, payment method or order path was affected, and for how long. A gateway delay, a disabled checkout and a whole business closure can produce very different losses. Keep the operating facts separate from the investigation into their cause.</p>
      <p>For planning, compare the affected period with genuinely comparable trading periods. Account for promotions, stock availability, seasonal demand and ordinary fluctuations. A sales forecast is an estimate, not evidence that every forecast purchase was lost.</p>
      <p>Some customers return later. Others cancel orders that were already placed. A third group completes payment through an unaffected, approved channel. Keep those outcomes separate so the same purchase does not appear twice in a loss estimate. Record lost sales separately from the margin those sales would have contributed, and from additional costs incurred to recover.</p>
      <p>There is also money that is delayed rather than lost. A verified payment waiting for an order update is not automatically lost revenue. Nor is every refund a new expense on top of the original sale. Ask your accountant to reconcile the sales, refunds, avoided costs and extra expenses before attaching one large number to the incident.</p>
      <p>This management estimate is not an insurance claim calculation. The applicable policy determines the covered loss, method of calculation and supporting evidence. Preserve the underlying records so those questions can be answered without rebuilding the history from memory.</p>
    </section>

    <section id="ask-before-the-claim" aria-labelledby="ask-before-the-claim-title">
      <h2 id="ask-before-the-claim-title">Ask what the policy does before you need it</h2>
      <p>The FTC identifies cyber insurance as one possible protection against attack losses and distinguishes coverage for the business’s own costs from liability to others. Its guidance also asks businesses to consider incidents involving vendors. That is a useful starting point for a conversation with your insurance adviser, not evidence that a particular checkout incident is covered.</p>
      <p>Describe your actual arrangement: the company operating the stores, the domains and DBAs it uses, the hosted payment service and the outside team maintaining the website. Ask whether the policy addresses disruption at a supplier, an outage without an attack, or a precautionary pause during investigation. Do not assume those situations receive identical treatment.</p>
      <p>Have the adviser identify the relevant exclusions, deductibles or retentions, waiting periods, limits and reporting requirements in the policy. Ask who must be contacted, whether particular investigators or counsel must be used, and which spending needs insurer consent. Keep the contact route accessible if the company’s normal email cannot be trusted.</p>
      <p>When an incident happens, follow the policy’s reporting procedure promptly. Coordinate urgent containment with the response team and insurer; uncertainty about reimbursement should not become a reason to leave customers exposed. Ask for a written coverage position rather than treating an opened claim as an accepted claim.</p>
      <p>Maintain a cash plan for the response itself. An approved expense can still require payment before reimbursement. An expense that is sensible for recovery may fall outside the policy altogether.</p>
    </section>

    <section id="fund-the-unfinished-work" aria-labelledby="fund-the-unfinished-work-title">
      <h2 id="fund-the-unfinished-work-title">Budget for the work left after the repair</h2>
      <p>Separate immediate containment and investigation, customer and legal obligations, service restoration, and longer term improvements. An urgent specialist invoice, overtime spent resolving orders and a planned replacement of unsupported software have different purposes. Recording them separately makes the next spending decision easier to defend.</p>
      <p>For each commitment, keep the supplier, agreed scope, authorizing person, amount and completion evidence. Track estimates separately from approved spending and paid invoices. Give the owner a view of what is committed and what remains uncertain without copying sensitive incident evidence into the accounts spreadsheet.</p>
      <p>Set aside attention for the purchases caught in the interruption. Reconcile their payment outcomes before repeating a charge or releasing an order. Our article on <Link href="/company/blog/warehouse-outage-payment-capture-recovery" prefetch={false}>recovering interrupted payment work</Link> explains why restored software does not resolve the old backlog by itself.</p>
      <p>For Trolleys merchants, <Link href="/company/contact#account-support" prefetch={false}>merchant support</Link> is the route for account and payment questions. Website repair, forensic investigation, insurance advice and customer obligations still need their appropriate owners. Establish those responsibilities before budgeting as though one payment provider will perform every part of recovery.</p>
      <p>A recovery budget is credible when the business can explain both the cost and the work it buys. The final repair invoice closes one task. It does not necessarily close the incident, restore lost trading or finish what the merchant owes its customers.</p>
    </section>
  </BlogArticlePage>;
}
