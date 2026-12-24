import React from 'react';

interface SafeRichTextProps {
  text: string;
}

type Segment =
  | { kind: 'text'; value: string }
  | { kind: 'phrase'; value: string }
  | { kind: 'ltr'; value: string }
  | { kind: 'strong'; value: string };

function tokenizeInlineMarkup(input: string): Segment[] {
  const segments: Segment[] = [];
  const pattern =
    /<span class="phrase">([\s\S]*?)<\/span>|<span dir="ltr">([\s\S]*?)<\/span>|<strong>([\s\S]*?)<\/strong>/g;

  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(input)) !== null) {
    if (match.index > lastIndex) {
      segments.push({ kind: 'text', value: input.slice(lastIndex, match.index) });
    }
    if (match[1] !== undefined) {
      segments.push({ kind: 'phrase', value: match[1] });
    } else if (match[2] !== undefined) {
      segments.push({ kind: 'ltr', value: match[2] });
    } else if (match[3] !== undefined) {
      segments.push({ kind: 'strong', value: match[3] });
    }
    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < input.length) {
    segments.push({ kind: 'text', value: input.slice(lastIndex) });
  }

  return segments;
}

export const SafeRichText: React.FC<SafeRichTextProps> = ({ text }) => {
  const segments = tokenizeInlineMarkup(text);
  return (
    <>
      {segments.map((seg, idx) => {
        if (seg.kind === 'phrase') {
          return (
            <span
              key={idx}
              dir="ltr"
              className="inline-block font-body-en font-semibold text-teal-800"
            >
              {seg.value}
            </span>
          );
        }
        if (seg.kind === 'ltr') {
          return (
            <span key={idx} dir="ltr" className="inline-block font-body-en font-medium text-slate-800">
              {seg.value}
            </span>
          );
        }
        if (seg.kind === 'strong') {
          return (
            <strong key={idx} className="font-bold text-slate-900">
              {seg.value}
            </strong>
          );
        }
        return <React.Fragment key={idx}>{seg.value}</React.Fragment>;
      })}
    </>
  );
};
