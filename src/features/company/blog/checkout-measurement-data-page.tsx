import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { checkoutMeasurementDataArticle } from "./checkout-measurement-data-content";

export function CheckoutMeasurementDataPage() {
  return <BlogArticlePage article={checkoutMeasurementDataArticle}>
    <p>The team wants to know why customers leave the delivery step. Its analytics event records the field that failed, which is useful. It also sends the text the customer entered, which is a different decision.</p>
    <p>A session recording then shows the same customer trying again. The card fields are hidden, but the order summary includes a name, delivery address and a message intended for the recipient.</p>
    <p>The business asked a reasonable question about checkout. The measurement setup collected an account of the customer along the way. Improving the form does not require treating those two results as inseparable.</p>

    <section id="measure-the-question" aria-labelledby="measure-the-question-title">
      <h2 id="measure-the-question-title">Measure the difficulty without collecting the answer typed into the field</h2>
      <p>Begin with the decision you want the evidence to support. If customers struggle with an address field, the useful information might be the checkout step, field name, broad error category and device type. The actual street address rarely explains whether the label was visible or the next button worked.</p>
      <p>Ask the web team to define permitted events and their fields before adding collection. An event saying that a required postal field was empty answers a different question from an event containing whatever the customer typed there. Avoid sending complete form contents or an entire order object merely because the tracking tool accepts them.</p>
      <p>Follow the less obvious paths too. Google warns that Analytics can receive personal information through page URLs and titles, user entered text and event or campaign fields. Its guidance identifies email addresses and personal phone numbers as examples to keep out of Analytics collection. A confirmation page with the buyer’s email in its title can therefore undermine an otherwise careful event design.</p>
      <p>A permitted transaction reference can help connect a measurement with an order without copying the customer’s name into the event. Keep its purpose and permitted use clear. Replacing a name with a reference should not be assumed to settle every privacy question about the resulting dataset.</p>
      <p>Keep measurement separate from payment authority. A purchase event can help count a journey, but it cannot establish that money was collected. Our <Link href="/company/blog/payment-analytics" prefetch={false}>payment analytics article</Link> explains how to compare reporting with actual order and provider records.</p>
    </section>

    <section id="review-the-whole-recording" aria-labelledby="review-the-whole-recording-title">
      <h2 id="review-the-whole-recording-title">Review what the recording sees after the customer finishes typing</h2>
      <p>Session recording deserves its own decision. It may help explain an awkward interaction, but the team should identify the particular question, the pages needed and whether a controlled test can answer it first. A recording of every visit is not automatically the next step after an inconclusive chart.</p>
      <p>Review the chosen product’s actual masking behavior with appropriate test information. The important places include the populated address summary, validation message, gift note, receipt and return from a payment provider. Sensitive information can appear as ordinary page text after leaving the input where it was entered.</p>
      <p>Microsoft’s Clarity documentation provides a useful example of why settings need precise reading. Input boxes and dropdowns are masked in all its modes, while treatment of other page content depends on the mode and element settings. This describes Clarity’s documented behavior, not every recording product or every checkout implementation.</p>
      <p>Have the responsible team inspect what the approved test sends and what the stored recording displays. A safe looking replay is not, by itself, a complete review of the information sent to the service. Review access, sharing and retention for recordings too. A customer support colleague or outside agency should receive the evidence required for their task, not automatic access to everyone’s shopping history.</p>
      <p>Keep provider hosted card fields within their supported protection. Do not expose a payment form to a recording tool to fill a gap in the replay. The <Link href="/company/blog/checkout-scripts-browser-extension-permissions" prefetch={false}>checkout script article</Link> explains why protection of those fields and control of the surrounding page are separate questions.</p>
    </section>

    <section id="filters-have-boundaries" aria-labelledby="filters-have-boundaries-title">
      <h2 id="filters-have-boundaries-title">A filter helps only along the path it actually covers</h2>
      <p>A privacy setting is worth using, but it needs an understood boundary. Google Analytics’ data redaction can remove likely email addresses and configured URL parameters before collection in web data streams. Google describes email detection as best effort and says this feature does not prevent collection through Measurement Protocol or Data Import. The web setting therefore cannot be treated as a review of every way the business supplies data.</p>
      <p>Ask which website tags, server connections, imports and connected products receive the information. Keep collection narrow at its source and review each destination. Correcting one browser event while another integration sends the same customer details leaves the underlying problem unfinished.</p>
      <p>Likewise, changing recording settings may not change existing recordings. Microsoft says Clarity masking changes apply to new recordings and cannot be applied retroactively. If a review discovers unexpected information already collected, stop the offending collection through the approved process and involve the responsible privacy or security team. Establish the provider’s supported handling of existing data instead of assuming that a new mask repaired the past.</p>
      <p>Notice and consent choices need their own review under the applicable rules and product terms. A masked field does not establish that every other use of the information is permitted. The test should cover the customer’s actual choices and the resulting collection, not just the banner’s appearance.</p>
    </section>

    <section id="keep-the-review-with-the-change" aria-labelledby="keep-the-review-with-the-change-title">
      <h2 id="keep-the-review-with-the-change-title">Keep the measurement review with the checkout change</h2>
      <p>A new theme can turn an address into visible text in a different element. A revised confirmation can add a customer name to the title. A new agency can publish a tag without changing the payment connection. Treat those changes as reasons to repeat the relevant data checks with safe test information.</p>
      <p>Keep a short description of what the approved measurement collects, why it is needed, who can see it and who owns its settings. Retire a temporary investigation when it has answered its question. If the business wants to continue collection for another purpose, review that purpose explicitly.</p>
      <p>For Trolleys merchants, use the maintained <Link href="/developers/testing" prefetch={false}>checkout testing guidance</Link> to connect the customer journey to the approved integration. Your web and privacy teams still need to review the analytics and recording tools around it. Trolleys account approval does not approve those separate tools.</p>
      <p>The useful outcome is an address step that customers can finish and evidence that explains the improvement. Keeping a record of what every customer typed would be a much larger result than the business set out to achieve.</p>
    </section>
  </BlogArticlePage>;
}
