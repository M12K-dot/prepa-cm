// Markdown léger des cours (paragraphes, **gras**, *italique*, listes « - » et « 1. »), rendu en éléments React :
// aucun HTML n'est interprété, le texte ne peut donc rien injecter.
import { Fragment, type ReactNode } from "react";

const INLINE = /(\*\*[^*]+\*\*|\*[^*\s][^*]*\*)/g;

function inline(text: string): ReactNode[] {
  return text.split(INLINE).map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) return <strong key={i}>{part.slice(2, -2)}</strong>;
    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) return <em key={i}>{part.slice(1, -1)}</em>;
    return <Fragment key={i}>{part}</Fragment>;
  });
}

const BULLET = /^\s*[-•]\s+/;
const NUMBER = /^\s*\d+[.)]\s+/;

export function RichText({ md, className = "" }: { md: string; className?: string }) {
  const paragraphs = md.split(/\n\s*\n/).map((p) => p.split("\n").filter((l) => l.trim()));
  return (
    <div className={`space-y-3 leading-relaxed ${className}`}>
      {paragraphs.map((lines, i) => {
        if (lines.length && lines.every((l) => BULLET.test(l))) {
          return <ul key={i} className="list-disc space-y-1 pl-6">{lines.map((l, j) => <li key={j}>{inline(l.replace(BULLET, ""))}</li>)}</ul>;
        }
        if (lines.length && lines.every((l) => NUMBER.test(l))) {
          return <ol key={i} className="list-decimal space-y-1 pl-6">{lines.map((l, j) => <li key={j}>{inline(l.replace(NUMBER, ""))}</li>)}</ol>;
        }
        return <p key={i} className="whitespace-pre-line">{inline(lines.join("\n"))}</p>;
      })}
    </div>
  );
}
