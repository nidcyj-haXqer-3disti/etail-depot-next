import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { cardRuleOwnershipArticle } from "./card-rule-ownership-content";

export function CardRuleOwnershipPage() {
  return <BlogArticlePage article={cardRuleOwnershipArticle}>

    <p>The finance team receives a notice about card acceptance. The web team has a checkout release scheduled. Customer support is still using last year’s instructions.</p>
    <p>Each team can be doing its own job correctly while the business gives customers the wrong answer. The missing piece is someone who translates a payment rule into what the store actually does.</p>
    <p>A notice does not update a checkout setting. A new setting does not update the agreement. And a familiar card logo does not answer every question about the products the business has agreed to accept.</p>
    <section id="which-rule" aria-labelledby="which-rule-title">
      <h2 id="which-rule-title">Find the rule for this business</h2>
      <p>Start with the decision in front of you. Is the store adding a customer fee, limiting accepted cards, changing the way it verifies an order or advertising a new payment option? “What are the card rules?” is too broad to produce an answer your team can implement.</p>
      <p>Describe the merchant location, payment channel, card category and proposed behavior. An online seller adding a new checkout condition needs an answer for that arrangement. A rule quoted from a different country or an unrelated type of merchant may be accurate and still be irrelevant.</p>
      <p>Visa publishes regional qualifications and directs merchants to their acceptance agreement for additional requirements. Mastercard cautions that its public documents may not always reflect every current standard. Those are good reasons to bring the specific proposal to the provider responsible for your account, along with the source and version you found.</p>
      <p>The agreement, network requirements and applicable law are separate parts of the review. A permissive sentence in one document does not resolve the others. If the provider’s answer seems inconsistent with a published rule, ask which provision, region and effective date govern the proposed action. Keep the written resolution with the policy instead of leaving staff to choose between two quotations.</p>
    </section>
    <section id="permission-and-implementation" aria-labelledby="permission-and-implementation-title">
      <h2 id="permission-and-implementation-title">Permission still needs implementation</h2>
      <p>Choosing card acceptance is more specific than turning a logo on or off. For example, Mastercard’s U.S. rules permit a merchant to choose debit cards, other Mastercard cards or both, while requiring acceptance within the chosen group. That does not establish permission to reject whichever rewards card looks expensive. Confirm the applicable arrangement and provider implementation before changing what customers can use.</p>
      <p>The commercial question belongs alongside the rule question. How many customers use the affected method? What useful purchases would become harder? Which support conversations would the change create? A permitted restriction can still be a poor fit for the store.</p>
      <p>Once the decision is settled, make the visible promise match the working checkout. Check the homepage, product pages, checkout, receipts and any physical acceptance signs. A saved footer logo may advertise a method the account no longer offers. A checkout button may be available only under conditions the headline does not explain.</p>
      <p>Test those conditions through the provider’s approved process. Include the relevant website, account and payment route. A successful test on one store does not establish that another DBA has the same settings. For Trolleys merchants, compare the <Link href="/services/payment-methods" prefetch={false}>available payment methods</Link> with the features confirmed for that store, then check that its integration presents them under the supported conditions.</p>
    </section>
    <section id="change-owner" aria-labelledby="change-owner-title">
      <h2 id="change-owner-title">Give the change a destination</h2>
      <p>A useful change record is short: the affected accounts, the confirmed rule, when it takes effect, what needs to change and who will confirm the work. Link the provider’s instruction rather than rewrite it from memory. Assign the customer wording as deliberately as the software setting.</p>
      <p>Set a review point when a store changes provider, adds a channel or adopts a new checkout feature. Those are moments when assumptions from the previous setup can survive unnoticed. Also give provider notices a monitored destination and a named backup, so the business does not depend on one former employee’s inbox.</p>
      <p>For Trolleys merchants, bring the specific account and proposed acceptance change to the implementation or support team before the web team ships it. The <Link href="/developers/testing" prefetch={false}>testing guidance</Link> connects the resulting configuration with customer outcomes and payment records. It does not replace approval of the underlying policy.</p>
      <p>The customer should encounter a coherent store, not the gap between its finance, development and support teams. Someone has to own that last mile.</p>
    </section>
  </BlogArticlePage>;
}
