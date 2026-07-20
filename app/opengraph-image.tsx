import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

/** Social share card (Open Graph + Twitter): the garden hero with the
 *  pixel headline, rendered at build time. */

export const dynamic = 'force-static';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt =
  'UAP — No more walled gardens. An open format that defines an agent in a single YAML document, installable into any supported coding harness.';

export default async function OpengraphImage() {
  const [bg, pixelFont] = await Promise.all([
    readFile(join(process.cwd(), 'public/garden.png')),
    readFile(join(process.cwd(), 'lib/og/GeistPixelSquare.ttf')),
  ]);
  const bgSrc = `data:image/png;base64,${bg.toString('base64')}`;

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', position: 'relative' }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={bgSrc}
          alt=""
          width={1200}
          height={630}
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to top, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.12) 55%)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            left: 72,
            bottom: 64,
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <div style={{ fontFamily: 'GeistPixel', fontSize: 26, color: 'rgba(255,255,255,0.78)' }}>
            Universal Agent Protocol
          </div>
          <div style={{ fontFamily: 'GeistPixel', fontSize: 68, color: '#ffffff', marginTop: 16 }}>
            No more walled gardens.
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [{ name: 'GeistPixel', data: pixelFont, style: 'normal', weight: 500 }],
    },
  );
}
