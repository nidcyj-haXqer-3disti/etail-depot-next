import Link from "next/link";
import { isoReadingNote } from "./iso20022-reading-notes";

/** Server-rendered commentary. The published definition remains a separate block. */
export function IsoReadingContext({ path }: { path: string }) {
  const note = isoReadingNote(path);
  if (!note) return null;
  return <section id="reading-notes" aria-labelledby="reading-notes-title">
    <h2 id="reading-notes-title">{note.heading}</h2>
    <p className="sr-note">Reading notes by Etail Depot</p>
    {note.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
    <ul aria-label="Related codes">{note.related.map(link => <li key={link.path}>
      <Link href={link.path} prefetch={false}>{link.label}</Link>
    </li>)}</ul>
    {note.sources && <p className="sr-note">Sources: {note.sources.map((source, index) => <span key={source.url}>
      {index > 0 && "; "}<a href={source.url} target="_blank" rel="noopener noreferrer" referrerPolicy="no-referrer">{source.label}</a>
    </span>)}</p>}
  </section>;
}
