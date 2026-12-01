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
    <div style={{position: 'absolute', left: 540 - 200, top: 700, width: 400, height: 226, transform: `scale(${p}) rotate(-6deg)`, opacity: Math.min(1, p * 1.5)}}>
      <div style={{width: '100%', height: '100%', borderRadius: 30, background: '#ff4b3e', display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontFamily: POP, fontWeight: 900, fontSize: 130, color: '#fff', boxShadow: '0 20px 60px rgba(0,0,0,0.5)'}}>-50%</div>
      <svg width={400} height={226} style={{position: 'absolute', top: 0, left: 0}}>
        <line x1={18} y1={18} x2={18 + 364 * x} y2={18 + 190 * x} stroke="#111" strokeWidth={22} strokeLinecap="round" />
        <line x1={382} y1={18} x2={382 - 364 * x} y2={18 + 190 * x} stroke="#111" strokeWidth={22} strokeLinecap="round" />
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
    <div style={{position: 'absolute', left: 140, top: 790, width: 800, opacity: p, transform: `translateY(${(1 - p) * 30}px)`}}>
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
  sc(5600, 6760, () => (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{background: `radial-gradient(ellipse 60% 45% at 50% 45%, ${YELLOW}26, rgba(0,0,0,0))`}} />
      <Place y={560}><Stack t={0} pre={R(21, 23)} main={[24]} size={420} from={f(5600)} /></Place>
      <Place y={1080}><Stack t={0} main={[25]} size={150} color="#fff" from={f(5600)} /></Place>
      <Grain />
    </AbsoluteFill>)),
  sc(6760, 11880, () => <T_ from={6760} to={11880} texts={[{t: 6760, pre: R(26, 28), main: R(29, 31), post: R(32, 36)}, {t: 9700, pre: R(37, 39), main: R(40, 43)}]} />, true),
  // 1. Equipo comercial
  sc(11880, 14200, (n) => <><Foot src="a01" at={0} len={n} dim={0.7} /><PointCard n={1} from={f(11880)} title={R(46, 47)} /></>),
  sc(14200, 18940, () => <T_ from={14200} to={18940} texts={[{t: 14200, pre: R(48, 51), main: [54]}, {t: 16500, pre: R(55, 60), main: R(64, 66)}]} />, true),
  sc(18940, 21020, (n) => <><Foot src="a01" at={4.0} len={n} /><T_ from={18940} to={21020} texts={[{t: 18940, pre: R(67, 70), main: R(72, 73)}]} /></>),
  sc(21020, 23440, (n) => <><Foot src="a03" at={0.5} len={n} /><T_ from={21020} to={23440} texts={[{t: 21020, pre: [74], main: [75], post: R(76, 81)}]} /></>),
  // 2. Estrategia del producto
  sc(23440, 26000, (n) => <><Foot src="c10" at={2.0} len={n} dim={0.7} /><PointCard n={2} from={f(23440)} title={R(84, 86)} /></>),
  sc(26000, 30520, () => <><HalfPrice at={f(ms(97)) - f(26000)} /><T_ from={26000} to={30520} texts={[{t: 26000, pre: R(87, 91), main: [92]}, {t: 28600, pre: R(94, 96), main: R(97, 99)}]} /></>, true),
  sc(30520, 33240, (n) => <><Foot src="c13" at={0} len={n} /><Star at={f(ms(107)) - f(30520)} x={330} y={1470} /><T_ from={30520} to={33240} texts={[{t: 30520, pre: R(101, 105), main: R(106, 107)}]} /></>),
  sc(33240, 37140, () => <><Margin at={f(ms(116)) - f(33240)} /><T_ from={33240} to={37140} texts={[{t: 33240, pre: R(112, 115), main: R(116, 118)}, {t: 35160, pre: R(119, 121), main: R(122, 123)}]} /></>, true),
  // 3. Estructura de ventas
  sc(37140, 39760, (n) => <><Foot src="a04" at={0} len={n} dim={0.7} /><PointCard n={3} from={f(37140)} title={R(127, 130)} /></>),
  sc(39760, 40820, (n) => <Role k={1}><Foot src="a02" at={0} len={n} /><T_ from={39760} to={40820} texts={[{t: 39760, pre: R(131, 133), main: [134]}]} /></Role>),
  sc(40820, 42140, (n) => <Role k={2}><Foot src="a00" at={0.3} len={n} /><T_ from={40820} to={42140} texts={[{t: 40820, pre: R(135, 139), main: [140]}]} /></Role>),
  sc(42140, 43820, (n) => <Role k={3}><Foot src="c12" at={0.3} len={n} /><T_ from={42140} to={43820} texts={[{t: 42140, pre: R(141, 143), main: [144], post: R(145, 146)}]} /></Role>),
  sc(43820, 46240, () => (
    <Role k={4}>
      <AbsoluteFill style={{background: '#000'}}>
        <AbsoluteFill style={{background: `radial-gradient(ellipse 60% 45% at 50% 40%, ${YELLOW}22, rgba(0,0,0,0))`}} />
        <Pop at={3} x={540} y={600}><BoxIcon /></Pop><Grain />
      </AbsoluteFill>
      <T_ from={43820} to={46240} texts={[{t: 43820, pre: R(147, 152), main: R(153, 155)}]} />
    </Role>)),
  sc(46240, 50000, (n) => <><Foot src="a04" at={1.3} len={n} /><T_ from={46240} to={50000} texts={[{t: 46240, pre: R(159, 164), main: [165], post: R(166, 167)}, {t: 48900, pre: [168], main: R(169, 171)}]} /></>),
  sc(50000, 51560, (n) => <><Foot src="c05" at={0.5} len={n} /><T_ from={50000} to={51560} texts={[{t: 50000, pre: R(172, 174), main: R(175, 176), post: [177]}]} /></>),
  sc(51560, 53680, (n) => <><Foot src="s15" at={4} len={n} /><T_ from={51560} to={53680} texts={[{t: 51560, main: R(178, 179), post: [180]}]} /></>),
  sc(53680, 57680, () => <T_ from={53680} to={57680} texts={[{t: 53680, pre: R(181, 185), main: R(186, 187), script: true}, {t: 55760, pre: R(189, 194), main: [195]}]} />, true),
  // Lo que ya tienes
  sc(57680, 59080, (n) => <><Foot src="c12" at={1.4} len={n} /><Tick label="fábrica" /></>),
  sc(59080, 60100, (n) => <><Foot src="c06" at={0.5} len={n} /><Tick label="tienda física" /></>),
  sc(60100, 60740, (n) => <><Foot src="c02" at={1.2} len={n} /><Tick label="producto" /></>),
  sc(60740, 61480, (n) => <><Foot src="c00" at={5.0} len={n} /><Tick label="inventario" /></>),
  sc(61480, 63040, (n) => <><Foot src="c00" at={1.0} len={n} /><Tick label="mercancía en stock" /></>),
  sc(63040, 69040, () => <T_ from={63040} to={69040} texts={[{t: 63040, pre: R(214, 216), main: R(217, 219)}, {t: 65240, pre: R(220, 222), main: R(223, 225)}, {t: 66800, pre: R(226, 229), main: R(230, 232)}]} />, true),
  // Cierre
  sc(69040, 76331, () => <T_ from={69040} to={76331} texts={[{t: 69040, pre: [233], main: [234], post: R(236, 239)}, {t: 71560, pre: R(241, 246), main: [247], script: true}, {t: 73620, pre: R(248, 251), main: R(252, 254), post: R(255, 257)}]} />, true),
];

