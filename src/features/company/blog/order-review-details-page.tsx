import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { orderReviewDetailsArticle } from "./order-review-details-content";

export function OrderReviewDetailsPage() {
  return <BlogArticlePage article={orderReviewDetailsArticle}>
    <p>Two notebooks cost the same. One is blue and engraved for a birthday. The other is black and unpersonalized. A compact checkout can make both purchases look identical: the product name, a small stock image and a total.</p>
    <p>The payment amount may be correct for either order. That does not help the buyer confirm which one the store is about to make.</p>
    <p>An order summary earns its space by helping someone catch a consequential mistake. Reducing it to a receipt total removes precisely the detail that can make the review worthwhile.</p>
    <section id="recognize-the-purchase" aria-labelledby="recognize-the-purchase-title">
      <h2 id="recognize-the-purchase-title">Show the decision the customer made</h2>
      <p>Start with what could plausibly be wrong: the size, finish, quantity, engraving, delivery destination or service date. Give those details recognizable labels. A stock code may identify the item perfectly inside the business while telling the customer very little.</p>
      <p>An image helps when it represents the selected product or variant. A photograph of the blue notebook beside the text “Black” creates a new question instead of answering one. If an accurate custom preview is unavailable, preserve the actual choices in text rather than displaying a reassuring picture of something else.</p>
      <p>Keep essential differences outside the image too. Tiny lettering in an engraving preview is a poor substitute for readable text. A customer should be able to verify the spelling, including punctuation and capitalization where those affect the finished product, without inspecting pixels.</p>
      <p>Shopify documents line item properties for choices such as personalization. Those details can be carried with the product into the cart and order. Its Cart API documentation also distinguishes private properties hidden at checkout from information customers can see. Saving a choice somewhere in the system therefore does not establish that the buyer had a chance to review it.</p>
      <p>The same distinction applies to a product page wallet. The order must retain the chosen option, and the customer needs a meaningful opportunity to recognize it in the supported flow. Our <Link href="/company/blog/product-page-wallet-checkout-cart" prefetch={false}>product page checkout article</Link> examines what can disappear when a shortcut bypasses the cart.</p>
    </section>
    <section id="make-review-useful" aria-labelledby="make-review-useful-title">
      <h2 id="make-review-useful-title">A summary can be compact and still useful</h2>
      <p>Collapsing an order summary is a space decision. It should not turn important purchase details into a secret. Keep the control understandable, show that more information is available and preserve the current total. Decide which high consequence detail deserves to remain visible even when the rest is closed.</p>
      <p>A long personalization message may need more room than the product name. Let the customer reveal the complete text and correct it without losing other choices. Truncation can be useful for scanning, but a preview that ends just before the misspelled surname cannot be the only review.</p>
      <p>The correction matters as much as the display. If changing an engraving sends the buyer back to an empty product form, the summary has exposed the error without making it reasonable to fix. Return them to the relevant choice, preserve unrelated information and show any resulting price or delivery change before commitment.</p>
      <p>W3C’s error prevention criterion for relevant financial and legal submissions allows safeguards such as reversibility, error checking with correction, or review and correction before final submission. It does not require every store to add an extra confirmation page. A clear review within the existing flow can be the more useful design, provided it supports the actual task.</p>
      <p>Evaluate the summary with an order someone could easily misunderstand. Choose two similar variants, a long customization, an edited quantity and a delivery address different from billing. Ask the reviewer what will arrive and where it will go. A working payment button says little about whether they can answer.</p>
      <p>For a Trolleys checkout project, keep those order details alongside the <Link href="/developers/testing#customer-journey" prefetch={false}>order and payment record checks</Link>. The store’s fulfillment record must carry the agreed choices, while the payment record must carry the correct amount and reference. Neither record can substitute for the other.</p>
      <p>The best summary is rarely the one that fits the most information into the smallest box. It is the one that lets the customer notice the wrong notebook before the merchant engraves it.</p>
    </section>
  </BlogArticlePage>;
}
