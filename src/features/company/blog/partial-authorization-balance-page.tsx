import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { partialAuthorizationBalanceArticle } from "./partial-authorization-balance-content";

export function PartialAuthorizationBalancePage() {
  return <BlogArticlePage article={partialAuthorizationBalanceArticle}>
    <p>Consider a $120 order with a card approval for $45. The customer still wants the item. The store still wants the sale. Somewhere between them, $75 remains unresolved.</p>
    <p>A partial authorization can give that purchase another way forward. It can also leave the merchant with an incomplete order that looks successful to the warehouse and unsuccessful to the customer. The amount approved matters more than the reassuring word beside it.</p>
    <p>Before choosing this arrangement, decide whether the business can manage the whole purchase, including a customer who cannot or chooses not to pay the rest.</p>

    <section id="what-was-approved" aria-labelledby="what-was-approved-title">
      <h2 id="what-was-approved-title">Read the amount behind the approval</h2>
      <p>In a supported partial authorization, the issuer approves less than the amount requested when the card cannot cover the full request. Cybersource describes this in its documented sale flow: when the feature is enabled and a partial amount is approved, capture does not proceed in that flow. The merchant must then resolve the remaining purchase.</p>
      <p>Do not assume that every integration pauses there. Stripe also documents an automatic capture option that can collect the smaller approved amount. The first task is to establish what this payment actually did: how much was requested, how much was authorized and whether any amount was captured.</p>
      <p>This is different from asking for $120, receiving approval for $120 and choosing to capture $45. That is a partial capture. It is also different from agreeing with the buyer to collect a $45 deposit and request the balance later. Our <Link href="/company/blog/deposit-versus-card-authorization" prefetch={false}>deposit and card hold article</Link> explains why those commitments need their own terms.</p>
      <p>The distinction protects the customer conversation. A smaller issuer approval does not mean the customer agreed to a deposit, accepted a smaller order or gave the merchant permission to collect the rest whenever it chooses.</p>
    </section>

    <section id="remaining-balance" aria-labelledby="remaining-balance-title">
      <h2 id="remaining-balance-title">The remaining balance is part of the same purchase</h2>
      <p>Return to the hypothetical order. If the buyer wants to use the $45 approval, the supported checkout needs a clear way to request the remaining $75. It should not ask for another $120 while leaving the first amount unexplained. Stripe describes a separate payment for the remainder as one possible approach; availability and handling belong to the actual provider and integration.</p>
      <p>The merchant’s order record needs to connect those operations. Support should be able to see the full price, each attempt and the amount still unresolved without asking the customer to reconstruct two receipts. Fulfillment should follow the order’s agreed payment conditions, rather than the first successful event it receives.</p>
      <p>That matters even if both cards are approved. Each authorization still has its own capture status and deadline. A later payment does not keep an earlier hold alive indefinitely. The <Link href="/company/blog/card-authorization" prefetch={false}>card authorization article</Link> explains why a current approval and collected money are separate states.</p>
      <p>If the buyer instead wants fewer items, revise the purchase deliberately. Removing an item can change shipping, tax or discount eligibility, so the new total may not match the first approved amount. Obtain agreement to the revised order and follow the supported payment treatment. Editing the basket merely to make it equal $45 would let a payment response write the sales terms.</p>
      <p>Do not treat this feature as permission to divide requests to evade a card restriction. Provider, network, issuer, card and account conditions still apply. For Trolleys merchants, confirm support for the specific checkout with the <Link href="/company/contact#account-support" prefetch={false}>account team</Link> before promising that customers can finish a purchase this way.</p>
    </section>

    <section id="unfinished-purchase" aria-labelledby="unfinished-purchase-title">
      <h2 id="unfinished-purchase-title">Decide how an unfinished purchase ends</h2>
      <p>The revealing test is the customer who stops after the first approval. Perhaps the second method fails, or the buyer decides to leave. The store needs an end to that story other than an open balance that no one owns.</p>
      <p>Resolve each recorded payment according to its actual state. An uncaptured hold needs the supported cancellation or reversal process; an amount already collected needs the applicable <Link href="/services/refunds" prefetch={false}>void or refund treatment</Link>. Canceling the order record alone does not establish that those payment actions happened. Keep the results with the order and tell the customer what was confirmed.</p>
      <p>Test the return visit too. A customer who comes back later should see the current amount due and the status of the earlier payment, not a fresh full price request detached from the purchase. If a result is unknown, investigate it before another attempt.</p>
      <p>A partial authorization is useful when it helps a customer complete an order they understand. Its value depends on finishing the balance, or ending the purchase cleanly, with the same care given to obtaining the first approval.</p>
    </section>
  </BlogArticlePage>;
}
