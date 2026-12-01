import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame, Easing, getInputProps, delayRender, continueRender} from 'remotion';
import data from './tres_words.json';

/* Reel 12 — "3 cosas para implementar los lives sin salir tú en cámara" (carpeta "Dolor 3").
   Sandra a cámara + auditorías de alumnas (a00–a04) + tomas de bodegas/lives del reel 10.
   a00 (WhatsApp) va desenfocado completo: se leían nombre, teléfono y dirección de una clienta. */

const FPS = 30;
const POP = 'Poppins';
const SCRIPT = 'Caveat';
const YELLOW = '#fdf7ad';
const W = data.words as {w: string; s: number; e: number}[];
export const TRES_DURATION = Math.ceil((data.dur / 1000) * FPS);
const f = (ms: number) => Math.round((ms / 1000) * FPS);
const ws = (i: number) => f(W[i].s);
const ms = (i: number) => W[i].s;
const R = (a: number, b: number) => Array.from({length: b - a + 1}, (_, k) => a + k);
const ease = Easing.bezier(0.22, 1, 0.36, 1);
const P = getInputProps() as any;
const A = (n: string) => staticFile(`tres/${n}`);

/* ---------- Fuentes de la marca ---------- */
if (typeof document !== 'undefined' && !document.getElementById('brand-fonts')) {
  const st = document.createElement('style');
  st.id = 'brand-fonts';
  st.textContent = [['Poppins', 700, 'normal', 'poppins-700'], ['Poppins', 800, 'normal', 'poppins-800'], ['Poppins', 900, 'normal', 'poppins-900'],
    ['Poppins', 800, 'italic', 'poppins-800i'], ['Caveat', 700, 'normal', 'caveat-700']]
    .map(([fam, w, sty, file]) => `@font-face{font-family:'${fam}';font-weight:${w};font-style:${sty};font-display:block;src:url(${staticFile('fonts/' + file + '.woff2')}) format('woff2');}`).join('');
  document.head.appendChild(st);
  const h = delayRender('brand-fonts');
  Promise.all(['700 40px Poppins', '800 40px Poppins', '900 40px Poppins', 'italic 800 40px Poppins', '700 40px Caveat'].map((x) => document.fonts.load(x, 'ÁÉÍÓÚÑáéíóúñ¿?')))
    .then(() => continueRender(h)).catch(() => continueRender(h));
}
const SHADOW = '0 4px 16px rgba(0,0,0,0.6), 0 1px 3px rgba(0,0,0,0.7)';

