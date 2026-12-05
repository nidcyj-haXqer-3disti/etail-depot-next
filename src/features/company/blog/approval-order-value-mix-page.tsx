import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { approvalOrderValueMixArticle } from "./approval-order-value-mix-content";
import s from "./blog.module.css";

export function ApprovalOrderValueMixPage() {
  return <BlogArticlePage article={approvalOrderValueMixArticle}>
    <p>A store begins selling more expensive items. The average basket grows, but the card approval percentage falls. The owner now has two apparently conflicting reports: the commercial team sees progress, while the payment report seems to show deterioration.</p>
    <p>Both can be accurate. An overall approval percentage combines the results within different groups with the number of purchases in each group. When the balance changes, the total can move in the opposite direction from every underlying rate.</p>
    <p>That possibility deserves investigation before the merchant blames a checkout release, changes provider or withdraws an otherwise useful product offer.</p>

    <section id="different-business" aria-labelledby="different-business-title">
      <h2 id="different-business-title">The chart may be describing a different business</h2>
      <p>Consider this hypothetical comparison. Each period contains 1,000 separate USD orders, each with one first authorization request reaching the card network. Every request is for the full order amount. There are no retries or partial approvals in the illustration. The groups use the amount requested on that first attempt, with the same $200 boundary in both periods.</p>
      <table className={s.comparison}>
        <caption>Invented first authorization results for two order value groups</caption>
        <thead><tr><th scope="col">Requested amount</th><th scope="col">Period A</th><th scope="col">Period B</th></tr></thead>
        <tbody>
          <tr><th scope="row">Less than $200</th><td><span className={s.comparisonLabel} aria-hidden="true">Period A</span>768 approved from 800 orders: 96%</td><td><span className={s.comparisonLabel} aria-hidden="true">Period B</span>196 approved from 200 orders: 98%</td></tr>
          <tr><th scope="row">$200 or more</th><td><span className={s.comparisonLabel} aria-hidden="true">Period A</span>160 approved from 200 orders: 80%</td><td><span className={s.comparisonLabel} aria-hidden="true">Period B</span>672 approved from 800 orders: 84%</td></tr>
          <tr><th scope="row">All orders</th><td><span className={s.comparisonLabel} aria-hidden="true">Period A</span>928 approved from 1,000 orders: 92.8%</td><td><span className={s.comparisonLabel} aria-hidden="true">Period B</span>868 approved from 1,000 orders: 86.8%</td></tr>
        </tbody>
      </table>
      <p>Approval improved by two percentage points in the smaller group and four in the larger group. Yet the overall rate fell by six points. The group with the lower observed rate grew from one fifth of the requests to four fifths. It now has much more influence over the total.</p>
      <p>This arithmetic does not establish that larger purchases generally receive worse decisions. Those rates are invented. Nor does it establish that order value caused the difference between these groups. Their customers, cards, markets or products could differ. The example shows why a changing business mix must be visible beside the headline.</p>
      <p>Use the requested amount to define a comparable group, rather than the amount eventually captured. Grouping by the final collected amount can move a canceled order into a different category because of its outcome. Adyen’s Received payment details report, for example, identifies its amount as the authorization amount even when a payment was canceled before capture. Read the definition in your own export.</p>
    </section>

    <section id="hold-the-mix" aria-labelledby="hold-the-mix-title">
      <h2 id="hold-the-mix-title">Ask what would happen with the same mix</h2>
      <p>A simple diagnostic is to apply both periods’ group rates to one disclosed set of weights. Using Period A’s mix, Period B would produce 95.2%: 80% of the comparison at a 98% approval rate, plus 20% at an 84% approval rate. Period A remains 92.8% under those same weights.</p>
      <p>The 95.2% figure is a standardized comparison, not the approval rate the store actually achieved. Keep it beside the actual 86.8%, with the chosen weights visible. The actual result describes current purchases. The comparison helps isolate the arithmetic contribution of the two groups’ changing shares.</p>
      <p>It does not remove every difference between the periods. A group containing orders from $200 upward can itself change when the store starts selling much more expensive items. A different currency, market or payment method can change its composition too. Choose a few commercially meaningful groups before reading the results, show their counts and acknowledge what remains mixed within them.</p>
      <p>Keep the payment stage equally stable. Stripe’s network authorization metric excludes failures before network submission. A comparison limited to network requests cannot reveal customers who never reached that stage. Our <Link href="/company/blog/payment-analytics" prefetch={false}>payment analytics article</Link> separates those payment and checkout questions.</p>
      <p>Small groups need restraint. One or two outcomes can move a narrow band sharply. Do not keep changing boundaries until every segment tells a favorable story. An analyst can assess uncertainty when a consequential decision depends on the difference; the worked figures above are arithmetic, not statistical evidence of improvement.</p>
    </section>

    <section id="choose-the-response" aria-labelledby="choose-the-response-title">
      <h2 id="choose-the-response-title">Choose a response the evidence can support</h2>
      <p>If a group has deteriorated, inspect its recorded responses and customer journey. A repeatable amount error needs a repair. A concentration of issuer refusals needs a different conversation. If the overall rate fell mainly because the sales mix changed, describe that finding before treating checkout as broken.</p>
      <p>It is still a commercial issue. A business deliberately pursuing larger purchases needs to understand the resulting payment outcomes. Review completed sales and their contribution as well as approvals. Neither a higher approval count nor a larger approved amount establishes that the orders were captured, delivered profitably or retained after returns.</p>
      <p>Do not improve the chart by refusing useful customers, splitting purchases to evade restrictions or weakening fraud controls. Those actions change the business or its exposure. A percentage alone cannot justify them.</p>
      <p>For Trolleys merchants, begin with the store’s Cybersource payment records and the corresponding MID in Back Office. The <Link href="/services/reconciliation" prefetch={false}>reconciliation guidance</Link> explains how to connect those records. Before calculating an approval rate, check whether the available export includes first requests and unsuccessful attempts. Matched sales totals alone cannot supply that denominator. The useful conclusion explains what changed in the purchases, what changed within comparable groups and what remains unknown.</p>
    </section>
  </BlogArticlePage>;
}
