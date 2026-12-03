import Link from "next/link";
import { BlogArticlePage } from "./article-page";
import { wooMaintenanceAccessArticle } from "./woo-maintenance-access-content";

export function WooMaintenanceAccessPage() {
  return <BlogArticlePage article={wooMaintenanceAccessArticle}>
    <p>A store puts up a maintenance page while its team makes a change. Shoppers see a clear message, and an administrator can still reach the checkout. Then a customer asks why an earlier payment has no order confirmation.</p>
    <p>The maintenance decision has reached more than visitors. A payment notification or a checkout request may be receiving the same closed sign. The commercial question is which work the store intended to stop, and how it will account for the work already in progress.</p>

    <section id="define-the-closure" aria-labelledby="define-the-closure-title">
      <h2 id="define-the-closure-title">Decide which work the closure stops</h2>
      <p>Stopping new purchases and receiving results for earlier ones are separate responsibilities. Before maintenance begins, identify the payment and order work that may still arrive. Agree which supported services can remain available and who owns the cases that cannot complete during the interruption.</p>
      <p>This does not mean keeping every endpoint open while the application is unsafe to use. If the order system cannot reliably process incoming work, coordinate the interruption and recovery with the responsible suppliers. A maintenance page is not, by itself, a plan for receiving or recovering payment results.</p>
      <p>WooCommerce’s PayPal Payments troubleshooting specifically identifies maintenance pages, password protection and firewall or security plugin rules as possible webhook obstacles. That is evidence for that extension’s flow, not a callback address or configuration recipe for every gateway. The installed payment plugin determines which connection needs review.</p>
      <p>The <Link href="/company/blog/woocommerce-payment-callbacks-https-address-change" prefetch={false}>WooCommerce address change article</Link> follows a related handoff between old and new destinations. During maintenance, even an unchanged address can stop delivering the response its caller needs.</p>
    </section>

    <section id="identify-the-request" aria-labelledby="identify-the-request-title">
      <h2 id="identify-the-request-title">Find out what the blocked request needed</h2>
      <p>Start with the actual purchase path. The Checkout block uses the Store API for checkout work; classic checkout uses WooCommerce AJAX requests. A rule described as “block WordPress APIs” can therefore affect a required part of a legitimate purchase. The web team should identify the specific request instead of treating every API address as interchangeable.</p>
      <p>Ask what was expected and what came back. A request expecting order or cart data may receive an HTML maintenance page, a login form or a security challenge instead. A page loading successfully for an administrator does not establish that a guest request, or a payment provider’s server, receives the same access.</p>
      <p>For that request, preserve its destination, method, time, response type and the host’s relevant rule or event reference. Exclude credentials, session tokens and card data from the support handoff. The useful question for the host is whether its protection intercepted this operation and why.</p>
      <p>Cloudflare documents that its Challenge Pages return a full HTML page and can break requests expecting other response formats, including AJAX. A browser challenge also cannot be assumed suitable for a provider sending a machine notification. Its access arrangement needs the provider and host’s supported treatment.</p>
    </section>

    <section id="preserve-the-checks" aria-labelledby="preserve-the-checks-title">
      <h2 id="preserve-the-checks-title">A supported exception keeps the real checks</h2>
      <p>The host should correct the identified rule at the narrowest supported scope. That may differ between a shopper’s browser request and an authenticated provider notification. A broad exemption for everything under the WordPress API would include work that the payment repair never required.</p>
      <p>Removing an unintended hosting block does not remove the application’s own requirements. WooCommerce’s Checkout API requires a valid Nonce Token or Cart Token. If that requirement is what failed, opening a firewall rule cannot supply the missing valid request. The developer must distinguish an access error returned by WooCommerce from a page substituted before WooCommerce could respond.</p>
      <p>Preserve the payment integration’s notification verification and the store’s authorization checks. Do not make messages acceptable merely because they reach a familiar URL. Likewise, allowing an administrator to bypass maintenance is not evidence that a real customer’s checkout is repaired.</p>
      <p>Give any approved exception an owner and record what it permits. Review it against the host’s current guidance when the integration or protection changes. The goal is a working, supported purchase path with controls the team understands.</p>
    </section>

    <section id="account-for-the-gap" aria-labelledby="account-for-the-gap-title">
      <h2 id="account-for-the-gap-title">Reopening the page does not finish earlier orders</h2>
      <p>After the correction, verify the affected guest journey and the supported notification flow separately. Confirm that the expected response reaches its caller and that the intended order update occurs. A security event disappearing from a report is only part of that evidence.</p>
      <p>Then review purchases that crossed the interruption. Resolve their original payment outcomes before requesting another payment, and use the integration’s supported recovery for missed work. Do not assume every provider retries indefinitely or that reopening the store automatically repairs its backlog.</p>
      <p>Our <Link href="/company/blog/consuming-webhooks" prefetch={false}>article on unfinished payment notifications</Link> explains why message delivery and completed order work need separate confirmation. Maintenance is ready to close when new purchases work and the earlier cases have verified outcomes or a named person responsible for resolving them.</p>
    </section>
  </BlogArticlePage>;
}