/* ---------- Texto sincronizado con la voz ---------- */
type Kind = 'small' | 'main' | 'script';
const Wd: React.FC<{i: number; from: number; kind: Kind; size: number; color: string}> = ({i, from, kind, size, color}) => {
  const fr = useCurrentFrame();
  const at = ws(i) - from;
  const p = interpolate(fr, [at - 1, at + 3], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});
  const st: React.CSSProperties = kind === 'main' ? {fontFamily: POP, fontWeight: 900, textTransform: 'uppercase', letterSpacing: '-0.015em'}
    : kind === 'script' ? {fontFamily: SCRIPT, fontWeight: 700} : {fontFamily: POP, fontWeight: 700, letterSpacing: '-0.01em'};
  return <span style={{...st, opacity: p, filter: `blur(${(1 - p) * 5}px)`, display: 'inline-block', fontSize: size, color,
    marginRight: kind === 'small' ? '0.22em' : '0.18em', whiteSpace: 'pre'}}>{W[i].w}</span>;
};
const txt = (ids?: number[]) => (ids ?? []).map((i) => W[i].w).join(' ');
type T = {t: number; pre?: number[]; main: number[]; post?: number[]; size?: number; script?: boolean; color?: string};
const Stack: React.FC<T & {from: number}> = ({pre, main, post, size: s0 = 170, script, color = YELLOW, from}) => {
  const fr = useCurrentFrame();
  const sc = interpolate(fr, [ws(main[0]) - from - 1, ws(main[0]) - from + 6], [1.08, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});
  let lines: number[][] = [main];
  if (!script && main.length > 1 && txt(main).length > 11) {
    let best = 1, bestMax = Infinity;
    for (let k = 1; k < main.length; k++) { const m = Math.max(txt(main.slice(0, k)).length, txt(main.slice(k)).length); if (m < bestMax) { bestMax = m; best = k; } }
    lines = [main.slice(0, best), main.slice(best)];
  }
  const longest = Math.max(...lines.map((l) => txt(l).length));
  const size = Math.min(script ? s0 * 1.25 : s0, Math.floor(840 / Math.max(1, longest * (script ? 0.43 : 0.76))));
  const small = Math.max(42, Math.round(Math.min(size, 170) * 0.3));
  return (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', maxWidth: 840, textShadow: SHADOW}}>
      {pre && <div style={{maxWidth: 820, lineHeight: 1.12, marginBottom: Math.round(size * 0.02)}}>{pre.map((i) => <Wd key={i} i={i} from={from} kind="small" size={small} color="#fff" />)}</div>}
      <div style={{transform: `scale(${sc})`, whiteSpace: 'nowrap', lineHeight: script ? 0.85 : 0.98}}>{lines.map((l, k) => <div key={k}>{l.map((i) => <Wd key={i} i={i} from={from} kind={script ? 'script' : 'main'} size={size} color={color} />)}</div>)}</div>
      {post && <div style={{maxWidth: 820, lineHeight: 1.12, marginTop: Math.round(size * 0.06)}}>{post.map((i) => <Wd key={i} i={i} from={from} kind="small" size={small} color="#fff" />)}</div>}
    </div>
  );
};
const Place: React.FC<{y: number; children: React.ReactNode}> = ({y, children}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top: y, display: 'flex', justifyContent: 'center'}}>{children}</div>
);
const Grain: React.FC<{o?: number}> = ({o = 0.3}) => {
  const fr = useCurrentFrame();
  return <Img src={staticFile('grain.png')} style={{position: 'absolute', width: '100%', height: '100%', mixBlendMode: 'overlay', opacity: o,
    transform: `translate(${(fr * 37) % 7 - 3}px, ${(fr * 53) % 7 - 3}px) scale(1.01)`}} />;
};
const Shade: React.FC = () => (
  <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0) 25%, rgba(0,0,0,0.25) 45%, rgba(0,0,0,0.5) 62%, rgba(0,0,0,0.25) 85%, rgba(0,0,0,0.3) 100%)'}} />
);

