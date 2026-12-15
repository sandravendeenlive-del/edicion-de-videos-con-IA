import React from 'react';
import {AbsoluteFill, OffthreadVideo, Audio, Img, Sequence, staticFile, useCurrentFrame, spring, interpolate, delayRender, continueRender} from 'remotion';

/* Rutina línea de Romero (Anyeluz) — estilo influencer: serif itálica elegante + sans fina, salvia/crema/dorado, píldoras de vidrio */
if (typeof document !== 'undefined' && !document.getElementById('romero-fonts')) {
  const st = document.createElement('style');
  st.id = 'romero-fonts';
  st.textContent = [['Montserrat', 'normal', 500, 'montserrat-500'], ['Montserrat', 'normal', 600, 'montserrat-600'], ['Montserrat', 'normal', 700, 'montserrat-700'],
    ['Playfair', 'italic', 500, 'playfair-500i'], ['Playfair', 'italic', 600, 'playfair-600i'], ['Playfair', 'normal', 500, 'playfair-500']]
    .map(([fam, sty, w, file]) => `@font-face{font-family:'${fam}';font-style:${sty};font-weight:${w};font-display:block;src:url(${staticFile('fonts/' + file + '.woff2')}) format('woff2');}`).join('');
  document.head.appendChild(st);
  const h = delayRender('romero-fonts');
  Promise.all(['500 40px Montserrat', '600 40px Montserrat', '700 40px Montserrat', 'italic 500 40px Playfair', 'italic 600 40px Playfair', '500 40px Playfair'].map((x) => document.fonts.load(x, 'áéíóúñ¿?')))
    .then(() => continueRender(h)).catch(() => continueRender(h));
}

export const ROMERO_DURATION = 1131; // 37.7 s
const FPS = 30;
const SAGE = '#A9BE9C', SAGE_D = '#5F7A57', CREAM = '#F8F4EA', GOLD = '#E2C88E';
const MS = 'Montserrat', PF = 'Playfair';
const soft = '0 2px 6px rgba(0,0,0,.28), 0 6px 26px rgba(0,0,0,.38)';

