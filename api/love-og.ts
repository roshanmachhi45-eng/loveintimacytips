import { ImageResponse } from '@vercel/og';
import { createElement } from 'react';

function text(value: unknown, fallback: string, max = 180) {
  if (typeof value !== 'string') return fallback;
  return value.replace(/[<>]/g, '').trim().slice(0, max) || fallback;
}

const el = (
  type: string,
  style: Record<string, string | number>,
  children?: unknown
) => createElement(type, { style }, ...(Array.isArray(children) ? children : children === undefined ? [] : [children]));

async function getLogoDataUri() {
  try {
    const response = await fetch('https://www.loveons.com/images/loveons-logo-card.png');
    if (!response.ok) return null;
    const buffer = Buffer.from(await response.arrayBuffer());
    return `data:image/png;base64,${buffer.toString('base64')}`;
  } catch {
    return null;
  }
}

function scoreTier(score: number) {
  if (score >= 90) return 'WRITTEN IN THE STARS';
  if (score >= 75) return 'A BEAUTIFUL MATCH';
  if (score >= 55) return 'STRONG CONNECTION';
  if (score >= 35) return 'GROWING SPARK';
  return 'OPPOSITES ATTRACT';
}

export default {
  async fetch(request: Request) {
    const url = new URL(request.url, 'https://loveons.com');
    const firstName = text(url.searchParams.get('name'), 'You', 40);
    const partnerName = text(url.searchParams.get('partner'), 'Your Partner', 40);
    const summary = text(url.searchParams.get('summary'), 'A beautiful connection with room to grow together.', 160);
    const parsedScore = Number(url.searchParams.get('score'));
    const score = Number.isFinite(parsedScore) ? Math.max(0, Math.min(100, Math.round(parsedScore))) : 0;

    const logoDataUri = await getLogoDataUri();
    const logo = logoDataUri
      ? createElement('img', {
          src: logoDataUri,
          width: 88,
          height: 88,
          style: { width: '88px', height: '88px', objectFit: 'cover', borderRadius: '50%' },
        })
      : el('div', { width: '88px', height: '88px', borderRadius: '50%', background: '#f43f5e', color: '#fff', fontSize: '48px', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }, 'L');

    // Ring progress: 1080px wide card, ring is 560px. Circumference ~2πr (r=258) ≈ 1621
    const ringLength = 1621;
    const dash = (ringLength * score) / 100;

    const image = el('div', {
      width: '1080px', height: '1920px', display: 'flex', flexDirection: 'column',
      padding: '72px 80px', position: 'relative', overflow: 'hidden', fontFamily: 'Arial, sans-serif',
      background: 'linear-gradient(170deg, #fff8fa 0%, #ffe9f1 45%, #ffe3ee 100%)', color: '#432d3f',
    }, [
      el('div', { position: 'absolute', right: '-260px', top: '-320px', width: '900px', height: '900px', borderRadius: '50%', background: 'rgba(244,63,94,0.10)' }),
      el('div', { position: 'absolute', left: '-300px', bottom: '-380px', width: '940px', height: '940px', borderRadius: '50%', background: 'rgba(236,72,153,0.08)' }),

      // Brand header
      el('div', { display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }, [
        el('div', { display: 'flex', alignItems: 'center', gap: '20px' }, [
          el('div', { display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100px', height: '100px', borderRadius: '50%', background: '#ffffff', border: '2px solid rgba(244,63,94,0.10)', boxShadow: '0 12px 30px rgba(244,63,94,0.14)' }, [logo]),
          el('div', { display: 'flex', flexDirection: 'column' }, [
            el('div', { display: 'flex', fontSize: '44px', fontWeight: 800, color: '#432d3f' }, 'Loveons'),
            el('div', { display: 'flex', marginTop: '6px', fontSize: '19px', color: '#a16d86' }, 'Build Authentic Connections'),
          ]),
        ]),
        el('div', { display: 'flex', padding: '16px 30px', borderRadius: '999px', background: '#ffffff', color: '#c13e69', fontSize: '22px', fontWeight: 800, letterSpacing: '2px', boxShadow: '0 8px 22px rgba(193,62,105,0.10)' }, 'LOVE CALCULATOR'),
      ]),

      // Names + score ring
      el('div', { display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flex: 1, position: 'relative' }, [
        el('div', { display: 'flex', fontSize: '30px', fontWeight: 800, letterSpacing: '4px', color: '#b36d89' }, 'LOVE COMPATIBILITY'),
        el('div', { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '34px', marginTop: '44px', width: '100%' }, [
          el('div', { display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1 }, [
            el('div', { display: 'flex', alignItems: 'center', justifyContent: 'center', width: '128px', height: '128px', borderRadius: '50%', background: 'linear-gradient(145deg, #fff0f5 0%, #fddfea 100%)', border: '5px solid #ffffff', fontSize: '52px', fontWeight: 800, color: '#e33f68', boxShadow: '0 10px 26px rgba(227,63,104,0.16)' }, firstName.slice(0, 1).toUpperCase()),
            el('div', { display: 'flex', marginTop: '20px', fontSize: '38px', fontWeight: 800, color: '#432d3f', textAlign: 'center' }, firstName),
          ]),
          el('div', { display: 'flex', fontSize: '76px', fontWeight: 900, color: '#f43f5e', paddingBottom: '60px' }, '&'),
          el('div', { display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1 }, [
            el('div', { display: 'flex', alignItems: 'center', justifyContent: 'center', width: '128px', height: '128px', borderRadius: '50%', background: 'linear-gradient(145deg, #fff0f5 0%, #fddfea 100%)', border: '5px solid #ffffff', fontSize: '52px', fontWeight: 800, color: '#e33f68', boxShadow: '0 10px 26px rgba(227,63,104,0.16)' }, partnerName.slice(0, 1).toUpperCase()),
            el('div', { display: 'flex', marginTop: '20px', fontSize: '38px', fontWeight: 800, color: '#432d3f', textAlign: 'center' }, partnerName),
          ]),
        ]),

        el('div', { position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', width: '560px', height: '560px', marginTop: '60px' }, [
          createElement('svg', { width: 560, height: 560, viewBox: '0 0 560 560', style: { position: 'absolute', top: 0, left: 0 } }, [
            createElement('circle', { key: 'track', cx: 280, cy: 280, r: 258, fill: 'none', stroke: 'rgba(244,63,94,0.12)', strokeWidth: 34 }),
            createElement('circle', {
              key: 'progress',
              cx: 280, cy: 280, r: 258, fill: 'none',
              stroke: 'url(#loveGrad)', strokeWidth: 34, strokeLinecap: 'round',
              strokeDasharray: `${dash} ${ringLength - dash}`,
              transform: 'rotate(-90 280 280)',
            }),
            createElement('defs', { key: 'defs' },
              createElement('linearGradient', { key: 'grad', id: 'loveGrad', x1: '0%', y1: '0%', x2: '100%', y2: '100%' }, [
                createElement('stop', { key: 's1', offset: '0%', stopColor: '#f43f5e' }),
                createElement('stop', { key: 's2', offset: '100%', stopColor: '#ec4899' }),
              ])
            ),
          ]),
          el('div', { display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }, [
            el('div', { display: 'flex', fontSize: '176px', lineHeight: 1, fontWeight: 900, letterSpacing: '-8px', color: '#e33f68' }, `${score}%`),
            el('div', { display: 'flex', marginTop: '10px', padding: '12px 26px', borderRadius: '999px', background: '#ffffff', fontSize: '22px', fontWeight: 800, letterSpacing: '2px', color: '#c13e69', boxShadow: '0 8px 20px rgba(193,62,105,0.12)' }, scoreTier(score)),
          ]),
        ]),
      ]),

      // Summary
      el('div', { display: 'flex', width: '100%', flexDirection: 'column', alignItems: 'center', paddingBottom: '8px' }, [
        el('div', { display: 'flex', padding: '30px 40px', borderRadius: '30px', background: '#ffffff', border: '1px solid rgba(244,63,94,0.08)', boxShadow: '0 14px 34px rgba(148,74,106,0.08)', maxWidth: '880px' }, [
          el('div', { display: 'flex', textAlign: 'center', fontSize: '30px', lineHeight: 1.4, color: '#704b5c' }, `“${summary}”`),
        ]),
      ]),

      // Footer
      el('div', { display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '2px solid rgba(177,104,135,0.16)', paddingTop: '24px', fontSize: '22px', color: '#9b7184' }, [
        el('div', { display: 'flex', fontWeight: 700 }, 'A personalized Loveons result'),
        el('div', { display: 'flex', fontWeight: 700, color: '#c13e69' }, 'loveons.com'),
      ]),
    ]);

    return new ImageResponse(image, { width: 1080, height: 1920, headers: { 'Cache-Control': 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400' } });
  },
};
