import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { readablePaymentPoliciesArticle } from "./readable-payment-policies-content";

export function ReadablePaymentPoliciesPage() {
  return <BlogArticlePage article={readablePaymentPoliciesArticle}>
    <p>The customer wants to know whether the deposit can be returned before production starts. There is a policy link beside the payment button. It opens a long document with small text, several references to other clauses and no heading that mentions deposits.</p>
    <p>The answer may be in there. Finding it is now a separate job the customer has to finish before buying.</p>
    <p>Another shopper uses a screen reader and encounters the same document as a flat sequence of text. A third enlarges it and loses the end of each line. The business has supplied one policy, but it has not supplied the same opportunity to understand the purchase.</p>

    <section id="write-for-the-decision" aria-labelledby="write-for-the-decision-title">
      <h2 id="write-for-the-decision-title">Write for the question the customer is trying to answer</h2>
      <p>A merchant may organize a policy around internal subjects such as payment administration and fulfillment exceptions. A buyer arrives with a more immediate question: how much is taken now, when is the rest due, or what happens if the order cannot go ahead?</p>
      <p>Use those questions to organize the explanation without changing the underlying agreement. A heading about canceling before production is easier to recognize than one called General Provisions. Keep the relevant conditions together so the reader does not have to combine one sentence near the top with an exception several screens later.</p>
      <p>The words need to identify the actual result. A refund through the original payment, a balance available for another purchase and a discount on a future order are different things. Calling each one a credit makes the policy shorter by moving the work into the customer’s interpretation.</p>
      <p>A deadline also needs an understandable event. Does the customer need to send a request, dispatch an item or have it arrive before the period ends? Explain the applicable starting point and action. Clear language cannot rescue a condition the business itself has not decided.</p>
      <p>W3C’s writing guidance recommends meaningful headings and links, clear instructions and concise language. Use those principles to make the actual arrangement easier to follow. Preserve necessary qualifications and have substantive changes reviewed; simplifying a sentence should not quietly create a different promise.</p>
    </section>

    <section id="let-the-reader-control-the-page" aria-labelledby="let-the-reader-control-the-page-title">
      <h2 id="let-the-reader-control-the-page-title">Let people read in the way that works for them</h2>
      <p>A picture of the printed policy can look reassuringly official while making its words difficult to use. Prefer accessible text that customers can resize, navigate and search. W3C’s Images of Text guidance favors text when the technology can provide the intended presentation, with defined exceptions. Preserving the appearance of a paper form is rarely the whole customer task.</p>
      <p>Give the document a meaningful structure in the page, not just larger or bolder lines. W3C explains that properly identified headings let assistive technology recognize the structure and support navigation. A customer should be able to find the cancellation section without listening to every unrelated paragraph first.</p>
      <p>Keep links specific enough to explain where they go. A link labeled Deposit cancellation terms tells the reader more than one labeled More. If it opens a downloadable document, identify that destination and make the document itself accessible. A clear label cannot repair an unreadable file at the other end.</p>
      <p>Check the relationships when text grows. The amount must stay with the condition it qualifies, and an exception must not disappear while the reassuring headline remains. Our <Link href="/company/blog/checkout-text-zoom" prefetch={false}>checkout text article</Link> explains why a layout can change shape while preserving the information needed to buy.</p>
      <p>The US Department of Justice identifies poor contrast and navigation that requires a mouse among common website barriers. These are useful reminders that readability includes access to the information. A short policy in faint text behind an unusable control has not become accessible through brevity.</p>
    </section>

    <section id="keep-reading-connected-to-agreement" aria-labelledby="keep-reading-connected-to-agreement-title">
      <h2 id="keep-reading-connected-to-agreement-title">Let the customer finish reading before asking them to finish buying</h2>
      <p>The link and the purchase need to work together. Follow the path from the order to the relevant terms and back again. If the policy opens in a panel, can the customer reach its content, operate its controls and return to the same purchase using a keyboard? Can someone using a screen reader understand what opened and where they are afterward?</p>
      <p>Do not make opening the policy also count as accepting it. Nor should a customer have to submit payment to discover the conditions the button says they accept. The <Link href="/company/blog/return-terms-before-purchase" prefetch={false}>return terms article</Link> covers where material restrictions belong; the question here is whether the person can actually use that information at the decision.</p>
      <p>Where an acknowledgment is required, give it a clear label connected to the relevant terms. The action should communicate the commitment the customer is making, with the applicable policy still available. An event recording a selected checkbox establishes an interaction. It does not, by itself, establish that the person understood every clause or surrendered every right.</p>
      <p>Allow room to reconsider an input before the commitment. W3C’s guidance for error prevention in legal and financial transactions describes alternatives involving reversibility, checking or review and confirmation. It does not make every transaction refundable. For your purchase flow, establish the appropriate protection against a mistaken submission and verify that customers using assistive technology can use it too.</p>
      <p>Keep help reachable when the wording leaves a genuine question. The answer should refer to the same current policy and particular order, rather than asking the customer to pay first and discuss the conditions afterward. Record a specific clarification where it affects the offer.</p>
    </section>

    <section id="review-the-answer-as-well-as-the-page" aria-labelledby="review-the-answer-as-well-as-the-page-title">
      <h2 id="review-the-answer-as-well-as-the-page-title">Review whether the policy answers the question</h2>
      <p>Give the review a real customer task. Ask someone unfamiliar with the document to find what is collected now and explain what happens if the order is canceled at the stated stage. If two careful readers reach different answers, investigate the wording and structure before adding another acknowledgment.</p>
      <p>Include people and testing methods that can reveal accessibility barriers. Review keyboard operation, larger text and assistive technology alongside the meaning of the words. Automated checks can help identify some faults; observing the actual reading and purchase task answers a different question. Neither a tool result nor one successful test establishes complete legal or accessibility compliance.</p>
      <p>For a Trolleys merchant, use the <Link href="/developers/testing" prefetch={false}>checkout testing guidance</Link> to check the approved payment connection alongside this reading task. Your business and web team own the policy text, the controls that open it and the return to the order. Record whether the customer could review the terms separately from whether the payment completed. Both parts need to work.</p>
      <p>Keep the relevant policy version available with the order so the customer and staff can revisit the same explanation. A later redesign should not leave the earlier purchase dependent on a document nobody can read anymore.</p>
      <p>The deposit question should end with a customer who can explain the commitment and decide whether it suits them. A policy earns its place in checkout when it helps someone make that decision.</p>
    </section>
  </BlogArticlePage>;
}
