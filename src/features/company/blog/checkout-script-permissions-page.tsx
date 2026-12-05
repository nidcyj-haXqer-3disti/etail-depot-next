import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { checkoutScriptPermissionsArticle } from "./checkout-script-permissions-content";

export function CheckoutScriptPermissionsPage() {
  return <BlogArticlePage article={checkoutScriptPermissionsArticle}>
    <p>The campaign is ready. Someone asks to add a customer survey, a conversion tag or a promotion tool to the store. The request arrives as a short snippet, and the payment fields already come from a specialist provider. It feels like a small website change.</p>
    <p>Before approving it, ask a different question: what can this addition do on the page where someone pays?</p>
    <p>The answer deserves more than an assurance that the tool is popular. A useful addition should have a clear business purpose, a known scope and someone responsible for its behavior after launch.</p>

    <section id="permission-to-change-checkout" aria-labelledby="permission-to-change-checkout-title">
      <h2 id="permission-to-change-checkout-title">A marketing request can also be a checkout change</h2>
      <p>There is a difference between measuring a campaign on its landing page and allowing the same tool onto checkout. The business benefit may be similar, but the surrounding customer information and the consequences of a bad change are different. Ask whether the tool actually needs to run at the payment step.</p>
      <p>OWASP explains that third party JavaScript can change a page and disclose information available to it. Remotely supplied code can also change after the merchant’s original review. A tool that worked during installation is not permanently cleared by that one successful test.</p>
      <p>Have the web team identify where the addition comes from, which pages load it, what information it receives and who can publish changes to its configuration. Include anything introduced through a tag manager. A release that leaves the store’s source code untouched may still change what a customer’s browser runs.</p>
      <p>For the merchant, the decision should remain practical. If the team wants to measure completed orders, establish which permitted event and information the measurement needs. If it wants feedback, establish when the question appears. Do not approve broad collection or payment page access simply because it is the easiest default to install.</p>
      <p>Agree how the team will test the proposed addition, notice unexpected changes and withdraw it. Technical protections must fit the actual integration. Copying or freezing a provider’s payment library without following its instructions can create another problem. Our <Link href="/company/blog/custom-checkout-dependencies-support-ownership" prefetch={false}>checkout ownership article</Link> explains why the handoff needs a person who understands each dependency.</p>
    </section>

    <section id="hosted-fields-and-the-page" aria-labelledby="hosted-fields-and-the-page-title">
      <h2 id="hosted-fields-and-the-page-title">Establish what the hosted payment form protects</h2>
      <p>Hosted fields give the merchant an important boundary, but that boundary is not a blanket approval of the surrounding website. The web team should be able to distinguish the provider’s payment form from the page and tools the merchant controls.</p>
      <p>PCI SSC’s FAQ 1588 addresses a specific SAQ A eligibility criterion for sites that embed a provider’s payment form. It describes protection against script attacks through suitable techniques or confirmation from the compliant payment provider that its solution includes those protections when implemented as instructed. That confirmation concerns the actual solution and implementation, not merely the provider’s name.</p>
      <p>The FAQ distinguishes embedded forms from redirecting customers to a provider’s payment page or fully outsourcing payment through a link. It does not remove other applicable obligations. Confirm the appropriate assessment and requirements with the organization accepting the merchant’s compliance submission.</p>
      <p>This is a reason to ask precise questions during setup. Which checkout arrangement are we using? What instructions must the website follow? What changes would need another review? A later campaign should not silently replace the configuration that was accepted.</p>
      <p>For a Trolleys custom checkout using Cybersource Unified Checkout, the merchant’s server creates an authenticated session, the website displays hosted payment fields and the server verifies the result before fulfillment. The <Link href="/developers/api-reference" prefetch={false}>Checkout integration guide</Link> explains that division. Review a proposed script against the page and information it can reach, then include the affected purchase flow in <Link href="/developers/testing" prefetch={false}>checkout testing</Link>.</p>
    </section>

    <section id="staff-browser-access" aria-labelledby="staff-browser-access-title">
      <h2 id="staff-browser-access-title">The employee’s browser is a separate access decision</h2>
      <p>A tool installed in an employee’s browser is different from a script delivered to customers. It may never appear on the public store, yet the employee may use that browser for payment administration, reports and customer records.</p>
      <p>Chrome documents extension permissions that can permit actions such as injecting scripts, accessing specified sites or, with the relevant additional permissions, accessing cookies and modifying requests. The scope depends on the permissions granted. An extension does not automatically see every payment field simply because it is installed.</p>
      <p>Review the actual work requirement before permitting an extension in that browser. A tool used for researching advertisements does not necessarily need access to the payment dashboard. Where the tool and browser support narrower site access, use the scope needed for the authorized task. Keep a record of who approved it and which work requires it.</p>
      <p>The point is to make the employee’s working environment deliberate. Use the organization’s approved browser configuration, review new permission requests and remove tools that no longer serve an approved purpose. If an extension appears to interfere with payment work, have the responsible team investigate it in a controlled environment. Do not ask customers to disable all their protections to compensate for a website defect.</p>
    </section>

    <section id="keep-an-owner" aria-labelledby="keep-an-owner-title">
      <h2 id="keep-an-owner-title">Keep an owner after the campaign ends</h2>
      <p>The person who requests a tool may move on before the tool does. Record its purpose, approved pages or browser access, responsible owner and the occasion for review. A seasonal promotion ending, an agency leaving or a permission change can each be a reason to revisit the decision.</p>
      <p>If monitoring identifies a change nobody recognizes, keep the alert and relevant time, page and release references. Ask the responsible owner to compare it with authorized changes, including provider updates and tag manager publishing. Do not simply approve the new state to clear the warning. An unexplained change affecting checkout needs prompt investigation and, where compromise is suspected, the incident process and proportionate containment. That decision needs someone able to act on the affected integration, not just someone receiving notifications. The <Link href="/company/blog/checkout-security-notice-reopening" prefetch={false}>checkout security response article</Link> follows the decision through repair and reopening.</p>
      <p>When retiring an addition, check the places it was installed and the access used to manage it. Removing a visible widget does not by itself establish that the underlying script or publishing permission is gone. Ask the web team to confirm the completed change and retest the affected purchase flow.</p>
      <p>A merchant should be able to explain why each tool is present at checkout and who can change it. That makes the next campaign easier to approve, because a small request no longer depends on a large unknown.</p>
    </section>
  </BlogArticlePage>;
}
