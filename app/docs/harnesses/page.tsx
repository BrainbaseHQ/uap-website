import type { Metadata } from 'next';
import Link from 'next/link';
import { Code } from '@/components/Code';
import { DocPage } from '@/components/DocPage';
import { SupportMatrix } from '@/components/SupportMatrix';
import { CapabilityLegend } from '@/components/CapabilityBadge';
import { HARNESSES } from '@/lib/harnesses';
import { HarnessLogo } from '@/components/HarnessLogo';

export const metadata: Metadata = {
  title: 'Harness support matrix',
  description:
    'Which UAP components are native, emulated, or planned across Claude Code, Codex, OpenCode, Cursor, Factory, and Devin — and where each component lands on disk.',
  alternates: { canonical: '/docs/harnesses/' },
};

export default function HarnessesOverview() {
  return (
    <DocPage
      prev={{ title: 'The agent format', href: '/docs/format/' }}
      next={{ title: HARNESSES[0]!.name, href: `/docs/harnesses/${HARNESSES[0]!.slug}/` }}
      toc={[
        { id: 'capability-levels', title: 'Capability levels' },
        { id: 'support-matrix', title: 'Support matrix' },
        { id: 'the-harnesses', title: 'The harnesses' },
        { id: 'reading-a-conversion', title: 'Reading a conversion' },
      ]}
    >
      <h1>Harnesses</h1>
      <p className="lead">
        A <strong>harness</strong> is a concrete agent runtime with its own
        on-disk configuration layout. Each harness gets one adapter that
        implements <code>pack</code> (layout → canonical bundle) and{' '}
        <code>unpack</code> (bundle → layout).
      </p>

      <h2 id="capability-levels">Capability levels</h2>
      <p>
        Adapters declare, per component type, exactly how faithfully they can
        represent it — and the conformance suite holds them to it:
      </p>
      <ul>
        <li>
          <strong>Native</strong> — the harness has a first-class home for the
          component and the adapter round-trips it losslessly
          (digest-verified).
        </li>
        <li>
          <strong>Emulated</strong> — no exact home; the adapter installs a
          faithful approximation and says so in the fidelity report.
        </li>
        <li>
          <strong>Planned</strong> — on the adapter roadmap; today the
          component is reported as skipped, never silently dropped.
        </li>
      </ul>

      <h2 id="support-matrix">Support matrix</h2>
      <SupportMatrix />
      <div className="not-prose mt-4">
        <CapabilityLegend />
      </div>

      <h2 id="the-harnesses">The harnesses</h2>
      <div className="not-prose grid gap-3 sm:grid-cols-2">
        {HARNESSES.map((h) => (
          <Link
            key={h.slug}
            href={`/docs/harnesses/${h.slug}/`}
            className="group rounded-lg border border-line p-4 transition-colors hover:bg-bg-subtle"
          >
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-sm font-semibold">
                <HarnessLogo slug={h.slug} className="size-4" />
                {h.name}
              </span>
              <span className="font-mono text-[11px] text-fg-muted">{h.vendor}</span>
            </div>
            <p className="mt-1.5 text-[13px] leading-relaxed text-fg-muted">{h.blurb}</p>
          </Link>
        ))}
      </div>

      <h2 id="reading-a-conversion">Reading a conversion</h2>
      <p>
        Every <code>pack</code>/<code>unpack</code> prints a fidelity report —
        one line per component. A conversion is <em>lossy</em> iff anything was
        emulated or skipped, and the report tells you exactly what and why:
      </p>
      <Code lang="text">{`  ✅ instructions/core
  ◐  instructions/frontend-rules  (activation "auto" folded into AGENTS.md)
  —  commands/triage              (commands not supported by this adapter yet)

  unpack was LOSSY — see entries above.`}</Code>
    </DocPage>
  );
}
