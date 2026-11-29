import type { ReactNode } from 'react';
import { Inline } from './Inline';

/**
 * Block Markdown for exercise prompts: paragraphs, "- " bullet lists,
 * "1. " numbered lists and ``` fenced code blocks.
 */
export function Markdown({ text }: { text: string }) {
  const lines = text.replace(/\s+$/, '').split('\n');
  const out: ReactNode[] = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (line.startsWith('```')) {
      const code: string[] = [];
      i++;
      while (i < lines.length && !lines[i].startsWith('```')) code.push(lines[i++]);
      i++;
      out.push(<pre key={out.length}><code>{code.join('\n')}</code></pre>);
    } else if (/^\s*- /.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*- /.test(lines[i])) items.push(lines[i++].replace(/^\s*- /, ''));
      out.push(<ul key={out.length}>{items.map((t, k) => <li key={k}><Inline text={t} /></li>)}</ul>);
    } else if (/^\s*\d+\. /.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*\d+\. /.test(lines[i])) items.push(lines[i++].replace(/^\s*\d+\. /, ''));
      out.push(<ol key={out.length}>{items.map((t, k) => <li key={k}><Inline text={t} /></li>)}</ol>);
    } else if (line.trim() === '') {
      i++;
    } else {
      const para: string[] = [];
      while (i < lines.length && lines[i].trim() !== '' && !/^(```|\s*- |\s*\d+\. )/.test(lines[i])) para.push(lines[i++]);
      out.push(<p key={out.length}><Inline text={para.join(' ')} /></p>);
    }
  }
  return <>{out}</>;
}
