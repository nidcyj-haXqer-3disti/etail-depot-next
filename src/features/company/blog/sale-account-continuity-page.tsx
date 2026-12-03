import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { saleAccountContinuityArticle } from "./sale-account-continuity-content";

export function SaleAccountContinuityPage() {
  return <BlogArticlePage article={saleAccountContinuityArticle}>
    <p>The purchase agreement is signed. The buyer receives the domain, stock and customer-service inbox. The seller sends over the dashboard login so orders can continue on Monday.</p>
    <p>That last handoff is not a substitute for a payment-account transfer.</p>
    <p>A sale can change ownership of the existing company, move assets into another company or transfer a brand while leaving other operations behind. The payment plan needs to describe the actual transaction, not just the fact that the business has a new owner.</p>

    <section id="what-is-being-bought" aria-labelledby="what-is-being-bought-title">
      <h2 id="what-is-being-bought-title">Buying the brand does not answer who now sells the product.</h2>
    <p>Identify the legal seller before and after completion. If the buyer is acquiring shares in the same company, ownership and control records may change while the seller continues. If another company acquires the brand and inventory, the seller may change too. Have the transaction advisers confirm the structure rather than inferring it from the website.</p>
    <p>This also answers whether an acquired brand can simply use the buyer’s existing merchant account. Common ownership, an existing login and a familiar product category do not establish that permission. Present the brand, website, seller and <Link href="/use-cases/online-businesses#plan-your-store" prefetch={false}>intended account mapping</Link> for approval.</p>
    <p>Trolleys’ agreement requires written consent for assignment except as expressly permitted in the Service Order or required by law, and any assignment must satisfy applicable provider and network requirements. Consent does not release existing obligations unless expressly agreed. A sale agreement between buyer and seller should not be treated as the provider’s consent.</p>
    </section>

    <section id="orders-cross-the-date" aria-labelledby="orders-cross-the-date-title">
      <h2 id="orders-cross-the-date-title">The closing date divides ownership, not every customer obligation.</h2>
    <p>Take a hypothetical order paid before completion and returned afterward. The deal might say the buyer bears the cost of the return. That allocation does not identify who has authorized access to the original transaction or which account can submit the refund. Paying for a remedy and being able to deliver it are separate parts of the handoff.</p>
    <p>Open disputes, undelivered orders and recurring charges expose the same gap. For each kind of unfinished business, connect the agreed allocation of responsibility to an available, authorized account process. Otherwise the buyer can accept a customer request while waiting for the seller to do the only action that resolves it. The commercial agreement must work alongside account terms and customer rights; an internal promise that the buyer will handle everything does not, on its own, release the seller from obligations to other parties.</p>
    <p>Pending money needs its own place in the handoff. Identify the originating merchant account, sales period, unsettled payments, pending payouts and any reserve, including who holds it and the conditions for release. A deposit arriving after completion can relate to sales made before it. The bank posting date alone does not settle who is entitled to the amount. Have the transaction advisers confirm entitlement under the sale documents and applicable law. Confirm with the responsible provider which account may receive the payout and what conditions still apply.</p>
    <p>Keep that agreement separate from the instructions needed to implement it. Trolleys’ <Link href="/company/legal/payouts-and-reserves#bank-account" prefetch={false}>bank destination rules</Link> require the secure account process; the sale agreement alone does not redirect a pending payout. Confirm the authorized recipient, effective account change and treatment of transactions still in progress before changing the destination. Assignment consent does not release existing obligations unless expressly agreed, and completing the sale does not make a reserve immediately available.</p>
    <p>Preserve the relevant order and account references through an authorized records handoff. Keep personal information and credentials out of general deal folders. Establish the incoming team’s legitimate access through the provider’s process, then remove access no longer required.</p>
    <p>Include the payment security work in that handoff. Identify the entity and environment covered by existing PCI evidence, unresolved findings, supplier responsibilities and upcoming obligations. Ask the acquiring or compliance program contact what evidence is required for the arrangement after the sale. Do not assume a document addressed to the seller automatically validates a different buyer or payment setup. PCI SSC identifies relevant changes to systems, account data flows and supporting providers as matters to evaluate for significant change. Agree who completes work spanning the closing date and retains the necessary records through an authorized handoff. The sale should not leave both teams expecting the other to answer the next compliance request.</p>
    <p>Put this arrangement into the sale plan while both teams can still explain their records. A promise of help after completion is fragile if the person who understands the old account has already left.</p>
    <p>Resolve the account path and its conditions with Trolleys before treating payment access as part of the assets handed over. Customers buying on Monday need a working checkout. Customers who bought on Friday still need someone able to help.</p>
    </section>
  </BlogArticlePage>;
}
