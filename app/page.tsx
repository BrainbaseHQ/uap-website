import Link from 'next/link';
import type { Metadata } from 'next';
import { GITHUB_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'UAP — Universal Agent Protocol · No more walled gardens',
  description:
    'UAP is an open, declarative format for defining AI agents once — instructions, commands, subagents, skills, and MCP servers — and installing them into Claude Code, Codex, OpenCode, Cursor, Factory, or Devin.',
};

export default function Home() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/garden.png"
        alt=""
        aria-hidden
        className="absolute inset-0 size-full object-cover"
        style={{ imageRendering: 'pixelated' }}
      />
      {/* legibility scrim */}
      <div className="absolute inset-0 bg-black/15" />
      <div className="absolute inset-x-0 bottom-0 h-80 bg-gradient-to-t from-black/60 to-transparent" />

      <div className="absolute bottom-10 left-6 z-10 sm:bottom-14 sm:left-12">
        <p className="font-mono text-xs text-white/70">Universal Agent Protocol</p>
        <h1
          className="mt-2 text-3xl text-white [text-shadow:0_1px_16px_rgba(0,0,0,0.5)] sm:text-4xl"
          style={{ fontFamily: 'var(--font-geist-pixel-square)' }}
        >
          No more walled gardens.
        </h1>
        <p className="mt-2 text-sm text-white/80 [text-shadow:0_1px_10px_rgba(0,0,0,0.5)]">
          An open format that defines an agent in a single YAML document,
          installable into any supported coding harness.
        </p>
        <div className="mt-5 flex items-center gap-6 text-sm">
          <Link
            href="/docs/"
            className="text-white underline decoration-white/40 underline-offset-4 transition-colors hover:decoration-white"
          >
            Read the docs →
          </Link>
          <a
            href={GITHUB_URL}
            className="text-white/75 transition-colors hover:text-white"
          >
            GitHub ↗
          </a>
        </div>
      </div>
    </main>
  );
}
