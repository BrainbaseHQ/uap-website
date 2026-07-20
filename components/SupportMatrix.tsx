import Link from 'next/link';
import { COMPONENTS, COMPONENT_LABELS, HARNESSES, type Capability } from '@/lib/harnesses';
import { HarnessLogo } from './HarnessLogo';

const CELL: Record<Capability, { label: string; dotClass: string }> = {
  native: { label: 'Native', dotClass: 'bg-emerald-500 dark:bg-emerald-400' },
  emulated: { label: 'Emulated', dotClass: 'bg-amber-500 dark:bg-amber-400' },
  planned: {
    label: 'Planned',
    dotClass: 'border border-neutral-300 dark:border-neutral-700',
  },
};

/** The big cross-harness support matrix (components × harnesses). */
export function SupportMatrix() {
  return (
    <div className="overflow-x-auto rounded-md border border-line">
      <table className="min-w-full divide-y divide-line bg-card text-sm">
        <caption className="sr-only">
          UAP component support across harnesses: native, emulated, or planned
        </caption>
        <thead>
          <tr>
            <th scope="col" className="whitespace-nowrap px-4 py-3 text-left text-xs font-medium text-fg-muted">
              Component
            </th>
            {HARNESSES.map((h) => (
              <th key={h.slug} scope="col" className="whitespace-nowrap px-3 py-3 text-center text-xs font-medium text-fg-muted">
                <Link
                  href={`/docs/harnesses/${h.slug}/`}
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-fg"
                >
                  <HarnessLogo slug={h.slug} className="size-3.5" />
                  {h.name}
                </Link>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-line bg-bg">
          {COMPONENTS.map((c) => (
            <tr key={c} className="transition-colors hover:bg-bg-subtle/50">
              <td className="whitespace-nowrap px-4 py-3 font-medium">{COMPONENT_LABELS[c]}</td>
              {HARNESSES.map((h) => {
                const cap = h.mappings[c].capability;
                const cell = CELL[cap];
                return (
                  <td key={h.slug} className="px-3 py-3 text-center">
                    <span
                      role="img"
                      title={`${h.name} · ${COMPONENT_LABELS[c]}: ${cell.label}`}
                      aria-label={`${h.name} ${COMPONENT_LABELS[c]}: ${cell.label}`}
                      className="inline-flex items-center justify-center"
                    >
                      <span aria-hidden className={`size-2 rounded-full ${cell.dotClass}`} />
                    </span>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
