import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { agentPurchaseSupportArticle } from "./agent-purchase-support-content";

export function AgentPurchaseSupportPage() {
  return <BlogArticlePage article={agentPurchaseSupportArticle}>
    <p>The shopping assistant says the coffee machine is ordered. A week later, the customer wants to know why it has not arrived. They remember the conversation, but cannot find the merchant’s name or an order reference.</p>
    <p>The assistant may have made choosing easier. It has left the buyer with a difficult first support question: who actually sold me this?</p>
    <p>Before accepting purchases through an AI shopping service, walk past the moment of sale. The customer needs a usable record and a way to get a decision even when the original conversation is unavailable.</p>

    <section id="customer-record" aria-labelledby="customer-record-title">
      <h2 id="customer-record-title">Make the purchase recognizable outside the conversation</h2>
      <p>The buyer should be able to identify the seller, what was accepted, the amount and currency, the merchant’s reference and how to get help. If an order or payment is still being checked, say so. A polished summary should not turn an unresolved attempt into a confirmed purchase.</p>
      <p>Decide how the ordinary customer receipt or confirmation reaches the buyer. Check the contact destination and access method recorded by the approved flow. Do not assume that the buyer can receive a message just because an email field is populated. Let the trial buyer retrieve it through the documented route.</p>
      <p>The right destination is the agreed purchase contact. The agent operator, payer, gift recipient and delivery contact can serve different purposes. Do not send a complete order to all of them simply because their details are available. Our <Link href="/company/blog/payment-receipt-email-customer-data" prefetch={false}>receipt article</Link> covers recipient checks and limiting what the message exposes.</p>
      <p>Technical documents also use the word receipt for records exchanged between systems. AP2’s specification distinguishes Checkout Receipts and Payment Receipts associated with its authorization process. Receiving one of those protocol records is not, by itself, evidence that the buyer received a readable merchant confirmation. The team should demonstrate both jobs separately.</p>
      <p>Ask the trial buyer to leave the conversation, return later on another device and find the purchase through the supported route. Check failed delivery and resend handling too. The test is whether the person can recover their order, not whether a notification appeared once during the demonstration.</p>
    </section>

    <section id="owns-the-answer" aria-labelledby="owns-the-answer-title">
      <h2 id="owns-the-answer-title">Let the customer reach someone who can change the outcome</h2>
      <p>A missing parcel, an incorrect product and an assistant choosing something outside the shopper’s instructions are different complaints. The merchant needs to investigate the order it accepted and the goods it supplied. The shopping service may need to investigate how it interpreted or carried out the request. Agree how the two investigations connect before customers have to discover the boundary themselves.</p>
      <p>For the coffee machine, the merchant’s support team should be able to find the accepted model, promised dispatch, actual fulfillment and payment history. It should not require the customer to reproduce an entire private conversation merely to trace an ordinary delivery problem.</p>
      <p>If the problem concerns the assistant’s action, keep the customer’s case open while the relevant service investigates. Explain which team is answering which question and who will update the buyer. The merchant should avoid making promises about the shopping service’s decisions, just as the assistant should avoid promising a merchant refund it cannot authorize.</p>
      <p>Distinguish requests from completed actions. “I asked the seller to cancel” does not mean the warehouse stopped the parcel. “Refund requested” does not establish that a refund was submitted, completed or displayed by the bank. Record the request, the merchant’s decision and the actual result so a later reply does not repeat an outdated promise.</p>
      <p>A customer may ask the assistant to help with an existing purchase without authorizing every change that follows. Use the supported verification and permission process for the requested action. An order reference helps locate the record; possession of it alone should not let someone redirect the parcel or receive private order details.</p>
      <p>The <Link href="/company/blog/outsourced-support-merchant-application" prefetch={false}>support handoff article</Link> applies here too: the person answering needs a path to the person who can decide. A helpful conversation that ends before the remedy reaches fulfillment or payments leaves the customer’s problem intact.</p>
    </section>

    <section id="current-order" aria-labelledby="current-order-title">
      <h2 id="current-order-title">The confirmation and the latest answer serve different purposes</h2>
      <p>Keep the original purchase understandable when events change. The confirmation records what the merchant accepted. The current order view explains the shipment, cancellation or return now in progress. A fresh assistant summary should not erase the earlier commitment or present an old delivery estimate as the latest answer.</p>
      <p>UCP’s Order capability illustrates this distinction with current order information and a merchant order link for the fuller purchase experience. Its specification also provides for order updates to a platform. Those defined mechanisms do not prove that a particular shopping service displays every change or offers every return action. Verify the implemented route.</p>
      <p>Send a test shipment update, then make a supported cancellation or refund request. Compare what the buyer sees in the shopping service with what the store and support team see. If an update is delayed or cannot be displayed, provide a working route to the merchant’s current answer.</p>
      <p>For a Trolleys merchant, trace a payment question from the order to the original operation in the correct store’s Cybersource account and the corresponding MID in Back Office. Bring those references to <Link href="/company/contact#account-support" prefetch={false}>account support</Link> if the payment remains unresolved. Your own support team still owns the customer’s product and fulfillment questions, including any handoff to the shopping service.</p>
      <p>A useful final trial is simple: give a colleague the same confirmation the customer receives, without the shopping conversation, and ask them to find the order and seek help. The coffee machine can arrive late for many reasons. The customer should not have to start by proving that a sale happened somewhere.</p>
    </section>
  </BlogArticlePage>;
}
