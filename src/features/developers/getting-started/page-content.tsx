import Link from "next/link";
import { merchantServiceFacts } from "@/shared/site/product-facts";
import { Icon } from "@/shared/ui/icon";
import { ReadingGuide } from "@/shared/ui/reading-guide/reading-guide";
import { developerJsonLd } from "../metadata";
import { DeveloperNavigation } from "../navigation";
import { accountDetails, connectionOptions, gettingStartedArticle, gettingStartedContents, merchantPortals } from "./content";
import styles from "./page.module.css";

function PortalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <a className="docs-text-link" href={href} rel="noreferrer" referrerPolicy="no-referrer">{children}<Icon name="external" /></a>;
}

function AccountDetails() {
  return <>
    <figure className="docs-diagram" aria-label="Store and account map">
      <div className="docs-diagram-heading"><Icon name="business" /><span>Your approved store</span></div>
      <ol aria-label="Two account records for this store">
        <li><span className="docs-diagram-owner">Merchant account</span><Icon name="layers" /><strong>Processing MID</strong><span className="docs-diagram-record">Back Office Operations Portal</span></li>
        <li><span className="docs-diagram-owner">Payment gateway</span><Icon name="card" /><strong>Gateway Organization ID</strong><span className="docs-diagram-record">Cybersource Business Center<br />User ID for sign in</span></li>
      </ol>
      <figcaption>Use your welcome email to match the website and DBA to both accounts.</figcaption>
    </figure>
    <dl className="docs-facts">{accountDetails.map(item => <div key={item.title}><dt>{item.title}</dt><dd>{item.text}</dd></div>)}</dl>
    <p>Use the values supplied for your store. Confirm the pairing again for each additional store. The processing MID and gateway Organization ID may be different.</p>
  </>;
}

function PortalAccess() {
  return <>
    <div className={styles.portals}>
      <section className={styles.portal} aria-labelledby="backoffice-title">
        <p className={styles.eyebrow}><Icon name="layers" />Merchant operations</p>
        <h3 id="backoffice-title">Back Office Operations Portal</h3>
        <p>{merchantServiceFacts.accountOperations.statement}</p>
        <dl><div><dt>Sign in with</dt><dd>The administrator email and password you created during enrollment, or the access supplied to your authorized user.</dd></div><div><dt>Account access</dt><dd>Your authorized login can cover more than one assigned MID. Each staff member’s access depends on their permissions.</dd></div></dl>
        <PortalLink href={merchantPortals.backoffice}>Open Back Office</PortalLink>
      </section>
      <section className={styles.portal} aria-labelledby="gateway-title">
        <p className={styles.eyebrow}><Icon name="card" />Payment gateway</p>
        <h3 id="gateway-title">Cybersource Business Center</h3>
        <p>{merchantServiceFacts.gatewayAdministration.statement}</p>
        <dl><div><dt>Sign in with</dt><dd>The store’s Organization ID, User ID and password. Create the password using its emailed setup link.</dd></div><div><dt>Account access</dt><dd>Use the separate gateway details supplied for each store and environment.</dd></div></dl>
        <PortalLink href={merchantPortals.gateway}>Open Business Center</PortalLink>
      </section>
    </div>
    <p>Use the gateway address supplied in your welcome email if it differs. Missing an email, a store or a permission? <Link prefetch={false} href="/company/contact#integration">Contact the implementation team</Link>.</p>
  </>;
}

function ConnectionOptions() {
  return <>
    <dl className={`docs-facts ${styles.connections}`}>{connectionOptions.map(option => <div key={option.title}>
      <dt><strong>{option.title}</strong><span className="docs-audience">{option.owner}</span></dt>
      <dd><p>{option.text}</p><Link prefetch={false} className="docs-text-link" href={option.href}>{option.label}<Icon name="arrow" /></Link></dd>
    </div>)}</dl>
    <p>Using a payment link or QR code instead? If Pay by Link is enabled for your account, follow <Link prefetch={false} href="/resources/no-coding-integration">No-code integration</Link>. This hosted checkout does not require a custom API integration.</p>
    <aside className="docs-note" aria-labelledby="manual-payment-title"><Icon name="card" /><div>
      <strong id="manual-payment-title">Taking a payment manually?</strong>
      <p>An authorized merchant user can use Virtual Terminal in the store’s Business Center if it is enabled. No website integration is needed.</p>
      <Link prefetch={false} className="docs-text-link" href="/developers/developer-tools#payment-requests">Check Virtual Terminal access<Icon name="arrow" /></Link>
    </div></aside>
    <p>Use the Back Office Operations Portal to manage your merchant accounts. No API integration with the portal is required for this setup.</p>
  </>;
}