/* ---------- Piezas ---------- */
/* Toma de apoyo a pantalla completa */
const Foot: React.FC<{src: string; at?: number; len: number; dim?: number; ox?: number; oy?: number}> = ({src, at = 0, len, dim = 1, ox = 50, oy = 40}) => {
  const fr = useCurrentFrame();
  const sp = spring({frame: fr, fps: FPS, config: {damping: 200, mass: 0.6}, durationInFrames: 9});
  const z = interpolate(sp, [0, 1], [1.12, 1.02]) + interpolate(fr, [0, len], [0, 0.06]);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{transform: `scale(${z})`, transformOrigin: `${ox}% ${oy}%`}}>
        <OffthreadVideo src={A(src + '.mp4')} muted startFrom={Math.round(at * FPS)} style={{width: '100%', height: '100%', objectFit: 'cover', filter: `contrast(1.04) brightness(${dim})`}} />
      </AbsoluteFill>
      <Shade />
    </AbsoluteFill>
  );
};
/* Tarjeta de punto: número grande que entra con golpe + título */
const PointCard: React.FC<{n: number; from: number; title: number[]}> = ({n, from, title}) => {
  const fr = useCurrentFrame();
  const p = spring({frame: fr, fps: FPS, config: {damping: 10, stiffness: 180, mass: 0.7}});
  const ring = interpolate(fr, [2, 16], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 70% 50% at 50% 42%, rgba(0,0,0,0.35), rgba(0,0,0,0.75))'}} />
      <Place y={300}><div style={{fontFamily: POP, fontWeight: 800, fontSize: 46, letterSpacing: '0.3em', color: '#fff', textShadow: SHADOW, opacity: ring}}>NÚMERO</div></Place>
      <div style={{position: 'absolute', left: 540 - 210, top: 380, width: 420, height: 420, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${p})`}}>
        <svg width={420} height={420} style={{position: 'absolute'}}><circle cx={210} cy={210} r={196} fill="none" stroke={YELLOW} strokeWidth={12} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ring} transform="rotate(-90 210 210)" /></svg>
        <div style={{fontFamily: POP, fontWeight: 900, fontSize: 330, color: YELLOW, lineHeight: 1, textShadow: '0 10px 50px rgba(0,0,0,0.6)'}}>{n}</div>
      </div>
      <Place y={880}><Stack t={0} main={title} size={150} from={from} /></Place>
    </AbsoluteFill>
  );
};
/* "-50 %" que se tacha */
const HalfPrice: React.FC<{at: number}> = ({at}) => {
  const fr = useCurrentFrame();
  const p = spring({frame: fr - at, fps: FPS, config: {damping: 11, mass: 0.5}});
  const x = interpolate(fr, [at + 14, at + 22], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});
  return (
    <div style={{position: 'absolute', left: 540 - 230, top: 330, width: 460, height: 260, transform: `scale(${p}) rotate(-6deg)`, opacity: Math.min(1, p * 1.5)}}>
      <div style={{width: '100%', height: '100%', borderRadius: 30, background: '#ff4b3e', display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontFamily: POP, fontWeight: 900, fontSize: 150, color: '#fff', boxShadow: '0 20px 60px rgba(0,0,0,0.5)'}}>-50%</div>
      <svg width={460} height={260} style={{position: 'absolute', top: 0, left: 0}}>
        <line x1={20} y1={20} x2={20 + 420 * x} y2={20 + 220 * x} stroke="#111" strokeWidth={22} strokeLinecap="round" />
        <line x1={440} y1={20} x2={440 - 420 * x} y2={20 + 220 * x} stroke="#111" strokeWidth={22} strokeLinecap="round" />
      </svg>
    </div>
  );
};
/* Estrella del producto estrella */
const Star: React.FC<{at: number; x: number; y: number}> = ({at, x, y}) => {
  const fr = useCurrentFrame();
  const p = spring({frame: fr - at, fps: FPS, config: {damping: 9, mass: 0.6}});
  const pts = Array.from({length: 10}, (_, k) => { const r = k % 2 ? 46 : 110; const a = (-90 + k * 36) * Math.PI / 180; return `${120 + r * Math.cos(a)},${120 + r * Math.sin(a)}`; }).join(' ');
  return (
    <div style={{position: 'absolute', left: x - 120, top: y - 120, transform: `scale(${p}) rotate(${interpolate(p, [0, 1], [-60, 0]) + Math.sin(fr / 8) * 4}deg)`, opacity: Math.min(1, p * 1.5),
      filter: `drop-shadow(0 0 30px ${YELLOW})`}}>
      <svg width={240} height={240}><polygon points={pts} fill={YELLOW} stroke="#111" strokeWidth={6} strokeLinejoin="round" /></svg>
    </div>
  );
};
/* Barra de margen que sube */
const Margin: React.FC<{at: number}> = ({at}) => {
  const fr = useCurrentFrame();
  const p = spring({frame: fr - at, fps: FPS, config: {damping: 200}, durationInFrames: 10});
  const g = interpolate(fr, [at + 6, at + 34], [0.15, 0.85], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  return (
    <div style={{position: 'absolute', left: 140, top: 330, width: 800, opacity: p, transform: `translateY(${(1 - p) * 30}px)`}}>
      <div style={{fontFamily: POP, fontWeight: 800, fontSize: 44, color: '#fff', textShadow: SHADOW, marginBottom: 14}}>Margen de ganancia</div>
      <div style={{height: 70, borderRadius: 35, background: 'rgba(0,0,0,0.55)', border: `4px solid ${YELLOW}`, overflow: 'hidden'}}>
        <div style={{width: `${g * 100}%`, height: '100%', background: YELLOW, borderRadius: 35}} />
      </div>
    </div>
  );
};
/* Ícono de despacho (caja) */
const BoxIcon: React.FC = () => (
  <svg width={360} height={320} viewBox="0 0 120 106">
    <path d="M60 6 L110 28 L110 80 L60 102 L10 80 L10 28 Z" fill={YELLOW} stroke="#111" strokeWidth={4} strokeLinejoin="round" />
    <path d="M10 28 L60 50 L110 28 M60 50 L60 102" fill="none" stroke="#111" strokeWidth={4} strokeLinejoin="round" />
    <path d="M35 17 L85 39" stroke="#111" strokeWidth={4} />
  </svg>
);
const Pop: React.FC<{at: number; children: React.ReactNode; x: number; y: number}> = ({at, children, x, y}) => {
  const fr = useCurrentFrame();
  const p = spring({frame: fr - at, fps: FPS, config: {damping: 11, mass: 0.5}});
  return <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) scale(${p})`, opacity: Math.min(1, p * 1.5)}}>{children}</div>;
};
/* Etiqueta checklist */
const Tick: React.FC<{label: string; y?: number}> = ({label, y = 930}) => {
  const fr = useCurrentFrame();
  const p = spring({frame: fr, fps: FPS, config: {damping: 12, mass: 0.5}});
  return (
    <Place y={y}>
      <div style={{display: 'flex', alignItems: 'center', gap: 26, transform: `scale(${p})`, textShadow: SHADOW}}>
        <div style={{width: 96, height: 96, borderRadius: 24, background: YELLOW, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: POP, fontWeight: 900, fontSize: 62, color: '#111', textShadow: 'none'}}>✓</div>
        <div style={{fontFamily: POP, fontWeight: 900, fontSize: Math.min(110, Math.floor(700 / (label.length * 0.74))), color: '#fff', textTransform: 'uppercase'}}>{label}</div>
      </div>
    </Place>
  );
};
/* Rol del punto 3: "¿Quién va a …?" con contador 1/4 … 4/4 */
const Role: React.FC<{k: number; children?: React.ReactNode}> = ({k, children}) => {
  const fr = useCurrentFrame();
  const p = spring({frame: fr, fps: FPS, config: {damping: 12, mass: 0.5}});
  return (
    <>
      {children}
      <div style={{position: 'absolute', right: 150, top: 230, padding: '10px 22px', borderRadius: 999, background: YELLOW, fontFamily: POP, fontWeight: 900, fontSize: 40, color: '#111', transform: `scale(${p})`}}>{k}/4</div>
    </>
  );
};

