import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { cybersourceCheckoutChoiceArticle } from "./cybersource-checkout-choice-content";

export function CybersourceCheckoutChoicePage() {
  return <BlogArticlePage article={cybersourceCheckoutChoiceArticle}>
    <p>Imagine a furniture seller commissioning a custom checkout. Customers choose upholstery, confirm delivery arrangements and pay against an order the store has carefully assembled. The designer wants the card fields to look like every other input. The owner also wants to add supported wallet choices without commissioning another payment project.</p>
    <p>Those wishes concern different parts of the connection. Comparing Cybersource Microform with Unified Checkout helps the merchant decide what the business is buying and what its own team will continue maintaining.</p>
    <p>For a Trolleys store, our <Link href="/developers/api-reference" prefetch={false}>custom website integration guide</Link> uses Cybersource Unified Checkout: your server creates an authenticated session, the website displays hosted payment fields and your server verifies the outcome. The implementation team confirms the account access and enabled methods; your web team connects that flow to the purchase. A Microform proposal needs its own confirmed account support and scope.</p>

    <section id="name-the-deliverable" aria-labelledby="name-the-deliverable-title">
      <h2 id="name-the-deliverable-title">Name the deliverable behind the demonstration</h2>
      <p>Microform v2 replaces sensitive payment inputs with Cybersource hosted fields. The collected details become a token that a supported payment service can use. Receiving that token does not itself establish authorization or collection. The proposed integration still needs a defined processing flow and a verified result.</p>
      <p>Unified Checkout supplies a payment interface that can present supported cards, wallets and other methods. It uses server configuration and a browser library. Its documented arrangements can handle payment processing or return a transient token for a separate processing flow. The product name alone therefore does not tell the merchant which result the application will receive.</p>
      <p>Ask the developer to name the chosen product, version, enabled services and processing arrangement in the proposal. A demonstration that ends when payment details are collected proves less than one that also establishes the payment outcome. Equally, a completed processing flow must not be followed by an unnecessary second payment request.</p>
      <p>For the furniture seller, the practical comparison is how much of the approved purchase experience each supported arrangement supplies, and which remaining work has an owner. The two products are not interchangeable scripts for the same design.</p>
    </section>

    <section id="design-within-the-boundary" aria-labelledby="design-within-the-boundary-title">
      <h2 id="design-within-the-boundary-title">A hosted field has its own design boundary</h2>
      <p>Microform’s payment inputs live inside provider hosted frames. Its v2 styling interface accepts a documented subset of properties for the text inside those frames; unsupported properties are not applied. The store’s theme can arrange the surrounding page, but it cannot treat every part of a hosted input as an ordinary local field.</p>
      <p>A request to match typography may fit the supported styling options. A demand to reproduce every detail of a bespoke input might not. Have the developer demonstrate the intended appearance using the actual component before the merchant approves a flat design mockup.</p>
      <p>For either product, assess the supported customization of the chosen version. Include focus, incomplete entries, corrected errors and a narrow phone screen. A field that looks convincing while empty can behave differently when a customer is trying to finish. The <Link href="/company/blog/card-field-errors-before-payment" prefetch={false}>article on payment field feedback</Link> follows those customer decisions.</p>
      <p>Do not replace hosted payment inputs with ordinary fields or copy their sensitive contents into another form to achieve a visual effect. Change the design requirement or choose another supported arrangement. The boundary is part of the product being purchased.</p>
    </section>

    <section id="own-the-purchase" aria-labelledby="own-the-purchase-title">
      <h2 id="own-the-purchase-title">The provider’s component does not own your order</h2>
      <p>The furniture seller still owns the upholstery choice, delivery promise and final price. Its application must keep the payment associated with that purchase and distinguish a collected payment from an authorization awaiting capture. A provider component cannot decide whether a later delivery change is acceptable to the customer.</p>
      <p>Compare the work after an interruption too. If the customer closes the page, staff need a way to find the original payment outcome. If the order changes, the integration needs its supported recovery and update behavior. If the customer requests a refund, the relevant operation must remain linked to the purchase.</p>
      <p>These responsibilities belong in both proposals. Unified Checkout can supply more of a particular payment experience without replacing the merchant’s order records. Microform can serve a tailored page without making token collection the end of payment processing. Price the actual remaining implementation and support work.</p>
    </section>

    <section id="approve-the-scope" aria-labelledby="approve-the-scope-title">
      <h2 id="approve-the-scope-title">Approve the supported scope before the build</h2>
      <p>Accept the project against a representative purchase, its verified payment result and the staff workflow that follows. Name the person responsible for provider changes and the store’s custom code. The stronger proposal is the one the merchant can operate and maintain after the demonstration ends.</p>
    </section>
  </BlogArticlePage>;
}
