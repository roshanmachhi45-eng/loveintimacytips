import { ImageResponse } from '@vercel/og';
import { createElement } from 'react';

function text(value: unknown, fallback: string, max = 160) {
  if (typeof value !== 'string') return fallback;
  return value.replace(/[<>]/g, '').trim().slice(0, max) || fallback;
}

function color(value: unknown, fallback: string) {
  if (typeof value !== 'string') return fallback;
  return /^#[0-9a-fA-F]{6}$/.test(value.trim()) ? value.trim() : fallback;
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

const DISCLAIMER =
  'Disclaimer: For entertainment and romantic inspiration only. Not a scientific prediction.';

const STARS: [number, number, number][] = [
  [8, 12, 3], [19, 25, 2], [85, 11, 3.2], [92, 29, 2], [12, 42, 1.8],
  [78, 37, 3.2], [90, 53, 1.8], [7, 65, 3.2], [24, 72, 2], [83, 76, 3.2],
  [15, 88, 1.8], [94, 91, 2], [35, 9, 1.8], [67, 18, 2], [6, 31, 1.8],
  [95, 43, 2], [28, 56, 1.8], [72, 61, 2], [42, 81, 3.2], [62, 91, 1.8],
  [48, 16, 1.8], [56, 70, 2],
];

function createStarField() {
  return createElement(
    'svg',
    { width: 1080, height: 1920, viewBox: '0 0 1080 1920', style: { position: 'absolute', top: 0, left: 0, width: '1080px', height: '1920px' } },
    STARS.map(([x, y, r], index) =>
      createElement('circle', {
        key: index,
        cx: (x / 100) * 1080,
        cy: (y / 100) * 1920,
        r,
        fill: '#ffffff',
        opacity: index % 3 === 0 ? 0.95 : 0.55,
      })
    )
  );
}

function createPlanetArtwork(primary: string, secondary: string, glow: string) {
  return createElement(
    'svg',
    { width: 700, height: 590, viewBox: '0 0 320 270' },
    [
      createElement(
        'defs',
        { key: 'defs' },
        [
          createElement('radialGradient', { key: 'surface', id: 'ogPlanetSurface', cx: '30%', cy: '25%', r: '80%' }, [
            createElement('stop', { key: 'a', offset: '0%', stopColor: '#ffffff', stopOpacity: '0.95' }),
            createElement('stop', { key: 'b', offset: '22%', stopColor: secondary }),
            createElement('stop', { key: 'c', offset: '62%', stopColor: primary }),
            createElement('stop', { key: 'd', offset: '100%', stopColor: '#130b31' }),
          ]),
          createElement('linearGradient', { key: 'ring', id: 'ogPlanetRing', x1: '0%', y1: '0%', x2: '100%', y2: '100%' }, [
            createElement('stop', { key: 'a', offset: '0%', stopColor: '#ffffff', stopOpacity: '0.1' }),
            createElement('stop', { key: 'b', offset: '40%', stopColor: secondary }),
            createElement('stop', { key: 'c', offset: '70%', stopColor: primary }),
            createElement('stop', { key: 'd', offset: '100%', stopColor: '#ffffff', stopOpacity: '0.25' }),
          ]),
          createElement('radialGradient', { key: 'glow', id: 'ogPlanetGlow' }, [
            createElement('stop', { key: 'a', offset: '0%', stopColor: glow, stopOpacity: '0.65' }),
            createElement('stop', { key: 'b', offset: '65%', stopColor: glow, stopOpacity: '0.16' }),
            createElement('stop', { key: 'c', offset: '100%', stopColor: glow, stopOpacity: '0' }),
          ]),
          createElement('clipPath', { key: 'clip', id: 'ogPlanetClip' }, [
            createElement('circle', { key: 'c', cx: '160', cy: '126', r: '68' }),
          ]),
        ]
      ),
      createElement('circle', { key: 'glowCircle', cx: '160', cy: '126', r: '112', fill: 'url(#ogPlanetGlow)' }),
      createElement('circle', { key: 'softShadow', cx: '160', cy: '126', r: '78', fill: glow, opacity: '0.18' }),
      createElement('ellipse', { key: 'ringBack', cx: '160', cy: '143', rx: '112', ry: '32', transform: 'rotate(-19 160 143)', fill: 'none', stroke: 'url(#ogPlanetRing)', strokeWidth: '2.5', opacity: '0.9' }),
      createElement('circle', { key: 'planet', cx: '160', cy: '126', r: '68', fill: 'url(#ogPlanetSurface)' }),
      createElement('g', { key: 'bands', clipPath: 'url(#ogPlanetClip)' }, [
        createElement('path', { key: 'w1', d: 'M75 112 Q110 75 145 104 T220 91 T250 119', fill: 'none', stroke: '#ffffff', strokeWidth: '12', opacity: '0.12' }),
        createElement('path', { key: 'b1', d: 'M80 151 Q122 125 153 150 T222 139 T244 165', fill: 'none', stroke: secondary, strokeWidth: '17', opacity: '0.35' }),
        createElement('path', { key: 'w2', d: 'M92 178 Q132 150 163 177 T223 163', fill: 'none', stroke: '#ffffff', strokeWidth: '5', opacity: '0.18' }),
        createElement('circle', { key: 'c1', cx: '124', cy: '93', r: '14', fill: '#ffffff', opacity: '0.1' }),
        createElement('circle', { key: 'c2', cx: '193', cy: '153', r: '22', fill: '#170b35', opacity: '0.12' }),
      ]),
      createElement('circle', { key: 'rim', cx: '160', cy: '126', r: '68', fill: 'none', stroke: '#ffffff', strokeWidth: '1', opacity: '0.65' }),
      createElement('path', { key: 'shine', d: 'M120 77 Q140 61 161 62', fill: 'none', stroke: '#ffffff', strokeWidth: '3', strokeLinecap: 'round', opacity: '0.7' }),
      createElement('ellipse', { key: 'ringFront', cx: '160', cy: '143', rx: '112', ry: '32', transform: 'rotate(-19 160 143)', fill: 'none', stroke: primary, strokeWidth: '3', strokeDasharray: '78 240', strokeLinecap: 'round' }),
      createElement('circle', { key: 'd1', cx: '78', cy: '171', r: '3', fill: '#ffffff' }),
      createElement('circle', { key: 'd2', cx: '244', cy: '107', r: '2.5', fill: '#ffffff' }),
      createElement('circle', { key: 'd3', cx: '222', cy: '57', r: '2', fill: secondary }),
    ]
  );
}

function createGemstoneArtwork(primary: string, secondary: string, glow: string) {
  return createElement(
    'svg',
    { width: 110, height: 106, viewBox: '0 0 150 145' },
    [
      createElement(
        'defs',
        { key: 'defs' },
        [
          createElement('linearGradient', { key: 'gem', id: 'ogGemSurface', x1: '0%', y1: '0%', x2: '100%', y2: '100%' }, [
            createElement('stop', { key: 'a', offset: '0%', stopColor: '#ffffff' }),
            createElement('stop', { key: 'b', offset: '28%', stopColor: secondary }),
            createElement('stop', { key: 'c', offset: '62%', stopColor: primary }),
            createElement('stop', { key: 'd', offset: '100%', stopColor: '#1b0c3b' }),
          ]),
          createElement('radialGradient', { key: 'glow', id: 'ogGemGlow' }, [
            createElement('stop', { key: 'a', offset: '0%', stopColor: glow, stopOpacity: '0.65' }),
            createElement('stop', { key: 'b', offset: '100%', stopColor: glow, stopOpacity: '0' }),
          ]),
        ]
      ),
      createElement('circle', { key: 'glowCircle', cx: '75', cy: '73', r: '61', fill: 'url(#ogGemGlow)' }),
      createElement('circle', { key: 'softShadow', cx: '75', cy: '73', r: '37', fill: glow, opacity: '0.28' }),
      createElement('g', { key: 'gem', transform: 'translate(75 70)' }, [
        createElement('path', { key: 'body', d: 'M-36 -17 L-17 -37 L17 -37 L36 -17 L26 20 L0 40 L-26 20 Z', fill: 'url(#ogGemSurface)', stroke: '#ffffff', strokeWidth: '1.2', strokeOpacity: '0.85' }),
        createElement('path', { key: 'facet1', d: 'M-36 -17 L-17 -37 L-10 -10 L0 40 L-26 20 Z', fill: '#ffffff', opacity: '0.2' }),
        createElement('path', { key: 'facet2', d: 'M-17 -37 L17 -37 L0 -10 Z', fill: '#ffffff', opacity: '0.75' }),
        createElement('path', { key: 'facet3', d: 'M-17 -37 L-10 -10 L-36 -17 Z', fill: secondary, opacity: '0.9' }),
        createElement('path', { key: 'facet4', d: 'M17 -37 L10 -10 L36 -17 Z', fill: primary, opacity: '0.8' }),
        createElement('path', { key: 'facet5', d: 'M-36 -17 L-10 -10 L0 40 L-26 20 Z', fill: primary, opacity: '0.65' }),
        createElement('path', { key: 'facet6', d: 'M36 -17 L10 -10 L0 40 L26 20 Z', fill: '#14082f', opacity: '0.45' }),
        createElement('path', { key: 'facet7', d: 'M-10 -10 L10 -10 L0 40 Z', fill: secondary, opacity: '0.75' }),
        createElement('path', { key: 'facet8', d: 'M-17 -37 L-10 -10 L10 -10 L17 -37', fill: 'none', stroke: '#ffffff', strokeWidth: '0.8', opacity: '0.75' }),
      ]),
      createElement('path', { key: 'spark1', d: 'M27 29 L31 39 L41 43 L31 47 L27 57 L23 47 L13 43 L23 39 Z', fill: '#ffffff' }),
      createElement('path', { key: 'spark2', d: 'M119 90 L122 97 L129 100 L122 103 L119 110 L116 103 L109 100 L116 97 Z', fill: '#ffffff' }),
      createElement('circle', { key: 'd1', cx: '112', cy: '29', r: '2', fill: '#ffffff' }),
      createElement('circle', { key: 'd2', cx: '39', cy: '107', r: '1.8', fill: secondary }),
    ]
  );
}

function createHeartGlyph(color: string) {
  return createElement(
    'svg',
    { width: 34, height: 30, viewBox: '0 0 48 48' },
    createElement('path', {
      d: 'M24 40.2C22.8 39.1 8 28.7 8 17.7C8 11.8 12.2 8 17.4 8C20.5 8 23 9.7 24 12.1C25 9.7 27.5 8 30.6 8C35.8 8 40 11.8 40 17.7C40 28.7 25.2 39.1 24 40.2Z',
      fill: color,
    })
  );
}

export default {
  async fetch(request: Request) {
    const url = new URL(request.url, 'https://loveons.com');
    const name = text(url.searchParams.get('name'), 'Your Love', 40);
    const planetName = text(url.searchParams.get('planet'), 'Venus', 30);
    const gemstoneName = text(url.searchParams.get('gem'), 'Opal', 30);
    const loveMessage = text(url.searchParams.get('msg'), 'Your heart shines with romance, tenderness and beautiful possibilities.', 180);
    const primaryColor = color(url.searchParams.get('c1'), '#ff69c9');
    const secondaryColor = color(url.searchParams.get('c2'), '#c084fc');
    const glowColor = color(url.searchParams.get('cg'), '#ff4fd8');
    const bgColor = color(url.searchParams.get('bg'), '#260b3f');

    const logoDataUri = await getLogoDataUri();
    const logo = logoDataUri
      ? createElement('img', {
          src: logoDataUri,
          width: 88,
          height: 88,
          style: { width: '88px', height: '88px', objectFit: 'cover', borderRadius: '50%' },
        })
      : el('div', { width: '88px', height: '88px', borderRadius: '50%', background: primaryColor, color: '#fff', fontSize: '48px', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }, 'L');

    const image = el('div', {
      width: '1080px', height: '1920px', display: 'flex', flexDirection: 'column',
      padding: '80px 88px 56px 88px', position: 'relative', overflow: 'hidden', fontFamily: 'Arial, sans-serif', color: '#ffffff',
      background: `
        radial-gradient(ellipse at 12% 12%, ${primaryColor}35 0%, rgba(0,0,0,0) 42%),
        radial-gradient(ellipse at 90% 55%, ${secondaryColor}30 0%, rgba(0,0,0,0) 42%),
        linear-gradient(155deg, ${bgColor} 0%, #09071b 58%, ${bgColor} 100%)
      `,
    }, [
      createStarField(),

      // Orbit rings + diamond paths (site decorations)
      el('div', { position: 'absolute', left: '50%', top: '47%', width: '780px', height: '780px', marginLeft: '-390px', marginTop: '-390px', borderRadius: '50%', border: `2px solid ${secondaryColor}4D` }),
      el('div', { position: 'absolute', left: '50%', top: '47%', width: '930px', height: '930px', marginLeft: '-465px', marginTop: '-465px', borderRadius: '50%', border: `2px dashed ${primaryColor}73` }),
      el('div', { position: 'absolute', left: '50%', top: '47%', width: '820px', height: '820px', marginLeft: '-410px', marginTop: '-410px', border: '1px solid rgba(255,255,255,0.16)', transform: 'rotate(45deg)' }),
      el('div', { position: 'absolute', left: '50%', top: '47%', width: '660px', height: '660px', marginLeft: '-330px', marginTop: '-330px', border: `1px solid ${secondaryColor}33`, transform: 'rotate(45deg)' }),

      // Brand header
      el('div', { display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', zIndex: 10 }, [
        el('div', { display: 'flex', alignItems: 'center', gap: '18px' }, [
          el('div', { display: 'flex', alignItems: 'center', justifyContent: 'center', width: '96px', height: '96px', borderRadius: '50%', background: 'rgba(255,255,255,0.95)', boxShadow: `0 0 30px ${glowColor}55` }, [logo]),
          el('div', { display: 'flex', flexDirection: 'column' }, [
            el('div', { display: 'flex', fontSize: '42px', fontWeight: 800, color: '#ffffff' }, 'Loveons'),
            el('div', { display: 'flex', marginTop: '6px', fontSize: '18px', fontWeight: 600, color: secondaryColor }, 'Build Authentic Connections'),
          ]),
        ]),
        el('div', { display: 'flex', padding: '14px 26px', borderRadius: '999px', background: 'rgba(255,255,255,0.08)', border: `1px solid ${primaryColor}66`, fontSize: '20px', fontWeight: 800, letterSpacing: '2px', color: secondaryColor }, 'COSMIC LOVE'),
      ]),

      // Title
      el('div', { display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '48px', zIndex: 10 }, [
        el('div', { display: 'flex', fontSize: '24px', fontWeight: 800, letterSpacing: '6px', color: secondaryColor }, 'LOVEONS • COSMIC LOVE'),
        el('div', { display: 'flex', alignItems: 'center', gap: '16px', marginTop: '18px' }, [
          el('div', { display: 'flex', width: '56px', height: '2px', background: primaryColor }),
          el('div', { display: 'flex', fontSize: '22px', fontWeight: 600, letterSpacing: '3px', color: secondaryColor }, 'YOUR COSMIC UNIVERSE'),
          el('div', { display: 'flex', width: '56px', height: '2px', background: primaryColor }),
        ]),
        el('div', { display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '20px', textAlign: 'center' }, [
          el('div', { display: 'flex', fontSize: '92px', fontWeight: 700, lineHeight: 1.05, color: '#ffffff', textShadow: `0 0 44px ${glowColor}90` }, 'The Universe'),
          el('div', { display: 'flex', fontSize: '92px', fontWeight: 700, lineHeight: 1.05, color: primaryColor, textShadow: `0 0 44px ${glowColor}90` }, `of ${name}`),
        ]),
        el('div', { display: 'flex', marginTop: '16px', fontSize: '26px', color: 'rgba(255,255,255,0.65)' }, 'A little universe made just for you'),
      ]),

      // Planet artwork
      el('div', { display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 1, zIndex: 10 }, [
        createPlanetArtwork(primaryColor, secondaryColor, glowColor),
      ]),

      // Planet + gemstone info
      el('div', { display: 'flex', gap: '24px', width: '100%', zIndex: 10 }, [
        el('div', { display: 'flex', flex: 1, flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '28px 20px', borderRadius: '28px', background: 'rgba(255,255,255,0.04)', border: `2px solid ${primaryColor}55` }, [
          el('div', { display: 'flex', fontSize: '20px', fontWeight: 700, letterSpacing: '3px', color: 'rgba(255,255,255,0.55)' }, 'YOUR PLANET'),
          el('div', { display: 'flex', marginTop: '12px', fontSize: '46px', fontWeight: 700, color: primaryColor }, planetName),
          el('div', { display: 'flex', marginTop: '10px', fontSize: '22px', color: 'rgba(255,255,255,0.6)' }, 'Cosmic guide'),
        ]),
        el('div', { display: 'flex', flex: 1, flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '28px 20px', borderRadius: '28px', background: 'rgba(255,255,255,0.04)', border: `2px solid ${secondaryColor}55` }, [
          el('div', { display: 'flex', fontSize: '20px', fontWeight: 700, letterSpacing: '3px', color: 'rgba(255,255,255,0.55)' }, 'YOUR GEMSTONE'),
          el('div', { display: 'flex', marginTop: '8px' }, [createGemstoneArtwork(primaryColor, secondaryColor, glowColor)]),
          el('div', { display: 'flex', marginTop: '8px', fontSize: '40px', fontWeight: 700, color: secondaryColor }, gemstoneName),
          el('div', { display: 'flex', marginTop: '10px', fontSize: '22px', color: 'rgba(255,255,255,0.6)' }, 'Cosmic gemstone'),
        ]),
      ]),

      // Message box
      el('div', { display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', marginTop: '28px', padding: '30px 36px', borderRadius: '28px', background: 'linear-gradient(135deg, rgba(255,255,255,0.07), rgba(255,255,255,0.02))', border: `2px solid ${primaryColor}60`, zIndex: 10 }, [
        el('div', { display: 'flex', alignItems: 'center', gap: '14px' }, [
          createHeartGlyph(primaryColor),
          createHeartGlyph(secondaryColor),
          createHeartGlyph(primaryColor),
        ]),
        el('div', { display: 'flex', marginTop: '14px', fontSize: '22px', fontWeight: 700, letterSpacing: '3px', color: secondaryColor }, 'A MESSAGE FOR YOUR HEART'),
        el('div', { display: 'flex', marginTop: '14px', fontSize: '30px', lineHeight: 1.4, color: 'rgba(255,255,255,0.9)', textAlign: 'center' }, loveMessage),
        el('div', { display: 'flex', marginTop: '14px', fontSize: '22px', fontStyle: 'italic', color: 'rgba(255,255,255,0.65)', textAlign: 'center' }, 'The universe is full of little moments worth cherishing.'),
      ]),

      // Footer
      el('div', { display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '30px', zIndex: 10 }, [
        el('div', { display: 'flex', width: '120px', height: '2px', background: `linear-gradient(90deg, rgba(0,0,0,0), ${secondaryColor}, rgba(0,0,0,0))` }),
        el('div', { display: 'flex', marginTop: '14px', fontSize: '20px', fontWeight: 700, letterSpacing: '3px', color: secondaryColor }, 'MADE OF STARS • MADE FOR LOVE'),
        el('div', { display: 'flex', marginTop: '10px', fontSize: '20px', color: 'rgba(255,255,255,0.45)' }, 'A creative cosmic reflection by Loveons • loveons.com'),
        el('div', { display: 'flex', marginTop: '8px', fontSize: '17px', color: 'rgba(255,255,255,0.4)', textAlign: 'center' }, DISCLAIMER),
      ]),
    ]);

    return new ImageResponse(image, { width: 1080, height: 1920, headers: { 'Cache-Control': 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400' } });
  },
};
