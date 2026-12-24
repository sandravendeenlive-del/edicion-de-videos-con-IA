import React from 'react';
import {AbsoluteFill, OffthreadVideo, Img, staticFile, useCurrentFrame, interpolate, spring, delayRender, continueRender} from 'remotion';

/* Compartir El Botalón: video de la usuaria (textos ya en rojo) + nieve, luces y cierre navideño con logo. */
if (typeof document !== 'undefined' && !document.getElementById('bot-fonts')) {
  const st = document.createElement('style'); st.id = 'bot-fonts';
  st.textContent = [['M', 'normal', 700, 'montserrat-700'], ['PF', 'italic', 500, 'playfair-500i'], ['GV', 'normal', 400, 'greatvibes-400']]
    .map(([fam, sty, w, file]) => `@font-face{font-family:'${fam}';font-style:${sty};font-weight:${w};font-display:block;src:url(${staticFile('fonts/' + file + '.woff2')}) format('woff2');}`).join('');
  document.head.appendChild(st);
  const h = delayRender('bot-fonts');
  Promise.all(['700 40px M', 'italic 500 40px PF', '400 40px GV'].map((x) => document.fonts.load(x, 'ÁÉÍÓÚÑáéíóúñ'))).then(() => continueRender(h)).catch(() => continueRender(h));
}

const FPS = 30, VID = 51.1, END = 5.6;
export const BOTALON_DURATION = Math.round((VID + END) * FPS);
const RED = '#E3121B';
const ease = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
const pop = (t: number, at: number) => (t < at ? 0 : spring({frame: (t - at) * FPS, fps: FPS, config: {damping: 12, stiffness: 150, mass: 0.7}}));
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

const Snow: React.FC<{t: number; n: number; op: number}> = ({t, n, op}) => (
  <AbsoluteFill style={{pointerEvents: 'none', opacity: op}}>
    {Array.from({length: n}).map((_, i) => {
      const sz = 3 + rnd(i) * 9, sp = 60 + rnd(i + 9) * 110, x0 = rnd(i + 3) * 1080, ph = rnd(i + 5) * 2000;
      const y = ((t * sp + ph) % 2040) - 60, x = x0 + Math.sin(t * (0.6 + rnd(i + 7)) + i) * 26;
      return <div key={i} style={{position: 'absolute', left: x, top: y, width: sz, height: sz, borderRadius: sz, background: '#fff', opacity: 0.45 + rnd(i + 11) * 0.45, filter: sz > 8 ? 'blur(1.5px)' : undefined, boxShadow: '0 0 6px rgba(255,255,255,.8)'}} />;
    })}
  </AbsoluteFill>
);

const Lights: React.FC<{t: number}> = ({t}) => {
  const cols = ['#FF2B2B', '#FFD34D', '#2BD46B', '#FFFFFF'];
  const N = 15;
  return (
    <svg width={1080} height={110} style={{position: 'absolute', left: 0, top: 0}}>
      <path d={`M -20 16 ${Array.from({length: N + 1}).map((_, i) => `Q ${i * 76 + 18} 70 ${(i + 1) * 76 - 20} 16`).join(' ')}`} stroke="#1b3a20" strokeWidth={3} fill="none" opacity={0.9} />
      {Array.from({length: N}).map((_, i) => {
        const x = i * 76 + 18, y = 44, c = cols[i % 4];
        const on = 0.55 + 0.45 * Math.max(0, Math.sin(t * 3 + i * 1.7));
        return (
          <g key={i}>
            <circle cx={x} cy={y + 6} r={22} fill={c} opacity={0.28 * on} style={{filter: 'blur(6px)'}} />
            <rect x={x - 4} y={y - 8} width={8} height={7} rx={1} fill="#2a2a2a" />
            <ellipse cx={x} cy={y + 6} rx={8} ry={12} fill={c} opacity={0.6 + 0.4 * on} />
          </g>
        );
      })}
    </svg>
  );
};

export const Botalon: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const e = t - VID; // tiempo del cierre
  const fin = ease(t, VID - 0.35, VID + 0.25);
  const lg = pop(t, VID + 0.3), l1 = ease(t, VID + 0.9, VID + 1.4), l2 = pop(t, VID + 1.2), l3 = ease(t, VID + 1.9, VID + 2.4), l4 = pop(t, VID + 2.2);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {t < VID + 0.3 && <OffthreadVideo src={staticFile('botalon_rojo.mp4')} muted />}
      <Lights t={t} />
      {e > -0.4 && (
        <AbsoluteFill style={{opacity: fin}}>
          <Img src={staticFile('botalon_fin.jpg')} style={{width: 1080, height: 1920, transform: `scale(${1.05 + 0.03 * ease(t, VID, VID + END)})`}} />
          <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, rgba(120,0,8,.35) 0%, rgba(40,0,4,.75) 75%)'}} />
          <Lights t={t} />
          <div style={{position: 'absolute', left: 0, right: 0, top: 470, textAlign: 'center'}}>
            <Img src={staticFile('botalon_logo.png')} style={{width: 760, transform: `scale(${lg})`, filter: 'drop-shadow(0 18px 40px rgba(0,0,0,.5))'}} />
            <div style={{fontFamily: 'PF', fontStyle: 'italic', fontWeight: 500, fontSize: 64, color: '#fff', marginTop: 40, opacity: l1, transform: `translateY(${(1 - l1) * 20}px)`, textShadow: '0 3px 16px rgba(0,0,0,.6)'}}>les desea una</div>
            <div style={{fontFamily: 'GV', fontSize: 170, lineHeight: 1.05, color: '#fff', marginTop: -4, transform: `scale(${0.7 + 0.3 * l2})`, opacity: Math.min(1, l2 * 2), textShadow: `0 0 26px ${RED}, 0 4px 14px rgba(0,0,0,.6)`}}>Feliz Navidad</div>
            <div style={{fontFamily: 'PF', fontStyle: 'italic', fontWeight: 500, fontSize: 60, color: '#fff', marginTop: 14, opacity: l3, transform: `translateY(${(1 - l3) * 20}px)`, textShadow: '0 3px 16px rgba(0,0,0,.6)'}}>y un próspero</div>
            <div style={{display: 'inline-block', marginTop: 16, background: RED, color: '#fff', fontFamily: 'M', fontWeight: 700, fontSize: 64, letterSpacing: 6, padding: '16px 44px', borderRadius: 18, boxShadow: '0 14px 34px rgba(0,0,0,.45)', transform: `scale(${l4})`}}>AÑO NUEVO</div>
          </div>
        </AbsoluteFill>
      )}
      <Snow t={t} n={e > -0.4 ? 110 : 70} op={e > -0.4 ? 1 : 0.85} />
    </AbsoluteFill>
  );
};
