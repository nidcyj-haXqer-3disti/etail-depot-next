import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { cardFieldFeedbackArticle } from "./card-field-feedback-content";

export function CardFieldFeedbackPage() {
  return <BlogArticlePage article={cardFieldFeedbackArticle}>
    <p>The shopper enters the first part of an expiry date. The field turns red. They finish typing, but the warning remains. At the bottom of the phone screen, Pay is unavailable and gives no reason.</p>
    <p>The store sees a checkout that correctly prevents incomplete information from proceeding. The customer sees a card that appears not to work.</p>
    <p>Preventing an invalid submission is only half the job. The other half is helping the person make a valid one without asking them to diagnose the form.</p>
    <section id="unfinished-answer" aria-labelledby="unfinished-answer-title">
      <h2 id="unfinished-answer-title">Let an unfinished answer become an answer</h2>
      <p>An expiry date is incomplete for most of the time it takes to enter it. That does not make every intermediate keystroke a useful moment to announce an error. A warning that repeatedly describes the normal act of typing can lose its meaning before there is anything to correct.</p>
      <p>W3C’s form guidance distinguishes feedback during entry from checks after focus moves or the form is submitted. Its date example illustrates why some format checks make more sense after the user leaves the field. There is no need to choose one timing rule for every piece of information.</p>
      <p>The merchant’s web team should observe the actual supported payment fields. Try typing slowly, pasting supported input, correcting a digit and using the browser’s permitted autofill. A warning should not survive after the condition it describes has been corrected. Nor should a green indicator promise that a card will be authorized; a field check cannot make that decision.</p>
      <p>For a Trolleys custom checkout using Cybersource Unified Checkout, the payment fields are hosted by the provider. The web team should use the <Link href="/developers/api-reference#display-checkout" prefetch={false}>supported checkout integration</Link> when investigating field behavior and customization. Do not replace those fields or copy their sensitive contents into another form to change an error message. Improve the surrounding explanation and report a reproducible problem within the hosted form.</p>
    </section>
    <section id="available-correction" aria-labelledby="available-correction-title">
      <h2 id="available-correction-title">Give the customer a correction they can make</h2>
      <p>“Invalid payment” leaves the buyer searching across the whole purchase. If the known problem is an incomplete expiry date, identify that field and its required format. If a required billing field is empty, name it. The explanation should use the same label the customer can see.</p>
      <p>W3C’s Error Suggestion criterion calls for known corrections when an input error is detected, unless providing them would jeopardize security or the purpose of the content. That qualification matters in payments. Helpful does not mean exposing private fraud reasoning or inventing a diagnosis for a result the provider has not explained.</p>
      <p>A local formatting problem and a bank declining an attempted payment need different messages. Do not tell a buyer to contact their bank when the store has only identified missing information. Do not say the card number is wrong because a payment was declined. Follow the permitted response for the actual result; our <Link href="/company/blog/credit-card-declines" prefetch={false}>card decline article</Link> covers that later decision.</p>
      <p>Make the correction reachable. On a phone, an error above the visible screen can remain hidden behind the keyboard. A message beside the field, a usable way to reach it and appropriate focus after a failed submission do more than changing the border color alone. The buyer should not lose unrelated order information while fixing one answer.</p>
    </section>
    <section id="unavailable-action" aria-labelledby="unavailable-action-title">
      <h2 id="unavailable-action-title">An unavailable button still needs an explanation</h2>
      <p>A gray Pay button asks the customer to discover a rule they may not know exists. The missing step might be a delivery choice, a required field or a payment component that has not finished loading. Those are different problems, and only some are the customer’s to correct.</p>
      <p>The U.S. Web Design System recommends explaining why an action is unavailable and how it becomes available. It also notes that a native disabled button is removed from keyboard tab order. An explanation that can only be discovered by focusing that button may therefore be unreachable.</p>
      <p>Keep the reason visible in the relevant place. If delivery selection is required, help the buyer reach that choice. If the payment service is still loading, show an honest loading state and a supported recovery route when it fails. Marking an optional field as required by accident is a rule defect; changing the button color will not repair it. Our article on <Link href="/company/blog/checkout-phone-company-fields" prefetch={false}>required checkout fields</Link> follows that distinction.</p>
      <p>After payment submission, the question changes. Preventing another click can be appropriate while the result is being established. Do not reactivate Pay simply because a visual timer ended. That would turn a usability fix into another payment attempt.</p>
      <p>Ask someone unfamiliar with the form to explain why they cannot continue. If their answer is a guess, the checkout still owes them information.</p>
    </section>
  </BlogArticlePage>;
}
