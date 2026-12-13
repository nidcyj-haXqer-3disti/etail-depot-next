import { Diagram, Node } from "../connection-artwork";
import { Icon } from "@/shared/ui/icon";
import s from "./launch-artwork.module.css";

export function LaunchArtwork() {
  return <Diagram label="Sandbox testing and live validation" title="Evidence first. Launch by agreement." icon="check"
    caption="A sandbox pass is evidence for review. It does not activate the merchant account or authorize launch.">
    <ol className={s.checkpoints} aria-label="Launch checkpoints">
      <li><span className={s.marker} aria-hidden="true">1</span><div><Node titleClassName={s.title} descriptionClassName={s.description} owner="Sandbox" title="Prove the connection" icon="layers">Test outcomes, interruptions and recovery. No money moves.</Node></div></li>
      <li><span className={s.marker} aria-hidden="true">2</span><div><Node titleClassName={s.title} descriptionClassName={s.description} owner="Separately authorized live checks" title="Confirm the live store" icon="shield">Agree the real payment, amount and permitted follow-up actions. Verify the records.</Node></div></li>
      <li><span className={s.marker} aria-hidden="true">3</span><div><Node titleClassName={s.title} descriptionClassName={s.description} owner="Merchant and implementation team" title="Record the launch decision" icon="document">Resolve required checks and assign the person who will monitor the connection.</Node></div></li>
    </ol>
    <p className={s.retest}><Icon name="info" /><span>Failed or blocked? Correct the issue and retest before proceeding.</span></p>
  </Diagram>;
}
