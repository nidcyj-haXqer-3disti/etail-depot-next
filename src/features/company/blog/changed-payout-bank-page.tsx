import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { changedPayoutBankArticle } from "./changed-payout-bank-content";

export function ChangedPayoutBankPage() {
  return <BlogArticlePage article={changedPayoutBankArticle}>
    <p>The business changes banks on Tuesday. By Thursday, the new account appears in the merchant settings, but Monday’s payout is missing. The owner opens those settings again and checks the number they have just entered.</p>
    <p>That screen may be entirely correct and still answer the wrong question. It shows the current receiving instruction. The missing money belongs to an earlier transfer.</p>
    <p>For a US merchant receiving payouts by ACH, a bank change needs a history of what was already sent as well as an approved destination for what comes next.</p>

    <section id="destination-belongs-to-transfer" aria-labelledby="destination-belongs-to-transfer-title">
      <h2 id="destination-belongs-to-transfer-title">The destination belongs to the transfer</h2>
      <p>Start with the particular payout, its amount and the merchant account it belongs to. Ask for the receiving bank and masked account details used when that transfer was initiated. Keep them beside the original payout reference and relevant dates. Do not replace those historical details with the new bank merely to make the records agree.</p>
      <p>Stripe’s bank account guidance makes the distinction explicit: changing bank details does not redirect a payout already in transit. Its instructions describe Stripe’s service, but the underlying question is useful with any provider: which instruction actually governed this transfer?</p>
      <p>The old account might still be open, already closed or restricted by the bank. Those conditions deserve different inquiries. If it remains open, inspect that account’s activity and ask the bank about the specific incoming payment. If it has closed, ask what happened to the entry after it reached the bank. A new account receiving a later payout does not settle either question.</p>
      <p>Where an ACH entry was sent, request its trace and supply the bank with the amount, dates and destination through the appropriate secure channel. The Federal Reserve’s trace service supports inquiries between banks; it is not a public parcel tracker. Our <Link href="/company/blog/ach-trace-number" prefetch={false}>ACH trace article</Link> explains how to keep the transfer and inquiry references connected.</p>
    </section>

    <section id="closed-does-not-mean-returned" aria-labelledby="closed-does-not-mean-returned-title">
      <h2 id="closed-does-not-mean-returned-title">A closed account is not a return receipt</h2>
      <p>An account closure can explain why a payout cannot be credited normally. It does not establish where the funds are now. Stripe tells merchants with a payout sent to a closed account to expect either a bank return or contact from the bank about disbursing the funds. Confirm the actual handling with the old bank and initiating provider.</p>
      <p>For ACH, the return information matters. Nacha identifies R02 as Account Closed, separately from an account that cannot be located or an invalid account number structure. Ask for the recorded reason rather than translating every missing deposit into “wrong bank details.” A receiving restriction may need a different correction.</p>
      <p>Also distinguish a bank saying that it will return an entry from the provider confirming that it received and accounted for the return. Stripe documents that a payout can initially appear paid and subsequently change to failed after bank reporting. Save the current finding and its supporting reference; an earlier success label cannot close the investigation.</p>
      <p>A return’s processing time is not a promise of a replacement deposit date. The original transfer, the return and any new payout have their own events. Ask what has completed and what still needs to happen, with a named contact for the next update.</p>
    </section>

    <section id="correction-and-replacement" aria-labelledby="correction-and-replacement-title">
      <h2 id="correction-and-replacement-title">Correct the destination and account for the money</h2>
      <p>Changing the bank record addresses future instructions. Resolving the old payout addresses money already sent. For a Trolleys account, select the affected MID in the Back Office Operations Portal and locate its funding record. Keep that reference with the old bank inquiry even after later payouts begin reaching the new account.</p>
      <p>Use the <Link href="/company/legal/payouts-and-reserves#bank-account" prefetch={false}>secure receiving account process</Link>. An email alone does not authorize a destination change. Confirm that the replacement account is approved for the merchant and eligible to receive the applicable payments, then establish which future payouts will use it. Saving details should not be treated as proof that every review or effective date has been satisfied.</p>
      <p>For the original transfer, ask the responsible provider to connect the return with the original payout and explain its effect on the merchant balance. Keep any separate adjustment visible. A returned amount should not quietly become a second sales receipt, and an unexplained difference should not disappear inside a replacement total.</p>
      <p>Then establish whether a replacement will be initiated automatically or requires an authorized request. Follow the actual account process. Trolleys’ terms require the responsible provider to establish a failed or returned payout’s status before sending a replacement; they do not give every bank change an immediate reissue promise.</p>
      <p>Link any replacement reference to the original case and confirm receipt at the approved bank. Meanwhile, keep the unresolved amount out of cash you assume is available for payroll or suppliers. The customer’s completed purchase does not need another charge because its merchant payout went to an old account.</p>
    </section>

    <section id="before-bank-closure" aria-labelledby="before-bank-closure-title">
      <h2 id="before-bank-closure-title">Finish the bank change around the remaining work</h2>
      <p>If closure is still your decision, review outstanding payouts with the funding provider before setting the date. Include transfers already sent and later funds that may become payable, such as a reserve release. Agree how remaining account obligations will be handled and where relevant credits will go. The <Link href="/company/blog/payment-settlement-and-payouts" prefetch={false}>settlement and payout guide</Link> helps separate those funds from today’s sales.</p>
      <p>Preserve the bank records and secure access needed to explain the transition. Assign someone to follow the old payouts even after the new account starts receiving money. A first successful deposit demonstrates that particular transfer, not that every older item has finished.</p>
      <p>If the bank has already closed or restricted the account, contact it and the provider promptly about the remaining transfers. The practical goal is an agreed route to resolve them. The bank change is complete when the business can explain the old money and rely on the approved instruction for new payouts.</p>
    </section>
  </BlogArticlePage>;
}
