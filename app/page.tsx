import Link from 'next/link';
import type { Metadata } from 'next';
import { SupportMatrix } from '@/components/SupportMatrix';
import { CapabilityLegend } from '@/components/CapabilityBadge';
import { GITHUB_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'UAP — Universal Agent Protocol · One agent format, every harness',
  description:
    'UAP is an open, declarative format for defining AI agents once — instructions, commands, subagents, skills, and MCP servers — and installing them into Claude Code, Codex, OpenCode, Cursor, Factory, or Devin.',
};

const EXAMPLE = `uap: 1

agent:
  name: Refactor Bot
  description: Reviews and refactors TypeScript codebases.

instructions:
  - name: core
    content: { file: uap/instructions.md }

subagents:
  - name: reviewer
    description: Deep code reviewer for risky diffs
    tools: [read, grep, glob]
    content: { file: uap/agents/reviewer.md }

skills:
  - source: ./uap/skills/lint-fixer

mcp_servers:
  - name: search
    transport: http
    url: https://search.example.com/mcp
    headers: { Authorization: "Bearer \${SEARCH_TOKEN}" }

secrets:
  - name: SEARCH_TOKEN`;

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="border-b border-line">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 lg:grid-cols-2 lg:gap-16 lg:py-28">
          <div className="flex flex-col justify-center">
            <p className="mb-4 font-mono text-[13px] font-medium text-fg-muted">
              UAP · Universal Agent Protocol
            </p>
            <h1 className="text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">
              Define your agent once.
              <br />
              Run it in every harness.
            </h1>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-fg-muted">
              One declarative <code className="font-mono text-[0.9em]">agent.uap.yaml</code> for
              instructions, commands, subagents, skills, and MCP servers — with
              pack/unpack adapters for Claude Code, Codex, OpenCode, Cursor,
              Factory, and Devin.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/docs/"
                className="rounded-md bg-fg px-4 py-2 text-sm font-medium text-bg transition-opacity hover:opacity-85"
              >
                Get started
              </Link>
              <a
                href={GITHUB_URL}
                className="rounded-md border border-line px-4 py-2 text-sm font-medium transition-colors hover:bg-bg-subtle"
              >
                GitHub
              </a>
            </div>
          </div>
          <div className="min-w-0">
            <div className="overflow-hidden rounded-lg border border-line">
              <div className="flex items-center justify-between border-b border-line bg-bg-subtle px-4 py-2 font-mono text-xs text-fg-muted">
                <span>agent.uap.yaml</span>
                <span>canonical</span>
              </div>
              <pre className="overflow-x-auto bg-code-bg p-4 font-mono text-[12.5px] leading-relaxed">
                <code>{EXAMPLE}</code>
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* Hub and spoke */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <div className="grid gap-10 md:grid-cols-3">
            <div>
              <h2 className="text-base font-semibold">Hub-and-spoke, not N×M</h2>
              <p className="mt-2 text-sm leading-relaxed text-fg-muted">
                Adapters only ever convert to and from the canonical format.
                Moving between two harnesses is <code>pack</code> then{' '}
                <code>unpack</code> — six adapters instead of thirty
                converters.
              </p>
            </div>
            <div>
              <h2 className="text-base font-semibold">Honest fidelity reports</h2>
              <p className="mt-2 text-sm leading-relaxed text-fg-muted">
                Every conversion reports each component as native, emulated, or
                skipped. Nothing is ever silently dropped — lossy is a label,
                not a surprise.
              </p>
            </div>
            <div>
              <h2 className="text-base font-semibold">Committable by design</h2>
              <p className="mt-2 text-sm leading-relaxed text-fg-muted">
                Bundles are plain files that belong in git. Secrets are
                declared by name and never valued — <code>{'${TOKEN}'}</code>{' '}
                placeholders resolve at install time.
              </p>
            </div>
          </div>
          <pre className="mt-12 overflow-x-auto rounded-lg border border-line bg-code-bg p-5 text-center font-mono text-[12.5px] leading-relaxed text-fg-muted">
{`                    ┌──────────────────┐
     pack ────────► │  agent.uap.yaml  │ ◄──────── pack
    (claude-code)   │    (canonical)   │         (codex)
     ◄──── unpack   └──────────────────┘   unpack ────►`}
          </pre>
        </div>
      </section>

      {/* Matrix teaser */}
      <section>
        <div className="mx-auto max-w-6xl px-5 py-16">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold tracking-tight">Supported harnesses</h2>
              <p className="mt-1 text-sm text-fg-muted">
                What survives a round-trip, per component and harness.
              </p>
            </div>
            <Link
              href="/docs/harnesses/"
              className="text-sm text-fg-muted underline decoration-line underline-offset-4 transition-colors hover:text-fg"
            >
              Full details →
            </Link>
          </div>
          <SupportMatrix />
          <div className="mt-4">
            <CapabilityLegend />
          </div>
        </div>
      </section>
    </main>
  );
}
