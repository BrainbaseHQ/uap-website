// Site-wide constants. Set NEXT_PUBLIC_SITE_URL at build time once a real
// domain exists; the fallback keeps sitemap/canonical URLs well-formed.
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://uap-brainbasehq.vercel.app';

export const SITE_NAME = 'UAP — Universal Agent Protocol';
export const SITE_DESCRIPTION =
  'One declarative agent format. Pack and unpack the same agent across Claude Code, Codex, OpenCode, Cursor, Factory, and Devin.';
export const GITHUB_URL = 'https://github.com/BrainbaseHQ/uap';
