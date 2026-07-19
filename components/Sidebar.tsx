'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { HARNESSES } from '@/lib/harnesses';

interface NavItem {
  title: string;
  href: string;
}
interface NavGroup {
  title: string;
  items: NavItem[];
}

const NAV: NavGroup[] = [
  {
    title: 'Get started',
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
      { title: 'Overview & support matrix', href: '/docs/harnesses/' },
      ...HARNESSES.map((h) => ({ title: h.name, href: `/docs/harnesses/${h.slug}/` })),
    ],
  },
];

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Docs" className="space-y-6">
      {NAV.map((group) => (
        <div key={group.title}>
          <div className="mb-2 font-mono text-[11px] font-medium uppercase tracking-wider text-fg-muted">
            {group.title}
          </div>
          <ul className="space-y-px">
            {group.items.map((item) => {
              const active = pathname === item.href || pathname === item.href.replace(/\/$/, '');
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onNavigate}
                    aria-current={active ? 'page' : undefined}
                    className={`block rounded-md px-2.5 py-1.5 text-sm transition-colors ${
                      active
                        ? 'bg-bg-subtle font-medium text-fg'
                        : 'text-fg-muted hover:bg-bg-subtle hover:text-fg'
                    }`}
                  >
                    {item.title}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}

export function Sidebar() {
  return (
    <>
      {/* Desktop */}
      <aside className="sticky top-14 hidden h-[calc(100vh-3.5rem)] w-60 shrink-0 overflow-y-auto border-r border-line py-8 pr-6 md:block">
        <NavLinks />
      </aside>
      {/* Mobile */}
      <details className="border-b border-line py-3 md:hidden">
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
