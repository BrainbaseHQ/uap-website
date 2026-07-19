import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { DocPage } from '@/components/DocPage';
import { CapabilityBadge } from '@/components/CapabilityBadge';
import { COMPONENTS, COMPONENT_LABELS, HARNESSES, getHarness } from '@/lib/harnesses';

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
    >
      <h1>{h.name}</h1>
      <p className="lead">{h.blurb}</p>
      <p>
        Adapter id: <code>{h.slug}</code> · Harness docs:{' '}
        <a href={h.docsUrl}>{h.docsUrl.replace('https://', '')}</a>
      </p>

      <h2 id="usage">Pack &amp; unpack</h2>
      <pre>
        <code>{`# capture an existing ${h.name} project as a bundle
uap pack --from ${h.slug}

# install a bundle into a ${h.name} project
uap unpack --to ${h.slug}

# convert from ${h.name} to any other harness
uap convert --from ${h.slug} --to <harness>`}</code>
      </pre>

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
