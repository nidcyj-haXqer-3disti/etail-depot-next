import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { declineCustomerDignityArticle } from "./decline-customer-dignity-content";

export function DeclineCustomerDignityPage() {
  return <BlogArticlePage article={declineCustomerDignityArticle}>
    <p>A customer cannot complete a purchase and opens the store’s chat. The reply asks whether there is enough money in the account.</p>
    <p>That question may feel practical to the employee. To the buyer, it can sound like a judgment, particularly if they are buying for an employer, sharing a screen or already worried that an earlier attempt went through. The merchant needs a completed payment. It does not need an explanation of the customer’s finances.</p>
    <p>The distinction matters even when a response mentions insufficient funds. The message concerns that payment attempt. It is not permission to speculate about the person, announce their situation to others or ask them to prove what they can afford.</p>

    <section id="say-what-you-know" aria-labelledby="say-what-you-know-title">
      <h2 id="say-what-you-know-title">Explain the payment result, not the customer</h2>
      <p>Start by establishing the actual result. An issuer refusal, a gateway restriction, incorrect information and an unanswered request need different treatment. A browser error alone cannot tell your team which one occurred. If the outcome remains unknown, explain that you are checking it and ask the buyer not to submit another payment yet.</p>
      <p>For a confirmed decline, use a neutral description of what happened and the next permitted action. “This payment was not approved” says something useful without asserting why. Do not attribute it to the customer’s bank if the record instead shows a merchant integration problem or a provider check. The <Link href="/company/blog/credit-card-declines" prefetch={false}>card decline article</Link> explains those operational differences.</p>
      <p>Provider responses do not all reveal the underlying cause. Stripe, for example, describes some refusals as having an unknown reason and tells merchants to keep certain security details out of customer messages. Its codes are examples of the distinction, not universal wording for every gateway. Follow the response instructions for the account handling the payment.</p>
      <p>If a confirmed response identifies insufficient funds and the customer privately asks for the reason, communicate what was returned without converting it into a statement of their balance. “The response for this attempt indicates insufficient funds” is narrower than “your account is empty.” Your team does not know the customer’s other funds, commitments or current account position.</p>
    </section>

    <section id="leave-the-choice-private" aria-labelledby="leave-the-choice-private-title">
      <h2 id="leave-the-choice-private-title">Give the buyer a private choice</h2>
      <p>A useful response leaves room for the customer to act without explaining themselves. They may choose another supported method after the original attempt is confirmed unsuccessful, contact their issuer or return later. They should not have to justify that choice in a public comment, group conversation or message copied to colleagues.</p>
      <p>Keep corrections inside the secure checkout. If a field needs attention, identify it without asking for a card number or security code in chat. If an issuer conversation is needed, a <Link href="/company/blog/help-customers-contact-card-issuer" prefetch={false}>clear handoff with the relevant transaction facts</Link> is more useful than asking the buyer to forward their bank correspondence.</p>
      <p>A purchase limit also deserves a precise answer. A refusal does not establish the customer’s total balance, and a limit may concern the card, transaction or type of purchase. The issuer can explain its own restriction. Do not suggest dividing the purchase or changing its amount merely to get around that restriction. A genuinely revised order is a separate commercial decision that needs its own agreement and supported payment treatment.</p>
      <p>With a confirmed restriction on online purchases or the transaction type, ask the customer to check permitted use with the issuer or choose another supported method once the failed result is established. Do not diagnose a broken card or keep submitting unchanged requests to see whether one passes.</p>
      <p>Nor should recovery become pressure. “Can you transfer money now?” asks the customer to disclose and rearrange their finances for the sale. Offer the permitted options and let them choose. If inventory or a reservation cannot be held indefinitely, explain the actual business policy without inventing a deadline to force another attempt.</p>
    </section>

    <section id="prepare-the-conversation" aria-labelledby="prepare-the-conversation-title">
      <h2 id="prepare-the-conversation-title">Prepare the conversation as carefully as the checkout</h2>
      <p>Support needs enough access to identify the attempt and route the problem. It does not need broad access to the buyer’s financial life. Keep relevant transaction information with the case, limit access appropriately and avoid collecting personal details simply because the conversation makes them available. The FTC’s data guidance supports that restraint.</p>
      <p>For Trolleys merchants, the account and gateway references help our team investigate the payment result. Your staff should retain the customer conversation and order context while using the <Link href="/company/contact#account-support" prefetch={false}>account support route</Link> for the relevant merchant question. That division gives the buyer one business to speak with instead of an unexplained instruction to contact several providers.</p>
      <p>Practice the awkward cases before they happen: a customer worried about a pending amount, someone who wants to pause the purchase and a buyer asking why a familiar card was refused. Staff should know what they can confirm, what remains private and when further investigation is necessary.</p>
      <p>A declined payment may end this purchase. It should not end the customer’s confidence that the business will treat them with discretion.</p>
    </section>
  </BlogArticlePage>;
}
