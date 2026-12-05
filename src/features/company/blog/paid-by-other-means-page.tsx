import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { paidByOtherMeansArticle } from "./paid-by-other-means-content";

export function PaidByOtherMeansPage() {
  return <BlogArticlePage article={paidByOtherMeansArticle}>
    <p>Suppose a customer pays $180 online and collects the order at another location. The collection desk cannot see the payment, so the customer pays $180 in cash rather than leave without the purchase.</p>
    <p>The website has a completed card payment. The location has a cash receipt. Both teams close their work. A week later, a dispute reaches the online merchant account.</p>
    <p>The customer is not saying the goods never arrived. They are saying one purchase was paid for twice. Sending proof of collection answers a question nobody asked.</p>

    <section id="follow-both-payments" aria-labelledby="follow-both-payments-title">
      <h2 id="follow-both-payments-title">Follow both payments to the purchase</h2>
      <p>Start by identifying the payment under dispute and the other payment the customer says covered the purchase. Visa’s guidance treats paid by other means as a specific issue within its duplicate processing condition. Its response guidance calls for records that explain both transactions, including the method the customer says they used.</p>
      <p>A successful card charge does not establish that the business received no cash. Equally, a cash receipt for $180 does not establish which purchase it settled. Find its order or invoice reference, date, location and recorded recipient. Compare the goods or service described with the disputed card purchase.</p>
      <p>The receipt might concern a second order. It might represent a balance after an earlier deposit. Or it might be the duplicate collection the customer describes. Those explanations need different records. A deposit plus a balance should add up to the agreed total, with both payments applied to the original purchase.</p>
      <p>Check what the systems actually did. Shopify’s draft order guidance, for example, distinguishes recording an outside payment from collecting money. A colleague marking an order paid can create a useful administrative record without proving that cash changed hands. Follow the supporting receipt rather than counting every Paid label as another collection.</p>
      <p>When the first card attempt was uncertain, establish its eventual result. A pending entry is not necessarily a completed charge, and a lost response does not necessarily mean failure. The investigation may reveal one completed payment and one temporary hold instead of two collections. Explain only the result the provider’s records support.</p>
    </section>

    <section id="cross-the-location-boundary" aria-labelledby="cross-the-location-boundary-title">
      <h2 id="cross-the-location-boundary-title">The second location has part of the answer</h2>
      <p>A search restricted to the online store can miss what happened at the collection desk. The same is true of two card payments routed to different merchant accounts. Record the account, MID or DBA associated with each charge and identify who can retrieve the corresponding sale. Different accounts do not establish different purchases.</p>
      <p>Ask the other location a specific question: what did this payment settle? A till total for the day cannot answer it. Neither can an employee’s memory that the customer bought something. The useful response connects the receipt and purchase record to what was actually handed over or provided.</p>
      <p>If the location recreated the online order to release the goods, preserve the connection between the two order numbers. Otherwise, the duplicate administrative order may look like evidence of a second sale. Do not remove either record to make the total look correct; retain the history and use the supported correction process.</p>
      <p>Where the records establish two genuine purchases, explain the distinction through the items, service dates or fulfillment. Matching amounts are not enough to establish duplication, just as different references are not enough to disprove it. Our <Link href="/company/blog/chargeback-representment" prefetch={false}>representment article</Link> follows that distinction through a response.</p>
      <p>An unresolved cash record should stay unresolved in the case note. Ask for the missing receipt or a dated explanation of the search performed. Do not turn “we could not find it in this system” into “the customer never paid.”</p>
    </section>

    <section id="resolve-without-another-credit" aria-labelledby="resolve-without-another-credit-title">
      <h2 id="resolve-without-another-credit-title">Put one person in charge of the correction</h2>
      <p>Before the counter returns cash or finance refunds the card, check every correction already made and the status of the open dispute. Two teams trying to resolve the same complaint can create another duplicate, this time in the customer’s favor. One person should coordinate the response and record which action the provider requires.</p>
      <p>If two collections covered the same purchase, acknowledge the finding and follow the case instructions. If the money already went back, supply the relevant correction record. If the records support separate purchases, present that explanation and its evidence through the required channel. Do not assume that a customer conversation closes the formal case.</p>
      <p>For Trolleys merchants, send the disputed account and transaction references to our <Link href="/company/contact#account-support" prefetch={false}>dispute support team</Link>, together with the other payment’s records. Trolleys, an Etail Depot service, helps organize the account response. Your business connects the store, collection desk and cash history; those facts are not all contained in a gateway report.</p>
      <p>Then repair the handoff that made a second collection seem necessary. Staff should be able to locate a paid online order and see its actual remaining balance. The <Link href="/company/blog/accept-payments-online-and-in-person" prefetch={false}>online and in-person payment journey</Link> should work before the customer has to explain it to both teams.</p>
    </section>
  </BlogArticlePage>;
}
