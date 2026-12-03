import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { bulkRefundReviewArticle } from "./bulk-refund-review-content";

export function BulkRefundReviewPage() {
  return <BlogArticlePage article={bulkRefundReviewArticle}>
    <p>A refund file contains 20 rows for $40 each. The total is $800. That matches the amount finance approved. It is tempting to call the review finished.</p>
    <p>In this hypothetical file, one customer’s return appears twice and another customer’s return is missing. The row count and total still look right. If both instructions for the duplicated return succeed, one customer receives $80 while the other receives nothing.</p>
    <p>Sending refunds together can reduce repetitive work. It also changes what a mistake looks like. A correct total can hide an incorrect set of customers, and a successful upload can hide a payment that still needs attention. The important question is whether each approved remedy reaches the right original payment once.</p>

    <section id="approve-the-refunds" aria-labelledby="approve-the-refunds-title">
      <h2 id="approve-the-refunds-title">Approve the list, not just the total</h2>
      <p>Begin with the return cases the business has approved. Each instruction needs a connection to the relevant store, original payment and specific adjustment. An order number alone may not be enough: an order can contain several payments or several legitimate partial returns.</p>
      <p>That is why deleting every repeated order number is a poor fix for duplicate rows. Two returned items may belong to the same order and both be owed. Conversely, two different support tickets can describe the same returned item. Compare the underlying remedy, amount and payment history before deciding which entry is duplicated.</p>
      <p>Check earlier and pending refunds before approving another instruction. The payment’s remaining refundable amount is one limit. The customer’s agreed adjustment is another. An instruction can fit within the original charge while still paying the same claim twice.</p>
      <p>Keep amounts in their stated currencies. An $800 USD total cannot be reconciled by adding a mixture of dollar, euro and pound values and finding that the arithmetic reaches 800. Where several stores or merchant accounts are involved, confirm which account each instruction belongs to before reviewing the totals within each currency.</p>
      <p>Approval also needs to describe the file that will actually be submitted. If a colleague adds a late return or changes an amount afterward, the earlier sign-off no longer describes that set of instructions. Retain the reviewed version and identify the changed entries for another check. This is a control over the money being sent, not a reason to send every ordinary return back through management.</p>
    </section>

    <section id="read-the-result" aria-labelledby="read-the-result-title">
      <h2 id="read-the-result-title">A finished file is not twenty finished refunds</h2>
      <p>Use only the batch or bulk workflow supported for the actual account and software. Some businesses will have an approved file process; others will issue refunds through their store or individual transaction records. A gateway’s documentation does not establish that every merchant has the same upload feature or permissions.</p>
      <p>Cybersource’s offline file documentation separates file validation from transaction processing and provides response records for individual requests. Its Completed batch status means that processing the file has finished. It should not be read as proof that every customer’s bank has displayed the money.</p>
      <p>Match each submitted instruction to its returned payment reference and actual result. A file with one rejected request still leaves one customer’s remedy unresolved, even if every other request was accepted. A result that is pending or cannot be established belongs with a named person for follow-up, rather than disappearing when the batch is marked complete.</p>
      <p>The same distinction matters when a file appears twice. Cybersource documents a hold for duplicate files and tells merchants to follow the stated correction or support instructions. That is a file control. It does not decide whether two valid-looking entries inside a file concern the same customer return.</p>
      <p>A missing response is another reason to investigate, not to resend the entire file. Some instructions may already have succeeded. Cybersource’s refund recovery guidance requires checking an uncertain refund’s status before another request because repetition can return the money twice. Resolve the existing references and use the supported recovery procedure for the affected instructions.</p>
      <p>Keep the original file and its response together under the business’s approved access and retention controls. A later corrected file should be distinguishable from the first one. Someone answering the customer tomorrow needs to know which instruction was actually sent, not which version happens to be open on a colleague’s laptop.</p>
    </section>

    <section id="finish-the-customer-case" aria-labelledby="finish-the-customer-case-title">
      <h2 id="finish-the-customer-case-title">Bring the answer back to the customer’s case</h2>
      <p>Finance may work by submission date. Support works by customer. Reconnect the outcome to the individual return so both teams can give the same answer. Record the amount, currency, original transaction, refund reference and current status without copying full card details into a shared working file.</p>
      <p>The customer needs the verified status of their own refund. They do not need to hear that a file containing other instructions passed validation. If further action is needed, explain who is handling it and what the next update will establish. Our article on <Link href="/company/blog/card-payment-refunds" prefetch={false}>a refund the customer cannot find</Link> covers that conversation and the difference between processing and bank posting.</p>
      <p>For Trolleys merchants, <Link href="/services/refunds" prefetch={false}>refund support</Link> starts with the eligible action on the original payment. Trolleys, an Etail Depot service, can help clarify account and gateway records. Your store still owns the return decision and the accuracy of the instructions. Confirm the available workflow before planning a bulk run.</p>
      <p>When a total does not agree, <Link href="/services/reconciliation" prefetch={false}>compare the related merchant and gateway records</Link> by the actual transaction references. A request total, a completed refund total and a net account adjustment can differ for legitimate reasons. Their labels matter as much as their amounts.</p>
      <p>After a large run, review the exceptions before calling the campaign finished. Compare intended customer remedies with completed results, outstanding cases, rejected instructions, duplicate attempts and repeated contacts. Separate staff effort from time waiting for approval or a provider answer. Preserve an accountable next action for the remaining cases instead of clearing them to improve the completion percentage. Then choose a specific correction for the next run, such as checking original-payment references before file approval or assigning a backup for rejected requests. A faster upload is not a useful improvement if the same customers still need to ask what happened.</p>
      <p>The useful end of a refund run is an accountable result for every intended customer, including a clear next action for anything unresolved. Twenty rows and $800 are a starting check. They are not the outcome the business promised.</p>
    </section>
  </BlogArticlePage>;
}
