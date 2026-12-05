import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { wooPaymentAgencyHandoverArticle } from "./woo-payment-agency-handover-content";

export function WooPaymentAgencyHandoverPage() {
  return <BlogArticlePage article={wooPaymentAgencyHandoverArticle}>
    <p>The incoming agency can sign in to WooCommerce and see the payment plugin. Its first attempt to reproduce checkout reveals a custom delivery panel missing from the supplied files. The outgoing developer says the store works, but nobody can identify which saved copy produced the current page.</p>
    <p>For this hypothetical merchant, the immediate problem is the ability to maintain a working purchase. The handover needs to establish what the new team can reproduce, what it has accepted responsibility for and which unfinished matters still belong to someone else.</p>

    <section id="record-the-store" aria-labelledby="record-the-store-title">
      <h2 id="record-the-store-title">Record the store that exists today</h2>
      <p>Begin with the actual installation. WooCommerce’s System Status report records software versions, the server environment, active plugins, the theme and template overrides. It provides a useful starting point for comparing the store before and after a change.</p>
      <p>It does not explain every commercial decision behind that configuration. Add the checkout type, the plugin supplying each payment method and the purpose of custom code affecting the purchase. In the opening example, the delivery panel might carry instructions the warehouse needs. Removing it because it is undocumented would change the service being sold.</p>
      <p>Keep the installed combination separate from the evidence that it works. A supplier’s compatibility statement, a past test and an unresolved customer complaint are different records. Say which customer path was demonstrated, with which software and configuration, and which limitations remain. A list of green checks with no purchase behind it gives the next agency little to reproduce.</p>
      <p>Record why an exception exists and who can revisit it. If classic checkout was retained for a necessary extension, identify that dependency. The new agency should be able to evaluate the reason when support changes, rather than preserving an unexplained restriction indefinitely.</p>
    </section>

    <section id="reproduce-the-custom-work" aria-labelledby="reproduce-the-custom-work-title">
      <h2 id="reproduce-the-custom-work-title">Make the custom work maintainable</h2>
      <p>Ask the incoming team to locate the custom source, identify the delivered version and establish how it becomes the installed files. WooCommerce’s developer guidance distinguishes version controlled custom code from the built assets supplied to a hosting environment. Having a working copy on the server does not demonstrate that the next maintainer can rebuild it.</p>
      <p>Agree access to the materials and services needed under the maintenance arrangement, including relevant update and support entitlements. A link owned by a departing employee may stop being useful just when the first repair is needed. Keep sensitive credentials in the approved secure handover route, separate from the ordinary compatibility record.</p>
      <p>If the source or its build process cannot be recovered, record that as a maintenance gap. The merchant can then agree supported repair, replacement or retirement of the customization. Do not turn uncertainty into a promise that routine updates will preserve behavior nobody can reproduce.</p>
    </section>

    <section id="prove-the-handover" aria-labelledby="prove-the-handover-title">
      <h2 id="prove-the-handover-title">Let the incoming agency demonstrate ownership</h2>
      <p>Use an isolated staging arrangement and a representative purchase to confirm the received configuration before making unrelated improvements. The agency should be able to reproduce the intended customer choices, find the order and explain its payment result. An isolated copy also needs verified test connections; a staging address alone does not make copied payment references safe to use.</p>
      <p>For Trolleys merchants, our <Link href="/resources/woocommerce-gateway-integration" prefetch={false}>WooCommerce guide</Link> identifies the Visa Acceptance Solutions plugin and distinguishes it from the SMB plugin. Record that exact connection and the intended account pairing. The provider documents separate Test and Production settings and capture choices. Familiar plugin branding does not prove that those choices match the approved arrangement.</p>
      <p>Have the agency explain a supported recovery as well as a successful purchase. The incoming developer needs an authorized way to investigate the store; the merchant needs someone with access to the correct gateway account. Confirm who can check the original result and who can authorize a release or pause. Staff should be able to use those answers without finding the former developer’s private messages.</p>
      <p>Agree the next maintenance decision using this evidence. WooCommerce recommends testing the intended update set before applying it to production. Refresh the compatibility record when that set or a material setting changes, keeping earlier evidence attached to the combination it actually tested.</p>
    </section>

    <section id="unfinished-work" aria-labelledby="unfinished-work-title">
      <h2 id="unfinished-work-title">Transfer the work still owed to customers</h2>
      <p>A change of agency does not close an uncertain payment, promised refund investigation or unresolved checkout defect. Transfer the original references, last verified result, action already attempted and next owner through the appropriate private channel. Keep payment outcomes separate from the technical ticket’s status.</p>
      <p>Agree the support boundary while both teams are available. The merchant needs to know when the new agency has accepted ongoing maintenance and who remains responsible for a specific outstanding repair. Retire departing access through the supported process while preserving authorized access for any agreed remaining task.</p>
      <p>The handover is useful when the next team can explain and maintain the actual purchase, and the merchant knows where every open obligation went. The compatibility record then becomes evidence for the next decision instead of a document filed at the end of the contract.</p>
    </section>
  </BlogArticlePage>;
}
