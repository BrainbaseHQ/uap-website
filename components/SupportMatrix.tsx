import Link from 'next/link';
import { COMPONENTS, COMPONENT_LABELS, HARNESSES, type Capability } from '@/lib/harnesses';

const CELL: Record<Capability, { symbol: string; className: string; label: string }> = {
  native: { symbol: '●', className: 'text-emerald-600 dark:text-emerald-400', label: 'Native' },
  emulated: { symbol: '◐', className: 'text-amber-600 dark:text-amber-400', label: 'Emulated' },
  planned: { symbol: '○', className: 'text-neutral-400 dark:text-neutral-600', label: 'Planned' },
};

/** The big cross-harness support matrix (components × harnesses). */
export function SupportMatrix() {
  return (
    <div className="table-scroll">
      <table>
        <caption className="sr-only">
          UAP component support across harnesses: native, emulated, or planned
        </caption>
        <thead>
          <tr>
            <th scope="col" className="whitespace-nowrap">Component</th>
            {HARNESSES.map((h) => (
              <th key={h.slug} scope="col" className="text-center whitespace-nowrap">
                <Link href={`/docs/harnesses/${h.slug}/`} className="hover:text-fg transition-colors">
                  {h.name}
                </Link>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {COMPONENTS.map((c) => (
            <tr key={c}>
              <td className="whitespace-nowrap font-medium">{COMPONENT_LABELS[c]}</td>
              {HARNESSES.map((h) => {
                const cap = h.mappings[c].capability;
                const cell = CELL[cap];
                return (
                  <td key={h.slug} className="text-center">
                    <span
                      className={`text-base ${cell.className}`}
                      title={`${h.name} · ${COMPONENT_LABELS[c]}: ${cell.label}`}
                      aria-label={`${h.name} ${COMPONENT_LABELS[c]}: ${cell.label}`}
                    >
                      {cell.symbol}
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
