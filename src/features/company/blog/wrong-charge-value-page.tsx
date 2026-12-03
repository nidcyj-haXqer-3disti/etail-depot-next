import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { wrongChargeValueArticle } from "./wrong-charge-value-content";

export function WrongChargeValuePage() {
  return <BlogArticlePage article={wrongChargeValueArticle}>
    <p>The gateway says the payment succeeded. The customer says the amount is wrong. Both statements can be true.</p>
    <p>A payment system can accept a correctly formatted request that describes the wrong purchase. The store might send the wrong currency code or translate a price into the provider’s units incorrectly. Correcting the order display afterward does not change the financial operation already recorded.</p>
    <p>Work from the customer’s agreed purchase and the actual transaction together. A successful status answers whether an operation progressed. It does not establish that the merchant asked for the right thing.</p>

    <section id="establish-the-difference" aria-labelledby="establish-the-difference-title">
      <h2 id="establish-the-difference-title">First establish which amount is wrong</h2>
      <p>Compare the amount and currency the buyer confirmed with the order calculation, the submitted request and the provider’s current record. Identify whether the operation is an authorization, a capture or a later adjustment. Preserve the original values before changing anything.</p>
      <p>A different number on a statement does not always prove a merchant error. Stripe distinguishes the currency charged from the customer’s payment method currency and the merchant’s settlement currency. An issuer conversion or a converted reporting figure can produce a different number without changing the original charge. Our <Link href="/company/blog/how-multicurrency-ecommerce-payments-work" prefetch={false}>multicurrency article</Link> explains those separate records.</p>
      <p>But a confirmed request for EUR 80 when the buyer agreed to USD 80 is not merely a different way to display the same price. No exchange calculation should be invented to make the mismatch disappear. Establish which amount was actually authorized or collected and bring that confirmed fact to the customer conversation.</p>
      <p>A decimal error can be just as consequential. In a hypothetical USD 49.95 purchase, a Stripe amount of 4995 represents the intended charge in cents. If a faulty conversion sends 499500, it represents USD 4,995.00, one hundred times the intended amount. Such a request might be declined, but if it succeeded, changing the receipt to USD 49.95 would hide the problem.</p>
      <p>That example uses Stripe’s documented minor unit convention. Cybersource’s total amount field uses a decimal amount string under its own rules. The integration team must inspect the actual field contract, currency and submitted value. The <Link href="/company/blog/invalid-payment-amount-checkout" prefetch={false}>invalid amount article</Link> covers request formatting; here the additional task is resolving an operation that already succeeded.</p>
    </section>

    <section id="repair-the-payment" aria-labelledby="repair-the-payment-title">
      <h2 id="repair-the-payment-title">Correct the payment as well as the screen</h2>
      <p>Pause further automatic collection or fulfillment for the affected order through the supported process while establishing the remedy. Check any existing or pending reversal, void, refund or dispute first. Two employees independently correcting the same mistake can create a second financial problem.</p>
      <p>The available correction depends on current status. An uncaptured authorization may need cancellation or reversal. A capture may still qualify for a void; a completed collection may require an eligible refund. Cybersource’s documented void window ends once the request has been sent to the processor, and voiding a capture can leave an authorization hold. Do not promise an immediately restored bank balance.</p>
      <p>For a confirmed overcharge in the same currency, agree whether the supported remedy returns the excess while preserving the intended sale or reverses the mistaken payment before a correct purchase. The choice needs the actual order, available operations and customer resolution. It should not be decided by whichever button is easiest to reach.</p>
      <p>A currency mismatch needs explicit review of the original payment and any replacement. Stripe refunds are tied to the original charge and payment method; a new USD payment cannot simply be netted against an earlier EUR payment as if the currency codes were labels. Confirm the provider’s correction process, explain any required customer action and verify that the mistake is being resolved before another charge is requested.</p>
      <p>Undercharging needs care too. A smaller collected amount does not authorize an unannounced charge for the difference. Establish the correct order and agree the supported way forward with the customer. Keep every operation connected so the buyer can understand what appeared on their account.</p>
    </section>

    <section id="find-the-affected-orders" aria-labelledby="find-the-affected-orders-title">
      <h2 id="find-the-affected-orders-title">Find the other purchases that took the same path</h2>
      <p>Once the mismatch is confirmed, contain the affected checkout route rather than waiting for more customers to complain. Ask the web team which configuration, release, currency or calculation branch produced it. A mistake affecting one discount path might leave ordinary orders unchanged.</p>
      <p>Review the exposed orders against their recorded requests. Keep successful, declined and unresolved outcomes distinct; they require different follow up. Do not assume that every attempted excessive amount was collected, or that a corrected integration has repaired earlier charges.</p>
      <p>For a Trolleys merchant, the <Link href="/developers/developer-tools#support-handoff" prefetch={false}>support handoff</Link> should include the agreed amount and currency, submitted values, relevant account and transaction references, and the customer remedy already attempted. Use redacted evidence. This investigation does not establish permission to accept an unapproved currency.</p>
      <p>Retest the exact purchase and verify the provider record against the customer’s final total. Close each affected case only when the payment correction, order record and customer explanation agree. A green payment result should never be the only reason to stop looking.</p>
    </section>
  </BlogArticlePage>;
}
