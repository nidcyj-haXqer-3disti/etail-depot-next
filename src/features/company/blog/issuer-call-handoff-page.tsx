import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { issuerCallHandoffArticle } from "./issuer-call-handoff-content";

export function IssuerCallHandoffPage() {
  return <BlogArticlePage article={issuerCallHandoffArticle}>
    <p>“Please call your bank” can be correct advice and still be poor service.</p>
    <p>The customer makes the call. The bank asks when the purchase happened, for how much and under which business name. The customer remembers the item but not the failed attempt’s exact details. Back at the store, support asks them to explain the problem again.</p>
    <p>The bank referral has moved the conversation without moving it forward. A useful handoff gives the customer enough confirmed information to discuss the payment, while your business keeps responsibility for the order and anything wrong on its own side.</p>

    <section id="a-reason-to-call" aria-labelledby="a-reason-to-call-title">
      <h2 id="a-reason-to-call-title">First decide whether the issuer is the right next stop</h2>
      <p>Not every payment failure originated at the cardholder’s bank. The store can send an invalid request, the gateway can apply a restriction, or the connection can close before the answer returns. Asking the issuer to fix those situations may send the buyer to someone who never received the relevant request.</p>
      <p>Review the provider’s recorded result and response guidance first. A confirmed issuer decline with an instruction to contact the issuer is different from an unresolved payment. If the outcome is unknown, investigate the original attempt before suggesting another payment. Our <Link href="/company/blog/credit-card-declines" prefetch={false}>card decline article</Link> separates these cases.</p>
      <p>Sometimes the provider has little more to tell you. Stripe explains that issuers may return a generic reason and discuss the specifics only with the cardholder for privacy and security. That limitation is a legitimate reason for a bank conversation. It is not evidence that the merchant knows the customer’s balance or that the bank will approve another attempt.</p>
      <p>Currency restrictions illustrate the distinction. A store can accept a card network while a particular card cannot be used for the proposed currency. Stripe documents that separate response. First confirm that the merchant account and checkout support the currency being requested; if the valid request then receives that issuer restriction, help the customer ask the issuer about it. Quietly switching the charge currency is not a repair.</p>
      <p>Be clear about the purpose: the customer is asking their issuer to review the attempted purchase and explain any required action. They are not being asked to obtain a promise your business can treat as a completed payment.</p>
    </section>

    <section id="a-note-the-customer-can-use" aria-labelledby="a-note-the-customer-can-use-title">
      <h2 id="a-note-the-customer-can-use-title">Give them a short note they can actually use</h2>
      <p>The useful details are usually ordinary ones: the attempted amount and currency, the date and time with its time zone, and the business name associated with that payment. Stripe’s guidance for a <code>do_not_honor</code> response specifically recommends supplying the amount, time and company name. Your team should retrieve those details from the actual attempt rather than reconstructing them from memory.</p>
      <p>Use the order reference to keep the merchant conversation together. If the provider supplies a safe transaction reference intended for issuer investigation, include it with an explanation. A gateway identifier that only your provider can search may help your support team but mean nothing to the bank representative. Do not present every internal reference as a universal tracking number.</p>
      <p>The business name deserves particular care when a company operates several stores or DBAs. For a Trolleys merchant, identify the gateway account that handled the attempt and its corresponding processing MID before preparing the note. Use the merchant identity and descriptor confirmed for that account where relevant. The storefront name alone does not establish what the customer’s bank displayed.</p>
      <p>When identifying the card, use only the limited information needed and available through the supported payment record. Do not fill a gap in those records by asking the customer to send the full card number. The customer can contact the issuer through their usual banking app or the number on their card and complete the bank’s verification directly.</p>
      <p>A short note is more useful than an exported error log. Leave out passwords, card security codes, authentication codes, payment tokens and internal fraud rules. The merchant needs to explain the attempted purchase, not transfer its entire troubleshooting record to the buyer.</p>
    </section>

    <section id="keep-a-route-back" aria-labelledby="keep-a-route-back-title">
      <h2 id="keep-a-route-back-title">Keep a route back to the same order</h2>
      <p>Before the customer leaves the conversation, explain how to resume it and what happens to the order in the meantime. If stock is only reserved until a particular time, say what the store has actually agreed. A bank call does not automatically extend a reservation, change a delivery promise or confirm payment.</p>
      <p>When the customer returns, check the latest order and payment state. A statement that the bank now permits the purchase is not the payment itself. Follow the current response advice and supported checkout flow, retain the new attempt against the same purchase, and verify its outcome. Do not start again while an earlier operation is unresolved.</p>
      <p>If the issuer cannot find the attempt, bring that fact back to the payment investigation. Confirm the account, amount, currency and timing with the provider rather than telling the customer to keep calling. For a Trolleys merchant, <Link href="/developers/developer-tools#support-handoff" prefetch={false}>our support handoff guidance</Link> helps the web team and account team work from the same transaction facts.</p>
      <p>The customer should not have to act as an interpreter between two businesses. Give the bank conversation a clear purpose, give the buyer reliable information and keep the order somewhere they can return to.</p>
    </section>
  </BlogArticlePage>;
}