const useT = () => useCurrentFrame() / FPS;
const pop = (t: number, at: number, d = 12) => (t < at ? 0 : spring({frame: (t - at) * FPS, fps: FPS, config: {damping: d, stiffness: 160, mass: 0.6}}));
const ease = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: (x) => 1 - Math.pow(1 - x, 3)});
const fadeOut = (t: number, end: number) => interpolate(t, [end - 0.2, end], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

/* ---------- adornos ---------- */
const Sparkle: React.FC<{x: number; y: number; s?: number; at: number; c?: string}> = ({x, y, s = 36, at, c = GOLD}) => {
  const t = useT(); const p = pop(t, at, 8); const tw = 0.75 + 0.25 * Math.sin((t - at) * 7 + x);
  if (t < at) return null;
  return <svg viewBox="0 0 40 40" style={{position: 'absolute', left: x - s / 2, top: y - s / 2, width: s, height: s, transform: `scale(${p * tw}) rotate(${(t - at) * 25}deg)`, filter: `drop-shadow(0 0 6px ${c})`}}>
    <path d="M20 0 C21.5 13 27 18.5 40 20 C27 21.5 21.5 27 20 40 C18.5 27 13 21.5 0 20 C13 18.5 18.5 13 20 0Z" fill="#FFFDF5" />
  </svg>;
};
/* ramita de romero dibujándose */
const Sprig: React.FC<{x: number; y: number; s?: number; at: number; rot?: number}> = ({x, y, s = 1, at, rot = 0}) => {
  const t = useT(); const d = ease(t, at, at + 0.9);
  if (t < at) return null;
  const leaves = Array.from({length: 9}, (_, i) => i);
  return <svg viewBox="0 0 220 80" style={{position: 'absolute', left: x, top: y, width: 220 * s, height: 80 * s, overflow: 'visible', transform: `rotate(${rot}deg)`, filter: 'drop-shadow(0 2px 6px rgba(0,0,0,.3))'}}>
    <path d="M6 60 C 60 52, 130 34, 212 18" fill="none" stroke={CREAM} strokeWidth="3" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - d} />
    {leaves.map((i) => {
      const k = (i + 1) / 10; const lx = 6 + 206 * k, ly = 60 - 42 * k - 3 * Math.sin(k * 3);
      const show = interpolate(d, [k - 0.1, k + 0.05], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
      return <g key={i} transform={`translate(${lx} ${ly})`} opacity={show}>
        <ellipse cx={-6} cy={-12} rx={4} ry={14} transform="rotate(-38)" fill={i % 2 ? SAGE : '#C8D8BC'} style={{transformBox: 'fill-box'}} />
        <ellipse cx={8} cy={10} rx={4} ry={13} transform="rotate(-38)" fill={i % 2 ? '#C8D8BC' : SAGE} />
      </g>;
    })}
  </svg>;
};

/* ---------- gancho: línea fina + palabra serif itálica ---------- */
const Hook: React.FC<{from: number; to: number; small: string; big: string; y?: number; size?: number; sprig?: boolean; tag?: string}> = ({from, to, small, big, y = 220, size = 150, sprig, tag}) => {
  const t = useT();
  if (t < from || t > to) return null;
  const a = ease(t, from, from + 0.45), b = ease(t, from + 0.12, from + 0.7), o = fadeOut(t, to);
  return <div style={{position: 'absolute', left: 0, right: 0, top: y, textAlign: 'center', opacity: o}}>
    <div style={{fontFamily: MS, fontWeight: 500, fontSize: 50, color: CREAM, letterSpacing: 1, textShadow: soft, opacity: a, transform: `translateY(${(1 - a) * 18}px)`}}>{small}</div>
    <div style={{fontFamily: PF, fontStyle: 'italic', fontWeight: 500, fontSize: size, lineHeight: 1.02, color: '#fff', textShadow: soft, letterSpacing: -1,
      clipPath: `inset(-20% ${(1 - b) * 100}% -30% 0)`, transform: `translateY(${(1 - b) * 10}px)`}}>{big}</div>
    {tag && <div style={{marginTop: 14, fontFamily: MS, fontWeight: 600, fontSize: 30, letterSpacing: 9, color: GOLD, textShadow: soft, opacity: ease(t, from + 0.6, from + 1.0)}}>{tag}</div>}
    {sprig && <Sprig x={690} y={size * 1.25} s={0.95} at={from + 0.35} rot={-14} />}
    <Sparkle x={150} y={size * 0.55} at={from + 0.5} s={40} /><Sparkle x={960} y={size * 1.2} at={from + 0.7} s={30} />
  </div>;
};

/* ---------- pasos: PASO 01 + nombre ---------- */
const Step: React.FC<{from: number; to: number; n: string; name: string; y: number; size?: number}> = ({from, to, n, name, y, size = 104}) => {
  const t = useT();
  if (t < from || t > to) return null;
  const a = ease(t, from, from + 0.4), l = ease(t, from + 0.1, from + 0.6), b = ease(t, from + 0.2, from + 0.8), o = fadeOut(t, to);
  return <div style={{position: 'absolute', left: 72, top: y, opacity: o}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 18, opacity: a, transform: `translateX(${(1 - a) * -30}px)`}}>
      <span style={{fontFamily: MS, fontWeight: 600, fontSize: 30, letterSpacing: 8, color: GOLD, textShadow: soft}}>PASO</span>
      <span style={{fontFamily: PF, fontWeight: 500, fontSize: 44, color: GOLD, textShadow: soft}}>{n}</span>
      <span style={{height: 2, width: 170 * l, background: `linear-gradient(90deg, ${GOLD}, rgba(226,200,142,0))`}} />
    </div>
    <div style={{fontFamily: PF, fontStyle: 'italic', fontWeight: 500, fontSize: size, lineHeight: 1.05, color: '#fff', textShadow: soft, letterSpacing: -1,
      clipPath: `inset(-20% ${(1 - b) * 100}% -30% 0)`}}>{name}</div>
  </div>;
};

