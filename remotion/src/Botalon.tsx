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
const RED = '#E3121B', SRED = '#FF3434';
const sh = '0 3px 18px rgba(0,0,0,.65), 0 0 2px rgba(0,0,0,.5)';
const R = ({children}: {children: React.ReactNode}) => <span style={{color: SRED}}>{children}</span>;
const TITLE_FROM = 57 / 30, TITLE_TO = 4.6; // el título quemado dura hasta 1.9 s; aquí se alarga
// Subtítulos solo donde el video no los trae ya quemados. [inicio, fin, texto, arriba?]
const SUBS: [number, number, React.ReactNode, boolean?][] = [
  [1.12, 4.40, <>Llegar al final de un año<br />nos invita a mirar atrás</>, true],
  [4.60, 6.80, <>y recordar todo<br />lo que <R>hemos vivido</R></>],
  [6.92, 10.40, <>Agradezco a cada uno de ustedes<br />por el trabajo que hacen</>],
  [10.70, 12.70, <>Yo sé que lo hacen<br />de <R>corazón</R></>],
  [16.80, 18.55, <>se construye principalmente<br />con <R>personas</R></>],
  [18.60, 20.85, <>y ustedes son parte fundamental<br />de este proyecto</>],
  [20.94, 22.40, <>Los resultados son importantes,</>],
  [22.48, 26.00, <>pero las <R>personas</R> que hacen posible<br />esos resultados<br />son mucho más importantes</>],
  [26.12, 29.60, <>Yo los veo como<br />mis <R>colaboradores</R>,</>],
  [29.70, 32.50, <>no como trabajadores, porque también<br />somos como una <R>familia</R></>],
  [32.60, 35.80, <>Más allá de un equipo de trabajo,<br />hay una <R>familia</R></>],
];
export type FW = {at: number; x: number; y: number; c: string[]};
const FIRE: FW[] = [
  {at: 51.55, x: 250, y: 300, c: ['#FF3B3B', '#FFD34D', '#FFFFFF']},
  {at: 52.45, x: 830, y: 250, c: ['#FFD34D', '#FF3B3B', '#FFE9A8']},
  {at: 53.55, x: 540, y: 190, c: ['#FFFFFF', '#FF3B3B', '#2BD46B']},
  {at: 54.65, x: 190, y: 1640, c: ['#FFD34D', '#FFFFFF', '#FF3B3B']},
  {at: 55.25, x: 880, y: 1600, c: ['#FF3B3B', '#FFFFFF', '#FFD34D']},
];
export const Firework: React.FC<{t: number; f: FW}> = ({t, f}) => {
  const d = t - f.at;
  const rise = 0.5;
  if (d < -rise || d > 2.2) return null;
  if (d < 0) { // estela subiendo
    const p = 1 + d / rise, y = f.y + (1 - p) * 520;
    return <div style={{position: 'absolute', left: f.x - 4, top: y, width: 8, height: 40, borderRadius: 8, background: 'linear-gradient(180deg, #fff, rgba(255,220,150,0))', opacity: 0.9}} />;
  }
  const N = 44, prog = 1 - Math.pow(1 - Math.min(1, d / 1.1), 3), R = 260 * prog, fade = 1 - ease(d, 0.9, 2.2);
  return (
    <>
      {d < 0.25 && <div style={{position: 'absolute', left: f.x - 140, top: f.y - 140, width: 280, height: 280, borderRadius: 280, background: 'radial-gradient(circle, rgba(255,240,200,.85), rgba(255,200,120,0) 70%)', opacity: 1 - d / 0.25}} />}
      {Array.from({length: N}).map((_, i) => {
        const a = (i / N) * Math.PI * 2 + rnd(i + f.at) * 0.2, rr = R * (0.75 + rnd(i * 3 + f.at) * 0.35);
        const x = f.x + Math.cos(a) * rr, y = f.y + Math.sin(a) * rr + 70 * d * d;
        const tw = 0.6 + 0.4 * Math.abs(Math.sin(t * 22 + i));
        const c = f.c[i % f.c.length];
        return <div key={i} style={{position: 'absolute', left: x - 5, top: y - 5, width: 10, height: 10, borderRadius: 10, background: c, boxShadow: `0 0 14px 4px ${c}`, opacity: fade * tw}} />;
      })}
    </>
  );
};
const ease = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
const pop = (t: number, at: number) => (t < at ? 0 : spring({frame: (t - at) * FPS, fps: FPS, config: {damping: 12, stiffness: 150, mass: 0.7}}));
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

