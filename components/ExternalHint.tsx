/** Tells screen-reader users that a link opens a new tab. */
export default function ExternalHint({ text }: { text: string }) {
  return <span className="sr-only"> {text}</span>;
}
