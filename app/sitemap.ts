import type { MetadataRoute } from 'next';
import { HARNESSES } from '@/lib/harnesses';
import { SITE_URL } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    '',
    '/docs',
    '/docs/cli',
    '/docs/format',
    '/docs/harnesses',
    ...HARNESSES.map((h) => `/docs/harnesses/${h.slug}`),
  ];
  return pages.map((p) => ({
    url: `${SITE_URL}${p}/`.replace(/\/+$/, '/').replace(/^(https?:\/)\//, '$1/'),
    changeFrequency: 'weekly',
    priority: p === '' ? 1 : p === '/docs/harnesses' ? 0.9 : 0.8,
  }));
}
