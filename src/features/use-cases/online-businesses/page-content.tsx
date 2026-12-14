import "@/features/use-cases/online-businesses/site-artwork-polish-online.css";
import Link from "next/link";
import { merchantServiceFacts } from "@/shared/site/product-facts";
import { PaymentPortalLink } from "@/shared/ui/merchant-portal-link";
import { CommercialStructuredData } from "@/shared/seo/commercial-structured-data";
import { pageDetails } from "./metadata";
import "@/shared/styles/connected-services.css";
import { Shell } from "@/shared/layout/shell";
import { PaymentLinkArt } from "@/features/use-cases/online-businesses/payment-link-art";
import { PaymentServiceExplorer } from "@/features/services/overview/payment-service-explorer";
import "@/shared/styles/public-site.css";
import "@/shared/brand/consumer-site.css";
import "@/features/services/overview/payment-page.css";
import "@/shared/styles/service-blueprint.css";
import "@/features/use-cases/online-businesses/online-business-page.css";
import "@/shared/styles/enterprise-support.css";
import "@/shared/styles/attention-pages.css";

import "@/shared/styles/service-craft.css";

export default function OnlineBusinessesPage() {
  return <Shell>
    <div className="consumer-page consumer-payments service-blueprint online-business-page online-craft enterprise-support cw-online attention-site attention-online">
      <CommercialStructuredData path="/use-cases/online-businesses" page={pageDetails} />
      <section className="online-business-hero" aria-labelledby="online-business-title">
        <div className="page-container online-business-intro">
          <div><p className="eyebrow">Online businesses</p><h1 id="online-business-title">Payments for your{" "}<br /><span>online stores.</span></h1></div>
          <div className="online-business-copy">
            <p>Adding a store or another brand? Keep each checkout connected to the right merchant account, with payment activity you can follow by store. Trolleys, an Etail Depot service, helps your business plan the account setup before you connect.</p>
            <div className="online-business-actions">
              <PaymentPortalLink />
              <Link prefetch={false} className="consumer-text-link" href="/developers/getting-started#checkout">Set up checkout</Link>
            </div>
            <p className="online-business-note">For US businesses accepting USD. Account approval and setup apply. Wallet availability depends on the customer’s card and device. ACH pricing is separate.</p>
          </div>
        </div>
        <section className="page-container online-business-journey" id="customer-checkout" aria-label="Payment journey">
          <h2 className="sr-only" id="payment-workflow-title">From order to payment record.</h2>
          <PaymentServiceExplorer />
        </section>
      </section>
      <div className="page-container">
        <section className="online-store-setup" id="plan-your-store" aria-labelledby="store-setup-title">
          <div>
            <p className="eyebrow">Before you connect</p>
            <h2 id="store-setup-title">Another store or brand?</h2>
            <p>{merchantServiceFacts.storeAccountMapping.statement}</p>
            <p className="online-store-support">New to Trolleys? <PaymentPortalLink className="" showArrow={false} />.</p>
            <p className="online-store-support">Store approved? <Link prefetch={false} href="/developers/getting-started#integration-access">Match your store and accounts</Link>.</p>
            <p className="online-store-support">Need help? <Link prefetch={false} href="/company/contact#account-support">Contact support</Link>.</p>
          </div>
          <ul className="online-store-paths">
            <li>
              <h3><Link prefetch={false} href="/company/blog/add-storefront-domain-payment-account">Another website</Link></h3>
              <p>Another website for the same company and DBA does not automatically need another merchant ID (MID). Confirm that the account covers the new website, products and customer terms before connecting checkout.</p>
            </li>
            <li>
              <h3><Link prefetch={false} href="/resources/merchant-account-setup#additional-mid">Adding another DBA</Link></h3>
              <p>{merchantServiceFacts.additionalDba.statement}</p>
            </li>
            <li>
              <h3>Different legal company</h3>
              <p>A different legal company needs an account review, even if the owners are the same. Already with Trolleys? Ask the account team which application to use.</p>
            </li>
          </ul>
        </section>
        <section className="cw-order-outcome" aria-labelledby="order-outcome-title"><div><p className="eyebrow">After checkout</p><h2 id="order-outcome-title">Know whether an order is paid.</h2><p>Confirm the payment before fulfillment or another attempt. A browser message alone does not establish the outcome.</p><Link prefetch={false} href="/services/reconciliation" className="consumer-text-link">Compare payment records</Link></div><dl><div><dt>Payment confirmed</dt><dd>Match the amount and reference to the order before fulfillment. Capture and bank receipt are separate.</dd></div><div><dt>Result unclear</dt><dd>Check the existing payment attempt before requesting another payment. An interruption is not a decline.</dd></div><div><dt>Customer needs a refund</dt><dd>Return to the original transaction. Follow the refund’s own status and reference.</dd></div></dl></section>
        <section className="payment-sharing-note" id="payment-channels" aria-labelledby="payment-sharing-title">
          <div className="payment-sharing-copy" id="request-details">
            <p className="eyebrow">Payment requests</p><h2 id="payment-sharing-title">Send a payment request{" "}<br />when the order is ready.</h2>
            <p>Share a hosted payment page for orders arranged by phone, email or another channel.</p>
            <p className="payment-sharing-qualification">Available options depend on your account setup.</p>
            <Link prefetch={false} href="/resources/no-coding-integration" className="consumer-text-link">Set up a payment link</Link>
          </div>
          <PaymentLinkArt />
        </section>
      </div>
    </div>
  </Shell>;
}
