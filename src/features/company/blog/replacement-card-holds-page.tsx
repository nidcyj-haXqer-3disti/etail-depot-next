import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { replacementCardHoldsArticle } from "./replacement-card-holds-content";

export function ReplacementCardHoldsPage() {
  return <BlogArticlePage article={replacementCardHoldsArticle}>
    <p>A customer realizes they used a personal card for a business purchase. Before the order ships, they ask to pay with the company card instead. The merchant agrees, follows its supported replacement process and sees the new payment complete.</p>
    <p>The customer checks both accounts. The purchase is on the company card, but the personal card still shows a pending amount.</p>
    <p>Telling them “we only charged you once” may describe the merchant’s capture records correctly. It does not answer why their personal spending power is still reduced. A payment change is finished for the customer when the business can account for both sides of it.</p>

    <section id="earlier-instruction" aria-labelledby="earlier-instruction-title">
      <h2 id="earlier-instruction-title">The replacement does not erase the earlier instruction</h2>
      <p>First establish what happened to the original card. An uncaptured authorization, a captured payment and an attempt with an unknown result require different treatment. A new successful payment tells you about the new attempt. It does not establish the outcome of the first one.</p>
      <p>For an eligible uncaptured authorization that will no longer be used, follow the provider’s reversal process and retain its result. Cybersource links a reversal to the original authorization through its request ID. Editing the order’s preferred payment method is not that operation, and deleting the earlier reference would make the remaining work harder to trace.</p>
      <p>Card network guidance recognizes this situation. Mastercard’s transaction rules include accepting another form of payment among the reasons an earlier authorization needs reversal. The applicable process and deadlines belong in the merchant’s provider instructions. Leaving an unused approval to age out should not be the default substitute for those instructions.</p>
      <p>If the first payment was already captured, stop treating it as an unused hold. A supported void or refund may be appropriate, depending on its state. If its result remains uncertain, establish the outcome before arranging another payment. Our <Link href="/services/refunds" prefetch={false}>refunds service</Link> explains why the action follows the original payment’s status.</p>
      <p>This also means checking what else can act on the old authorization. An automatic capture process or a colleague following the original order must not collect it after another payment has been accepted for the same purchase. Coordinate the change through the store’s supported workflow; a private note in one employee’s inbox is not a payment control.</p>
    </section>

    <section id="customer-amounts" aria-labelledby="customer-amounts-title">
      <h2 id="customer-amounts-title">Explain the amounts the customer actually sees</h2>
      <p>Consider a hypothetical $360 order. The records confirm a $360 capture on the replacement card and an uncaptured $360 authorization on the first card. That is not evidence of $720 collected, but it can still affect the customer’s available funds across the two accounts.</p>
      <p>A useful explanation identifies the purchase, the method actually used and what happened to the earlier authorization. Only say a reversal was submitted or confirmed when the corresponding record supports it. An instruction waiting for a colleague to process is not yet a completed action.</p>
      <p>Do not promise that the pending entry will disappear at a particular hour. Cybersource notes that issuers have their own rules for accepting reversals. Visa’s guidance on estimated and incremental authorizations also explains why correctly matched messages matter: unmatched records can leave funds held for longer or appear duplicated. Those documents explain the importance of a traceable reversal, not a universal release promise for every customer’s bank.</p>
      <p>The customer may call the bank before calling you again. Give them the safe transaction information available through your provider and a clear account of the action taken. Keep ownership of any unresolved merchant operation. “Ask your bank” is not a satisfactory answer when your team has not yet established whether it canceled the unused authorization.</p>
      <p>Do not issue an unrelated refund just to make a pending hold look compensated. If no money was captured on that card, the problem is the authorization, not a missing refund. Sending money back against the replacement payment could reduce the actual sale while leaving the first hold unresolved.</p>
    </section>

    <section id="one-history" aria-labelledby="one-history-title">
      <h2 id="one-history-title">Keep one purchase with a traceable history</h2>
      <p>The order should show why the method changed, which payment now pays for it and the disposition of the earlier attempt. Keep original and replacement gateway references together without exposing full card details. That lets the next colleague understand the customer’s question without asking them to repeat the purchase history.</p>
      <p>For Trolleys merchants, inspect both attempts and their related operations in the store’s Cybersource Business Center. An authorized user can select the corresponding MID in Back Office to compare merchant activity. Our <Link href="/developers/api-reference#reconcile" prefetch={false}>guidance on matching gateway and merchant activity</Link> explains how the references connect those records. Confirming the replacement capture remains separate from checking funding and the eventual bank receipt.</p>
      <p>The goal is not to persuade the customer that a hold does not matter. It matters to the person whose card is affected. The better result is to honor their choice of payment method, finish the earlier payment work and explain the purchase in terms that agree with the records.</p>
    </section>
  </BlogArticlePage>;
}
