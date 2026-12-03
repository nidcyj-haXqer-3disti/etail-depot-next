import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { warehouseOutagePaymentRecoveryArticle } from "./warehouse-outage-payment-recovery-content";

export function WarehouseOutagePaymentRecoveryPage() {
  return <BlogArticlePage article={warehouseOutagePaymentRecoveryArticle}>
    <p>The warehouse system returns just before the afternoon carrier collection. The team wants to release the backlog. During the outage, some parcels were packed from printed lists, some were handed to the carrier and some never left their shelves.</p>
    <p>The payment connection may have had a different afternoon. A capture could have completed without its answer reaching the store. Another might never have been requested because the fulfillment event was missing.</p>
    <p>Restarting the software gives everyone a place to work again. It does not establish what work remains.</p>

    <section id="restored-screen" aria-labelledby="restored-screen-title">
      <h2 id="restored-screen-title">A working screen is only part of recovery</h2>
      <p>Begin by identifying the affected orders and handoffs. Record the period of uncertainty, the relevant locations and connected systems, including time zones. Work already in progress when the outage began may belong in the review even if its order was placed much earlier.</p>
      <p>Preserve the records created during the interruption. Packing notes, supported warehouse logs and carrier acceptance evidence can explain actions that the restored screen has not yet learned about. Keep access appropriate to the customer information involved. Do not overwrite those records with a bulk status change simply to make the backlog look current.</p>
      <p>Find out which event normally authorizes capture. Shopify distinguishes automatic capture at checkout, at fulfillment and per fulfillment, with different eligibility and limitations. It also warns about conflicts between a store’s automatic setting and a separate capture app. Those are platform examples; the actual merchant connection determines what an interrupted fulfillment update could have triggered.</p>
      <p>A warehouse outage therefore does not have one universal payment consequence. A merchant that already captured at checkout has a different recovery question from one awaiting a verified fulfillment event. Establish the arrangement before deciding which orders need payment attention.</p>
    </section>

    <section id="what-actually-moved" aria-labelledby="what-actually-moved-title">
      <h2 id="what-actually-moved-title">Reconstruct what moved while the connection was missing</h2>
      <p>Imagine three orders caught in the interruption. The first parcel reached the carrier and its capture completed, but the store missed both updates. The second parcel left while its capture result remains unknown. The third stayed in the warehouse and still has an uncaptured authorization.</p>
      <p>All three might appear to be waiting in the restored application. Treating that label as a fresh instruction could send the first customer another parcel or charge, repeat the second customer’s uncertain payment and collect the third before the merchant’s agreed trigger. The same screen can conceal three different decisions.</p>
      <p>Connect actual items and quantities dispatched to their order references, then establish the associated payment operations in the correct gateway account. A printed label is not proof that a parcel left. Equally, a missing warehouse acknowledgment is not proof that it stayed. Ask the team able to verify the physical handoff.</p>
      <p>For the payment, preserve the original authorization and capture references, amount and current result. Cybersource’s timeout guidance requires investigation of the original operation before another financial action. A successful capture needs its missing store record repaired. A confirmed failure needs the supported remedy for its cause. An unknown result still needs an owner.</p>
      <p>Check the current purchase as well as the earlier warehouse instruction. Support may have accepted a cancellation or agreed a substitution during the interruption. Replaying an old fulfillment event against the original total could ignore that change. The recovered history should explain what actually happened and what the customer is now owed.</p>
      <p>For partly shipped orders, keep the dispatched amount and the remaining commitment separate. One warehouse’s recovery should not collect the other location’s share again. Our <Link href="/company/blog/split-warehouse-payment-responsibility" prefetch={false}>split warehouse article</Link> follows the payment responsibility across those parcels.</p>
    </section>

    <section id="release-the-right-work" aria-labelledby="release-the-right-work-title">
      <h2 id="release-the-right-work-title">Let the backlog move without repeating the sale</h2>
      <p>The recovery decision need not keep every unaffected order waiting. Once the responsible team can identify a group whose fulfillment and payment records agree, it can resume the permitted work for that group while retaining the uncertain cases for investigation. The boundary should come from evidence, not a convenient batch size.</p>
      <p>Coordinate manual recovery with restored automation. A colleague issuing a capture while a delayed job is about to do the same has created two routes for one instruction. Decide who owns the action and use the integration’s supported way to resume it safely. Turning the system back on is not evidence that those routes coordinate.</p>
      <p>Delayed notifications also need care. Cybersource retries webhook deliveries according to the subscription’s policy. Check what the connection actually retained and received; do not assume every missing result will eventually replay. A saved message can still have unfinished internal work after its delivery was accepted. The <Link href="/developers/webhooks#recovery-cases" prefetch={false}>payment notification recovery guide</Link> separates those responsibilities.</p>
      <p>Before releasing a delayed order, review any approaching authorization deadline and changed delivery promise. The outage does not extend the approval or permit capture earlier than the account arrangement allows. Explain a revised customer commitment through the merchant’s normal process instead of making a software recovery announcement stand in for an order update.</p>
      <p>Close the incident with an account of the affected orders: what resumed, what was corrected and which individual exceptions remain assigned. A healthy warehouse dashboard is useful evidence about the tool. The merchant’s recovery is complete when it can also explain the parcels and payments that passed through the interruption.</p>
    </section>
  </BlogArticlePage>;
}
