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

export default {
  async fetch(request: Request) {
    const url = new URL(request.url, 'https://loveons.com');
    const name = text(url.searchParams.get('name'), 'Your Partner', 40);
    const palette = text(url.searchParams.get('palette'), 'Mystic Cosmic', 30);

    const logoDataUri = await getLogoDataUri();
    const logo = logoDataUri
      ? createElement('img', {
          src: logoDataUri,
          width: 88,
          height: 88,
          style: { width: '88px', height: '88px', objectFit: 'cover', borderRadius: '50%' },
        })
      : el('div', { width: '88px', height: '88px', borderRadius: '50%', background: '#8b5cf6', color: '#fff', fontSize: '48px', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }, 'L');

    // Stylized stereogram strip: repeating pattern columns
    const stripColors = ['rgba(139,92,246,0.55)', 'rgba(236,72,153,0.45)', 'rgba(56,189,248,0.40)', 'rgba(232,121,249,0.50)', 'rgba(139,92,246,0.55)', 'rgba(236,72,153,0.45)', 'rgba(56,189,248,0.40)', 'rgba(232,121,249,0.50)'];

    const image = el('div', {
      width: '1080px', height: '1920px', display: 'flex', flexDirection: 'column',
      padding: '72px 80px', position: 'relative', overflow: 'hidden', fontFamily: 'Arial, sans-serif',
      background: 'linear-gradient(170deg, #1e0a3c 0%, #0d0520 55%, #160733 100%)', color: '#e879f9',
    }, [
      el('div', { position: 'absolute', right: '-260px', top: '-320px', width: '900px', height: '900px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(139,92,246,0.28) 0%, rgba(139,92,246,0) 70%)' }),
      el('div', { position: 'absolute', left: '-300px', bottom: '-380px', width: '940px', height: '940px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(236,72,153,0.20) 0%, rgba(236,72,153,0) 70%)' }),

      // Brand header
      el('div', { display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }, [
        el('div', { display: 'flex', alignItems: 'center', gap: '20px' }, [
          el('div', { display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100px', height: '100px', borderRadius: '50%', background: 'rgba(255,255,255,0.96)', border: '2px solid rgba(139,92,246,0.35)', boxShadow: '0 12px 30px rgba(139,92,246,0.35)' }, [logo]),
          el('div', { display: 'flex', flexDirection: 'column' }, [
            el('div', { display: 'flex', fontSize: '44px', fontWeight: 800, color: '#f5d0fe' }, 'Loveons'),
            el('div', { display: 'flex', marginTop: '6px', fontSize: '19px', color: '#a78bfa' }, 'Build Authentic Connections'),
          ]),
        ]),
        el('div', { display: 'flex', padding: '16px 30px', borderRadius: '999px', background: 'rgba(139,92,246,0.16)', color: '#e879f9', fontSize: '22px', fontWeight: 800, letterSpacing: '2px', border: '2px solid rgba(139,92,246,0.5)' }, 'LOVE MAGIC EYE'),
      ]),

      // Center content
      el('div', { display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flex: 1, position: 'relative', width: '100%' }, [
        el('div', { display: 'flex', fontSize: '30px', fontWeight: 800, letterSpacing: '4px', color: '#a78bfa' }, 'COSMIC AURA CHART'),

        el('div', { display: 'flex', fontSize: '84px', fontWeight: 900, color: '#ffffff', textAlign: 'center', marginTop: '24px', lineHeight: 1.05, maxWidth: '900px' }, `${name}'s Aura`),

        // Stereogram panel
        el('div', {
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          width: '800px', height: '800px', marginTop: '56px', borderRadius: '48px', overflow: 'hidden', position: 'relative',
          background: 'linear-gradient(160deg, #2b1055 0%, #12063a 100%)',
          border: '3px solid rgba(232,121,249,0.35)', boxShadow: '0 0 90px rgba(139,92,246,0.35)',
        }, [
          el('div', { position: 'absolute', left: '50%', top: '50%', width: '260px', height: '260px', marginLeft: '-130px', marginTop: '-130px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(232,121,249,0.85) 0%, rgba(139,92,246,0.35) 55%, rgba(18,6,58,0) 75%)' }),
          el('div', { display: 'flex', flexDirection: 'row', width: '100%', height: '100%' }, stripColors.map((color, i) =>
            el('div', { key: String(i), display: 'flex', flex: 1, height: '100%', marginRight: i < stripColors.length - 1 ? '2px' : '0', background: `linear-gradient(180deg, ${color} 0%, rgba(18,6,58,0.6) 100%)`, opacity: 0.5 })
          )),
          el('div', { position: 'absolute', left: '50%', top: '50%', marginLeft: '-150px', marginTop: '-56px', display: 'flex', width: '300px', height: '112px', alignItems: 'center', justifyContent: 'center', borderRadius: '999px', background: 'rgba(13,5,32,0.82)', border: '2px solid rgba(232,121,249,0.5)', flexDirection: 'column' }, [
            el('div', { display: 'flex', fontSize: '44px', lineHeight: 1 }, '\u{1F441}'),
            el('div', { display: 'flex', marginTop: '8px', fontSize: '20px', fontWeight: 800, letterSpacing: '2px', color: '#f5d0fe' }, 'CAN YOU SEE IT?'),
          ]),
        ]),

        el('div', { display: 'flex', maxWidth: '860px', marginTop: '52px', textAlign: 'center', fontSize: '30px', lineHeight: 1.4, color: '#c4b5fd' }, `Relax your vision and decode the hidden holographic aura of ${name}.`),

        el('div', { display: 'flex', marginTop: '26px', padding: '14px 34px', borderRadius: '999px', background: 'rgba(139,92,246,0.2)', border: '1px solid rgba(232,121,249,0.4)', fontSize: '24px', fontWeight: 800, letterSpacing: '1px', color: '#f5d0fe' }, `${palette} Pattern`),
      ]),

      // Footer
      el('div', { display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '2px solid rgba(139,92,246,0.25)', paddingTop: '24px', fontSize: '22px', color: '#a78bfa' }, [
        el('div', { display: 'flex', fontWeight: 700 }, 'A personalized Loveons result'),
        el('div', { display: 'flex', fontWeight: 700, color: '#f5d0fe' }, 'loveons.com'),
      ]),
    ]);

    return new ImageResponse(image, { width: 1080, height: 1920, headers: { 'Cache-Control': 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400' } });
  },
};
