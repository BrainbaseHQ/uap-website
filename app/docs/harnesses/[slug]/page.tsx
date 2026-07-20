import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Code } from '@/components/Code';
import { DocPage } from '@/components/DocPage';
import { CapabilityBadge } from '@/components/CapabilityBadge';
import { COMPONENTS, COMPONENT_LABELS, HARNESSES, getHarness } from '@/lib/harnesses';
import { HarnessLogo } from '@/components/HarnessLogo';

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return HARNESSES.map((h) => ({ slug: h.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const h = getHarness(slug);
  if (!h) return {};
  return {
    title: `${h.name} adapter`,
    description: `UAP support for ${h.name}: where instructions, commands, subagents, skills, and MCP servers land on disk, with per-component capability levels. ${h.blurb}`,
    alternates: { canonical: `/docs/harnesses/${h.slug}/` },
  };
}

export default async function HarnessPage({ params }: Props) {
  const { slug } = await params;
  const h = getHarness(slug);
  if (!h) notFound();

  const idx = HARNESSES.findIndex((x) => x.slug === h.slug);
  const prev = HARNESSES[idx - 1];
  const next = HARNESSES[idx + 1];

  return (
    <DocPage
      prev={
        prev
          ? { title: prev.name, href: `/docs/harnesses/${prev.slug}/` }
          : { title: 'Harness overview', href: '/docs/harnesses/' }
      }
      next={next ? { title: next.name, href: `/docs/harnesses/${next.slug}/` } : undefined}
      toc={[
        { id: 'usage', title: 'Pack & unpack' },
        { id: 'component-mapping', title: 'Where components land' },
        { id: 'fidelity', title: 'Fidelity notes' },
      ]}
    >
      <p className="!mt-0 text-sm font-medium !text-fg-muted">Harnesses</p>
      <h1 className="flex items-center gap-3">
        <HarnessLogo slug={h.slug} className="size-7" />
        {h.name}
      </h1>

      {/* Spec grid */}
      <div className="not-prose mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-4">
        {(() => {
          const counts = { native: 0, emulated: 0, planned: 0 };
          for (const c of COMPONENTS) counts[h.mappings[c].capability]++;
          const DOTS: Record<string, string> = {
            native: 'bg-emerald-500 dark:bg-emerald-400',
            emulated: 'bg-amber-500 dark:bg-amber-400',
            planned: 'border border-neutral-400 dark:border-neutral-600',
          };
          const cells: { label: string; value: React.ReactNode }[] = [
            {
              label: 'Adapter ID',
              value: <span className="font-mono text-[13px]">{h.slug}</span>,
            },
            { label: 'Vendor', value: h.vendor },
            {
              label: 'Docs',
              value: (
                <a
                  href={h.docsUrl}
                  className="inline-flex items-center gap-1 underline decoration-line underline-offset-2 transition-colors hover:decoration-fg"
                >
                  {new URL(h.docsUrl).hostname}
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
              ),
            },
            { label: 'Scope', value: 'Project' },
            ...(['native', 'emulated', 'planned'] as const).map((cap) => ({
              label: cap[0]!.toUpperCase() + cap.slice(1),
              value: (
                <span className="inline-flex items-center gap-2">
                  <span aria-hidden className={`size-2 rounded-full ${DOTS[cap]}`} />
                  {counts[cap]} of {COMPONENTS.length}
                </span>
              ),
            })),
            { label: 'Round-trip', value: 'Digest-verified' },
          ];
          return cells.map((cell) => (
            <div key={cell.label} className="bg-card px-4 py-2.5">
              <div className="mb-0.5 text-[13px] text-fg-muted">{cell.label}</div>
              <div className="text-sm text-fg">{cell.value}</div>
            </div>
          ));
        })()}
      </div>

      <p className="lead !mt-8">{h.blurb}</p>

      <h2 id="usage">Pack &amp; unpack</h2>
      <Code lang="bash">{`# capture an existing ${h.name} project as a bundle
uap pack --from ${h.slug}

# install a bundle into a ${h.name} project
uap unpack --to ${h.slug}

# convert from ${h.name} to any other harness
uap convert --from ${h.slug} --to <harness>`}</Code>

      <h2 id="component-mapping">Where components land</h2>
      <p>
        Paths are project-scope, relative to the directory you pack/unpack.
        Every location below is where {h.name} actually reads the component —
        verified against the official docs.
      </p>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th scope="col">Component</th>
              <th scope="col">Location</th>
              <th scope="col">Support</th>
            </tr>
          </thead>
          <tbody>
            {COMPONENTS.map((c) => {
              const m = h.mappings[c];
              return (
                <tr key={c}>
                  <td className="whitespace-nowrap font-medium">{COMPONENT_LABELS[c]}</td>
                  <td>
                    <code>{m.location}</code>
                    {m.note && (
                      <div className="mt-1 text-[13px] text-fg-muted">{m.note}</div>
                    )}
                  </td>
                  <td className="whitespace-nowrap">
                    <CapabilityBadge capability={m.capability} />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <h2 id="fidelity">Fidelity notes</h2>
      <ul>
        <li>
          Components marked <strong>Native</strong> round-trip losslessly —{' '}
          <code>pack(unpack(D)) ≡ D</code>, digest-verified by the conformance
          suite.
        </li>
        <li>
          Components marked <strong>Emulated</strong> install a faithful
          approximation and are flagged in the fidelity report so nothing is
          silently lost.
        </li>
        <li>
          Components marked <strong>Planned</strong> are reported as skipped
          today; the target location shown is where the adapter will install
          them.
        </li>
      </ul>
    </DocPage>
  );
}
