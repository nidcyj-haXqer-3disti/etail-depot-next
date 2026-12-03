import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { substitutionChoiceArticle } from "./substitution-choice-content";

export function SubstitutionChoicePage() {
  return <BlogArticlePage article={substitutionChoiceArticle}>
    <p>The cartridge the customer ordered is unavailable. Another costs the same and looks almost identical. Substituting it would let the parcel leave on time.</p>
    <p>It also fits a different printer.</p>
    <p>Price is only one part of a purchase. Compatibility, size, color, quantity and a particular use can matter more to the buyer than the feature a member of staff considers an upgrade. A substitution policy earns its place before payment by explaining which decisions the customer is giving the store permission to make.</p>

    <section id="agree-the-alternative" aria-labelledby="agree-the-alternative-title">
      <h2 id="agree-the-alternative-title">Let the customer define an acceptable alternative</h2>
      <p>Start with the choices the business can actually honor. A customer might allow a named replacement, ask to be contacted before a change or decline replacements for a particular item. These are different instructions. Do not offer “Contact me first” if the warehouse will send its preferred alternative whenever the customer cannot answer quickly.</p>
      <p>Make the choice specific enough to survive the handoff. “Another color is fine” does not necessarily allow another size. A spending ceiling limits price; it does not establish that any product below that price serves the same purpose. If the business offers a broader choice made by staff, explain its boundaries and give the customer a meaningful way to decline it.</p>
      <p>Target’s app provides one concrete example: eligible orders can include a preferred substitute for an item, with other substitution choices depending on the fulfillment method. Its guidance also says the substitute’s price can change the final total. Those are Target’s arrangements, not features every store can reproduce by adding a checkbox.</p>
      <p>Make an existing preference visible when it is reused. Someone who accepted a different color last month may be buying a matching set today. A stored choice should be recognizable and changeable in the current purchase, rather than becoming an unexplained permanent instruction.</p>
      <p>The US FTC’s guidance for backordered merchandise says a merchant cannot send a materially different substitute without the customer’s express agreement beforehand. Its discussion includes features such as design, color and intended use, not merely price. For orders covered by the merchandise rule, an unavailable item also calls for the applicable delay or refund process. A general statement that stock may change should not be treated as an answer to either question.</p>
    </section>

    <section id="the-rest-of-the-basket" aria-labelledby="the-rest-of-the-basket-title">
      <h2 id="the-rest-of-the-basket-title">One missing item can change the value of the whole basket</h2>
      <p>The cartridge buyer also ordered paper and paid for fast delivery. Sending the paper alone may satisfy two lines on the packing list while missing the reason for the purchase. Where the supported process allows it, give the customer a way to say that the remaining items should wait for a decision about the essential one.</p>
      <p>A smaller pack can make the substitution look cheaper while supplying less. A larger pack can keep the unit price attractive while increasing the bill. Show the relevant quantity and resulting price when asking the customer to choose. Do not make them calculate what changed from two similar product photographs.</p>
      <p>Review the whole total too. Removing an item can affect a bundle discount, delivery threshold or promotion. Explain the treatment under the purchase terms before committing to the revised order. A customer who refuses a replacement should not discover an unexplained extra delivery charge only after the remaining goods arrive.</p>
      <p>If you need a response, say how the store will contact the buyer and what happens if none arrives. Follow the instruction already agreed. A missed message does not expand a limited permission into authority for a different product. Keep a substitution decision distinct from any separate notice and response rules for delayed shipment.</p>
      <p>The payment needs its own check. Agreement to a more expensive item does not increase an issuer’s approval, and reducing an order does not prove that a captured payment has been adjusted. Our <Link href="/company/blog/weighted-goods-final-payment" prefetch={false}>final payment amount article</Link> explains how the accepted order and supported payment action stay connected.</p>
    </section>

    <section id="carry-the-choice" aria-labelledby="carry-the-choice-title">
      <h2 id="carry-the-choice-title">Carry the choice from checkout to the person packing</h2>
      <p>The useful record identifies the original item, the permitted alternative or limitation, any later customer decision and the item actually supplied. Keep that with the order the fulfillment team uses. An instruction visible only in the customer’s browser cannot guide a packer working from another system.</p>
      <p>Let the customer review the choice before payment, including through a wallet or a quick checkout. Then confirm what was supplied and what the final payment represents. Our <Link href="/company/blog/order-summary-variants-personalization" prefetch={false}>order summary article</Link> explains why an accurate total can still conceal the wrong purchase.</p>
      <p>If a shopping assistant handles the replacement conversation, carry the same product decision into the merchant’s order. Keep the original instruction, the specific alternative offered and the resulting decision together. A handoff to the buyer should show what still needs an answer; a return to the assistant should preserve that answer. Do not let the packer infer permission from a chat summary saying that the order was updated. Our <Link href="/company/blog/ai-shopping-order-recovery" prefetch={false}>AI shopping recovery article</Link> follows the purchase when responsibility changes during checkout.</p>
      <p>For a Trolleys merchant, the store and fulfillment software own these product choices. The payment connection must use the correct agreed amount through the supported account process. A successful payment result does not decide whether an alternative is acceptable to the buyer.</p>
      <p>A good replacement saves the customer a second search. A poor one creates a return and leaves the original need unmet. The difference begins with understanding what mattered about the item before the shelf became empty.</p>
    </section>
  </BlogArticlePage>;
}
