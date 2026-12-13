import type { ReactNode } from "react";
import { Icon } from "@/shared/ui/icon";
import s from "./connection-artwork.module.css";

export function Diagram({ label, title, icon, children, caption }: { label: string; title: string; icon: string; children: ReactNode; caption: ReactNode }) {
  return <figure className={s.artwork} aria-label={label}>
    <div className={s.heading}><Icon name={icon} /><strong>{title}</strong></div>
    <div className={s.body}>{children}</div>
    <figcaption>{caption}</figcaption>
  </figure>;
}

export function Node({ owner, title, icon, children, titleClassName = "", descriptionClassName = "" }: { owner: string; title: string; icon: string; children: ReactNode; titleClassName?: string; descriptionClassName?: string }) {
  return <><span className={s.owner}><Icon name={icon} />{owner}</span><strong className={titleClassName ? `${s.title} ${titleClassName}` : s.title}>{title}</strong><p className={descriptionClassName ? `${s.description} ${descriptionClassName}` : s.description}>{children}</p></>;
}

export { s as connectionArtworkClasses };
