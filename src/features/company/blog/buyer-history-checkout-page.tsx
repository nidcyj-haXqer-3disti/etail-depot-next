import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { buyerHistoryCheckoutArticle } from "./buyer-history-checkout-content";

export function BuyerHistoryCheckoutPage() {
  return <BlogArticlePage article={buyerHistoryCheckoutArticle}>
    <p>A shopper has visited the store several times to compare a jacket. Today they are ready to place their first order. Beside them in a report sits another shopper who bought last year, has forgotten their password and wants to continue as a guest.</p>
    <p>Which one is returning? Both answers can be useful, depending on the question. The first has visited before. The second has purchased before. A checkout review that treats those relationships as interchangeable can send the merchant toward the wrong change.</p>
    <p>Before deciding that new buyers need more reassurance or returning buyers need a faster shortcut, establish what the groups actually contain.</p>

    <section id="which-relationship" aria-labelledby="which-relationship-title">
      <h2 id="which-relationship-title">Name the relationship you are measuring</h2>
      <p>Google Analytics defines new and returning users through recorded visits or sessions. Its new user metric uses the first visit or first open event. These are not definitions of whether someone has previously bought from your store.</p>
      <p>Shopify’s New vs returning customers report uses order history: a first order distinguishes a first time customer from someone with a previous order. That is a purchase relationship. It still does not tell you how many unsuccessful checkout starts belonged to either group, because a customer sales report describes customers who ordered.</p>
      <p>Saved details describe another relationship. Someone making their first purchase from your store may already use an accelerated checkout service elsewhere. Someone who has bought from you repeatedly may choose manual entry today. Our <Link href="/company/blog/accelerated-guest-checkout" prefetch={false}>accelerated guest checkout article</Link> separates store accounts from wallet and checkout service recognition.</p>
      <p>Use labels with those limits built in: known prior buyer, no prior order in the available store history, and history unavailable. Record whether the customer used guest checkout or verified sign in separately. A guest is not automatically a new buyer, and unavailable history is not evidence of a first purchase.</p>
    </section>

    <section id="before-the-result" aria-labelledby="before-the-result-title">
      <h2 id="before-the-result-title">Define the group before seeing the purchase</h2>
      <p>For an experiment, use buyer history available at assignment and keep that classification fixed for the comparison. Microsoft Research recommends segments whose membership is not changed by the treatment. Otherwise a successful first purchase could move someone into a returning group while an unfinished first purchase leaves someone classified as new.</p>
      <p>Store reports also have different time rules. Shopify explains that some customer reports use a customer’s whole order history, including purchases after the selected reporting period. Read the definition of the specific report before using its current customer label to reconstruct who was a prior buyer when a checkout began.</p>
      <p>Identification can be uneven. A signed in customer may have an available purchase history, while an anonymous visitor does not. If a proposed design encourages more sign ins, the share of identifiable shoppers could change too. Comparing only people successfully identified after the change can exclude different journeys on each side.</p>
      <p>Do not add a compulsory account step just to improve the report. Keep unidentified starts visible and state how much of the audience they represent. Use only the store’s permitted, supported handling of customer records. A matching email typed into a form is not permission to reveal someone’s earlier purchases.</p>
      <p>Within each group, count all eligible assigned starts and the paid orders they eventually produce using the same completion window. A report containing only successful first purchases and successful repeat purchases has already removed the unfinished journeys needed to compare friction.</p>
    </section>

    <section id="different-obstacles" aria-labelledby="different-obstacles-title">
      <h2 id="different-obstacles-title">Look for the work each buyer has to do</h2>
      <p>A first purchase may involve checking delivery terms or deciding whether the store looks trustworthy. A repeat purchase may involve changing an old address, recovering an account or buying for someone else. These are possibilities to investigate with observed journeys and customer questions, not traits to assign to every person in the segment.</p>
      <p>Try the specific paths the comparison suggests. Can a previous buyer continue comfortably as a guest? Can a first buyer review the order before using saved wallet details? Does changing the recipient preserve the intended shipping address? The <Link href="/company/blog/checkout-login-guest-purchase" prefetch={false}>guest purchase and sign in article</Link> addresses the familiar customer who cannot remember a password.</p>
      <p>When evaluating a change, compare its versions within the relevant buyer groups. A higher completion rate for prior buyers than for first buyers does not establish that saved checkout details caused the difference. Product choice, traffic source and familiarity with the store can differ as well. Random assignment before the change provides a stronger comparison, subject to sound implementation and enough observations.</p>
      <p>Keep the number of planned comparisons manageable. A small returning buyer segment may not support a precise conclusion even when the overall experiment has many starts. Report that uncertainty instead of announcing a separate winning design for every customer label.</p>
      <p>Use the comparison to choose a specific improvement: letting a prior buyer continue as a guest, making delivery terms easier to find, or correcting a reproducible payment fault. For a Trolleys payment fault, give <Link href="/developers/developer-tools#support-handoff" prefetch={false}>integration support</Link> the affected journey and approved redacted diagnostics. Buyer history helps locate the work; the observed problem determines what to fix.</p>
    </section>
  </BlogArticlePage>;
}
