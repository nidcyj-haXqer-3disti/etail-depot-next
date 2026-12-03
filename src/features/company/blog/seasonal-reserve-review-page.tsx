import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { seasonalReserveReviewArticle } from "./seasonal-reserve-review-content";

export function SeasonalReserveReviewPage() {
  return <BlogArticlePage article={seasonalReserveReviewArticle}>
    <p>The final campaign has ended. The seasonal staff have left, checkout is closed and the owner is working out how much cash can go into next year’s inventory. The reserve balance looks like the last unfinished part of this year’s trading.</p>
    <p>From the customer’s side, the season may not be over. A late parcel is still moving. A replacement is waiting for stock. Someone has requested a refund through an inbox that now receives an out of office message.</p>
    <p>Stopping new sales matters. It does not describe what remains from the old ones. That is the useful starting point for a reserve conversation after a seasonal closure.</p>

    <section id="orders-after-the-season" aria-labelledby="orders-after-the-season-title">
      <h2 id="orders-after-the-season-title">Start with the orders, not the closed sign</h2>
      <p>Give the review a defined period and merchant account. A company may have stopped one seasonal brand while another store continues selling. The sales total, remaining orders and reserve notice need to refer to the same activity. A quiet company dashboard can otherwise obscure work still attached to a particular account.</p>
      <p>Consider an illustrative group of 300 paid orders. Records show 270 completed deliveries, 18 orders still awaiting delivery and 12 cancellations. The useful next question is what happened to the cancellation payments. If eight refunds are confirmed and four are merely requested, describing all 12 as refunded would understate the unfinished work.</p>
      <p>Connect each completed delivery to its order and payment reference. Use the actual shipment or service record and explain partial fulfillment. A carrier scan for one parcel does not establish delivery of a second item in the same order. A warehouse status that means dispatched should not become delivered simply because the seasonal report needs one neat completion column.</p>
      <p>The completed group and the remaining group now support different statements. Delivery records establish progress on fulfillment. The unresolved orders, refunds and customer cases show what still needs action. Completed delivery does not, by itself, establish that every possible refund or dispute exposure has ended. Nor should an old snapshot continue describing an order as undelivered after reliable records show otherwise.</p>
      <p>PayPal’s US reserve guidance includes delivery time frames, advance sales and customer claims among the factors it considers. Stripe likewise describes reserve assessment in terms of potential refunds and disputes, among other business factors. These examples explain why a closed storefront is an incomplete account of exposure; neither provider’s process determines the conditions on a Trolleys account.</p>
      <p>Our article on <Link href="/company/blog/explain-fulfillment-merchant-review" prefetch={false}>explaining fulfillment</Link> follows an order from payment to completion. At the end of a season, apply that reasoning to the actual remaining orders rather than repeating the original launch plan.</p>
    </section>

    <section id="keep-someone-responsible" aria-labelledby="keep-someone-responsible-title">
      <h2 id="keep-someone-responsible-title">The customers still need someone at the other end</h2>
      <p>A seasonal closure can remove the people who know the exceptions best. The packing supervisor knows which replacements were promised. The temporary support team knows which buyers accepted a delay. Finance may see only the original charge and an unresolved status.</p>
      <p>Before those handoffs disappear, assign the remaining work to people who can complete it. Preserve the relevant customer agreement, current status and next action in the authorized business systems. Access should follow the person’s role; keeping the work covered does not require retaining a former employee’s login or sharing payment credentials.</p>
      <p>Keep a monitored contact route for customers and provider notices. A buyer should be able to ask about an existing purchase without waiting for next season’s reopening. The person handling a dispute needs its actual deadline even when the store is not accepting orders. Closing a campaign does not pause the dates in an account notice.</p>
      <p>Tell the payment team what the closure means. Is this the ordinary seasonal break, a decision to stop the product line or a request to end the merchant relationship? Those are different changes. An owner who means the first should not assume that turning off the shopping cart completes the third.</p>
      <p>For Trolleys merchants, use the contact identified in the reserve notice and the approved secure channel for supporting records. Our <Link href="/company/legal/payouts-and-reserves#release" prefetch={false}>review and closure terms</Link> distinguish remaining reserves, released funds and unresolved adjustments. Ending the service does not cancel earlier refunds, disputes or amounts properly due.</p>
    </section>

    <section id="next-season-cash" aria-labelledby="next-season-cash-title">
      <h2 id="next-season-cash-title">Do not spend the expected release twice</h2>
      <p>The next inventory order creates a practical temptation: count the reserve as money that will arrive before the supplier needs paying, while also relying on it to cover the unfinished customer work. One restricted balance cannot safely support both assumptions without knowing what will actually be released.</p>
      <p>Ask for the current assessment and the conditions that remain, using the updated order record to explain what has changed. Separate a review in progress from a confirmed release, and a release from a bank deposit. Where an extension applies, request the applicable updated explanation and notice rather than silently moving the same expected cash into the following week.</p>
      <p>Reserve decisions remain subject to the account’s accepted conditions and responsible decision maker. The evidence can correct an outdated picture; it cannot create a guaranteed outcome. Our <Link href="/company/blog/seasonal-sales-payment-review" prefetch={false}>seasonal planning article</Link> covers the conversation before the rush. The closing conversation finishes that story with actual deliveries, actual exceptions and a team still responsible for them.</p>
      <p>The strongest end to the season is not a zero on the new orders chart. It is a clear account of what the business has completed, what it still owes customers and how that work will be finished.</p>
    </section>
  </BlogArticlePage>;
}
