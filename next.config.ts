import type { NextConfig } from 'next';

// Fully static export: every page is plain HTML at build time — the most
// crawlable/SEO-friendly deployment shape, hostable anywhere.
const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
