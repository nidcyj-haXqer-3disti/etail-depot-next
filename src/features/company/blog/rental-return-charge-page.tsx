import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { rentalReturnChargeArticle } from "./rental-return-charge-content";

export function RentalReturnChargePage() {
  return <BlogArticlePage article={rentalReturnChargeArticle}>
    <p>A customer brings back a rented camera on Monday morning. The weekend rental is paid. A lens is missing, the return was late and the employee who handed over the equipment is not working today.</p>
    <p>The business may have a reasonable bill to discuss. It should not discover at this moment that nobody established how another payment could be collected.</p>
    <p>Equipment rental combines several questions that a simple checkout can hide. What did the customer pay for? What was only held? What happens if the rental changes? And what can the business do with the payment details after the original purchase?</p>

    <section id="before-it-leaves" aria-labelledby="before-it-leaves-title">
      <h2 id="before-it-leaves-title">Decide what each amount is for</h2>
      <p>Keep the rental charge, any collected deposit and any card authorization distinct in the customer record. A deposit is money collected. An authorization is subject to the supported payment arrangement and its expiry; it is not money the business can assume will remain available until an inspection is convenient. Our <Link href="/company/blog/deposit-versus-card-authorization" prefetch={false}>deposit and authorization article</Link> explains that difference.</p>
      <p>The customer also needs a usable account of the rental: the equipment, included accessories, collection and return times, agreed price and conditions for additional amounts. Record its condition through the business’s appropriate handover process. A payment receipt showing a total cannot tell the next employee whether a lens was included or which return time was agreed.</p>
      <p>Bring the actual rental model to the account review. A camera rented for two days, machinery hired for a month and a recurring equipment subscription are different arrangements. Explain when the amount is known and how the business proposes to handle extensions, loss or damage. For Trolleys merchants, these details belong in the approved activity and payment flow, not just the website’s rental terms.</p>
    </section>

    <section id="after-the-return" aria-labelledby="after-the-return-title">
      <h2 id="after-the-return-title">A later bill needs its own payment basis</h2>
      <p>Visa’s rules limit amended amounts and delayed charges by merchant type and charge conditions. Do not borrow a vehicle-rental provision for an equipment business merely because both rent something. Have the provider confirm the exact eligible arrangement, required consent and records, and supported processing for your account.</p>
      <p>Three actions can look similar in an employee’s task list: capturing an existing authorization, collecting a permitted later charge and asking the customer to pay a new invoice. They are not interchangeable payment instructions. The appropriate route depends on the original transaction, available permissions and current facts.</p>
      <p>A saved card does not settle the issue. Nor does a clause saying the customer is responsible for damage establish every permission needed to charge that card. The commercial claim, customer agreement and permitted payment method each need a basis. The <Link href="/company/blog/card-on-file" prefetch={false}>stored-card discussion</Link> is useful here because access to a credential is easy to mistake for authority to use it.</p>
      <p>If the supported process requires a new customer payment, explain the itemized amount and use the approved collection route. Do not keep retrying an old credential or describe a newly discovered charge as part of an earlier purchase merely to get it accepted. A disagreement about the rental is not resolved by finding a payment screen that will submit the amount.</p>
    </section>

    <section id="closing-the-rental" aria-labelledby="closing-the-rental-title">
      <h2 id="closing-the-rental-title">Give the customer a rental they can close</h2>
      <p>At return, show what has been received, what remains under review and who will follow up. If inspection takes place later, set that expectation before the rental begins and communicate the actual result. Silence followed by an unexplained card entry is an avoidable way to make a returning customer feel accused.</p>
      <p>Close the money record as carefully as the equipment record. Identify any deposit returned, supported authorization reversal or release instruction, and outstanding amount. A merchant action and the time an issuer takes to update the customer’s available balance are separate. Staff should explain what they have done without promising an instant bank update.</p>
      <p>Test the awkward return before the next busy weekend: a partial return, a disputed damage assessment, an expired authorization and an employee who did not handle collection. A good rental process leaves that employee with a clear record and an approved next step. It does not leave them improvising with somebody else’s card.</p>
    </section>
  </BlogArticlePage>;
}
