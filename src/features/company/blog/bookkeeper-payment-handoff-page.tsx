import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { bookkeeperPaymentHandoffArticle } from "./bookkeeper-payment-handoff-content";

export function BookkeeperPaymentHandoffPage() {
  return <BlogArticlePage article={bookkeeperPaymentHandoffArticle}>
    <p>Last month’s workbook is in the shared folder. The totals agree. The person who prepared it has left, and the new bookkeeper is trying to explain one adjustment.</p>
    <p>A cell says “checked with support.” There is no case reference, no saved reply and no indication of which report was checked. Work that appeared finished has become a fresh investigation.</p>
    <p>The expensive part of changing bookkeepers can be discovering how much of the business’s payment history lived in one person’s memory. The handoff should leave the next person able to use the completed work and continue what remains open.</p>

    <section id="reproduce-the-close" aria-labelledby="reproduce-the-close-title">
      <h2 id="reproduce-the-close-title">Start with a close the new person can follow</h2>
      <p>Choose one recently accepted reporting period before the outgoing person leaves. Ask the incoming person to explain it using the records the business intends to retain. They should be able to identify the business and merchant accounts, find the source exports and see how those records support the final comparison.</p>
      <p>The period’s package should preserve the original reports, their filters and generation dates, the working calculation, approved corrections and outstanding items. Keep the accepted version identifiable. A later download can contain a correction or use a different reporting definition; its existence does not explain which evidence supported the earlier close.</p>
      <p>The IRS describes supporting documents as the evidence behind entries in a business’s books and recommends keeping them orderly and safe. For the handoff, the practical question is whether the next person can follow that evidence from a total to the relevant payment, refund, fee or adjustment.</p>
      <p>Start with one ordinary payment and one exception. Can the new bookkeeper find the original record, understand what was changed and locate the approval? If the answer requires an old employee’s personal inbox or an explanation that was never written down, record the gap while someone can still explain it.</p>
      <p>For a Trolleys merchant, include the mapping between the business or DBA, merchant account and corresponding gateway account. The <Link href="/developers/developer-tools#account-records" prefetch={false}>Back Office Operations Portal and Cybersource Business Center</Link> supply different records. Ask the incoming bookkeeper to select the intended MID in Back Office, find the corresponding Cybersource record and match one payment reference across both. Then identify the funding record and the separate bank receipt used in the close. Access to one familiar dashboard does not establish access to all the evidence.</p>
    </section>

    <section id="transfer-the-open-work" aria-labelledby="transfer-the-open-work-title">
      <h2 id="transfer-the-open-work-title">Leave unfinished work with a person</h2>
      <p>A note such as “payout short, awaiting support” tells the next employee very little. Which account, reporting period and payout? How large is the unexplained amount? Which deductions have already been established? What was support asked to supply?</p>
      <p>A usable note connects the specific references and questioned amount to the evidence already checked. It distinguishes a supported timing difference from an unexplained one. It also identifies the missing fact, the person following it up and the date of the next review. That lets the incoming bookkeeper continue the question instead of asking it again.</p>
      <p>Missing reports belong in that open work too. Name the record, who holds it, who will request it and when the business will follow up if it has not arrived. An internal target is a reminder to act, not a promise that the provider will supply a record by then. If the gap prevents a balance being supported, keep that limitation visible when the work is handed over.</p>
      <p>The new person should explicitly accept responsibility for the remaining items. Preserve their original dates and previous requests. Changing the employee responsible should not make an old unexplained payment look newly discovered or turn a pending correction into a completed one.</p>
      <p>Record the handoff’s boundary: the last period accepted, any areas still awaiting review and who can authorize corrections. The <Link href="/company/blog/accounting-reconciliation" prefetch={false}>accounting reconciliation article</Link> explains how later evidence and approved corrections can change a completed comparison. The incoming bookkeeper should inherit that history rather than silently replacing it with a cleaner spreadsheet.</p>
    </section>

    <section id="keep-company-control" aria-labelledby="keep-company-control-title">
      <h2 id="keep-company-control-title">Keep access under company control</h2>
      <p>Ask what the new person actually needs to do: view particular accounts, retrieve reports, investigate references or approve an accounting correction. Use the account provider’s supported access process and confirm the required records are visible. Reading payment activity does not automatically require authority to issue refunds, change funding details or administer other users.</p>
      <p>For an outside bookkeeper who stays with the business, revisit the arrangement when stores, staff or duties change. Check which businesses and accounts are visible, whether access is limited to the records the assignment requires and where exports may be retained. Establish who at the bookkeeping firm uses the access and whether replacement staff require separate authorization. A contract renewal does not by itself review live permissions. Keep a named company approver, record the next review and confirm what ends the access.</p>
      <p>Keep the company’s account ownership and recovery contacts under its control. The incoming person should use their own authorized access. A workbook containing the previous employee’s password is a problem to resolve through the proper process, not a workable handoff.</p>
      <p>Transfer the required records through the company’s approved storage and sharing arrangements. Limit customer details to the purpose, keep credentials and full card details out of the package, and check who can open it. The FTC recommends restricting personal information and access to business needs. Required records still need appropriate retention; changing staff does not justify either keeping everything indefinitely or deleting the history.</p>
      <p>Confirm replacement access and arrange removal of the outgoing person’s permissions when no longer needed, following the company’s security process. Do not leave broad access active merely because someone might have a question later. If a departure has already happened, use authorized recovery and support channels instead of trying to continue under the former employee’s identity.</p>
      <p>Trolleys can help with questions about the merchant account and available payment records. Your finance team remains responsible for the books, accounting decisions and the handoff itself. The business should leave this transition able to explain its last completed period and name who owns the next unresolved question.</p>
    </section>
  </BlogArticlePage>;
}
