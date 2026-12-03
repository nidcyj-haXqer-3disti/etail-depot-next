import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { wooCheckoutMaintenanceArticle } from "./woo-checkout-maintenance-content";

export function WooCheckoutMaintenancePage() {
  return <BlogArticlePage article={wooCheckoutMaintenanceArticle}>
    <p>Imagine a store that paid for a special checkout layout several years ago. Customers still recognize it, staff know where its delivery instructions appear, and nobody remembers which files made it work. Now the host proposes a PHP upgrade. The payment plugin is supported, so the change sounds routine.</p>
    <p>The overlooked expense is the store’s own customization. Someone has to establish whether it still belongs in the next version of the checkout, and who will maintain it there. That decision deserves a place in the update budget before the maintenance window arrives.</p>

    <section id="support-the-combination" aria-labelledby="support-the-combination-title">
      <h2 id="support-the-combination-title">Support belongs to a particular combination</h2>
      <p>PHP runs the server side of WordPress and WooCommerce. Keeping it supported matters, but the host’s ability to offer a version does not establish that every installed extension and custom script works with it. Record the current and proposed PHP, WordPress, WooCommerce, theme and payment plugin versions together.</p>
      <p>For the connection in Trolleys’ <Link href="/resources/woocommerce-gateway-integration" prefetch={false}>WooCommerce guide</Link>, identify Visa Acceptance Solutions by Visa Acceptance Solutions, without “SMB” in the name. Check the requirements for the actual release being installed. A similarly named gateway or a compatibility statement for another release is insufficient evidence. Published plugin features also do not establish what is enabled for a particular merchant account.</p>
      <p>A useful maintenance agreement names who resolves a failure between those components. The host may own the PHP change, the plugin supplier its extension and the web team the custom checkout. Give one person responsibility for assembling their evidence into a release decision.</p>
      <p>That responsibility continues between releases. Name who follows security advisories for the installed payment plugins, who covers their absence and who can approve urgent work. Confirm the store still receives updates through the supported supplier channel. WooCommerce distinguishes ordinary maintenance from security fixes that should be applied sooner. Even when automatic updates are enabled, someone must verify the actual installed result and the affected purchase flow. A maintenance agreement that covers only visible failures can leave an urgent patch waiting for the merchant to discover it.</p>
    </section>

    <section id="keep-the-purpose" aria-labelledby="keep-the-purpose-title">
      <h2 id="keep-the-purpose-title">Preserve the reason for the customization</h2>
      <p>In a classic theme, an overridden WooCommerce template can continue taking precedence after the corresponding core template changes. Updating WooCommerce does not rewrite that custom copy. WooCommerce’s status report identifies overridden templates that need attention; its guidance calls for updating the template while restoring the necessary customizations.</p>
      <p>An old delivery instruction panel might still look correct while surrounding checkout behavior has changed. Equally, replacing the file wholesale might remove information the warehouse depends on. Ask the maintainer to explain the business purpose of each affected customization before deciding to keep, replace or retire it.</p>
      <p>Changing a template’s version label merely to dismiss a warning supplies no evidence that the underlying work is complete. Nor should an obsolete cosmetic preference force the store to keep an unsupported environment indefinitely. The merchant’s decision is whether the benefit still justifies maintaining that code.</p>
    </section>

    <section id="identify-the-conflict" aria-labelledby="identify-the-conflict-title">
      <h2 id="identify-the-conflict-title">Two payment plugins need defined jobs</h2>
      <p>Two gateway plugins can serve different payment methods. Their presence alone does not establish a conflict. Trouble needs a more specific description: two card choices with indistinguishable labels, one extension preventing another’s order update, or a purchase that fails only when a particular combination is active.</p>
      <p>Identify which plugin supplies each visible choice and which account handles its transactions. The web team can isolate the observed failure by changing the relevant theme or plugin combination in an isolated staging environment. WooCommerce documents this kind of conflict testing. Reproduce the original problem, then restore the components the intended store requires.</p>
      <p>Stopping new purchases through an old connection does not settle its earlier orders. Before removing it, confirm how staff will investigate those payments, complete supported corrections and receive any remaining notifications. Our <Link href="/company/blog/use-multiple-payment-gateways" prefetch={false}>article on multiple gateways</Link> follows those continuing responsibilities.</p>
    </section>

    <section id="accept-the-store" aria-labelledby="accept-the-store-title">
      <h2 id="accept-the-store-title">Accept the store you intend to run</h2>
      <p>A successful purchase with only WooCommerce and the gateway active answers a narrow diagnostic question. Release evidence must include the intended theme, essential extensions, custom code, checkout type and proposed PHP version. Otherwise the test has removed the very conditions customers will encounter.</p>
      <p>Choose representative purchases that exercise the store’s real differences, such as a shipping change, an applied discount and a required delivery instruction. In the approved test setup, follow the resulting amount and reference into the payment record, then confirm staff can perform the supported order and correction work. Include an unsuccessful attempt so recovery is part of acceptance too.</p>
      <p>Record the remaining limitations and assign their owners. Keep a supported recovery plan that accounts for orders arriving during the change. Once the intended combination works, the update has a commercial outcome: the store can keep selling the purchase it promised, with a known owner for the custom parts.</p>
    </section>
  </BlogArticlePage>;
}
