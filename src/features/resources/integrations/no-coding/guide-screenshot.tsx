"use client";

import Image from "next/image";
import { useRef } from "react";
import { GuidePreviewImage } from "../../components/guide-preview-image";
import type { GuideScreen } from "./assets";
import s from "./no-coding-guide.module.css";

export function GuideScreenshot({ id, image, title, alt, compact = false }: {
  id: string; image: GuideScreen; title: string; alt: string; compact?: boolean;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const { image: fullImage, variants, displayWidth } = image;
  const screenWidth = compact ? Math.min(displayWidth, 340) : displayWidth;
  return <figure className={`${s.figure}${compact ? ` ${s.compact}` : ""}`} style={{ maxWidth: screenWidth + 26 }}>
    <figcaption>{title}</figcaption>
    <a href={fullImage.src} className={s.imageLink} aria-label={`Enlarge ${title}`} aria-haspopup="dialog" onClick={event => {
      if (dialog.current && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
        event.preventDefault();
        event.currentTarget.focus({ preventScroll: true });
        dialog.current.showModal();
      }
    }}>
      <GuidePreviewImage preview={{ image: fullImage, variants }} alt={alt} sizes={`(max-width: 760px) min(calc(100vw - 64px), ${screenWidth}px), min(calc(100vw - 160px), ${screenWidth}px)`} />
      <span className={s.enlarge}>View full size <span aria-hidden="true">＋</span></span>
    </a>
    <dialog ref={dialog} className={s.dialog} aria-labelledby={`${id}-image-title`} onClick={event => {
      if (event.target === event.currentTarget) dialog.current?.close();
    }}>
      <div className={s.dialogHeader}>
        <h3 id={`${id}-image-title`}>{title}</h3>
        <button type="button" onClick={() => dialog.current?.close()} autoFocus>Close</button>
      </div>
      <div className={s.imageScroll} tabIndex={0} role="region" aria-label="Enlarged screenshot. Scroll to see the whole image.">
        <Image src={fullImage} alt={alt} loading="lazy" unoptimized />
      </div>
    </dialog>
  </figure>;
}
