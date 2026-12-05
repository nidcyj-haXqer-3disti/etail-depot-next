import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { refundRequestIdentityArticle } from "./refund-request-identity-content";

export function RefundRequestIdentityPage() {
  return <BlogArticlePage article={refundRequestIdentityArticle}>
    <p>“I bought it last month, but I cannot find the receipt.”</p>
    <p>That is enough to begin a conversation. It is not yet enough to choose a payment to refund. A customer may have checked out as a guest, used a work email, bought a gift or placed two similar orders. A search that returns one plausible name can make the job look easier than it is.</p>
    <p>The merchant has to find the sale without making the customer reconstruct the entire checkout. It also has to avoid exposing another buyer’s information or returning money against the wrong order. Good service means doing that work carefully, with as little unnecessary questioning as possible.</p>

    <section id="find-the-sale" aria-labelledby="find-the-sale-title">
      <h2 id="find-the-sale-title">Start with the purchase the customer remembers</h2>
      <p>Ask which store they used, what they bought and approximately when. Explain which contact detail would help locate the order in your system. The answer can narrow the search without requiring a full card number or a photograph of the customer’s bank account.</p>
      <p>Use the search features your store actually provides. Shopify documents order searches by order number, customer name or customer email, with receipt numbers available for POS orders. Its order records also retain the contact method supplied at checkout. That may be a phone number rather than the email address the support agent expects to find.</p>
      <p>A guest purchase is still an order. Not finding a customer login does not establish that the sale never happened. Search the transaction and order records through the supported tools, including the right store, date range and previous payment provider where relevant. Do not create a new customer account merely to explain why the old order is missing.</p>
      <p>If several records fit, compare the item, purchase date, amount and currency before deciding which one the request concerns. Keep the distinction between an order total and an individual payment: a purchase may have more than one payment, while a bank posting date can differ from the order date. Ask a focused follow-up rather than reading out details from several customers’ orders until someone recognizes one.</p>
      <p>Once the sale is identified, attach the request to that record. The next colleague should not have to repeat the search from a forwarded email with no order reference.</p>
    </section>

    <section id="identify-the-request" aria-labelledby="identify-the-request-title">
      <h2 id="identify-the-request-title">The person holding the item may not be the person who paid</h2>
      <p>A gift recipient can describe the fault accurately. An assistant may be handling a return for the purchaser. A company employee may have placed the order using a card controlled by finance. These situations need clarification, not an automatic accusation or an automatic approval.</p>
      <p>Separate identifying the purchase from establishing what the requester may do. Knowing an order number can help find the sale; it does not, by itself, authorize someone to change its payment destination or receive all the purchaser’s personal details. Follow your supported verification process and gift-return terms, with an escalation route when the relationship is unclear.</p>
      <p>Where confirmation from the purchaser is needed, use the contact route already associated with the order or another approved verification method. Simply replacing the order email with the address supplied in the refund request removes a useful reference point. An inaccessible old address should lead to the business’s recovery process, not a guess about who controls the purchase.</p>
      <p>The intended remedy needs its own explanation. Returning an item, exchanging a gift and refunding the original card are different outcomes. Confirm what is permitted and agreed before promising where money will appear. A requester’s preference for another card or bank account does not replace the original payment’s refund process.</p>
      <p>Our <Link href="/company/blog/card-payment-refunds" prefetch={false}>card refund article</Link> explains why the original route matters, including replaced cards and unresolved results. The goal here is to establish the correct sale and authorized request before that payment work begins.</p>
    </section>

    <section id="ask-for-less" aria-labelledby="ask-for-less-title">
      <h2 id="ask-for-less-title">A careful search does not need a dossier</h2>
      <p>A missing receipt should not trigger a request for every document the customer owns. The FTC advises businesses to collect sensitive personal information only where there is a legitimate need and to limit access. Apply that principle to the particular uncertainty. Ask for the detail that will resolve it, explain why and use the approved channel.</p>
      <p>Keep full card numbers, security codes, passwords and unrelated bank transactions out of ordinary support messages. If a customer sends payment data through an unintended channel, follow your security procedure without forwarding it around the team. PCI SSC specifically warns against propagating unsolicited cardholder data by replying with the original sensitive content still attached.</p>
      <p>Finding the correct payment is not the end of the review. Check earlier refunds, any pending return and an open dispute before submitting another action. A second message from the same customer may be a follow-up to unfinished work, rather than a new request. The original order should show that history.</p>
      <p>For a Trolleys merchant, <Link href="/services/refunds" prefetch={false}>refund support</Link> starts from the correct merchant account and original transaction. Trolleys, an Etail Depot service, can help clarify the payment record. Your store remains responsible for identifying its order and handling the customer’s return. If the records do not match, send <Link href="/company/contact#account-support" prefetch={false}>our team</Link> the relevant references and specific discrepancy through the approved support route.</p>
      <p>A useful answer may be that the purchase has been found and the request is under review. It may be that one precise detail is still missing. Either is better than repeatedly demanding the receipt the customer already said they cannot find.</p>
    </section>
  </BlogArticlePage>;
}
