import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { goodwillRemedyArticle } from "./goodwill-remedy-content";

export function GoodwillRemedyPage() {
  return <BlogArticlePage article={goodwillRemedyArticle}>
    <p>The customer is owed a $120 refund under the agreed resolution. To acknowledge the inconvenience, the merchant also offers $20 in store credit. The confirmation says, “We have credited you $140.”</p>
    <p>Finance may understand the two entries. The customer may reasonably expect $140 back on their card.</p>
    <p>This hypothetical case contains two different promises: returning money for the purchase and giving the customer something additional. The apology becomes less useful when its wording makes the original remedy harder to understand.</p>

    <section id="name-the-two-promises" aria-labelledby="name-the-two-promises-title">
      <h2 id="name-the-two-promises-title">Say what goes back and what can be spent later</h2>
      <p>First establish the remedy due under the purchase, applicable requirements and any later agreement. In this case, that decision has already established the $120 refund. The business should not replace it with a $140 store balance simply because keeping the money would be easier.</p>
      <p>The customer can evaluate a permitted alternative when it is clearly offered. State whether the proposed store credit replaces all or part of the refund, or comes in addition to it. Explain the value, currency, where it can be spent and any lawful conditions that matter. Keep evidence of the actual choice rather than treating a polite “thank you” as consent to a different remedy.</p>
      <p>A customer who accepts credit should be able to use the thing they accepted. If it belongs to a particular store or customer account, explain that before the agreement. Do not imply that a balance works across every DBA under the company merely because the merchant sees those businesses together in its back office.</p>
      <p>If store credit is part of the ordinary return policy, explain the same practical conditions before the original purchase. A buyer deciding whether to order needs to know when credit is offered, whether an eligible return produces credit instead of money back and what using that credit will require. Put material account, store, channel and currency restrictions beside a clear route to the complete terms, with any lawful expiry or other limit explained. Check that the actual checkout can honor that offer. Do not use a general store credit policy to replace a refund required in the particular case, and do not give every balance the same conditions merely because staff issue it through the same screen. A purchased gift card, return credit and additional goodwill can have different origins and requirements.</p>
      <p>A platform’s configuration can make the distinction concrete. Shopify store credit has customer sign-in, channel and currency conditions. Its documentation also tells merchants to check local law before setting an expiry. These are details to verify in the actual setup, not a reason to offer a general promise that credit always works everywhere or can always expire.</p>
      <p>Describe the example in two sentences: a $120 refund has been submitted through the original payment route, if that is the verified state; an additional $20 store credit is available under the stated conditions. Identify anything still pending. That explanation lets the customer know which amount to look for on their statement and which exists in the store.</p>
    </section>

    <section id="leave-distinct-records" aria-labelledby="leave-distinct-records-title">
      <h2 id="leave-distinct-records-title">The apology needs its own record</h2>
      <p>Connect both actions to the complaint, but record their different purposes. The refund belongs to the original purchase and payment. The goodwill credit needs its own amount, authorization, recipient and terms. A later employee should be able to see whether another offer would replace, supplement or accidentally repeat something already given.</p>
      <p>A discount on a future purchase is different again. “Twenty dollars off an order over one hundred dollars” requires another purchase and meeting a condition. It is not the same value to the customer as an unrestricted $20 balance or $20 returned now. Use the offer’s real name instead of calling all three compensation.</p>
      <p>If the customer later requests a different permitted resolution, inspect both histories before changing anything. Shopify warns that refunding the original payment after store credit was issued does not automatically reverse that credit. Do not assume a new card refund tidies up the old balance. Follow the platform’s supported process, the customer agreement and the current credit use.</p>
      <p>The reverse mistake is also possible: a staff member removes an additional goodwill balance because they see the purchase was refunded. In the opening case, both were deliberately promised. A distinct record protects the customer’s agreed benefit as well as protecting the merchant from duplication.</p>
      <p>Other compensation can have a different basis, such as an agreed reimbursement for a specific additional expense. Record what was agreed and obtain the appropriate review; do not quietly add it to the original payment’s refundable amount. A goodwill decision does not expand the technical amount available to refund against a card transaction.</p>
      <p>The <Link href="/company/blog/store-credit-and-card-order-payments" prefetch={false}>store credit and card payment record</Link> explains how those balances continue into another purchase. Our <Link href="/company/blog/credit-notes" prefetch={false}>credit note article</Link> explains why an accounting adjustment alone does not prove that money was returned.</p>
    </section>

    <section id="make-the-offer-worth-accepting" aria-labelledby="make-the-offer-worth-accepting-title">
      <h2 id="make-the-offer-worth-accepting-title">An apology should not create another obligation</h2>
      <p>Keep an owed remedy separate from demands for praise or silence. Do not condition it on the customer removing an honest review or abandoning a valid payment dispute. The FTC warns that paying for changes to truthful negative reviews can violate the FTC Act even though that particular conduct is not expressly prohibited by its review rule. A service recovery offer should resolve the customer’s problem, not distort what other buyers can learn about it.</p>
      <p>An open card dispute also needs its own handling. Coordinate with the applicable case instructions before another financial action. A voluntary credit, friendly email or accepted apology does not confirm that an issuer’s case has closed.</p>
      <p>For Trolleys merchants, <Link href="/services/refunds" prefetch={false}>refund support</Link> helps connect eligible payment actions to their original transaction and verified outcome. Your business decides and records its additional goodwill offer. Trolleys powered by Etail Depot does not turn store credit into a card refund or determine what compensation a particular complaint requires.</p>
      <p>The best outcome is easy for the customer to describe: this purchase was refunded, this extra benefit was offered, and I know how to use it. A generous amount is less persuasive when the customer has to contact the business again to discover what it means.</p>
    </section>
  </BlogArticlePage>;
}
