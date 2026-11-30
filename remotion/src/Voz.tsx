import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame, Easing, getInputProps, delayRender, continueRender} from 'remotion';
import data from './voz_words.json';

/* Reel 10 — voz en off "¿Tienes millones en mercancía…?" con tomas de auditorías y lives.
   Estilo de marca: amarillo #fdf7ad, Poppins, manuscrita Caveat. Números de teléfono difuminados en public/voz/*. */

const FPS = 30;
const POP = 'Poppins';
const SCRIPT = 'Caveat';
const YELLOW = '#fdf7ad';
const W = data.words as {w: string; s: number; e: number}[];
export const VOZ_DURATION = Math.ceil((data.dur / 1000) * FPS);
const f = (ms: number) => Math.round((ms / 1000) * FPS);
const ws = (i: number) => f(W[i].s);
const R = (a: number, b: number) => Array.from({length: b - a + 1}, (_, k) => a + k);
const ease = Easing.bezier(0.22, 1, 0.36, 1);
const P = getInputProps() as any;
const V = (n: string) => staticFile(`voz/${n}.mp4`);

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
    marginRight: kind === 'small' ? '0.22em' : '0.18em', whiteSpace: 'pre'}}>{W[i].w.replace(/^¿/, kind === 'main' ? '¿' : '¿')}</span>;
};
const txt = (ids?: number[]) => (ids ?? []).map((i) => W[i].w).join(' ');
type T = {t: number; pre?: number[]; main: number[]; post?: number[]; size?: number; script?: boolean; color?: string};
const Stack: React.FC<T & {from: number}> = ({pre, main, post, size: s0 = 170, script, color = YELLOW, from}) => {
  const fr = useCurrentFrame();
  const sc = interpolate(fr, [ws(main[0]) - from - 1, ws(main[0]) - from + 6], [1.08, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});
  // frase grande larga: en dos líneas equilibradas para que no quede pequeña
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
/* textos de una escena; t en ms absolutos */
const Texts: React.FC<{from: number; to: number; texts: T[]; y?: number}> = ({from, to, texts, y = 1000}) => (
  <>
    {texts.map((t, k) => {
      const end = k + 1 < texts.length ? texts[k + 1].t : to;
      return <Sequence key={k} from={f(t.t) - f(from)} durationInFrames={f(end) - f(t.t)} layout="none"><Place y={y}><Stack {...t} from={f(t.t)} /></Place></Sequence>;
    })}
  </>
);
const Grain: React.FC<{o?: number}> = ({o = 0.35}) => {
  const fr = useCurrentFrame();
  return <Img src={staticFile('grain.png')} style={{position: 'absolute', width: '100%', height: '100%', mixBlendMode: 'overlay', opacity: o,
    transform: `translate(${(fr * 37) % 7 - 3}px, ${(fr * 53) % 7 - 3}px) scale(1.01)`}} />;
};
const Shade: React.FC = () => (
  <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0) 22%, rgba(0,0,0,0.25) 45%, rgba(0,0,0,0.5) 62%, rgba(0,0,0,0.25) 85%, rgba(0,0,0,0.35) 100%)'}} />
);

