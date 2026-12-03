import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { receiptEmailDataArticle } from "./receipt-email-data-content";

export function ReceiptEmailDataPage() {
  return <BlogArticlePage article={receiptEmailDataArticle}>
    <p>The buyer needs a receipt for expenses. Your team can send the customer document or take the quicker route and forward the payment record already open on screen.</p>
    <p>Both show the amount. Only one was designed to leave the business.</p>
    <p>An internal record may combine billing details, staff notes, risk results and links that let an authorized employee work on the transaction. The buyer did not ask for all of that. They asked for a document that explains what they bought and what they paid. A polished email can still be the wrong document if its template simply prints every available field.</p>

    <section id="recognize-the-purchase" aria-labelledby="recognize-the-purchase-title">
      <h2 id="recognize-the-purchase-title">Give the buyer a record they can recognize</h2>
      <p>Begin with the seller, purchase reference, date, amount, currency and confirmed payment status. Show the relevant purchase detail and any required receipt or tax information. A deposit should be identifiable as a deposit. An acknowledgment of an order still awaiting payment should not tell the buyer that payment is complete.</p>
      <p>Where several brands belong to the same company, use the correct store identity and a support route that can find its order. The business name familiar to the customer may differ from the legal company name. Make the relationship understandable where needed rather than sending every brand’s receipt from an unexplained account label. The <Link href="/company/blog/invoice-vs-receipt" prefetch={false}>invoice and receipt article</Link> explains how the underlying documents serve different purposes.</p>
      <p>Use the payment provider’s permitted limited payment-method details when they help the buyer recognize the purchase. Do not turn a customer email into a copy of full card data, security codes or integration credentials. PCI SSC distinguishes hiding digits on a display from removing them from stored data. A masked preview therefore does not establish what a template, attachment or export contains. Security codes must not be retained after authorization for a later purchase.</p>
      <p>Receipt design also has a payment-rules layer. Visa distinguishes receipts supplied on request from transactions where delivery is required, including specified merchant-initiated charges. Required fields and delivery formats depend on the transaction. Have the provider validate the actual template and flow; a tax invoice or branded order email is not automatically a compliant payment receipt.</p>
      <p>For electronic receipts, check more than the visible fields. Visa’s rules address receipt access, failed delivery and the use of contact information collected for that purpose. Receipt contact details must not be reused for another purpose without express consent. Keep that boundary visible when connecting receipt emails to marketing systems.</p>
      <p>The FTC recommends keeping personal information tied to a legitimate business need. That is a useful question for each extra receipt field: what will this help the recipient do? Internal review notes rarely help someone file an expense. A full account profile is not required merely because the email system can insert one.</p>
    </section>

    <section id="template-and-destination" aria-labelledby="template-and-destination-title">
      <h2 id="template-and-destination-title">The template and the destination are separate decisions</h2>
      <p>A careful template can still go to the wrong address. A shared company inbox, an old customer email and an address entered for a gift delivery are not interchangeable destinations. Use the verified contact and approved receipt process for the purchase. When someone asks to change the recipient, establish their authority through the business’s support procedure before exposing the order to a new person.</p>
      <p>Keep resending a receipt separate from changing a customer’s account contact. One request should not quietly change where future messages go. Nor should a refund confirmation copy an unrelated recipient just because they appeared in an earlier conversation.</p>
      <p>Before using a revised template, review an actual test email and every attachment with suitable test data. Check the subject, preview text, mobile display, line items and links. A narrow phone screen can hide a duplicate field or make the amount hard to connect to its label. Check what is sent, not just the editor’s preview.</p>
      <p>A screenshot of the provider dashboard is a poor replacement for a customer receipt. It can include other transactions and controls intended for staff. If the required customer document is unavailable, establish the supported alternative rather than forward an internal view.</p>
    </section>

    <section id="after-the-email-leaves" aria-labelledby="after-the-email-leaves-title">
      <h2 id="after-the-email-leaves-title">The receipt keeps traveling after you send it</h2>
      <p>Customers forward receipts to bookkeepers, employers and family members. A message that made sense inside your account system now has readers who cannot see its context. The safer document is also often the clearer one: it identifies the purchase without requiring access to the customer’s wider account.</p>
      <p>If the email links to a receipt, use the provider’s supported customer-facing route and its intended access controls. Do not expose an administrative URL or assume that a link is private merely because it is long. Review the handling of copies, delivery records and customer information with the team operating the email service.</p>
      <p>For Trolleys merchants, agree which store or gateway system sends each customer message during checkout setup. Two systems sending different confirmations can make one purchase look like two. Our <Link href="/developers/testing" prefetch={false}>checkout testing guidance</Link> helps the web team connect the customer experience to the confirmed payment result. Available receipt features and settings depend on the approved account and integration.</p>
      <p>The buyer should finish reading with a recognizable purchase and a way to ask for help. Everything else in the email should have earned its place.</p>
    </section>
  </BlogArticlePage>;
}