/* ---------- Guion: [inicio ms, fin ms, capa sobre Sandra] ---------- */
type Sc = {from: number; to: number; el: (len: number) => React.ReactNode; aroll?: boolean};
const T_: React.FC<{from: number; to: number; texts: T[]; y?: number}> = ({from, to, texts, y = 1010}) => (
  <>
    {texts.map((t, k) => {
      const end = k + 1 < texts.length ? texts[k + 1].t : to;
      return <Sequence key={k} from={f(t.t) - f(from)} durationInFrames={f(end) - f(t.t)} layout="none"><Place y={y}><Stack {...t} from={f(t.t)} /></Place></Sequence>;
    })}
  </>
);
const sc = (from: number, to: number, el: (len: number) => React.ReactNode, aroll = false): Sc => ({from, to, el, aroll});
const SCENES: Sc[] = [
  // Gancho
  sc(0, 5600, () => <T_ from={0} to={5600} texts={[{t: 0, pre: R(0, 2), main: [3], post: R(4, 7)}, {t: 3160, pre: R(11, 16), main: R(17, 20)}]} />, true),
  sc(5600, 6900, () => (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{background: `radial-gradient(ellipse 60% 45% at 50% 45%, ${YELLOW}26, rgba(0,0,0,0))`}} />
      <Place y={560}><Stack t={0} pre={R(21, 23)} main={[24]} size={420} from={f(5600)} /></Place>
      <Place y={1080}><Stack t={0} main={[25]} size={150} color="#fff" from={f(5600)} /></Place>
      <Grain />
    </AbsoluteFill>)),
  // 1. Equipo comercial
  sc(6900, 9160, (n) => <><Foot src="a01" at={0} len={n} dim={0.7} /><PointCard n={1} from={f(6900)} title={R(28, 29)} /></>),
  sc(9160, 13920, () => <T_ from={9160} to={13920} texts={[{t: 9160, pre: R(30, 33), main: [36]}, {t: 11480, pre: R(37, 42), main: R(46, 48)}]} />, true),
  sc(13920, 16000, (n) => <><Foot src="a01" at={4.0} len={n} /><T_ from={13920} to={16000} texts={[{t: 13920, pre: R(49, 52), main: R(54, 55)}]} /></>),
  sc(16000, 18460, (n) => <><Foot src="a03" at={0.5} len={n} /><T_ from={16000} to={18460} texts={[{t: 16000, pre: [56], main: [57], post: R(58, 63)}]} /></>),
  // 2. Estrategia del producto
  sc(18460, 21300, (n) => <><Foot src="c10" at={2.0} len={n} dim={0.7} /><PointCard n={2} from={f(18460)} title={R(66, 68)} /></>),
  sc(21300, 25620, () => <><HalfPrice at={f(ms(79)) - f(21300)} /><T_ from={21300} to={25620} texts={[{t: 21300, pre: R(69, 73), main: [74]}, {t: 23580, pre: R(76, 78), main: R(79, 81)}]} /></>, true),
  sc(25620, 28240, (n) => <><Foot src="c13" at={0} len={n} /><Star at={f(ms(89)) - f(25620)} x={330} y={1470} /><T_ from={25620} to={28240} texts={[{t: 25620, pre: R(83, 87), main: R(88, 89)}]} /></>),
  sc(28240, 32160, () => <><Margin at={f(ms(98)) - f(28240)} /><T_ from={28240} to={32160} texts={[{t: 28240, pre: R(94, 97), main: R(98, 100)}, {t: 30140, pre: R(101, 103), main: R(104, 105)}]} /></>, true),
  // 3. Estructura de ventas
  sc(32160, 34760, (n) => <><Foot src="a04" at={0} len={n} dim={0.7} /><PointCard n={3} from={f(32160)} title={R(109, 112)} /></>),
  sc(34760, 35800, (n) => <Role k={1}><Foot src="a02" at={0} len={n} /><T_ from={34760} to={35800} texts={[{t: 34760, pre: R(113, 115), main: [116]}]} /></Role>),
  sc(35800, 37100, (n) => <Role k={2}><Foot src="a00" at={0.3} len={n} /><T_ from={35800} to={37100} texts={[{t: 35800, pre: R(117, 121), main: [122]}]} /></Role>),
  sc(37100, 38780, (n) => <Role k={3}><Foot src="c12" at={0.3} len={n} /><T_ from={37100} to={38780} texts={[{t: 37100, pre: R(123, 125), main: [126], post: R(127, 128)}]} /></Role>),
  sc(38780, 41220, () => (
    <Role k={4}>
      <AbsoluteFill style={{background: '#000'}}>
        <AbsoluteFill style={{background: `radial-gradient(ellipse 60% 45% at 50% 40%, ${YELLOW}22, rgba(0,0,0,0))`}} />
        <Pop at={3} x={540} y={600}><BoxIcon /></Pop><Grain />
      </AbsoluteFill>
      <T_ from={38780} to={41220} texts={[{t: 38780, pre: R(129, 134), main: R(135, 137)}]} />
    </Role>)),
  sc(41220, 44980, (n) => <><Foot src="a04" at={1.3} len={n} /><T_ from={41220} to={44980} texts={[{t: 41220, pre: R(141, 146), main: [147], post: R(148, 149)}, {t: 43900, pre: [150], main: R(151, 153)}]} /></>),
  sc(44980, 46540, (n) => <><Foot src="c05" at={0.5} len={n} /><T_ from={44980} to={46540} texts={[{t: 44980, pre: R(154, 156), main: R(157, 158), post: [159]}]} /></>),
  sc(46540, 48680, (n) => <><Foot src="s15" at={4} len={n} /><T_ from={46540} to={48680} texts={[{t: 46540, main: R(160, 161), post: [162]}]} /></>),
  sc(48680, 52560, () => <T_ from={48680} to={52560} texts={[{t: 48680, pre: R(163, 167), main: R(168, 169), script: true}, {t: 50920, pre: R(171, 176), main: [177]}]} />, true),
  // Lo que ya tienes
  sc(52560, 54080, (n) => <><Foot src="c12" at={1.4} len={n} /><Tick label="fábrica" /></>),
  sc(54080, 55100, (n) => <><Foot src="c06" at={0.5} len={n} /><Tick label="tienda física" /></>),
  sc(55100, 55740, (n) => <><Foot src="c02" at={1.2} len={n} /><Tick label="producto" /></>),
  sc(55740, 56460, (n) => <><Foot src="c00" at={5.0} len={n} /><Tick label="inventario" /></>),
  sc(56460, 58020, (n) => <><Foot src="c00" at={1.0} len={n} /><Tick label="mercancía en stock" /></>),
  sc(58020, 64040, () => <T_ from={58020} to={64040} texts={[{t: 58020, pre: R(196, 198), main: R(199, 201)}, {t: 60240, pre: R(202, 204), main: R(205, 207)}, {t: 61780, pre: R(208, 211), main: R(212, 214)}]} />, true),
  // Cierre
  sc(64040, 71371, () => <T_ from={64040} to={71371} texts={[{t: 64040, pre: [215], main: [216], post: R(218, 221)}, {t: 66540, pre: R(223, 228), main: [229], script: true}, {t: 68620, pre: R(230, 233), main: R(234, 236), post: R(237, 239)}]} />, true),
];

