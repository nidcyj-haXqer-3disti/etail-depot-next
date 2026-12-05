import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { approvalRecordArticle } from "./approval-record-content";

export function ApprovalRecordPage() {
  return <BlogArticlePage article={approvalRecordArticle}>
    <p>When the employee who opened the merchant account leaves, routine questions can suddenly become difficult. A new product is ready, the developer wants to add another domain and finance asks which payout conditions apply.</p>
    <p>Everyone remembers that the account was approved. Nobody can find what the approval covered.</p>
    <p>An account’s operating history should not depend on one person’s inbox. The handoff after approval is the point to make that history usable.</p>

    <section id="the-operating-record" aria-labelledby="the-operating-record-title">
      <h2 id="the-operating-record-title">Keep the decision and the documents it relies on together.</h2>
    <p>The accepted Service Order, agreement, fee schedule and activation conditions answer questions that memory cannot reliably settle. Their versions and effective dates matter when a later amendment changes the arrangement. Without that history, the newest employee can mistake an old fee schedule for the current one or miss a condition that still applies.</p>
    <p>Record the approved legal business, trading names, websites, methods and account references. <Link href="/developers/getting-started#integration-access" prefetch={false}>Map each store to its merchant and gateway account</Link> where the arrangement uses separate identifiers. Staff need enough context to find the right order, notice or report without guessing from a familiar brand name.</p>
    <p>Keep the relevant scope and limits, any reserve notice and the contact route for account questions accessible to the people responsible for them. A welcome email can introduce the relationship without containing every governing condition. A screenshot of a successful payment proves even less about the agreement.</p>
    <p>The useful record connects a decision to its evidence. For a proposed store, a colleague should be able to find the relevant approved scope, see whether it was later amended and identify the unanswered question. A folder containing every email can still fail that test. Its volume says little about whether the business can distinguish a proposal, a condition and an accepted change.</p>
    </section>

    <section id="useful-without-overcollection" aria-labelledby="useful-without-overcollection-title">
      <h2 id="useful-without-overcollection-title">The operating handoff does not need everyone’s identity documents.</h2>
    <p>Separate everyday account information from restricted application evidence. A finance colleague may need the payout arrangement and relevant account reference without receiving an owner’s passport. A developer may need the authorized integration instructions without access to private financial statements.</p>
    <p>Keep credentials out of the handoff document. Use the approved access process and limit each person’s permissions to their role. The record can identify where an authorized copy is held without duplicating it into a general team folder.</p>
    <p>Set retention according to the applicable agreement, lawful obligations and actual purpose. Do not retain all identity and bank evidence indefinitely just because storage is cheap, and do not delete records that must still be preserved. Trolleys’ confidentiality terms require protected handling of retained information; account closure does not erase continuing obligations.</p>
    <p>Trolleys applicants can find the Agreement and Application PDF in <Link href="/resources/merchant-account-setup#application-submitted" prefetch={false}>Merchant Dashboard</Link>. Keep those documents connected to the activation conditions and later amendments. Back Office and the store’s separate Cybersource account serve the operating work after approval; their payment records do not replace the accepted agreement. A platform presenting account documents must also preserve the acceptance evidence required by its arrangement.</p>
    <p>The commercial value of this record appears when somebody proposes a change. A readable history lets the team ask a precise question about the new store or product instead of reopening the entire account story. The next person should inherit the reasoning and evidence needed to run the account, not merely access to an old inbox.</p>
    </section>
  </BlogArticlePage>;
}
