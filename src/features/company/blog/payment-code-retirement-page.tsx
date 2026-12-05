import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { paymentCodeRetirementArticle } from "./payment-code-retirement-content";

export function PaymentCodeRetirementPage() {
  return <BlogArticlePage article={paymentCodeRetirementArticle}>
    <p>The replacement checkout is taking orders. The old application still costs money to host, and nobody wants to keep maintaining two versions. Removing it looks like the final piece of the release.</p>
    <p>Before agreeing, ask what still reaches that application after a customer leaves the payment screen. A delayed notification, a scheduled capture or a refund action for an earlier sale may depend on a component that no longer receives new checkout visits.</p>
    <p>Retirement should remove that unnecessary software. It should also leave every remaining customer obligation with a working, authorized way to finish.</p>

    <section id="stop-new-work-first" aria-labelledby="stop-new-work-first-title">
      <h2 id="stop-new-work-first-title">An unused checkout can still own a payment</h2>
      <p>Start by distinguishing the pieces being removed. The old page, a server that submits requests, a notification receiver and a scheduled worker need not have the same retirement date. They may share hosting or credentials without sharing the same remaining responsibilities.</p>
      <p>Stopping new purchases is a useful first boundary. It does not establish that every earlier attempt is resolved. Identify orders waiting for a payment result, supported later capture, refund follow up or an order update. Keep each operation attached to its original store, account and provider reference.</p>
      <p>Earlier purchases do not require the old application to remain forever. They require a proven service path. A replacement component or an authorized account process may handle the remaining work, but that needs confirmation with the actual integration. Someone should demonstrate how a staff member finds an earlier payment and performs the permitted next action.</p>
      <p>Cybersource’s linked refund uses the transaction ID from the original capture or sale. Retiring the code that initiated that purchase does not make the reference dispensable. Equally, preserving the reference alone does not prove a new application can use it through the correct account and supported operation.</p>
      <p>Software retirement and merchant account closure are separate decisions. A developer can remove an application without settling the account’s remaining commercial obligations. Our <Link href="/company/blog/use-multiple-payment-gateways#retire-a-connection-deliberately" prefetch={false}>article on operating more than one gateway</Link> covers the account side. Confirm it with the relevant provider rather than treating a code cleanup as permission to close access.</p>
    </section>

    <section id="move-the-receiver" aria-labelledby="move-the-receiver-title">
      <h2 id="move-the-receiver-title">Move the delivery before removing the receiver</h2>
      <p>A customer redirect and a payment notification are different conversations. Sending an old browser address to the new home page can help a visitor. It does not demonstrate that a provider’s authenticated notification will reach the right receiver and update the right order.</p>
      <p>For a Cybersource webhook subscription, identify the saved subscription and its actual notification and health check destinations. The provider supports updating subscription configuration and reviews destination URLs. Plan that process before removing the existing service; saving a different address is not sufficient evidence that the new receiver is active and usable.</p>
      <p>Keep the account scope and required verification intact during the move. The new receiver needs the correct authentication and encryption configuration for the subscribed events. A migration is not a reason to accept unsigned messages or loosen validation until traffic starts appearing.</p>
      <p>Confirm the saved retry policy and the supported handling of interrupted deliveries. Cybersource retries follow the subscription’s configuration. Do not assume every message will wait indefinitely for a new application to become ready, or that changing a destination proves earlier missed work has been recovered.</p>
      <p>Check both sides of the receiver. A notification already acknowledged by the old application may still be waiting in its internal processing queue. Its delivery is complete from the sender’s perspective while the merchant’s order remains unfinished. Transfer or finish that work through the application’s supported recovery process before discarding the records.</p>
      <p>In a controlled test, follow a purchase begun before the change and a new purchase begun afterward. Verify the relevant result, receipt and order action, including repeated or interrupted delivery where the test arrangement supports it. The <Link href="/developers/webhooks" prefetch={false}>payment notifications guidance</Link> explains the security and recovery responsibilities. A healthy endpoint alone cannot establish that an order was handled once and correctly.</p>
    </section>

    <section id="prove-the-exit" aria-labelledby="prove-the-exit-title">
      <h2 id="prove-the-exit-title">Retire the component when its responsibilities have moved</h2>
      <p>Agree evidence for removal before choosing a convenient date. New work no longer depends on the component. Outstanding internal work is finished or has a verified new owner. Earlier purchases remain serviceable through the agreed account process. The appropriate notification destinations are active, and the business can investigate unresolved outcomes.</p>
      <p>A quiet access log helps, but does not answer every one of those questions. A scheduled job may run less often than the observation period. A customer may return with an earlier order after the latest launch has been forgotten. Review the actual operations and obligations instead of adopting a universal number of quiet days.</p>
      <p>Coordinate the final shutdown with the receiving team. Avoid leaving two independent workers able to perform the same financial or fulfillment action. Check schedules and deployment automation so that a retired component does not silently return. AWS’s retirement guidance specifically calls for tracing dependencies and controlling shutdown, including the schedules that can relaunch an application.</p>
      <p>Remove access that is no longer needed through the approved security process. If credentials are shared with an active component, identify that dependency before revoking them. This is not a reason to preserve compromised credentials or unsupported software; the responsible teams must agree a secure replacement or controlled interruption.</p>
      <p>For Trolleys merchants, prepare an <Link href="/developers/developer-tools#support-handoff" prefetch={false}>integration support handoff</Link> when retirement affects the gateway connection or account access. Your web team owns the application removal and retained order history. Keep necessary records under the appropriate access and retention controls; an ordinary archive should not become a store of complete payment payloads.</p>
      <p>The final handoff should let a colleague find an older payment and reach the person who can handle its next permitted action. Record which responsibilities moved before removing the component. That is how the business stops paying to maintain old software without losing the ability to help an earlier customer.</p>
    </section>
  </BlogArticlePage>;
}
