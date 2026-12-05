import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { customerFieldMappingArticle } from "./customer-field-mapping-content";

export function CustomerFieldMappingPage() {
  return <BlogArticlePage article={customerFieldMappingArticle}>
    <p>Consider a customer whose billing address includes a long building name and a suite. The checkout accepts the complete address. Somewhere between the saved order and the payment request, the connection cuts off the end of a field. The customer sees an address problem and types the same correct address again.</p>
    <p>In this hypothetical order, better instructions to the shopper would not repair the connection. The merchant needs to know what the customer supplied, what the store retained and what the gateway received. Those can be three different answers even when the checkout looks finished.</p>

    <section id="where-the-answer-changed" aria-labelledby="where-the-answer-changed-title">
      <h2 id="where-the-answer-changed-title">Find where the customer’s answer changed</h2>
      <p>Start with the purpose of the information. The billing address belongs to the card account; the delivery address tells the merchant where to send the purchase. A connection should not silently substitute one for the other because its sample request has only one address. Our <Link href="/company/blog/billing-address" prefetch={false}>billing address article</Link> explains why the difference matters when interpreting a payment result.</p>
      <p>Then examine the translation. A single address box in the storefront may feed several fields in the request. A long line may exceed the limit of the actual processor. Putting the overflow into a spare field is not automatically a supported solution, especially if that field serves another purpose.</p>
      <p>Cybersource’s billing street field lists different limits by processor. Its Visa Platform Connect guidance also describes downstream truncation that can affect address verification. A complete address displayed in the merchant’s order therefore does not establish that the issuer received the same detail. Have the web team confirm the applicable mapping and its limits before choosing abbreviations or splitting lines.</p>
      <p>Names deserve the same attention. W3C’s guidance explains why assumptions about name order, spaces and permitted characters exclude legitimate people. Test accented names, apostrophes and longer family names in the store’s supported flow. Inspect the saved order and the submitted values, rather than stopping when the browser accepts them.</p>
      <p>Preserving text in the store does not establish that every payment processor transmits it unchanged. Cybersource documents processor-specific character handling for billing addresses. Establish what the chosen connection supports, preserve the customer’s original information where it belongs and make any necessary correction understandable. Do not silently invent a different name or address to get a request through.</p>
    </section>

    <section id="keep-the-code-intact" aria-labelledby="keep-the-code-intact-title">
      <h2 id="keep-the-code-intact-title">A postal code is an identifier</h2>
      <p>A ZIP code beginning with zero can lose that zero when a system treats it as an ordinary number. The screen may have collected the right five characters while an intermediate calculation or import stores four. Adding a zero later by guesswork is not a sound repair for the general problem.</p>
      <p>Keep postal codes as text through the order and request mapping. Cybersource defines its billing postal code as a string and documents country-specific formats. Canadian postal codes include letters; a numeric-only rule cannot represent them. A phone’s numeric keyboard can be convenient for a particular country without determining the underlying data type or every country’s validation.</p>
      <p>Country and state selections need an equally explicit connection. The shopper can see a familiar country name while the payment request uses the required code. Cybersource’s billing country field expects a two-character ISO country code, and its administrative area field has its own state or province requirements. A translated display label is not necessarily the value the API accepts.</p>
      <p>Check what happens when the customer changes countries after choosing a state. The visible form, saved order and request should describe the same place. Keeping a previous state selection behind a newly chosen country is a mapping error, not an invitation for the shopper to try a different card.</p>
    </section>

    <section id="optional-for-this-request" aria-labelledby="optional-for-this-request-title">
      <h2 id="optional-for-this-request-title">Optional belongs to a particular request</h2>
      <p>An unfilled box on a demonstration page does not establish that the corresponding payment field can be omitted. Cybersource makes some billing fields optional when an account is configured for relaxed address requirements. Other services can impose their own requirements. The team must establish the rules for this account, operation and payment method.</p>
      <p>Where information is legitimately unavailable, have the developer follow the documented omission rules. Do not assume that leaving a field out, sending an empty string and supplying a placeholder mean the same thing. A made-up postal code gives the system an answer while removing its connection to the customer.</p>
      <p>Explain a genuine requirement at the point of entry. If the operation cannot proceed without a detail, a field marked optional sets the buyer up for a later failure. If the account permits omission, collecting extra information merely because it appeared in sample code adds work without an established purpose.</p>
    </section>

    <section id="accept-realistic-details" aria-labelledby="accept-realistic-details-title">
      <h2 id="accept-realistic-details-title">Approve the connection with realistic details</h2>
      <p>A launch test should include the kinds of names and addresses the business intends to serve, using appropriate test data rather than customer records. Include a long address, a unit, a leading postal zero and a country change. Follow each value through the supported test flow and inspect the actual request mapping and resulting records.</p>
      <p>For a Trolleys merchant, bring a reproducible field problem to the web team and <Link href="/developers/developer-tools#support-handoff" prefetch={false}>integration support</Link> with the affected operation, field and safe error details. Keep personal addresses and payment credentials out of ordinary troubleshooting messages. If a payment may already exist, establish its result before inviting another attempt.</p>
      <p>For the customer with the long building name, the repair is complete when the supported mapping preserves the address’s meaning and any required correction is clear. Repeatedly entering the same valid address should no longer be the store’s answer to a translation error.</p>
    </section>
  </BlogArticlePage>;
}
