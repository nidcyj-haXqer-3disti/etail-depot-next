import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { queuedPaymentCredentialArticle } from "./queued-payment-credential-content";

export function QueuedPaymentCredentialPage() {
  return <BlogArticlePage article={queuedPaymentCredentialArticle}>
    <p>A shopper finishes entering payment details. The store places the next step behind a large batch of background work and displays a reassuring message. When a worker finally reaches the purchase, the temporary payment credential is no longer valid.</p>
    <p>The shopper did their part promptly. In this hypothetical custom checkout, the delay belongs to the store. The merchant needs to decide whether its payment flow can use what it collects while that information is still usable, and how the customer returns if it cannot.</p>

    <section id="what-the-token-proves" aria-labelledby="what-the-token-proves-title">
      <h2 id="what-the-token-proves-title">Establish what the returned token represents</h2>
      <p>A temporary credential can represent payment details collected by a provider without exposing those details to the store. Receiving it does not, by itself, establish that the provider approved or collected the payment.</p>
      <p>Current Unified Checkout documentation distinguishes a flow that returns a transient payment token for a separate authorization request from automatic processing that returns a completed payment result. Have the developer identify the actual flow and explain what remains to be done. A result awaiting verification is different from a credential awaiting its first payment request.</p>
      <p>The provider’s validity and permitted use rules belong to the selected product and integration. Do not assume that a checkout session, a transient credential, a saved payment reference and a token authenticating a server request share one lifetime. Nor does one product’s reuse rule establish another’s.</p>
      <p>The merchant’s durable evidence should identify the order, account, environment, agreed amount and original attempt, with its verified or unresolved result. A temporary token is unsuitable as the sole record of what the business still owes the customer.</p>
    </section>

    <section id="waiting-consumes-validity" aria-labelledby="waiting-consumes-validity-title">
      <h2 id="waiting-consumes-validity-title">Waiting uses the credential’s remaining life</h2>
      <p>A token can be valid when received and unusable when processing begins. Waiting for a worker, waiting for a connection and completing other checks all consume time. Restarting the job does not restart the provider’s validity window.</p>
      <p>For the Unified Checkout transient credential flow, the provider requires signature and claim verification, including expiry and issuer. Ask the implementation team how it establishes validity at the point of use and whether enough time remains for the supported operation. Merely reading an expiry from unverified contents is insufficient.</p>
      <p>Consider the earliest relevant boundary. The credential may expire before the store’s work deadline, while a delivery reservation or the customer’s agreed quote can have a separate deadline. The team needs to preserve those distinctions instead of describing every expired condition as a failed card payment.</p>
      <p>A queue can be suitable for work that genuinely may wait. The important design decision is whether this payment step can wait under its actual validity and handling rules. Ask how the store establishes readiness before collecting a temporary credential, and how it avoids promising completion when the required capacity is unavailable.</p>
    </section>

    <section id="keep-the-right-record" aria-labelledby="keep-the-right-record-title">
      <h2 id="keep-the-right-record-title">Preserve the purchase without turning the token into a receipt</h2>
      <p>Current Unified Checkout guidance advises against logging transient token values or persisting them beyond the immediate authorization request. That is guidance for this credential flow, not a universal description of every provider’s token. Have the responsible team apply the exact handling rules to queues, diagnostics and recovery tools.</p>
      <p>Keep safe attempt references and the permitted order information durable instead. Staff need to find the purchase after a worker restarts or a customer closes the page. They do not need the raw credential in a support ticket or a copied job payload to explain the current state.</p>
      <p>If the credential expired before any payment request was submitted, follow the supported route for a fresh customer interaction. Preserve permitted basket information and explain any changed price, tax, availability or delivery choice before the customer confirms again. Do not suggest that replacing an expired credential authorizes an altered purchase.</p>
      <p>If a request may already have reached the provider, expiry does not establish failure. Resolve the original operation first. Generating another token or moving the purchase to another worker cannot answer whether the earlier payment was accepted. Our <Link href="/company/blog/payment-api-retries" prefetch={false}>retry guidance</Link> follows that original attempt.</p>
    </section>

    <section id="test-the-delayed-purchase" aria-labelledby="test-the-delayed-purchase-title">
      <h2 id="test-the-delayed-purchase-title">Review the delayed purchase before accepting the design</h2>
      <p>Use supported test scenarios to demonstrate a delayed credential, a worker restart and a payment submitted before its response is lost. Observe the order and customer message in each case. A normal fast purchase cannot show whether these different outcomes remain distinct.</p>
      <p>For a Trolleys custom integration, the <Link href="/developers/api-reference" prefetch={false}>checkout guidance</Link> connects session creation, server verification and original attempt recovery. Confirm the approved flow with the implementation team; using the provider’s token does not automatically enable deferred collection or a saved payment agreement.</p>
      <p>The design is useful when it respects the temporary credential’s limits while keeping a lasting account of the purchase. The customer can then recover from a delay without becoming the person who has to discover whether the store already tried to collect.</p>
    </section>
  </BlogArticlePage>;
}
