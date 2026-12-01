import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame, Easing, getInputProps, delayRender, continueRender} from 'remotion';
import data from './voz2_words.json';

/* Reel 13 — voz en off "Si tienes mercancía, vendedores y bodega…" (base del reel 12). Antes: Reel 12 — "3 cosas para implementar los lives sin salir tú en cámara" (carpeta "Dolor 3").
   Sandra a cámara + auditorías de alumnas (a00–a04) + tomas de bodegas/lives del reel 10.
   a00 (WhatsApp) va desenfocado completo: se leían nombre, teléfono y dirección de una clienta. */

const FPS = 30;
const POP = 'Poppins';
const SCRIPT = 'Caveat';
const YELLOW = '#fdf7ad';
const W = data.words as {w: string; s: number; e: number}[];
export const VOZ2_DURATION = Math.ceil((data.dur / 1000) * FPS);
const f = (ms: number) => Math.round((ms / 1000) * FPS);
const ws = (i: number) => f(W[i].s);
const ms = (i: number) => W[i].s;
const R = (a: number, b: number) => Array.from({length: b - a + 1}, (_, k) => a + k);
const ease = Easing.bezier(0.22, 1, 0.36, 1);
const P = getInputProps() as any;
const A = (n: string) => staticFile(`voz2/${n}`);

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
      <Place y={500}><div style={{fontFamily: POP, fontWeight: 800, fontSize: 46, letterSpacing: '0.3em', color: '#fff', textShadow: SHADOW, opacity: ring}}>NÚMERO</div></Place>
      <div style={{position: 'absolute', left: 540 - 210, top: 580, width: 420, height: 420, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${p})`}}>
        <svg width={420} height={420} style={{position: 'absolute'}}><circle cx={210} cy={210} r={196} fill="none" stroke={YELLOW} strokeWidth={12} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ring} transform="rotate(-90 210 210)" /></svg>
        <div style={{fontFamily: POP, fontWeight: 900, fontSize: 330, color: YELLOW, lineHeight: 1, textShadow: '0 10px 50px rgba(0,0,0,0.6)'}}>{n}</div>
      </div>
      <Place y={1080}><Stack t={0} main={title} size={150} from={from} /></Place>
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

/* ---------- Guion (voz en off: todo va sobre tomas o tarjetas) ---------- */
type Sc = {from: number; to: number; el: (len: number) => React.ReactNode; whoosh?: boolean};
const T_: React.FC<{from: number; to: number; texts: T[]; y?: number}> = ({from, to, texts, y = 1010}) => (
  <>
    {texts.map((t, k) => {
      const end = k + 1 < texts.length ? texts[k + 1].t : to;
      return <Sequence key={k} from={f(t.t) - f(from)} durationInFrames={f(end) - f(t.t)} layout="none"><Place y={y}><Stack {...t} from={f(t.t)} /></Place></Sequence>;
    })}
  </>
);
const Dark: React.FC<{children?: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{background: '#000'}}>
    <AbsoluteFill style={{background: `radial-gradient(ellipse 60% 45% at 50% 42%, ${YELLOW}22, rgba(0,0,0,0))`}} />
    {children}<Grain o={0.25} />
  </AbsoluteFill>
);
const sc = (from: number, to: number, el: (len: number) => React.ReactNode, whoosh = false): Sc => ({from, to, el, whoosh});
/* Difumina una zona (comentarios con nombres de personas en los lives) */
const BlurBox: React.FC<{x: number; y: number; w: number; h: number}> = ({x, y, w, h}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', background: 'rgba(0,0,0,0.08)', borderRadius: 20}} />
);
/* Burbuja de chat (sin logos) */
const ChatIcon: React.FC = () => (
  <svg width={380} height={380} viewBox="0 0 100 100"><path d="M50 8C27 8 9 24 9 44c0 9 4 17 10 23l-4 17 18-8c5 2 11 3 17 3 23 0 41-16 41-36S73 8 50 8z" fill={YELLOW} />
    <circle cx="33" cy="44" r="5" fill="#111" /><circle cx="50" cy="44" r="5" fill="#111" /><circle cx="67" cy="44" r="5" fill="#111" /></svg>
);
// Tomas distintas a las del reel 12: importadora de juguetes (aut, número difuminado), c03, c08, c09, c11, s14, s17,
// y partes no usadas de a01 (8–11 s) y a03 (3,4–5,6 s).
const SCENES: Sc[] = [
  // Gancho
  sc(0, 1340, (n) => <><Foot src="aut" at={3.9} len={n} /><T_ from={0} to={1340} texts={[{t: 0, pre: [0, 1], main: [2]}]} /></>),
  sc(1340, 2200, (n) => <><Foot src="aut" at={1.9} len={n} /><T_ from={1340} to={2200} texts={[{t: 1340, pre: [3], main: [4]}]} /></>, true),
  sc(2200, 3300, (n) => <><Foot src="aut" at={14.2} len={n} /><T_ from={2200} to={3300} texts={[{t: 2200, pre: R(5, 7), main: [8]}]} /></>, true),
  sc(3300, 4580, () => <Dark><Place y={560}><Stack t={0} pre={R(9, 11)} main={[12]} size={420} from={f(3300)} /></Place><Place y={1080}><Stack t={0} main={[13]} size={150} color="#fff" from={f(3300)} /></Place></Dark>),
  sc(4580, 6900, (n) => <><Foot src="aut" at={9.6} len={n} /><T_ from={4580} to={6900} texts={[{t: 4580, pre: R(15, 19), main: R(20, 24)}]} /></>, true),
  // 1. Equipo comercial capacitado
  sc(6900, 9200, (n) => <><Foot src="c08" at={0.3} len={n} dim={0.7} /><PointCard n={1} from={f(6900)} title={R(28, 30)} /></>),
  sc(9200, 11880, (n) => <><Foot src="c11" at={0.1} len={n} /><T_ from={9200} to={11880} texts={[{t: 9200, pre: R(32, 35), main: [36], post: R(37, 39)}]} /></>, true),
  sc(11880, 15000, (n) => <><Foot src="aut" at={15.95} len={n} /><T_ from={11880} to={15000} texts={[{t: 11880, pre: R(40, 44), main: [45], post: R(46, 50)}]} /></>, true),
  sc(15000, 17820, (n) => <><Foot src="a01" at={8.8} len={n} /><T_ from={15000} to={17820} texts={[{t: 15000, pre: R(52, 55), main: [56], post: R(57, 62)}]} /></>, true),
  // 2. Estrategia de producto
  sc(17820, 20180, (n) => <><Foot src="c03" at={0.1} len={n} dim={0.7} /><PointCard n={2} from={f(17820)} title={R(66, 68)} /></>),
  sc(20180, 21900, (n) => <><Foot src="aut" at={5.3} len={n} /><T_ from={20180} to={23480} texts={[{t: 20180, pre: R(69, 73), main: R(74, 76), post: R(77, 83)}]} /></>, true),
  sc(21900, 23480, (n) => <><Foot src="aut" at={18.9} len={n} /><T_ from={20180} to={23480} texts={[{t: 20180, pre: R(69, 73), main: R(74, 76), post: R(77, 83)}]} /></>),
  sc(23480, 26700, (n) => <><Foot src="c08" at={3.3} len={n} /><Star at={f(ms(87)) - f(23480)} x={300} y={520} /><T_ from={23480} to={26700} texts={[{t: 23480, pre: R(84, 86), main: [87], post: R(88, 91)}]} /></>, true),
  sc(26700, 30160, (n) => <><Foot src="s14" at={10} len={n} dim={0.55} /><BlurBox x={0} y={1400} w={1080} h={520} /><Margin at={f(ms(95)) - f(26700)} /><T_ from={26700} to={30160} texts={[{t: 26700, pre: R(92, 94), main: R(95, 97)}, {t: 28300, pre: R(98, 99), main: [100], post: R(101, 102)}]} /></>, true),
  // 3. Estrategia de ventas
  sc(30160, 32480, (n) => <><Foot src="c09" at={0.5} len={n} dim={0.7} /><PointCard n={3} from={f(30160)} title={R(106, 108)} /></>),
  sc(32480, 33360, (n) => <Role k={1}><Foot src="aut" at={21.0} len={n} /><T_ from={32480} to={33360} texts={[{t: 32480, pre: R(109, 111), main: [112]}]} /></Role>),
  sc(33360, 34580, () => <Role k={2}><Dark><Pop at={3} x={540} y={600}><ChatIcon /></Pop></Dark><T_ from={33360} to={34580} texts={[{t: 33360, pre: R(113, 115), main: [116], post: R(117, 118)}]} /></Role>),
  sc(34580, 35820, (n) => <Role k={3}><Foot src="aut" at={23.6} len={n} /><BlurBox x={0} y={1420} w={1080} h={500} /><T_ from={34580} to={35820} texts={[{t: 34580, pre: R(119, 121), main: [122], post: R(123, 124)}]} /></Role>),
  sc(35820, 37400, () => (
    <Role k={4}>
      <Dark><Pop at={3} x={540} y={600}><BoxIcon /></Pop></Dark>
      <T_ from={35820} to={37400} texts={[{t: 35820, pre: R(125, 127), main: [128], post: R(129, 130)}]} />
    </Role>)),
  sc(37400, 40020, (n) => <><Foot src="aut" at={29.9} len={n} /><T_ from={37400} to={40020} texts={[{t: 37400, pre: R(131, 135), main: R(136, 137), post: R(138, 139)}]} /></>, true),
  sc(40020, 43220, (n) => <><Foot src="aut" at={33.0} len={n} /><T_ from={40020} to={43220} texts={[{t: 40020, pre: R(140, 143), main: R(144, 145), post: R(146, 149)}]} /></>, true),
  // Lo interesante
  sc(43220, 44880, () => <Dark><T_ from={43220} to={44880} y={820} texts={[{t: 43220, pre: R(150, 155), main: [156], script: true}]} /></Dark>, true),
  sc(44880, 46260, (n) => <><Foot src="aut" at={36.7} len={n} /><Tick label="fábrica" /></>),
  sc(46260, 47400, (n) => <><Foot src="s17" at={14.2} len={n} /><BlurBox x={0} y={1230} w={1080} h={690} /><Tick label="distribuidora" /></>),
  sc(47400, 48220, (n) => <><Foot src="s15" at={12} len={n} /><Tick label="tienda establecida" /></>),
  sc(48220, 51100, (n) => <><Foot src="s17" at={30} len={n} /><BlurBox x={0} y={1230} w={1080} h={690} /><T_ from={48220} to={51100} texts={[{t: 48220, pre: R(168, 171), main: R(172, 173), post: R(174, 177)}]} /></>, true),
  sc(51100, 53260, (n) => <><Foot src="a03" at={3.4} len={n} /><T_ from={51100} to={53260} texts={[{t: 51100, pre: R(178, 182), main: R(183, 185)}]} /></>, true),
  sc(53260, 55480, (n) => <><Foot src="c04" at={5.5} len={n} /><T_ from={53260} to={55480} texts={[{t: 53260, pre: R(186, 190), main: R(191, 193)}]} /></>, true),
  // Cierre
  sc(55480, 59740, (n) => <><Foot src="c07" at={6.0} len={n} dim={0.6} /><T_ from={55480} to={59740} texts={[{t: 55480, pre: [194], main: [195], post: R(197, 200)}, {t: 57180, pre: R(201, 204), main: R(205, 206), post: R(207, 211)}]} /></>, true),
];

/* ---------- Audio ---------- */
const MUS = Number(P.MUS ?? 1.6);
const SFX = Number(P.SFX ?? 1.5);
const voiceAt = (t: number) => W.some((w) => t >= w.s - 250 && t <= w.e + 300);
const duck = (fr: number) => {
  let acc = 0;
  for (let k = -6; k <= 6; k++) acc += voiceAt(((fr + k) / FPS) * 1000) ? 0.028 : 0.06;
  return (acc / 13) * MUS;
};
const POPS = [2, 4, 8, 24, 36, 45, 56, 76, 87, 97, 100, 112, 116, 122, 128, 137, 145, 173, 185, 193, 195, 206];
const S: [string, number, number, number][] = [ // [archivo, ms, volumen, cuadros]
  ['hit', 3300, 0.06, 50], ['hit', 6900, 0.06, 50], ['hit', 17820, 0.06, 50], ['hit', 30160, 0.06, 50],
  ['shimmer', ms(87), 0.05, 50], ['tap', ms(95) + 200, 0.08, 12],
  ['correct', 32480, 0.05, 24], ['notif', 33360, 0.05, 20], ['kaching', 34580, 0.05, 30], ['correct', 35820, 0.04, 24],
  ['shimmer', 43220, 0.04, 50],
  ['correct', 44880, 0.06, 24], ['correct', 46260, 0.06, 24], ['correct', 47400, 0.06, 24],
  ['hit', ms(195), 0.07, 50],
];

export const VozDos: React.FC = () => (
  <AbsoluteFill style={{background: '#000'}}>
    {SCENES.map((s, k) => <Sequence key={k} from={f(s.from)} durationInFrames={f(s.to) - f(s.from)}>{s.el(f(s.to) - f(s.from))}</Sequence>)}
    <Audio src={A('vo.wav')} muted={!!P.muteVoice} />
    {/* sin música de fondo (a pedido): solo voz y efectos */}
    {POPS.map((i) => <Sequence key={`p${i}`} from={ws(i)} durationInFrames={8}><Audio src={staticFile('pop.wav')} volume={0.05 * SFX} /></Sequence>)}
    {SCENES.filter((s) => s.whoosh).map((s) => <Sequence key={`w${s.from}`} from={f(s.from) + 1} durationInFrames={24}><Audio src={staticFile('air.wav')} volume={0.07 * SFX} /></Sequence>)}
    {S.map(([n, t, v, d], k) => <Sequence key={`s${k}`} from={f(t)} durationInFrames={d}><Audio src={staticFile(`${n}.wav`)} volume={v * SFX} /></Sequence>)}
  </AbsoluteFill>
);
