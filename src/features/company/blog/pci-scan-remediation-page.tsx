import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { pciScanRemediationArticle } from "./pci-scan-remediation-content";

export function PciScanRemediationPage() {
  return <BlogArticlePage article={pciScanRemediationArticle}>
    <p>The business paid for a PCI scan. The report arrived with a failing result. The person who bought the scan can download it, but cannot change the web server. The developer can change the application, but says the finding belongs to the host. The host wants a more specific ticket.</p>
    <p>Meanwhile, the reminder asking for compliance evidence keeps arriving.</p>
    <p>The next useful purchase may be time from someone authorized to fix the affected system. Another report cannot do that work. Before paying for another service or forwarding the same PDF again, establish which question the test answered and who can act on the result.</p>

    <section id="understand-the-test" aria-labelledby="understand-the-test-title">
      <h2 id="understand-the-test-title">The word “tested” leaves too much unsaid</h2>
      <p>A vulnerability scan looks for security weaknesses in the systems within its scope. A penetration test goes further by examining whether weaknesses can be used to overcome defenses. PCI SSC distinguishes those activities. A successful result from one does not replace a different test required for the actual environment.</p>
      <p>Even the supplier’s qualification needs a closer look. An Approved Scanning Vendor, or ASV, may sell several products. When the requirement calls for an ASV external scan, confirm that the purchased service uses its approved scan solution. A general website health report from the same company is not automatically the required evidence.</p>
      <p>Read the scope before interpreting the result. Which store, systems and environment were examined? A report for an old domain or a test installation cannot simply be renamed for the live store. Equally, do not add a provider’s infrastructure to a testing job without its authorization. Security testing needs an agreed boundary, including the arrangements for systems operated by other companies.</p>
      <p>The merchant does not need to direct exploitation techniques. It needs an intelligible engagement: what the qualified team will examine, what permission it has, how disruption will be handled and what result the business will receive. The supplier should explain whether remediation advice and verification are included or separate work.</p>
      <p>Confirm the required testing and reporting with the organization managing your compliance program. For Trolleys merchants, identify the account and payment connection when <Link href="/company/contact#payment-review" prefetch={false}>asking for the relevant compliance contact</Link>. Account approval and a successful customer payment do not establish that every security assessment has been completed.</p>
    </section>

    <section id="give-the-finding-an-owner" aria-labelledby="give-the-finding-an-owner-title">
      <h2 id="give-the-finding-an-owner-title">A finding needs someone who can change the system</h2>
      <p>Start with the report’s affected system and finding, then connect it to the team with responsibility and access. A host may own the underlying server while the merchant’s developer owns the application. “The website” is too broad an assignment when those teams have different controls.</p>
      <p>Ask the ASV to explain an unclear or disputed finding and what evidence it needs to review it. If the team believes the result is a false positive, provide a supported explanation through that process. Deleting a row from the merchant’s copy or deciding internally that a finding is harmless does not change the ASV’s result.</p>
      <p>For confirmed issues, the work is a repair followed by verification. PCI SSC’s merchant scan guidance calls for remediation and rescanning, including coordination with a hosting provider where it is responsible. A message saying a patch was installed is useful progress; it is not the same record as a rescan confirming the issue has been addressed.</p>
      <p>Business timing still matters. Tell the authorized technical team about checkout dependencies and planned selling periods so it can manage the change responsibly. That conversation should identify a safe way to act promptly, not become a reason to leave an exposure unattended until the next convenient season.</p>
      <p>Keep the original finding, the change record and the verification together. A later scan can identify a new vulnerability even after an earlier one was fixed. PCI SSC explains that a collection of scans can demonstrate the required remediation cycle in that situation. It also makes clear that incomplete scans, poor scheduling and repeatedly unresolved findings do not meet the requirement.</p>
      <p>A passing scan is evidence about that scan. It does not establish the merchant’s entire PCI DSS compliance, certify every integration or promise that a breach cannot occur. Keep the other applicable controls and validation work visible after the scan result changes.</p>
    </section>

    <section id="exceptions-need-substance" aria-labelledby="exceptions-need-substance-title">
      <h2 id="exceptions-need-substance-title">An exception needs more than a signature</h2>
      <p>A store may discover that a required change cannot be implemented as proposed. Perhaps a genuine technical constraint needs assessment, or an old product needs replacement. Recording the obstacle helps the business manage it. Recording it as “accepted risk” does not, by itself, satisfy the PCI requirement.</p>
      <p>PCI SSC distinguishes compensating controls from the customized approach. Compensating controls address a legitimate technical or business constraint that prevents meeting a requirement as stated. The customized approach is a different way of meeting a specified security objective, intended for organizations able to design, assess and maintain that approach. Neither is a merchant’s informal permission to omit a control.</p>
      <p>The business must be able to explain the actual control, the risk it addresses, how effectiveness was established and how it will be maintained. Discuss the appropriate route and reporting with qualified advisers and the organization managing compliance. Do not assume that writing “customized” on an ordinary questionnaire makes that assessment route available.</p>
      <p>Keep this separate from disputing an inaccurate scan result. One question is whether the reported condition is correct. Another is whether a proposed alternative control is acceptable and has been validated under the applicable process. The same email should not quietly turn the first question into an answer to the second.</p>
      <p>For the owner, the useful status is specific enough to support a decision: the affected service, the responsible person, the remaining work and the evidence that will establish completion. Our <Link href="/company/blog/how-pci-attestation-of-compliance-works" prefetch={false}>article on PCI evidence and provider responsibilities</Link> explains how that result fits into the wider payment arrangement.</p>
      <p>The report has done its job when it leads to a justified result about the actual systems. The business should be buying that completed work, not a quieter reminder inbox.</p>
    </section>
  </BlogArticlePage>;
}
