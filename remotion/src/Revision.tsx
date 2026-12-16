import React from 'react';
import {AbsoluteFill, OffthreadVideo, Audio, Sequence, staticFile, useCurrentFrame, spring, interpolate, delayRender, continueRender} from 'remotion';

/* Historia normativas 2: "Lo primero que reviso en una cuenta" (poco texto, 4 golpes, termina en el semáforo) */
if (typeof document !== 'undefined' && !document.getElementById('rev-fonts')) {
  const st = document.createElement('style');
  st.id = 'rev-fonts';
  st.textContent = [['P', 900, 'poppins-900'], ['P', 700, 'poppins-700'], ['C', 700, 'caveat-700']]
    .map(([fam, w, file]) => `@font-face{font-family:'${fam}';font-weight:${w};font-display:block;src:url(${staticFile('fonts/' + file + '.woff2')}) format('woff2');}`).join('');
  document.head.appendChild(st);
  const h = delayRender('rev-fonts');
  Promise.all(['900 40px P', '700 40px P', '700 40px C'].map((x) => document.fonts.load(x, 'áéíóúñ¿?')))
    .then(() => continueRender(h)).catch(() => continueRender(h));
}

export const REVISION_DURATION = 417; // 13.9 s
const FPS = 30;
const YEL = '#F6DF83', CREAM = '#FFF8E6', BROWN = '#2A1E16', RED = '#FF3D63';
const sh = '0 3px 10px rgba(0,0,0,.45), 0 8px 30px rgba(0,0,0,.45)';
const useT = () => useCurrentFrame() / FPS;
const pop = (t: number, at: number, d = 12) => (t < at ? 0 : spring({frame: (t - at) * FPS, fps: FPS, config: {damping: d, stiffness: 170, mass: 0.6}}));
const ease = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: (x) => 1 - Math.pow(1 - x, 3)});
const vis = (t: number, a: number, b: number) => Math.min(ease(t, a, a + 0.25), 1 - ease(t, b - 0.2, b));

const Strike: React.FC<{t: number; at: number; children: React.ReactNode}> = ({t, at, children}) => {
  const p = ease(t, at, at + 0.35);
  return (
    <span style={{position: 'relative', display: 'inline-block', opacity: 1 - 0.35 * p}}>
      {children}
      <svg style={{position: 'absolute', left: -8, right: -8, top: '50%', width: 'calc(100% + 16px)', height: 30, marginTop: -12, overflow: 'visible'}} viewBox="0 0 100 30" preserveAspectRatio="none">
        <path d="M2 18 C 30 10, 60 22, 98 12" fill="none" stroke={RED} strokeWidth={7} strokeLinecap="round" vectorEffect="non-scaling-stroke"
          pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />
      </svg>
    </span>
  );
};

