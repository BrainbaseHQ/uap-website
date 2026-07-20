import type { Capability } from '@/lib/harnesses';

const STYLES: Record<Capability, { dot: string; text: string; label: string }> = {
  native: { dot: 'bg-emerald-500 dark:bg-emerald-400', text: 'text-emerald-700 dark:text-emerald-400', label: 'Native' },
  emulated: { dot: 'bg-amber-500 dark:bg-amber-400', text: 'text-amber-700 dark:text-amber-400', label: 'Emulated' },
  planned: { dot: 'border border-neutral-400 dark:border-neutral-600', text: 'text-fg-muted', label: 'Planned' },
};

export function CapabilityBadge({ capability }: { capability: Capability }) {
  const s = STYLES[capability];
  return (
    <span className={`inline-flex items-center gap-1.5 text-[13px] font-medium ${s.text}`}>
      <span aria-hidden className={`size-1.5 rounded-full ${s.dot}`} />
      {s.label}
    </span>
  );
}

export function CapabilityLegend() {
  return (
    <div className="flex flex-wrap gap-x-5 gap-y-1 text-[13px] text-fg-muted">
      <span className="inline-flex items-center gap-1.5">
        <span aria-hidden className="size-1.5 rounded-full bg-emerald-500" />
        <strong className="font-medium text-fg">Native</strong> — first-class home, lossless round-trip
      </span>
      <span className="inline-flex items-center gap-1.5">
        <span aria-hidden className="size-1.5 rounded-full bg-amber-500" />
        <strong className="font-medium text-fg">Emulated</strong> — faithful approximation, honestly reported
      </span>
      <span className="inline-flex items-center gap-1.5">
        <span aria-hidden className="size-1.5 rounded-full border border-neutral-400 dark:border-neutral-600" />
        <strong className="font-medium text-fg">Planned</strong> — on the adapter roadmap
      </span>
    </div>
  );
}
