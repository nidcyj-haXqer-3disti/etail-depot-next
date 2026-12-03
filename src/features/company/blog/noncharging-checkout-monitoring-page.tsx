import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { nonchargingCheckoutMonitoringArticle } from "./noncharging-checkout-monitoring-content";

export function NonchargingCheckoutMonitoringPage() {
  return <BlogArticlePage article={nonchargingCheckoutMonitoringArticle}>
    <p>The monitoring service says the store is up. A shopper says the payment area is empty. Both statements can be true.</p>
    <p>A server can return the checkout page successfully while a required browser component fails to load. The page can look complete while the application cannot establish a payment session. A payment can succeed while its order update fails. One green light cannot honestly represent all of those stages.</p>
    <p>The answer is not to charge a card every few minutes. It is to make each check clear about what it proves, then connect those observations to the purchases already happening.</p>

    <section id="name-the-green-result" aria-labelledby="name-the-green-result-title">
      <h2 id="name-the-green-result-title">Give the green result a precise name</h2>
      <p>A basic availability check can establish that a particular address responded. A browser check can examine whether the expected page and permitted payment interface appeared. Neither observation establishes that an issuer would approve a customer’s purchase.</p>
      <p>Ask the web team to name the boundary reached by each check. Page reachable, payment interface ready and verified payment result are useful distinctions. Google’s monitoring guidance similarly distinguishes the behavior a user can observe from internal signals that help explain it. It also recognizes that a successful HTTP response can contain the wrong result.</p>
      <p>The stages depend on the chosen integration. In a flow that separately creates a payment token, token creation can fail before a payment authorization is requested. That is not an issuer decline. Receiving the token is not proof of approval either. Some Unified Checkout arrangements perform payment processing as part of the provider flow, so the team must identify the actual operation rather than assume every browser action stops at token collection.</p>
      <p>Keep those distinctions in customer messages and operating reports. Sending someone to their bank because the payment component never became ready moves a website problem onto the wrong person. Our <Link href="/company/blog/card-field-errors-before-payment" prefetch={false}>payment field article</Link> explains why an actionable correction starts with the failure that is actually known.</p>
    </section>

    <section id="keep-the-probe-nonfinancial" aria-labelledby="keep-the-probe-nonfinancial-title">
      <h2 id="keep-the-probe-nonfinancial-title">An availability check should not become a customer payment</h2>
      <p>Have the developer demonstrate exactly what an automated check does before scheduling it. For a check intended only to establish availability, keep live financial operations outside its permitted path. Do not give it a customer’s saved payment method, create a live order to be fulfilled or let an unexpected redirect carry it into a payment action.</p>
      <p>A tiny charge with a promised refund is still a charge followed by another financial action. An authorization or account verification also needs its own approved purpose. Calling the script a health check does not change the operation it sends. Keep any explicitly authorized live validation separate from ordinary uptime monitoring.</p>
      <p>A supported sandbox exercise can check more of the application without moving money. Cybersource separates its sandbox from production and uses different credentials. Enforce that separation in the test configuration, use the prescribed test data and prevent the exercise from reaching real fulfillment, customer messages or financial records.</p>
      <p>The sandbox has usage limits too. Cybersource’s developer FAQ says not to perform load or stress testing there. Agree any automated frequency and scope with the provider’s permitted test use. A repeated exercise must not become an accidental load test merely because no money moves.</p>
      <p>Report the sandbox result as a sandbox result. It can reveal a regression in the tested flow without proving that production credentials, account settings or the live processing route are healthy.</p>
    </section>

    <section id="observe-real-outcomes" aria-labelledby="observe-real-outcomes-title">
      <h2 id="observe-real-outcomes-title">Let actual payments supply the financial evidence</h2>
      <p>Use the store’s permitted records to follow actual purchases from submitted attempt to verified outcome and correct order treatment. Record where a journey stops without retaining sensitive payment contents. A failed token creation, rejected request, confirmed decline and unknown payment result should remain distinguishable.</p>
      <p>Watch unresolved work as well as outright errors. A payment accepted by the gateway but absent from the order can matter more than a clearly explained decline. A notification receiver that answers successfully while its stored work never reaches the order can also look healthy at the wrong boundary.</p>
      <p>Respect the provider’s supported status and notification mechanisms. Cybersource warns against frequent, high volume transaction searches and notes that results may take time to appear. Do not build a monitor that continuously searches every transaction or labels an empty immediate search a failed payment.</p>
      <p>Low activity requires honest reporting. If no customer used a particular method during the observed period, the business has no new production outcome for that method. Show that absence rather than converting it into a perfect success rate. Keep test attempts separate from customer activity so the monitor does not manufacture its own reassuring numbers.</p>
    </section>

    <section id="make-the-warning-useful" aria-labelledby="make-the-warning-useful-title">
      <h2 id="make-the-warning-useful-title">A warning needs a person who can act</h2>
      <p>An alert should identify the affected store, environment, stage and time, with safe references to the relevant evidence. The first recipient needs to know whether to investigate the website, consult the account team or protect an order whose payment is unresolved.</p>
      <p>For a Trolleys merchant, the <Link href="/developers/developer-tools#support-handoff" prefetch={false}>integration support handoff</Link> helps the web team and account team work from the same payment. Keep secret credentials, raw tokens and card details out of alerts. Test delivery to the responsible person without creating a financial event.</p>
      <p>Review whether the alert leads to a useful decision. Repeated warnings that nobody understands are not extra protection. Nor is a monitor useful if its own failure leaves yesterday’s green result displayed as current.</p>
      <p>The merchant should be able to ask what is working, what remains unknown and who is handling the exception. A checkout health report is worthwhile when it answers those questions without becoming another source of payments to clean up.</p>
    </section>
  </BlogArticlePage>;
}
