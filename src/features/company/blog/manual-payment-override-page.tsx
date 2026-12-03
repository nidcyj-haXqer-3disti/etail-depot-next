import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { manualPaymentOverrideArticle } from "./manual-payment-override-content";

export function ManualPaymentOverridePage() {
  return <BlogArticlePage article={manualPaymentOverrideArticle}>
    <p>Consider an order stuck in a support queue. The customer says they paid. An employee wants to help and marks the order paid so the warehouse can continue.</p>
    <p>The parcel moves. The payment does not.</p>
    <p>The employee may have changed a useful administrative record without performing a financial operation. If another system treats that record as permission to ship, a small screen correction can become a much larger decision. The first priority is to establish what happened and what can still be stopped.</p>

    <section id="what-the-button-did" aria-labelledby="what-the-button-did-title">
      <h2 id="what-the-button-did-title">Find out what the override actually changed</h2>
      <p>Read the action in its actual platform. Shopify allows an already received payment to be recorded by marking a draft order paid; its documentation says that action does not capture the amount again. It is useful for recording a payment received elsewhere. It is not a substitute for locating that payment.</p>
      <p>A fulfillment override is a separate action. It may remove a shipping hold without changing the payment record at all. Establish which control was used, what the order showed beforehand and which downstream instructions followed. Do not infer the sequence from the final Paid or Ready label.</p>
      <p>Then verify the financial basis. A customer’s message, a pending bank entry and a confirmed capture are different evidence. Match the actual payment to the correct merchant account, order, amount and currency. If the result is unknown, investigate the existing attempt before requesting another payment. Our <Link href="/company/blog/consuming-webhooks" prefetch={false}>article on missing payment updates</Link> covers that recovery.</p>
      <p>The investigation can also establish that the release was legitimate. The business may have confirmed an outside payment or approved delivery under agreed credit terms. Preserve that explanation. An order allowed to ship before collection should still show the real amount outstanding; recording fictitious payment to satisfy a queue hides the decision from the next person.</p>
    </section>

    <section id="stop-the-release" aria-labelledby="stop-the-release-title">
      <h2 id="stop-the-release-title">A shipping instruction needs its own stop</h2>
      <p>If the release lacks the required basis, contact the team that controls the goods while the payment investigation continues. Establish whether the instruction is waiting, accepted, being packed or already dispatched. Use the supported hold or cancellation process for that stage, and confirm its result.</p>
      <p>Shopify’s app fulfillment guidance illustrates why this matters. Automatic fulfillment can send a request when an order is paid. Once a fulfillment service has accepted that request, cancellation requires its response. Merely reverting the local order to Unfulfilled does not stop the service from shipping.</p>
      <p>A note left on the order may therefore be too late or in the wrong place. Someone must own the warehouse conversation and report whether the goods are actually held. Check each affected shipment when an order spans locations. Stopping one parcel does not explain the other.</p>
      <p>Do not use order cancellation as a general cleanup button. It may affect stock, customer messages and available payment actions. Choose the operational stop first, preserve the financial investigation and use the platform’s supported correction for the mistaken status. If the parcel has already left, the <Link href="/company/blog/capture-failure-after-shipment" prefetch={false}>shipped order payment article</Link> addresses that different position.</p>
      <p>Tell the customer what the business has established. If the merchant’s own status change caused an incorrect confirmation, acknowledge the correction without presenting an internal override as proof that the buyer failed to pay. A new payment request belongs only after the original result and amount due are clear.</p>
    </section>

    <section id="record-the-decision" aria-labelledby="record-the-decision-title">
      <h2 id="record-the-decision-title">Keep the reason behind the release</h2>
      <p>The release record needs more than the employee’s name. Preserve when the action occurred, what restriction it changed, the reason given, the evidence relied on and who had authority to approve it. A confirmed outside payment should have a traceable reference. An approved credit sale should have its agreed terms and responsible owner.</p>
      <p>Keep the original evidence separate from what was learned later. A gateway result found this afternoon may explain the payment, but it was not necessarily what the employee checked this morning. Rewriting the history to make the decision look informed prevents the team from finding the real weakness.</p>
      <p>Access to an override is not authority to remove every hold. Shopify cautions that overriding a system fulfillment hold can conflict with the agreement of the app or service that placed it. Identify the hold’s owner and applicable conditions. A staff role capable of clicking Release cannot settle those conditions by itself.</p>
      <p>For a fraud-related hold, record which concern was resolved and which restrictions still apply before approving an exception. Releasing one reviewed shipment is different from adding a standing rule that allows future purchases by the same customer or address. Confirm the scope of the available control with its owner. Do not turn a supported one-order decision into a broad bypass, or assume that an internal manager can overrule the payment provider. Keep the original reason and the new evidence together so the next reviewer can distinguish an explained exception from an unexplained removal.</p>
      <p>For Trolleys merchants, <Link href="/developers/developer-tools#support-handoff" prefetch={false}>account and integration support</Link> can use the payment references and recorded result. The store’s team owns its staff permissions, fulfillment instructions and commercial exceptions. Test that boundary with a confirmed outside payment, an unresolved attempt and an authorized credit sale so legitimate work can proceed without inventing money.</p>
      <p>A helpful override makes an explained exception possible. An unexplained one makes the next employee guess why the goods were allowed to leave.</p>
    </section>
  </BlogArticlePage>;
}
