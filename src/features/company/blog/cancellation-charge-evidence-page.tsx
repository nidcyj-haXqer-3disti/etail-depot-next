import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { cancellationChargeEvidenceArticle } from "./cancellation-charge-evidence-content";

export function CancellationChargeEvidencePage() {
  return <BlogArticlePage article={cancellationChargeEvidenceArticle}>
    <p>The calendar shows an empty afternoon appointment. An employee marks the customer as a no-show and applies the cancellation fee. When a dispute arrives, the business pulls up that calendar entry as proof.</p>
    <p>The customer’s message says they canceled the day before. It is sitting in an inbox that nobody checked before the charge.</p>
    <p>Perhaps that message arrived after the agreed cutoff. Perhaps it arrived in time through the channel the business told customers to use. The empty slot is the same in both versions. The reason for charging is not.</p>

    <section id="reconstruct-the-booking" aria-labelledby="reconstruct-the-booking-title">
      <h2 id="reconstruct-the-booking-title">Reconstruct the booking the customer agreed to</h2>
      <p>Find the original appointment, service, location and price, together with the cancellation terms that applied when the customer booked. Keep the confirmation and any record showing how the policy was presented. A stricter policy added to the website last week cannot explain what someone agreed to last month.</p>
      <p>Visa’s prevention guidance emphasizes clear policy disclosure at the transaction. Disclosure matters, but a visible sentence is not a universal right to collect any fee. The arrangement, account requirements and applicable customer rights still govern what the business may charge or retain.</p>
      <p>Now follow the changes. Who requested another time? Did the customer accept it? Was the appointment confirmed or still a request awaiting acceptance? A calendar that displays only the latest time can conceal the event the customer originally bought.</p>
      <p>Square’s US appointment guidance illustrates why status matters: pending appointment requests can be canceled before acceptance, regardless of the configured cutoff. Its described no-show protection applies to a single appointment rather than saving the card for future charges. Those are product-specific rules to check, not features to assume are enabled on a Trolleys account.</p>
      <p>Compare the cancellation message with the actual deadline, including the relevant time zone. Preserve when it was received and where. If the business offered cancellation by email but only looked for clicks on a booking link, the missing click does not establish that no request arrived.</p>
      <p>Our article on <Link href="/company/blog/advance-bookings-changing-service-date" prefetch={false}>changing a booked service date</Link> covers the customer’s decision when the merchant moves the appointment. That history belongs in the dispute too. A customer unable to attend a merchant’s replacement date should not automatically be described as failing to attend the original booking.</p>
    </section>

    <section id="identify-the-charge" aria-labelledby="identify-the-charge-title">
      <h2 id="identify-the-charge-title">Explain what this particular charge buys or covers</h2>
      <p>Identify whether the disputed amount was an advance payment, a retained deposit, a later cancellation fee or a charge for work already completed. Each requires its own explanation. Calling all of them a cancellation charge makes it harder to see which agreement and events matter.</p>
      <p>Suppose the original appointment cost $180 and the disclosed late cancellation fee was $45. The response should explain the $45 calculation and the event said to trigger it. A receipt for $180 of services does not establish that those services occurred, or why the full price was charged instead.</p>
      <p>Check previous payments and credits before deciding what remains at issue. A deposit already retained may affect the amount under the actual agreement. Do not apply it twice or assume it has no bearing merely because a different screen collected the later fee.</p>
      <p>Work performed before cancellation is a separate question from unused reserved time. If a customer disputes a charge for an already delivered design, identify that deliverable and its agreed price. Our <Link href="/company/blog/service-milestone-chargeback-evidence" prefetch={false}>service milestone article</Link> explains why completed work needs to match the specific payment, not simply the project as a whole.</p>
      <p>Keep the permission to collect separate from the commercial explanation. Possessing a stored card does not settle whether a particular cancellation charge is authorized through the supported payment arrangement. Confirm that process with the provider rather than using a successful earlier payment as permission for another.</p>
    </section>

    <section id="answer-the-actual-complaint" aria-labelledby="answer-the-actual-complaint-title">
      <h2 id="answer-the-actual-complaint-title">Answer the complaint, including an inconvenient fact</h2>
      <p>Read what the customer is challenging. They may dispute the amount, say cancellation was timely or describe a service the merchant could not provide. A response proving that a booking existed will not answer all three claims. The notice and its instructions determine the case you need to address.</p>
      <p>Keep the relevant exchange intact. An employee may have waived the charge or confirmed a cancellation even though the standard policy says something else. Establish what that person was authorized to agree, but do not omit their message because it makes the response less comfortable. The customer’s understanding may come directly from the business.</p>
      <p>If the record supports a response, connect the applicable terms, booking history, payment and customer communication in a short explanation. If it reveals an error, follow the provider’s instructions for accepting or resolving the case and check any previous refund. Neither path requires pretending that the appointment status proves more than it does.</p>
      <p>For a Trolleys merchant, our <Link href="/company/contact#account-support" prefetch={false}>dispute support team</Link> can help organize those records around the claim and response deadline. Trolleys powered by Etail Depot supports the account process; your business supplies the agreement and service history. A fee policy cannot guarantee the outcome.</p>
      <p>The useful lesson may be a clearer booking confirmation, a monitored cancellation inbox or a better handoff before charges are applied. The calendar should help your team explain what happened, rather than stand in for the explanation.</p>
    </section>
  </BlogArticlePage>;
}