/* ---------- Tipos de escena ---------- */
/* Toma de cámara a pantalla completa: golpe de entrada y acercamiento lento */
const Foot: React.FC<{src: string; at?: number; len: number; ox?: number; oy?: number; punch?: number}> = ({src, at = 0, len, ox = 50, oy = 40, punch}) => {
  const fr = useCurrentFrame();
  const sp = spring({frame: fr, fps: FPS, config: {damping: 200, mass: 0.6}, durationInFrames: 9});
  let z = interpolate(sp, [0, 1], [1.12, 1.02]) + interpolate(fr, [0, len], [0, 0.06]);
  if (punch !== undefined) z *= 1 + 0.18 * spring({frame: fr - punch, fps: FPS, config: {damping: 16, stiffness: 200, mass: 0.6}});
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{transform: `scale(${z})`, transformOrigin: `${ox}% ${oy}%`}}>
        <OffthreadVideo src={V(src)} muted startFrom={Math.round(at * FPS)} style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'contrast(1.04) saturate(1.02)'}} />
      </AbsoluteFill>
      <Shade />
    </AbsoluteFill>
  );
};
/* Grabación de pantalla: tarjeta tipo celular sobre el mismo video desenfocado */
const Phone: React.FC<{src: string; at?: number; label?: string}> = ({src, at = 0, label}) => {
  const fr = useCurrentFrame();
  const p = spring({frame: fr, fps: FPS, config: {damping: 14, mass: 0.6}});
  const w = 480, h = Math.round(w * 1558 / 720);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <OffthreadVideo src={V(src)} muted startFrom={Math.round(at * FPS)} style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'blur(28px) brightness(0.45)', transform: 'scale(1.15)'}} />
      <div style={{position: 'absolute', left: (1080 - w) / 2, top: 100, width: w, height: h, borderRadius: 42, overflow: 'hidden', border: '7px solid #1c1c1c',
        boxShadow: '0 30px 90px rgba(0,0,0,0.7)', transform: `translateY(${interpolate(p, [0, 1], [60, 0])}px) scale(${interpolate(p, [0, 1], [0.9, 1])})`}}>
        <OffthreadVideo src={V(src)} muted startFrom={Math.round(at * FPS)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
      </div>
      {label && <div style={{position: 'absolute', left: (1080 - w) / 2 - 24, top: 70, padding: '10px 24px', borderRadius: 999, background: YELLOW, fontFamily: POP, fontWeight: 800,
        fontSize: 34, color: '#111', transform: `scale(${p}) rotate(-3deg)`}}>{label}</div>}
    </AbsoluteFill>
  );
};
/* Pantalla negra con brillo amarillo suave */
const Dark: React.FC<{children?: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{background: '#000'}}>
    <AbsoluteFill style={{background: `radial-gradient(ellipse 60% 45% at 50% 42%, ${YELLOW}1c, rgba(0,0,0,0))`}} />
    {children}
    <Grain o={0.25} />
  </AbsoluteFill>
);
const Pop: React.FC<{at: number; children: React.ReactNode; x: number; y: number}> = ({at, children, x, y}) => {
  const fr = useCurrentFrame();
  const p = spring({frame: fr - at, fps: FPS, config: {damping: 11, mass: 0.5}});
  return <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) scale(${p})`, opacity: Math.min(1, p * 1.5)}}>{children}</div>;
};
/* Íconos simples dibujados (sin logos) */
const ChatIcon: React.FC<{color: string; size?: number}> = ({color, size = 260}) => (
  <svg width={size} height={size} viewBox="0 0 100 100"><path d="M50 8C27 8 9 24 9 44c0 9 4 17 10 23l-4 17 18-8c5 2 11 3 17 3 23 0 41-16 41-36S73 8 50 8z" fill={color} />
    <circle cx="33" cy="44" r="5" fill="#000" /><circle cx="50" cy="44" r="5" fill="#000" /><circle cx="67" cy="44" r="5" fill="#000" /></svg>
);
const GroupIcon: React.FC = () => (
  <svg width={460} height={340} viewBox="0 0 120 88">{[[30, 1], [60, 0], [90, 1]].map(([x, b], k) => (
    <g key={k} opacity={b ? 0.75 : 1}><circle cx={x} cy={28} r={14} fill={YELLOW} /><path d={`M${x - 24} 82c0-16 11-28 24-28s24 12 24 28z`} fill={YELLOW} /></g>))}</svg>
);
/* Crecimiento que choca contra un techo */
const Ceiling: React.FC<{from: number}> = ({from}) => {
  const fr = useCurrentFrame();
  const p = interpolate(fr, [4, 30], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  const shake = fr > 30 && fr < 40 ? Math.sin(fr * 3) * 6 : 0;
  const pts = [[160, 820], [330, 700], [470, 740], [640, 560], [800, 470]];
  const n = 1 + p * (pts.length - 1);
  const shown = pts.slice(0, Math.floor(n) + 1);
  const d = shown.map(([x, y], k) => `${k ? 'L' : 'M'}${x} ${y}`).join(' ');
  return (
    <svg width={1080} height={1000} style={{position: 'absolute', top: 0, transform: `translateX(${shake}px)`}}>
      <line x1={120} y1={440} x2={960} y2={440} stroke="#ff5a4f" strokeWidth={10} strokeDasharray="30 18" opacity={interpolate(fr, [20, 28], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} />
      <path d={d} fill="none" stroke={YELLOW} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};
/* Bailes de TikTok */
const TikCard: React.FC<{img: string; x: number; y: number; w: number; rot: number; delay: number}> = ({img, x, y, w, rot, delay}) => {
  const fr = useCurrentFrame();
  const p = spring({frame: fr - delay, fps: FPS, config: {damping: 14, mass: 0.6}});
  const bob = Math.sin((fr + delay * 3) / 5) * 10;
  return (
    <div style={{position: 'absolute', left: x, top: y + bob, width: w, height: w * 16 / 9, borderRadius: 34, overflow: 'hidden', opacity: p,
      transform: `scale(${interpolate(p, [0, 1], [0.7, 1])}) rotate(${rot}deg)`, boxShadow: '0 30px 80px rgba(0,0,0,0.55)', border: '6px solid #111'}}>
      <Img src={staticFile(img)} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1.08 + 0.04 * Math.sin(fr / 3)})`}} />
      <div style={{position: 'absolute', left: 0, bottom: 0, height: 6, width: `${(fr % 75) / 75 * 100}%`, background: '#fff'}} />
    </div>
  );
};
/* Mapa conceptual */
const MindMap: React.FC<{from: number; pre: number[]; center: number; nodes: [number, string[]][]}> = ({from, pre, center: ci, nodes: nd}) => {
  const fr = useCurrentFrame();
  const cx = 540, cy = 930;
  const c = spring({frame: fr - (ws(ci) - from), fps: FPS, config: {damping: 13, mass: 0.6}});
  const pos = [[540, 560], [285, 1320], [795, 1320]];
  return (
    <Dark>
      <Place y={230}><div style={{maxWidth: 820, textAlign: 'center', lineHeight: 1.15, textShadow: SHADOW}}>{pre.map((i) => <Wd key={i} i={i} from={from} kind="small" size={48} color="#fff" />)}</div></Place>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        {nd.map(([i], k) => {
          const p = interpolate(fr, [ws(i) - from - 2, ws(i) - from + 7], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});
          return <line key={k} x1={cx} y1={cy} x2={cx + (pos[k][0] - cx) * p} y2={cy + (pos[k][1] - cy) * p} stroke={YELLOW} strokeWidth={6} strokeLinecap="round" />;
        })}
      </svg>
      <div style={{position: 'absolute', left: cx - 230, top: cy - 85, width: 460, height: 170, borderRadius: 85, background: YELLOW, display: 'flex',
        alignItems: 'center', justifyContent: 'center', transform: `scale(${c})`, boxShadow: `0 0 60px ${YELLOW}55`}}>
        <div style={{fontFamily: POP, fontWeight: 900, fontSize: 56, color: '#111', textAlign: 'center', lineHeight: 1}}>QUE<br />FUNCIONE</div>
      </div>
      {nd.map(([i, lines], k) => {
        const p = spring({frame: fr - (ws(i) - from) - 4, fps: FPS, config: {damping: 12, mass: 0.55}});
        return (
          <div key={k} style={{position: 'absolute', left: pos[k][0] - 220, top: pos[k][1] - 80, width: 440, height: 160, borderRadius: 26, border: `5px solid ${YELLOW}`,
            background: '#111', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: Math.min(1, p * 1.5), transform: `scale(${p})`}}>
            <div style={{fontFamily: POP, fontWeight: 900, fontSize: lines.length > 1 ? 50 : 60, color: '#fff', textAlign: 'center', lineHeight: 1.05}}>{lines.map((l, j) => <div key={j}>{l}</div>)}</div>
          </div>
        );
      })}
    </Dark>
  );
};
/* Etiqueta tipo checklist sobre una toma corta */
const Tick: React.FC<{label: string}> = ({label}) => {
  const fr = useCurrentFrame();
  const p = spring({frame: fr, fps: FPS, config: {damping: 12, mass: 0.5}});
  return (
    <Place y={930}>
      <div style={{display: 'flex', alignItems: 'center', gap: 26, transform: `scale(${p})`, textShadow: SHADOW}}>
        <div style={{width: 96, height: 96, borderRadius: 24, background: YELLOW, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: POP, fontWeight: 900, fontSize: 62, color: '#111', textShadow: 'none'}}>✓</div>
        <div style={{fontFamily: POP, fontWeight: 900, fontSize: Math.min(110, Math.floor(700 / (label.length * 0.74))), color: '#fff', textTransform: 'uppercase'}}>{label}</div>
      </div>
    </Place>
  );
};

