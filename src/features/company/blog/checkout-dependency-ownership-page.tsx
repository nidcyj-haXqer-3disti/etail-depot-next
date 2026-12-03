import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { checkoutDependencyOwnershipArticle } from "./checkout-dependency-ownership-content";

export function CheckoutDependencyOwnershipPage() {
  return <BlogArticlePage article={checkoutDependencyOwnershipArticle}>
    <p>The hosting company says the site is online. The gateway team sees no attempted payment. The developer can open the checkout. The customer still cannot pay.</p>
    <p>All four observations can be accurate. Each person may be looking at a different part of the purchase. The merchant needs someone to connect the observations and identify the next action, rather than pass the same screenshot between suppliers.</p>
    <p>A useful checkout dependency record does that work before the disagreement begins. It explains which services the purchase needs and who can investigate each connection. Its quality is measured by the decisions it makes possible, not by how impressive its diagram looks.</p>

    <section id="follow-one-purchase" aria-labelledby="follow-one-purchase-title">
      <h2 id="follow-one-purchase-title">Follow a purchase rather than a supplier list</h2>
      <p>Begin with the route a customer actually uses. The browser must reach the store and load the necessary checkout components. The store may need current stock, delivery or tax information before establishing the purchase. The payment integration must obtain the appropriate provider response, and the order must retain the result.</p>
      <p>Then follow what happens afterward. A warehouse connection, booking system, digital access service or customer receipt may depend on the completed order. Some stores combine several of these functions in one platform; others connect separate products. Record the arrangement you have, not every product that could exist in an elaborate architecture.</p>
      <p>For each connection, describe the business consequence of its absence. Losing a sales analytics event is different from being unable to establish the amount due. A delayed receipt email is different from an unknown payment. Treating every dependency as equally critical can stop otherwise valid purchases; treating none as critical can make promises the business cannot fulfill.</p>
      <p>Browser dependencies deserve a place beside server connections. Unified Checkout’s security guidance identifies required browser connections and additional requirements for enabled payment methods. A policy that permits the basic card journey may still need review for a wallet. The current integration and enabled methods determine the requirements; a generic list copied from another store does not.</p>
      <p>Google’s production readiness model includes service dependencies alongside monitoring, changes and emergency response. A merchant does not need Google’s organization to apply the useful question: which outside or internal service must work for this particular customer promise to hold?</p>
    </section>

    <section id="name-the-person-who-can-act" aria-labelledby="name-the-person-who-can-act-title">
      <h2 id="name-the-person-who-can-act-title">An owner needs the authority to act</h2>
      <p>Writing “hosting” beside a failed connection leaves several questions unanswered. Who holds the account? Who can change the relevant configuration? Who receives renewal or service notices? Who can open the appropriate support request when the usual developer is unavailable?</p>
      <p>Keep those answers with the service’s purpose and the environment it serves. The same company may operate production and staging, several storefronts or separate gateway accounts. An employee with access to one of them is not necessarily able or authorized to change another.</p>
      <p>Responsibility for investigation can also differ from permission to make a change. Customer support may gather the order reference, while the web team diagnoses a blocked browser request and an account administrator approves a gateway configuration correction. Agree that handoff rather than granting broad access simply to make every person self sufficient.</p>
      <p>For Trolleys merchants, use the <Link href="/developers/getting-started#integration-access" prefetch={false}>approved store and account mapping</Link>. The Back Office Operations Portal provides merchant operations records. Cybersource Business Center provides the corresponding gateway access and payment records. Your web team owns the custom store’s application and hosting configuration. Our implementation team can help with account and gateway questions; that does not make every store dependency a Trolleys service.</p>
      <p>The ownership record should point to approved access arrangements without containing passwords, private keys or complete payment tokens. OWASP’s secrets guidance separates access control and credential management from ordinary documentation. People need to know how authorized access is obtained, not find a shared master password in a support worksheet.</p>
    </section>

    <section id="agree-the-failure-behavior" aria-labelledby="agree-the-failure-behavior-title">
      <h2 id="agree-the-failure-behavior-title">Decide what the customer can do when a connection fails</h2>
      <p>A dependency record becomes valuable when it changes a response. If a delivery service cannot supply a trustworthy price, can the purchase continue using an agreed alternative, or must checkout pause before payment? If the receipt service is unavailable after a confirmed collection, who provides the customer’s order information?</p>
      <p>Have the web team demonstrate the agreed behavior in a controlled test. Simulate the missing dependency where appropriate; do not overload or deliberately disrupt an external service. Check the customer message, the retained order and the person notified. A technical error deserves an explanation that matches its actual consequence.</p>
      <p>Keep unresolved payments separate from failures that occur before submission. A missing payment response needs investigation of the original attempt. It is not a reason to switch to another route and collect again automatically. The owner of the failing connection and the owner of the customer case may need to work together until the outcome is known.</p>
      <p>The <Link href="/developers/developer-tools#support-handoff" prefetch={false}>support handoff guidance</Link> helps connect a particular operation to its account, environment and relevant references. Sharing that evidence gives each team a defined question to answer. “Checkout is broken” makes everyone start the investigation again.</p>
    </section>

    <section id="keep-the-map-current" aria-labelledby="keep-the-map-current-title">
      <h2 id="keep-the-map-current-title">Make the next change update the record</h2>
      <p>A new wallet, warehouse connection or hosting arrangement can change who must act without visibly changing the checkout page. Include the dependency and ownership review in that change. Confirm the receiving person has accepted the responsibility and can use the support route.</p>
      <p>Keep the record brief enough to maintain. Its essential details are what the connection does, which store it serves, how failure affects a purchase and who can investigate or change it. A merchant who can answer those questions spends less time finding the right conversation when a customer needs help.</p>
    </section>
  </BlogArticlePage>;
}
