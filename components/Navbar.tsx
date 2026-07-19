import Link from 'next/link';
import { GITHUB_URL } from '@/lib/site';
import { ThemeToggle } from './ThemeToggle';

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/90 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5">
        <div className="flex items-center gap-7">
          <Link href="/" className="flex items-center gap-2.5" aria-label="UAP home">
            <span className="flex size-6 items-center justify-center rounded border border-line font-mono text-[11px] font-semibold">
              U
            </span>
            <span className="text-sm font-semibold tracking-tight">
              Universal Agent Protocol
            </span>
          </Link>
          <nav aria-label="Main" className="hidden items-center gap-5 text-sm text-fg-muted sm:flex">
            <Link href="/docs/" className="transition-colors hover:text-fg">
              Docs
            </Link>
            <Link href="/docs/harnesses/" className="transition-colors hover:text-fg">
              Harnesses
            </Link>
            <a
              href={`${GITHUB_URL}/blob/main/spec/SPEC.md`}
              className="transition-colors hover:text-fg"
            >
              Spec
            </a>
          </nav>
        </div>
        <div className="flex items-center gap-2.5">
          <a
            href={GITHUB_URL}
            aria-label="UAP on GitHub"
            className="flex size-8 items-center justify-center rounded-md border border-line text-fg-muted transition-colors hover:text-fg"
          >
            <svg aria-hidden viewBox="0 0 16 16" className="size-4" fill="currentColor">
              <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
            </svg>
          </a>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
