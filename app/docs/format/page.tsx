import type { Metadata } from 'next';
import Link from 'next/link';
import { AnnotatedYaml } from '@/components/AnnotatedYaml';
import { Code } from '@/components/Code';
import { DocPage } from '@/components/DocPage';
import { GITHUB_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'The agent format — agent.uap.yaml',
  description:
    'The canonical UAP agent document: instructions, commands, subagents, skills, MCP servers, hooks, setup, permissions, and secrets — one declarative YAML file.',
  alternates: { canonical: '/docs/format/' },
};

function Yaml({ children }: { children: string }) {
  return <Code lang="yaml">{children}</Code>;
}

export default function FormatPage() {
  return (
    <DocPage
      prev={{ title: 'Introduction', href: '/docs/' }}
      next={{ title: 'Harnesses', href: '/docs/harnesses/' }}
      toc={[
        { id: 'annotated-example', title: 'The document' },
        { id: 'instructions', title: 'Instructions' },
        { id: 'commands', title: 'Commands' },
        { id: 'subagents', title: 'Subagents' },
        { id: 'skills', title: 'Skills' },
        { id: 'mcp-servers', title: 'MCP servers' },
        { id: 'secrets', title: 'Secrets' },
        { id: 'lifecycle', title: 'Hooks & lifecycle' },
        { id: 'guarantees', title: 'Format guarantees' },
      ]}
    >
      <h1>The agent format</h1>
      <p className="lead">
        A UAP agent is one YAML document — <code>agent.uap.yaml</code> — plus
        the files it references. Together they form a <strong>bundle</strong>:
        plain, committable, secret-free.
      </p>
      <p>
        This page tours every component. The normative specification (grammar,
        canonical form, digests, adapter contract) lives in{' '}
        <a href={`${GITHUB_URL}/blob/main/spec/SPEC.md`}>SPEC.md</a>, with a
        machine-readable{' '}
        <a href={`${GITHUB_URL}/blob/main/spec/uap.schema.json`}>JSON Schema</a>.
      </p>

      <h2 id="annotated-example">The document</h2>
      <p>
        From the smallest valid agent to every component in one document — the
        spec&apos;s Appendix A example — annotated section by section:
      </p>
      <div className="not-prose my-6">
        <AnnotatedYaml />
      </div>

      <h2 id="instructions">Instructions</h2>
      <p>
        The agent&apos;s standing guidance — what harnesses variously call the
        system prompt, <code>CLAUDE.md</code>, <code>AGENTS.md</code>, or
        rules. UAP models it as an <strong>ordered list of blocks</strong> with
        an activation mode, so one schema covers single-file harnesses and
        rules-directory harnesses alike:
      </p>
      <Yaml>{`instructions:
  - name: core                       # always active (default)
    content: { file: uap/instructions.md }

  - name: frontend-rules             # attached when matching files are touched
    description: Conventions for the web app
    activation: auto
    paths: ["apps/web/**"]
    content: { file: uap/rules/frontend.md }

  - name: release-checklist          # only when explicitly invoked
    activation: manual
    content: { file: uap/rules/release.md }`}</Yaml>
      <p>
        <code>always</code> · <code>auto</code> (with <code>paths</code> globs
        or a routing <code>description</code>) · <code>manual</code> — these
        map 1:1 onto Cursor&apos;s four rule types, and fold into a managed
        region of <code>CLAUDE.md</code>/<code>AGENTS.md</code> elsewhere with
        their scope preserved for a lossless round-trip.
      </p>

      <h2 id="commands">Commands</h2>
      <p>Reusable prompts invoked by name (slash commands):</p>
      <Yaml>{`commands:
  - name: triage
    description: Triage an incoming bug report
    arguments_hint: "<issue-url>"
    content: { file: uap/commands/triage.md }`}</Yaml>
      <p>
        Bodies may use <code>$ARGUMENTS</code> (everything after the command)
        and <code>$1</code>–<code>$9</code> (positional). Adapters translate
        to their harness&apos;s substitution syntax or report the command
        emulated.
      </p>

      <h2 id="subagents">Subagents</h2>
      <p>Named delegates the main agent can hand tasks to:</p>
      <Yaml>{`subagents:
  - name: reviewer
    description: Deep code reviewer for risky diffs   # the routing signal
    model: { id: claude-opus-4-8 }
    tools: [read, grep, glob]                          # neutral tool names
    content: { file: uap/agents/reviewer.md }`}</Yaml>
      <p>
        <code>tools</code> uses harness-neutral names (<code>read</code>,{' '}
        <code>bash</code>, <code>web_fetch</code>, …); adapters map them to
        native tool names where the harness supports an allowlist.
      </p>

      <h2 id="skills">Skills</h2>
      <p>
        References to skill packages — a directory with a <code>SKILL.md</code>{' '}
        plus supporting files, per the cross-harness Agent Skills convention:
      </p>
      <Yaml>{`skills:
  - source: ./uap/skills/lint-fixer          # local, in-bundle
  - source: registry:acme/summarize@^2.0     # registry (pinned range)
  - source: github:owner/repo/skills#main    # git hosts`}</Yaml>

      <h2 id="mcp-servers">MCP servers</h2>
      <p>
        The agent&apos;s tool connections. Transports: <code>stdio</code>,{' '}
        <code>http</code>, and legacy <code>sse</code>:
      </p>
      <Yaml>{`mcp_servers:
  - name: filesystem
    transport: stdio
    command: npx
    args: ["-y", "@modelcontextprotocol/server-filesystem", "."]

  - name: search
    transport: http
    url: https://search.example.com/mcp
    headers:
      Authorization: "Bearer \${SEARCH_TOKEN}"    # placeholder, never a value`}</Yaml>

      <h2 id="secrets">Secrets — declared, never valued</h2>
      <p>
        Bundles are designed to be committed, so secret values are banned by
        the spec. Credentials appear only as <code>{'${NAME}'}</code>{' '}
        placeholders, declared under <code>secrets</code> and resolved at
        install time (environment → local secrets file → prompt). The
        validator scans for real-looking credentials and fails the bundle if
        it finds any.
      </p>
      <Yaml>{`secrets:
  - name: SEARCH_TOKEN
    description: API token for the search MCP
    used_by: [mcp_servers/search]`}</Yaml>

      <h2 id="lifecycle">Hooks, setup, permissions, env, files</h2>
      <p>The remaining components round out the agent&apos;s runtime shape:</p>
      <Yaml>{`hooks:                        # lifecycle commands
  - event: pre_tool_use
    matcher: bash
    run: { command: "./uap/hooks/guard.sh" }

setup:                        # one-time bootstrap (never auto-run)
  commands:
    - pnpm install

permissions:                  # tool rules: deny > ask > allow
  allow: [{ tool: bash, match: "pnpm *" }]
  deny:  [{ tool: bash, match: "rm -rf *" }]

env:                          # non-secret environment
  NODE_ENV: development

files:                        # verbatim extras
  - source: uap/files/ONBOARDING.md
    target: ONBOARDING.md`}</Yaml>

      <h2 id="guarantees">Format guarantees</h2>
      <ul>
        <li>
          <strong>Canonical form</strong> — fixed key order and emission rules
          mean two semantically equal documents are byte-identical.
        </li>
        <li>
          <strong>Round-trip law</strong> — for every component an adapter
          declares native, <code>pack(unpack(D)) ≡ D</code>, verified by digest
          in the conformance suite.
        </li>
        <li>
          <strong>Forward compatibility</strong> — unknown fields are
          preserved, never rejected; <code>x-*</code> keys and a namespaced{' '}
          <code>extensions</code> block carry harness-specific data.
        </li>
      </ul>
      <p>
        See the full worked example —{' '}
        <a href={`${GITHUB_URL}/tree/main/examples/showcase`}>
          <code>examples/showcase</code>
        </a>{' '}
        — an engineering agent using every component, then check{' '}
        <Link href="/docs/harnesses/">where each piece lands per harness</Link>.
      </p>
    </DocPage>
  );
}
