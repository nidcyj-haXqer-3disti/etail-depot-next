import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { paymentIncidentLearningArticle } from "./payment-incident-learning-content";

export function PaymentIncidentLearningPage() {
  return <BlogArticlePage article={paymentIncidentLearningArticle}>
    <p>The alert has stopped. The urgent support tickets are closing. Everyone would like the payment incident to be finished.</p>
    <p>Before that happens, ask one less comfortable question: if the same warning appeared next month, what would the team do differently?</p>
    <p>A staff reminder to be more careful is an easy answer. A named change to access, vendor escalation or checkout maintenance is more useful. Getting there requires a record of what actually happened, including the decisions that made sense at the time and the information nobody had.</p>

    <section id="keep-the-sequence-honest" aria-labelledby="keep-the-sequence-honest-title">
      <h2 id="keep-the-sequence-honest-title">Keep the sequence honest</h2>
      <p>Build the incident timeline as work proceeds, rather than asking the owner to reconstruct it at the end. Give observations and actions separate entries. Record when the event occurred, when the team learned about it, the relevant time zone and the source of the information. Mark estimates and unresolved clock differences as uncertain.</p>
      <p>A warning reported at noon may concern an event from the previous evening. A vendor’s reply may describe a change completed before the reply arrived. Those differences matter when deciding how long a store was affected or whether a particular action actually contained the problem.</p>
      <p>For each material decision, record who authorized it, what was known, what changed and how the result was checked. Reference protected evidence instead of copying card information, credentials or whole customer exports into a shared chronology. Keep original records intact and ask the investigator how evidence must be retained.</p>
      <p>Separate established facts from explanations still being tested. If a suspected cause is later disproved, preserve that correction and its basis. Rewriting the chronology to make the final explanation look obvious loses information about why the response took the path it did.</p>
      <p>Our article on <Link href="/company/blog/payment-incident-version-timeline-network-evidence" prefetch={false}>the checkout version behind a failed payment</Link> covers the technical identity of the event. The broader incident record should connect that evidence to business decisions without pretending that every timestamp proves causation.</p>
    </section>

    <section id="record-the-vendor-result" aria-labelledby="record-the-vendor-result-title">
      <h2 id="record-the-vendor-result-title">A vendor’s completed ticket is not your completed recovery</h2>
      <p>Keep each vendor’s case reference beside the affected store or system, the requested action, its owner and the next expected update. Distinguish a proposed fix from an applied fix, and both from a fix that someone has verified.</p>
      <p>If the host reports that access was removed, ask which access and what supports that conclusion. If the software maintainer says a patch was installed, identify the affected version and the verification. If the payment team has resolved an account question, preserve the relevant service reference. None of these statements automatically settles the others.</p>
      <p>This record should make conflicting advice visible. One team may want to restore a backup while the investigator needs the affected system preserved. The incident lead must coordinate those actions with the responsible specialists before one repair destroys another team’s evidence.</p>
      <p>Trolleys merchants can use the existing <Link href="/developers/developer-tools#support-handoff" prefetch={false}>support handoff</Link> for safe account and payment references. A single merchant chronology helps connect that work with the web team’s work while respecting the different systems each party controls.</p>
      <p>Close an action when its intended result has been established, or explicitly record why it remains open and who owns it. Moving an unfinished investigation to a quieter queue does not make it complete.</p>
    </section>

    <section id="change-the-next-decision" aria-labelledby="change-the-next-decision-title">
      <h2 id="change-the-next-decision-title">Change the next decision, not just the training slide</h2>
      <p>Review near misses too. A suspicious support call stopped by an employee may reveal a working control. It may also reveal that everyone else would have approved the request because the verification procedure was hard to find. Establish the facts before calling the event harmless or treating the absence of a reported loss as proof that nothing happened.</p>
      <p>NIST’s incident response recommendations connect lessons from incidents and exercises with continuing improvement. The useful merchant question is what prevented harm, what slowed the response and which change can be checked. Urgent improvements do not need to wait for a final meeting.</p>
      <p>Choose a small set of changes with owners and completion evidence. If staff could not locate the trusted support number, fix where it is kept. If two agencies each assumed the other maintained the checkout plugin, settle the ownership and escalation. If an employee used a shared administrator login because no appropriate account existed, address the access arrangement as well as the instruction.</p>
      <p>Turn the relevant decision into a short practice exercise with invented records. Can the next shift identify the affected store, reach the responsible person and use the approved verification route? Do not rehearse by altering live payments, exposing credentials or surprising customers with a simulated breach message.</p>
      <p>Remove unnecessary personal details from training material and follow the investigator’s and counsel’s restrictions on sharing evidence. Teach the decision staff can make, including when to stop and ask for help. Blaming the first person who reported a problem can make the next warning harder to surface.</p>
      <p>Return to the agreed changes after implementation and check that people can use them. The strongest result of the review is not a longer incident report. It is a specific point in the next incident where the business is better prepared to act.</p>
    </section>
  </BlogArticlePage>;
}
