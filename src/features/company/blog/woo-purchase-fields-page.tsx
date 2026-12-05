import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { wooPurchaseFieldsArticle } from "./woo-purchase-fields-content";

export function WooPurchaseFieldsPage() {
  return <BlogArticlePage article={wooPurchaseFieldsArticle}>
    <p>Imagine a store that needs a delivery appointment reference for a particular service. After a checkout redesign, the familiar box is still visible and a test payment succeeds. But the dispatch export has an empty reference, so staff must contact the buyer before arranging the delivery they already sold.</p>
    <p>Before approving the redesigned checkout, the merchant needs to follow that reference beyond the form. Who supplies it, which delivery does it describe and can dispatch find it without asking the buyer again? Those answers determine whether the field has survived the move.</p>

    <section id="what-the-answer-belongs-to" aria-labelledby="what-the-answer-belongs-to-title">
      <h2 id="what-the-answer-belongs-to-title">Decide what the answer belongs to</h2>
      <p>Start with the operational need already agreed by the merchant. An appointment reference for this delivery is different from a reusable customer contact preference. Carrying the previous appointment into a new order could be worse than asking for it again.</p>
      <p>WooCommerce’s additional field system distinguishes contact, address and order information. Order information is saved with the purchase and is not automatically reused as the next order’s answer. Address fields follow a different model, including separate shipping and billing values. Choosing a location therefore affects more than where the box appears.</p>
      <p>Write the intended meaning in the handoff to the web team. For the delivery example, identify which service requires the reference, whether a returning buyer should enter a new value and which staff process receives it. Keep a purchase specific answer tied to the original order even if the customer later changes account details.</p>
      <p>Also check the rule when the customer changes the purchase. If another delivery service does not require an appointment, the form should apply the agreed condition consistently. A field marked optional must not become a hidden requirement in the dispatch system. Our <Link href="/company/blog/checkout-phone-company-fields" prefetch={false}>article on field purpose</Link> addresses that earlier business decision.</p>
    </section>

    <section id="replace-the-field" aria-labelledby="replace-the-field-title">
      <h2 id="replace-the-field-title">Replace the field without losing its meaning</h2>
      <p>A field editor and a payment gateway are separate dependencies. The gateway can support Checkout Blocks while the extension supplying the appointment field supports only classic checkout. WooCommerce’s own Checkout Field Editor documentation, for example, explicitly limits that extension to the legacy checkout.</p>
      <p>Confirm the exact editor, installed version and checkout experience before replacing it. If a necessary editor no longer supports the chosen combination, agree a supported replacement or retain a supported existing route while the gap is resolved. Removing the field to make the payment screen work changes the purchase requirement.</p>
      <p>The developer should establish how the old and new field values connect to stored orders and downstream tools. A replacement can display the same label while using a different internal field identity. The merchant’s acceptance question is whether staff and integrations still retrieve the intended answer, including from earlier purchases.</p>
      <p>Check an empty answer and an unacceptable answer as well as a valid one. WooCommerce provides validation for submitted additional fields. The requirement needs to be enforced when the purchase is processed, with a useful correction for the customer; a required marker beside an input is insufficient evidence.</p>
    </section>

    <section id="follow-the-shortcut" aria-labelledby="follow-the-shortcut-title">
      <h2 id="follow-the-shortcut-title">The express route must produce a complete purchase</h2>
      <p>Follow every enabled entry point that can reach this purchase. A customer using an express button on a product or cart page may never visit the form where the team placed the appointment field. The method’s logo does not establish what information that particular route collects.</p>
      <p>WooCommerce’s Stripe extension documents this distinction explicitly: treatment depends on how a custom field is registered and where express checkout starts. A required additional field absent from a product or cart route can prevent completion, while some legacy field registrations are not enforced by block checkout. Those are that extension’s documented rules, not a description of every gateway.</p>
      <p>For the store’s actual connection, demonstrate both the valid purchase and the missing required answer. Establish whether the supported route collects the detail, returns the buyer to an appropriate step or makes that shortcut unavailable for the affected purchase. Do not silently accept an incomplete order or encourage repeated payments as a way to discover the answer.</p>
      <p>A returning shopper needs a separate check. Saved contact and payment details may be useful while the delivery reference still belongs to today’s order. Inspect the value actually saved after the buyer edits it, rather than assuming a remembered customer means a complete new purchase.</p>
    </section>

    <section id="where-the-answer-is-used" aria-labelledby="where-the-answer-is-used-title">
      <h2 id="where-the-answer-is-used-title">Finish where the answer is used</h2>
      <p>Give the completed test order to the person arranging delivery. Have them find the reference through their ordinary screen or export and explain which purchase it belongs to. If the answer reached WooCommerce but never reached dispatch, the integration remains unfinished.</p>
      <p>Use the account’s supported test setup and preserve the order and payment references. The <Link href="/resources/woocommerce-gateway-integration" prefetch={false}>Trolleys WooCommerce guide</Link> covers the approved Visa Acceptance Solutions connection. Its payment setup does not certify every checkout editor, field or express customization.</p>
      <p>The migration is ready when the customer can supply the necessary detail, correct it and see it used for the intended order. That is a stronger result than restoring a familiar box to a new checkout layout.</p>
    </section>
  </BlogArticlePage>;
}