function PaymentMethods() {
  return <>
    <aside className="docs-note" aria-label="Google Pay and Click to Pay"><Icon name="info" /><div>
      <strong>Google Pay and Click to Pay</strong>
      <p>If your welcome email confirms activation, check that these methods are selected in your integration. Availability also depends on the customer’s device and the integration you use.</p>
    </div></aside>
    <div className="docs-details"><details>
      <summary>Apple Pay: verify your checkout domain<span aria-hidden="true">+</span></summary>
      <div className={styles.wallet}>
        <p>For a custom Unified Checkout website, the merchant and web team complete this together. For Shopify or WooCommerce, follow that integration’s wallet instructions.</p>
        <figure className="docs-diagram docs-workflow" aria-label="Apple Pay domain verification handoff">
          <div className="docs-diagram-heading"><Icon name="link" /><span>Merchant and web team, three steps</span></div>
          <ol>
            <li><span className="docs-workflow-number" aria-hidden="true">1</span><div><span className="docs-diagram-owner">Merchant · Business Center</span><strong>Download the domain file</strong><p>In Unified Checkout, choose Set Up under Apple Pay and download the domain verification file.</p></div></li>
            <li><span className="docs-workflow-number" aria-hidden="true">2</span><div><span className="docs-diagram-owner">Web team · Checkout domain</span><strong>Publish the file over HTTPS</strong><p>Place it at the exact address below and confirm it opens.</p><code>https://yourstore.com/.well-known/apple-developer-merchantid-domain-association</code></div></li>
            <li><span className="docs-workflow-number" aria-hidden="true">3</span><div><span className="docs-diagram-owner">Merchant · Business Center</span><strong>Submit the domain for verification</strong><p>Return to Apple Pay setup, enter the merchant name and domain, and submit for verification. Repeat for each checkout domain.</p></div></li>
          </ol>
          <figcaption>This public domain verification file is not the private .p12 encryption certificate or an API secret.</figcaption>
        </figure>
        <a className="docs-text-link" href="https://developer.cybersource.com/docs/cybs/en-us/unified-checkout/developer/all/rest/unified-checkout/uc-pay-methods-intro/uc-pay-methods-dig-wallets/uc-pay-methods-dig-wallets-applepay/uc-enable-digital-pay-applepay.html" rel="noreferrer">Cybersource Apple Pay instructions<Icon name="external" /></a>
      </div>
    </details></div>
    <p>Using Virtual Terminal only? Confirm access and approved payment types with the implementation team. Unified Checkout setup is not required for that path.</p>
    <p>If Unified Checkout or a required payment method is missing, ask the implementation team to confirm enablement and your user permissions before continuing.</p>
  </>;
}

function BeforeLaunch() {
  return <>
    <p>Use the confirmed store and gateway details to complete your chosen integration, then work through the checklist below.</p>
    <Link prefetch={false} className="docs-text-link" href="#checkout">Return to your setup guide<Icon name="arrow" /></Link>
    <dl className={`docs-facts ${styles.handoff}`}>
      <div><dt>Merchant confirms</dt><dd><ul>
        <li>The store, DBA, MID and gateway account match.</li>
        <li>Portal access and approved payment methods are ready. Website checkout has any required domain verification.</li>
        <li>The person handling payment, refund and dispute questions is identified.</li>
      </ul></dd></div>
      <div><dt>Web team, for website checkout</dt><dd><ul>
        <li>The plugin or custom connection uses the correct account and environment.</li>
        <li>API secrets stay in protected server settings, outside browser code and logs.</li>
        <li>Successful, declined and interrupted payments are tested in the sandbox. Test credentials and cards stay separate from production. If sandbox access is unavailable, arrange testing with the implementation team before taking payments.</li>
      </ul></dd></div>
      <div><dt>Implementation team confirms</dt><dd><ul>
        <li>The store’s account pairing, required access and payment features are correct.</li>
        <li>The test plan, any separately authorized live check and the final launch decision are agreed with the merchant and web team.</li>
      </ul></dd></div>
    </dl>
    <p>A browser redirect alone does not prove payment. Verify the result before fulfilling an order. If a result is uncertain, check the original attempt in Cybersource before trying another charge. Back Office reports may update later.</p>
    <div className="docs-context"><Link prefetch={false} className="docs-text-link" href="/developers/testing">Review the testing checklist<Icon name="arrow" /></Link><Link prefetch={false} className="docs-text-link" href="/company/contact#integration">Get integration support</Link></div>
    <details className="docs-references"><summary>Official references<span aria-hidden="true">+</span></summary><ul>
      <li><a href="https://developer.infinicept.com/docs/getting-started-with-infinicept" rel="noreferrer">Infinicept platform overview</a></li>
      <li><a href="https://docs.visaacceptance.com/experience/merchant/checkout/unified-checkout/get-started/" rel="noreferrer">Cybersource Unified Checkout setup</a></li>
    </ul></details>
  </>;
}

export function GettingStartedPage() {
  return <ReadingGuide title="Getting started" article={gettingStartedArticle} jsonLd={developerJsonLd("getting-started")}
    navigation={<DeveloperNavigation current="getting-started" />} contents={gettingStartedContents}
    heading={<span className="docs-audience">After merchant approval · For merchants and web teams</span>}
    notice={<p>Missing your welcome email or gateway access? <Link prefetch={false} className="docs-text-link" href="/company/contact#integration">Contact the implementation team<Icon name="arrow" /></Link></p>}
    sectionContent={{ "integration-access": <AccountDetails />, "portal-access": <PortalAccess />, checkout: <ConnectionOptions />, "payment-methods": <PaymentMethods />, "complete-payment": <BeforeLaunch /> }} />;
}
