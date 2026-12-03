import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { pciValidationChoiceArticle } from "./pci-validation-choice-content";

export function PciValidationChoicePage() {
  return <BlogArticlePage article={pciValidationChoiceArticle}>
    <p>A merchant opens a PCI reminder and asks the web developer which form to use. The developer points to the hosted checkout. Someone in the office remembers a few telephone orders. Another colleague mentions a reader used at an event.</p>
    <p>The business has been describing itself as an online store. Its payment setup needs a more complete description.</p>
    <p>A Self-Assessment Questionnaire, or SAQ, is a way to document a qualifying environment’s PCI DSS compliance. Choosing one is not an exercise in finding the fewest questions. The useful decision is which validation route accurately represents the business and will be accepted by the organization requesting it.</p>

    <section id="describe-the-selling" aria-labelledby="describe-the-selling-title">
      <h2 id="describe-the-selling-title">Describe the selling before choosing the form</h2>
      <p>Start with how customers actually pay. Identify each channel, the relevant merchant account, the product used to accept payment and the systems or people handling card information. Include work done by staff as well as the customer’s normal checkout. The name of the store platform alone cannot supply that description.</p>
      <p>Two businesses can use the same gateway differently. One sends shoppers to a provider’s page. Another embeds its payment form. A third uses a custom application that receives card details. The provider’s logo can look identical while the merchant’s responsibilities differ.</p>
      <p>PCI SSC explains that SAQs have eligibility conditions for particular environments. Read the current conditions as a whole. An arrangement that meets most of them is not evidence that it qualifies. Ask the people operating the systems to substantiate the answers rather than selecting the form first and treating inconvenient details as exceptions.</p>
      <p>Embedded checkout provides a useful example. PCI SSC’s FAQ 1588 describes a particular SAQ A eligibility condition concerning protection against script attacks on the merchant’s page. It distinguishes embedded forms from redirects and fully outsourced payment links. That distinction does not remove the remaining eligibility conditions or decide the merchant’s reporting route.</p>
      <p>Our <Link href="/company/blog/checkout-scripts-browser-extension-permissions" prefetch={false}>article on checkout scripts</Link> explains the surrounding website questions. The commercial point is simple: a layout change that looks small to the customer can require a fresh technical answer before someone signs the form.</p>
    </section>

    <section id="confirm-the-recipient" aria-labelledby="confirm-the-recipient-title">
      <h2 id="confirm-the-recipient-title">The standard and the reporting program have different jobs</h2>
      <p>PCI SSC develops the security standard and its reporting tools. It does not operate a central filing desk for every merchant’s compliance report. Payment brands, acquirers and other authorized participants administer the relevant compliance programs. Start by identifying who is requesting your evidence and the account or environment the request covers.</p>
      <p>That accepting organization determines the required validation and reporting method, such as an SAQ or a Report on Compliance. A qualified assessor helps establish and document the scope and applicable requirements through assessment. These roles should support one another; a supplier’s preferred form is not a substitute for the recipient’s requirements.</p>
      <p>For merchant assessments documented in a Report on Compliance, PCI SSC’s current FAQ 1331 cautions against using SAQ criteria to determine applicable requirements without explicit review, discussion and agreement with the compliance accepting entity. Reducing the amount of paperwork and establishing the appropriate assessment are different decisions.</p>
      <p>When the request is unclear, provide the actual payment description and ask for the required document, current version, covered channels and submission instructions. Keep the answer. If the response assumes a different setup, resolve that mismatch before completing the assessment. Guessing creates work twice: once to fill the form, then again to explain why it does not fit.</p>
      <p>For a Trolleys merchant, use the account contact to identify the applicable compliance process and relevant service documentation. The <Link href="/developers/getting-started" prefetch={false}>Getting started page</Link> helps identify the approved account and connection. Merchant approval, a working gateway login and a successful test payment do not establish PCI validation.</p>
    </section>

    <section id="include-the-other-channel" aria-labelledby="include-the-other-channel-title">
      <h2 id="include-the-other-channel-title">An occasional channel is still a payment channel</h2>
      <p>The telephone order in the opening example deserves a real explanation. Does the customer enter details into an approved payment page, or does an employee receive them? What systems are involved? Which account handles the transaction? “We hardly use it” describes frequency, not the arrangement.</p>
      <p>PCI SSC says multiple channels may be addressed through separate eligible SAQs or one assessment covering the combined requirements, subject to the applicable validation instructions. Separate SAQs require each channel to meet its eligibility criteria and adequate segmentation between channels. Separate store names or merchant IDs do not, by themselves, establish that technical separation.</p>
      <p>Ask the responsible team to explain shared computers, networks, administration and retained records when considering those boundaries. A second channel may change the answer even when the main online checkout remains untouched. Adding it should trigger a review before the team simply reuses last year’s paperwork.</p>
      <p>The result should leave no channel unexplained: this environment is covered here, this one is covered there, and the accepting organization has confirmed the approach. Keep any unresolved eligibility issue visible with a named owner. The purpose is a defensible account of how the business accepts payments, not a form that happens to be easy to finish.</p>
    </section>
  </BlogArticlePage>;
}
