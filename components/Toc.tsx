'use client';

import { useState } from 'react';
import { GITHUB_URL } from '@/lib/site';

export interface TocItem {
  id: string;
  title: string;
}

const iconProps = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const;

/** Cursor-docs-style right rail: section links, then page actions. */
export function Toc({ items }: { items: TocItem[] }) {
  const [copied, setCopied] = useState(false);

  const copyPage = async () => {
    const el = document.querySelector('article') ?? document.querySelector('main');
    if (!el) return;
    const text = (el as HTMLElement).innerText;
    let ok = false;
    try {
      await navigator.clipboard.writeText(text);
      ok = true;
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        ok = document.execCommand('copy');
      } catch {
        /* clipboard unavailable */
      }
      ta.remove();
    }
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="hidden w-64 shrink-0 px-4 xl:block">
      <nav aria-label="On this page" className="sticky top-20 space-y-4 py-10 text-sm">
        <ul className="space-y-2">
          {items.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className="block text-fg-muted transition-colors hover:text-fg"
              >
                {item.title}
              </a>
            </li>
          ))}
        </ul>
        <div className="border-t border-line" />
        <div className="space-y-2">
          <button
            type="button"
            onClick={copyPage}
            className="flex items-center gap-2 text-fg-muted transition-colors hover:text-fg"
          >
            {copied ? (
              <svg {...iconProps} className="size-3.5 text-emerald-500">
                <path d="M20 6 9 17l-5-5" />
              </svg>
            ) : (
              <svg {...iconProps} className="size-3.5">
                <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
                <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
              </svg>
            )}
            <span>{copied ? 'Copied' : 'Copy page'}</span>
          </button>
          <a
            href={`${GITHUB_URL}/issues/new`}
            className="flex items-center gap-2 text-fg-muted transition-colors hover:text-fg"
          >
            <svg {...iconProps} className="size-3.5">
              <path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />
            </svg>
            <span>Share feedback</span>
          </a>
        </div>
      </nav>
    </div>
  );
}
