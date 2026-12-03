import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { achPayerAuthorityArticle } from "./ach-payer-authority-content";

export function AchPayerAuthorityPage() {
  return <BlogArticlePage article={achPayerAuthorityArticle}>
    <p>The purchase order carries a company name. The delivery goes to its warehouse. Then the buyer sends bank details belonging to the owner personally and asks you to collect the invoice.</p>
    <p>For sales, it is still the same order. For the payment team, a material detail has changed: the account funding the purchase may belong to a different person and fall under a different collection process.</p>
    <p>This is the moment to settle who is paying. Waiting until a debit is challenged turns a straightforward question into a search through order notes, emails and assumptions.</p>

    <section id="the-account-behind-the-order" aria-labelledby="the-account-behind-the-order-title">
      <h2 id="the-account-behind-the-order-title">A business invoice does not classify the bank account</h2>
      <p>Nacha distinguishes consumer and nonconsumer ACH entries by the receiving account type. Its corporate entry descriptions concern corporate accounts. The fact that the payment buys business supplies does not establish that the account being debited is corporate.</p>
      <p>Regulation E defines a covered account by reference to its establishment primarily for personal, family or household purposes. A merchant should not decide that consumer protections disappear because the invoice includes a business name. Establish the actual account type with the customer through the provider’s accepted process and apply the appropriate collection requirements.</p>
      <p>A sole proprietor creates a similar question without any attempted deception. The person and the business may be closely connected, yet the bank account still needs to be identified correctly. Avoid a form that makes Business account the automatic answer whenever the customer enters a company name.</p>
      <p>Ask your bank or payment provider whether the proposed arrangement is supported. If your approved process only handles particular accounts or collection channels, a legitimate buyer may still need another way to pay. Do not relabel the account to make it pass.</p>
      <p>The distinction also belongs in sales training. Staff can explain that the bank account being used determines part of the payment setup without questioning whether the customer runs a real business. Our <Link href="/company/blog/b2b-payment-methods" prefetch={false}>business payment comparison</Link> helps separate the purchase agreement from the way the invoice is paid.</p>
    </section>

    <section id="who-can-say-yes" aria-labelledby="who-can-say-yes-title">
      <h2 id="who-can-say-yes-title">Find the person who can authorize this debit</h2>
      <p>A purchasing manager may be allowed to order stock while the finance team controls bank withdrawals. A bookkeeper may prepare payment details without being able to approve a new collection arrangement. A familiar email address leaves those distinctions unresolved.</p>
      <p>Nacha’s business guidance calls for an agreement between the trading partners that binds them to its rules. Within the supported arrangement, establish who acts for the account holder and what evidence your bank or provider requires. The authority to buy and the authority to permit a debit should connect to the order without being treated as the same approval.</p>
      <p>Suppose the buyer approves a quarterly supply contract, but finance only authorizes collection of the first invoice. Record that boundary. The signed sales contract may establish what is owed; the payment authorization establishes what your collection process may do with the account.</p>
      <p>Use the provider’s secure authorization route for the person who can give that permission. Keep the person’s role, the account holder and the agreed collection scope connected in the business record. Full bank details do not belong in a shared sales note.</p>
      <p>An account validation result supports a different decision. It may establish that the account can accept ACH entries or provide other specified checks. It does not automatically prove that the employee who supplied the details can authorize your withdrawal. The <Link href="/company/blog/ach-debit" prefetch={false}>ACH debit article</Link> explains why account details and collection permission remain separate.</p>
    </section>

    <section id="another-person-pays" aria-labelledby="another-person-pays-title">
      <h2 id="another-person-pays-title">When someone else offers to pay</h2>
      <p>An owner, parent company or other party may offer to settle a buyer’s invoice. Treat that as a payer arrangement to review. The buyer cannot supply the missing person’s permission merely by forwarding their account number.</p>
      <p>Identify the account holder, the relationship to the buyer and the invoice the payment is intended to settle. Then confirm that your provider accepts the arrangement and obtain the required permission from the appropriate party through its approved process. A merchant should not turn a customer’s promise that the payer agreed into its own record of consent.</p>
      <p>Preserve the difference in your records. The customer buying the goods, the recipient and the person funding the purchase may have different names. If the payment is returned, the team needs to understand which invoice remains outstanding. If the order is canceled, it needs a supported refund process rather than a guess about which person should receive the money.</p>
      <p>Keeping those roles distinct is also a service improvement. Accounts staff should be able to explain why a payment from one company was applied to another company’s invoice without asking the salesperson to reconstruct the conversation months later.</p>
    </section>

    <section id="a-new-representative" aria-labelledby="a-new-representative-title">
      <h2 id="a-new-representative-title">Keep the relationship current when staff change</h2>
      <p>A new finance contact does not automatically cancel every existing authorization. It also does not automatically give that contact authority to expand one. Review the agreement, the account holder and the actual change.</p>
      <p>If the new representative asks to use another account or collect a different set of invoices, verify the request through an established business contact and use the required update process. Retain the earlier authorization as history; do not edit its signatory so that it appears to have been given by the new employee.</p>
      <p>Where the existing permission is withdrawn, restricted or uncertain, resolve that before initiating another debit. Give the customer a clear route to approve a supported replacement arrangement or choose another accepted payment method. The original invoice can remain due while the payment instruction is reviewed.</p>
      <p>For Trolleys merchants, <Link href="/services/ach-payments" prefetch={false}>ACH availability and terms</Link> depend on the approved account and payment flow. Bring the payer arrangement to our team before promising a customer that a personal account, corporate account or outside payer can be used. That conversation is more useful than discovering a restriction after goods have shipped.</p>
      <p>A well documented business payment leaves a simple answer: this account holder permitted this merchant to collect this payment. The order can have several people involved without leaving that answer to assumption.</p>
    </section>
  </BlogArticlePage>;
}
