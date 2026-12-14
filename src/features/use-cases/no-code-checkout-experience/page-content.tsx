import Image from "next/image";
import Link from "next/link";
import { Shell } from "@/shared/layout/shell";
import { BrandImage } from "@/shared/brand/brand-image";
import "@/shared/brand/brand-images-cybersource.css";
import { TrolleysBrand } from "@/shared/brand/trolleys-brand";
import { Icon } from "@/shared/ui/icon";
import { noCodeCheckoutUrl } from "@/shared/site/hosted-services";
import checkoutQr from "./checkout-qr.png";
import { noCodeCheckoutJsonLd } from "./metadata";
import { ServiceDetailHero } from "@/features/services/shared/service-detail-layout";
import classic from "@/features/services/shared/service-detail.module.css";
import { IntegrationGuideStepState } from "@/features/resources/components/integration-guide-step-state";
import { NoCodeCheckoutSetup } from "./setup-guide";
import s from "./checkout-experience.module.css";

function HostedCheckout() {
  return <section className={`${classic.scene} ${s.surface}`} id="checkout-experience" aria-labelledby="checkout-experience-title" data-hosted-checkout>
    <div className={s.identity}><TrolleysBrand compact /><span className={s.liveBadge}><span className={s.liveDot} aria-hidden="true" />Live checkout</span></div>
    <h2 id="checkout-experience-title" className={s.title}>No code checkout experience</h2>
    <p className={s.disclosure} id="checkout-status">Choose $1 USD or more. If you pay, Etail Depot receives a real payment for this experience. No product or automatic refund.</p>
    <div className={s.hostedPanel}>
      <div className={s.recipient}>
        <span>Payment to</span>
        <strong>Etail Depot</strong>
        <p>Opening checkout is free. Choose your amount on Cybersource.</p>
        <a className={classic.primary} href={noCodeCheckoutUrl} target="_blank" rel="noopener noreferrer nofollow" referrerPolicy="no-referrer" aria-describedby="checkout-status">Open checkout<span className={s.newTab}> in a new tab</span></a>
      </div>
      <figure className={s.scan} aria-describedby="checkout-status">
        <Image src={checkoutQr} alt="QR code for the same Etail Depot checkout" width={180} height={180} loading="eager" unoptimized />
        <figcaption>Scan to open on your phone</figcaption>
      </figure>
    </div>
    <p className={s.protection}><span>Checkout hosted by</span><BrandImage brand="cybersource" alt="Cybersource" width={180} height={44} className={s.providerLogo} /></p>
  </section>;
}

export function NoCodeCheckoutExperiencePage() {
  return <Shell><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: noCodeCheckoutJsonLd() }} /><div className={classic.page}>
    <ServiceDetailHero label="No code checkout experience" title="Accept payments with a link or QR code."
      intro="Send customers a payment link. They pay on a hosted checkout page, with no website or coding needed."
      actions={<><a className={classic.primary} href="#setup">Set up your checkout</a><a className={classic.secondary} href="#checkout-experience">Try the checkout</a></>}
      note="Payment links must be enabled for your merchant account."
      artwork={<HostedCheckout />}
    />
    <section className={classic.overview} id="checkout-options" aria-labelledby="checkout-benefits-title"><div className={classic.container}>
      <div className={classic.sectionHeading}>
        <h2 id="checkout-benefits-title">Choose how customers pay.</h2>
        <p>Share a checkout, send an invoice or arrange recurring payments. Trolleys can confirm which tools are enabled for your merchant account.</p>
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
          <p>Prepare an itemized or amount-only invoice in Cybersource Business Center. Set the amount and due date, then send it to the customer for payment.</p>
          <p className={s.optionNote}>Review customer reminders and payment notifications before sending.</p>
          <Link href="/developers/developer-tools#payment-requests" prefetch={false} className={classic.secondary}>See invoice guidance<Icon name="arrow" /></Link>
        </section>
        <section className={s.option} id="recurring-billing" aria-labelledby="recurring-title">
          <span className={classic.featureIcon}><Icon name="card" /></span>
          <h3 id="recurring-title">Collect payments on a schedule.</h3>
          <p>For ongoing services or repeat orders, set up a billing plan and a customer subscription in the Business Center. Confirm account setup, saved payment details and the customer’s agreement first.</p>
          <p className={s.optionNote}>Activating a subscription can schedule live charges.</p>
          <Link href="/developers/developer-tools#payment-requests" prefetch={false} className={classic.secondary}>See recurring billing guidance<Icon name="arrow" /></Link>
        </section>
      </div>
      <Link href="/services/payment-methods" prefetch={false} className={s.methodLink}>View payment methods<Icon name="arrow" /></Link>
    </div></section>
    <NoCodeCheckoutSetup />
    <IntegrationGuideStepState />
  </div></Shell>;
}
