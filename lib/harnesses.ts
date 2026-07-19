// Single source of truth for the harness support matrix and per-harness
// pages. Mirrors the capability tables declared by the adapters in
// packages/adapter-*/src/index.ts — keep in sync when adapters change.

export type Capability = 'native' | 'emulated' | 'planned';

export const COMPONENTS = [
  'instructions',
  'commands',
  'subagents',
  'skills',
  'mcp_servers',
  'hooks',
  'permissions',
  'setup',
  'env',
  'files',
] as const;
export type ComponentType = (typeof COMPONENTS)[number];

export const COMPONENT_LABELS: Record<ComponentType, string> = {
  instructions: 'Instructions',
  commands: 'Commands',
  subagents: 'Subagents',
  skills: 'Skills',
  mcp_servers: 'MCP servers',
  hooks: 'Hooks',
  permissions: 'Permissions',
  setup: 'Setup',
  env: 'Env',
  files: 'Files',
};

export interface ComponentMapping {
  capability: Capability;
  /** Where the component lands on disk for this harness. */
  location: string;
  note?: string;
}

export interface Harness {
  slug: string;
  name: string;
  vendor: string;
  docsUrl: string;
  /** One-sentence description for cards + meta descriptions. */
  blurb: string;
  mappings: Record<ComponentType, ComponentMapping>;
}