/* ---------- Guion: escena por escena (ms de la voz) ---------- */
type Sc = {from: number; to: number; el: (len: number) => React.ReactNode; whoosh?: number};
const CITIES = ['Bogotá', 'Medellín', 'Cali', 'Barranquilla', 'Cúcuta', 'Bucaramanga'];
const CITY_POS = [[250, 470], [800, 430], [190, 820], [860, 780], [330, 1330], [770, 1370]];
const SCENES: Sc[] = [
  {from: 0, to: 1880, el: (n) => <><Foot src="c00" at={0.5} len={n} /><Texts from={0} to={1880} texts={[{t: 0, pre: R(0, 2), main: [3]}]} /></>},
  {from: 1880, to: 3420, el: (n) => <><Foot src="c12" at={0.2} len={n} /><Texts from={1880} to={3420} texts={[{t: 1880, pre: R(4, 5), main: R(6, 7), post: R(8, 9)}]} /></>, whoosh: 0.1},
  {from: 3420, to: 5400, el: (n) => <><Foot src="c06" at={0} len={n} /><Texts from={3420} to={5400} texts={[{t: 3420, pre: R(13, 16), main: [17]}]} /></>, whoosh: 0.1},
  {from: 5400, to: 6460, el: (n) => <><Foot src="c13" at={0.2} len={n} /><Texts from={5400} to={6460} texts={[{t: 5400, pre: R(18, 19), main: R(20, 21)}]} /></>},
  {from: 6460, to: 7300, el: () => <Dark><Pop at={2} x={540} y={560}><ChatIcon color="#25d366" size={380} /></Pop><Texts from={6460} to={7300} texts={[{t: 6460, pre: [23], main: [24]}]} /></Dark>},
  {from: 7300, to: 8540, el: () => <Dark><Pop at={2} x={540} y={580}><GroupIcon /></Pop><Texts from={7300} to={8540} texts={[{t: 7300, pre: R(26, 27), main: R(28, 29)}]} /></Dark>},
  {from: 8540, to: 11320, el: () => <Dark><Ceiling from={0} /><Texts from={8540} to={11320} texts={[{t: 8540, pre: [30], main: [31], post: R(32, 38)}]} /></Dark>},
  // Sandra haciendo un live (antes: pantalla de inicio con las apps)
  {from: 11320, to: 15000, el: () => <><Phone src="s17" at={28} label="en vivo" />
    <Texts from={11320} to={15000} y={1200} texts={[{t: 11320, pre: R(43, 46), main: R(47, 48)}, {t: 14100, pre: R(49, 51), main: [52], size: 200}]} /></>, whoosh: 0.12},
  {from: 15000, to: 18700, el: () => (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse 80% 60% at 50% 40%, #2b2619 0%, #0b0a08 75%)'}}>
      <TikCard img="dolor/baile1.png" x={40} y={170} w={440} rot={-6} delay={0} />
      <TikCard img="dolor/baile2.png" x={600} y={150} w={440} rot={6} delay={3} />
      <Texts from={15000} to={18700} y={1100} texts={[{t: 15000, pre: R(58, 61), main: [62], script: true}, {t: 16900, pre: R(63, 65), main: [66]}]} />
    </AbsoluteFill>), whoosh: 0.12},
  {from: 18700, to: 21720, el: (n) => <><Foot src="c04" at={2.0} len={n} /><Texts from={18700} to={21720} texts={[{t: 18700, pre: R(75, 77), main: R(78, 80), post: R(81, 83)}]} /></>, whoosh: 0.12},
  {from: 21720, to: 23740, el: (n) => <><Foot src="c00" at={4.0} len={n} /><Texts from={21720} to={23740} texts={[{t: 21720, pre: R(86, 88), main: R(89, 90)}]} /></>},
  {from: 23740, to: 24440, el: (n) => <><Foot src="c02" at={0.6} len={n} /><Tick label="producto" /></>},
  {from: 24440, to: 25080, el: (n) => <><Foot src="c12" at={1.6} len={n} /><Tick label="inventario" /></>},
  {from: 25080, to: 26160, el: (n) => <><Foot src="c09" at={0.5} len={n} /><Tick label="estructura" /></>},
  {from: 26160, to: 27060, el: (n) => <><Foot src="c05" at={0.3} len={n} /><Tick label="equipo comercial" /></>},
  {from: 27060, to: 29060, el: (n) => <><Foot src="c10" at={1.0} len={n} /><Texts from={27060} to={29060} texts={[{t: 27060, pre: R(103, 105), main: [106], post: R(107, 109)}]} /></>, whoosh: 0.1},
  {from: 29060, to: 31040, el: (n) => <><Foot src="c08" at={0.5} len={n} /><Texts from={29060} to={31040} texts={[{t: 29060, pre: R(110, 111), main: [112], post: R(113, 115)}]} /></>},
  {from: 31040, to: 32620, el: () => <><Phone src="s14" at={6} /><Texts from={31040} to={32620} y={1200} texts={[{t: 31040, pre: R(116, 117), main: [118], post: R(119, 121)}]} /></>, whoosh: 0.12},
  {from: 32620, to: 33560, el: () => <><Phone src="s15" at={4} /><Texts from={32620} to={33560} y={1200} texts={[{t: 32620, pre: [122], main: R(123, 124)}]} /></>},
  {from: 33560, to: 36420, el: (n) => <><Foot src="c07" at={1.0} len={n} /><Texts from={33560} to={36420} texts={[{t: 33560, pre: R(125, 128), main: R(129, 130), post: R(131, 132)}]} /></>, whoosh: 0.05},
  {from: 36420, to: 38600, el: () => <><Phone src="s17" at={8} /><Texts from={36420} to={38600} y={1200} texts={[{t: 36420, pre: R(140, 143), main: [144]}]} /></>, whoosh: 0.12},
  {from: 38600, to: 40300, el: () => (
    <Dark>
      {CITIES.map((c, k) => (
        <Pop key={c} at={2 + k * 4} x={CITY_POS[k][0]} y={CITY_POS[k][1]}>
          <div style={{display: 'flex', alignItems: 'center', gap: 12, fontFamily: POP, fontWeight: 800, fontSize: 46, color: '#fff', textShadow: SHADOW}}>
            <svg width={44} height={58} viewBox="0 0 24 32"><path d="M12 0C5 0 0 5 0 12c0 9 12 20 12 20s12-11 12-20C24 5 19 0 12 0z" fill={YELLOW} /><circle cx="12" cy="12" r="4.5" fill="#000" /></svg>{c}
          </div>
        </Pop>))}
      <Texts from={38600} to={40300} texts={[{t: 38600, pre: R(145, 146), main: [147]}]} />
    </Dark>)},
  {from: 40300, to: 42500, el: (n) => <><Foot src="c06" at={2.4} len={n} /><Texts from={40300} to={42500} texts={[{t: 40300, pre: R(148, 152), main: R(153, 154)}]} /></>, whoosh: 0.05},
  {from: 42500, to: 47300, el: () => <MindMap from={f(42500)} pre={R(155, 161)} center={159} nodes={[[162, ['ESTRATEGIA']], [164, ['EQUIPO', 'CAPACITADO']], [168, ['ESTRUCTURA', 'COMERCIAL']]]} />, whoosh: 0.12},
  {from: 47300, to: 48840, el: () => <><Phone src="s16" at={3} label="improvisado" /><Texts from={47300} to={48840} y={1200} texts={[{t: 47300, pre: R(170, 173), main: R(174, 176)}]} /></>, whoosh: 0.12},
  {from: 48840, to: 51680, el: () => <><Phone src="s18" at={1} label="con estructura" /><Texts from={48840} to={51680} y={1200}
    texts={[{t: 48840, pre: R(177, 179), main: [180]}, {t: 49840, pre: [181], main: [182]}, {t: 50660, pre: [183], main: R(184, 186)}]} /></>, whoosh: 0.12},
  {from: 51680, to: 53440, el: (n) => <><Foot src="c10" at={9.0} len={n} /><Texts from={51680} to={53440} texts={[{t: 51680, pre: [187], main: [188], post: R(190, 193), size: 190}]} /></>, whoosh: 0.1},
  {from: 53440, to: 56283, el: (n) => <><Foot src="c07" at={7.5} len={n} /><Texts from={53440} to={56283} texts={[{t: 53440, pre: R(196, 199), main: [200], script: true}, {t: 55000, pre: [201], main: R(202, 204)}]} /></>},
];

