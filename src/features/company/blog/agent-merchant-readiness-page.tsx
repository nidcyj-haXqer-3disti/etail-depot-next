import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { agentMerchantReadinessArticle } from "./agent-merchant-readiness-content";

export function AgentMerchantReadinessPage() {
  return <BlogArticlePage article={agentMerchantReadinessArticle}>
    <p>A shopping agent can make a purchase look effortless. For the merchant, the important test is whether the order it creates is one the business can keep.</p>
    <p>That question starts with the offer. It reaches payment only after the store has established what is available, which conditions apply and when a human decision is still needed.</p>
    <section id="one-real-offer" aria-labelledby="one-real-offer-title">
      <h2 id="one-real-offer-title">Begin with an offer you can fulfill</h2>
      <p>Imagine a business selling equipment with an optional installation service. The product can ship nationally, but installation is available only in certain areas and requires a site check. An agent finds the product, selects installation and offers to complete the purchase. A valid card would not make that whole order deliverable.</p>
      <p>Choose a specific offer for the first review. Establish who sells it, the intended customer, what the price includes and what must be decided before an order can be accepted. If delivery depends on an address or installation depends on approval, the connection needs to obtain that answer or stop for the appropriate review.</p>
      <p>The restrictions should appear beside the offer in understandable text. If a system also supplies product data to agents, keep those conditions consistent there. A “service available” field cannot stand in for a restricted service area. An appealing product description cannot promise an appointment the scheduling team has not agreed.</p>
      <p>Use a quote or inquiry route when the business cannot yet make a complete offer. It can still save the customer work by gathering the relevant product and location details. Describe that result honestly: a request received is different from a service booked.</p>
    </section>
    <section id="what-is-actually-supported" aria-labelledby="what-is-actually-supported-title">
      <h2 id="what-is-actually-supported-title">Ask about this purchase and this account</h2>
      <p>“Do you support AI payments?” is too broad to produce a dependable launch decision. Give the provider the proposed store, goods or services, countries, payment methods and way the agent will interact. Ask which parts are available for the actual merchant account and which require another supplier, agreement or configuration.</p>
      <p>Separate the jobs. One service may help an agent discover the offer; another may verify purchase permission; the gateway may process the payment. The web team still needs to connect the accepted order to fulfillment. A product announcement covering one job does not establish that your store has the complete route.</p>
      <p>Current AP2 implementation guidance assigns different responsibilities to the merchant, merchant payment processor and other participants. For example, checkout verification can be delegated to a technology provider. The practical question is who performs that work in your proposed setup and what the merchant receives when it succeeds or fails.</p>
      <p>Obtain an answer for the integration you will use, including its supported version and operating limits. A card network’s published protocol is not evidence that a particular plugin implements it, that the gateway forwards the necessary information or that your account is enabled. Equally, do not invent a universal certification requirement: the requirements depend on the chosen arrangement.</p>
      <p>Trolleys, an Etail Depot service, can review the proposed merchant activity and account requirements with your team. Bring the existing store and gateway details to <Link href="/company/contact#integration" prefetch={false}>the integration conversation</Link>. Our published checkout guidance does not, by itself, establish support for autonomous purchasing. Confirm the proposed connection before advertising it.</p>
    </section>
    <section id="the-order-you-would-decline" aria-labelledby="the-order-you-would-decline-title">
      <h2 id="the-order-you-would-decline-title">Include the sale you should not accept</h2>
      <p>A demonstration with one in-stock item can miss the reason your real order needs review. Try the installation request outside the service area, a quantity above the agreed limit and an offer whose price has expired. The useful result may be a clear request for human attention, not a completed payment.</p>
      <p>The connection should communicate what remains unresolved in language the customer can act on. “Installation needs a site review” tells the agent and buyer more than an unexplained failure. A rule should also be enforced by the system responsible for it. Writing the restriction in a prompt is not proof that checkout will observe it.</p>
      <p>Follow the accepted order beyond payment. Establish where staff find the purchase permission, order terms and payment result, and who deals with a cancellation or customer complaint. Ask how the arrangement handles an uncertain result before a retry. The <Link href="/developers/testing" prefetch={false}>checkout testing guide</Link> covers the approved payment connection. Test the agent’s purchase permission, handoff and recovery alongside those payment checks.</p>
      <p>Have the provider explain the applicable responsibilities for disputes, refunds and misuse of delegated authority. Do not infer a guarantee against disputes from a signed purchase record or a tokenized payment. Keep any promised allocation of responsibility in the actual agreement.</p>
      <p>The equipment business is ready when it can accept the order it can fulfill and explain why another order needs attention. That is a more useful standard than whether a demonstration managed to press Pay.</p>
    </section>
  </BlogArticlePage>;
}
