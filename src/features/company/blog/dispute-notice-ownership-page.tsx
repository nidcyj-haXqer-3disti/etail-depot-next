import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { disputeNoticeOwnershipArticle } from "./dispute-notice-ownership-content";

export function DisputeNoticeOwnershipPage() {
  return <BlogArticlePage article={disputeNoticeOwnershipArticle}>
    <p>The employee who normally answers chargebacks is away. A notice reaches the shared inbox. Someone opens it and forwards it to finance. Finance asks the warehouse for a delivery record. By the next morning, three people have read the message and nobody has accepted responsibility for the response.</p>
    <p>Distributing a notice is different from handing over a case. The replacement needs the authority, records and time to finish the next action.</p>

    <section id="someone-accepts-the-case" aria-labelledby="someone-accepts-the-case-title">
      <h2 id="someone-accepts-the-case-title">A shared inbox still needs a person</h2>
      <p>Before planned leave, walk through the open cases with the colleague taking over. Include notices still awaiting a decision, responses being prepared and submitted cases that may receive another request. Identify who will review new notices during the absence. An empty unread folder says little about whether those jobs have owners.</p>
      <p>Ask the replacement to open a case through their own authorized access and find its records and submission route. For a Trolleys account, that begins with the intended MID in the Back Office Operations Portal. Confirm that the replacement can see that account’s case, rather than only another store under the same company. If another employee must approve a decision or submit the response, arrange that person’s availability too. Naming a backup helps only when they can move the work forward.</p>
      <p>If the absence is unexpected, start with the company’s authorized account contact and recovery arrangements. Use the provider’s supported process to establish access. Sharing the absent employee’s password or verification code would create another problem without resolving who is accountable for the decision.</p>
      <p>The replacement should explicitly accept the case and its outstanding requests. “Forwarded to warehouse” leaves them guessing. Name the record expected, who is obtaining it and when to follow up.</p>
      <p>First establish what the notice requires. An ordinary customer complaint, an inquiry for information and a chargeback are different events. Stripe, for example, describes inquiries as a preliminary stage and requires a new response if one becomes a chargeback. Confirm the stage and available action for this account instead of treating an earlier reply as the answer to every later notice.</p>
    </section>

    <section id="agree-on-the-clock" aria-labelledby="agree-on-the-clock-title">
      <h2 id="agree-on-the-clock-title">Write down the deadline both offices mean</h2>
      <p>“Due Friday” is a poor handoff between people in different time zones. Preserve the original instruction, including its date, stated time and zone. Record the equivalent time for the colleague doing the work. If the notice gives only a date, ask the responsible provider what cutoff applies rather than supplying your own end of day.</p>
      <p>For illustration, Friday at 17:00 with an offset of UTC+00:00 is Saturday at 02:00 with an offset of UTC+09:00. Waiting until Saturday’s office opens in the second location would already be late. Use the offset applicable on the actual date when converting a named zone; a previous case’s conversion may not survive a daylight saving change.</p>
      <p>Also establish what must happen by that time. Cybersource defines its response date as the date for submission to the chargeback processor so there is time for representment. That is different from the day an employee hopes to finish collecting documents. The case instructions control the merchant’s submission, not a longer network timetable found elsewhere.</p>
      <p>Work back from the confirmed cutoff through obtaining the records, making the decision, reviewing the response and submitting it. Check colleagues’ and support availability. A case due after a holiday may need attention before it if those people will be unreachable.</p>
      <p>An internal completion target leaves room for problems. Moving it does not change the provider’s deadline. Record who confirmed an unclear instruction and retain that answer with the notice for the next person.</p>
    </section>

    <section id="missing-documents" aria-labelledby="missing-documents-title">
      <h2 id="missing-documents-title">An incomplete notice needs an active question</h2>
      <p>The replacement finds a reason code but cannot find the customer’s explanation. That matters: a delivery dispute might concern the entire order, a missing item or a delivery the customer says went to the wrong place. Sending a generic dispatch receipt before understanding the claim could answer the wrong question.</p>
      <p>Find out whether additional claim documents exist and whether the authorized user can retrieve them. Cybersource’s reporting fields distinguish the issuer’s message from an indicator of associated documents. Stripe likewise makes claim documents available when the issuer has supplied them. Neither example establishes that every case or every provider has the same attachment.</p>
      <p>A useful support request identifies the merchant account, case and response deadline. State which document or part of the claim is missing, explain what is already visible and ask where the available material can be obtained. Name an unreadable file or access problem specifically.</p>
      <p>Ask what action remains available if the material cannot be obtained in time. Do not assume that requesting documents extends the deadline. Keep the case active while the question is being answered, preserve the request and its reference, and prepare the relevant records already available without inventing the missing facts.</p>
      <p>For a Trolleys merchant, bring that specific question to <Link href="/company/contact#account-support" prefetch={false}>account support</Link> through the requested channel. Our <Link href="/services/disputes" prefetch={false}>dispute service</Link> connects the claim, original payment and supporting records. Your team supplies the facts of the sale; the available response and outcome follow the account terms and applicable process.</p>
    </section>

    <section id="keep-the-work-visible" aria-labelledby="keep-the-work-visible-title">
      <h2 id="keep-the-work-visible-title">The next review cannot be the only way a case moves</h2>
      <p>Compare new notices with the open case list during the daily review. Keep the case reference and account beside its stage, actual deadline, owner, missing item and next action. Preserve when the notice first arrived so reassignment does not make an old case look new.</p>
      <p>Some cases cannot wait for tomorrow’s meeting. An approaching cutoff, no authorized submitter or a missing document may leave too little time for the remaining work. Raise that obstacle with the responsible person or provider as soon as it threatens a timely response.</p>
      <p>Confirm the formal submission and retain its record before treating the response as sent. A support ticket or saved draft may still be unfinished work. Our article on <Link href="/company/blog/chargeback-representment" prefetch={false}>chargeback representment</Link> follows that distinction through the case outcome.</p>
      <p>Before a busy period, rehearse the handoff with a redacted closed case or a clearly fictional notice. Ask the backup to identify the account, locate the required records, explain the deadline and name who would approve and submit the response. Stop before any live case action; an exercise must not send evidence or change a real dispute. Record where the work stalled, fix that access or ownership gap and repeat the affected step. A completed contact list is less useful than knowing the replacement can actually follow it.</p>
      <p>When the employee returns, hand back the decisions made, responses submitted and questions still waiting, with the next person responsible. Cover has worked when a colleague can be away without the business losing track of the case.</p>
    </section>
  </BlogArticlePage>;
}