/* ---------- Cámara en las tomas de Sandra: corte seco abierto / primer plano cada ~3 s ---------- */
const AROLL = SCENES.filter((s) => s.aroll).map((s) => [s.from, s.to] as [number, number]);
type Shot = {a: number; b: number; close: boolean};
// escenas con gráfico (-50 %, margen): siempre plano abierto para que el gráfico quede en el pecho y no tape la cara
const WIDE: [number, number][] = [[26000, 30520], [33240, 37140]];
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
  for (const sh of out) if (WIDE.some(([a, b]) => sh.a < b && sh.b > a)) sh.close = false;
  return out;
})();
const Cam: React.FC<{children: React.ReactNode}> = ({children}) => {
  const fr = useCurrentFrame();
  const t0 = (fr / FPS) * 1000;
  const c = SHOTS.find((k) => t0 >= k.a && t0 < k.b) ?? {a: 0, b: 1, close: false};
  const t = interpolate(t0, [c.a, c.b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.sin)});
  const z = c.close ? 1.28 + 0.04 * t : 1.0 + 0.05 * t;
  const s = fr / FPS;
  // encuadre base: sube la imagen ~260 px (hay pared vacía arriba) y amplía 15 % para cubrir abajo
  return (
    <AbsoluteFill style={{transform: 'translateY(-260px) scale(1.15)', transformOrigin: '50% 0%'}}>
      <AbsoluteFill style={{transform: `translate(${4 * Math.sin(s * 0.8)}px, ${3 * Math.sin(s * 1.1 + 0.6)}px) scale(${z})`, transformOrigin: c.close ? '50% 30%' : '50% 35%'}}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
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
const POPS = [3, 17, 54, 64, 72, 75, 92, 97, 106, 116, 122, 134, 140, 144, 153, 165, 169, 175, 178, 186, 195, 217, 223, 230, 247, 252];
const S: [string, number, number, number][] = [ // [archivo, ms, volumen, cuadros]
  ['hit', 5600, 0.07, 50], ['shimmer', 5600, 0.04, 50],
  ['hit', 12000, 0.05, 50], ['hit', 23440, 0.06, 50], ['hit', 37140, 0.06, 50],
  ['wrong', ms(97) + 470, 0.05, 20], ['shimmer', ms(107), 0.05, 50], ['tap', ms(116) + 200, 0.08, 12],
  ['correct', 39760, 0.06, 24], ['notif', 40820, 0.06, 20], ['correct', 42140, 0.06, 24], ['correct', 43640, 0.04, 24],
  ['kaching', ms(178), 0.06, 30],
  ['correct', 57680, 0.06, 24], ['correct', 59080, 0.06, 24], ['correct', 60100, 0.06, 24], ['correct', 60740, 0.06, 24], ['correct', 61480, 0.06, 24],
  ['hit', ms(234), 0.07, 50],
];
const WHOOSH = [18940, 21020, 30520, 33240, 46240, 50000, 51560, 53680, 63040, 69040];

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
