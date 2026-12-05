import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { mobilePurchaseIntentArticle } from "./mobile-purchase-intent-content";
import s from "./blog.module.css";

const deviceComparison = [
  ["Mobile", "400 paid orders from 800 starts: 50%", "90 paid orders from 200 starts: 45%"],
  ["Desktop", "160 paid orders from 200 starts: 80%", "600 paid orders from 800 starts: 75%"],
  ["Combined", "560 paid orders from 1,000 starts: 56%", "690 paid orders from 1,000 starts: 69%"],
] as const;

export function MobilePurchaseIntentPage() {
  return <BlogArticlePage article={mobilePurchaseIntentArticle}>
    <p>Imagine a store promoting a new collection through short videos. Phone visits increase, but a smaller share of those visits becomes an order. The owner asks the web team to simplify mobile checkout.</p>
    <p>That might be the right work. It might also leave the main problem untouched. Someone opening a product out of curiosity and someone returning to buy a particular size can use the same phone while arriving with very different plans.</p>
    <p>The useful next question is where the new journeys diverge. A device label describes equipment. It does not establish purchase intent or explain a lost sale.</p>

    <section id="before-checkout" aria-labelledby="before-checkout-title">
      <h2 id="before-checkout-title">Find the point where the journeys separate</h2>
      <p>Look separately at reaching a product, starting checkout and completing a paid order. Use consistent counting units and a defined completion window. Our <Link href="/company/blog/cart-abandonment-vs-checkout-abandonment" prefetch={false}>cart and checkout abandonment article</Link> explains why a rate changes when its starting population changes.</p>
      <p>If the new mobile visits rarely reach checkout, investigate the promise that brought people in. Does the landing page contain the advertised product? Is the chosen size available? Can shoppers find delivery coverage and the full price? These questions may deserve attention before rearranging payment fields.</p>
      <p>If similar shoppers begin checkout at the usual rate but fewer finish, inspect the steps after entry. A keyboard covering an error, an address correction that clears other fields or an unresolved payment return gives the web team something concrete to reproduce.</p>
      <p>Those patterns guide investigation; neither proves intent. A delivery surprise can deter a committed buyer before checkout. A casual browser can start checkout just to see shipping costs. Customer questions and observed journeys help distinguish explanations that a percentage cannot separate.</p>
      <p>Compare relevant traffic sources, products and markets within each device group where the records support it. In Google Analytics, user acquisition describes where users were first acquired, while traffic acquisition concerns new sessions. Choose the scope that fits the question. A report about the first discovery of the store may not describe the campaign behind today’s visit.</p>
    </section>

    <section id="device-mix" aria-labelledby="device-mix-title">
      <h2 id="device-mix-title">The total can hide a problem in every group</h2>
      <p>A reassuring overall checkout rate needs the same scrutiny. Consider these invented figures for two periods. Each start is counted once, every paid order belongs to one of those starts, and both periods allow the same time to finish. Mobile and desktop are the only groups in this illustration.</p>
      <table className={s.comparison}>
        <caption>Hypothetical checkout completion with a changing device mix</caption>
        <thead><tr><th scope="col">Device group</th><th scope="col">First period</th><th scope="col">Second period</th></tr></thead>
        <tbody>{deviceComparison.map(([device, first, second]) => <tr key={device}>
          <th scope="row">{device}</th>
          <td><span className={s.comparisonLabel} aria-hidden="true">First period</span>{first}</td>
          <td><span className={s.comparisonLabel} aria-hidden="true">Second period</span>{second}</td>
        </tr>)}</tbody>
      </table>
      <p>The combined rate improves by 13 percentage points even though each device group falls by five. More starts now come from desktop, the group with the higher completion rate. The total weights each group by its actual number of starts; it is not a simple average of the two percentages.</p>
      <p>Nothing here establishes why either group declined. The example shows why the owner should not close a mobile investigation just because the storewide number rose. Show starts and paid orders beside each rate, then compare the same groups over time.</p>
      <p>Check what the device field means in the chosen report. Google Analytics funnel exploration assigns a user to the first breakdown value that applies. Its documented example places a journey begun on mobile and finished on desktop under mobile throughout the funnel. That report does not identify the device used for every later action. Other reports and implementations need their own definition checks.</p>
    </section>

    <section id="next-investigation" aria-labelledby="next-investigation-title">
      <h2 id="next-investigation-title">Give the next investigation a specific job</h2>
      <p>Keep missing events, repeated purchase events and journeys that cannot be connected across devices visible as reporting limitations. Match recorded purchases to order and payment outcomes before treating an apparent loss as a checkout failure. Avoid explaining unobserved journeys as abandoned purchases with certainty.</p>
      <p>Then choose a bounded task. Review the campaign landing page if the offer and arrival do not match. Reproduce the mobile field error if customers reach it and cannot continue. For an interrupted Trolleys payment, match the original order reference to the operation in the correct store’s Cybersource account. The <Link href="/developers/testing#customer-journey" prefetch={false}>account record checks</Link> explain that investigation. A missing browser purchase event should not turn a completed payment into an abandoned order in the analysis.</p>
      <p>If you compare a revised checkout with the existing version, assign eligible customers before the revision can affect their progress. Keep all assigned customers in the main result. Looking only at those who reach a later step can select different people in each version.</p>
      <p>The next decision should name the obstacle and the evidence that would change your mind. “Mobile converts less” is a starting observation. “The shipping error prevents this buyer from continuing” is work someone can act on.</p>
    </section>
  </BlogArticlePage>;
}
