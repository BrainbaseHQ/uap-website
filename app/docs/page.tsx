import type { Metadata } from 'next';
import Link from 'next/link';
import { Code } from '@/components/Code';
import { DocPage } from '@/components/DocPage';

export const metadata: Metadata = {
  title: 'Introduction',
  description:
    'Why the Universal Agent Protocol exists: agent definitions are fragmented across harness-specific formats. UAP is one canonical, declarative agent format with pack/unpack adapters for every harness.',
  alternates: { canonical: '/docs/' },
};

export default function Introduction() {
  return (
    <DocPage
      next={{ title: 'The agent format', href: '/docs/format/' }}
      toc={[
        { id: 'the-problem', title: 'The problem' },
        { id: 'what-uap-resolves', title: 'What UAP resolves' },
        { id: 'design-principles', title: 'Design principles' },
        { id: 'what-uap-is-not', title: 'What UAP is not' },
        { id: 'next-steps', title: 'Next steps' },
      ]}
    >
      <h1>Introduction</h1>
      <p className="lead">
        UAP (Universal Agent Protocol) is an open, declarative format for
        defining an AI agent once — and installing it into any coding harness.
      </p>

      <h2 id="the-problem">The problem</h2>
      <p>
        Every agent harness invents its own configuration layout. The same
        agent — the same instructions, the same commands, the same MCP servers
        — is spelled completely differently depending on the tool running it:
      </p>
      <ul>
        <li>
          Instructions live in <code>CLAUDE.md</code>, or <code>AGENTS.md</code>, or{' '}
          <code>.cursor/rules/*.mdc</code> with frontmatter.
        </li>
        <li>
          MCP servers live in <code>.mcp.json</code>, or a TOML{' '}
          <code>config.toml</code>, or an <code>opencode.json</code> key — each
          with different field names for the same concepts.
        </li>
        <li>
          Subagents are Markdown files in one tool, TOML files in another, and
          per-agent directories in a third.
        </li>
      </ul>
      <p>
        The result is the same integration tax the Language Server Protocol and
        the Model Context Protocol were created to eliminate, one level up:
        with <em>N</em> harnesses and <em>M</em> agents, every agent must be
        hand-ported <em>N×M</em> times. Agent definitions get locked into one
        tool, teams that use several harnesses maintain duplicate configs that
        drift apart, and there is no portable unit you can commit, share, or
        publish that says: <strong>this is my agent</strong>.
      </p>

      <h2 id="what-uap-resolves">What UAP resolves</h2>
      <p>
        UAP defines a single canonical document — <code>agent.uap.yaml</code> —
        that captures everything an agent is: instructions, slash commands,
        subagents, skills, MCP servers, hooks, permissions, and setup. Two
        operations connect it to the real world:
      </p>
      <ul>
        <li>
          <strong>
            <code>pack</code>
          </strong>{' '}
          reads a harness&apos;s on-disk layout and produces a canonical bundle.
        </li>
        <li>
          <strong>
            <code>unpack</code>
          </strong>{' '}
          renders a bundle into a harness&apos;s on-disk layout — exactly where
          that tool actually reads it.
        </li>
      </ul>
      <p>
        Adapters only ever talk to the canonical format, never to each other —
        converting between two harnesses is <code>pack</code> then{' '}
        <code>unpack</code>. <em>N</em> harnesses cost <em>N</em> adapters, not{' '}
        <em>N²</em> converters.
      </p>
      <Code lang="bash">{`# capture your Claude Code project as a portable bundle
uap pack --from claude-code

# install the same agent for a teammate on Cursor
uap unpack --to cursor

# or convert directly
uap convert --from claude-code --to codex`}</Code>

      <h2 id="design-principles">Design principles</h2>
      <ul>
        <li>
          <strong>Declarative and committable.</strong> A bundle is plain
          files that belong in source control. Secret values are banned from
          bundles by the spec — only <code>{'${NAME}'}</code> placeholders and
          declarations travel; values resolve at install time.
        </li>
        <li>
          <strong>Lossless where possible, honest where not.</strong> Every
          adapter publishes a per-component capability table (
          <Link href="/docs/harnesses/">see the matrix</Link>), and every
          conversion emits a fidelity report labeling each component{' '}
          <em>native</em>, <em>emulated</em>, or <em>skipped</em>. Nothing is
          silently dropped.
        </li>
        <li>
          <strong>Deterministic.</strong> A canonical form guarantees that
          semantically equal documents serialize byte-identically, so diffs are
          meaningful and round-trips are testable — the conformance suite
          asserts <code>pack(unpack(D)) ≡ D</code> for every native component.
        </li>
        <li>
          <strong>Riding the convergence.</strong> The ecosystem is already
          standardizing — <code>AGENTS.md</code>, <code>SKILL.md</code> folders
          under <code>.agents/skills/</code>, <code>mcpServers</code> JSON
          maps. UAP names that convergence instead of fighting it.
        </li>
      </ul>

      <h2 id="what-uap-is-not">What UAP is not</h2>
      <p>
        UAP is configuration at rest, not a wire protocol. It complements
        rather than competes with its siblings: <strong>MCP</strong> connects a
        running agent to tools, <strong>ACP</strong> connects a running agent
        to editors — <strong>UAP defines the agent itself</strong>, portably.
        A UAP bundle <em>references</em> MCP servers; it doesn&apos;t replace
        them.
      </p>

      <h2 id="next-steps">Next steps</h2>
      <ul>
        <li>
          Read <Link href="/docs/format/">the agent format</Link> — the full
          canonical document, component by component.
        </li>
        <li>
          Check <Link href="/docs/harnesses/">harness support</Link> — the big
          matrix of what&apos;s native, emulated, and planned.
        </li>
        <li>
          Install <Link href="/docs/cli/">the CLI</Link> and pack your first
          agent.
        </li>
      </ul>
    </DocPage>
  );
}
