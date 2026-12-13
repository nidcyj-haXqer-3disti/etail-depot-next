import { Diagram, Node, connectionArtworkClasses as shared } from "../connection-artwork";
import { Icon } from "@/shared/ui/icon";
import s from "./tool-responsibilities-artwork.module.css";

export function ToolResponsibilitiesArtwork() {
  return <Diagram label="Where each integration tool belongs" title="The right tool in the right place" icon="layers"
    caption="For Shopify or WooCommerce, follow the app or plugin setup before choosing a custom integration tool.">
    <dl className={s.tools}>
      <div><dt><Icon name="lock" /><span>Your server</span></dt><dd><strong>Cybersource REST SDK</strong><p>Create authenticated requests. Keep credentials in protected server settings.</p></dd></div>
      <div><dt><Icon name="card" /><span>Customer checkout</span></dt><dd><strong>Unified Checkout browser library</strong><p>Display the hosted fields. Use the library URL and integrity value returned by the session.</p></dd></div>
      <div><dt><Icon name="person" /><span>Authorized account users</span></dt><dd><strong>Merchant and gateway portals</strong><p>Check settings and records in the correct store account. The Back Office Operations Portal needs no API integration for this setup.</p></dd></div>
    </dl>
  </Diagram>;
}

export function PaymentRecoveryArtwork() {
  return <Diagram label="Duplicate request recovery" title="Resolve the original payment first" icon="shield"
    caption="Correct the ID generator for legitimate new attempts. Never change an ID just to retry an unresolved payment.">
    <div className={`${shared.node} ${s.lookup}`}>
      <Node owner="Start with the original attempt" title="Look up the payment" icon="document">Use the correct store account and the original request ID or order reference.</Node>
    </div>
    <ul className={`${shared.branches} ${s.outcomes}`} aria-label="Payment recovery outcomes">
      <li className={shared.node}><Node owner="Result confirmed" title="Use the verified outcome" icon="check">Record the original result. Do not charge an approved payment again.</Node></li>
      <li className={shared.node}><Node owner="Still unresolved" title="Keep the attempt pending" icon="insight">Continue recovery. An empty report or a timeout does not prove a decline.</Node></li>
    </ul>
  </Diagram>;
}

export function PortalPaymentToolsArtwork() {
  return <Diagram label="Ways to take payments in the Business Center" title="Choose the tool for the payment" icon="layers"
    caption="Use the intended store account. Confirm the tool and payment method are enabled before using them.">
    <ul className={shared.branches}>
      <li className={shared.node}>
        <Node owner="Share a checkout" title="Pay by Link" icon="qr">Send a payment link, add a website button or share a QR code.</Node>
        <div className={s.destination}><span>Link or QR</span><Icon name="arrow" /><strong>Hosted checkout</strong></div>
      </li>
      <li className={shared.node}>
        <Node owner="Bill a named customer" title="Invoicing" icon="document">Specify the amount and due date. The customer pays on the hosted checkout.</Node>
        <div className={s.destination}><span>Customer invoice</span><Icon name="arrow" /><strong>Hosted checkout</strong></div>
      </li>
      <li className={shared.node}>
        <Node owner="Schedule agreed payments" title="Recurring Billing" icon="layers">Connect a plan, saved customer payment details and a start date.</Node>
        <div className={s.destination}><span>Plan + customer</span><Icon name="arrow" /><strong>Subscription</strong></div>
      </li>
      <li className={shared.node}>
        <Node owner="Enter a payment manually" title="Virtual Terminal" icon="person">An authorized merchant user enters the payment in the Business Center.</Node>
        <div className={s.destination}><span>Authorized staff</span><Icon name="arrow" /><strong>Manual payment</strong></div>
      </li>
    </ul>
  </Diagram>;
}
