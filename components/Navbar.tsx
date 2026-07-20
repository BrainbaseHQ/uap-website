'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { GITHUB_URL } from '@/lib/site';
import { CubeMark } from './CubeMark';
import { ThemeToggle } from './ThemeToggle';

const NAV = [
  { title: 'Docs', href: '/docs/' },
  { title: 'Harnesses', href: '/docs/harnesses/' },
  { title: 'Spec', href: `${GITHUB_URL}/blob/main/spec/SPEC.md`, external: true },
];

export function Navbar() {
  const pathname = usePathname();
  // The root page is a full-bleed hero: overlay a transparent navbar on it.
  const overlay = pathname === '/';
  return (
    <header
      className={
        overlay
          ? 'absolute top-0 z-40 w-full text-white'
          : 'sticky top-0 z-40 w-full border-b border-line bg-bg'
      }
    >
      <div className="flex h-12 w-full items-center px-4 sm:px-6">
        {/* Left: logo + nav */}
        <div className="flex flex-1 items-center space-x-6">
          <Link href="/" aria-label="UAP home" className="flex items-center gap-2.5 transition-opacity hover:opacity-80">
            <CubeMark className="h-6 w-auto" />
            <span className="text-sm font-semibold tracking-tight whitespace-nowrap">
              Universal Agent Protocol
            </span>
          </Link>
          <nav aria-label="Main" className="hidden items-center space-x-1 lg:flex">
            {NAV.map((item) => {
              const active =
                !item.external &&
                (item.href === '/docs/'
                  ? pathname === '/docs' || pathname === '/docs/'
                  : pathname.startsWith(item.href.replace(/\/$/, '')));
              const cls = `relative px-3 py-2 text-sm font-medium transition-colors rounded-sm ${
                overlay
                  ? 'text-white/80 hover:text-white'
                  : active
                    ? 'text-fg'
                    : 'text-fg-muted hover:text-fg'
              }`;
              return item.external ? (
                <a key={item.title} href={item.href} className={`${cls} inline-flex items-center gap-1`}>
                  {item.title}
                  <svg
                    aria-hidden
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="size-3 opacity-70"
                  >
                    <path d="M7 7h10v10" />
                    <path d="M7 17 17 7" />
                  </svg>
                </a>
              ) : (
                <Link key={item.title} href={item.href} className={cls}>
                  {item.title}
                  {active && (
                    <div className="absolute -bottom-[7px] left-0 right-0 h-0.5 bg-fg" />
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Center: search affordance */}
        <div className={`flex-1 justify-center md:flex ${overlay ? 'hidden md:invisible' : 'hidden'}`}>
          <Link
            href="/docs/"
            className="relative flex h-9 w-72 items-center rounded-md border border-line bg-bg pl-9 pr-14 text-left text-sm text-fg-muted transition-colors hover:bg-bg-subtle/50 lg:w-80"
          >
            <svg
              aria-hidden
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="absolute left-3 top-1/2 size-[14px] -translate-y-1/2 text-fg-muted"
            >
              <path d="m21 21-4.34-4.34" />
              <circle cx="11" cy="11" r="8" />
            </svg>
            <span className="mt-px block max-w-full truncate">Search docs...</span>
            <span className="absolute right-2 top-1/2 -translate-y-1/2">
              <span className="rounded bg-fg-muted/10 px-1 py-1 text-[12px] font-medium tracking-wider">
                ⌘K
              </span>
            </span>
          </Link>
        </div>

        {/* Right: actions */}
        <div className="flex flex-1 items-center justify-end space-x-4">
          <a
            href={`${GITHUB_URL}/blob/main/LICENSE`}
            className={`font-mono text-xs transition-colors ${
              overlay ? 'text-white/70 hover:text-white' : 'text-fg-muted hover:text-fg'
            }`}
          >
            Apache-2.0
          </a>
          <a
            href={GITHUB_URL}
            className={`h-9 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-line bg-bg px-3 py-1.5 text-sm font-normal text-fg transition-colors hover:bg-bg-subtle ${
              overlay ? 'hidden' : 'hidden sm:inline-flex'
            }`}
          >
            <svg aria-hidden viewBox="0 0 16 16" className="size-4" fill="currentColor">
              <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
            </svg>
            GitHub
          </a>
          {!overlay && <ThemeToggle />}
        </div>
      </div>
    </header>
  );
}
