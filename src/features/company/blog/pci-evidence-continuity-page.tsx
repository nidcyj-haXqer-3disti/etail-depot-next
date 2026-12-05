import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { pciEvidenceContinuityArticle } from "./pci-evidence-continuity-content";

export function PciEvidenceContinuityPage() {
  return <BlogArticlePage article={pciEvidenceContinuityArticle}>
    <p>The person who handled last year’s PCI review has left. There is a folder named “Compliance” and an invoice showing that the work was paid for. The current manager opens the folder and finds three reports, two versions of a questionnaire and a screenshot with no visible store name.</p>
    <p>Some of the work may have been done properly. The manager cannot yet tell which records belong to the current payment setup, what remains outstanding or when the next action is due.</p>
    <p>This is an avoidable operating cost. The business paid once to do the work and now has to spend time reconstructing it. Useful PCI records should let the next authorized person continue the work without interviewing everyone who used to be involved.</p>

    <section id="evidence-with-context" aria-labelledby="evidence-with-context-title">
      <h2 id="evidence-with-context-title">Keep the result attached to the work</h2>
      <p>A document becomes more useful when someone can explain the question it answers. Which environment was assessed? What period or activity does the evidence cover? Who produced it, and what remains unresolved? A filename such as “final approved” cannot carry all of that context.</p>
      <p>PCI SSC’s guidance on maintaining compliance recommends collecting and checking evidence when the activity occurs. That allows a missing or inadequate record to be corrected while the relevant people and systems are still available. It is more reliable than rebuilding the history shortly before an assessment.</p>
      <p>For a merchant, the practical unit is the piece of work and its outcome. A scan finding belongs with its remediation and verification. A staff access review belongs with the accounts actually reviewed and the resulting changes. A provider document belongs with the service and responsibility it supports. A paid invoice can establish a purchase without establishing any of those results.</p>
      <p>Do not tidy away the unresolved part. If a supplier has not supplied the requested evidence, record that dependency, its owner and the next action. A folder can look complete because uncomfortable gaps were omitted. The business needs to see them before they become a missed obligation.</p>
      <p>Keep originals protected and control who can read or change them. Evidence can contain infrastructure details and personal information; it should not become an unrestricted shared drive. Agree appropriate retention and sharing arrangements with the responsible team. Do not add payment credentials to make a record appear more convincing.</p>
      <p>Our <Link href="/company/blog/how-pci-attestation-of-compliance-works" prefetch={false}>PCI attestation article</Link> explains why the provider’s assessed service and the merchant’s actual payment flow have to match. Keep that explanation alongside the document so a later employee does not have to infer it from the supplier’s name.</p>
    </section>

    <section id="several-stores-one-view" aria-labelledby="several-stores-one-view-title">
      <h2 id="several-stores-one-view-title">Several stores need one reliable view of the work</h2>
      <p>A common brand can hide different payment arrangements. One store may use a hosted checkout, another a different integration, and a physical location a separately supported terminal setup. They should not all be marked complete because one account received a passing result.</p>
      <p>Maintain a view that connects each legal merchant, location or website and payment channel to its applicable assessment scope. Establish the required submissions and due dates with the acquirer or organization managing the compliance program. Do not assume one MID always means one assessment, or that one company name means every location shares the same evidence.</p>
      <p>Then connect each obligation to a responsible person, a substitute and the record that will show completion. Shared work can reference common evidence where it genuinely covers those stores. A store with a different host or payment flow needs its own explanation rather than a copy of the first store’s answer.</p>
      <p>The schedule should include the work leading to a submission. A scan booked on its due date leaves no practical room for a finding that needs another supplier’s repair. Start early enough to resolve dependencies and verify results within the applicable period. Changing an internal reminder does not extend an external requirement.</p>
      <p>Also keep changes visible between assessments. PCI SSC identifies changes to payment data flows, supporting infrastructure and relevant service providers among the matters to evaluate for significant change. A new web host or integration therefore deserves review when introduced, not simply a note for next year’s questionnaire.</p>
      <p>Update the description of the arrangement and determine what checks and evidence the change requires. Preserve the earlier record as history rather than overwriting it to make the new setup appear to have existed throughout the period. An accurate account of a change is more useful than a perfectly uniform folder.</p>
      <p>For Trolleys merchants with separately approved DBAs, keep each website, DBA, processing MID and assigned gateway account together in the evidence record. The <Link href="/developers/getting-started#integration-access" prefetch={false}>store and account guide</Link> explains that pairing. An authorized user may select several assigned MIDs in Back Office, but that access does not establish one assessment scope for all of them. Our <Link href="/company/legal/security-policy#scope" prefetch={false}>security policy</Link> keeps responsibility with the party controlling the relevant systems.</p>
    </section>

    <section id="cost-of-completing-the-work" aria-labelledby="cost-of-completing-the-work-title">
      <h2 id="cost-of-completing-the-work-title">Budget for the result behind the document</h2>
      <p>The assessment quote may be easy to compare. The work needed to support it is less visible. The business may need developer time, a host’s assistance, replacement of unsupported software, staff training or a rescan. Which costs apply depends on its environment and the services it has already purchased.</p>
      <p>Ask what the quoted engagement actually includes. Does someone only identify the issue, or also correct it? Who verifies completion? Is another visit, scan or review a separate charge? Are the merchant’s own staff expected to gather evidence and coordinate suppliers? Compare those answers over the same scope before comparing totals.</p>
      <p>Routine work needs time in the budget too. Someone must maintain the account and system records, follow up on gaps and check whether changes invalidate earlier assumptions. Assigning that work to an already busy employee without allocating time does not make it free. It merely hides the cost until a deadline makes it urgent.</p>
      <p>A charge labeled PCI support or compliance does not establish that every control has been implemented. Read the purchased service and account terms. Trolleys merchants should ask about their specific documentation and support arrangement; neither this article nor a provider’s general compliance statement promises an included assessor, scanning service or unlimited remediation.</p>
      <p>The aim is to avoid paying repeatedly for uncertainty. A maintained record lets the new manager identify what is current, what is due and who owns the next action. The business can spend its next hour fixing the actual gap instead of searching an old inbox for a reassuring attachment.</p>
    </section>
  </BlogArticlePage>;
}
