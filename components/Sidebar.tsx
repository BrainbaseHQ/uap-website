'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { HARNESSES } from '@/lib/harnesses';
import { HarnessLogo } from './HarnessLogo';

interface NavItem {
  title: string;
  href: string;
  logo?: string;
}
interface NavGroup {
  title: string;
  items: NavItem[];
}

const NAV: NavGroup[] = [
  {
    title: 'Get Started',
    items: [
      { title: 'Introduction', href: '/docs/' },
      { title: 'CLI: pack & unpack', href: '/docs/cli/' },
    ],
  },
  {
    title: 'Specification',
    items: [{ title: 'The agent format', href: '/docs/format/' }],
  },
  {
    title: 'Harnesses',
    items: [
      { title: 'Support matrix', href: '/docs/harnesses/' },
      ...HARNESSES.map((h) => ({
        title: h.name,
        href: `/docs/harnesses/${h.slug}/`,
        logo: h.slug,
      })),
    ],
  },
];

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Docs" className="space-y-8">
      {NAV.map((group) => (
        <div key={group.title} className="space-y-1">
          <h2 className="whitespace-nowrap text-[12px] tracking-wider text-fg-muted">
            {group.title}
          </h2>
          <div className="space-y-0">
            {group.items.map((item) => {
              const active = pathname === item.href || pathname === item.href.replace(/\/$/, '');
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onNavigate}
                  aria-current={active ? 'page' : undefined}
                  className="group block h-[29px] cursor-pointer rounded-sm outline-none transition-colors"
                >
                  <div className="-mx-2 flex h-full items-center justify-between rounded px-2 py-1 group-hover:bg-bg-subtle/70">
                    <span
                      className={`flex items-center gap-2 whitespace-nowrap text-[15px] transition-colors ${
                        active ? 'font-medium text-fg' : 'text-fg'
                      }`}
                    >
                      {item.logo && <HarnessLogo slug={item.logo} className="size-3.5" />}
                      {item.title}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      ))}
    </nav>
  );
}

export function Sidebar() {
  return (
    <>
      {/* Desktop */}
      <aside className="sticky top-12 hidden h-[calc(100vh-3rem)] w-[280px] shrink-0 overflow-y-auto border-r border-line bg-card p-6 lg:block">
        <NavLinks />
      </aside>
      {/* Mobile */}
      <details className="border-b border-line px-5 py-3 lg:hidden">
        <summary className="cursor-pointer select-none text-sm font-medium text-fg-muted">
          Docs navigation
        </summary>
        <div className="pt-4">
          <NavLinks />
        </div>
      </details>
    </>
  );
}
