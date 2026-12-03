import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { paymentFailureRehearsalArticle } from "./payment-failure-rehearsal-content";

export function PaymentFailureRehearsalPage() {
  return <BlogArticlePage article={paymentFailureRehearsalArticle}>
    <p>Imagine watching a developer disconnect a test checkout from the network. An error appears, the basket remains intact and the demonstration is marked complete. It looks as though the business has rehearsed a payment interruption.</p>
    <p>But where did the interruption happen? If no request left the store, the exercise did not show what happens when a payment is accepted and its answer disappears. The same error screen can conceal very different unfinished work.</p>
    <p>A merchant does not need to inspect every line of test code. They do need to know which customer problem the evidence actually resolves.</p>

    <section id="name-the-interruption" aria-labelledby="name-the-interruption-title">
      <h2 id="name-the-interruption-title">Name the interruption before judging the result</h2>
      <p>Ask the team to describe the failure as an event in the purchase. The fields did not load. The application rejected a credential before sending a payment. A request left the store but its result was not received. The result arrived but the order update failed. These are different tests even when the customer sees the same spinner.</p>
      <p>For each, establish what the application could know at that moment. A controlled test that prevents any financial request can prove that local validation stops the submission. A delayed result after submission must demonstrate how the original attempt remains traceable while its outcome is unresolved.</p>
      <p>A simulated response supplied by the developer can be valuable. It lets the team reproduce a difficult timing condition without depending on a provider outage. Label what was simulated, though. That test proves the application’s response to the supplied event; it does not prove that the gateway sends exactly that event under the same circumstances.</p>
      <p>Use documented provider test scenarios for the actual account, processor and operation where available. Keep the evidence from those exercises separate from the application’s own simulations. Combining them into one green “payment errors tested” result hides the gaps the merchant most needs to understand.</p>
    </section>

    <section id="keep-the-test-contained" aria-labelledby="keep-the-test-contained-title">
      <h2 id="keep-the-test-contained-title">Make the test invalid without making the live account unusable</h2>
      <p>Cybersource’s sandbox uses separate credentials and simulates payments without sending them to financial institutions. Confirm the destination and credentials actually used, including by background workers. A private web address or a Test label is not evidence that a request cannot reach production.</p>
      <p>An invalid temporary payment token belongs in a controlled test fixture. For the Unified Checkout transient token flow, the documented verification checks include the signature, expected issuer and expiry. Have the developer show rejection of the relevant invalid cases without disabling verification, borrowing a customer’s token or changing the live account to provoke an error. An expired transient token and a revoked server API key are different failures.</p>
      <p>Unsupported currency deserves a local test too. Give the application a currency outside the confirmed allowed set for that account and operation, and verify that no payment request is sent. OWASP distinguishes a value’s valid format from its permitted business meaning. A real three letter currency code can still be wrong for this checkout.</p>
      <p>Use the account’s approved configuration to establish that set, not a provider’s worldwide currency list. The store should explain an unavailable purchase before collection rather than silently changing the currency or asking the customer to try another card. A separate, supported provider rejection test checks a different boundary.</p>
      <p>Keep temporary fault controls confined to the test environment and remove or disable them through the normal release process. Agree who can stop the exercise and what would stop it immediately, including an unexpected destination or an action outside its intended scope. The exercise should leave a known set of test records, not an unexplained collection to reverse later.</p>
    </section>

    <section id="account-for-the-wait" aria-labelledby="account-for-the-wait-title">
      <h2 id="account-for-the-wait-title">Find out whose clock consumed the wait</h2>
      <p>A slow payment panel does not identify a slow gateway. The delay can occur in the shopper’s connection, the store’s session endpoint, application initialization or the provider request. Measure those parts separately before deciding which team needs to fix them.</p>
      <p>AWS documents that a Lambda function can spend time initializing before its handler runs; a later invocation may reuse that environment. For a store using that architecture, a quick repeat visit can therefore miss startup delay. Compare the relevant initial and reused execution paths, with the host’s actual timing evidence. Do not assume every slow first request is a cold start.</p>
      <p>Then introduce bounded delays in the test system at the selected boundary. Observe whether the customer can still understand the state, whether a temporary session remains usable and whether a late answer can overwrite a newer checkout. Test recovery after the delay ends as well as the waiting screen.</p>
      <p>Browser network throttling cannot, on its own, reproduce every delay between the merchant’s server and its provider. Nor is a slower local simulation permission to stress the provider. Cybersource’s sandbox guidance excludes load and stress testing. Capacity tests need an appropriately isolated target and any required provider agreement.</p>
    </section>

    <section id="ask-for-the-recovery" aria-labelledby="ask-for-the-recovery-title">
      <h2 id="ask-for-the-recovery-title">Ask for the recovery, not another screenshot</h2>
      <p>The merchant’s acceptance question is what happened to the purchase. Inspect the existing order, any submitted attempt, the customer message and the resulting fulfillment action. Deliver a delayed test result again and confirm it does not create another intended collection or shipment.</p>
      <p>Cybersource’s timeout guidance requires investigation of an uncertain original result before further payment action. A test report should show that investigation where submission may have occurred. Making the error disappear by creating another order is not recovery of the first one.</p>
      <p>For a Trolleys merchant, bring these distinctions into the web team’s <Link href="/developers/testing#customer-journey" prefetch={false}>checkout acceptance work</Link>. Keep safe order and operation references in the <Link href="/developers/developer-tools#support-handoff" prefetch={false}>support handoff</Link>, together with what was simulated and what the provider actually returned. Production validation remains a separately agreed activity.</p>
      <p>A useful failure test narrows uncertainty. Your team can say what stopped, what continued and how the customer’s original purchase will finish. An error screenshot alone cannot make that promise.</p>
    </section>
  </BlogArticlePage>;
}
