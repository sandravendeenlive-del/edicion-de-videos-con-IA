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

export const CAPSULA_DURATION = 780; // 26 s
const FPS = 30;
const PAPER = '#F6F3EC', INK = '#16120F', MUTED = '#6E655D', RED = '#E0243F', LINE = '#D9D2C6';
const pop = (t: number, at: number, d = 14) => (t < at ? 0 : spring({frame: (t - at) * FPS, fps: FPS, config: {damping: d, stiffness: 150, mass: 0.7}}));
const ease = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: (x) => 1 - Math.pow(1 - x, 3)});
const vis = (t: number, a: number, b: number) => Math.min(ease(t, a, a + 0.35), 1 - ease(t, b - 0.35, b));
const rise = (t: number, a: number, px = 30) => ({opacity: ease(t, a, a + 0.5), transform: `translateY(${(1 - ease(t, a, a + 0.5)) * px}px)`});
const S1 = [0, 9], S2 = [9, 18], S3 = [18, 26];
const PW = 500, SC = PW / 591;

export const Capsula: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const v1 = vis(t, S1[0], S1[1]), v2 = vis(t, S2[0], S2[1]), v3 = ease(t, S3[0], S3[0] + 0.4);
  const pol = pop(t, 0.5, 16), phone = pop(t, S2[0] + 0.4, 16), ring = ease(t, S2[0] + 2.0, S2[0] + 2.6);
  return (
    <AbsoluteFill style={{background: PAPER, color: INK, overflow: 'hidden'}}>
      <AbsoluteFill style={{backgroundImage: `linear-gradient(${LINE}55 1px, transparent 1px), linear-gradient(90deg, ${LINE}55 1px, transparent 1px)`, backgroundSize: '60px 60px', opacity: 0.5}} />
      <div style={{position: 'absolute', top: 130, left: 90, right: 90}}>
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', opacity: ease(t, 0.05, 0.4)}}>
          <div style={{fontFamily: 'M', fontWeight: 700, fontSize: 24, letterSpacing: 6, color: RED}}>● LA HISTORIA</div>
          <div style={{fontFamily: 'M', fontWeight: 600, fontSize: 22, letterSpacing: 4, color: MUTED}}>CÁPSULA DE SANDRA</div>
        </div>
        <div style={{height: 2, background: INK, marginTop: 18, transformOrigin: 'left', transform: `scaleX(${ease(t, 0.1, 0.8)})`}} />
        <div style={{marginTop: 34, ...rise(t, 0.25, 24)}}>
          <div style={{fontFamily: 'PF', fontStyle: 'italic', fontWeight: 500, fontSize: 84, lineHeight: 1}}>Así empezó</div>
          <div style={{fontFamily: 'M', fontWeight: 700, fontSize: 86, lineHeight: 1.05, letterSpacing: -2}}>todo<span style={{color: RED}}>.</span></div>
        </div>
      </div>

      {/* 1: la sala */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 500, opacity: v1}}>
        <div style={{position: 'absolute', left: 180, width: 720, background: '#fff', padding: '22px 22px 0', boxShadow: '0 40px 80px rgba(22,18,15,.22)',
          transform: `translateY(${(1 - pol) * 900}px) rotate(${-2.5 * pol}deg)`}}>
          <Img src={staticFile('capsula_sala.jpg')} style={{width: 676, height: 640, objectFit: 'cover', objectPosition: '50% 40%', display: 'block'}} />
          <div style={{fontFamily: 'CV', fontWeight: 700, fontSize: 52, color: INK, textAlign: 'center', padding: '14px 0 18px', opacity: ease(t, 1.6, 2.2)}}>la sala de mi casa ♡</div>
        </div>
        <div style={{position: 'absolute', left: 90, right: 90, top: 870, textAlign: 'center'}}>
          <div style={{fontFamily: 'PF', fontStyle: 'italic', fontWeight: 500, fontSize: 60, lineHeight: 1.1, ...rise(t, 3.0)}}>Sin estudio. Sin bodega.</div>
          <div style={{fontFamily: 'M', fontWeight: 500, fontSize: 32, lineHeight: 1.4, color: MUTED, marginTop: 16, ...rise(t, 4.6)}}>Solo un aro de luz, un celular<br />y la ropa encima del escritorio.</div>
        </div>
      </div>

      {/* 2: primeros lives */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 520, opacity: v2}}>
        <div style={{position: 'absolute', left: 90, top: 0, width: PW + 24, borderRadius: 60, background: INK, padding: 12, boxShadow: '0 40px 80px rgba(22,18,15,.25)',
          transform: `translateY(${(1 - phone) * 900}px) rotate(${-2 * phone}deg)`}}>
          <div style={{position: 'relative', width: PW, height: Math.round(1280 * SC), borderRadius: 48, overflow: 'hidden'}}>
            <Img src={staticFile('capsula_live.jpg')} style={{width: '100%', height: '100%', display: 'block'}} />
            <div style={{position: 'absolute', left: 470 * SC, top: 80 * SC, width: 72 * SC, height: 44 * SC, border: `4px solid ${RED}`, borderRadius: 30, opacity: ring, transform: `scale(${1.4 - 0.4 * ring})`}} />
          </div>
        </div>
        <div style={{position: 'absolute', left: 650, top: 40, width: 350}}>
          <svg width={120} height={70} viewBox="0 0 120 70" style={{marginLeft: -118, marginTop: 20, opacity: ease(t, S2[0] + 2.4, S2[0] + 2.9)}}><path d="M110 60 C 80 55, 40 50, 8 12" fill="none" stroke={RED} strokeWidth={4} strokeLinecap="round" /><path d="M8 12 l2 18 M8 12 l17 6" stroke={RED} strokeWidth={4} strokeLinecap="round" /></svg>
          <div style={{...rise(t, S2[0] + 2.6, 0)}}>
            <div style={{fontFamily: 'M', fontWeight: 700, fontSize: 64, lineHeight: 1, color: RED}}>13</div>
            <div style={{fontFamily: 'M', fontWeight: 600, fontSize: 28, lineHeight: 1.3, color: INK, marginTop: 6}}>personas viéndome</div>
          </div>
        </div>
        <div style={{position: 'absolute', left: 650, top: 430, width: 360}}>
          <div style={{fontFamily: 'M', fontWeight: 700, fontSize: 24, letterSpacing: 4, color: MUTED, ...rise(t, S2[0] + 4.0)}}>MIS PRIMEROS LIVES</div>
          <div style={{fontFamily: 'PF', fontStyle: 'italic', fontWeight: 500, fontSize: 50, lineHeight: 1.1, marginTop: 14, ...rise(t, S2[0] + 4.4)}}>vendiendo solo</div>
          <div style={{fontFamily: 'M', fontWeight: 700, fontSize: 72, lineHeight: 1.05, letterSpacing: -2, ...rise(t, S2[0] + 5.2)}}><span style={{color: RED}}>3</span> pijamas.</div>
        </div>
      </div>

      {/* 3: cierre */}
      <div style={{position: 'absolute', left: 90, right: 90, top: 700, opacity: v3, textAlign: 'center'}}>
        <div style={{fontFamily: 'M', fontWeight: 700, fontSize: 24, letterSpacing: 6, color: MUTED, ...rise(t, S3[0] + 0.3)}}>DE LA SALA AL LIVE</div>
        <div style={{fontFamily: 'PF', fontStyle: 'italic', fontWeight: 500, fontSize: 96, lineHeight: 1.05, marginTop: 40, ...rise(t, S3[0] + 0.7)}}>Todo empezó</div>
        <div style={{fontFamily: 'M', fontWeight: 700, fontSize: 92, lineHeight: 1.05, letterSpacing: -3, ...rise(t, S3[0] + 1.4)}}>con <span style={{color: RED}}>3</span> prendas.</div>
        <div style={{height: 2, width: 160, background: INK, margin: '60px auto 50px', transform: `scaleX(${ease(t, S3[0] + 2.6, S3[0] + 3.2)})`}} />
        <div style={{fontFamily: 'M', fontWeight: 500, fontSize: 38, lineHeight: 1.4, color: INK, ...rise(t, S3[0] + 3.2)}}>Si yo pude desde la sala,<br /><b style={{fontWeight: 700}}>tú también puedes.</b></div>
        <div style={{fontFamily: 'M', fontWeight: 700, fontSize: 26, letterSpacing: 5, color: RED, marginTop: 70, ...rise(t, S3[0] + 5.0)}}>CONTINÚA <span style={{display: 'inline-block', transform: `translateX(${Math.sin(t * 6) * 6}px)`}}>→</span></div>
      </div>
    </AbsoluteFill>
  );
};
