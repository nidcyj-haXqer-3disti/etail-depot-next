import { Icon } from "@/shared/ui/icon";
import s from "./result-path-artwork.module.css";

export function OrderUpdate() {
  return <div className={s.destination}>
    <Icon name="shield" /><div><span>Your server · Same saved order attempt</span><strong>Verify each result. Apply the update once.</strong></div>
  </div>;
}

export { s as resultPathClasses };