export const HARNESSES: Harness[] = [
  {
    slug: 'claude-code',
    name: 'Claude Code',
    vendor: 'Anthropic',
    docsUrl: 'https://code.claude.com/docs',
    blurb: "Anthropic's terminal agent. The UAP reference adapter — every core component maps natively.",
    mappings: {
      instructions: { capability: 'native', location: 'CLAUDE.md', note: 'Managed regions; path-scoped blocks fold in with their scope preserved.' },
      commands: { capability: 'native', location: '.claude/commands/<name>.md' },
      subagents: { capability: 'native', location: '.claude/agents/<name>.md', note: 'Neutral tool names map to Claude tool names (read → Read).' },
      skills: { capability: 'native', location: '.claude/skills/<name>/' },
      mcp_servers: { capability: 'native', location: '.mcp.json', note: 'stdio, HTTP, and SSE all supported.' },
      hooks: { capability: 'planned', location: '.claude/settings.json' },
      permissions: { capability: 'planned', location: '.claude/settings.json' },
      setup: { capability: 'planned', location: 'session_start hook' },
      env: { capability: 'planned', location: '.claude/settings.json' },
      files: { capability: 'emulated', location: 'project root', note: 'Installed verbatim; pack cannot re-attribute plain files yet.' },
    },
  },
  {
    slug: 'codex',
    name: 'Codex',
    vendor: 'OpenAI',
    docsUrl: 'https://developers.openai.com/codex',
    blurb: "OpenAI's terminal agent. TOML-based subagents and config; skills follow the cross-tool .agents standard.",
    mappings: {
      instructions: { capability: 'native', location: 'AGENTS.md', note: 'Managed regions.' },
      commands: { capability: 'planned', location: '— (prompts are user-scope and deprecated)', note: 'Roadmap: install as user-invocable skills.' },
      subagents: { capability: 'native', location: '.codex/agents/<name>.toml', note: 'name / description / developer_instructions.' },
      skills: { capability: 'native', location: '.agents/skills/<name>/' },
      mcp_servers: { capability: 'native', location: '.codex/config.toml', note: 'stdio + streamable HTTP; SSE is skipped (unsupported by Codex).' },
      hooks: { capability: 'planned', location: '.codex/hooks.json' },
      permissions: { capability: 'planned', location: 'approval_policy / sandbox_mode', note: 'Mode-based, not rule-based.' },
      setup: { capability: 'planned', location: 'hook' },
      env: { capability: 'planned', location: '—' },
      files: { capability: 'emulated', location: 'project root' },
    },
  },
  {
    slug: 'opencode',
    name: 'OpenCode',
    vendor: 'open source',
    docsUrl: 'https://opencode.ai/docs',
    blurb: 'The open-source terminal agent. Everything core maps natively, including commands and subagents.',
    mappings: {
      instructions: { capability: 'native', location: 'AGENTS.md', note: 'Managed regions.' },
      commands: { capability: 'native', location: '.opencode/commands/<name>.md' },
      subagents: { capability: 'native', location: '.opencode/agents/<name>.md', note: 'Installed with mode: subagent.' },
      skills: { capability: 'native', location: '.opencode/skills/<name>/' },
      mcp_servers: { capability: 'native', location: 'opencode.json', note: 'Local servers use a command array + environment map.' },
      hooks: { capability: 'planned', location: '.opencode/plugins/ (JS shim)' },
      permissions: { capability: 'planned', location: 'opencode.json permission block' },
      setup: { capability: 'planned', location: 'plugin' },
      env: { capability: 'planned', location: '—' },
      files: { capability: 'emulated', location: 'project root' },
    },
  },
  {
    slug: 'cursor',
    name: 'Cursor',
    vendor: 'Anysphere',
    docsUrl: 'https://cursor.com/docs',
    blurb: "Cursor's agent (editor + CLI). The richest instructions mapping — all four activation modes are native rules.",
    mappings: {
      instructions: { capability: 'native', location: '.cursor/rules/<name>.mdc', note: 'always / auto+paths / auto / manual map 1:1 to the four Cursor rule types.' },
      commands: { capability: 'native', location: '.cursor/commands/<name>.md' },
      subagents: { capability: 'native', location: '.cursor/agents/<name>.md' },
      skills: { capability: 'native', location: '.cursor/skills/<name>/' },
      mcp_servers: { capability: 'native', location: '.cursor/mcp.json', note: 'No SSE/HTTP discriminator — SSE reads back as HTTP (reported emulated).' },
      hooks: { capability: 'planned', location: '.cursor/hooks.json' },
      permissions: { capability: 'planned', location: '.cursor/cli.json' },
      setup: { capability: 'planned', location: 'hook' },
      env: { capability: 'planned', location: '—' },
      files: { capability: 'emulated', location: 'project root' },
    },
  },
  {
    slug: 'factory',
    name: 'Factory',
    vendor: 'Factory AI',
    docsUrl: 'https://docs.factory.ai/cli/configuration',
    blurb: "Factory's droid CLI. Subagents install as droids; MCP supports SSE natively with ${VAR} expansion.",
    mappings: {
      instructions: { capability: 'native', location: 'AGENTS.md', note: 'Managed regions.' },
      commands: { capability: 'native', location: '.factory/commands/<name>.md', note: '$ARGUMENTS is supported; $1..$9 is not (reported emulated per command).' },
      subagents: { capability: 'native', location: '.factory/droids/<name>.md' },
      skills: { capability: 'native', location: '.factory/skills/<name>/' },
      mcp_servers: { capability: 'native', location: '.factory/mcp.json', note: 'stdio / http / sse; timeout_ms ↔ timeoutMs, enabled ↔ disabled.' },
      hooks: { capability: 'planned', location: '.factory/hooks.json' },
      permissions: { capability: 'planned', location: 'settings.json allow/deny lists' },
      setup: { capability: 'planned', location: 'hook' },
      env: { capability: 'planned', location: '—' },
      files: { capability: 'emulated', location: 'project root' },
    },
  },
  {
    slug: 'devin',
    name: 'Devin CLI',
    vendor: 'Cognition',
    docsUrl: 'https://docs.devin.ai/cli',
    blurb: "Cognition's terminal agent. File-configured and Claude Code-compatible; subagents live in per-agent directories.",
    mappings: {
      instructions: { capability: 'native', location: 'AGENTS.md', note: 'Also reads CLAUDE.md and rules dirs.' },
      commands: { capability: 'planned', location: '— (surfaced through skills)', note: 'Roadmap: install as user-invocable skills.' },
      subagents: { capability: 'native', location: '.devin/agents/<name>/AGENT.md', note: 'Directory per agent with a fixed AGENT.md filename.' },
      skills: { capability: 'native', location: '.agents/skills/<name>/' },
      mcp_servers: { capability: 'native', location: '.devin/config.json', note: 'stdio + HTTP; SSE reads back as HTTP.' },
      hooks: { capability: 'planned', location: '.devin/hooks.v1.json' },
      permissions: { capability: 'planned', location: 'config allow/ask/deny' },
      setup: { capability: 'planned', location: 'hook' },
      env: { capability: 'planned', location: '—' },
      files: { capability: 'emulated', location: 'project root' },
    },
  },
];

export function getHarness(slug: string): Harness | undefined {
  return HARNESSES.find((h) => h.slug === slug);
}
