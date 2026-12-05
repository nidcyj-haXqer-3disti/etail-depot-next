import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { paymentWaitingCapacityArticle } from "./payment-waiting-capacity-content";

export function PaymentWaitingCapacityPage() {
  return <BlogArticlePage article={paymentWaitingCapacityArticle}>
    <p>A promotion brings more shoppers to a custom store. Checkout begins waiting for payment sessions, then the order status page becomes slow too. The gateway has not reported that the merchant exceeded a request allowance.</p>
    <p>The store may be running out of room to wait. A slow external operation can occupy local connections, memory or workers until unrelated customers struggle to get a response. Buying a larger gateway allowance would not explain that bottleneck.</p>

    <section id="where-the-wait-begins" aria-labelledby="where-the-wait-begins-title">
      <h2 id="where-the-wait-begins-title">Find out where the request is waiting</h2>
      <p>A connection pool lets an application reuse a managed set of connections. When its available capacity is occupied, another operation may wait for a connection before it can contact the provider. That local wait differs from a gateway receiving a request and taking time to answer it.</p>
      <p>HTTPX, one HTTP client library, documents separate pool, connection, write and read timeouts. Its pool timeout concerns acquiring a connection; its read timeout concerns waiting for a chunk of response data. This illustrates why a setting called timeout needs an exact explanation from the team using it. Your software may use another client with different behavior.</p>
      <p>For the promotion, ask the team to locate the delay: waiting for local capacity, establishing the connection, sending the request or receiving its response. Match that evidence to the affected operation and the resources occupied. An overall slow page or an empty gateway search does not establish where submission stopped.</p>
      <p>Also identify what shares that capacity. Payment session creation, transaction lookups and an unrelated reporting job may use the same resources, or they may be isolated. The capacity decision should reflect the actual arrangement.</p>
    </section>

    <section id="what-the-deadline-covers" aria-labelledby="what-the-deadline-covers-title">
      <h2 id="what-the-deadline-covers-title">Agree what the application’s deadline covers</h2>
      <p>A network inactivity limit is not necessarily a deadline for the entire customer operation. Queueing, connection setup, several downstream calls and any permitted retry can consume time outside a particular timer. AWS’s timeout guidance specifically cautions that some implementations omit work such as name resolution or a secure connection handshake.</p>
      <p>Ask the developer to explain the complete wait the business is accepting and how the caller’s deadline relates to the work it starts. Payment session creation, payment submission and a later status lookup are separate operations. They should not inherit one arbitrary duration simply because each involves the gateway.</p>
      <p>Setting every timer higher can leave scarce resources occupied longer. Setting every timer lower can abandon ordinary responses and provoke more repeated work. Choose the supported settings using observed behavior, the actual client and provider requirements, then demonstrate what happens when the chosen boundary is reached.</p>
      <p>For a submitted payment, stopping the application’s wait does not cancel the remote financial operation. Preserve its original attempt and references for investigation. Our <Link href="/company/blog/payment-api-retries" prefetch={false}>payment retry article</Link> follows that uncertainty separately from the application’s decision to stop waiting.</p>
    </section>

    <section id="protect-the-rest-of-the-store" aria-labelledby="protect-the-rest-of-the-store-title">
      <h2 id="protect-the-rest-of-the-store-title">Keep a slow dependency from occupying the whole store</h2>
      <p>The merchant needs an explicit decision about what happens when new session work cannot make useful progress. The team can limit admitted work and isolate the resources used by a slow dependency. AWS describes this separation as a way to preserve functions that do not need the affected service.</p>
      <p>For this store, that might mean keeping the order reference and support route available while new payment sessions are temporarily unavailable. Confirm which functions really can operate independently. Do not promise a current gateway status if the lookup itself cannot complete.</p>
      <p>Have the developer bound the waiting work and explain how resources are released after failure. A growing queue can make an error chart look quieter while leaving shoppers waiting longer. Increasing a pool limit is useful only when the host and downstream connection can support the resulting work.</p>
      <p>Review automatic retries across the application, client and intermediary together. Several layers independently repeating a request can multiply load during the very failure they are trying to repair. Any retry must also satisfy the provider’s rules for that operation; spare server capacity is not permission to repeat an uncertain payment.</p>
    </section>

    <section id="accept-the-busy-day" aria-labelledby="accept-the-busy-day-title">
      <h2 id="accept-the-busy-day-title">Accept the store under a slow response</h2>
      <p>Use a controlled simulation or a provider approved arrangement to test the expected promotion with a slow dependency. Observe local pool waits, occupied resources, customer messages and recovery after the dependency improves. A fast sandbox purchase does not measure those conditions.</p>
      <p>Agree who can restrain background work or pause the affected checkout route, and who owns payments already submitted. Trolleys’ <Link href="/developers/developer-tools#support-handoff" prefetch={false}>integration support handoff</Link> keeps the account, operation and safe references available while the website team investigates its capacity.</p>
      <p>Before the next promotion, the merchant should know how much work the store can admit, what customers see when that limit is reached and who follows the attempts already submitted. That evidence shows whether to add capacity, change the competing workload or postpone the release.</p>
    </section>
  </BlogArticlePage>;
}
