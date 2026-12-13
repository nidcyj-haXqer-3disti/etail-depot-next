import { Diagram, Node, connectionArtworkClasses as b } from "../connection-artwork";
import { OrderUpdate, resultPathClasses as r } from "../result-path-artwork";
import s from "./checkout-connection-artwork.module.css";

export function CheckoutConnectionArtwork() {
  return <Diagram label="Four parts of a custom checkout" title="Build the connection around one order" icon="layers"
    caption="Both result paths must resolve the same order attempt. Your application owns these components and their routes.">
    <ol className={s.sequence} aria-label="Create the session, then display checkout">
      <li className={b.node}><Node owner="Your server" title="Session request" icon="lock">Save the order and ask Cybersource to create its checkout session.</Node></li>
      <li className={b.node}><Node owner="Your checkout page" title="Hosted payment form" icon="card">Use the verified session to display the provider’s payment fields.</Node></li>
    </ol>
    <p className={s.relationship}>After processing, two independent result paths</p>
    <ul className={`${b.branches} ${r.merge}`} aria-label="Independent paths back to your server">
      <li className={b.node}><Node owner="From the customer’s browser" title="Result handler" icon="card">Return the checkout result to your server for verification.</Node></li>
      <li className={b.node}><Node owner="From Cybersource" title="Notification receiver" icon="document">Receive the provider update even if the browser return is lost.</Node></li>
    </ul>
    <OrderUpdate />
  </Diagram>;
}
