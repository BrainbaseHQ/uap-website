import type { ReactNode } from 'react';

/** Hero explainer graphic: the canonical agent.uap.yaml in a macOS-style
 *  editor window (line numbers, syntax color, fading toward the bottom),
 *  unpacked into a Claude Code project and packed from a Codex project —
 *  both shown as Finder-like file listings. Theme-aware via CSS variables. */

const KEY_COLOR = '#10b981';
const ACCENT = '#10b981';
const FOLDER_BLUE = '#4da3ff';

const YAML_LINES = [
  'uap: 1',
  'agent:',
  '  name: Refactor Bot',
  'instructions:',
  '  - name: core',
  'commands:',
  '  - name: triage',
  'subagents:',
  '  - name: reviewer',
  'mcp_servers:',
  '  - name: search',
];

interface TreeRow {
  name: string;
  depth: number;
  folder?: boolean;
}

const CLAUDE_TREE: TreeRow[] = [
  { name: 'CLAUDE.md', depth: 0 },
  { name: '.claude', depth: 0, folder: true },
  { name: 'commands/triage.md', depth: 1 },
  { name: 'agents/reviewer.md', depth: 1 },
  { name: 'skills/lint-fixer', depth: 1, folder: true },
  { name: '.mcp.json', depth: 0 },
];

const CODEX_TREE: TreeRow[] = [
  { name: 'AGENTS.md', depth: 0 },
  { name: '.codex', depth: 0, folder: true },
  { name: 'config.toml', depth: 1 },
  { name: 'agents/reviewer.toml', depth: 1 },
  { name: '.agents', depth: 0, folder: true },
  { name: 'skills/lint-fixer', depth: 1, folder: true },
];

function TrafficLights({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r="4.5" fill="#ff5f57" />
      <circle cx={x + 14} cy={y} r="4.5" fill="#febc2e" />
      <circle cx={x + 28} cy={y} r="4.5" fill="#28c840" />
    </g>
  );
}

function Window({
  x,
  y,
  w,
  h,
  title,
  children,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  children: ReactNode;
}) {
  return (
    <g filter="url(#uap-shadow)">
      <rect x={x} y={y} width={w} height={h} rx="10" fill="var(--card)" stroke="var(--border)" />
      <path
        d={`M ${x} ${y + 26} h ${w}`}
        stroke="var(--border)"
        strokeWidth="1"
      />
      <TrafficLights x={x + 16} y={y + 13.5} />
      <text
        x={x + w / 2}
        y={y + 17}
        textAnchor="middle"
        fontSize="10.5"
        fontWeight="600"
        fill="var(--fg-muted)"
        fontFamily="var(--font-sans), sans-serif"
      >
        {title}
      </text>
      {children}
    </g>
  );
}

function FolderIcon({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path
        d="M0 2.2 C0 1.4 .6 .8 1.4 .8 h2.8 l1.2 1.4 h4.2 c.8 0 1.4 .6 1.4 1.4 v4.6 c0 .8 -.6 1.4 -1.4 1.4 H1.4 C.6 9.6 0 9 0 8.2 Z"
        fill={FOLDER_BLUE}
      />
      <path d="M0 3.4 h11 v.9 H0 Z" fill="#ffffff" opacity="0.22" />
    </g>
  );
}

function FileIcon({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path
        d="M1.2 0 h5 l3 3 v6.4 c0 .7 -.5 1.2 -1.2 1.2 H1.2 C.5 10.6 0 10.1 0 9.4 V1.2 C0 .5 .5 0 1.2 0 Z"
        fill="var(--bg-subtle)"
        stroke="var(--fg-muted)"
        strokeWidth="0.8"
      />
      <path d="M6.2 0 v3 h3" fill="none" stroke="var(--fg-muted)" strokeWidth="0.8" />
    </g>
  );
}

