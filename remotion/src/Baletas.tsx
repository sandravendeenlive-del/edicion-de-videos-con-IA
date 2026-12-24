import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, spring, delayRender, continueRender, staticFile} from 'remotion';
import {Snow, Lights, Firework, FW} from './Botalon';

/* Saludo navideño "Sandalias y Más Baletas" en tonos rosados: video (Baletas) y tarjeta fija (BaletasTarjeta). */
if (typeof document !== 'undefined' && !document.getElementById('bal-fonts')) {
  const st = document.createElement('style'); st.id = 'bal-fonts';
  st.textContent = [['M', 'normal', 700, 'montserrat-700'], ['M', 'normal', 600, 'montserrat-600'], ['PF', 'italic', 500, 'playfair-500i'], ['GV', 'normal', 400, 'greatvibes-400']]
    .map(([fam, sty, w, file]) => `@font-face{font-family:'${fam}';font-style:${sty};font-weight:${w};font-display:block;src:url(${staticFile('fonts/' + file + '.woff2')}) format('woff2');}`).join('');
  document.head.appendChild(st);
  const h = delayRender('bal-fonts');
  Promise.all(['700 40px M', '600 40px M', 'italic 500 40px PF', '400 40px GV'].map((x) => document.fonts.load(x, 'ÁÉÍÓÚÑáéíóúñ'))).then(() => continueRender(h)).catch(() => continueRender(h));
}

const FPS = 30;
export const BALETAS_DURATION = 19 * FPS;
const PINK = '#FF5FA2', DEEP = '#B02A62', GOLD = '#F2C879', HOT = '#FF8CC0';
const ease = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
const pop = (t: number, at: number) => (t < at ? 0 : spring({frame: (t - at) * FPS, fps: FPS, config: {damping: 12, stiffness: 150, mass: 0.7}}));
const rnd = (i: number) => { const x = Math.sin(i * 91.7 + 17.3) * 43758.5453; return x - Math.floor(x); };
const sh = '0 3px 18px rgba(110,10,50,.55)';
const serif = (size: number): React.CSSProperties => ({fontFamily: 'PF', fontStyle: 'italic', fontWeight: 500, fontSize: size, lineHeight: 1.2, color: '#fff', textShadow: sh});
const bold = (size: number, color = '#fff'): React.CSSProperties => ({fontFamily: 'M', fontWeight: 700, fontSize: size, lineHeight: 1.14, color, textShadow: sh});
const script = (size: number): React.CSSProperties => ({fontFamily: 'GV', fontSize: size, lineHeight: 1.05, color: '#fff', textShadow: `0 0 28px ${PINK}, 0 4px 14px rgba(110,10,50,.5)`});
const up = (v: number): React.CSSProperties => ({opacity: v, transform: `translateY(${(1 - v) * 24}px)`});
const LCOLS = ['#FF8CC0', '#F2C879', '#FFFFFF', '#FFC2DC'];

const Bg: React.FC<{t: number}> = ({t}) => (
  <>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 38%, #F78BB8 0%, #D9498A 45%, #8E1F50 100%)'}} />
    {Array.from({length: 22}).map((_, i) => {
      const sz = 80 + rnd(i) * 220, x = rnd(i + 2) * 1080, y = (rnd(i + 4) * 1920 - t * (8 + rnd(i + 6) * 14) + 2000) % 2000 - 100;
      const c = [HOT, GOLD, '#FFFFFF', '#FFC2DC'][i % 4];
      return <div key={i} style={{position: 'absolute', left: x - sz / 2, top: y - sz / 2, width: sz, height: sz, borderRadius: sz, background: `radial-gradient(circle, ${c} 0%, rgba(255,255,255,0) 70%)`, opacity: 0.16 + rnd(i + 8) * 0.18, filter: 'blur(6px)'}} />;
    })}
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: 0.06, mixBlendMode: 'overlay'}}><filter id="grb"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="5" /></filter><rect width="100%" height="100%" filter="url(#grb)" /></svg>
  </>
);

