import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { campaignCheckoutControlsArticle } from "./campaign-checkout-controls-content";

export function CampaignCheckoutControlsPage() {
  return <BlogArticlePage article={campaignCheckoutControlsArticle}>
    <p>The campaign email has landed. People are sharing the offer, carts are filling and the team is watching sales arrive. Then support gets a different kind of response: customers want to buy, but checkout will not let them.</p>
    <p>Marketing asks whether the security settings can be relaxed for the afternoon. The developer sees repeated requests. The payment account shows a mixture of approvals and failures. Everyone is looking at the same sale through a different window.</p>
    <p>The important question is where the purchase stopped. A busy launch does not make every rejected request an attack. It also does not make every request safe. Legitimate demand and malicious traffic can arrive together.</p>

    <section id="different-limits" aria-labelledby="different-limits-title">
      <h2 id="different-limits-title">Several limits can produce the same unhappy customer</h2>
      <p>A merchant account’s approved activity and expected volume concern the business being processed. An API limit concerns the requests an integration sends. A website security control may decide whether a visitor can reach the payment operation at all. These are different restrictions, owned by different people.</p>
      <p>That distinction matters before anyone asks for a limit increase. Raising an API allowance would not resolve an account restriction. Changing a website filter would not establish approval for a different sales model. A payment rejected by the card issuer needs another explanation again.</p>
      <p>A campaign can increase both new payment requests and the repeated status checks behind them. The web team needs to know which operation is being limited. Stripe’s API documentation illustrates the distinction between request rate and the number of requests running simultaneously; the relevant limits for this store must come from its own provider and account.</p>
      <p>Give the web team a small set of affected order references, the time window and the actual response. Was the request stopped on the website, sent to the gateway or completed without a usable browser confirmation? Our <Link href="/company/blog/api-rate-limiting" prefetch={false}>API limits article</Link> explains why a modest number of buyers can still produce excessive requests through repeated lookups and background jobs.</p>
      <p>Repeated attempts should be evaluated in that context. A buyer correcting an address is different from a broken integration submitting the same operation repeatedly. Have the responsible team apply the provider’s supported retry behavior and suitable controls for that route. There is no useful universal rule that every store should allow the same number of attempts.</p>
      <p>For an uncertain payment result, establish what happened to the original attempt before collecting again. An impatient refresh does not cancel an earlier payment. The <Link href="/developers/api-reference#uncertain-result" prefetch={false}>payment recovery guidance</Link> gives the web team a safer starting point than asking the buyer to keep pressing Pay.</p>
    </section>

    <section id="real-customers" aria-labelledby="real-customers-title">
      <h2 id="real-customers-title">A crowd is not one customer trying again</h2>
      <p>Imagine employees opening the same lunch break offer from an office network. Several independent purchases can appear to come from a shared internet address. An address can help identify a pattern, but it cannot tell the merchant that every person using that connection is the same buyer.</p>
      <p>Stripe cautions that a single filter such as an IP restriction is generally insufficient against card testing. For the merchant, the commercial implication runs in both directions: a crude filter can miss abuse while also interrupting ordinary purchases. Removing it without replacing the protection is not a customer experience strategy.</p>
      <p>Bring the actual pattern to the control’s owner. Compare affected purchases with the campaign’s timing, the relevant payment results and the store’s normal traffic. If a change is justified, make it through the authorized process, record its scope and set a review time. A temporary response to one campaign should not quietly become an unexplained permanent exception.</p>
      <p>A CAPTCHA adds another possible obstacle. It is meant to distinguish automated activity, but it can also leave a person unable to finish the purchase. W3C’s accessibility guidance calls for an explanation of a CAPTCHA’s purpose and alternatives using different senses. It also acknowledges that the minimum alternatives can still exclude some people.</p>
      <p>Include the challenged journey in the store’s accessibility review, not only the ordinary checkout. Check keyboard use, the instructions a screen reader receives and what happens when the challenge cannot be completed. Any alternative route needs its own approved safeguards. Asking a frustrated customer to email card details would move the problem into a less appropriate place.</p>
      <p>A helpful support answer should preserve the customer’s order and explain a safe next action. It should not accuse someone of fraud merely because a control interrupted the visit. Nor should it reveal the exact internal conditions an attacker could use to evade that control.</p>
    </section>

    <section id="keep-the-sale-working" aria-labelledby="keep-the-sale-working-title">
      <h2 id="keep-the-sale-working-title">Judge the repair by the purchases it lets work</h2>
      <p>The blocked request count is not the sales report. After a change, review whether legitimate orders are completing, whether repeat attempts have fallen and whether support is still hearing the same complaint. An improvement in one number can hide damage in another.</p>
      <p>Keep confirmed abuse separate from purchases merely flagged for review. Our <Link href="/company/blog/fraud-detection-data-analytics" prefetch={false}>fraud decisions article</Link> explains how lost sales, review work and later outcomes change the meaning of a seemingly successful rule. The point is to protect the business’s customers as well as its payment connection.</p>
      <p>For Trolleys, an Etail Depot service, discuss material changes to expected transaction volume or the approved business with the account team before the campaign. Have the web team separately review the integration’s capacity and protections. Neither conversation replaces the other, and neither guarantees that every buyer’s payment will be approved.</p>
      <p>The next campaign should begin with the people responsible for these decisions already reachable. When the offer succeeds, the team should be able to respond to the demand without improvising who is allowed to change checkout.</p>
    </section>
  </BlogArticlePage>;
}
