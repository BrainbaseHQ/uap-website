'use client';

import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { CodeLines } from './Code';

/** Tabbed agent.uap.yaml viewer: the smallest valid agent and the spec's
 *  complete Appendix A example, each rendered as one continuous yaml
 *  document with color-coded sections and floating annotation cards
 *  connected by arrows. Hovering either side lights up the pair; cards
 *  link to the docs section covering that component. Below lg the cards
 *  stack under the document instead. */

interface Section {
  id: string;
  yaml: string;
  title: string;
  note: string;
  /** anchor of the docs section that covers this component */
  href?: string;
}

const MINIMAL_SECTIONS: Section[] = [
  {
    id: 'identity',
    yaml: `uap: 1

agent:
  name: Docs Helper
  description: Answers questions about the docs/ folder.`,
    title: 'Version & identity',
    note: 'Only uap and agent are required — with these two fields this is already a valid, installable bundle.',
  },
  {
    id: 'instructions',
    yaml: `instructions:
  - name: core
    content:
      text: |
        You are the docs helper. Answer using the docs/ folder.
        Cite file paths. If unsure, say so.`,
    title: 'Inline content',
    note: 'Any content-bearing field takes content: { text: ... } inline or content: { file: uap/... } pointing at a sidecar file — exactly one of the two.',
    href: '#instructions',
  },
];

const COMPLETE_SECTIONS: Section[] = [
  {
    id: 'identity',
    yaml: `uap: 1

agent:
  name: Refactor Bot
  description: Reviews and refactors TypeScript codebases.
  version: 1.2.0
  license: Apache-2.0
  tags: [typescript, refactoring]`,
    title: 'Version & identity',
    note: 'The only required parts of a bundle: uap pins the format major version, agent.name identifies the agent.',
  },
  {
    id: 'model',
    yaml: `model:
  provider: anthropic
  id: claude-opus-4-8`,
    title: 'Model hint',
    note: 'A preference, not a requirement — adapters map it or skip it honestly.',
  },
  {
    id: 'instructions',
    yaml: `instructions:
  - name: core
    content: { file: uap/instructions.md }
  - name: frontend-rules
    description: Conventions for the web app
    activation: auto
    paths: ["apps/web/**"]
    content: { file: uap/rules/frontend.md }`,
    title: 'Instructions',
    note: 'System-prompt material: always-on, or activation: auto scoped to paths. Bodies live in sidecar files.',
    href: '#instructions',
  },
  {
    id: 'commands',
    yaml: `commands:
  - name: triage
    description: Triage an incoming bug report
    arguments_hint: "<issue-url>"
    content: { file: uap/commands/triage.md }`,
    title: 'Commands',
    note: 'User-invoked slash commands; the body is the prompt template.',
    href: '#commands',
  },
  {
    id: 'subagents',
    yaml: `subagents:
  - name: reviewer
    description: Deep code reviewer for risky diffs
    tools: [read, grep, glob]
    content: { file: uap/agents/reviewer.md }`,
    title: 'Subagents',
    note: 'Delegated agents with their own prompt and a restricted, neutral-named tool list.',
    href: '#subagents',
  },
  {
    id: 'skills',
    yaml: `skills:
  - source: registry:acme/summarize@^2.0
  - source: ./uap/skills/lint-fixer`,
    title: 'Skills',
    note: 'From a registry with a semver range, or vendored as a local folder.',
    href: '#skills',
  },
  {
    id: 'mcp-servers',
    yaml: `mcp_servers:
  - name: search
    transport: http
    url: https://example.com/mcp
    headers: { Authorization: "Bearer \${SEARCH_TOKEN}" }
  - name: fs
    transport: stdio
    command: npx
    args: ["-y", "@modelcontextprotocol/server-filesystem", "."]`,
    title: 'MCP servers',
    note: 'Tool servers over http or stdio. Credentials only ever appear as ${...} placeholders.',
    href: '#mcp-servers',
  },
  {
    id: 'hooks',
    yaml: `hooks:
  - event: pre_tool_use
    matcher: bash
    run: { command: "uap/hooks/guard.sh" }`,
    title: 'Hooks',
    note: 'Scripts bound to lifecycle events, with adapter-mapped tool matchers.',
    href: '#lifecycle',
  },
  {
    id: 'setup',
    yaml: `setup:
  commands:
    - npm install`,
    title: 'Setup',
    note: 'One-time install commands, run fail-fast on unpack.',
    href: '#lifecycle',
  },
  {
    id: 'permissions',
    yaml: `permissions:
  allow:
    - { tool: bash, match: "npm run *" }
  deny:
    - { tool: bash, match: "rm -rf *" }`,
    title: 'Permissions',
    note: 'allow / ask / deny rules per tool, mapped onto the harness permission model.',
    href: '#lifecycle',
  },
  {
    id: 'env',
    yaml: `env:
  NODE_ENV: development`,
    title: 'Env',
    note: 'Plain string variables — secret-shaped values are rejected.',
    href: '#lifecycle',
  },
  {
    id: 'files',
    yaml: `files:
  - source: uap/files/ONBOARDING.md
    target: ONBOARDING.md`,
    title: 'Files',
    note: 'Verbatim copies from the bundle into the project on unpack.',
    href: '#lifecycle',
  },
  {
    id: 'secrets',
    yaml: `secrets:
  - name: SEARCH_TOKEN
    description: API token for the search MCP
    used_by: [mcp_servers/search]`,
    title: 'Secrets',
    note: 'Declared by name, never valued; used_by points at the referencing components.',
    href: '#secrets',
  },
  {
    id: 'extensions',
    yaml: `extensions:
  claude-code:
    settings: { spinnerTipsEnabled: false }`,
    title: 'Extensions',
    note: 'Harness-specific passthrough that other adapters carry along untouched.',
  },
];