/* ---------- Cámara en las tomas de Sandra: corte seco abierto / primer plano cada ~3 s ---------- */
const AROLL = SCENES.filter((s) => s.aroll).map((s) => [s.from, s.to] as [number, number]);
type Shot = {a: number; b: number; close: boolean};
const SHOTS: Shot[] = (() => {
  const out: Shot[] = [];
  for (const [a, b] of AROLL) {
    let t = a, close = false;
    while (b - t > 4200) {
      const c = W.map((w) => w.s).filter((s) => s >= t + 2200 && s <= t + 3800 && b - s >= 1800);
      if (!c.length) break;
      const s = c.reduce((x, y) => (Math.abs(y - t - 3000) < Math.abs(x - t - 3000) ? y : x));
      out.push({a: t, b: s, close}); close = !close; t = s;
    }
    out.push({a: t, b, close});
  }
  return out;
})();
const Cam: React.FC<{children: React.ReactNode}> = ({children}) => {
  const fr = useCurrentFrame();
  const t0 = (fr / FPS) * 1000;
  const c = SHOTS.find((k) => t0 >= k.a && t0 < k.b) ?? {a: 0, b: 1, close: false};
  const t = interpolate(t0, [c.a, c.b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.sin)});
  const z = c.close ? 1.28 + 0.04 * t : 1.0 + 0.05 * t;
  const s = fr / FPS;
  return <AbsoluteFill style={{transform: `translate(${4 * Math.sin(s * 0.8)}px, ${3 * Math.sin(s * 1.1 + 0.6)}px) scale(${z})`, transformOrigin: c.close ? '50% 30%' : '50% 35%'}}>{children}</AbsoluteFill>;
};

