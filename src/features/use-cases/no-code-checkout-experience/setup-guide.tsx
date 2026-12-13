import Link from "next/link";
import { Icon } from "@/shared/ui/icon";
import classic from "@/features/services/shared/service-detail.module.css";
import s from "./checkout-experience.module.css";

const businessCenter = "https://businesscenter.cybersource.com";

export function NoCodeCheckoutSetup() {
  return <section className={s.setup} id="setup" data-integration-guide aria-labelledby="checkout-setup-title">
    <div className={classic.container}>
      <div className={classic.sectionHeading} id="prepare-the-request">
        <div><p className={classic.eyebrow}>Pay by Link setup</p><h2 id="checkout-setup-title">Set up your payment link.</h2></div>
        <p>Start after Trolleys confirms that Pay by Link is enabled for your merchant account. <Link href="/resources/merchant-account-setup" prefetch={false}>Set up your account</Link></p>
      </div>
      <p className={s.reviewNote}>For the full walkthrough with screenshots, follow <Link href="/resources/no-coding-integration" prefetch={false}>No-code integration</Link>.</p>
      <ol className={s.setupSteps}>
        <li id="open-pay-by-link">
          <div className={s.stepHeading}><span className={s.stepNumber} aria-hidden="true">01</span><h3>Open Pay by Link</h3></div>
          <div className={s.stepBody}>
            <a href={businessCenter} target="_blank" rel="noopener noreferrer" className={s.location}><Icon name="lock" /><span>Cybersource Business Center<small>businesscenter.cybersource.com</small></span><Icon name="external" /></a>
            <p>Sign in with your live account details. In the left menu, open <strong>Pay by Link</strong>, then <strong>Manage Links</strong>.</p>
            <p className={s.stepHelp}>No Pay by Link menu? <Link href="/company/contact#account-support" prefetch={false}>Ask Trolleys to check activation.</Link> Continue once it is available.</p>
          </div>
        </li>
        <li id="create-payment-link">
          <div className={s.stepHeading} id="create-the-request"><span className={s.stepNumber} aria-hidden="true">02</span><h3>Create your payment link</h3></div>
          <div className={s.stepBody}>
            <p>Select <strong>Create Pay by Link</strong>. Choose who sets the amount.</p>
            <dl className={s.priceOptions}>
              <div><dt>Fixed price</dt><dd>You set the price of your product or service.</dd></div>
              <div><dt>Customer-set price</dt><dd>Your customer chooses the amount. You set the minimum.</dd></div>
            </dl>
            <p>Enter an <strong>Item name</strong> customers will recognize. Fill in <strong>Price</strong> or <strong>Min amount</strong> for your chosen option.</p>
            <p>Request a shipping address only if you need to deliver something. Set an end date if the link should stop accepting payments, then select <strong>Create Pay by Link</strong> to save.</p>
          </div>
        </li>
        <li id="share-payment-link">
          <div className={s.stepHeading} id="share-the-link"><span className={s.stepNumber} aria-hidden="true">03</span><h3>Share the link or QR code</h3></div>
          <div className={s.stepBody}>
            <p>Open the link by selecting its name in <strong>Manage Links</strong>.</p>
            <ul className={s.sharingOptions}>
              <li><strong>Send a link:</strong> select <strong>Copy Link</strong>, then paste it into your message.</li>
              <li><strong>Use a QR code:</strong> select <strong>Get Code</strong>, then <strong>Download</strong>. The code opens the same link. Add the saved image to a sign or message.</li>
            </ul>
            <details id="add-pay-button" className={s.websiteOption}>
              <summary>Have a website? Add a Pay button.<Icon name="arrow" /></summary>
              <div><p>If your website editor supports buttons, add one called <strong>Pay online</strong>. Paste your payment link into its destination field and publish.</p><p>Open the button to check that it leads to the correct payment page.</p></div>
            </details>
          </div>
        </li>
        <li id="check-payment">
          <div className={s.stepHeading}><span className={s.stepNumber} aria-hidden="true">04</span><h3>Check the payment</h3></div>
          <div className={s.stepBody}>
            <p id="check-before-sending">Before sharing, open the link and scan the QR code. Both should show the same payment page. Check the business name, item, currency and amount.</p>
            <p>Check the payment methods on the devices your customers use. Apple Pay availability can depend on the hosted checkout, browser, device and card. Ask Trolleys to check your hosted checkout settings if a wallet is missing.</p>
            <p id="confirm-the-payment">After a customer pays, open <strong>Transaction Management</strong>, then <strong>Transactions</strong> in Cybersource. Match the account, amount, currency and reference, then check the payment status before fulfilling the order.</p>
            <p className={s.stepHelp}>Opening the link is not proof of payment. If a payment is missing or unclear, <Link href="/company/contact#account-support" prefetch={false}>ask for help</Link> before asking the customer to pay again.</p>
          </div>
        </li>
      </ol>
      <div className={s.setupFootnote}><p>Customers enter their payment details on the Cybersource page. You do not need to build a payment server or database for this setup.</p><Link id="card-payment-fees" href="/pricing" prefetch={false}>Pricing and additional fees</Link><div className={s.references}><a href="https://developer.cybersource.com/docs/cybs/en-us/paybylink/developer/all/rest/paybylink/paybylink-ebc-intro.html" target="_blank" rel="noopener noreferrer">Pay by Link reference<Icon name="external" /></a><a href="https://developer.cybersource.com/docs/cybs/en-us/invoicing/developer/all/rest/invoicing/invoicing-ebc.html" target="_blank" rel="noopener noreferrer">Invoicing reference<Icon name="external" /></a></div></div>
    </div>
  </section>;
}