/* ---------- Audio ---------- */
const MUS = Number(P.MUS ?? 1.6);
const SFX = Number(P.SFX ?? 1.7);
const voiceAt = (ms: number) => W.some((w) => ms >= w.s - 250 && ms <= w.e + 300);
const duck = (fr: number) => {
  let acc = 0;
  for (let k = -6; k <= 6; k++) acc += voiceAt(((fr + k) / FPS) * 1000) ? 0.028 : 0.06;
  return (acc / 13) * MUS;
};
const POPS = [3, 7, 17, 21, 31, 48, 52, 62, 66, 80, 90, 106, 112, 118, 130, 144, 154, 176, 180, 182, 186, 202];
const S: [string, number, number, number][] = [ // [archivo, ms, volumen, cuadros]
  ['wrong', 2140, 0.06, 20], ['notif', 6460, 0.1, 20], ['notif', 7300, 0.07, 20], ['hit', 8900, 0.06, 40],
  ['correct', 23740, 0.08, 24], ['correct', 24440, 0.08, 24], ['correct', 25080, 0.08, 24], ['correct', 26160, 0.08, 24],
  ['kaching', 32760, 0.09, 30], ['shimmer', 15000, 0.05, 50], ['hit', 43160, 0.05, 40],
  ['tap', 44260, 0.11, 12], ['tap', 45100, 0.11, 12], ['tap', 46140, 0.11, 12], ['hit', 52020, 0.08, 50],
  ...CITIES.map((_, k) => ['pop', 38600 + (2 + k * 4) * 33.3, 0.06, 8] as [string, number, number, number]),
];

export const Voz: React.FC = () => (
  <AbsoluteFill style={{background: '#000'}}>
    {SCENES.map((s, k) => <Sequence key={k} from={f(s.from)} durationInFrames={f(s.to) - f(s.from)}>{s.el(f(s.to) - f(s.from))}</Sequence>)}

    <Audio src={staticFile('voz/vo.wav')} muted={!!P.muteVoice} />
    <Audio src={staticFile('voz/music.wav')} volume={(fr) => duck(fr)} />
    {POPS.map((i) => <Sequence key={`p${i}`} from={ws(i)} durationInFrames={8}><Audio src={staticFile('pop.wav')} volume={0.05 * SFX} /></Sequence>)}
    {SCENES.filter((s) => s.whoosh).map((s) => <Sequence key={`w${s.from}`} from={f(s.from) + 1} durationInFrames={24}><Audio src={staticFile('air.wav')} volume={s.whoosh! * SFX} /></Sequence>)}
    {S.map(([n, t, v, d], k) => <Sequence key={`s${k}`} from={f(t)} durationInFrames={d}><Audio src={staticFile(`${n}.wav`)} volume={v * SFX} /></Sequence>)}
  </AbsoluteFill>
);
