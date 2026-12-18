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

export const CAPSULA_DURATION = 420; // 14 s
const FPS = 30;
const PAPER = '#F6F3EC', INK = '#16120F', MUTED = '#6E655D', RED = '#E0243F', LINE = '#D9D2C6';
const pop = (t: number, at: number, d = 14) => (t < at ? 0 : spring({frame: (t - at) * FPS, fps: FPS, config: {damping: d, stiffness: 150, mass: 0.7}}));
const ease = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: (x) => 1 - Math.pow(1 - x, 3)});
const rise = (t: number, a: number, px = 30) => ({opacity: ease(t, a, a + 0.5), transform: `translateY(${(1 - ease(t, a, a + 0.5)) * px}px)`});
const PW = 560, PH = Math.round(1280 * PW / 591);

/* Cápsula de Sandra v2: "Donde todo empezó" — el live grande y la sala chiquita. */
export const Capsula: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const phone = pop(t, 0.4, 16), pol = pop(t, 4.2, 13);
  return (
    <AbsoluteFill style={{background: PAPER, color: INK, overflow: 'hidden'}}>
      <AbsoluteFill style={{backgroundImage: `linear-gradient(${LINE}55 1px, transparent 1px), linear-gradient(90deg, ${LINE}55 1px, transparent 1px)`, backgroundSize: '60px 60px', opacity: 0.5}} />
      <div style={{position: 'absolute', top: 120, left: 80, right: 80}}>
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', opacity: ease(t, 0.05, 0.4)}}>
          <div style={{fontFamily: 'M', fontWeight: 700, fontSize: 24, letterSpacing: 6, color: RED}}>● LA HISTORIA</div>
          <div style={{fontFamily: 'M', fontWeight: 600, fontSize: 22, letterSpacing: 4, color: MUTED}}>CÁPSULA DE SANDRA</div>
        </div>
        <div style={{height: 2, background: INK, marginTop: 18, transformOrigin: 'left', transform: `scaleX(${ease(t, 0.1, 0.8)})`}} />
        <div style={{marginTop: 30, display: 'flex', alignItems: 'baseline', gap: 22, ...rise(t, 0.25, 24)}}>
          <span style={{fontFamily: 'PF', fontStyle: 'italic', fontWeight: 500, fontSize: 80}}>Donde todo</span>
          <span style={{fontFamily: 'M', fontWeight: 700, fontSize: 80, letterSpacing: -2}}>empezó<span style={{color: RED}}>.</span></span>
        </div>
      </div>

      {/* el live, grande */}
      <div style={{position: 'absolute', left: 70, top: 370, width: PW + 24, borderRadius: 64, background: INK, padding: 12, boxShadow: '0 40px 80px rgba(22,18,15,.25)',
        transform: `translateY(${(1 - phone) * 1100}px) rotate(${-1.5 * phone}deg)`}}>
        <div style={{width: PW, height: PH, borderRadius: 52, overflow: 'hidden'}}>
          <Img src={staticFile('capsula_live.jpg')} style={{width: '100%', height: '100%', display: 'block'}} />
        </div>
      </div>

      {/* texto */}
      <div style={{position: 'absolute', left: 690, top: 470, width: 340}}>
        <div style={{fontFamily: 'PF', fontStyle: 'italic', fontWeight: 500, fontSize: 50, lineHeight: 1.1, ...rise(t, 1.5)}}>Empecé<br />vendiendo</div>
        <div style={{fontFamily: 'M', fontWeight: 700, fontSize: 66, lineHeight: 1.05, letterSpacing: -2, marginTop: 10, ...rise(t, 2.3)}}><span style={{color: RED, fontSize: 96}}>3</span> pijamas</div>
        <div style={{fontFamily: 'M', fontWeight: 500, fontSize: 34, lineHeight: 1.35, color: MUTED, marginTop: 14, ...rise(t, 3.1)}}>en la sala<br />de mi casa.</div>
      </div>

      {/* la sala, chiquita */}
      <div style={{position: 'absolute', left: 676, top: 1000, width: 350, background: '#fff', padding: '16px 16px 0', boxShadow: '0 24px 50px rgba(22,18,15,.25)',
        opacity: Math.min(1, pol * 1.5), transform: `translate(${(1 - pol) * 300}px, ${(1 - pol) * 120}px) rotate(${4 + (1 - pol) * 12}deg)`}}>
        <Img src={staticFile('capsula_sala.jpg')} style={{width: 318, height: 300, objectFit: 'cover', objectPosition: '50% 40%', display: 'block'}} />
        <div style={{fontFamily: 'CV', fontWeight: 700, fontSize: 36, textAlign: 'center', padding: '8px 0 12px', opacity: ease(t, 5.0, 5.6)}}>la sala de mi casa ♡</div>
      </div>

      <div style={{position: 'absolute', left: 700, top: 1500, fontFamily: 'M', fontWeight: 700, fontSize: 26, letterSpacing: 5, color: RED, ...rise(t, 6.5, 16)}}>
        CONTINÚA <span style={{display: 'inline-block', transform: `translateX(${Math.sin(t * 6) * 6}px)`}}>→</span>
      </div>
    </AbsoluteFill>
  );
};
