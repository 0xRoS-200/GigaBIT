import type { ReactNode } from 'react';

// Problem text is plain text with light markdown (`code`, **bold**, "- " lists, blank-line paragraphs).
// It is built into React elements rather than injected as HTML, so stray "<" characters stay text.
const INLINE = /(`+[^`]+`+|\*\*[^*]+\*\*)/g;

function inline(text: string): ReactNode[] {
  return text.split(INLINE).map((part, i) => {
    if (part.startsWith('`')) return <code key={i}>{part.replace(/^`+|`+$/g, '')}</code>;
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) return <strong key={i}>{part.slice(2, -2)}</strong>;
    return part;
  });
}

/** Remove backticks from text that is already shown in a code style (constraints, example values). */
export const stripTicks = (text: string) => text.replace(/`+/g, '');

export function Markdown({ text, className }: { text: string; className?: string }) {
  const blocks: ReactNode[] = [];
  let para: string[] = [];
  let list: string[] = [];

  const flush = () => {
    if (para.length) blocks.push(<p key={blocks.length} className="m-0 whitespace-pre-line">{inline(para.join('\n'))}</p>);
    if (list.length) blocks.push(
      <ul key={blocks.length} className="m-0 pl-5 list-disc">{list.map((item, i) => <li key={i}>{inline(item)}</li>)}</ul>,
    );
    para = [];
    list = [];
  };

  for (const line of text.split('\n')) {
    const item = line.match(/^\s*[-*]\s+(.*)$/);
    if (item) {
      if (para.length) flush();
      list.push(item[1]);
    } else if (line.trim()) {
      if (list.length) flush();
      para.push(line);
    } else flush();
  }
  flush();

  return <div className={className}>{blocks}</div>;
}