function FileWindow({ x, y, title, tree }: { x: number; y: number; title: string; tree: TreeRow[] }) {
  return (
    <Window x={x} y={y} w={220} h={140} title={title}>
      {tree.map((row, i) => {
        const rx = x + 16 + row.depth * 16;
        const ry = y + 40 + i * 16.5;
        return (
          <g key={row.name}>
            {row.folder ? <FolderIcon x={rx} y={ry - 8.5} /> : <FileIcon x={rx} y={ry - 9} />}
            <text
              x={rx + 16}
              y={ry}
              fontSize="10.5"
              fill="var(--fg)"
              fontFamily="var(--font-sans), sans-serif"
            >
              {row.name}
            </text>
          </g>
        );
      })}
    </Window>
  );
}

/** Split a yaml line into muted prefix / colored key / plain rest. */
function yamlSegments(line: string) {
  const m = line.match(/^(\s*(?:- )?)([A-Za-z_]+)(:)(.*)$/);
  if (!m) return [{ text: line, fill: 'var(--fg)' }];
  return [
    { text: m[1]!, fill: 'var(--fg-muted)' },
    { text: m[2]!, fill: KEY_COLOR },
    { text: m[3]!, fill: 'var(--fg-muted)' },
    { text: m[4]!, fill: 'var(--fg)' },
  ].filter((s) => s.text.length > 0);
}

export function FlowDiagram({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 760 484"
      role="img"
      aria-label="An agent.uap.yaml document is unpacked into a Claude Code project layout and packed from a Codex project layout"
      className={className}
    >
      <defs>
        <pattern id="uap-dots" width="18" height="18" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1" fill="var(--border)" />
        </pattern>
        <filter id="uap-shadow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="5" stdDeviation="9" floodColor="#000000" floodOpacity="0.16" />
        </filter>
        <marker
          id="uap-arrow"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--fg-muted)" />
        </marker>
      </defs>

      {/* background */}
      <rect x="0.5" y="0.5" width="759" height="483" rx="12" fill="var(--code-bg)" stroke="var(--border)" />
      <rect x="0.5" y="0.5" width="759" height="483" rx="12" fill="url(#uap-dots)" opacity="0.55" />

      {/* editor window with the canonical document */}
      <Window x={272} y={20} w={216} h={212} title="agent.uap.yaml">
        {/* gutter */}
        <path d="M 306 46 V 232" stroke="var(--border)" strokeWidth="1" opacity="0.7" />
        {YAML_LINES.map((line, i) => {
          const opacity = Math.max(0.05, 1 - i * 0.095);
          const y = 60 + i * 15;
          return (
            <g key={i} opacity={opacity} fontFamily="var(--font-mono), monospace" fontSize="10">
              <text x={299} y={y} textAnchor="end" fill="var(--fg-muted)" opacity="0.7">
                {i + 1}
              </text>
              <text x={314} y={y} style={{ whiteSpace: 'pre' }} xmlSpace="preserve">
                {yamlSegments(line).map((seg, j) => (
                  <tspan key={j} fill={seg.fill}>
                    {seg.text}
                  </tspan>
                ))}
              </text>
            </g>
          );
        })}
      </Window>

      {/* unpack: canonical -> claude-code layout */}
      <path
        d="M 330 240 C 330 292, 150 278, 150 326"
        stroke="var(--fg-muted)"
        strokeWidth="1.25"
        fill="none"
        markerEnd="url(#uap-arrow)"
      />
      {/* pack: codex layout -> canonical */}
      <path
        d="M 610 326 C 610 280, 430 294, 430 246"
        stroke="var(--fg-muted)"
        strokeWidth="1.25"
        fill="none"
        markerEnd="url(#uap-arrow)"
      />

      {/* edge-label chips */}
      <g fontFamily="var(--font-mono), monospace" fontSize="10">
        <rect x={151} y={272} width={178} height={20} rx={10} fill="var(--card)" stroke="var(--border)" />
        <text x={240} y={285.5} textAnchor="middle" fill={ACCENT}>
          uap unpack --to claude-code
        </text>
        <rect x={450} y={272} width={140} height={20} rx={10} fill="var(--card)" stroke="var(--border)" />
        <text x={520} y={285.5} textAnchor="middle" fill={ACCENT}>
          uap pack --from codex
        </text>
      </g>

      {/* harness filesystems */}
      <FileWindow x={40} y={330} title="Claude Code" tree={CLAUDE_TREE} />
      <FileWindow x={500} y={330} title="Codex" tree={CODEX_TREE} />

    </svg>
  );
}
