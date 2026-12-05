import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { checkoutAutofillArticle } from "./checkout-autofill-content";

export function CheckoutAutofillPage() {
  return <BlogArticlePage article={checkoutAutofillArticle}>
    <p>A customer returns to buy again. They remember saving a card, but checkout presents empty fields. To the merchant, payment appears available. To the customer, the store has forgotten something they already provided.</p>
    <p>The right repair depends on where that information was saved. Adding a “remember me” label without answering that question can create a promise your checkout does not keep.</p>

    <section id="which-memory" aria-labelledby="which-memory-title">
      <h2 id="which-memory-title">Whose saved information did the customer expect?</h2>
      <p>A browser can offer information it remembers. A store can present an eligible saved payment method through its configured provider. A digital wallet has its own recognition and confirmation experience. These are separate arrangements, even when the customer describes all three as a saved card.</p>
      <p>Start with the customer’s action: did they select a browser suggestion, sign in to the store or choose a payment button? Establish which supported feature should respond. A browser that offers nothing does not prove that a merchant’s stored payment reference has disappeared. Signing in to the store does not necessarily sign the customer into a separate wallet.</p>
      <p>MDN describes HTML autocomplete as a hint about what information a field expects and whether the browser may assist. It is not a command that guarantees a particular saved value will appear. The browser, the customer’s settings and the surrounding integration remain relevant.</p>
      <p>Test the reported browser and entry route with controlled information. A developer’s familiar browser profile can conceal the problem by supplying values the shopper does not have. A fresh profile proves a different condition. Both matter, but neither substitutes for understanding the complaint.</p>
    </section>

    <section id="the-whole-form" aria-labelledby="the-whole-form-title">
      <h2 id="the-whole-form-title">A filled card field can leave an unfinished form</h2>
      <p>Hosted payment fields and the merchant’s surrounding form can respond differently to autofill. The card number may be filled while a nearby expiry or name field remains empty. The visible result is frustrating: the customer selected their saved card, yet the store still says information is missing.</p>
      <p>For Microform specifically, Cybersource documents an autocomplete event that can supply a name and expiry values when the browser or extension provides them. Those properties may be absent. The surrounding integration must check what was actually supplied rather than assuming that one event completed every field.</p>
      <p>That is a product-specific example, not an instruction to transplant Microform code into Unified Checkout. Have the web team identify the installed product, its supported events and the fields it controls. Our <Link href="/developers/api-reference" prefetch={false}>checkout integration guide</Link> uses Unified Checkout for a Trolleys custom website; another connection needs its own confirmed implementation scope.</p>
      <p>The acceptance question is practical. After a supported suggestion is chosen, does the page recognize the resulting values and identify any remaining requirement? It should not demand that the customer type over valid information merely to trigger a validation message to disappear.</p>
    </section>

    <section id="keep-the-correction" aria-labelledby="keep-the-correction-title">
      <h2 id="keep-the-correction-title">Let the customer correct what was remembered</h2>
      <p>Saved information can be outdated or correct for another purpose. A shopper may want a gift delivered elsewhere while retaining their own billing details. MDN documents separate billing and shipping autocomplete hints. A clear form should preserve that distinction instead of repeatedly replacing the delivery address with a remembered billing address.</p>
      <p>Follow a correction through the whole purchase. Change the delivery address, revisit payment and review the final order. Check that the current delivery charge and permitted payment details belong to the choices the shopper just made. A convenient suggestion is not the customer’s agreement to every remembered value.</p>
      <p>Do not recover convenience by copying payment credentials into ordinary website fields or saving them in browser storage controlled by the store. Use the provider’s supported collection and saved payment features. PCI SSC expressly prohibits merchants from retaining card verification codes after authorization, even encrypted. A request to make the next purchase easier does not create an exception.</p>
      <p>Support should ask which step failed and which browser was used, not ask the customer to send their saved card or a recording containing payment details. For a Trolleys merchant, the <Link href="/developers/developer-tools#support-handoff" prefetch={false}>integration support handoff</Link> gives the web and account teams a safer way to connect the symptom with the actual setup.</p>
    </section>

    <section id="accept-both-paths" aria-labelledby="accept-both-paths-title">
      <h2 id="accept-both-paths-title">Accept checkout with and without saved information</h2>
      <p>Have the team demonstrate a supported autofill selection, a partial selection and manual entry without saved values. Include an address correction and a return to the payment area. Confirm that the customer can see what remains to be completed and continue using the keyboard as well as touch.</p>
      <p>If the chosen provider requires a fresh interaction after rebuilding the payment area, explain that requirement and preserve the permitted purchase details. Do not promise to retain sensitive fields through every refresh. If payment may already have been submitted, recover that original outcome before inviting another attempt.</p>
      <p>The merchant’s goal is a dependable return visit, not a permanently filled screen. Where saved information is available, it should reduce work. Where it is absent or wrong, the customer should still have a clear purchase they can finish.</p>
    </section>
  </BlogArticlePage>;
}
