import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { differentCardRecoveryArticle } from "./different-card-recovery-content";

export function DifferentCardRecoveryPage() {
  return <BlogArticlePage article={differentCardRecoveryArticle}>
    <p>Consider an invented recovery report with an impressive headline: 80% of the orders with a different card submission were paid. That could describe a useful option. It could also conceal that most customers with a declined payment never reached another submission.</p>
    <p>The merchant needs both facts. One describes how the second attempt performed among people who made it. The other describes how much of the original group eventually completed the purchase. Neither percentage, by itself, proves that displaying the option created those sales.</p>

    <section id="original-group" aria-labelledby="original-group-title">
      <h2 id="original-group-title">Begin with the orders that needed an answer</h2>
      <p>Define the group at the original confirmed decline. Keep one purchase identity even if the buyer changes cards, returns later or uses a supported alternative route. Record the response and whether another payment choice was permitted. Do not add unresolved first attempts to a decline group just because the browser stopped waiting.</p>
      <p>This boundary protects the customer as well as the analysis. Cybersource’s timeout guidance requires the unknown outcome to be established before further payment action. A recovery target is not permission to bypass a restriction or encourage someone to keep trying cards. The buyer should be free to stop.</p>
      <p>Choose the observation window before reviewing the result, and apply the same elapsed time from each order’s initial decline. The period should fit the actual order deadline and buying journey. Orders that have not yet had the full window remain marked as immature. They should not be silently counted as permanent losses or dropped from the report.</p>
      <p>At the window’s end, distinguish a confirmed completed payment, a confirmed unsuccessful outcome, an order without another observed attempt and an unresolved payment. Lack of a later purchase in the available records means no observed completion within that window. It does not reveal whether the customer bought elsewhere, abandoned the idea or will return after the cutoff.</p>
      <p>Keep the original order references connected to each payment operation. Stripe’s deduplication rules illustrate why a provider summary is not always enough: some attempts are grouped using customer information, while other payments are grouped by card number, amount and timing. A card change may therefore split one purchase across groups. That is a reason to check the actual grouping, not to collect full card numbers for your own report.</p>
    </section>

    <section id="three-different-rates" aria-labelledby="three-different-rates-title">
      <h2 id="three-different-rates-title">The denominator changes the story</h2>
      <p>Extend the hypothetical report. Start with 100 orders with confirmed initial declines, all eligible for the same supported alternative and all observed for the full chosen window. Suppose all 100 are shown the option, 40 choose it, 30 submit another card and 24 reach a confirmed successful capture for their original order.</p>
      <p>The 24 completed payments are 80% of the 30 orders that submitted another card. They are 60% of the 40 that chose the option, and 24% of the original 100 eligible declined orders. These are different questions about the same invented activity.</p>
      <p>Show where the remaining orders went. The ten that chose but did not submit may reveal a problem between selection and secure payment entry, or simply a decision not to continue. Inspect the journey rather than assigning a reason from the count. The sixty that did not choose are part of the overall outcome too.</p>
      <p>The six submissions without a confirmed successful capture still need their actual states. A second confirmed decline, an approval awaiting capture and an unknown result are different outcomes. Adyen’s lifecycle reporting likewise distinguishes authorization, capture instructions and later financial states. A successful authorization should not be relabeled as a completed sale to improve the recovery number.</p>
      <p>If some original orders finish with the first card or another method during the window, count them in the overall completion result and identify that route separately. Do not credit every eventual sale to the different card option. Record reversals and refunds as later outcomes rather than erasing the fact that a payment first completed.</p>
    </section>

    <section id="observed-and-caused" aria-labelledby="observed-and-caused-title">
      <h2 id="observed-and-caused-title">A later purchase does not prove the offer caused it</h2>
      <p>Customers who choose another card have selected themselves. They may have another permitted card available, more time or a stronger intention to buy. Comparing their completion rate with people who did not choose the option does not isolate the effect of displaying it.</p>
      <p>To evaluate an optional change to the recovery presentation, a properly designed comparison can assign eligible customers to versions before they choose. Random assignment is the basis of the design described by NIST. Both versions must preserve the required payment guidance and supported customer options. The question is how the proposed presentation performs, not whether withholding necessary help would force a difference.</p>
      <p>Analyze all assigned eligible orders, including those that never submit again, with consistent assignment and observation rules. Plan the sample and uncertainty before making a sales claim; our <Link href="/company/blog/checkout-experiment-enough-orders" prefetch={false}>checkout experiment article</Link> explains why a few additional purchases may leave the decision unresolved.</p>
      <p>A smaller merchant can still learn from an observational report. A repeated failure between choosing the alternative and opening the secure entry form is worth reproducing. Customer questions can show that the original order reference disappears. Those findings support specific repairs without inventing an incremental revenue figure.</p>
      <p>For Trolleys merchants, use the <Link href="/developers/developer-tools#support-handoff" prefetch={false}>support handoff guidance</Link> when the store and payment records cannot explain an outcome. The commercial question comes after that record is sound: how many original purchases completed, what work the option required and whether the evidence supports changing it.</p>
    </section>
  </BlogArticlePage>;
}
