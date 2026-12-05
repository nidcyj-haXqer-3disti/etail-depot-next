import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { exchangeCommitmentArticle } from "./exchange-commitment-content";

export function ExchangeCommitmentPage() {
  return <BlogArticlePage article={exchangeCommitmentArticle}>
    <p>You agree to exchange a jacket for the next size. The customer sends it back. By the time it reaches the warehouse, the replacement has sold out.</p>
    <p>The return was approved, but the promise depended on stock nobody had secured. Now the customer has neither jacket, and the business has to reopen a conversation it thought was settled.</p>
    <p>An exchange needs agreement on the replacement, stock to fulfill it and a clear treatment of the money already paid. A return marked Approved does not tell the warehouse whether a jacket is reserved or tell finance whether a balance remains. Those answers have to travel with the customer’s request.</p>

    <section id="promise-the-available-item" aria-labelledby="promise-the-available-item-title">
      <h2 id="promise-the-available-item-title">Before saying yes, find out what yes commits you to</h2>
      <p>Confirm the replacement the customer actually wants, including its size, color, model or other relevant specification. An agreement to exchange for a blue jacket is not permission to send a black one because it is easier to find. Keep the customer’s choice and any agreed alternative with the return.</p>
      <p>Then establish whether the stock is merely displayed as available or actually allocated to this exchange. Shopify’s documented return workflow, for example, does not reserve exchange inventory until the return is processed. Its feature availability has requirements too. An exchange request in that workflow is not the same as a unit set aside in the warehouse. Check how your own store handles that interval.</p>
      <p>The interval matters when the customer has days to ship the original item back. Decide whether you will reserve stock, confirm availability after receipt or offer another arrangement supported by your store. Describe that arrangement before the customer relies on it. Do not advertise an immediate replacement when the business still needs an inspection, a stock decision or a payment.</p>
      <p>If the replacement becomes unavailable, contact the customer before substituting something else or leaving the return waiting indefinitely. Explain the actual options under the purchase terms and applicable requirements. A revised delivery date, an agreed alternative or an eligible refund may lead to different outcomes; a warehouse employee should not make the customer’s choice simply to close the task.</p>
      <p>A customer can also change their mind while the exchange is being arranged. Find out whether the replacement has been released and what financial action has already occurred. Record the new request against the same case so one colleague does not refund the purchase while another sends the replacement.</p>
    </section>

    <section id="explain-the-difference" aria-labelledby="explain-the-difference-title">
      <h2 id="explain-the-difference-title">The customer should recognize the amount due</h2>
      <p>Suppose an eligible return carries an agreed $80 credit toward a $95 replacement, with no other adjustments in this illustration. The difference is $15. Charging $95 again and hoping another colleague returns $80 later creates two financial actions where the agreed exchange called for a clearly explained balance. If your supported process requires a separate refund and purchase, explain both amounts and their timing instead of presenting them as a single $15 charge.</p>
      <p>The real calculation may include discounts, tax, shipping or a disclosed return charge. Use the store’s supported calculation and the terms applicable to that purchase. Show how the credit for the original item and the replacement price produce the amount to collect or refund. Today’s shelf price should not silently replace the value agreed for the returned item.</p>
      <p>Do not make “exchange” mean “always collect more.” A cheaper replacement may leave money owed to the customer. An even exchange can move goods without another charge. Shopify separates return processing, any resulting refund or collection, and fulfillment of exchange items. Those remain distinct events even when they appear on one order screen.</p>
      <p>For a balance to collect, use the payment procedure supported for the actual account and the customer’s agreement. A previous card payment does not give staff unlimited permission to charge an adjustment. Where the buyer must complete a new payment, send them through the approved secure checkout. Do not ask them to send card details in the return email.</p>
      <p>Keep the payment result visible to the person releasing the replacement. An invoice sent is not a payment received. Equally, a merchant may deliberately authorize shipment before collection under its own permitted arrangement. That should be an explicit decision, not a conclusion drawn from an exchange marked approved.</p>
    </section>

    <section id="keep-the-sale-connected" aria-labelledby="keep-the-sale-connected-title">
      <h2 id="keep-the-sale-connected-title">A new warehouse order is not necessarily a new sale</h2>
      <p>A fulfillment system may need another order number to send the replacement. Identify what that order represents: a remedy with no additional charge, an exchange with a balance, or a genuinely separate purchase. Keep it connected to the original sale, return and customer agreement. Otherwise, an automated invoice or collection instruction can turn a service promise into an unexpected bill.</p>
      <p>Check the record before a replacement is released twice. Support may have arranged one shipment while the warehouse created another after inspecting the return. Both teams can be acting helpfully. A shared case should show which replacement was approved, what has shipped and whether an earlier instruction was canceled.</p>
      <p>Give the customer a confirmation that answers their actual questions: which item is coming, what they owe or will receive back, and what has been confirmed about timing. If inspection, stock or payment is still unresolved, identify it. Our article on <Link href="/company/blog/return-parcel-warehouse-refund-handoff" prefetch={false}>the returned-parcel handoff</Link> covers the receiving work that often leaves these answers unfinished.</p>
      <p>Trolleys, an Etail Depot service, helps merchants follow <Link href="/services/refunds" prefetch={false}>eligible refunds from the original payment</Link> and understand the associated account records. Your business owns the exchange terms, stock and customer agreement. Keeping those decisions clear makes it easier to bring a precise payment question to <Link href="/company/contact#account-support" prefetch={false}>our team</Link>.</p>
      <p>The customer accepted an exchange because they still wanted something from your business. That is a useful opportunity to finish the sale well. It depends on a promise the warehouse and payment process can both keep.</p>
    </section>
  </BlogArticlePage>;
}
