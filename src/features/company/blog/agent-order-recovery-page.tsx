import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { agentOrderRecoveryArticle } from "./agent-order-recovery-content";

export function AgentOrderRecoveryPage() {
  return <BlogArticlePage article={agentOrderRecoveryArticle}>
    <p>A customer puts a tent in the cart, then asks a shopping assistant to finish the purchase. The assistant submits the order but loses the response. The customer opens the store again and presses Pay while the assistant is preparing another attempt.</p>
    <p>In this hypothetical store, three actions now represent one intended camping trip. A successful payment connection can still leave the merchant with two orders and one confused customer.</p>
    <p>The useful question for an AI shopping trial is where those actions meet. The merchant needs a purchase that remains recognizable when the person, screen or service handling it changes.</p>

    <section id="one-purchase" aria-labelledby="one-purchase-title">
      <h2 id="one-purchase-title">A handoff should preserve the purchase in progress</h2>
      <p>Start with the direction of travel. A person may build the basket and ask an assistant to continue. An assistant may find the products and return the buyer to the store for review. Neither route establishes that the receiving service can use the existing checkout, and the ability to recommend a product does not establish permission or capability to place an order.</p>
      <p>Have the team demonstrate the supported handoff with a real test basket. The receiving route should know which checkout it is continuing, which version of the purchase is current and whether anything has already been submitted. Reconstructing the same products in a fresh cart can create a second purchase while making the screens look identical.</p>
      <p>Give the person a clear account of who acts next. If the buyer must review delivery or finish payment, the assistant should stop short of describing the purchase as complete. If a permitted automated step is running, reopening the store should explain that state before offering another submission.</p>
      <p>The Universal Commerce Protocol, or UCP, illustrates one supported handoff mechanism: its checkout specification uses a merchant continuation URL when buyer input or review is required. That is a protocol behavior to verify in the chosen integration, not evidence that every shopping assistant can resume every store’s checkout.</p>
      <p>A return to a human can be the correct outcome. The failure is losing the work or leaving two participants free to finish different copies of it.</p>
    </section>

    <section id="lost-answer" aria-labelledby="lost-answer-title">
      <h2 id="lost-answer-title">A missing answer is still an unfinished investigation</h2>
      <p>When the response disappears, keep the original submission visible to the people and systems that might act next. The customer, the assistant and support should not each receive a fresh invitation to buy merely because their own screen has no confirmation.</p>
      <p>Ask the integration team to show how it retrieves the existing checkout and payment result. In UCP’s checkout specification, recovery from a missing completion response starts with checking the checkout. Its narrowly permitted retry keeps the original request and idempotency key; a new key is not a way to ask whether the first operation worked.</p>
      <p>That safeguard depends on the actual operation and implementation. It is not a promise that every request across the shopping service, store, gateway and warehouse executes only once. Our <Link href="/company/blog/payment-api-retries" prefetch={false}>payment retry article</Link> explains why the store must protect order creation and fulfillment as well as the charge.</p>
      <p>The practical merchant decision is what the customer can do while the answer is missing. Offer a reference and a route to an update. Assign a person or process to resolve it. A message saying that the order is being checked is useful only if a later result reaches the same case and changes what happens next.</p>
      <p>If two orders already exist, compare their histories before canceling one automatically. A repeat purchase can be intentional. A customer’s request for one tent, two linked submissions and their current instruction give support a much better basis for a remedy than matching names and amounts alone.</p>
    </section>

    <section id="changed-stock" aria-labelledby="changed-stock-title">
      <h2 id="changed-stock-title">Recovery must use the stock and choices that exist now</h2>
      <p>Suppose the assistant comes back with an old offer after the last tent has gone. First establish whether the original purchase was accepted and whether any payment remains unresolved. Starting again cannot answer those questions.</p>
      <p>Before a new purchase is committed, the store needs a current stock and delivery decision. The assistant’s earlier product description is not a reservation. Our <Link href="/company/blog/scarce-stock-cart-reservations" prefetch={false}>stock reservation article</Link> follows the point at which the merchant actually allocates an item.</p>
      <p>An available tent for two people is not automatically an acceptable replacement for the family tent. Pass a necessary product choice through the supported approval route, and carry the decision into the order. Our <Link href="/company/blog/product-substitutions-before-payment" prefetch={false}>substitution article</Link> explains how the remaining basket, delivery cost and original purpose can change too.</p>
      <p>Where the original order was accepted but cannot now be supplied as promised, assign the customer remedy and supported payment action. Do not silently rewrite the order to match current stock. The <Link href="/company/blog/payment-approval-after-checkout-cancellation" prefetch={false}>late payment article</Link> covers that harder case, including a result arriving after the store has changed its plans.</p>
    </section>

    <section id="trial-the-interruption" aria-labelledby="trial-the-interruption-title">
      <h2 id="trial-the-interruption-title">Choose a trial that makes the interruptions visible</h2>
      <p>Agree a bounded trial with the providers and the people who run the store. Specify the supported shopping route, products and completion process, then use its permitted test environment. A demonstration that buys one available item without interruption tells the merchant little about recovery.</p>
      <p>For the tent purchase, interrupt the response after submission. Let the customer return while the assistant is waiting. Then run a separate case where stock changes before completion, and another where the assistant hands the unfinished purchase back to the buyer. Include a case that stops without an order. A safe stop is worth observing alongside a successful sale.</p>
      <p>Inspect the records after each case: the intended purchase, accepted orders, actual payment operations, stock allocation, warehouse instruction and customer message. Explain any difference. One confirmation on the screen is not enough evidence if a second order is waiting elsewhere.</p>
      <p>Finally, let a support colleague who did not watch the test resolve the case from the normal tools. If they need the developer to reconstruct the story, the trial has found unfinished operational work. Keep a way to stop new agent orders while preserving access to orders and unresolved attempts already created.</p>
      <p>For Trolleys merchants, confirm the proposed payment route with the account and integration team before including it in a trial. Published commerce specifications do not establish support for that route on the merchant account. The web team can use the existing <Link href="/developers/testing" prefetch={false}>payment testing guidance</Link> for the supported connection.</p>
      <p>The trial earns a wider audience when the merchant can explain the interrupted purchase as clearly as the smooth one: what was bought, what was paid, what will be supplied and who is dealing with anything still unresolved.</p>
    </section>
  </BlogArticlePage>;
}