/* ---------- Audio ---------- */
const MUS = Number(P.MUS ?? 1.6);
const SFX = Number(P.SFX ?? 1.5);
const voiceAt = (t: number) => W.some((w) => t >= w.s - 250 && t <= w.e + 300);
const duck = (fr: number) => {
  let acc = 0;
  for (let k = -6; k <= 6; k++) acc += voiceAt(((fr + k) / FPS) * 1000) ? 0.028 : 0.06;
  return (acc / 13) * MUS;
};
const POPS = [3, 17, 36, 46, 54, 57, 74, 79, 88, 98, 104, 116, 122, 126, 135, 147, 151, 157, 160, 168, 177, 199, 205, 212, 229, 234];
const S: [string, number, number, number][] = [ // [archivo, ms, volumen, cuadros]
  ['hit', 5600, 0.07, 50], ['shimmer', 5600, 0.04, 50],
  ['hit', 6900, 0.08, 50], ['hit', 18460, 0.08, 50], ['hit', 32160, 0.08, 50],
  ['wrong', ms(79) + 470, 0.05, 20], ['shimmer', ms(89), 0.05, 50], ['tap', ms(98) + 200, 0.08, 12],
  ['correct', 34760, 0.06, 24], ['notif', 35800, 0.06, 20], ['correct', 37100, 0.06, 24], ['correct', 38780, 0.06, 24],
  ['kaching', ms(160), 0.06, 30],
  ['correct', 52560, 0.06, 24], ['correct', 54080, 0.06, 24], ['correct', 55100, 0.06, 24], ['correct', 55740, 0.06, 24], ['correct', 56460, 0.06, 24],
  ['hit', ms(216), 0.07, 50],
];
const WHOOSH = [13920, 16000, 21300, 25620, 28240, 41220, 44980, 46540, 48680, 58020, 64040];

