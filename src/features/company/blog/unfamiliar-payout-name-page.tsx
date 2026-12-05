import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { unfamiliarPayoutNameArticle } from "./unfamiliar-payout-name-content";

export function UnfamiliarPayoutNamePage() {
  return <BlogArticlePage article={unfamiliarPayoutNameArticle}>
    <p>The weekly deposit appears in the bank account, but the bookkeeper’s usual search does not find it. The amount looks plausible. The description has changed. The payout stays on the missing list while an unidentified credit sits beside it.</p>
    <p>A short line of text has created two pieces of unfinished work out of what may be one completed transfer. Accepting the match too quickly can put the money against the wrong merchant account. Refusing to look beyond the old name can leave a perfectly ordinary payout unresolved.</p>
    <p>The useful task is to establish which transfer arrived, then fix the way the business recognizes it.</p>

    <section id="identify-the-credit" aria-labelledby="identify-the-credit-title">
      <h2 id="identify-the-credit-title">Identify the credit before assigning it</h2>
      <p>Begin with the bank entry itself: the receiving account, amount, currency, posting date and reference details available from the bank. Confirm whether it is a posted credit or only a pending indication. Keep the original description rather than replacing it with the name you expected to see.</p>
      <p>Compare that entry with the provider’s actual payout record. The record should identify the merchant account, transfer amount and destination. Today’s sales total is a poor substitute: a payout can contain earlier sales, fees, refunds and other adjustments. Our <Link href="/company/blog/payment-settlement-and-payouts" prefetch={false}>settlement and payouts article</Link> explains that calculation.</p>
      <p>Suppose two merchant accounts each show a $2,400 payout in the same week. One $2,400 bank credit does not establish which account received its funds, and it cannot close both expected deposits. The matching reference and destination matter even when the amounts make a convenient pair.</p>
      <p>Also separate the two statement questions a merchant can encounter. The description beside a customer’s card purchase helps the customer recognize the shop. The description beside a credit to the merchant’s bank helps identify the incoming transfer. Changing the customer’s card descriptor is not a way to resolve an unfamiliar merchant deposit.</p>
    </section>

    <section id="follow-the-reference" aria-labelledby="follow-the-reference-title">
      <h2 id="follow-the-reference-title">Follow the reference through the name change</h2>
      <p>There are limits to what a bank description can establish. Stripe’s payout documentation warns that banks can shorten the supplied description, display it inconsistently or omit it. A familiar name is useful for recognition, but a different display does not by itself prove that the funding provider changed.</p>
      <p>Look for the reference that connects the two records. Adyen’s Settlement details report illustrates this with a merchant payout entry containing a payout reference, batch and receiving account. Its documented bank statement message carries matching information. The fields are specific to that service; ask your own provider which reference is available in its payout records and at your bank.</p>
      <p>If the displayed line is too short, open the bank’s transaction details or ask the bank for the available entry information. Preserve what it supplies alongside the payout record. For an ACH inquiry, the Federal Reserve’s bank trace process uses the amount, dates, account, trace and originator information. A merchant starts that inquiry through the bank or initiating provider, not through a public tracking form.</p>
      <p>For a Trolleys merchant, select the intended MID in the Back Office Operations Portal and follow its funding record before matching the bank credit. The <Link href="/company/legal/payouts-and-reserves#funding-record" prefetch={false}>accepted payout terms</Link> identify the responsible funding provider and receiving arrangement. If the reference or description remains unexplained, the <Link href="/company/contact#account-support" prefetch={false}>account support team</Link> can investigate the records available to it. A name in a bank feed cannot establish that match by itself.</p>
      <p>If an unexpected message claims the deposit was a mistake and asks you to send it elsewhere, verify it through your established bank or provider contact. The FBI recommends independently confirming payment requests. An explanation arriving by email does not settle the identity of the credit or authorize a return to newly supplied account details.</p>
    </section>

    <section id="repair-the-match" aria-labelledby="repair-the-match-title">
      <h2 id="repair-the-match-title">Repair the match without inventing another sale</h2>
      <p>Once the credit is identified, connect it to the existing payout and record how the match was confirmed. If the underlying sales and expected payout are already recorded, recognizing the bank credit does not create another sale. Follow the approved accounting process for the actual entries involved.</p>
      <p>Then check why the match failed. A rule that depends on an exact description can stop recognizing deposits after a display change. A rule broadened to accept every similar name can create a different error, especially when several DBAs or merchant accounts share one bank account.</p>
      <p>Review a proposed rule against both the old and new descriptions, including entries that should remain unmatched. Retain the account, amount and reference checks needed to distinguish those payments. A text change should not silently move a payout from one business’s records to another’s.</p>
      <p>Keep unresolved credits and expected payouts visible until there is evidence connecting them. Do not force the totals together just to finish the period. The <Link href="/company/blog/bank-reconciliation-statement" prefetch={false}>bank reconciliation article</Link> covers the wider work of matching bank activity with the books.</p>
      <p>The finished explanation should be short enough for the next person to use: which payout arrived, where the supporting reference appears and why the description looked different. That record is more durable than teaching everyone to recognize another unexplained name.</p>
    </section>
  </BlogArticlePage>;
}
