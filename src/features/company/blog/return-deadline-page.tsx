import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { returnDeadlineArticle } from "./return-deadline-content";

export function ReturnDeadlinePage() {
  return <BlogArticlePage article={returnDeadlineArticle}>
    <p>The customer requested a return on Friday. Your team answered on Monday. The parcel reached the warehouse the following week, and someone marked it late.</p>
    <p>Before defending that decision, find out which event the deadline was meant to cover. Requesting permission, handing a parcel to a carrier and getting it through your receiving desk are three different events. A policy that says only “return within thirty days” can leave staff and customers counting different things.</p>
    <p>The practical problem is bigger during holiday returns. An extension may cover the purchase, an old email may carry an earlier date, and the label may stop opening before the customer uses it. The calendar is rarely the only record you need.</p>

    <section id="which-date-matters" aria-labelledby="which-date-matters-title">
      <h2 id="which-date-matters-title">Find the deadline that belongs to this order</h2>
      <p>Start with the terms supplied for the purchase and any later extension the business gave that customer. Establish when the relevant period began, what the buyer had to do before it ended and which items it covered. A product exception or a split delivery can make a generic calculation unreliable.</p>
      <p>Then put the actual events beside those terms. When did the customer contact you? When did you send usable instructions? When was the parcel handed over, and when did it arrive? A label creation date does not establish that the customer shipped the goods. Equally, a warehouse entry made after a busy weekend does not establish that the carrier delivered late.</p>
      <p>If the handoff date is unclear, look for the carrier record or the customer’s drop-off receipt rather than choosing whichever date closes the case fastest. Keep an unresolved gap visible. The purpose is to make a defensible decision from what happened, not to reconstruct a cleaner history.</p>
      <p>Software settings deserve the same care. Shopify, for example, lets a return window start from an item’s delivery or the final item’s delivery, and says changes to return rules apply to future orders. That describes Shopify’s configurable process. It does not supply a universal return period or make the current setting the policy for every earlier sale.</p>
      <p>If the return really falls outside the applicable ordinary window, explain the relevant date and rule, then identify who can consider an exception. A defective item, an incorrect shipment or an unresolved warranty claim may raise a different issue from a buyer changing their mind. Do not use the ordinary return clock to dispose of that question without reviewing the actual terms and requirements.</p>
    </section>

    <section id="the-holiday-promise" aria-labelledby="the-holiday-promise-title">
      <h2 id="the-holiday-promise-title">A holiday extension must reach the people enforcing it</h2>
      <p>“Extended holiday returns” is an offer, not a complete operating instruction. Staff need to know which purchase dates and items qualify, the extended cutoff, what the customer must do by that date and any exception disclosed with the offer. Write that down before the first parcel arrives.</p>
      <p>Consider a customer whose order confirmation promises a later cutoff while the return form rejects the request using the normal window. The form has not settled the disagreement. Find the promise that accompanied the order and give the customer a working way to use it. Our article on <Link href="/company/blog/return-terms-before-purchase" prefetch={false}>return terms before purchase</Link> explains why the short promise and the full policy need to agree.</p>
      <p>Check the handoff between campaign, customer service and warehouse teams. A seasonal agent should be able to identify the extension without relying on a colleague’s memory. If a manager makes an individual exception, record its scope with the case and give the customer the same dates in writing.</p>
      <p>Do not assume a holiday extension changes everything else. It may extend the time to request a return while leaving an accurately disclosed product restriction unchanged. Conversely, a late internal response should not silently erase an extension already given. Establish the actual commitment and keep the reason for any further decision.</p>
    </section>

    <section id="the-label-is-another-clock" aria-labelledby="the-label-is-another-clock-title">
      <h2 id="the-label-is-another-clock-title">An expired label is a shipping problem to investigate</h2>
      <p>First establish what expired. The link in an email may no longer open even though a saved label is usable. A label may have reached its own limit. Or the customer may be seeing the store’s return-window message rather than a carrier error.</p>
      <p>These differences are real. Shopify’s return-label documentation lists separate expiration rules for supported labels and, for UPS labels bought through that workflow, a shorter lifetime for the download URL than for the label itself. Check the actual label provider and service instead of applying one remembered rule to every return.</p>
      <p>Where the return is approved, use the supported process to resend access or supply the appropriate replacement. Connect any new tracking reference to the existing return and tell the customer which instructions to follow. Do not create another refund simply because the shipping document changed.</p>
      <p>Also establish whether your team’s delay or an unusable instruction affected the customer’s ability to send the item. Record that fact before deciding the return is too late. A working new label alone does not explain whether the deadline was extended; the customer needs that answer as well.</p>
      <p>When the parcel arrives, carry the agreed terms and return reference into <Link href="/company/blog/return-parcel-warehouse-refund-handoff" prefetch={false}>the receiving handoff</Link>. If a refund follows, the original payment, approved amount and verified result remain separate records. Trolleys, an Etail Depot service, helps merchants with <Link href="/services/refunds" prefetch={false}>the payment side of that refund</Link>; your business owns the return decision and the instructions it gives the customer.</p>
      <p>A useful answer does more than announce that time ran out. It shows which promise applied, what the customer did and what the business will do next.</p>
    </section>
  </BlogArticlePage>;
}
