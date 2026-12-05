import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { achSinglePermissionArticle } from "./ach-single-permission-content";

export function AchSinglePermissionPage() {
  return <BlogArticlePage article={achSinglePermissionArticle}>
    <p>A customer approves an invoice and chooses to pay it from a bank account. The payment goes through. A month later, your team has another invoice for the same customer, the same bank details and a collection button that still works.</p>
    <p>The convenient question is whether the system can collect again. The important question is whether the customer agreed that it should.</p>
    <p>For a business offering ACH, the boundary belongs in the original payment experience. A customer should be able to pay one bill without accidentally signing up for every bill that follows.</p>

    <section id="the-sale-and-the-debit" aria-labelledby="the-sale-and-the-debit-title">
      <h2 id="the-sale-and-the-debit-title">The sale and the debit are different agreements</h2>
      <p>An accepted quotation explains what the customer is buying. A sales agreement can establish a payment obligation. Neither fact, by itself, explains when your business may withdraw money from the customer’s bank account.</p>
      <p>Consider a repair business whose terms say payment is due when the work is finished. The customer may owe the final invoice, but the business still needs an authorized way to collect it. “Due today” is a billing term. “You may debit this account today for this amount” is a payment instruction.</p>
      <p>Those terms may be presented in the same overall customer flow. They should remain distinguishable. A broad acceptance of store terms should not conceal a bank collection arrangement that the customer would reasonably want to consider separately.</p>
      <p>Nacha’s consumer authorization guidance calls for identifiable permission, understandable terms and a customer copy. It also emphasizes the amount, timing and process for revocation. The provider’s approved authorization process should supply the applicable requirements; a checkout designer should not improvise a legal form from a button label.</p>
      <p>Keep the invoice and the permission connected in your records. That lets the team explain both what was sold and why this particular collection was initiated. Our <Link href="/company/blog/ach-debit" prefetch={false}>ACH debit article</Link> explains the basic relationship between the collecting business, the customer and their banks.</p>
    </section>

    <section id="one-collection" aria-labelledby="one-collection-title">
      <h2 id="one-collection-title">Make one payment mean one payment</h2>
      <p>For a single collection, the customer needs to recognize the business, the account being used, the amount and when the collection is scheduled. The record should identify the customer and their authorization date. For a payment scheduled in advance, explain the applicable way and timing to withdraw permission before it is initiated.</p>
      <p>This is a description of the customer decision, not a complete authorization template. Consumer and business accounts, authorization channels and provider arrangements have different requirements. Have the payment provider confirm the correct form and process for your actual sale.</p>
      <p>Do not let an account-saving preference quietly widen the permission. Keeping details for a later checkout can save typing. It does not necessarily authorize the merchant to decide when that later payment will occur.</p>
      <p>Nacha distinguishes recurring collections from payments made under a standing authorization. Under the latter, the customer takes a further agreed action to initiate each payment. These are different arrangements, and neither should be inferred from a customer completing one isolated debit.</p>
      <p>If a customer asks for easier future payments, present that arrangement deliberately. Explain what further action they will take, or what schedule will operate without another action, before seeking the appropriate permission. The first successful collection is not the moment to silently change the arrangement.</p>
    </section>

    <section id="the-online-choice" aria-labelledby="the-online-choice-title">
      <h2 id="the-online-choice-title">Let the online choice say what it does</h2>
      <p>A checkbox marked “I agree” asks the customer to remember what they saw elsewhere. An ACH choice can be clearer when the collection terms are visible beside the action and the action is unmistakably about authorizing that payment.</p>
      <p>Keep optional marketing choices separate. Do not preselect payment permission or make a customer infer it from agreeing to receive a receipt. If an order changes the total or selected bank account, the consent record should correspond to the offer the customer actually approved.</p>
      <p>The checkbox itself does not prove who acted. Nacha’s WEB practices distinguish authorization from authentication and discuss evidence connecting the person’s action to the terms. Your approved process needs that connection. A database field saying “accepted” is weak evidence if the business cannot show which wording it accompanied.</p>
      <p>Review the small screen as carefully as the desktop. A customer who can see the account and amount but must hunt through an unrelated page for the collection timing is being asked to approve an incomplete picture. The permission should still make sense after the checkout session has closed.</p>
      <p>Give the customer a usable copy through the supported delivery method. Preserve the version they accepted rather than linking only to a page whose wording may change tomorrow.</p>
    </section>

    <section id="after-the-first-payment" aria-labelledby="after-the-first-payment-title">
      <h2 id="after-the-first-payment-title">The next invoice needs its own decision</h2>
      <p>When the second invoice arrives, look at the original arrangement before looking at the saved bank account. If the customer authorized only the first payment, use the supported process to obtain permission for the next one. If an ongoing arrangement exists, check that <Link href="/company/blog/ach-collection-date-amount-changes" prefetch={false}>this collection falls within its terms and any required notices</Link>.</p>
      <p>A request to retry a failed payment needs its own review, too. The fact that the first attempt failed does not make every later attempt permissible. Read the provider’s result and retry requirements rather than treating saved details as an unlimited invitation.</p>
      <p><Link href="/services/ach-payments" prefetch={false}>Trolleys supports ACH for invoices and orders</Link>. Before offering it in your checkout, confirm the collection method, customer account types and authorization process enabled for your merchant account. Keep the resulting payment reference with the invoice and permission so the next employee can distinguish a reusable account reference from permission to collect again.</p>
      <p>The best repeat payment experience is one the customer recognizes. Saving time should remove repeated typing, not remove the customer’s say in how their account is used.</p>
    </section>
  </BlogArticlePage>;
}
