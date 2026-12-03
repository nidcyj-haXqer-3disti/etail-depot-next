import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { reserveGrowthArticle } from "./reserve-growth-content";

export function ReserveGrowthPage() {
  return <BlogArticlePage article={reserveGrowthArticle}>
    <p>The first reserve release appears, and the owner expects a little breathing room. A week later, more money has been released, but the total held is larger. It looks as though the release did not work.</p>
    <p>It may have worked exactly as recorded. The business is comparing money coming out with a balance that also receives money from newer sales. A busy month can add more to a rolling reserve than an earlier, quieter month releases.</p>
    <p>The useful question is what changed inside the balance. That answer helps the business decide how much stock, fulfillment and payroll its next round of sales can support.</p>

    <section id="two-periods-at-once" aria-labelledby="two-periods-at-once-title">
      <h2 id="two-periods-at-once-title">The balance contains more than one sales period</h2>
      <p>In a rolling arrangement, amounts withheld from different payment periods become eligible for release according to their own terms. Stripe describes this separately from a fixed arrangement, where withheld amounts share a specified release date. Those definitions explain two possible patterns; your provider’s notice establishes the arrangement on your account.</p>
      <p>Take a hypothetical week that starts with $8,000 held. New eligible sales add $2,500 to the reserve, while $1,200 from earlier activity is actually released. With no applications to obligations or other adjustments, the closing reserve is $9,300. The $1,200 release happened. New withholding was simply larger.</p>
      <p>The opposite can happen after a busy period ends. New withholding may slow while older amounts continue reaching their scheduled review or release points. A falling reserve can therefore reflect the age and volume of earlier sales, without proving that the reserve terms have improved.</p>
      <p>Keep those movements separate in the cash plan. The release relates to previously held funds. The new withholding relates to the sales being processed now. Counting the entire new sales total as available while also counting older releases would overstate what the business can spend.</p>
      <p>Start each review with the opening balance. Add actual new withholding, subtract actual releases and amounts properly applied to obligations, and show any corrections separately to reach the closing balance. Expected releases belong beside that record, not inside the completed movement total. An unexplained difference needs a reference and an answer, rather than a balancing entry.</p>
    </section>

    <section id="the-rule-behind-the-balance" aria-labelledby="the-rule-behind-the-balance-title">
      <h2 id="the-rule-behind-the-balance-title">The rule matters as much as the percentage</h2>
      <p>A percentage needs a calculation base. A percentage of gross payments and the same percentage after fees do not withhold the same amount. Refunds, excluded payment types and other conditions can also matter if the agreement makes them part of the calculation. The article on <Link href="/company/blog/high-risk-merchant-accounts" prefetch={false}>operating on an account’s approved terms</Link> explains why the fee saving and the cash held back deserve separate comparisons.</p>
      <p>The word “fixed” needs explanation too. It might describe a specified release date in one provider’s documentation, rather than a fixed dollar balance. PayPal separately describes a minimum reserve that can be funded progressively or from an existing balance. A minimum target is not the same promise as a maximum cap.</p>
      <p>If the notice includes a cap, ask what it limits. Does it limit the outstanding reserve, withholding during a particular period or something else? Establish what happens when funds are applied to an obligation and the balance falls. Do not assume reaching the stated number ends all future withholding, or that money above it will be paid out immediately.</p>
      <p>These distinctions change the cash pressure. A rolling arrangement links expected releases to earlier payment periods. A common release date can keep several periods’ amounts restricted together. A required target can have its own funding and replenishment rules. Model the actual arrangement over the dates when the business must pay suppliers, rather than choosing the most reassuring interpretation of its name.</p>
    </section>

    <section id="follow-the-original-hold" aria-labelledby="follow-the-original-hold-title">
      <h2 id="follow-the-original-hold-title">Keep the original hold attached to its terms</h2>
      <p>A change notice adds another reason to retain history. Keep the affected account, effective date, calculation and release conditions beside the relevant holds. Today’s displayed percentage should not silently replace the terms used for every earlier payment.</p>
      <p>Adyen’s managed risk rolling reserve documentation, for example, says updated terms affect future payments rather than previous reserves. That rule belongs to the documented Adyen product. With another arrangement, ask explicitly how the change treats already withheld funds, unsettled activity and future sales. A new percentage alone cannot answer those questions.</p>
      <p>For Trolleys, an Etail Depot service, the <Link href="/company/legal/payouts-and-reserves#reserve-notice" prefetch={false}>reserve notice</Link> should identify the calculation base, any cap, effective date and treatment of the existing balance. It also identifies the holder and review contact. Ask that contact to explain a movement that does not fit the notice, using the account and original adjustment references through the approved channel.</p>
      <p>Where reporting groups releases by batch, preserve the supporting detail that connects the release to its original holds. A new withholding and an older release of the same amount should remain two identifiable events. Matching totals alone do not prove that the intended period was released.</p>
      <p>The resulting record gives growth a more realistic price. <Link href="/company/blog/calculate-working-capital" prefetch={false}>Working capital</Link> can be stretched even when sales are rising and releases have begun. Plan the next commitment around verified availability and the account’s payout schedule, then update that plan as the actual movements arrive.</p>
    </section>
  </BlogArticlePage>;
}