// baleta dibujada con moño
const Baleta: React.FC<{w: number; t: number}> = ({w, t}) => {
  const shine = (Math.sin(t * 1.4) + 1) / 2;
  return (
    <svg width={w} height={w * 0.5} viewBox="0 0 480 240" style={{overflow: 'visible', filter: 'drop-shadow(0 22px 30px rgba(90,0,40,.45))'}}>
      <defs>
        <linearGradient id="up" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFD3E6" /><stop offset=".55" stopColor="#FF8CC0" /><stop offset="1" stopColor="#E0558F" /></linearGradient>
        <linearGradient id="gl" x1="0" y1="0" x2="1" y2="0"><stop offset={Math.max(0, shine - .15)} stopColor="rgba(255,255,255,0)" /><stop offset={shine} stopColor="rgba(255,255,255,.55)" /><stop offset={Math.min(1, shine + .15)} stopColor="rgba(255,255,255,0)" /></linearGradient>
      </defs>
      <path d="M 28 178 C 22 202 52 210 80 210 L 428 210 C 462 210 476 196 470 172 Z" fill="#9C2457" />
      <path d="M 34 62 C 38 50 54 52 60 64 C 100 116 180 132 250 122 C 300 114 336 86 392 88 C 444 92 470 126 468 158 C 466 182 450 192 430 192 L 70 192 C 32 192 22 150 34 62 Z" fill="url(#up)" />
      <path d="M 60 68 C 100 120 180 136 250 126 C 288 120 312 108 334 98 C 300 130 240 152 170 152 C 110 152 72 126 60 68 Z" fill="#B8336A" opacity=".85" />
      <path d="M 34 62 C 38 50 54 52 60 64 C 100 116 180 132 250 122 C 300 114 336 86 392 88 C 444 92 470 126 468 158 C 466 182 450 192 430 192 L 70 192 C 32 192 22 150 34 62 Z" fill="url(#gl)" />
      <path d="M 50 174 C 160 182 340 182 456 170" stroke="#fff" strokeOpacity=".5" strokeWidth={3} strokeDasharray="7 9" fill="none" />
      <g transform="translate(392 92) rotate(-6)">
        <ellipse cx={-26} cy={0} rx={28} ry={16} fill={PINK} stroke="#fff" strokeWidth={3} transform="rotate(-18)" />
        <ellipse cx={26} cy={0} rx={28} ry={16} fill={PINK} stroke="#fff" strokeWidth={3} transform="rotate(18)" />
        <path d="M -6 8 L -22 40 M 6 8 L 20 40" stroke={PINK} strokeWidth={9} strokeLinecap="round" />
        <circle cx={0} cy={2} r={11} fill={GOLD} stroke="#fff" strokeWidth={3} />
      </g>
    </svg>
  );
};

const Brand: React.FC<{size?: number}> = ({size = 1}) => (
  <div style={{textAlign: 'center'}}>
    <div style={{...serif(54 * size), color: '#fff'}}>Sandalias y Más</div>
    <div style={{...bold(40 * size), letterSpacing: 14 * size, marginTop: 4}}>BALETAS</div>
  </div>
);

const Sparkle: React.FC<{x: number; y: number; s: number; o: number}> = ({x, y, s, o}) => (
  <svg width={s} height={s} viewBox="-10 -10 20 20" style={{position: 'absolute', left: x - s / 2, top: y - s / 2, opacity: o}}>
    <path d="M0 -10 Q1.2 -1.2 10 0 Q1.2 1.2 0 10 Q-1.2 1.2 -10 0 Q-1.2 -1.2 0 -10Z" fill="#fff" />
  </svg>
);

const FIRE: FW[] = [
  {at: 14.4, x: 220, y: 300, c: ['#FFFFFF', HOT, GOLD]},
  {at: 15.1, x: 860, y: 280, c: [GOLD, '#FFFFFF', HOT]},
  {at: 17.0, x: 210, y: 1640, c: [HOT, GOLD, '#FFFFFF']},
  {at: 17.6, x: 870, y: 1620, c: ['#FFFFFF', GOLD, HOT]},
];

const Scene: React.FC<{t: number; a: number; b: number; children: (p: (d: number) => number) => React.ReactNode}> = ({t, a, b, children}) => {
  if (t < a - 0.1 || t > b + 0.1) return null;
  const out = 1 - ease(t, b - 0.45, b);
  const p = (d: number) => ease(t, a + d, a + d + 0.55);
  return <div style={{position: 'absolute', left: 0, right: 0, top: 860, textAlign: 'center', opacity: out}}>{children(p)}</div>;
};

