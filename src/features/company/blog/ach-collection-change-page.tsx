import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { achCollectionChangeArticle } from "./ach-collection-change-content";

export function AchCollectionChangePage() {
  return <BlogArticlePage article={achCollectionChangeArticle}>
    <p>The customer agrees to a bank debit when the order ships. Then a supplier misses its delivery date. Your team updates the order, sends a friendly apology and leaves the original payment instruction running.</p>
    <p>Nothing looked broken in the billing system. The problem was that the payment no longer followed the agreement.</p>
    <p>ACH collection sits between several records that can change independently: the order, the invoice, the customer’s permission and the instruction already sent to the provider. A useful process keeps those records in agreement before money moves.</p>

    <section id="invoice-is-not-instruction" aria-labelledby="invoice-is-not-instruction-title">
      <h2 id="invoice-is-not-instruction-title">An invoice edit is not a payment instruction</h2>
      <p>Editing an invoice can change the amount the business believes is due. It does not necessarily change the permission that allows the business to collect from a particular bank account. An employee who can correct an invoice should not have to guess whether the linked debit will change automatically.</p>
      <p>Start with the payment already in progress. Is the instruction a draft, scheduled locally, submitted to the provider or already processed? An invoice marked unpaid does not answer that question. Nor does a canceled local schedule prove that a submitted debit was stopped.</p>
      <p>Give one person responsibility for connecting the change to the payment result. Otherwise sales may promise a later collection while finance assumes the original date remains valid, and support will inherit both explanations after the customer complains.</p>
      <p>The practical review is specific: identify the accepted terms, identify the proposed change, then check whether the existing permission covers it and which notice or new authorization the provider requires. If the answer is unclear, resolve it before initiating the revised collection.</p>
    </section>

    <section id="which-date" aria-labelledby="which-date-title">
      <h2 id="which-date-title">Which date did the customer agree to?</h2>
      <p>Invoice due date, scheduled collection date and merchant funding date serve different purposes. If the customer was told that collection would follow shipment, moving the due date in your accounting software does not settle what should happen when shipment is delayed.</p>
      <p>Use the terms of the authorization and the provider’s scheduling rules to determine the permitted instruction. Banking calendars and processing cutoffs can affect timing; they should not become an excuse to collect earlier than the arrangement allows.</p>
      <p>When a date changes, explain what the customer should expect in the same terms they used to approve the payment. Avoid promising the exact moment a debit will appear in their bank account unless the provider supports that promise. Tell them what your business has scheduled and distinguish it from a payment that has already been submitted.</p>
      <p>Ask the provider which advance notice requirements apply to the particular change. Do not borrow a timing rule from a recurring consumer example and assume it governs every single payment, business account or collection channel.</p>
    </section>

    <section id="a-different-amount" aria-labelledby="a-different-amount-title">
      <h2 id="a-different-amount-title">A different amount needs a reason and authority</h2>
      <p>A customer who approves a replacement part has agreed to buy that part. That conversation may still leave the payment arrangement unresolved. Will the business add it to an existing debit, collect it separately or wait for another instruction?</p>
      <p>A fixed amount and a calculation method are different forms of permission. A genuinely agreed variable arrangement may accommodate a changing bill, subject to its terms and applicable notices. An open amount field in the merchant portal does not turn a fixed authorization into one.</p>
      <p>For covered consumer preauthorized transfers that vary in amount, Regulation E generally requires written notice of the amount and date at least 10 days before the transfer. It permits a properly disclosed arrangement for notices outside an agreed range or difference. This is a recurring consumer transfer rule, not a universal deadline for every ACH debit.</p>
      <p>Our <Link href="/company/blog/how-recurring-ach-payments-work" prefetch={false}>recurring ACH article</Link> explains that setting. For a single collection, check the existing authorization and obtain the required revised permission before charging a different amount. Do not assume a smaller debit is automatically within scope either; the agreed arrangement still matters.</p>
      <p>Preserve the reason for the change beside the payment record. A corrected quantity, canceled item or additional service should be understandable later without someone reconstructing the sale from memory.</p>
    </section>

    <section id="permission-withdrawn" aria-labelledby="permission-withdrawn-title">
      <h2 id="permission-withdrawn-title">When the customer says to stop</h2>
      <p>“Please do not take that payment” needs to reach the person or system able to act. A message left in a sales inbox is not an effective control if the scheduled collection continues elsewhere.</p>
      <p>Record when the request arrived and which payment or ongoing authorization it concerns. Follow the supported revocation process and check any instruction already submitted. For a future collection, do not initiate it outside the permission that remains. For an instruction already in progress, obtain the provider’s actual status and available next action before promising that it has been canceled.</p>
      <p>Do not treat an ordinary customer correction as permission to manipulate an ACH reversal. Stop, return and refund processes have different purposes and conditions. The provider should identify the permitted remedy for the actual transaction.</p>
      <p>The CFPB distinguishes stopping automatic payment permission from canceling an underlying contract or debt. That distinction should make the conversation clearer, not harder. If an invoice remains due, agree on an appropriate payment method without continuing to use withdrawn permission.</p>
      <p>If the customer also says the debit was unauthorized, preserve their report and use the provider’s investigation process. A failed or returned collection should not automatically trigger another attempt. Our <Link href="/company/blog/ach-rejection-codes" prefetch={false}>ACH failure article</Link> explains why the reason matters.</p>
    </section>

    <section id="close-the-loop" aria-labelledby="close-the-loop-title">
      <h2 id="close-the-loop-title">Close the loop with one accurate account</h2>
      <p>The customer needs an answer that matches the records: what was stopped, what has already happened, what remains uncertain and what will happen next. “We updated your invoice” is not enough if the original bank debit is still being investigated.</p>
      <p>Keep the old and revised permission, relevant notices and provider references linked to the affected collection. Do not overwrite the earlier terms just to make the current invoice and authorization appear identical. The sequence explains why the business acted as it did.</p>
      <p>For a Trolleys merchant, confirm the supported change and cancellation process with the implementation or support team for the approved <Link href="/services/ach-payments" prefetch={false}>ACH setup</Link>. The useful question is what can be done at this payment’s present stage, not which controls happen to be visible on a screen.</p>
      <p>A change is finished when the order, permission and payment result tell the same story. Until then, the business still has work to do, even if the invoice looks correct.</p>
    </section>
  </BlogArticlePage>;
}
