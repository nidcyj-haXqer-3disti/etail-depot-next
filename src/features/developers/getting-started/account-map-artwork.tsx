import { Diagram, Node, connectionArtworkClasses as b } from "../connection-artwork";
import { Icon } from "@/shared/ui/icon";
import s from "./account-map-artwork.module.css";

export function AccountMapArtwork() {
  return <Diagram label="Store and account map" title="One store, two account records" icon="business"
    caption="Use your welcome email to match the website and DBA to both accounts. Confirm the test or live environment separately.">
    <div className={s.origin}><Icon name="business" /><div><span>Your approved store</span><strong>Website and DBA</strong></div></div>
    <ul className={`${b.branches} ${s.split}`} aria-label="Two account records for this store">
      <li className={b.node}><Node owner="Merchant account" title="Processing MID" icon="layers">Back Office Operations Portal<br /><span className={s.detail}>Activity, funding and disputes</span></Node></li>
      <li className={b.node}><Node owner="Payment gateway" title="Gateway Organization ID" icon="card">Cybersource Business Center<br /><span className={s.detail}>User ID for sign in</span></Node></li>
    </ul>
  </Diagram>;
}