export const Baletas: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const sp = pop(t, 0.3), small = ease(t, 2.5, 3.2), br = ease(t, 1.1, 1.7);
  const f1 = pop(t, 14.2), f2 = ease(t, 15.0, 15.5), f3 = pop(t, 15.5), f4 = ease(t, 16.4, 17.0);
  return (
    <AbsoluteFill>
      <Bg t={t} />
      <Lights t={t} cols={LCOLS} wire="#7A1A45" />
      <div style={{position: 'absolute', left: 0, right: 0, top: interpolate(small, [0, 1], [600, 150]), textAlign: 'center'}}>
        <div style={{display: 'inline-block', transform: `scale(${interpolate(small, [0, 1], [1, 0.78]) * sp}) rotate(${(1 - sp) * -12}deg)`}}><Baleta w={760} t={t} /></div>
        <div style={{marginTop: interpolate(small, [0, 1], [30, -60]), opacity: br, transform: `scale(${interpolate(small, [0, 1], [1, 0.75])})`}}><Brand /></div>
      </div>
      {t < 3 && Array.from({length: 10}).map((_, i) => {
        const d = t - 0.4 - i * 0.12; if (d < 0 || d > 1) return null;
        return <Sparkle key={i} x={540 + Math.cos(i * 0.63) * (260 + i * 14)} y={800 + Math.sin(i * 1.3) * 180} s={30 + rnd(i) * 40} o={Math.sin(d * Math.PI)} />;
      })}

      <Scene t={t} a={3.3} b={7.4}>{(p) => (<>
        <div style={{...serif(66), ...up(p(0))}}>A ti, que nos acompañaste</div>
        <div style={{...bold(64), marginTop: 34, ...up(p(0.5))}}>Gracias por caminar</div>
        <div style={{...bold(64), ...up(p(0.8))}}>con nosotros <span style={{color: '#FFE3F0'}}>este año</span> 💗</div>
      </>)}</Scene>

      <Scene t={t} a={7.6} b={11.2}>{(p) => (<>
        <div style={{...serif(62), ...up(p(0))}}>Que cada paso de esta Navidad</div>
        <div style={{...serif(62), ...up(p(0.3))}}>te lleve a momentos llenos de</div>
        <div style={{...bold(86, '#fff'), marginTop: 26, ...up(p(0.8)), textShadow: `0 0 24px ${PINK}, ${sh}`}}>amor, paz</div>
        <div style={{...bold(86, '#fff'), ...up(p(1.0)), textShadow: `0 0 24px ${PINK}, ${sh}`}}>y alegría</div>
      </>)}</Scene>

      <Scene t={t} a={11.4} b={14.0}>{(p) => (<>
        <div style={{...serif(62), ...up(p(0))}}>y que el <span style={{fontFamily: 'M', fontStyle: 'normal', fontWeight: 700}}>2027</span> llegue con</div>
        <div style={{...bold(78), marginTop: 26, ...up(p(0.4))}}>nuevos caminos</div>
        <div style={{...bold(78), ...up(p(0.6))}}>y <span style={{color: '#FFE3F0'}}>sueños cumplidos</span></div>
      </>)}</Scene>

      {t >= 14.1 && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 840, textAlign: 'center'}}>
          <div style={{...script(165), transform: `scale(${0.7 + 0.3 * f1})`, opacity: Math.min(1, f1 * 2)}}>Feliz Navidad</div>
          <div style={{...serif(58), marginTop: 10, ...up(f2)}}>y próspero</div>
          <div style={{display: 'inline-block', marginTop: 16, background: '#fff', color: DEEP, fontFamily: 'M', fontWeight: 700, fontSize: 62, letterSpacing: 6, padding: '16px 44px', borderRadius: 60, boxShadow: '0 14px 34px rgba(110,10,50,.4)', transform: `scale(${f3})`}}>AÑO NUEVO</div>
          <div style={{...serif(50), marginTop: 56, ...up(f4)}}>Con cariño,</div>
          <div style={{...bold(38), letterSpacing: 4, marginTop: 8, ...up(f4)}}>SANDALIAS Y MÁS BALETAS</div>
        </div>
      )}
      {FIRE.map((f, i) => <Firework key={i} t={t} f={f} />)}
      <Snow t={t} n={90} op={0.9} />
    </AbsoluteFill>
  );
};

export const BaletasTarjeta: React.FC = () => {
  const t = 15.5;
  return (
    <AbsoluteFill>
      <Bg t={4} />
      <Lights t={1.3} cols={LCOLS} wire="#7A1A45" />
      <div style={{position: 'absolute', left: 0, right: 0, top: 300, textAlign: 'center'}}>
        <Baleta w={600} t={0.9} />
        <div style={{marginTop: -30}}><Brand size={0.8} /></div>
        <div style={{...script(150), marginTop: 46}}>Feliz Navidad</div>
        <div style={{display: 'inline-block', marginTop: 10, background: '#fff', color: DEEP, fontFamily: 'M', fontWeight: 700, fontSize: 44, letterSpacing: 5, padding: '12px 36px', borderRadius: 60, boxShadow: '0 12px 30px rgba(110,10,50,.4)'}}>Y PRÓSPERO AÑO NUEVO</div>
        <div style={{fontFamily: 'M', fontWeight: 600, fontSize: 43, lineHeight: 1.38, color: '#fff', textShadow: sh, marginTop: 54, padding: '0 95px'}}>
          Gracias por caminar con nosotros este año. Que cada paso de esta Navidad te lleve a momentos llenos de <span style={{fontWeight: 700, color: '#FFE3F0'}}>amor, paz y alegría</span>, y que el 2027 llegue con nuevos caminos y <span style={{fontWeight: 700, color: '#FFE3F0'}}>sueños cumplidos</span>. 💗
        </div>
        <div style={{...serif(50), marginTop: 46}}>Con cariño,</div>
        <div style={{...bold(36), letterSpacing: 4, marginTop: 8}}>SANDALIAS Y MÁS BALETAS</div>
      </div>
      {[{at: 15.0, x: 170, y: 330, c: ['#FFFFFF', HOT, GOLD]}, {at: 15.15, x: 910, y: 1760, c: [GOLD, '#FFFFFF', HOT]}].map((f, i) => <Firework key={i} t={t} f={f} />)}
      <Snow t={7} n={80} op={0.9} />
    </AbsoluteFill>
  );
};
