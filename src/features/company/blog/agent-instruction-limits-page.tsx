import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { agentInstructionLimitsArticle } from "./agent-instruction-limits-content";

export function AgentInstructionLimitsPage() {
  return <BlogArticlePage article={agentInstructionLimitsArticle}>
    <p>Suppose a customer asks a shopping agent to buy one replacement filter from a particular seller, spend no more than $100 including delivery and finish the purchase before Friday afternoon. The agent finds the filter for $94. Shipping takes the order to $106.</p>
    <p>The product matches. The purchase does not.</p>
    <p>It is tempting to treat the extra amount as a minor checkout adjustment. For the customer, the budget was one of several conditions that made unattended shopping acceptable. A merchant considering agent orders needs to know whether the whole instruction still permits the purchase at the moment it proceeds.</p>

    <section id="the-whole-instruction" aria-labelledby="the-whole-instruction-title">
      <h2 id="the-whole-instruction-title">A spending limit is only part of the instruction</h2>
      <p>A price ceiling does not answer what may be bought, from whom, how often or under which terms. Two filters under $100 are still different from the one filter requested. A recurring supply plan at a lower initial price is different from a single purchase.</p>
      <p>Read limits together. Identify whether the amount concerns each order or the whole task, which currency applies and how tax, shipping and other applicable charges are treated. If an instruction does not resolve a material ambiguity, send the choice back for clarification through the supported customer flow. Do not let checkout invent the interpretation most likely to complete a sale.</p>
      <p>Other conditions may be just as important as the money. The customer may have named the seller because of a warranty arrangement, chosen a particular model because other filters do not fit, or required delivery before equipment is serviced. Being under budget does not compensate for missing one of those conditions.</p>
      <p>The agent and payment arrangement must also be able to represent and check the conditions they rely on. AP2’s authorization model requires unknown constraints to fail evaluation. That is a useful design principle: a system that cannot evaluate a restriction should not quietly treat it as satisfied. It does not establish which restrictions a particular merchant integration supports.</p>
      <p>For the filter order, a suitable next step might be a cheaper delivery option that still meets the approved conditions, or a new customer decision on the complete $106 offer. The merchant should not split a charge, remove a required condition or change the instruction merely to fit a payment control.</p>
    </section>

    <section id="permission-has-a-deadline" aria-labelledby="permission-has-a-deadline-title">
      <h2 id="permission-has-a-deadline-title">Permission needs a usable deadline</h2>
      <p>“Before Friday afternoon” is understandable in conversation and awkward at a system boundary. Which time zone applies? Is that a deadline to buy or a promise about delivery? Resolve the meaning when the instruction is approved, before different parties turn the same words into different cutoffs.</p>
      <p>A delayed checkout can outlive the reason for the purchase. The customer may already have bought a filter elsewhere, abandoned the repair or decided to wait. A saved instruction is evidence of an earlier decision, not a reason to extend its life.</p>
      <p>There can be several clocks. The customer’s instruction may expire, the quoted offer may lapse and a payment authorization may have its own validity period. Refreshing one does not renew the others. A new card approval cannot revive expired permission to buy, just as a current customer instruction cannot preserve an old delivery promise.</p>
      <p>AP2’s autonomous design recommends keeping the mandate’s expiry as short as the assigned task allows. For a merchant, the practical question is whether the supported verification checks the relevant deadline when the purchase proceeds. Establish which party supplies that result and what happens when the status is unavailable. Do not rely on an earlier check whose useful life has passed.</p>
      <p>If the instruction has expired, return to the customer for a current decision through the approved flow. Present the offer that exists now, including any changed price or delivery condition. Extending the stored date because the original request seems reasonable replaces a customer boundary with a merchant assumption.</p>
    </section>

    <section id="withdrawal-and-the-order" aria-labelledby="withdrawal-and-the-order-title">
      <h2 id="withdrawal-and-the-order-title">Stopping the agent and canceling an order are different events</h2>
      <p>Now suppose the customer revokes the instruction while the agent is preparing checkout. The customer expects the task to stop. Different systems may already hold an instruction, a payment credential or an accepted order. The business needs an account of what stopped and what has already happened.</p>
      <p>Before introducing an agent arrangement, establish how withdrawal reaches the parties that can still act. A pending task should not proceed merely because it obtained permission earlier. Determine how the supported system identifies the current instruction, communicates a withdrawal and prevents later use outside that authority. If a status cannot be established, pause the purchase instead of assuming silence means permission.</p>
      <p>Visa’s documented Intelligent Commerce cancellation flow makes a consequential distinction: canceling an instruction prevents further credential retrieval, while credentials already issued remain valid for the merchant. That technical validity does not renew the customer’s withdrawn instruction. This is a specific platform behavior, not a rule for every provider. It explains why a message saying the instruction was canceled cannot, by itself, settle the status of a purchase already in progress.</p>
      <p>When withdrawal arrives during checkout, locate the actual order and payment attempt. Stop remaining fulfillment steps where appropriate while the team establishes whether an order was accepted and what the customer is requesting. If payment status is uncertain, resolve that existing attempt through the provider rather than treating a local error as proof that nothing happened.</p>
      <p>Then handle the order and payment under the applicable arrangement. Canceling an instruction, canceling an accepted order, reversing an uncaptured authorization and refunding a collected payment are separate actions. Our <Link href="/company/blog/card-authorization" prefetch={false}>card authorization article</Link> explains the payment stages. A withdrawal does not itself establish an automatic refund or erase a completed purchase.</p>
    </section>

    <section id="a-current-answer" aria-labelledby="a-current-answer-title">
      <h2 id="a-current-answer-title">Give the customer a current answer</h2>
      <p>The customer does not need the internal name of every status. They need to know whether another purchase can occur, whether this order exists and what will happen to their money. Report those facts separately, with any unresolved step made clear.</p>
      <p>Keep enough of the sequence to explain the answer: the applicable instruction reference and version, its relevant limits and deadline, the withdrawal received, the order decision and the provider’s payment result. Match timestamps and references across the parties involved. Preserve uncertainty where a record does not establish the order of events; a tidy timeline should not conceal a missing fact.</p>
      <p>Use the agreed records and access controls instead of collecting the customer’s entire shopping conversation. The useful evidence concerns the authority for this purchase and what happened to it. Our <Link href="/company/blog/ai-shopping-agent-purchase-authority" prefetch={false}>purchase authority article</Link> explains how the original approval connects to the order.</p>
      <p>For a Trolleys merchant, use the <Link href="/developers/developer-tools#support-handoff" prefetch={false}>integration support guide</Link> to describe the proposed flow or an uncertain payment result. The implementation team can confirm the store’s gateway pairing and enabled payment features. Separately, establish who would enforce the agent’s instruction and withdrawal controls before relying on them. Network documentation alone does not establish those capabilities on the account.</p>
      <p>The filter task succeeds when the customer gets the purchase they authorized, within the conditions that still apply. Sometimes the correct result is an order. Sometimes it is a clear explanation that the agent stopped and a new decision is needed.</p>
    </section>
  </BlogArticlePage>;
}
