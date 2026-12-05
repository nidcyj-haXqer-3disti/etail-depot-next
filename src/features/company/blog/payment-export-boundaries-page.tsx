import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { paymentExportBoundariesArticle } from "./payment-export-boundaries-content";

export function PaymentExportBoundariesPage() {
  return <BlogArticlePage article={paymentExportBoundariesArticle}>
    <p>The bookkeeper needs to explain a difference in last month’s payment totals. A colleague downloads the full customer report, attaches it to an email and copies two people who might help. The discrepancy concerns six transactions. The attachment contains a year of purchases.</p>
    <p>Inside the dashboard, access had an owner and a purpose. The downloaded file now has a different audience, a different storage location and no obvious end to its life.</p>
    <p>An export is useful because information can leave the original system. That is also the reason the decision needs more care than confirming that someone can sign in.</p>

    <section id="give-the-file-a-purpose" aria-labelledby="give-the-file-a-purpose-title">
      <h2 id="give-the-file-a-purpose-title">Give the file a job before choosing its columns</h2>
      <p>Start with the question the recipient must answer. Explaining a payout difference may require transaction references, dates, amounts, currency and relevant adjustments. It does not automatically require every customer’s contact information or internal risk notes. A sales comparison may need grouped totals instead of individual purchase histories.</p>
      <p>Choose the relevant business, period and records, then the fields that make those records understandable. Removing every reference can make a report impossible to reconcile. Keeping every field can disclose information that contributes nothing to the question. The useful boundary preserves the explanation while limiting what travels with it.</p>
      <p>Review the actual supported export with suitable test information before making it a routine handoff. Establish what its columns mean and what is included in additional sheets or attachments. A familiar report name does not establish that the current download contains the same fields as last month.</p>
      <p>The FTC recommends limiting retained personal information to legitimate business needs and limiting access to the work people perform. Apply that principle to the file as well as the account. Where the software cannot produce the narrower report you need, arrange an approved preparation process rather than circulating a broad export and asking recipients to ignore most of it.</p>
      <p>Keep the required source record and its report definitions under controlled access. A smaller disclosure copy should remain traceable to that source without becoming a silent replacement for it. Our <Link href="/company/blog/transaction-details-reports" prefetch={false}>transaction report article</Link> explains why references and the meaning of each row must survive the analysis.</p>
    </section>

    <section id="decide-who-receives-it" aria-labelledby="decide-who-receives-it-title">
      <h2 id="decide-who-receives-it-title">A familiar recipient can still be the wrong recipient</h2>
      <p>A firm that handles one store’s books may not be authorized to receive another company’s customer records. A shared brand or common owner does not settle that question. Confirm the recipient, the business they represent and the assignment before granting access to the file.</p>
      <p>Use the company’s approved storage and transfer process. Check the people who can actually open the file, including anyone inheriting access through a folder or distribution list. If a sharing tool supports expiry or restrictions, verify their effect. Ending access to a link should not be treated as proof that a downloaded copy disappeared.</p>
      <p>Agree how the recipient will protect the information, whether anyone else will receive it and what happens when the work ends. The FTC’s contractor guidance recommends written security expectations and checking that providers follow them. An existing commercial relationship does not make those questions unnecessary.</p>
      <p>For a Trolleys merchant, select the intended MID in Back Office and match it to the store’s Cybersource account before preparing an export. The <Link href="/developers/developer-tools#account-records" prefetch={false}>account record guide</Link> distinguishes those views and their reporting periods. A bookkeeper’s access to one assigned store does not establish permission to receive every store’s records. Once a file leaves those portals, your business must control its new recipients and storage.</p>
    </section>

    <section id="fraud-concerns-do-not-travel-alone" aria-labelledby="fraud-concerns-do-not-travel-alone-title">
      <h2 id="fraud-concerns-do-not-travel-alone-title">Fraud concerns need context before they travel</h2>
      <p>Now consider a different request. Another business believes it has seen the same suspicious buyer and asks for your order history. The wish to prevent another loss is understandable. Sending a customer dossier is still a separate disclosure decision.</p>
      <p>Identify what the recipient needs to establish and whether an authorized reporting route can address it with less information. A pattern described without customer identifiers may be enough for an initial discussion. When identifiable records are genuinely needed, have the responsible privacy or legal adviser review the proposed purpose, recipient, applicable rules, agreements and customer notices before disclosure. A label such as “fraud prevention” should not stand in for that review.</p>
      <p>Preserve the distinction between an alert, an allegation and an established outcome. A declined payment is not proof of a stolen card. A dispute may concern delivery rather than fraud. Sharing those events as a list of dishonest customers can spread an error farther than the original order. The <Link href="/company/blog/fraud-detection-data-analytics" prefetch={false}>fraud analysis article</Link> explains why the underlying decision and later evidence matter.</p>
      <p>Keep the source, date, unresolved questions and permitted use with any approved disclosure. Decide who will correct the recipient if the finding changes. A list copied without context can continue influencing decisions after your own team has cleared the customer.</p>
      <p>Check what the business has told customers as well as how it secures the transfer. The FTC’s privacy guidance emphasizes honoring privacy promises. A secure channel does not answer whether this particular disclosure fits those promises or the rules that apply.</p>
    </section>

    <section id="finish-the-export-task" aria-labelledby="finish-the-export-task-title">
      <h2 id="finish-the-export-task-title">Finish the file’s work as deliberately as you began it</h2>
      <p>Keep a record of the approved purpose, recipient, scope and storage location, with the person responsible for reviewing retention. Apply the business’s retention and preservation requirements to the source records and working copies separately. An accounting record may still be needed when an emailed analysis copy has finished its job.</p>
      <p>If a file goes to the wrong person, report it promptly through the security procedure. Record what was sent and where, and follow the response team’s instructions. Asking the recipient to delete an attachment is a useful action only within that response; it is not evidence that every copy is gone.</p>
      <p>The six questioned transactions should end with an explanation someone can use. They should not leave a year of customer information scattered across inboxes. A well chosen export gives the next person enough to do the work and gives the business a clear account of where the information went.</p>
    </section>
  </BlogArticlePage>;
}
