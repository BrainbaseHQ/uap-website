import type { Metadata } from 'next';
import Link from 'next/link';
import { Code } from '@/components/Code';
import { DocPage } from '@/components/DocPage';
import { GITHUB_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'CLI — uap pack & unpack',
  description:
    'Install the uap CLI and use pack, unpack, convert, and validate to move one agent definition between Claude Code, Codex, OpenCode, Cursor, Factory, and Devin.',
  alternates: { canonical: '/docs/cli/' },
};

export default function CliPage() {
  return (
    <DocPage
      prev={{ title: 'Introduction', href: '/docs/' }}
      next={{ title: 'The agent format', href: '/docs/format/' }}
      toc={[
        { id: 'install', title: 'Install' },
        { id: 'pack', title: 'uap pack' },
        { id: 'unpack', title: 'uap unpack' },
        { id: 'convert', title: 'uap convert' },
        { id: 'validate-adapters', title: 'Validate & adapters' },
        { id: 'fidelity-reports', title: 'Fidelity reports' },
      ]}
    >
      <h1>CLI: pack &amp; unpack</h1>
      <p className="lead">
        The <code>uap</code> command turns harness layouts into canonical
        bundles and back. One binary, five commands.
      </p>

      <h2 id="install">Install</h2>
      <Code lang="bash">{`npm install -g uap-protocol    # puts \`uap\` on your PATH

uap --help`}</Code>
      <p>
        Or from source:{' '}
        <code>
          git clone {GITHUB_URL.replace('https://', '')} && npm install && npm link --workspace
          uap-protocol
        </code>
        .
      </p>

      <h2 id="pack">uap pack</h2>
      <p>Capture a harness layout as a UAP bundle.</p>
      <Code lang="bash">{`uap pack --from claude-code                  # pack the current directory
uap pack --from codex ./service -o ./bundle  # read ./service, write to ./bundle`}</Code>
      <div className="table-scroll">
        <table>
          <thead>
            <tr><th>Option</th><th>Default</th><th>Meaning</th></tr>
          </thead>
          <tbody>
            <tr><td><code>--from &lt;harness&gt;</code></td><td>required</td><td>Harness to read.</td></tr>
            <tr><td><code>[dir]</code></td><td><code>.</code></td><td>Project directory to read.</td></tr>
            <tr><td><code>-o, --out &lt;path&gt;</code></td><td><code>&lt;dir&gt;</code></td><td>Bundle output directory.</td></tr>
            <tr><td><code>--force</code></td><td>off</td><td>Overwrite an existing <code>agent.uap.yaml</code>.</td></tr>
            <tr><td><code>--json</code> / <code>-q</code></td><td>off</td><td>Machine report / quiet.</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Pack never guesses ownership of your files, redacts anything
        secret-shaped into <code>{'${PLACEHOLDERS}'}</code>, and refuses to
        overwrite an existing bundle without <code>--force</code>.
      </p>

      <h2 id="unpack">uap unpack</h2>
      <p>Render a bundle into a harness&apos;s on-disk layout.</p>
      <Code lang="bash">{`uap unpack --to codex                         # install ./agent.uap.yaml as codex
uap unpack --to cursor ./proj -b ./bundle     # bundle and project in different dirs
uap unpack --to devin --on-unsupported error  # fail if anything can't be represented`}</Code>
      <div className="table-scroll">
        <table>
          <thead>
            <tr><th>Option</th><th>Default</th><th>Meaning</th></tr>
          </thead>
          <tbody>
            <tr><td><code>--to &lt;harness&gt;</code></td><td>required</td><td>Harness to install into.</td></tr>
            <tr><td><code>[dir]</code></td><td><code>.</code></td><td>Project directory to write into.</td></tr>
            <tr><td><code>-b, --bundle &lt;path&gt;</code></td><td><code>&lt;dir&gt;</code></td><td>Bundle directory or <code>*.uap.yaml</code>.</td></tr>
            <tr><td><code>--on-unsupported</code></td><td><code>warn</code></td><td><code>skip</code> | <code>warn</code> | <code>error</code>.</td></tr>
            <tr><td><code>--no-validate</code></td><td>validates</td><td>Skip the pre-install safety gate.</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Unpack <strong>validates before writing anything</strong> — schema,
        path containment, and a secret-leak scan. A bundle with errors is
        refused. Installs are idempotent: re-running an unchanged unpack
        reports <em>unchanged</em> and touches nothing, and your hand-written
        content outside UAP&apos;s managed regions is never modified.
      </p>

      <h2 id="convert">uap convert</h2>
      <p>
        The hub-and-spoke conversion — <code>pack</code> then{' '}
        <code>unpack</code> through a temporary canonical bundle:
      </p>
      <Code lang="bash">{`uap convert --from claude-code --to codex`}</Code>

      <h2 id="validate-adapters">uap validate &amp; uap adapters</h2>
      <Code lang="bash">{`uap validate ./bundle        # schema, references, safety, hygiene
uap validate --strict        # warnings become errors
uap adapters                 # capability tables for every harness`}</Code>

      <h2 id="fidelity-reports">Fidelity reports</h2>
      <p>Every command reports what happened to each component:</p>
      <Code lang="text">{`  ✅ instructions/core
  ◐  instructions/frontend-rules  (activation "auto" folded into CLAUDE.md)
  —  hooks/pre_tool_use[0]        (hooks not supported by this adapter yet)

  unpack was LOSSY — see entries above.`}</Code>
      <p>
        <code>--json</code> emits the structured report for CI. Exit code{' '}
        <code>0</code> means success; <code>1</code> means an error, a failed
        component, a validation failure, or a refused overwrite. See{' '}
        <Link href="/docs/harnesses/">the support matrix</Link> for what each
        harness can represent.
      </p>
    </DocPage>
  );
}
