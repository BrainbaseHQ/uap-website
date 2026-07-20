import Link from 'next/link';
import type { ReactNode } from 'react';
import { Toc, type TocItem } from './Toc';

/** Shared article shell for docs pages: prose styles, optional right-rail
 *  TOC, and prev/next footer. */
export function DocPage({
  children,
  prev,
  next,
  toc,
}: {
  children: ReactNode;
  prev?: { title: string; href: string };
  next?: { title: string; href: string };
  toc?: TocItem[];
}) {
  return (
    <>
      <article className="prose min-w-0 max-w-3xl flex-1 py-10">
        {children}
        {(prev || next) && (
          <nav aria-label="Pagination" className="mt-14 flex justify-between gap-4 border-t border-line pt-6 text-sm">
            <span>
              {prev && (
                <Link href={prev.href} className="!no-underline text-fg-muted transition-colors hover:text-fg">
                  ← {prev.title}
                </Link>
              )}
            </span>
            <span>
              {next && (
                <Link href={next.href} className="!no-underline text-fg-muted transition-colors hover:text-fg">
                  {next.title} →
                </Link>
              )}
            </span>
          </nav>
        )}
      </article>
      {toc && <Toc items={toc} />}
    </>
  );
}
