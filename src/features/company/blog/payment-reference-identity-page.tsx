import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { paymentReferenceIdentityArticle } from "./payment-reference-identity-content";

export function PaymentReferenceIdentityPage() {
  return <BlogArticlePage article={paymentReferenceIdentityArticle}>
    <p>“Which payment?” should be an easy question after a customer gives you an order number. It becomes difficult when the store has replaced the first failed attempt with the latest one, two storefronts use the same numbering, or a support screenshot came from the test account.</p>
    <p>The customer should not need to understand any of that. Your records should. A good payment reference arrangement lets an employee begin with the purchase the customer recognizes and find the particular financial action being discussed.</p>

    <section id="one-order-several-events" aria-labelledby="one-order-several-events-title">
      <h2 id="one-order-several-events-title">The order stays recognizable while its payment history grows</h2>
      <p>Consider a hypothetical order with an initial decline, a later approval and a partial refund. It is one purchase with several events. A single field called Transaction number cannot explain the history if each event overwrites the last.</p>
      <p>Ask your developer to preserve the relationship between the store’s order, each payment attempt and the provider references returned for the operations that actually occurred. The customer’s order number can stay useful without being forced to identify every attempt. An authorization, its later capture and a refund need to remain traceable to their own records and their originating purchase.</p>
      <p>Cybersource’s search documentation distinguishes the merchant’s order or tracking reference from the unique request ID Cybersource generates. It also supports account and other transaction filters. Those distinctions are useful when a familiar order reference produces more than one candidate.</p>
      <p>A purchase order number supplied by a business buyer serves another purpose: it helps that buyer identify the purchase. Cybersource documents a separate purchase order field with processor conditions. Preserve the buyer’s reference in the supported place and in the order record; do not substitute it for the provider’s transaction identifier.</p>
      <p>Searchability and duplicate protection are separate requirements. Cybersource’s merchant reference rules include account qualifications. Have the developer confirm which field and duplicate controls apply to the actual account and operation. A meaningful label does not create universal idempotency, and a fresh label must not become a way to retry an unresolved charge.</p>
    </section>

    <section id="put-the-account-beside-the-reference" aria-labelledby="put-the-account-beside-the-reference-title">
      <h2 id="put-the-account-beside-the-reference-title">Keep the store and environment attached</h2>
      <p>A company may use one application to serve several storefronts. The order record still needs to identify the originating store, intended merchant account and gateway account. Carry that association into the support view and permitted exports. A shared codebase does not make the accounts interchangeable.</p>
      <p>For Trolleys, use the approved store or DBA, processing MID and gateway Organization ID pairing. Find the gateway operation in that store’s Cybersource Business Center, then select the corresponding assigned MID in Back Office when matching merchant activity. The <Link href="/company/blog/merchant-id" prefetch={false}>merchant ID article</Link> explains why those identifiers stay together. A request reference cannot correct a payment routed through the wrong account.</p>
      <p>Keep test and production just as explicit. Cybersource’s sandbox is separate from production and uses separate credentials. A reference beginning with a word such as Test can help a person read a record, but it does not enforce that separation. Confirm the actual environment and account behind the transaction.</p>
      <p>Do not force every piece of context into one long gateway field. Length, character and reporting constraints belong to the specific field and processor. A short supported reference can lead to a richer internal record containing the store, operation, environment, time, amount and currency. Confirm which values survive into the provider reports your team uses.</p>
    </section>

    <section id="identity-after-restoration" aria-labelledby="identity-after-restoration-title">
      <h2 id="identity-after-restoration-title">A restored store must not reuse another payment’s identity</h2>
      <p>Suppose a custom store generates payment references from a counter in its own database. The team restores an older backup after a failure. If that restoration also brings back an earlier counter value, a new purchase could receive a reference already used after the backup was taken.</p>
      <p>This is a recovery scenario to test with the actual implementation, not a claim that every database restore behaves that way. Point in time recovery restores a particular data state. Amazon RDS, for example, describes restoring a new database instance to a chosen time. It does not rewind payments already accepted by an external gateway.</p>
      <p>Before resuming new payment work, require the developer’s recovery plan to address both the restored records and identity generation. New operations must not collide with earlier ones, while previously attempted operations must keep their original associations. Replacing every old reference with a newly generated value would lose the evidence needed to resolve those earlier attempts.</p>
      <p>Rehearse the boundary in a controlled test: create activity after the restore point, restore through the supported procedure, then examine new reference generation and the recovery of that intervening activity. Include any background jobs that could repeat a payment operation. The acceptance question is whether the system can distinguish new work from work it has temporarily forgotten.</p>
    </section>

    <section id="accept-a-findable-payment" aria-labelledby="accept-a-findable-payment-title">
      <h2 id="accept-a-findable-payment-title">Make finding the payment part of accepting the connection</h2>
      <p>Give the person handling customer inquiries a test order with more than one attempt. They should be able to identify the store and environment, find the provider records and explain which outcome belongs to each attempt. Repeat with a refund and with an interrupted response. The answer should not depend on matching a customer’s name to a vaguely similar amount.</p>
      <p>Keep only the permitted investigation information. OWASP recommends correlation identifiers and validation outcomes instead of raw payment payloads. Card details, secret credentials and unnecessary personal information do not belong in a convenient reference field.</p>
      <p>For a Trolleys merchant, bring the relevant account and transaction references to <Link href="/developers/developer-tools#support-handoff" prefetch={false}>integration support</Link> through the approved channel. The web team owns how the store preserves the purchase history. The account team can help investigate the matching gateway and merchant records.</p>
      <p>A readable order number begins the conversation. A durable set of related records lets your business finish it.</p>
    </section>
  </BlogArticlePage>;
}
