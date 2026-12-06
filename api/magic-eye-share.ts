import type { VercelRequest, VercelResponse } from '@vercel/node';

function escapeHtml(value: string) {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function read(value: unknown, fallback: string, max = 200) {
  return typeof value === 'string' ? value.replace(/[<>]/g, '').trim().slice(0, max) || fallback : fallback;
}

export default function handler(req: VercelRequest, res: VercelResponse) {
  const name = read(req.query?.name, 'Your Love', 40);
  const planet = read(req.query?.planet, 'Venus', 30);
  const gem = read(req.query?.gem, 'Opal', 30);
  const msg = read(req.query?.msg, 'Your heart shines with romance, tenderness and beautiful possibilities.', 180);
  const c1 = read(req.query?.c1, 'ff69c9', 6).replace('#', '');
  const c2 = read(req.query?.c2, 'c084fc', 6).replace('#', '');
  const cg = read(req.query?.cg, 'ff4fd8', 6).replace('#', '');
  const bg = read(req.query?.bg, '260b3f', 6).replace('#', '');

  const ogParams = new URLSearchParams({ name, planet, gem, msg, c1, c2, cg, bg });
  const toolParams = new URLSearchParams({ name });

  const resultUrl = `https://www.loveons.com/lover-astro-card?${toolParams.toString()}`;
  const imageUrl = `https://www.loveons.com/api/magic-eye-og?${ogParams.toString()}`;
  const title = `The Universe of ${name}`;
  const description = `${name}'s personalized cosmic love card: ${planet} and ${gem}. Discover yours on Loveons.`;
  const shareUrl = `https://www.loveons.com/share/magic-eye?${toolParams.toString()}`;

  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${escapeHtml(title)}</title><meta name="description" content="${escapeHtml(description)}"><meta property="og:type" content="website"><meta property="og:site_name" content="Loveons"><meta property="og:title" content="${escapeHtml(title)}"><meta property="og:description" content="${escapeHtml(description)}"><meta property="og:image" content="${imageUrl}"><meta property="og:image:width" content="1080"><meta property="og:image:height" content="1920"><meta property="og:image:type" content="image/png"><meta property="og:url" content="${shareUrl}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${escapeHtml(title)}"><meta name="twitter:description" content="${escapeHtml(description)}"><meta name="twitter:image" content="${imageUrl}"><link rel="canonical" href="${shareUrl}"><meta http-equiv="refresh" content="0;url=${resultUrl}"><script>window.location.replace(${JSON.stringify(resultUrl)});</script></head><body><p>Opening your Love Magic Eye result...</p></body></html>`;
  res.status(200).setHeader('Content-Type', 'text/html; charset=utf-8');
  res.status(200).send(html);
}

