import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { captureOverrideAuthorityArticle } from "./capture-override-authority-content";

export function CaptureOverrideAuthorityPage() {
  return <BlogArticlePage article={captureOverrideAuthorityArticle}>
    <p>The order is packed. The afternoon collection is approaching. Someone asks a manager to remove the hold so the customer will not have to wait another day.</p>
    <p>That sounds like a shipping decision. Depending on what the hold means, it may also be a decision to collect money, accept a fraud risk or send goods while the payment remains unresolved.</p>
    <p>Giving a trusted employee a bigger button does not resolve those differences. A useful override policy begins with what stopped the order.</p>

    <section id="name-the-hold" aria-labelledby="name-the-hold-title">
      <h2 id="name-the-hold-title">The reason matters more than the seniority</h2>
      <p>An internal stock check, a fraud review, an expired authorization and an unknown capture result should not share one generic release path. A manager may confirm that the stock is available. That knowledge does not answer whether the gateway has already collected the payment.</p>
      <p>Cybersource’s Global Payments capture documentation says a transaction in review must be accepted before capture. That is a specific review action, not permission to treat every hold as an inconvenience. The responsible reviewer still needs to evaluate the reason and follow the applicable account process.</p>
      <p>Where a response is uncertain, investigation takes precedence over override. An employee cannot approve away the possibility that a request already succeeded. Where an authorization is no longer usable, a higher access level cannot extend its validity. Those cases need payment recovery, not a more senior click.</p>
      <p>Record the precise decision being made. “Stock discrepancy resolved; shipment may proceed once the agreed payment condition is confirmed” means something different from “capture this eligible authorization now.” The distinction helps the next person understand what is still outstanding.</p>
    </section>

    <section id="permission-follows-responsibility" aria-labelledby="permission-follows-responsibility-title">
      <h2 id="permission-follows-responsibility-title">The fulfillment partner does not need every financial control</h2>
      <p>A warehouse may need to prepare a shipment, update tracking and report a failed handover. It does not automatically need to capture payments, issue refunds or change gateway credentials. Give access for the assigned work, with a named merchant contact for exceptions.</p>
      <p>This separation exists in ordinary commerce software. Shopify lists Fulfill and ship and Capture payments as separate permissions. Its store permissions also have limits: access generally applies across the store, rather than to individual orders. Review the actual scope instead of assuming a role name restricts everything you have in mind.</p>
      <p>For a Trolleys setup, store software, Cybersource Business Center and the Back Office Operations Portal are separate access arrangements. A person able to update an order in one system does not thereby receive authority in the others. Our <Link href="/developers/getting-started#integration-access" prefetch={false}>account access guidance</Link> helps identify the correct store and gateway before permissions are assigned.</p>
      <p>Keep financial decisions attributable to the person or approved integration that made them. Shared administrator credentials make an urgent exception harder to investigate later. If a contractor’s job ends or changes, review the access that remains rather than waiting for the next problem to reveal it.</p>
    </section>

    <section id="one-exception-not-a-new-rule" aria-labelledby="one-exception-not-a-new-rule-title">
      <h2 id="one-exception-not-a-new-rule-title">One exception should not rewrite the policy</h2>
      <p>A sound record says which order was reviewed, why the hold existed, what evidence changed the decision and what action was authorized. It also preserves the resulting payment reference or unresolved status. “Approved by manager” alone cannot explain whether the manager reviewed the transaction or only the delivery promise.</p>
      <p>Provide a backup owner for closing time and absence. Otherwise, a carefully restricted permission can become a practical invitation to share a login when the authorized person is unavailable. The alternative should be a known escalation or a clearly communicated delay.</p>
      <p>If the same exception recurs, review the original capture rule. Perhaps a stock signal arrives too late, a fulfillment event means something different to two systems or a fraud decision never reaches the store. Repeated overrides can make that defect look like normal work.</p>
      <p>Our <Link href="/company/blog/payment-capture" prefetch={false}>capture policy article</Link> explains the underlying payment states. The management question is who may act on each one, with what evidence. A good policy lets staff solve the order in front of them without quietly giving them authority over every payment that follows.</p>
    </section>
  </BlogArticlePage>;
}