export const Tres: React.FC = () => (
  <AbsoluteFill style={{background: '#000'}}>
    <Cam>
      <OffthreadVideo src={A('aroll.mp4')} muted={!!P.muteVoice} style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'contrast(1.04) saturate(1.02)'}} />
    </Cam>
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0) 45%, rgba(0,0,0,0.38) 62%, rgba(0,0,0,0.12) 80%, rgba(0,0,0,0) 100%)'}} />
    {SCENES.map((s, k) => <Sequence key={k} from={f(s.from)} durationInFrames={f(s.to) - f(s.from)}>{s.el(f(s.to) - f(s.from))}</Sequence>)}

    <Audio src={A('music.wav')} volume={(fr) => duck(fr)} />
    {POPS.map((i) => <Sequence key={`p${i}`} from={ws(i)} durationInFrames={8}><Audio src={staticFile('pop.wav')} volume={0.05 * SFX} /></Sequence>)}
    {WHOOSH.map((t) => <Sequence key={`w${t}`} from={f(t) + 1} durationInFrames={24}><Audio src={staticFile('air.wav')} volume={0.08 * SFX} /></Sequence>)}
    {S.map(([n, t, v, d], k) => <Sequence key={`s${k}`} from={f(t)} durationInFrames={d}><Audio src={staticFile(`${n}.wav`)} volume={v * SFX} /></Sequence>)}
  </AbsoluteFill>
);
