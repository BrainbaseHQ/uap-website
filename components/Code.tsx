import { Fragment } from 'react';

/** Tiny dependency-free syntax highlighter for the yaml/bash snippets on
 *  this site. Token colors are defined in globals.css (.tok-*) so they
 *  follow the theme. */

export type CodeLang = 'yaml' | 'bash' | 'text';

export interface Token {
  text: string;
  cls?: string;
}

/* value-level tokens shared by yaml values and bash arguments */
const VALUE_RE =
  /("[^"]*"|'[^']*'|\$\{[^}]+\}|\btrue\b|\bfalse\b|\bnull\b|-?\b\d[\w.^]*\b|[[\]{},|])/g;

function valueTokens(text: string): Token[] {
  const out: Token[] = [];
  let last = 0;
  for (const m of text.matchAll(VALUE_RE)) {
    if (m.index! > last) out.push({ text: text.slice(last, m.index) });
    const t = m[0]!;
    let cls = 'tok-n';
    if (t.startsWith('"') || t.startsWith("'")) cls = 'tok-s';
    else if (t.startsWith('${')) cls = 'tok-n';
    else if ('[]{},|'.includes(t)) cls = 'tok-p';
    out.push({ text: t, cls });
    last = m.index! + t.length;
  }
  if (last < text.length) out.push({ text: text.slice(last) });
  return out;
}

function splitComment(line: string): [string, string | null] {
  if (line.trimStart().startsWith('#')) return ['', line];
  const idx = line.indexOf(' #');
  // don't treat # inside quotes as a comment (good enough for our snippets)
  if (idx === -1) return [line, null];
  const before = line.slice(0, idx);
  const quotes = (before.match(/["']/g) ?? []).length;
  if (quotes % 2 !== 0) return [line, null];
  return [before, line.slice(idx)];
}

function yamlLine(line: string): Token[] {
  const [code, comment] = splitComment(line);
  const out: Token[] = [];
  const keyMatch = code.match(/^(\s*(?:-\s+)?)([\w.$/-]+)(:)(.*)$/);
  if (keyMatch) {
    if (keyMatch[1]) out.push({ text: keyMatch[1], cls: 'tok-p' });
    out.push({ text: keyMatch[2]!, cls: 'tok-k' });
    out.push({ text: keyMatch[3]!, cls: 'tok-p' });
    if (keyMatch[4]) out.push(...valueTokens(keyMatch[4]));
  } else {
    const dash = code.match(/^(\s*-\s+)(.*)$/);
    if (dash) {
      out.push({ text: dash[1]!, cls: 'tok-p' });
      out.push(...valueTokens(dash[2]!));
    } else if (code) {
      out.push({ text: code });
    }
  }
  if (comment) out.push({ text: comment, cls: 'tok-c' });
  return out;
}

function bashLine(line: string): Token[] {
  const [code, comment] = splitComment(line);
  const out: Token[] = [];
  const m = code.match(/^(\s*)([\w./~-]+)(.*)$/);
  if (m) {
    if (m[1]) out.push({ text: m[1] });
    out.push({ text: m[2]!, cls: 'tok-k' });
    const rest = m[3] ?? '';
    let last = 0;
    for (const f of rest.matchAll(/("[^"]*"|'[^']*'|(?<=\s)--?[\w-]+|<[^>]+>|&&|\|\|?)/g)) {
      if (f.index! > last) out.push({ text: rest.slice(last, f.index) });
      const t = f[0]!;
      const cls = t.startsWith('"') || t.startsWith("'") ? 'tok-s' : t.startsWith('<') ? 'tok-p' : t.startsWith('-') ? 'tok-n' : 'tok-p';
      out.push({ text: t, cls });
      last = f.index! + t.length;
    }
    if (last < rest.length) out.push({ text: rest.slice(last) });
  } else if (code) {
    out.push({ text: code });
  }
  if (comment) out.push({ text: comment, cls: 'tok-c' });
  return out;
}

export function highlightLine(lang: CodeLang, line: string): Token[] {
  if (lang === 'yaml') return yamlLine(line);
  if (lang === 'bash') return bashLine(line);
  return [{ text: line }];
}

export function CodeLines({ lang, code }: { lang: CodeLang; code: string }) {
  const lines = code.split('\n');
  return (
    <>
      {lines.map((line, i) => (
        <Fragment key={i}>
          {highlightLine(lang, line).map((tok, j) =>
            tok.cls ? (
              <span key={j} className={tok.cls}>
                {tok.text}
              </span>
            ) : (
              <Fragment key={j}>{tok.text}</Fragment>
            ),
          )}
          {i < lines.length - 1 ? '\n' : null}
        </Fragment>
      ))}
    </>
  );
}

export function Code({
  lang,
  children,
  className,
}: {
  lang: CodeLang;
  children: string;
  className?: string;
}) {
  return (
    <pre className={className}>
      <code>
        <CodeLines lang={lang} code={children} />
      </code>
    </pre>
  );
}
