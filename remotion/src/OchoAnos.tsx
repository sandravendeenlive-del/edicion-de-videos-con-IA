import React from 'react';
import {AbsoluteFill, OffthreadVideo, staticFile, useCurrentFrame, interpolate, delayRender, continueRender} from 'remotion';

/* Cápsula de Sandra: "8 años con mi local en un centro comercial en Cúcuta" — mismo estilo que la foto "Donde todo empezó". */
if (typeof document !== 'undefined' && !document.getElementById('ocho-fonts')) {
  const st = document.createElement('style'); st.id = 'ocho-fonts';
  st.textContent = [['M', 'normal', 600, 'montserrat-600'], ['M', 'normal', 700, 'montserrat-700'], ['PF', 'italic', 500, 'playfair-500i']]
    .map(([fam, sty, w, file]) => `@font-face{font-family:'${fam}';font-style:${sty};font-weight:${w};font-display:block;src:url(${staticFile('fonts/' + file + '.woff2')}) format('woff2');}`).join('');
  document.head.appendChild(st);
  const h = delayRender('ocho-fonts');
  Promise.all(['600 40px M', '700 40px M', 'italic 500 40px PF'].map((x) => document.fonts.load(x, 'áéíóúñ'))).then(() => continueRender(h)).catch(() => continueRender(h));
}

export const OCHO_DURATION = 405; // 13.5 s
const FPS = 30, YEL = '#FFD84D';
const ease = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: (x) => 1 - Math.pow(1 - x, 3)});
const rise = (t: number, a: number, px = 34) => ({opacity: ease(t, a, a + 0.6), transform: `translateY(${(1 - ease(t, a, a + 0.6)) * px}px)`});

export const OchoAnos: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const sh = '0 4px 24px rgba(0,0,0,.5)';
  const n = Math.round(interpolate(t, [1.2, 2.2], [1, 8], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: (x) => 1 - Math.pow(1 - x, 2)}));
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <OffthreadVideo src={staticFile('local8.mp4')} muted />
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0) 58%, rgba(0,0,0,.6) 72%, rgba(0,0,0,.72) 84%, rgba(0,0,0,.25) 100%)', opacity: ease(t, 0.3, 1.2)}} />
      <div style={{position: 'absolute', left: 80, right: 80, top: 1290, color: '#fff'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 14, fontFamily: 'M', fontWeight: 700, fontSize: 26, letterSpacing: 7, textShadow: sh, ...rise(t, 0.6, 16)}}>
          <span style={{width: 14, height: 14, borderRadius: 7, background: YEL, boxShadow: `0 0 0 ${4 + 3 * Math.sin(t * 4)}px rgba(255,216,77,.35)`}} />HOY
        </div>
        <div style={{display: 'flex', alignItems: 'baseline', gap: 26, marginTop: 14, ...rise(t, 1.1)}}>
          <span style={{fontFamily: 'M', fontWeight: 700, fontSize: 150, lineHeight: 1, letterSpacing: -4, color: YEL, textShadow: sh, minWidth: 100}}>{n}</span>
          <span style={{fontFamily: 'M', fontWeight: 700, fontSize: 96, lineHeight: 1, letterSpacing: -3, textShadow: sh}}>años</span>
        </div>
        <div style={{fontFamily: 'M', fontWeight: 600, fontSize: 52, lineHeight: 1.15, marginTop: 14, textShadow: sh, ...rise(t, 2.4)}}>con mi local</div>
        <div style={{fontFamily: 'PF', fontStyle: 'italic', fontWeight: 500, fontSize: 50, lineHeight: 1.15, marginTop: 4, textShadow: sh, ...rise(t, 3.0)}}>en un centro comercial en Cúcuta.</div>
      </div>
    </AbsoluteFill>
  );
};