const TABS = [
  { key: 'minimal', label: 'Smallest agent', sections: MINIMAL_SECTIONS },
  { key: 'complete', label: 'Complete example', sections: COMPLETE_SECTIONS },
] as const;

/* One accent per section, cycled. */
const COLORS = ['#10b981', '#0ea5e9', '#f59e0b', '#8b5cf6', '#f43f5e', '#06b6d4', '#f97316'];
const color = (i: number) => COLORS[i % COLORS.length]!;

const rgba = (hex: string, a: number) => {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${a})`;
};

interface Layout {
  /** container-relative geometry per section */
  chunks: { top: number; right: number }[];
  cardTops: number[];
  cardLeft: number;
  width: number;
  height: number;
}

export function AnnotatedYaml() {
  const containerRef = useRef<HTMLDivElement>(null);
  const chunkRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const [tab, setTab] = useState<(typeof TABS)[number]['key']>('minimal');
  const [active, setActive] = useState<number | null>(null);
  const [layout, setLayout] = useState<Layout | null>(null);

  const sections = TABS.find((t) => t.key === tab)!.sections;

  const measure = useCallback(() => {
    const cont = containerRef.current;
    if (!cont) return;
    if (!window.matchMedia('(min-width: 1024px)').matches) {
      setLayout(null);
      return;
    }
    const contRect = cont.getBoundingClientRect();
    const chunks = sections.map((_, i) => {
      const r = chunkRefs.current[i]?.getBoundingClientRect();
      return r
        ? { top: r.top - contRect.top, right: r.right - contRect.left }
        : { top: 0, right: 0 };
    });
    let cardLeft = contRect.width;
    const cardTops: number[] = [];
    let prevBottom = -12;
    sections.forEach((_, i) => {
      const el = cardRefs.current[i];
      const h = el?.offsetHeight ?? 0;
      if (el) cardLeft = el.getBoundingClientRect().left - contRect.left;
      const t = Math.max(chunks[i]!.top, prevBottom + 12);
      cardTops.push(t);
      prevBottom = t + h;
    });
    setLayout({
      chunks,
      cardTops,
      cardLeft,
      width: contRect.width,
      height: Math.max(cont.offsetHeight, prevBottom + 4),
    });
  }, [sections]);

  useLayoutEffect(() => {
    measure();
    // re-measure once fonts settle
    const t = setTimeout(measure, 300);
    const ro = new ResizeObserver(measure);
    if (containerRef.current) ro.observe(containerRef.current);
    window.addEventListener('resize', measure);
    return () => {
      clearTimeout(t);
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [measure]);

  const switchTab = (key: (typeof TABS)[number]['key']) => {
    if (key === tab) return;
    chunkRefs.current = [];
    cardRefs.current = [];
    setActive(null);
    setLayout(null);
    setTab(key);
  };

  return (
    <div>
      {/* tabs */}
      <div className="mb-5 flex gap-6 border-b border-line">
        {TABS.map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => switchTab(t.key)}
            className={`-mb-px border-b-2 pb-2.5 text-sm font-medium transition-colors ${
              tab === t.key
                ? 'border-fg text-fg'
                : 'border-transparent text-fg-muted hover:text-fg'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div
        ref={containerRef}
        className="relative"
        style={layout ? { minHeight: layout.height } : undefined}
      >
        <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_16rem] lg:gap-12">
          {/* the yaml document */}
          <div className="min-w-0 self-start overflow-hidden rounded-lg border border-line">
            <pre className="!m-0 !rounded-none !border-0 !bg-code-bg !p-0 py-2 font-mono leading-relaxed">
              {sections.map((s, i) => (
                <div
                  key={s.id}
                  ref={(el) => {
                    chunkRefs.current[i] = el;
                  }}
                  onMouseEnter={() => setActive(i)}
                  onMouseLeave={() => setActive(null)}
                  className="px-4 py-1.5 transition-colors"
                  style={{
                    boxShadow: `inset 3px 0 0 ${rgba(color(i), active === i ? 1 : 0.45)}`,
                    backgroundColor: active === i ? rgba(color(i), 0.08) : undefined,
                  }}
                >
                  <code className="!text-[12px]">
                    <CodeLines lang="yaml" code={s.yaml} />
                  </code>
                </div>
              ))}
            </pre>
          </div>

          {/* desktop: floating cards, positioned next to their section */}
          <div className="relative hidden lg:block">
            {sections.map((s, i) => {
              const CardTag = (s.href ? 'a' : 'div') as 'a';
              return (
                <CardTag
                  key={s.id}
                  {...(s.href ? { href: s.href } : {})}
                  ref={(el: HTMLElement | null) => {
                    cardRefs.current[i] = el;
                  }}
                  onMouseEnter={() => setActive(i)}
                  onMouseLeave={() => setActive(null)}
                  className={`absolute left-0 right-0 block rounded-md border border-line bg-card p-3 !no-underline transition-shadow ${
                    s.href ? 'cursor-pointer' : ''
                  }`}
                  style={{
                    top: layout ? layout.cardTops[i] : i * 90,
                    boxShadow: active === i ? `0 0 0 1px ${rgba(color(i), 0.5)}` : undefined,
                  }}
                >
                  <div className="flex items-center gap-2 text-[13px] font-semibold text-fg">
                    <span
                      aria-hidden
                      className="size-2 shrink-0 rounded-[2px]"
                      style={{ backgroundColor: color(i) }}
                    />
                    {s.title}
                  </div>
                  <p className="mt-0.5 text-[12px] leading-relaxed text-fg-muted">{s.note}</p>
                </CardTag>
              );
            })}
          </div>
        </div>

        {/* connectors */}
        {layout && (
          <svg
            className="pointer-events-none absolute inset-0 hidden lg:block"
            width={layout.width}
            height={layout.height}
            aria-hidden
          >
            {sections.map((s, i) => {
              const c = layout.chunks[i]!;
              const y1 = c.top + 13;
              const x1 = c.right + 5;
              const x2 = layout.cardLeft - 4;
              const y2 = layout.cardTops[i]! + 16;
              const midX = (x1 + x2) / 2;
              const on = active === i;
              return (
                <g
                  key={s.id}
                  stroke={color(i)}
                  strokeWidth={on ? 2 : 1.25}
                  opacity={active === null ? 0.55 : on ? 1 : 0.15}
                  fill="none"
                >
                  <path d={`M ${x2} ${y2} C ${midX} ${y2}, ${midX} ${y1}, ${x1 + 10} ${y1}`} />
                  <polygon
                    points={`${x1},${y1} ${x1 + 8},${y1 - 4} ${x1 + 8},${y1 + 4}`}
                    fill={color(i)}
                    stroke="none"
                  />
                </g>
              );
            })}
          </svg>
        )}

        {/* mobile: cards stacked below the document */}
        <div className="mt-4 space-y-2 lg:hidden">
          {sections.map((s, i) => {
            const CardTag = (s.href ? 'a' : 'div') as 'a';
            return (
              <CardTag
                key={s.id}
                {...(s.href ? { href: s.href } : {})}
                className="block rounded-md border border-line bg-card p-3 !no-underline"
              >
                <div className="flex items-center gap-2 text-[13px] font-semibold text-fg">
                  <span
                    aria-hidden
                    className="size-2 shrink-0 rounded-[2px]"
                    style={{ backgroundColor: color(i) }}
                  />
                  {s.title}
                </div>
                <p className="mt-0.5 text-[12px] leading-relaxed text-fg-muted">{s.note}</p>
              </CardTag>
            );
          })}
        </div>
      </div>
    </div>
  );
}
