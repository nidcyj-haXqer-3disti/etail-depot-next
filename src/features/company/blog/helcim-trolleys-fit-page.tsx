import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { helcimTrolleysFitArticle } from "./helcim-trolleys-fit-content";

export function HelcimTrolleysFitPage() {
  return <BlogArticlePage article={helcimTrolleysFitArticle}>
    <p>Two pricing pages cannot settle a choice between merchant services. They can show how each provider describes its offer. The decision depends on what each would actually approve and charge for your business.</p>
    <p>Imagine a retailer comparing proposals for two stores. One manager needs to refund purchases from either location, while the owner wants separate reports. A list showing that both providers offer refunds and reporting leaves the important question unanswered: how would those people do that work in the proposed setup?</p>

    <section id="the-price-of-your-actual-use" aria-labelledby="the-price-of-your-actual-use-title">
      <h2 id="the-price-of-your-actual-use-title">Price the activity you will use</h2>
    <p>Helcim advertises no monthly account or cancellation fees, while its pricing page lists separate charges for some activities, including recurring payments. That is why “no monthly fee” and “every service has no additional cost” are different claims. Read the charges applicable to your transaction mix, software and hardware.</p>
    <p>Use the same discipline with Trolleys. The <Link href="/company/legal/fees" prefetch={false}>accepted account fee schedule</Link> determines the price for selected services. An account proposal should identify any optional charges and the activity to which they apply. Do not compare one provider’s base processing price with another provider’s complete monthly cost.</p>
    <p>Include <Link href="/use-cases/switch-merchant-services" prefetch={false}>transition work</Link> if the business is already processing. An attractive rate may still be the right choice, but moving saved payment methods, changing software and training staff are part of the decision. Keep those temporary costs separate from the ongoing bill.</p>
    </section>

    <section id="fit-before-preference" aria-labelledby="fit-before-preference-title">
      <h2 id="fit-before-preference-title">Ask both providers to address the same requirements</h2>
    <p>Name the platform and integration the store uses. Explain the products, delivery times, recurring arrangements and legal entities involved. Ask how the proposed setup supports staff access, refunds, dispute handling and reporting across the accounts you need. Confirm eligibility and approval rather than treating a feature page as an offer to your business.</p>
    <p>Suppose the retailer’s two stores are separately approved DBAs under one company. With Trolleys, an Etail Depot service, each has its own merchant ID (MID), and each checkout uses its assigned gateway credentials. An authorized owner selects the relevant MID in the Back Office Operations Portal to review that store’s payments and funding.</p>
    <p>For an eligible refund, the manager works from the original payment in that store’s Cybersource Business Center. Check the payment status and earlier refunds before choosing the permitted action. Confirm the manager’s access and refund permissions for each store, along with the MIDs the owner can view.</p>
    <p>Use the <Link href="/services/merchant-services" prefetch={false}>merchant services overview</Link> as a starting point, then ask each provider to explain who would handle an ordinary sale and a difficult refund. Mark unanswered requirements as unresolved. Leaving a gap visible gives you something to confirm before signing; turning it into a favorable assumption makes the comparison look more complete than it is.</p>
    </section>
  </BlogArticlePage>;
}
