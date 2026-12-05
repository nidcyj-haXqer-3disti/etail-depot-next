import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { brandAccountRecordsArticle } from "./brand-account-records-content";

export function BrandAccountRecordsPage() {
  return <BlogArticlePage article={brandAccountRecordsArticle}>
    <p>A customer remembers the shop where they placed an order. The bank statement may show a name associated with the payment account. The accountant needs to identify the business and account behind both.</p>
    <p>The customer should be able to recognize the purchase without learning the group’s organizational structure. Staff need enough of that structure to find the correct payment. When names do not connect clearly, support has to translate between the two, and blended records can leave the finance team guessing as well.</p>

    <section id="recognition-and-accountability" aria-labelledby="recognition-and-accountability-title">
      <h2 id="recognition-and-accountability-title">Customer recognition and account separation need to work together</h2>
    <p>Begin with the actual legal business, its trading names, websites and approved merchant accounts. A DBA is a trading name; it does not by itself create a new legal entity. Nor does common ownership authorize every brand to process through whichever account is easiest to connect.</p>
    <p>Confirm the permitted customer-facing description for each account and where it appears. The business should not assume that a gateway setting can override every issuer’s display behavior. Receipts and customer support information should help the buyer recognize the purchase, while remaining consistent with the approved seller and account.</p>
    <p>Inside the business, preserve account references alongside the trading names. Consider a hypothetical rebrand: today’s staff know the new name, but a customer asks about an earlier purchase under the old one. Keeping the name used at the time connected to a stable account identifier helps staff follow that history. Keep the account ID together with the order and transaction references, including the separate references for a refund or dispute. A familiar brand name cannot replace that chain of records.</p>
    </section>

    <section id="one-login-is-not-one-account" aria-labelledby="one-login-is-not-one-account-title">
      <h2 id="one-login-is-not-one-account-title">Shared access should preserve the distinctions</h2>
    <p>For an existing Trolleys merchant adding another DBA under the same LLC or corporation, our <Link href="/resources/merchant-account-setup#additional-mid" prefetch={false}>+ Location walkthrough</Link> shows the application screens. Keep the same legal company name and enter the new DBA, website and business details. After approval, match that DBA and its MID to the correct gateway account before connecting checkout.</p>
    <p>Consider one LLC with two approved DBAs, each with its own website and MID. The first store connects checkout using its assigned gateway credentials; the second uses its own. An authorized staff member can select either MID in the Back Office Operations Portal to review that account’s activity and funding.</p>
    <p>If a customer asks about a refund from the second store, staff open that store’s Cybersource Business Center to find the original payment. They follow its funding activity under the corresponding MID in Back Office. That is the purpose of <Link href="/use-cases/online-businesses#plan-your-store" prefetch={false}>planning the accounts for several brands</Link>: a shared company and portal login, with each store’s checkout and records kept distinct. Confirm which accounts each staff member can access.</p>
    <p>Pricing across several accounts is a separate question from this operational structure. If a group discount is agreed, it does not make one statement or one set of credentials appropriate for every store.</p>
    <p>Good account separation should shorten a customer conversation. Staff can recognize the brand the buyer mentions, find the corresponding account and explain the payment without asking the customer to untangle the group’s internal names. That is the practical value of preserving distinctions behind a business that may look simple from the outside.</p>
    </section>
  </BlogArticlePage>;
}
