import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { verbalAuthorizationRecordArticle } from "./verbal-authorization-record-content";

export function VerbalAuthorizationRecordPage() {
  return <BlogArticlePage article={verbalAuthorizationRecordArticle}>
    <p>After a difficult payment conversation, someone writes an approval code against the order. The warehouse sees the note and gets ready to ship.</p>
    <p>What exactly did that code establish? It might belong to a provider-directed verbal authorization that still needs a supported capture. It might be a reference from a different conversation. Without the transaction context and next action, the note tells the next employee less than its reassuring label suggests.</p>
    <p>A verbal authorization is an exception that needs a complete record. It is not a general way to overcome a decline, and its availability must be confirmed for the merchant’s account and connection.</p>

    <section id="what-the-call-established" aria-labelledby="what-the-call-established-title">
      <h2 id="what-the-call-established-title">Establish what the call actually approved</h2>
      <p>Cybersource describes a situation in which the issuing bank asks the merchant to contact the payment processor about a transaction. A processor may then provide a verbal authorization code. That is different from a customer saying their bank has removed a restriction and they can try paying again.</p>
      <p>The first situation follows a specific provider process. The second still needs an appropriately permitted payment attempt and its verified result. Neither should be shortened in the order history to “the bank said yes.”</p>
      <p>Use the provider contact route established for the merchant account. Do not accept a customer-supplied phone number or a code in a message as sufficient evidence of authorization. If a staff member cannot establish the provenance and permitted use of a code, the payment remains a question for the account team rather than a reason to release goods.</p>
      <p>For a genuine supported authorization, preserve its connection to the correct store, order, original attempt, approved amount and currency. Record when it was obtained, the provider case or reference available and who handled it. Keep the code in the appropriate restricted payment record, along with the provider’s next instruction. Full card details and security codes do not belong in an ordinary order note or email.</p>
    </section>

    <section id="approval-and-collection" aria-labelledby="approval-and-collection-title">
      <h2 id="approval-and-collection-title">The approval and the collection remain different events</h2>
      <p>Cybersource distinguishes a verbal authorization from an authorization obtained outside its system and subsequently submitted through a supported forced-capture process. The names can appear close together in documentation, but the required operation and fields depend on the situation. A merchant should not choose one by resemblance or copy a request from another processor’s guide.</p>
      <p>Confirm the exact account-supported action with the payment team. In particular, establish the authorized amount, applicable validity period and the person permitted to complete the next operation. Do not assume a manual approval can be captured for any amount or kept indefinitely. This article is about preserving responsibility for that exception, not supplying a substitute capture procedure.</p>
      <p>An approval code also does not demonstrate that capture succeeded. Retain the subsequent operation’s reference and result, then follow the normal transaction and funding records. A request awaiting a response should not become a paid-order status simply because the earlier telephone conversation was successful.</p>
      <p>Check the original electronic attempt too. If its outcome was uncertain rather than conclusively declined, resolve it before creating another financial action. An exception handled by one employee must not leave an automatic process free to complete the earlier payment as well. Our article on <Link href="/company/blog/payment-api-retries" prefetch={false}>uncertain payment attempts</Link> explains why a missing answer needs investigation.</p>
    </section>

    <section id="the-next-person" aria-labelledby="the-next-person-title">
      <h2 id="the-next-person-title">Leave the next person an action, not just a number</h2>
      <p>Suppose the employee who took the call leaves for the evening. Another colleague should be able to establish whether capture is complete, still required or awaiting help, and what deadline applies. “Approved by phone” cannot answer those questions on its own.</p>
      <p>The same record matters if the order changes or is canceled. A verbal approval does not remove the need to determine which authorization or collected payment exists and which supported action can close it. Preserve what happened rather than overwriting the exception with the latest order status.</p>
      <p>For Trolleys merchants, give <Link href="/company/contact#account-support" prefetch={false}>account and integration support</Link> the store, original request reference and the referral instruction that needs clarification. Keep the approval code in the restricted payment record. Confirm which action this account supports and who will complete it before treating the telephone approval as permission to ship.</p>
      <p>The useful ending is an order whose financial history another authorized colleague can follow. The phone call belongs in that history. It should not be the only place where the business’s understanding of the payment exists.</p>
    </section>
  </BlogArticlePage>;
}