/* ---------- píldora de vidrio con beneficio ---------- */
const Chip: React.FC<{from: number; to: number; x: number; y: number; text: string}> = ({from, to, x, y, text}) => {
  const t = useT();
  if (t < from || t > to) return null;
  const p = pop(t, from, 11), o = fadeOut(t, to), bob = Math.sin((t - from) * 2 + x) * 5;
  return <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) translateY(${bob}px) scale(${0.6 + 0.4 * p})`, opacity: Math.min(1, p * 1.4) * o,
    display: 'flex', alignItems: 'center', gap: 14, whiteSpace: 'nowrap', padding: '14px 30px 15px 20px', borderRadius: 999,
    background: 'rgba(255,255,255,.20)', backdropFilter: 'blur(16px) saturate(1.3)', WebkitBackdropFilter: 'blur(16px) saturate(1.3)',
    border: '1.5px solid rgba(255,255,255,.6)', boxShadow: '0 8px 30px rgba(0,0,0,.18), inset 0 1px 0 rgba(255,255,255,.5)'}}>
    <svg viewBox="0 0 30 30" style={{width: 34, height: 34}}><circle cx="15" cy="15" r="15" fill={SAGE_D} /><path d="M9 20 C 9 12, 15 8, 22 8 C 22 15, 18 21, 9 20 Z M9 20 L16 13" fill={CREAM} stroke={CREAM} strokeWidth="1.2" strokeLinecap="round" /></svg>
    <span style={{fontFamily: MS, fontWeight: 600, fontSize: 40, color: '#fff', textShadow: '0 1px 8px rgba(0,0,0,.35)'}}>{text}</span>
  </div>;
};

/* ---------- destello + barrido de luz en el producto ---------- */
const Flash: React.FC<{at: number}> = ({at}) => {
  const t = useT(); const d = t - at;
  if (d < 0 || d > 0.3) return null;
  return <AbsoluteFill style={{background: '#fff', opacity: interpolate(d, [0, 0.05, 0.3], [0, 0.55, 0])}} />;
};
const Sweep: React.FC<{at: number; x: number; y: number; w: number; h: number}> = ({at, x, y, w, h}) => {
  const t = useT(); const d = t - at;
  if (d < 0 || d > 1.4) return null;
  const glow = interpolate(d, [0, 0.25, 0.8, 1.4], [0, 0.8, 0.45, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const sw = interpolate(d, [0.15, 1.0], [-0.8, 1.3], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return <>
    <div style={{position: 'absolute', left: x - w / 2, top: y - h / 2, width: w, height: h, borderRadius: '50%', mixBlendMode: 'screen', opacity: glow,
      background: 'radial-gradient(closest-side, rgba(255,250,235,.5), rgba(226,200,142,.18) 60%, rgba(0,0,0,0) 100%)'}} />
    <div style={{position: 'absolute', left: x - w / 2, top: y - h / 2, width: w, height: h, overflow: 'hidden', mixBlendMode: 'screen', opacity: glow,
      WebkitMaskImage: 'radial-gradient(closest-side, #000 55%, transparent 100%)'}}>
      <div style={{position: 'absolute', left: `${sw * 100}%`, top: '-20%', width: '34%', height: '140%', transform: 'rotate(20deg)',
        background: 'linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,.8), rgba(255,255,255,0))'}} />
    </div>
    <Sparkle x={x - w * 0.42} y={y - h * 0.3} at={at + 0.15} s={44} /><Sparkle x={x + w * 0.45} y={y - h * 0.05} at={at + 0.3} s={34} /><Sparkle x={x + w * 0.3} y={y + h * 0.38} at={at + 0.45} s={26} />
  </>;
};

/* ---------- resultado ---------- */
const Result: React.FC = () => {
  const t = useT();
  if (t < 29.8 || t > 32.62) return null;
  const o = fadeOut(t, 32.62);
  const w = (at: number, txt: string, c: string) => {
    const p = ease(t, at, at + 0.45);
    return <div style={{fontFamily: PF, fontStyle: 'italic', fontWeight: 500, fontSize: 96, lineHeight: 1.04, color: c, textShadow: soft, opacity: p, transform: `translateY(${(1 - p) * 22}px)`}}>{txt}</div>;
  };
  return <div style={{position: 'absolute', left: 0, right: 0, top: 1170, textAlign: 'center', opacity: o}}>
    <div style={{fontFamily: MS, fontWeight: 600, fontSize: 30, letterSpacing: 9, color: GOLD, textShadow: soft, opacity: ease(t, 29.8, 30.2), marginBottom: 6}}>UN CABELLO MÁS</div>
    {w(30.9, 'saludable', '#fff')}{w(31.6, 'hidratado', CREAM)}{w(32.15, 'radiante', '#fff')}
    <Sparkle x={250} y={140} at={31.0} s={40} /><Sparkle x={840} y={250} at={31.7} s={32} /><Sparkle x={300} y={330} at={32.2} s={28} />
  </div>;
};

/* ---------- cierre ---------- */
const CTA: React.FC = () => {
  const t = useT();
  if (t < 32.68) return null;
  const a = ease(t, 32.7, 33.4), p2 = pop(t, 33.6, 10), c = ease(t, 35.4, 35.9), b = Math.abs(Math.sin((t - 34.2) * 4)) * 20;
  return <div style={{position: 'absolute', left: 0, right: 0, top: 1170, textAlign: 'center'}}>
    <div style={{fontFamily: PF, fontStyle: 'italic', fontWeight: 500, fontSize: 104, color: '#fff', textShadow: soft, letterSpacing: -1, clipPath: `inset(-20% ${(1 - a) * 100}% -30% 0)`}}>¿quieres probarla?</div>
    <div style={{fontFamily: MS, fontWeight: 600, fontSize: 28, letterSpacing: 8, color: GOLD, textShadow: soft, opacity: c, marginTop: 4}}>LÍNEA DE ROMERO · ANYELUZ</div>
    <div style={{display: 'inline-flex', alignItems: 'center', gap: 14, marginTop: 22, padding: '16px 42px 18px', borderRadius: 999, background: CREAM, transform: `scale(${p2})`,
      boxShadow: `0 0 0 3px rgba(169,190,156,.9), 0 10px 30px rgba(0,0,0,.25)`, fontFamily: MS, fontWeight: 700, fontSize: 48, color: SAGE_D}}>dale click aquí abajo</div>
    {t > 34.2 && <svg viewBox="0 0 60 90" style={{display: 'block', margin: '16px auto 0', width: 64, height: 96, transform: `translateY(${b}px)`, filter: 'drop-shadow(0 3px 8px rgba(0,0,0,.4))'}}>
      <path d="M30 6V78M10 56l20 22 20-22" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>}
    <Sprig x={60} y={-120} s={0.9} at={32.9} rot={-10} />
    <Sparkle x={930} y={10} at={33.2} s={36} />
  </div>;
};

/* ---------- sonidos: solo pops ---------- */
const POPS = [8.0, 10.3, 11.8, 12.8, 15.9, 17.0, 18.6, 20.3, 24.3, 25.4, 27.3, 33.6];

export const Romero: React.FC = () => (
  <AbsoluteFill style={{background: '#000'}}>
    <OffthreadVideo src={staticFile('romero.mp4')} volume={0.9} />
    {POPS.map((at, i) => <Sequence key={i} from={Math.round(at * FPS)} durationInFrames={30}><Audio src={staticFile('pop_l.wav')} volume={0.6} /></Sequence>)}
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(10,20,12,.30) 0%, rgba(10,20,12,0) 26%, rgba(10,20,12,0) 56%, rgba(10,20,12,.30) 84%, rgba(10,20,12,.36) 100%)'}} />
    <Img src={staticFile('grain.png')} style={{position: 'absolute', inset: 0, width: 1080, height: 1920, opacity: 0.05, mixBlendMode: 'overlay'}} />

    {/* gancho */}
    <Hook from={0.05} to={1.15} small="así es como cuido" big="mi cabello" y={1230} />
    <Hook from={1.25} to={4.85} small="mi rutina capilar con" big="Romero" size={170} sprig tag="ANYELUZ" />
    <Hook from={4.9} to={5.42} small="acompáñame" big="✦" size={60} />

    {/* paso 1: shampoo */}
    <Flash at={5.43} /><Sweep at={5.45} x={540} y={1000} w={520} h={1100} />
    <Step from={5.5} to={8.4} n="01" name="Shampoo" y={190} />
    <Chip from={8.0} to={9.5} x={540} y={1300} text="de raíz a medios" />
    <Chip from={10.3} to={13.3} x={700} y={1110} text="limpia tu cuero cabelludo" />
    <Chip from={11.8} to={13.3} x={760} y={1270} text="hidrata" />
    <Chip from={12.8} to={13.3} x={620} y={1430} text="fortalece la densidad" />

    {/* paso 2: acondicionador */}
    <Flash at={13.37} /><Sweep at={13.4} x={590} y={800} w={560} h={1200} />
    <Step from={13.4} to={16.25} n="02" name="Acondicionador" y={1370} size={92} />
    <Chip from={15.9} to={16.95} x={660} y={1150} text="de medios a puntas" />
    <Chip from={17.0} to={21.1} x={380} y={1060} text="hidratación profunda" />
    <Chip from={18.6} to={21.1} x={740} y={1230} text="suavidad" />
    <Chip from={20.3} to={21.1} x={450} y={1400} text="brillo saludable" />

    {/* paso 3: potencializador */}
    <Flash at={21.17} /><Sweep at={21.2} x={360} y={1160} w={360} h={700} />
    <Step from={21.2} to={24.25} n="03" name="Potencializador" y={190} size={92} />
    <Chip from={24.3} to={28.2} x={340} y={1200} text="previene la caída" />
    <Chip from={25.4} to={28.2} x={770} y={1340} text="revitaliza" />
    <Chip from={27.3} to={28.2} x={540} y={1480} text="cuida tu cuero cabelludo" />

    <Result />
    <CTA />
  </AbsoluteFill>
);
