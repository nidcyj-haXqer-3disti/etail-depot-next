import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { backorderAuthorizationArticle } from "./backorder-authorization-content";

export function BackorderAuthorizationPage() {
  return <BlogArticlePage article={backorderAuthorizationArticle}>
    <p>The supplier calls on Friday. A shipment expected that afternoon will arrive next week. Someone changes the expected dispatch date, support prepares an apology and the warehouse moves the order out of today’s queue.</p>
    <p>Suppose the card authorization for that order has a confirmed capture deadline on Sunday. The business has updated the delivery plan without updating the payment plan. When the goods finally arrive, the original approval may no longer support the collection everyone still expects to make.</p>
    <p>This is how a manageable supply delay becomes a second conversation with the customer. They have already agreed to buy. They may now have to revisit how to pay.</p>

    <section id="two-deadlines" aria-labelledby="two-deadlines-title">
      <h2 id="two-deadlines-title">The revised shipping date is only half the decision</h2>
      <p>An authorization and a customer order are separate records. The order can remain open while the approval has expired. Cybersource’s authorization documentation makes this distinction particularly clear: its retained transaction record can outlast the issuer’s authorization. Finding the earlier approval in the gateway does not establish that it is still usable.</p>
      <p>The relevant comparison is the actual capture window against the earliest credible fulfillment date under your agreed payment policy. There is no single authorization lifetime to apply to every card and account. Check the applicable deadline with the payment provider, including its time zone, rather than counting days from a generic article.</p>
      <p>A warehouse holiday belongs in that comparison. Goods arriving on Tuesday do not make a Monday capture deadline manageable if nobody can receive, inspect or release them until Wednesday. Equally, an order already eligible for capture should not be forgotten because it sits behind newer orders in the store’s default view.</p>
      <p>This is a useful reason to review delayed orders by their next decision, rather than simply their age. One needs a stock update. Another needs a customer’s choice. A third is ready for an eligible capture. Treating all three as “waiting for shipment” hides the work that keeps each sale viable.</p>
      <p>When only one item is unavailable, make the choice about the rest of the order explicit. Can the customer wait for everything, receive the available items separately or cancel the affected part under the applicable terms? Explain any change to shipping charges, discounts or delivery promises before treating it as agreed. Confirm that the store and payment connection support the resulting allocation. A warehouse able to split a parcel does not establish that the gateway can split the collection, and leaving the whole order untouched may let every authorization expire while one component remains on backorder.</p>
    </section>

    <section id="new-authorization" aria-labelledby="new-authorization-title">
      <h2 id="new-authorization-title">A new approval needs more than a date change</h2>
      <p>If fulfillment will fall outside the original payment window, establish the supported replacement process before promising that the order can proceed unchanged. A new authorization may be possible, but its availability, required customer involvement and treatment of the earlier authorization depend on the actual account and integration.</p>
      <p>Do not treat a saved card or an old approval code as unlimited permission to try again. Confirm the permitted use of any stored credential and the customer agreement that applies. Where the customer needs to return to a secure checkout, explain the delayed order and amount there. Do not ask them to email card details to keep the shipment moving.</p>
      <p>The replacement may be declined even though the original request succeeded. That leaves an unresolved payment decision, not evidence that the customer never intended to buy. Before releasing goods, staff need a verified outcome that meets the business’s fulfillment policy. Repeated attempts made simply to obtain an approval can make the situation harder to resolve.</p>
      <p>Customer consent to wait is a separate question. For merchandise covered by the FTC’s order rule, a missed shipping promise brings delay notice, consent or refund obligations. A warehouse date change does not satisfy those obligations, and agreement to a later shipment should not be treated as an extension of the bank’s approval. Keep the shipping decision and the permitted payment action connected without pretending they are the same thing.</p>
      <p>A second missed date needs more than another apology. For covered merchandise, the FTC says that before missing the definite revised shipping date, the merchant must send a renewed delay notice seeking consent to wait again. Silence cannot count as consent to that further delay. Apply the rule’s cancellation and refund requirements if the order is not shipped and the required consent is absent. Preserve the notice, the customer’s response and the resulting order decision. This shipping requirement does not create a new card authorization or permit a fresh charge.</p>
    </section>

    <section id="before-the-closure" aria-labelledby="before-the-closure-title">
      <h2 id="before-the-closure-title">Resolve the weekend before it starts</h2>
      <p>The Friday review should leave each affected order with an owner and a decision. If capture is appropriate under the agreed policy, confirm its result. If the goods cannot be released, settle the supported payment plan and customer communication. If a prior operation has an unknown result, investigate it before adding another attempt.</p>
      <p>Moving capture forward solely to beat an expiry is not a substitute for that decision. Do not charge for an order before your account terms, customer agreement and applicable rules permit it. The fact that the warehouse will be closed does not change those conditions.</p>
      <p>Automation needs the same care. Shopify documents different capture methods, including capture at fulfillment, and warns that capture still depends on the authorization period. A fulfillment setting cannot keep an expired approval alive. Nor should a separate automatic capture app and an existing capture setting be assumed to coordinate correctly.</p>
      <p>For a Trolleys merchant, start with the original authorization in the store’s Cybersource Business Center. The <Link href="/developers/api-reference#payment-status" prefetch={false}>checkout guidance</Link> distinguishes that approval from a capture. If the delay needs a replacement payment arrangement, give <Link href="/company/contact#account-support" prefetch={false}>account and integration support</Link> the store, transaction references and revised shipping plan. Confirm the supported action before asking the customer to pay again.</p>
      <p>A delay is easier to explain when the business has already worked out its consequences. The customer should hear one coherent plan for the order, rather than a shipping apology on Friday and an unexpected payment request on Monday.</p>
    </section>
  </BlogArticlePage>;
}
