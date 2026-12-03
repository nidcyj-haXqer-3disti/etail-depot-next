import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { wooScheduledWorkArticle } from "./woo-scheduled-work-content";

export function WooScheduledWorkPage() {
  return <BlogArticlePage article={wooScheduledWorkArticle}>
    <p>The first purchase after an update completes, so the store is handed back to its staff. Later, someone notices an order notification never arrived. A successful checkout proved that one purchase could be placed. It did not establish that every piece of background work had finished.</p>
    <p>WooCommerce uses scheduled actions for work that can happen outside the customer’s immediate page request. Installed extensions determine what that work includes. Reviewing it after an update is a way to find unfinished customer commitments before they become support complaints.</p>

    <section id="name-the-obligation" aria-labelledby="name-the-obligation-title">
      <h2 id="name-the-obligation-title">Find the customer obligation behind the job</h2>
      <p>Action Scheduler’s administration screen is available under WooCommerce, Status, Scheduled Actions. It can show an action’s status and log, and help locate work by its hook, arguments or group. The hook is the technical name of the work to run. It is a clue for the maintainer, not a description the merchant should have to interpret alone.</p>
      <p>Ask which plugin created the action and what completion would mean for the business. An email, an export and a payment operation have different consequences. The presence of Action Scheduler does not prove that a particular gateway uses it for a particular operation, or that the store has recurring payments enabled.</p>
      <p>Suppose an installed order export extension uses background jobs to send purchases to a supplier. A failed export could leave a paid order waiting in WooCommerce while the supplier knows nothing about it. The useful investigation connects the action to that order and checks the supplier’s record. Counting failed jobs alone would miss the delivery obligation.</p>
    </section>

    <section id="read-the-delay" aria-labelledby="read-the-delay-title">
      <h2 id="read-the-delay-title">Separate waiting work from broken work</h2>
      <p>Future work has a legitimate reason to remain pending. Due work that is getting older, repeated errors from the same extension, or orders that stop advancing deserve attention. Compare the affected work with its expected schedule and with the store’s behavior before the update.</p>
      <p>WooCommerce explains that the default WP Cron scheduling mechanism depends on site traffic, so low traffic can delay work. Stores can use other arrangements. Have the host or maintainer establish which scheduler actually runs this store and whether it is operating. A delay is not enough to blame the payment plugin.</p>
      <p>Preserve the action ID, relevant order reference, timing and recorded error for the responsible supplier. A failure that began with an update gives the team a useful boundary to investigate, but it still needs an explanation. Changing unrelated payment settings makes that explanation harder to find.</p>
    </section>

    <section id="decide-the-recovery" aria-labelledby="decide-the-recovery-title">
      <h2 id="decide-the-recovery-title">A failed job does not authorize a second payment</h2>
      <p>Action Scheduler documents that an action marked failed after a timeout can later become completed if its callbacks finish. More generally, a local interruption can leave the result of an external request unresolved. Read the current state and the actual destination’s records before treating a failed job as work that never happened.</p>
      <p>If an affected action can submit a financial operation, establish the original payment outcome through the supported gateway process before any rerun. A payment reference and its current result matter more than the scheduler label. The same reasoning applies to an export that may already have reached a supplier: sending it again could create a second instruction.</p>
      <p>Manual execution is an available administration function, not a universal recovery policy. The extension owner should identify the specific action that can be retried, how repeated execution is handled and which failure has been corrected. Bulk running unfamiliar work or deleting failed entries to clear the screen can obscure an unresolved obligation.</p>
    </section>

    <section id="finish-the-work" aria-labelledby="finish-the-work-title">
      <h2 id="finish-the-work-title">Close the customer’s case as well as the queue</h2>
      <p>Recovery is complete when the intended result is verified and the order history explains any intervention. Confirm that newly due work also progresses. Clearing yesterday’s backlog while today’s jobs fail leaves the store with the same problem.</p>
      <p>Use an <Link href="/company/blog/woocommerce-staging-live-payment-settings" prefetch={false}>isolated staging environment</Link> to reproduce the defect where practical. A copied queue can retain real customer and payment references, so its jobs need the same deliberate isolation as the checkout.</p>
      <p>Assign a person to review the affected orders and communicate any delay. Our <Link href="/company/blog/consuming-webhooks" prefetch={false}>article on unfinished payment notifications</Link> follows the related problem of a message arriving without the order work completing. In both cases, the merchant needs a finished customer outcome and an understandable record of how it was recovered.</p>
    </section>
  </BlogArticlePage>;
}
