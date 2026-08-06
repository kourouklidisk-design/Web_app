import type { NextApiRequest, NextApiResponse } from 'next';

/**
 * Simple SVG share card generator. For best social previews convert to PNG via Vercel OG or a headless renderer.
 */
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const text = (req.query.text as string) || 'Moment: share your micro-story';
  const safe = text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const svg = `
  <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
    <defs>
      <linearGradient id="g" x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stop-color="#111827"/>
        <stop offset="1" stop-color="#4f46e5"/>
      </linearGradient>
    </defs>
    <rect width="100%" height="100%" fill="url(#g)"/>
    <foreignObject x="60" y="60" width="1080" height="510">
      <div xmlns="http://www.w3.org/1999/xhtml" style="font-family: Inter, system-ui, -apple-system; color: white; font-size:48px; line-height:1.1;">
        ${safe}
      </div>
    </foreignObject>
    <text x="60" y="580" fill="#c7c7d6" font-size="22">moment.app • Create & share • #moment</text>
  </svg>
  `;
  res.setHeader('Content-Type', 'image/svg+xml');
  res.setHeader('Cache-Control', 'public, max-age=3600');
  res.status(200).send(svg);
}
