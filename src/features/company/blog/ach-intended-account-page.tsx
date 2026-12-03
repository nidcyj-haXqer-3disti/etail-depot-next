import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { achIntendedAccountArticle } from "./ach-intended-account-content";

export function AchIntendedAccountPage() {
  return <BlogArticlePage article={achIntendedAccountArticle}>
    <p>The customer returns from their bank connection and your checkout displays a success message. Then they notice the wrong account ending on the payment summary.</p>
    <p>That is a useful discovery if they can correct it before collection. It is a much harder conversation after a debit reaches the household account instead of the one they intended to use.</p>
    <p>Account verification and account choice solve different problems. A merchant needs both to work without asking the customer to understand the machinery behind them.</p>
    <section id="make-the-choice-visible" aria-labelledby="make-the-choice-visible-title">
      <h2 id="make-the-choice-visible-title">A successful connection can conceal a wrong choice</h2>
      <p>A bank login can expose more than one account. The customer may recognize the bank but select a savings account instead of checking, or choose a household account when they meant to pay from the business. The connection worked exactly as designed. The choice was still wrong.</p>
      <p>Stripe’s Financial Connections documentation separates selecting a bank, consenting to data access and selecting specific accounts. That separation is useful well beyond that product. Your checkout should let the buyer recognize the account intended for this payment before they commit, using the provider’s available account label, type and masked details.</p>
      <p>Make correction possible at that point. A generic Connected message asks the buyer to trust a selection they may no longer see. A recognizable account summary lets them catch a mistake while there is still an opportunity to return to the supported selection flow.</p>
      <p>Do not quietly choose a different linked account because it has a higher balance or a more familiar name. The customer’s account choice and permission must remain attached to the payment. A collection process should not improvise where to take the money from.</p>
    </section>
    <section id="a-different-name" aria-labelledby="a-different-name-title">
      <h2 id="a-different-name-title">A different name deserves an explanation</h2>
      <p>The customer profile might use a shortened name while the bank holds a fuller legal name. A joint account can include another person. These are reasons to investigate the result, rather than declaring every mismatch fraudulent or accepting every explanation without evidence.</p>
      <p>Plaid’s Identity Match documentation describes how it handles name variations and how scores are returned when accounts have multiple owners. Its API documentation also qualifies the ownership information available from institutions. Those are properties of a specific data service, not a universal assurance that every owner will always be returned or that a match supplies payment permission.</p>
      <p>Keep the buyer, account holder and person authorizing collection distinct in your records. Do not overwrite the customer’s name merely to make two systems agree. If a spouse, company or other party will fund the purchase, use the provider’s supported payer process and establish the necessary authority. Our <Link href="/company/blog/ach-business-buyer-payer-authority" prefetch={false}>business payer article</Link> covers that decision separately.</p>
      <p>For a joint account, ask what evidence and authorization your provider requires for the person completing the payment. Neither “my name is on it” nor “the first name returned is different” should become a rule invented by the support agent handling the order.</p>
      <p>Missing ownership data is another distinct outcome. It is not a confirmed mismatch. Give the case its approved review or alternative payment route instead of making the customer keep changing their spelling until the screen accepts it.</p>
    </section>
    <section id="checking-or-savings" aria-labelledby="checking-or-savings-title">
      <h2 id="checking-or-savings-title">The account type belongs in the decision</h2>
      <p>A savings account should not be disguised as checking to get past a form. Confirm that the provider and the customer’s bank permit the proposed debit from that particular account, then use its correct classification. A bank product name is not enough to determine every restriction.</p>
      <p>Ask the customer to resolve bank restrictions with their own bank through a known channel. Your team can explain what the checkout needs without collecting their banking password or trying to inspect their private account settings.</p>
      <p>This is also where payment eligibility and available funds part company. An account may be supported but have too little available money when the debit arrives. Another may show money while restricting the attempted debit. A successful validation does not settle both questions. The <Link href="/company/blog/ach-verification" prefetch={false}>verification article</Link> explains what each check establishes.</p>
    </section>
    <section id="correct-the-next-payment" aria-labelledby="correct-the-next-payment-title">
      <h2 id="correct-the-next-payment-title">Correct the instruction without losing the history</h2>
      <p>When the customer reports a wrong selection, first establish whether collection has already been submitted. A replacement account should not trigger another payment while the original remains unresolved. Use the provider’s supported cancellation or investigation process and explain which action has actually completed.</p>
      <p>For a future payment, send the customer through the approved secure update route. Confirm the request through the established customer relationship, apply the required validation and review the relevant authorization. Keep the old payment’s account reference with its history rather than rewriting it as though it always used the replacement.</p>
      <p>A bank merger needs that same care without assuming that every customer has a new account number. Ask what changed and follow the bank or provider’s instructions. An official Notification of Change handled by the provider is different from replacement details sent in an unexpected email. Nacha’s account validation guidance treats a correctly applied account-number change through that bank notification process differently from a customer supplying a new number.</p>
      <p>Document which future collections use the updated instruction and what remains tied to the previous account. The customer should not have to guess whether changing a saved account changes an already submitted payment.</p>
      <p>For merchants using Trolleys, an Etail Depot service, confirm the supported customer account types and correction process as part of <Link href="/services/ach-payments" prefetch={false}>ACH setup</Link>. The useful design question is simple: can the customer see which account will pay, and can your team correct a mistake without collecting twice?</p>
    </section>
  </BlogArticlePage>;
}
