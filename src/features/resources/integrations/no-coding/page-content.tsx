import Link from "next/link";
import { BrandImage } from "@/shared/brand/brand-image";
import "@/shared/brand/brand-images-cybersource-symbol.css";
import { Icon } from "@/shared/ui/icon";
import { ReadingGuide } from "@/shared/ui/reading-guide/reading-guide";
import { screenshots as images } from "./assets";
import { noCodingArticle } from "./content";
import { GuideScreenshot } from "./guide-screenshot";
import { noCodingJsonLd } from "./metadata";
import s from "./no-coding-guide.module.css";

export function NoCodingIntegrationPage() {
  return <ReadingGuide title="No-code integration" article={noCodingArticle} jsonLd={noCodingJsonLd()}
    heading={<div className={s.brand}><BrandImage brand="cybersource-symbol" alt="" width={32} height={32} className={s.brandMark} /><span>Cybersource Pay by Link</span></div>}
    sectionContent={{
      "open-business-center": <div className={s.content}>
        <a className={s.portalLink} href="https://businesscenter.cybersource.com" target="_blank" rel="noopener noreferrer"><span><strong>Open Cybersource Business Center</strong><small>businesscenter.cybersource.com</small></span><Icon name="external" /></a>
        <p>Use the <strong>Organization ID</strong>, <strong>Username</strong> and password for the store shown in your welcome email. This is a separate login from the Back Office Operations Portal.</p>
        <p>In the left menu, select <strong>Pay by Link</strong>, then <strong>Manage Links</strong>. If you manage several stores, use the account for the store taking this payment.</p>
        <p className={s.hint}>Missing login details or the Pay by Link menu? <Link href="/company/contact#account-support" prefetch={false}>Ask Trolleys to check access and activation.</Link></p>
        <GuideScreenshot id="manage-links" image={images.manageLinks} title="Pay by Link → Manage Links" alt="Business Center Manage Links screen with Settings and Create pay by link controls." />
        <details className={s.optional}><summary>Need help signing in?</summary><div>
          <p>For your first sign in, use the password setup email sent for this store. If you have already set a password but cannot remember it, select <strong>Forgot password</strong> on the sign-in screen.</p>
          <GuideScreenshot id="sign-in" image={images.signIn} title="Business Center sign in" alt="Cybersource sign in with separate Organization ID, Username and Password fields; account details are masked." compact />
        </div></details>
      </div>,
      "brand-checkout": <div className={s.content}>
        <p>Select <strong>Settings</strong>, then <strong>Branding</strong>. Enter the business name customers recognize, upload your logo and choose a brand color. Check the preview, then save. These branding changes also apply to Invoicing.</p>
        <GuideScreenshot id="branding" image={images.branding} title="Settings → Branding" alt="Branding settings beside a checkout preview showing the business name, logo and brand color." />
        <p className={s.hint}>Already set up? Go straight to <a href="#create-payment-link">creating a payment link</a>.</p>
        <details className={s.optional}><summary>Optional settings: result pages and extra fields</summary><div>
          <h3>Where customers go after paying</h3>
          <p>Under <strong>Checkout Page</strong>, leave the result URLs blank to use the default payment result pages. Only enter your own success, failure or pending URLs if you have pages ready. Select <strong>Save</strong>.</p>
          <GuideScreenshot id="result-pages" image={images.resultPages} title="Optional result page URLs" alt="Payment Success URL, Payment Failure URL and Payment Pending URL fields with Save and Cancel controls." />
          <h3>Collect an extra detail</h3>
          <p>Under <strong>Custom Fields</strong>, select <strong>Create new custom field</strong>, then <strong>Fixed Price</strong>. Choose the field type and a clear label, such as an order number. Set the limits or default text you need. Use these fields for nonpersonal order details, never personal or card details.</p>
          <GuideScreenshot id="custom-field" image={images.customField} title="Settings → Custom Fields" alt="Custom Fields settings with field type, label, character limits, customer visibility and transaction data mapping." />
          <p>Select <strong>Customer visible</strong> if the customer should see it. If they need to enter an answer, leave <strong>Customer read only</strong> unchecked. Choose the transaction data field where it will appear, then select <strong>Add Field</strong>.</p>
          <p>To add a field for just one link, use <strong>Add new custom field</strong> while creating that link.</p>
        </div></details>
      </div>,
      "create-payment-link": <div className={s.content}>
        <p>Return to <strong>Manage Links</strong> and select <strong>Create pay by link</strong>. Choose <strong>Fixed Price</strong> to sell an item or service at a price you set.</p>
        <div className={s.pair}>
          <div><h3>Enter the item details</h3><dl className={s.fields}>
            <div><dt>Link Id</dt><dd>A reference you can find again in your records.</dd></div>
            <div><dt>Item Name</dt><dd>The name your customer will see at checkout.</dd></div>
            <div><dt>Currency and Price</dt><dd>The currency and price for one item.</dd></div>
            <div><dt>Max Quantity</dt><dd>The most a customer can buy in one order.</dd></div>
          </dl><p>Add a description or transaction reference if needed.</p></div>
          <GuideScreenshot id="item-details" image={images.itemDetails} title="Create pay by link → Item Details" alt="Fixed Price Item Details: Link Id, Item Name, Description, transaction reference, USD price and maximum quantity." compact />
        </div>
        <h3>Choose when the link expires</h3>
        <p>Set an <strong>Expiration Date</strong>, an <strong>Expiration Quantity</strong>, or both. With both set, the first limit reached ends the link. Then select <strong>Continue</strong>.</p>
        <GuideScreenshot id="expiration" image={images.expiration} title="Link expiration" alt="Expiration Date and Expiration Quantity settings above the Continue button." />
        <p className={s.hint}>Expiration Quantity counts items sold across orders. It differs from Max Quantity per order, and purchases already in progress can exceed the limit.</p>
      </div>,
      "share-payment-link": <div className={s.content}>
        <div className={s.pair}>
          <div><h3>Choose the customer details you need</h3><p>Email is collected at checkout. Request a shipping address if you need to deliver an order, and a phone number only if needed.</p><p>Select <strong>Create pay by link</strong>. On the summary, check the item, price, currency and expiration.</p></div>
          <GuideScreenshot id="customer-details" image={images.customerDetails} title="Customer Details" alt="Optional shipping address and phone number checkboxes, with email collected by default and Create pay by link below." compact />
        </div>
        <GuideScreenshot id="share-link" image={images.shareLink} title="Payment Link & Codes" alt="Created link summary with Copy Link, Website Button Copy Code and QR Code Get Code options. The payment URL is masked." />
        <dl className={s.fields}>
          <div><dt>Send a payment link</dt><dd>Select <strong>Copy Link</strong> and paste it into your message to the customer.</dd></div>
          <div><dt>Add a website button</dt><dd>In your website editor, add a button and use the copied link as its destination. If your editor accepts HTML, use <strong>Website Button → Copy Code</strong> instead.</dd></div>
          <div><dt>Share a QR code</dt><dd>Select <strong>Get Code</strong> under QR Code and download the image. Add it to a sign, invoice or message.</dd></div>
        </dl>
        <p className={s.hint}>Before sharing, open the link and scan the QR code on a phone. Confirm that both show the right business, item and amount.</p>
      </div>,
      "customer-checkout": <div className={s.content}>
        <p>The link opens a secure checkout hosted by Cybersource. Customers enter their details there, then review the payment before submitting it.</p>
        <div className={s.checkoutSteps}>
          <div><h3>Contact details</h3><p>Enter an email and any other requested contact details. Select <strong>Continue</strong>.</p><GuideScreenshot id="checkout-contact" image={images.checkoutContact} title="Customer contact details" alt="Customer checkout contact step with email, phone number and Continue button. Entered details are masked." compact /></div>
          <div><h3>Payment details</h3><p>Enter payment and billing details. Correct any highlighted fields before continuing.</p><GuideScreenshot id="checkout-payment" image={images.checkoutPayment} title="Payment fields" alt="Checkout card and billing fields showing an inline card-number validation message." compact /></div>
          <div><h3>Review and pay</h3><p>Check the details. Use <strong>Edit</strong> to correct them, then select <strong>Pay</strong>.</p><GuideScreenshot id="checkout-review" image={images.checkoutReview} title="Review before paying" alt="Checkout review with masked contact and payment details, Edit controls and a Pay button." compact /></div>
        </div>
      </div>,
      "check-payment": <div className={s.content}>
        <div className={s.pair}>
          <div><h3>The customer sees a result</h3><p>A successful payment shows a receipt with the amount, date and link information when you use the default result page.</p><h3>You check the transaction</h3><p>Open <strong>Transaction Management → Transactions</strong> in the Business Center for the same merchant account. Match the receipt’s date, reference, amount and currency. A Link Id can appear on several payments; use the <strong>Request ID</strong> to identify the specific payment when available.</p></div>
          <GuideScreenshot id="receipt" image={images.receipt} title="Successful payment receipt" alt="Default payment receipt showing a USD 2.00 payment, link reference and successful status. Identifying details are masked." compact />
        </div>
        <GuideScreenshot id="transaction" image={images.transaction} title="Transaction Management → Transactions" alt="A matching USD 2.00 transaction with separate successful authorization and settlement applications. Request and merchant IDs are masked." />
        <p><strong>Read the status, not just the amount.</strong> In the <strong>Applications</strong> column, check authorization and settlement separately. A successful authorization alone does not confirm settlement or a bank deposit. Check the transaction before fulfilling the order.</p>
        <p>If a result is missing or unclear, <Link href="/company/contact#account-support" prefetch={false}>contact Trolleys support</Link> before asking the customer to pay again.</p>
        <details className={s.optional}><summary>Need an invoice or recurring payments?</summary><div>
          <p>A payment link is a checkout customers open to pay. Invoicing lets you request an amount from a named customer with a due date. Recurring Billing uses a separate customer subscription and payment schedule; sharing a link does not start one.</p>
          <p>Confirm the service is enabled for your store, then use the <Link href="/developers/developer-tools#payment-requests" prefetch={false}>invoice and recurring billing guidance</Link>.</p>
        </div></details>
        <p>For help with the Business Center screens, open <strong>Support → Help</strong> inside your account.</p>
        <div className={s.sources}><p>Sources</p><a href="https://developer.cybersource.com/docs/cybs/en-us/paybylink/developer/all/rest/paybylink/paybylink-ebc-intro.html" target="_blank" rel="noopener noreferrer">Cybersource: Pay by Link in the Business Center</a></div>
      </div>,
    }}
  />;
}
