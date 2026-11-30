import Link from "next/link";
import { Shell } from "@/shared/layout/shell";
import { BrandImage } from "@/shared/brand/brand-image";
import "@/shared/brand/brand-images-cybersource.css";
import { TrolleysBrand } from "@/shared/brand/trolleys-brand";
import { Icon } from "@/shared/ui/icon";
import { noCodeCheckoutJsonLd } from "./metadata";
import { ServiceDetailHero } from "@/features/services/shared/service-detail-layout";
import classic from "@/features/services/shared/service-detail.module.css";
import { IntegrationGuideStepState } from "@/features/resources/components/integration-guide-step-state";
import { NoCodeCheckoutSetup } from "./setup-guide";
import s from "./checkout-experience.module.css";

// Local presentation only. Both options remain inactive until the receiving
// account and its exact provider-hosted payment URL have been verified.
export function NoCodeCheckoutExperiencePage() {
  return <Shell><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: noCodeCheckoutJsonLd() }} /><div className={classic.page}>
    <ServiceDetailHero label="No code checkout experience" title="Accept payments with a link or QR code."
      intro="Send customers a payment link. They pay on a hosted checkout page, with no website or coding needed."
      actions={<><a className={classic.primary} href="#setup">Set up your checkout</a><a className={classic.secondary} href="#checkout-experience">See the checkout</a></>}
      note="Payment links must be enabled for your merchant account."
      artwork={<section className={`${classic.scene} ${s.surface}`} id="checkout-experience" aria-labelledby="checkout-experience-title" data-checkout-preview>
        <div className={s.panel}>
          <div className={s.identity}><TrolleysBrand compact /><span className={s.preview}>Preview</span></div>
          <h2 id="checkout-experience-title" className={s.title}>A checkout to share.</h2>
          <div className={s.online}>
            <button type="button" className={`${classic.primary} ${s.open}`} disabled aria-describedby="checkout-status">Pay online<Icon name="external" /></button>
            <p>Open the checkout on this device.</p>
          </div>
          <div className={s.separator}><span>or use your phone</span></div>
          <div className={s.scan}>
            <div className={s.qrPlaceholder} data-qr-placeholder><Icon name="qr" /><span>QR code pending</span></div>
            <div><h3>Scan to pay</h3><p>Open the same checkout with your phone’s camera.</p></div>
          </div>
          <p id="checkout-status" role="status" className={s.status}>Preview only. Payments are not available yet.</p>
        </div>
        <p className={s.protection}><span>Checkout hosted by</span><BrandImage brand="cybersource" alt="Cybersource" width={180} height={44} className={s.providerLogo} /></p>
      </section>}
    />
    <section className={classic.overview} id="checkout-options" aria-labelledby="checkout-benefits-title"><div className={classic.container}>
      <div className={classic.sectionHeading}>
        <h2 id="checkout-benefits-title">Choose what you want to send.</h2>
        <p>A link for customers to pay, or an invoice for a specific bill. Trolleys can confirm which option is available for your account.</p>
      </div>
      <div className={s.options}>
        <section className={s.option} aria-labelledby="payment-link-title">
          <span className={classic.featureIcon}><Icon name="link" /></span>
          <h3 id="payment-link-title">Share a payment link.</h3>
          <p>Create a checkout for your product or service with Pay by Link. Send the link in a message, add a button to your website or share it as a QR code.</p>
          <p className={s.optionNote}>The link and QR code open the same checkout.</p>
          <a href="#setup" className={classic.secondary}>Set up a payment link<Icon name="arrow" /></a>
        </section>
        <section className={s.option} id="invoicing" aria-labelledby="invoice-title">
          <span className={classic.featureIcon}><Icon name="document" /></span>
          <h3 id="invoice-title">Send a customer an invoice.</h3>
          <p>Use Invoicing in Cybersource Business Center to prepare a bill for one customer. They open its payment page to review the amount and pay.</p>
          <p className={s.optionNote}>Confirm Invoicing is enabled for your account before you begin.</p>
          <Link href="/company/contact#account-support" prefetch={false} className={classic.secondary}>Ask about Invoicing<Icon name="arrow" /></Link>
        </section>
      </div>
      <Link href="/services/payment-methods" prefetch={false} className={s.methodLink}>View payment methods<Icon name="arrow" /></Link>
    </div></section>
    <NoCodeCheckoutSetup />
    <IntegrationGuideStepState />
  </div></Shell>;
}