export const Snow: React.FC<{t: number; n: number; op: number}> = ({t, n, op}) => (
  <AbsoluteFill style={{pointerEvents: 'none', opacity: op}}>
    {Array.from({length: n}).map((_, i) => {
      const sz = 3 + rnd(i) * 9, sp = 60 + rnd(i + 9) * 110, x0 = rnd(i + 3) * 1080, ph = rnd(i + 5) * 2000;
      const y = ((t * sp + ph) % 2040) - 60, x = x0 + Math.sin(t * (0.6 + rnd(i + 7)) + i) * 26;
      return <div key={i} style={{position: 'absolute', left: x, top: y, width: sz, height: sz, borderRadius: sz, background: '#fff', opacity: 0.45 + rnd(i + 11) * 0.45, filter: sz > 8 ? 'blur(1.5px)' : undefined, boxShadow: '0 0 6px rgba(255,255,255,.8)'}} />;
    })}
  </AbsoluteFill>
);

export const Lights: React.FC<{t: number; cols?: string[]; wire?: string}> = ({t, cols = ['#FF2B2B', '#FFD34D', '#2BD46B', '#FFFFFF'], wire = '#1b3a20'}) => {
  const N = 15;
  return (
    <svg width={1080} height={110} style={{position: 'absolute', left: 0, top: 0}}>
      <path d={`M -20 16 ${Array.from({length: N + 1}).map((_, i) => `Q ${i * 76 + 18} 70 ${(i + 1) * 76 - 20} 16`).join(' ')}`} stroke={wire} strokeWidth={3} fill="none" opacity={0.9} />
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
      {t >= TITLE_FROM && t < TITLE_TO + 0.1 && (() => {
        const o = 1 - ease(t, TITLE_TO - 0.35, TITLE_TO);
        return (
          <>
            <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0) 55%, rgba(0,0,0,.6) 80%, rgba(0,0,0,.4) 100%)', opacity: o}} />
            <div style={{position: 'absolute', left: 0, right: 0, top: 1210, textAlign: 'center', color: '#fff', textShadow: sh, opacity: o}}>
              <div style={{fontFamily: 'M', fontWeight: 700, fontSize: 30, letterSpacing: 9}}>COMPARTIR DE FIN DE AÑO</div>
              <div style={{fontFamily: 'M', fontWeight: 700, fontSize: 190, lineHeight: 1, letterSpacing: -6, color: SRED, marginTop: 6}}>2026</div>
              <div style={{fontFamily: 'PF', fontStyle: 'italic', fontWeight: 500, fontSize: 56, marginTop: 6}}>un año para recordar</div>
            </div>
          </>
        );
      })()}
      {SUBS.map(([a, b, txt, top], i) => {
        const o = Math.min(ease(t, a, a + 0.25), 1 - ease(t, b - 0.2, b));
        if (o <= 0) return null;
        return <div key={i} style={{position: 'absolute', left: 30, right: 30, top: top ? 1030 : 1380, textAlign: 'center', color: '#fff', fontFamily: 'M', fontWeight: 700, fontSize: 46, lineHeight: 1.25, whiteSpace: 'nowrap', textShadow: sh, opacity: o, transform: `translateY(${(1 - ease(t, a, a + 0.3)) * 14}px)`}}>{txt}</div>;
      })}
      {e > -0.4 && (
        <AbsoluteFill style={{opacity: fin}}>
          <Img src={staticFile('botalon_fin.png')} style={{width: 1080, height: 1920, transform: `scale(${1.05 + 0.03 * ease(t, VID, VID + END)})`}} />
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
      {FIRE.map((f, i) => <Firework key={i} t={t} f={f} />)}
      <Snow t={t} n={e > -0.4 ? 110 : 70} op={e > -0.4 ? 1 : 0.85} />
    </AbsoluteFill>
  );
};
