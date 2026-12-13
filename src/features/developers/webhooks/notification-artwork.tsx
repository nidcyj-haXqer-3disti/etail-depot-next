import { Diagram, Node, connectionArtworkClasses as b } from "../connection-artwork";
import { OrderUpdate, resultPathClasses as r } from "../result-path-artwork";
import s from "./notification-artwork.module.css";

export function NotificationArtwork() {
  return <Diagram label="Two result paths for one order" title="One payment, two result paths" icon="layers"
    caption="Verify each path using its own security contract. Both feed the same order update; neither creates another charge.">
    <ul className={`${b.branches} ${r.merge}`} aria-label="Independent payment results">
      <li className={b.node}><Node owner="Customer’s browser" title="Checkout result" icon="card">Returns after processing. The customer can close the page before it reaches your server.</Node></li>
      <li className={b.node}><Node owner="Cybersource" title="Payment notification" icon="document">Arrives independently at your server. Delivery can be delayed or repeated.</Node></li>
    </ul>
    <OrderUpdate />
    <p className={s.annotation}>Either path may arrive first. Keep recovery available if a result is missing.</p>
  </Diagram>;
}
