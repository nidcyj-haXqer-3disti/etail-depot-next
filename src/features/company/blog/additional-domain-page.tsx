import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { additionalDomainArticle } from "./additional-domain-content";

export function AdditionalDomainPage() {
  return <BlogArticlePage article={additionalDomainArticle}>
    <p>Copying a storefront is easy to mistake for copying a business. The second site can use the same inventory, platform and checkout settings while presenting customers with a different name and offer.</p>
    <p>That difference follows the purchase. A buyer who knows only the new brand may not recognize the name on the receipt, know where to ask for a refund or understand why the payment appears elsewhere.</p>
    <p>Before launch, the business needs an answer that works from both sides: which account should receive the sale, and which seller will the customer believe they paid?</p>

    <section id="same-owner" aria-labelledby="same-owner-title">
      <h2 id="same-owner-title">Start with what the second site actually sells.</h2>
    <p>Is this another website for the same legal seller and approved activity, another DBA, or a store run by a different company? Identify the products, delivery arrangement and customer terms. Shared ownership does not answer all of those questions.</p>
    <p>Another website for the same legal company and DBA does not automatically require another MID. Trolleys’ activation confirmation identifies approved websites and account conditions. Ask how the additional domain should be recorded and whether the proposed activity needs further review or a separate account.</p>
    <p>Our <Link href="/use-cases/online-businesses#plan-your-store" prefetch={false}>store and DBA setup overview</Link> separates those account choices. A working connection does not establish that the new website is approved. If another MID is needed, review the <Link href="/company/blog/new-merchant-account-funding-baseline" prefetch={false}>new account’s funding expectations</Link> before assuming the existing store’s payout pattern will carry over.</p>
    <p>The customer-facing details should tell the same story without requiring the customer to know the company structure. Imagine a buyer ordering from the new brand and receiving a receipt headed with the original store’s name. Internally, both names may be familiar. To this buyer, the unexplained change can make a legitimate charge hard to recognize. Identify the seller clearly and explain the relationship wherever the purchase record would otherwise appear to change identity.</p>
    </section>

    <section id="connection-and-records" aria-labelledby="connection-and-records-title">
      <h2 id="connection-and-records-title">Test the new address as a new customer journey.</h2>
    <p>Use the setup instructions for the actual gateway and integration. Confirm permitted website settings, return destinations and enabled methods for this domain. Keep secret keys on the server through the approved connection; copying them into page code is not a shortcut.</p>
    <p>Review the fraud and fulfillment setup for this storefront too. Confirm the applicable account settings, which product and order details reach the review, who receives an alert and how an unresolved order stays out of dispatch. A copied theme does not establish that the second site uses the same enabled controls or has the same risk profile. Test the supported review and blocked-payment paths as well as a successful purchase. Give each case the correct store and account reference, and agree who will monitor the first orders. Our <Link href="/company/blog/fraud-detection-data-analytics" prefetch={false}>fraud review article</Link> explains how to assess those decisions without treating every alert as confirmed fraud.</p>
    <p>Wallet setup deserves a separate check. Cybersource’s Apple Pay documentation states that each merchant domain processing Apple Pay must be registered. Follow the applicable integration’s registration process rather than assuming verification of the first store covers every later domain. Our <Link href="/developers/getting-started#payment-methods" prefetch={false}>payment method setup guidance</Link> connects this check to the selected store and checkout.</p>
    <p>An approved test should follow the order beyond the payment screen. Confirm that it reaches the intended merchant account and carries a usable order reference. Then give the customer-facing receipt to the person who will answer support requests. Can they locate the purchase and identify the storefront without help from the developer? This checks whether the two brands remain distinguishable where staff need the distinction. Check the receipt and the return from the payment page on desktop and phone too.</p>
    <p>Our <Link href="/developers/getting-started" prefetch={false}>developer guidance</Link> explains the account and gateway handoff. Keep the business approval and technical testing connected, while recognizing that each answers a different question.</p>
    <p>The second domain introduces the business to customers who may never have seen the first one. Their receipt should be enough to start a useful support conversation. If it only makes sense to someone who already knows both brands, the storefront has copied the connection without finishing the customer journey.</p>
    </section>
  </BlogArticlePage>;
}
