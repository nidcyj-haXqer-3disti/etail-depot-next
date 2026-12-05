import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { microformReopeningCheckoutArticle } from "./microform-reopening-checkout-content";

export function MicroformReopeningCheckoutPage() {
  return <BlogArticlePage article={microformReopeningCheckoutArticle}>
    <p>Imagine a customer opening a payment panel, remembering a delivery detail and closing it to make a correction. On the second opening, the card area appears twice. Or it looks normal, but Pay becomes available before the replacement fields have finished loading.</p>
    <p>The first opening could have passed a demonstration perfectly. The defect belongs to what happens between visits to the same purchase. For a custom checkout using Cybersource Microform, that return journey deserves an explicit acceptance decision.</p>

    <section id="one-current-payment-view" aria-labelledby="one-current-payment-view-title">
      <h2 id="one-current-payment-view-title">One opening needs one current payment view</h2>
      <p>Closing a panel can mean hiding it or removing its contents. Those choices leave different work for the application when the customer returns. Ask the developer whether the existing payment fields are being reused or a new set is being created, and which opening owns the response to a customer action.</p>
      <p>Microform v2 documents separate operations for unloading a field, permanently disposing of it and removing an event subscription. These are not interchangeable instructions to dispose of everything whenever a panel closes. The implementation needs a consistent approach appropriate to the installed integration.</p>
      <p>Its error reference also distinguishes loading an already loaded field from creating a duplicate field type. Those findings can explain repeated initialization. They do not, by themselves, prove that a customer was charged twice.</p>
      <p>Have the team examine delayed work as well as visible duplicates. If the customer closes the panel while setup is pending, a later completion must not make an abandoned view act on the reopened purchase. Repeated openings should not accumulate handlers that respond several times to one click or keyboard submission.</p>
    </section>

    <section id="three-different-checks" aria-labelledby="three-different-checks-title">
      <h2 id="three-different-checks-title">Ready fields and a complete order are different checks</h2>
      <p>Loading the library, loading the hosted fields and accepting their input are separate observations. Microform’s field load event indicates readiness for input. Its validation errors concern the information or parameters used for token creation. Neither establishes that the merchant has a complete order.</p>
      <p>Suppose the customer changes to a delivery service requiring an appointment reference. Valid card information does not supply that reference. The application must check its own delivery requirement, including after the panel reopens, while using the provider’s supported validation for the hosted payment fields.</p>
      <p>Make the two corrections distinguishable. A missing delivery answer should return the customer to that answer without claiming the card was declined. A payment field error needs the provider’s permitted correction. W3C’s form guidance calls for accessible validation feedback and also notes that browser validation does not replace server validation. The store’s authoritative order checks still matter.</p>
      <p>A failed library or field load is a different condition again. The buyer cannot correct it by entering another card. Show that payment is unavailable and provide the supported recovery route. If the business creates an unpaid order to preserve the purchase, keep that state explicit; an unavailable payment component must not become a paid order or an unexplained fulfillment instruction.</p>
    </section>

    <section id="return-after-a-pause" aria-labelledby="return-after-a-pause-title">
      <h2 id="return-after-a-pause-title">A restored page can bring back yesterday’s readiness</h2>
      <p>The browser introduces another return path. MDN documents page restoration from a frozen state and navigation back to a page from the browser’s history cache. A familiar screen can return without representing a newly prepared payment session.</p>
      <p>Test the supported browsers after a pause, a history return and restoration of a suspended page. Have the developer establish the current context’s validity and the purchase’s state before treating the payment view as ready. A remembered ready indicator or an old countdown is not evidence that the provider still accepts that context.</p>
      <p>Microform’s documentation distinguishes an expired capture context from other loading and token errors. Follow the recovery for the actual integration and result. Do not copy a Unified Checkout method or lifetime into Microform merely because both products use payment sessions.</p>
      <p>Before submission, preserve permitted order information while rechecking changed price, availability and delivery terms. After a payment may have been submitted, find its original result before inviting another attempt. Our <Link href="/company/blog/checkout-session-expiry-recovery" prefetch={false}>session expiry article</Link> develops that customer promise.</p>
    </section>

    <section id="accept-the-return-journey" aria-labelledby="accept-the-return-journey-title">
      <h2 id="accept-the-return-journey-title">Accept the return journey as part of checkout</h2>
      <p>Use the approved test arrangement to close the panel during loading, reopen it repeatedly, correct both kinds of field error and return after a pause. Include a failed load and a supported recovery. Inspect the resulting order and payment records, not only whether a second set of fields appeared.</p>
      <p>A Microform token is not a payment approval. The application must still establish the supported payment result for the intended order. Keep one understandable purchase history when the customer returns, including any unresolved attempt.</p>
      <p>Trolleys’ <Link href="/developers/api-reference" prefetch={false}>custom checkout guide</Link> uses Unified Checkout. If your team proposes Microform, confirm its account support and implementation scope before applying these lifecycle details. For the merchant, the result to demonstrate is a customer who can leave the payment view and return without losing the purchase, bypassing a requirement or unknowingly starting the same payment again.</p>
    </section>
  </BlogArticlePage>;
}
