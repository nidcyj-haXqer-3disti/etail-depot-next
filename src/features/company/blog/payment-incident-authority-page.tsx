import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { paymentIncidentAuthorityArticle } from "./payment-incident-authority-content";

export function PaymentIncidentAuthorityPage() {
  return <BlogArticlePage article={paymentIncidentAuthorityArticle}>
    <p>The developer is checking checkout. The hosting company has opened a ticket. The payment provider is reviewing the account. Meanwhile, the store is still deciding whether to accept the next order.</p>
    <p>That is a possible incident with plenty of activity and an important decision left unattended. Each supplier can be doing its own job while the merchant waits for someone else to take charge of the business response.</p>
    <p>A payment incident can require several specialists. It also needs a person who knows which decisions are waiting, who can make them and what the store should do until they are made.</p>

    <section id="authority-to-act" aria-labelledby="authority-to-act-title">
      <h2 id="authority-to-act-title">The response lead needs authority, not every password</h2>
      <p>The role is not necessarily the most technical person in the company. A developer may understand the affected code without being authorized to suspend sales. The owner may have that authority without knowing how to isolate a compromised component. Establish the decision and the authorized operator together.</p>
      <p>NIST’s incident response guidance distinguishes business leadership from technical responders and outside specialists. It also places importance on authority that matches the assigned responsibility. A name at the top of a plan is of little use if every material decision still waits for someone who cannot be reached.</p>
      <p>For a merchant, those decisions become concrete quickly. Who can authorize a temporary checkout restriction? Who can engage the technical help the situation requires? Who tells customer service what is known? Agree the limits and a substitute in advance. Existing urgent containment procedures should keep working when the usual owner is unavailable.</p>
      <p>The lead coordinates people through their own authorized access. They do not need everyone’s passwords collected in an emergency document. Nor can they grant themselves control of a provider’s systems. The host, gateway, account service and merchant each retain their responsibilities and their own permitted actions.</p>
      <p>Keep containment and investigation connected. Staff need a clear instruction about the affected operation while qualified responders determine the cause and extent. Asking for a complete explanation before allowing any protective action can leave the exposure running. Acting without telling the other responders can obscure what they are investigating.</p>
      <p>Give unresolved customer payments their own owner. Suspending new checkout attempts does not establish what happened to earlier ones. The business still needs accurate answers about orders, captures and refunds, using their original references. Our <Link href="/company/blog/account-takeover-fraud" prefetch={false}>account takeover article</Link> explains why recovering access and recovering affected payments remain separate work.</p>
    </section>

    <section id="reach-the-right-people" aria-labelledby="reach-the-right-people-title">
      <h2 id="reach-the-right-people-title">A contact list should work when the usual inbox does not</h2>
      <p>The store should know how to reach its account provider, web maintainer, host and appropriate security and legal advisers before an incident. Record the service each contact covers, the merchant account or store reference, the trusted contact route and the available escalation arrangements. A sales representative’s old email is not an established incident response arrangement.</p>
      <p>NIST’s small business guidance recommends keeping incident contacts available on paper as a backup. The practical question is whether the authorized people can reach them when company email or account access is unavailable. Protect that copy and keep secrets out of it. Check contact changes as suppliers and staff change.</p>
      <p>Suspected payment data compromise belongs with the acquiring and payment relationship promptly, even while the website investigation continues. Visa’s merchant guidance calls for immediate notification to the acquirer when compromise is suspected. Follow the current account, network and legal reporting duties; a general blog cannot substitute for the requirements of the actual incident.</p>
      <p>For Trolleys merchants, our <Link href="/company/legal/security-policy#incident" prefetch={false}>security incident reporting route</Link> asks for the affected service, approximate time and a brief description. Keep passwords, full card numbers, bank credentials and customer files out of the initial message. The account and implementation teams can address the services within their responsibility; your business must also involve the people responsible for its website and systems.</p>
      <p>Confirm that the report reached the right responder and retain the case reference. Ask who owns the next action and how an unanswered request should escalate. A sent email establishes that someone sent a message. It does not establish that containment has begun or that every required party has been notified.</p>
      <p>Several stores make that distinction more important. Identify each affected or potentially affected storefront, legal merchant, processing MID and gateway account. A shared software component may justify reviewing more than one store, but it does not prove every account was compromised. Keep confirmed findings and untested possibilities separate.</p>
      <p>Use one coordinating response with the authorized contact for each business. A common brand or shared service does not permit unrestricted access to another merchant’s records. Each store needs to understand the action that applies to it. Moving transactions to another account is not a way to resolve an exposure or bypass an existing restriction.</p>
    </section>

    <section id="rehearse-the-decisions" aria-labelledby="rehearse-the-decisions-title">
      <h2 id="rehearse-the-decisions-title">Practice the point where someone has to decide</h2>
      <p>A discussion exercise can reveal the gap without disrupting a real checkout. NIST recommends tabletop exercises as a business develops its response arrangements. Use a fictional situation relevant to the store, such as an unexpected administrator or a suspected checkout change, and have the actual responsible people talk through their decisions.</p>
      <p>Make the ordinary owner unavailable in the scenario. Ask where the trusted provider contact is kept. Introduce a customer asking about a pending order. Then add a second storefront that may share the affected software. These are merchant decisions to rehearse, not instructions to compromise an account or generate live test charges.</p>
      <p>Keep exercise messages clearly identified and agree who is participating. Do not send an invented incident into a provider’s emergency channel or change production permissions to make the rehearsal feel realistic. If a supplier is involved, arrange that participation beforehand.</p>
      <p>The useful result is specific: a missing alternate approver, an unreachable contact, an unclear account boundary or a customer question nobody owns. Assign the correction and check it afterward. Completing a meeting is not evidence that the gap was closed.</p>
      <p>The merchant should come away with a response that can operate under pressure. Specialists investigate and contain the problem. The business can still identify the person responsible for its next decision, the authority behind that decision and the customers waiting for an answer.</p>
    </section>
  </BlogArticlePage>;
}