export const Revision: React.FC = () => {
  const t = useT();
  const A = vis(t, 0.2, 4.5), B = vis(t, 4.6, 8.95), C = vis(t, 9.0, 11.55), D = ease(t, 11.6, 11.9);
  const veil = ease(t, 0, 0.4);
  const lights = [12.0, 12.35, 12.7].map((s) => pop(t, s, 8));
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <OffthreadVideo src={staticFile('revision.mp4')} muted />
      <AbsoluteFill style={{opacity: veil, background: 'linear-gradient(180deg, rgba(14,11,9,0) 55%, rgba(14,11,9,.45) 68%, rgba(14,11,9,.6) 85%, rgba(14,11,9,.45) 100%)'}} />

      {/* A: lo primero que reviso */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 1250, textAlign: 'center', opacity: A}}>
        <div style={{display: 'inline-block', fontFamily: 'P', fontWeight: 700, fontSize: 26, letterSpacing: 5, color: BROWN, background: YEL, borderRadius: 30, padding: '8px 24px', transform: `scale(${pop(t, 0.2)})`}}>ANTES DE TRABAJAR CON UNA EMPRESA</div>
        <div style={{fontFamily: 'C', fontWeight: 700, fontSize: 92, lineHeight: 1.05, color: CREAM, textShadow: sh, marginTop: 22, transform: `translateY(${(1 - ease(t, 0.5, 0.9)) * 30}px)`, opacity: ease(t, 0.5, 0.9)}}>
          lo primero que reviso…
        </div>
      </div>

      {/* B: no son ventas ni seguidores */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 1270, textAlign: 'center', opacity: B}}>
        <div style={{fontFamily: 'C', fontWeight: 700, fontSize: 70, color: CREAM, textShadow: sh, transform: `translateY(${(1 - ease(t, 4.6, 5.0)) * 24}px)`}}>no son sus</div>
        <div style={{fontFamily: 'P', fontWeight: 900, fontSize: 72, lineHeight: 1.1, color: '#fff', textShadow: sh, marginTop: 6}}>
          <span style={{opacity: ease(t, 4.8, 5.1)}}><Strike t={t} at={5.8}>ventas</Strike></span>
          <span style={{fontFamily: 'C', fontWeight: 700, fontSize: 64, margin: '0 18px', opacity: ease(t, 5.1, 5.4)}}>ni</span>
          <span style={{opacity: ease(t, 5.3, 5.6)}}><Strike t={t} at={6.4}>seguidores</Strike></span>
        </div>
      </div>

      {/* C: es la salud de su cuenta */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 1300, textAlign: 'center', opacity: C}}>
        <div style={{fontFamily: 'C', fontWeight: 700, fontSize: 72, color: CREAM, textShadow: sh}}>sino la</div>
        <div style={{display: 'inline-block', marginTop: 8, fontFamily: 'P', fontWeight: 900, fontSize: 70, color: BROWN, background: YEL, borderRadius: 22, padding: '6px 32px 12px', transform: `scale(${pop(t, 9.25, 10)}) rotate(-2deg)`, boxShadow: '0 14px 30px rgba(0,0,0,.35)'}}>
          salud de su cuenta
        </div>
      </div>

      {/* D: el semáforo de normativas */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 1240, textAlign: 'center', opacity: D}}>
        <div style={{display: 'inline-flex', gap: 18, padding: '16px 26px', borderRadius: 60, background: 'linear-gradient(90deg,#1b1613,#2c2420 50%,#16120f)', boxShadow: '0 16px 36px rgba(0,0,0,.5), inset 0 0 0 3px #3d332d', transform: `scale(${pop(t, 11.6, 11)})`}}>
          {['#FF3D63', '#FFC83A', '#2BE06C'].map((c, i) => (
            <div key={c} style={{width: 58, height: 58, borderRadius: 29, background: lights[i] > 0 ? `radial-gradient(circle at 40% 35%, #fff8, ${c} 45%)` : '#2a2420', boxShadow: lights[i] > 0 ? `0 0 26px ${c}` : 'inset 0 4px 10px rgba(0,0,0,.6)', transform: `scale(${1 + 0.15 * (lights[i] - Math.min(1, lights[i]))})`}} />
          ))}
        </div>
        <div style={{fontFamily: 'C', fontWeight: 700, fontSize: 70, color: CREAM, textShadow: sh, marginTop: 18, opacity: ease(t, 11.8, 12.1)}}>con el</div>
        <div style={{fontFamily: 'P', fontWeight: 900, fontSize: 70, lineHeight: 1, color: YEL, textShadow: sh, opacity: ease(t, 12.0, 12.3), transform: `translateY(${(1 - ease(t, 12.0, 12.3)) * 20}px)`}}>semáforo de normativas</div>
        <div style={{fontFamily: 'P', fontWeight: 700, fontSize: 24, letterSpacing: 5, color: CREAM, marginTop: 22, opacity: ease(t, 12.9, 13.2) * (0.7 + 0.3 * Math.sin(t * 6))}}>
          SIGUIENTE HISTORIA <span style={{display: 'inline-block', transform: `translateX(${Math.sin(t * 6) * 6}px)`}}>→</span>
        </div>
      </div>

      {[0.2, 4.6, 5.8, 6.4, 9.25, 11.6, 12.0, 12.35, 12.7].map((s, i) => (
        <Sequence key={i} from={Math.round(s * FPS)}><Audio src={staticFile('pop_l.wav')} volume={i >= 6 ? 0.4 : 0.55} /></Sequence>
      ))}
    </AbsoluteFill>
  );
};
