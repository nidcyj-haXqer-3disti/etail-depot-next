import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { bankScreenshotSupportArticle } from "./bank-screenshot-support-content";

export function BankScreenshotSupportPage() {
  return <BlogArticlePage article={bankScreenshotSupportArticle}>
    <p>The store says the order is unpaid. The customer says the money appears in their banking app. Support asks for a screenshot.</p>
    <p>It sounds like a quick way to settle the disagreement. But the customer may now be deciding whether to reveal their balance, other purchases and account details just to establish what happened at your checkout. The business has moved its investigation into the buyer’s private financial life.</p>
    <p>A relevant image can sometimes help. It should answer a specific unresolved question, rather than compensate for a payment record nobody has looked up.</p>

    <section id="find-your-own-record" aria-labelledby="find-your-own-record-title">
      <h2 id="find-your-own-record-title">Begin with the payment your business attempted</h2>
      <p>The customer’s order reference should give your team a starting point. Identify the store and gateway account, then follow the payment attempts associated with that order. Keep the amount, currency, attempt time and time zone alongside the provider references. An order number and a payment request identifier serve different purposes; the connection between them matters.</p>
      <p>Two entries for the same amount do not necessarily belong to the same purchase. A customer may have retried, changed cards or placed another order. Conversely, one order can produce several operations, such as an authorization followed by a capture and a later reversal. Match the references and current states before deciding that the customer sees a duplicate.</p>
      <p>Cybersource’s search documentation distinguishes the merchant’s order reference from the identifier assigned to a submitted request. Its timeout guidance also warns that newly submitted transactions may take time to appear in search. An empty first search does not establish that nothing happened. Continue the supported investigation before asking the customer to pay again.</p>
      <p>Nor does a pending entry in a banking app establish that the merchant collected money. It can reflect an authorization affecting available funds. The <Link href="/company/blog/card-authorization" prefetch={false}>authorization article</Link> explains why a hold, capture and completed cancellation are different facts. A screenshot may describe the customer’s view without resolving the merchant’s operation.</p>
    </section>

    <section id="ask-a-smaller-question" aria-labelledby="ask-a-smaller-question-title">
      <h2 id="ask-a-smaller-question-title">Ask a smaller question before requesting a picture</h2>
      <p>After checking your records, decide what is still missing. Perhaps you need to know whether the entry is pending or posted, which amount and currency appear, or which business name the customer sees. They may be able to provide those details in words. Do not request a whole statement when one transaction description would answer the question.</p>
      <p>Explain why the detail matters. “We found the payment attempt and are checking whether the entry you see is still pending” gives the buyer context that “send proof of payment” does not. If your records are still inconclusive, say so. Asking for evidence should not imply that you have already decided the customer is wrong.</p>
      <p>If a relevant image is genuinely needed, use your approved support process and specify the smallest useful part: the entry under discussion, with unrelated transactions, balances and unnecessary account information removed. Keep full card numbers, security codes, passwords and bank verification codes out of the request. Do not ask someone to sign in to their bank while sharing a screen with your team.</p>
      <p>The FTC’s business guidance recommends collecting only information the business needs and keeping it only for a legitimate purpose. A support attachment therefore creates a responsibility as well as a clue. Access and retention should follow the company’s approved policy. An image should not drift into staff training, an unrestricted shared folder or another customer’s example.</p>
      <p>Apply the same care to pictures your own staff send. A dashboard capture can include another customer’s row, account identifiers, a private browser tab or a notification outside the payment being discussed. Prefer the relevant transaction reference or approved receipt view when it answers the question. If a capture is necessary, inspect the actual exported image before sharing it through the approved channel. A mark placed over a field in an editable file is not proof that the underlying information was removed. Keep the original sensitive capture under the appropriate access and retention controls rather than leaving it in a shared screenshots folder.</p>
    </section>

    <section id="close-the-payment-question" aria-labelledby="close-the-payment-question-title">
      <h2 id="close-the-payment-question-title">The customer still needs an answer</h2>
      <p>Receiving an attachment is not the resolution. Your team still needs to establish which payment pays for the order, whether another authorization remains and what action, if any, has actually completed. A supported reversal or refund has its own result. A screenshot of the buyer’s account does not substitute for that record.</p>
      <p>For Trolleys merchants, trace the payment in the correct Cybersource gateway account and use the corresponding merchant activity where relevant. The Back Office Operations Portal is not a view into the customer’s bank balance. If the records disagree, our <Link href="/developers/developer-tools#support-handoff" prefetch={false}>support handoff guidance</Link> explains how to share the store, transaction references and observed result without collecting unnecessary credentials or card data.</p>
      <p>Give the customer the confirmed status, the next action and a realistic way to hear back. When only their issuer can explain an account entry or available balance, make that boundary clear while retaining ownership of any unfinished merchant action.</p>
      <p>A dependable support team can explain its own payment history, ask the buyer for less and leave them knowing whether their order can proceed.</p>
    </section>
  </BlogArticlePage>;
}
