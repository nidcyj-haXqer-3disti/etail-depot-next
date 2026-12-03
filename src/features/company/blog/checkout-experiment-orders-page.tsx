import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { checkoutExperimentOrdersArticle } from "./checkout-experiment-orders-content";

export function CheckoutExperimentOrdersPage() {
  return <BlogArticlePage article={checkoutExperimentOrdersArticle}>
    <p>The store has time for one checkout project. One proposal changes the wording beside a payment button. Another repairs an address message that customers have repeatedly misunderstood. The team suggests testing both, then keeping whichever produces more orders.</p>
    <p>Before dividing the traffic, work backward from the evidence the store can reasonably collect. A test can be implemented correctly and still finish without enough information to choose. Splitting a modest number of purchases among several versions makes that possibility part of the commercial decision.</p>

    <section id="commercial-question" aria-labelledby="commercial-question-title">
      <h2 id="commercial-question-title">Start with the decision the result must support</h2>
      <p>Write down what you would do differently if the change helped. Paying for a checkout extension needs a different justification from correcting an error that blocks a supported address. A reproducible defect should be repaired and retested; the merchant does not need to leave some customers stuck to establish a conversion benefit.</p>
      <p>For an optional improvement, choose the smallest effect that would justify its cost and complexity. Say whether you mean percentage points or a relative increase. Moving completion from 5% to 5.5% is half a percentage point and a 10% relative increase. Those are two descriptions of the same change.</p>
      <p>Consider a hypothetical store with 800 eligible checkout starts a week and a 5% completion rate. An equal split gives each version about 400 starts and, at the unchanged rate, 20 completed orders. A version completing 5.5% would average 22 orders from those 400 starts. The hoped for weekly difference is two orders, not ten.</p>
      <p>These invented figures describe the planning problem, not a required sample or a forecast. Ordinary variation can also produce a difference of two. The number of orders a result contains matters, but there is no universal purchase count that makes every checkout comparison reliable.</p>
      <p>A sample plan needs the baseline rate, the effect worth detecting, the acceptable risk of a false positive and the desired chance of detecting that effect if it exists. NIST’s treatment of proportion tests explains these dependencies. Ask an analyst or a documented experiment tool to apply a method suited to two comparison groups and the actual assignment unit; a formula for a single proportion is not a ready made checkout calculator.</p>
    </section>

    <section id="eligible-traffic" aria-labelledby="eligible-traffic-title">
      <h2 id="eligible-traffic-title">Count the traffic that can answer it</h2>
      <p>The homepage audience is not the available sample for a change seen only by a small set of checkout customers. Establish eligibility before the change can influence behavior. Microsoft Research’s experiment planning guidance stresses both the affected population and the unit being randomized.</p>
      <p>If the test assigns visitors, repeated visits from one assigned visitor are not automatically new independent participants. Keep assignment consistent where the supported platform permits it, and have the analysis account for the chosen unit. Record limitations when the same person cannot reliably be recognized across visits or devices.</p>
      <p>Estimate how long the planned sample will take at the eligible traffic rate. Include the observation window needed for purchases to finish. Consider whether a promotion, stock change or seasonal shift will make the proposed run impractical to interpret. Merely naming a two week deadline does not create enough evidence.</p>
      <p>Choose one coherent change and an existing version to compare when traffic is limited. That is a simpler decision than dividing the same audience among several speculative designs. Do not expand eligibility to unrelated customers just to make the sample look larger.</p>
      <p>Orders should also answer the business question. If the change alters discounts, shipping or basket contents, more purchases may leave less contribution. Our <Link href="/company/blog/checkout-upsell-contribution" prefetch={false}>checkout upsell comparison</Link> keeps incomplete purchases in the denominator and follows the costs of completed ones. A sample plan for a purchase rate does not automatically establish adequate precision for contribution per visitor.</p>
    </section>

    <section id="useful-ending" aria-labelledby="useful-ending-title">
      <h2 id="useful-ending-title">Decide what an inconclusive result will mean</h2>
      <p>Agree on the stopping rule before the first result appears. With a fixed sample plan, do not stop because today’s graph looks favorable, or keep extending it until it does. A method designed for repeated interim decisions can use different rules; the team needs to know which method its tool actually applies.</p>
      <p>Monitoring for harm is still necessary. Microsoft distinguishes watching for regressions from interpreting repeated significance checks. For checkout, investigate missing orders, incorrect totals and duplicate attempts promptly. A Trolleys merchant’s web team can use the <Link href="/developers/testing" prefetch={false}>payment testing guidance</Link> to verify those outcomes before and during an authorized change.</p>
      <p>At the planned end, examine the estimated effect and its uncertainty against the commercial threshold. A range that still accommodates meaningful improvement and meaningful harm leaves the question unresolved. It does not establish that the versions are equivalent, and the version with the higher observed total has not necessarily earned a rollout.</p>
      <p>If a useful sample is out of reach, choose work supported by other evidence: observe customers attempting the task, reproduce reported faults and verify corrections. Describe that evidence accurately. A clearer error message can be a sound improvement without an invented sales lift attached to it.</p>
    </section>
  </BlogArticlePage>;
}
