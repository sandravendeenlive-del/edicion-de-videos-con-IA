import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame, spring, interpolate, delayRender, continueRender} from 'remotion';

/* Cápsula de Sandra: "Así empezó todo" — la sala, 3 pijamas, primeros lives. Estilo editorial claro. */
if (typeof document !== 'undefined' && !document.getElementById('blq-fonts')) {
  const st = document.createElement('style');
  st.id = 'blq-fonts';
  st.textContent = [['M', 'normal', 500, 'montserrat-500'], ['M', 'normal', 600, 'montserrat-600'], ['M', 'normal', 700, 'montserrat-700'],
    ['PF', 'italic', 500, 'playfair-500i'], ['PF', 'italic', 600, 'playfair-600i'], ['PF', 'normal', 500, 'playfair-500']]
    .map(([fam, sty, w, file]) => `@font-face{font-family:'${fam}';font-style:${sty};font-weight:${w};font-display:block;src:url(${staticFile('fonts/' + file + '.woff2')}) format('woff2');}`).join('');
  document.head.appendChild(st);
  const h = delayRender('blq-fonts');
  Promise.all(['500 40px M', '600 40px M', '700 40px M', 'italic 500 40px PF', 'italic 600 40px PF', '500 40px PF'].map((x) => document.fonts.load(x, 'áéíóúñ¿?')))
    .then(() => continueRender(h)).catch(() => continueRender(h));
}
if (typeof document !== 'undefined' && !document.getElementById('cap-fonts')) {
  const st = document.createElement('style'); st.id = 'cap-fonts';
  st.textContent = `@font-face{font-family:'CV';font-weight:700;font-display:block;src:url(${staticFile('fonts/caveat-700.woff2')}) format('woff2');}`;
  document.head.appendChild(st);
  const h = delayRender('cap-fonts');
  document.fonts.load('700 40px CV', 'áéíóú♡').then(() => continueRender(h)).catch(() => continueRender(h));
}

export const CAPSULA_DURATION = 360; // 12 s
const FPS = 30;
const RED = '#FE2C55';
const IW = Math.round(591 * 1920 / 1280); // captura completa, ajustada al alto
const pop = (t: number, at: number, d = 14) => (t < at ? 0 : spring({frame: (t - at) * FPS, fps: FPS, config: {damping: d, stiffness: 140, mass: 0.7}}));
const ease = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: (x) => 1 - Math.pow(1 - x, 3)});
const rise = (t: number, a: number, px = 34) => ({opacity: ease(t, a, a + 0.6), transform: `translateY(${(1 - ease(t, a, a + 0.6)) * px}px)`});

/* Cápsula de Sandra v3: el live a pantalla completa y la sala en un círculo al lado. */
export const Capsula: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const zoom = 1 + 0.03 * ease(t, 0, 12);
  const c = pop(t, 2.8, 12);
  const sh = '0 4px 24px rgba(0,0,0,.45)';
  return (
    <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, #3d3e40 0%, #2e2c2d 35%, #261f1a 65%, #070506 92%)'}} />
      <AbsoluteFill style={{transform: `scale(${zoom})`}}>
        <Img src={staticFile('capsula_live.jpg')} style={{position: 'absolute', left: (1080 - IW) / 2, top: 0, width: IW, height: 1920, boxShadow: '0 0 60px rgba(0,0,0,.5)'}} />
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0) 40%, rgba(0,0,0,.55) 52%, rgba(0,0,0,.7) 68%, rgba(0,0,0,.35) 85%, rgba(0,0,0,0) 100%)', opacity: ease(t, 0.3, 1.2)}} />

      <div style={{position: 'absolute', left: 80, top: 985, color: '#fff'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 14, fontFamily: 'M', fontWeight: 700, fontSize: 26, letterSpacing: 7, textShadow: sh, ...rise(t, 0.7, 16)}}>
          <span style={{width: 14, height: 14, borderRadius: 7, background: RED, boxShadow: `0 0 0 ${4 + 3 * Math.sin(t * 4)}px rgba(254,44,85,.35)`}} />DONDE TODO EMPEZÓ
        </div>
        <div style={{fontFamily: 'M', fontWeight: 600, fontSize: 58, lineHeight: 1.1, marginTop: 26, textShadow: sh, ...rise(t, 1.3)}}>Empecé vendiendo</div>
        <div style={{fontFamily: 'M', fontWeight: 700, fontSize: 112, lineHeight: 1, letterSpacing: -3, marginTop: 4, textShadow: sh, ...rise(t, 1.9)}}><span style={{color: RED}}>3</span> pijamas</div>
      </div>
      <div style={{position: 'absolute', left: 80, top: 1235, color: '#fff', fontFamily: 'PF', fontStyle: 'italic', fontWeight: 500, fontSize: 56, textShadow: sh, ...rise(t, 2.4)}}>
        en la sala de mi casa.
      </div>

      {/* la sala en círculo */}
      <div style={{position: 'absolute', left: 742, top: 960, width: 270, textAlign: 'center', opacity: Math.min(1, c * 1.5), transform: `scale(${0.6 + 0.4 * c})`}}>
        <div style={{width: 270, height: 270, borderRadius: 135, overflow: 'hidden', border: '7px solid #fff', boxShadow: '0 18px 40px rgba(0,0,0,.5)', boxSizing: 'border-box'}}>
          <Img src={staticFile('capsula_sala.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '45% 45%', transform: `scale(${1.15 - 0.1 * ease(t, 2.8, 12)})`}} />
        </div>
        <div style={{marginTop: 14, fontFamily: 'M', fontWeight: 600, fontSize: 22, letterSpacing: 3, lineHeight: 1.35, color: '#fff', textShadow: sh, opacity: ease(t, 3.5, 4.1)}}>EN LA SALA<br />DE MI CASA</div>
      </div>
    </AbsoluteFill>
  );
};
