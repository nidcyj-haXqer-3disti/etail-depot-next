import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { marketplaceDepositRecordsArticle } from "./marketplace-deposit-records-content";

export function MarketplaceDepositRecordsPage() {
  return <BlogArticlePage article={marketplaceDepositRecordsArticle}>
    <p>The same business sells the same products through its own website and a marketplace. Both sets of parcels leave the same warehouse. When two deposits reach the bank, the owner expects one sales export to explain them.</p>
    <p>It may not. The marketplace payment belongs to the arrangement through which that customer bought. The direct website payment belongs to its own merchant and gateway records. Shared stock and ownership do not make those payment histories interchangeable.</p>
    <p>This is a question for a merchant selling its goods through an existing marketplace. Building a platform that collects for independent sellers raises a different set of <Link href="/company/blog/embedded-payments-for-online-marketplaces" prefetch={false}>payment model and seller responsibilities</Link>.</p>

    <section id="whose-record-explains-it" aria-labelledby="whose-record-explains-it-title">
      <h2 id="whose-record-explains-it-title">Start with the account that sent the money</h2>
      <p>A familiar bank description is a starting point, not the full explanation. Match the deposit to the marketplace account, payout reference, currency and destination. Then inspect the activity assigned to that payout. Looking for its orders in the direct store’s gateway can waste time when the payments were processed through the marketplace instead.</p>
      <p>eBay’s Seller Hub, for example, lets a seller open a payout ID to inspect the transactions included, their amounts, fees and order links. Its transaction report separately supplies order, transaction and payout references. These are useful connections to preserve when exporting records for the person who closes the books.</p>
      <p>The marketplace’s record explains why an amount was sent. The bank record confirms receipt. If the two do not match, keep the difference with the actual payout and its status. Do not use a similar direct-store deposit to close the question simply because its amount fits.</p>
      <p>Keep the original exports and their filters. A report generated for a calendar month and a payout assembled from eligible activity can cover different groups of entries. Read the platform’s definitions before deciding which total should agree with the bank credit.</p>
    </section>

    <section id="the-difference-has-parts" aria-labelledby="the-difference-has-parts-title">
      <h2 id="the-difference-has-parts-title">A smaller deposit is not all fees</h2>
      <p>Suppose an illustrative marketplace record starts with no balance and shows $200 of sale proceeds, $20 of charges and a $30 refund. It also identifies $40 still held and a $110 payout. With no other entries, the account explains $150 remaining after charges and the refund: $40 retained plus $110 sent.</p>
      <p>These are hypothetical amounts, not a marketplace fee quote or an accounting rule. Each part needs its supporting entry. The $30 refund might concern an earlier order. The $40 hold is not a fee merely because it did not reach the bank. The $110 payout is not a second sale.</p>
      <p>eBay’s report documentation distinguishes gross and net amounts, fees, shipping label charges, adjustments and holds. Its Seller Hub guidance also separates processing, available and held funds. Those distinctions explain why a seller needs the detailed activity behind the headline balance. Other marketplaces have their own records and definitions.</p>
      <p>A charge already deducted in a net amount should not be subtracted again when its invoice arrives. Equally, an invoice does not prove that every listed charge came out of this particular payout. Match the evidence for each charge and let the bookkeeper apply the business’s accounting treatment.</p>
      <p>If the explanation still leaves $10 unaccounted for, that $10 remains a question. Calling it marketplace fees makes the arithmetic easier while making the business record worse. Keep the questioned references and ask the marketplace’s support team for the missing explanation.</p>
    </section>

    <section id="one-sale-in-two-systems" aria-labelledby="one-sale-in-two-systems-title">
      <h2 id="one-sale-in-two-systems-title">An imported order is still the same sale</h2>
      <p>A merchant may copy a marketplace order into its store or warehouse system so staff can reserve stock and ship it. That copy has an operating purpose. It does not establish that the direct website collected another payment.</p>
      <p>Keep the original marketplace order ID alongside any internal order ID and record where payment was handled. When combining reports, establish whether each row represents an order, item, payment or adjustment. eBay documents that a multi-item order can occupy an order row followed by item rows. Summing every visible amount without understanding that structure can count the wrong thing.</p>
      <p>The same care applies when goods come back. Find the original selling and payment route before asking the direct-store team to issue a refund. A refund already handled through the marketplace should not become a second reimbursement because the local order still appears unresolved.</p>
      <p>For the direct store using Trolleys, <Link href="/services/reconciliation" prefetch={false}>match its Cybersource payment references</Link> to merchant activity for the intended MID in Back Office, then follow the associated funding record. Use the marketplace’s own records for its separate deposit. Finance can combine those results in the books while keeping questions about marketplace deductions with the marketplace.</p>
      <p>The finished explanation should let someone start with a bank credit and follow it back to the right payout, activity and orders. It should also let them start with an order and identify where its money went. That connection is more useful than a combined sales total that agrees only after the two payment arrangements have been blurred together.</p>
    </section>
  </BlogArticlePage>;
}
