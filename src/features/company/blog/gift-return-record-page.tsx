import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { giftReturnRecordArticle } from "./gift-return-record-content";

export function GiftReturnRecordPage() {
  return <BlogArticlePage article={giftReturnRecordArticle}>
    <p>The recipient brings back a gift that does not fit. They have the gift receipt. The person at the counter finds the order, turns the screen around and reveals the price, the purchaser’s email address and the other presents bought that day.</p>
    <p>The receipt did its job. The return process did not.</p>
    <p>A gift receipt lets someone ask for help without carrying the buyer’s full purchase record. The store still needs that record behind the scenes. Treating the two views as interchangeable makes an ordinary return awkward and can expose information the recipient never needed.</p>

    <section id="two-views-of-one-sale" aria-labelledby="two-views-of-one-sale-title">
      <h2 id="two-views-of-one-sale-title">Keep the price out of the receipt, not out of the record</h2>
      <p>A useful gift receipt identifies the purchased item and provides a reference the store can resolve. It can explain where to return the item and where to find the applicable conditions without displaying the price or the buyer’s payment details. Target, for example, describes its gift receipts as omitting price information while helping recipients return eligible items.</p>
      <p>That does not mean the store should forget the price. Keep the original item, quantity, paid amount, promotion and purchase terms connected to the reference. The person reviewing the return needs the relevant sale, not the product’s current shelf price or the first order found under a matching name.</p>
      <p>Suppose an item was bought for $48 during a promotion and now sells for $60. Those are two prices at different moments. The current price does not rewrite the earlier payment. Determine the remedy using the actual purchase and applicable terms, including any valid price adjustment, rather than choosing whichever number is easiest to find.</p>
      <p>The same care applies when the price falls. A recipient with a valid gift receipt should not be treated as having no purchase evidence simply because the document hides the amount. Resolve the reference first. If it cannot be resolved, explain what further information would help without inviting the recipient into the purchaser’s account.</p>
      <p>For an online gift, check the full route: the message carrying the receipt, its link, any printable page and the return confirmation. Hiding a price on paper is of little use if the link opens the buyer’s complete invoice. Give staff an appropriate view of the gift item and its return status, with access limited to what their work requires.</p>
    </section>

    <section id="explain-the-remedy" aria-labelledby="explain-the-remedy-title">
      <h2 id="explain-the-remedy-title">Agree what the recipient will receive</h2>
      <p>“We can take it back” is incomplete when the person returning the item did not pay for it. Establish whether the permitted outcome is an exchange, store credit or a refund to the original payment. The options depend on the store’s terms, the payment route and applicable requirements. Do not promise cash or a credit to the recipient’s own card merely because they hold the gift.</p>
      <p>A retailer’s gift-credit program is its own arrangement. Target describes gift returns with a gift receipt or packing slip that result in a Target GiftCard. That is an example of a defined gift-return route, not a rule that another store can apply without the corresponding policy and system.</p>
      <p>If an original-payment refund is the selected, permitted remedy, explain that the money goes back through the purchase payment route. It is different from giving the recipient store credit. Creating both by mistake can compensate the same return twice. Our article on <Link href="/company/blog/store-credit-and-card-order-payments" prefetch={false}>store credit and card records</Link> explains why the two balances need to remain visible.</p>
      <p>Keeping the purchase price off the initial gift receipt does not require concealing the proposed return value from the recipient. Before they agree to credit or an exchange, state the value and any amount they would need to pay. Privacy should protect the buyer’s unrelated information, not make the next transaction impossible to understand.</p>
      <p>Also establish which person receives the return message and what your software sends automatically. Do not promise that the gift giver will never know if an original-payment refund or order notification can reach them. Explain that limitation before the recipient chooses an option, and avoid forwarding a full invoice merely to confirm one returned item.</p>
    </section>

    <section id="one-gift-one-outcome" aria-labelledby="one-gift-one-outcome-title">
      <h2 id="one-gift-one-outcome-title">One gift still needs one clear outcome</h2>
      <p>Connect the return to the original item even if it was bought with several other gifts. Record the quantity received, the agreed remedy and the result. If a gift receipt was reprinted or shared electronically, the copies should lead to the same purchase history; they should not look like fresh entitlement each time someone presents one.</p>
      <p>A receipt is purchase evidence, not unrestricted permission to change contact details or redirect money. Use the store’s supported verification process for any sensitive change. The FTC’s business data guidance favors collecting only necessary information and restricting access, a useful discipline for helping the recipient without disclosing someone else’s account.</p>
      <p>For Trolleys merchants, an eligible card refund remains connected to the <Link href="/services/refunds" prefetch={false}>original payment and its verified outcome</Link>. Your store owns its gift-receipt and exchange policy. Trolleys, an Etail Depot service, can help with the payment record; it does not decide who should receive a store credit or provide a gift-registry system.</p>
      <p>The recipient came in because the present was not right. A good return lets them understand their choices without asking the buyer to explain the price, open their account or become the messenger between departments.</p>
    </section>
  </BlogArticlePage>;
}
