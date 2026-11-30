import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame, Easing, getInputProps, delayRender, continueRender} from 'remotion';
import data from './dolor_words.json';

/* Reel 9 — "Dolor": canal de ventas con lives en TikTok.
   Pocas imágenes: solo los bailes de TikTok detrás de Sandra. Mientras lee el celular: pantalla negra con lo que dice. */

const FPS = 30;
const SANS = 'Inter';
const POP = 'Poppins';
const SCRIPT = 'Caveat';
const YELLOW = '#fdf7ad'; // amarillo de la marca (tomado de los videos de @soy.sandraibanez)
const YELLOW_D = '#f1e38c'; // amarillo para bloques grandes
const ACCENT = YELLOW;
const W = data.words as {w: string; s: number; e: number}[];
export const DOLOR_DURATION = Math.ceil((data.dur / 1000) * FPS);
const f = (ms: number) => Math.round((ms / 1000) * FPS);
const ws = (i: number) => f(W[i].s);
const R = (a: number, b: number) => Array.from({length: b - a + 1}, (_, k) => a + k);
const ease = Easing.bezier(0.22, 1, 0.36, 1);
const P = getInputProps() as any;

/* ---------- Fuentes de la marca: Poppins (700/800/900) y Caveat (manuscrita) ---------- */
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
const SHADOW = '0 4px 16px rgba(0,0,0,0.55), 0 1px 3px rgba(0,0,0,0.6)';

/* ---------- Texto sincronizado con la voz ---------- */
type Kind = 'small' | 'main' | 'script';
const Wd: React.FC<{i: number; from: number; kind: Kind; size: number; color: string}> = ({i, from, kind, size, color}) => {
  const fr = useCurrentFrame();
  const at = ws(i) - from;
  const p = interpolate(fr, [at - 1, at + 3], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});
  const st: React.CSSProperties = kind === 'main' ? {fontFamily: POP, fontWeight: 900, textTransform: 'uppercase', letterSpacing: '-0.015em'}
    : kind === 'script' ? {fontFamily: SCRIPT, fontWeight: 700, letterSpacing: '-0.01em'}
    : {fontFamily: POP, fontWeight: 700, letterSpacing: '-0.01em'};
  return <span style={{...st, opacity: p, filter: `blur(${(1 - p) * 5}px)`, display: 'inline-block', fontSize: size, color,
    marginRight: kind === 'small' ? '0.22em' : '0.18em', whiteSpace: 'pre'}}>{W[i].w}</span>;
};
const txt = (ids?: number[]) => (ids ?? []).map((i) => W[i].w).join(' ');
type T = {t: number; pre?: number[]; main: number[]; post?: number[]; size?: number; sans?: boolean; script?: boolean; color?: string};
const Stack: React.FC<T & {from: number}> = ({pre, main, post, size: s0 = 180, script, color = YELLOW, from}) => {
  const fr = useCurrentFrame();
  const sc = interpolate(fr, [ws(main[0]) - from - 1, ws(main[0]) - from + 6], [1.08, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});
  // ancho máximo 840 px (zona segura de TikTok)
  const size = Math.min(script ? s0 * 1.25 : s0, Math.floor(840 / Math.max(1, txt(main).length * (script ? 0.43 : 0.74))));
  const small = Math.max(42, Math.round(Math.min(size, 180) * 0.3));
  return (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', maxWidth: 840, textShadow: SHADOW}}>
      {pre && <div style={{maxWidth: 820, lineHeight: 1.12, marginBottom: Math.round(size * 0.02)}}>{pre.map((i) => <Wd key={i} i={i} from={from} kind="small" size={small} color="#fff" />)}</div>}
      <div style={{transform: `scale(${sc})`, whiteSpace: 'nowrap', lineHeight: script ? 0.85 : 0.98}}>{main.map((i) => <Wd key={i} i={i} from={from} kind={script ? 'script' : 'main'} size={size} color={color} />)}</div>
      {post && <div style={{maxWidth: 820, lineHeight: 1.12, marginTop: Math.round(size * 0.06)}}>{post.map((i) => <Wd key={i} i={i} from={from} kind="small" size={small} color="#fff" />)}</div>}
    </div>
  );
};
const Place: React.FC<{y: number; children: React.ReactNode; shadow?: boolean}> = ({y, children, shadow = true}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top: y, display: 'flex', justifyContent: 'center', textShadow: 'none'}}>{children}</div>
);
const Texts: React.FC<{from: number; to: number; texts: T[]; y?: number}> = ({from, to, texts, y = 1000}) => (
  <>
    {texts.map((t, k) => {
      const end = k + 1 < texts.length ? texts[k + 1].t : to;
      return <Sequence key={k} from={f(t.t) - f(from)} durationInFrames={f(end) - f(t.t)} layout="none"><Place y={y}><Stack {...t} from={f(t.t)} /></Place></Sequence>;
    })}
  </>
);
const Grain: React.FC<{o?: number}> = ({o = 0.4}) => {
  const fr = useCurrentFrame();
  return <Img src={staticFile('grain.png')} style={{position: 'absolute', width: '100%', height: '100%', mixBlendMode: 'overlay', opacity: o,
    transform: `translate(${(fr * 37) % 7 - 3}px, ${(fr * 53) % 7 - 3}px) scale(1.01)`}} />;
};

/* ---------- Bailes de TikTok detrás de Sandra ---------- */
const MATTE_T0 = 10.4; // segundo del primer cuadro recortado
const TikCard: React.FC<{img: string; x: number; y: number; w: number; rot: number; delay: number; flip?: boolean; ox?: number}> = ({img, x, y, w, rot, delay, flip, ox = 50}) => {
  const fr = useCurrentFrame();
  const p = spring({frame: fr - delay, fps: FPS, config: {damping: 14, mass: 0.6}});
  const bob = Math.sin((fr + delay * 3) / 5) * 10; // al ritmo, como si bailaran
  const h = w * 16 / 9;
  return (
    <div style={{position: 'absolute', left: x, top: y + bob, width: w, height: h, borderRadius: 34, overflow: 'hidden', opacity: p,
      transform: `scale(${interpolate(p, [0, 1], [0.7, 1])}) rotate(${rot}deg)`, boxShadow: '0 30px 80px rgba(0,0,0,0.55)', border: '6px solid #111'}}>
      <Img src={staticFile(img)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: `${ox}% 50%`,
        transform: `${flip ? 'scaleX(-1) ' : ''}scale(${1.08 + 0.04 * Math.sin(fr / 3)})`}} />
      {/* interfaz mínima tipo TikTok: corazón, comentario y barra de progreso */}
      <div style={{position: 'absolute', right: 16, bottom: 120, display: 'flex', flexDirection: 'column', gap: 26, alignItems: 'center'}}>
        {['♥', '●', '➤'].map((c, k) => <div key={k} style={{width: 54, height: 54, borderRadius: 27, background: 'rgba(0,0,0,0.35)', color: k === 0 ? '#ff3b5c' : '#fff', fontSize: 30, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{c}</div>)}
      </div>
      <div style={{position: 'absolute', left: 0, bottom: 0, height: 6, width: `${(fr % 75) / 75 * 100}%`, background: '#fff'}} />
    </div>
  );
};
const Hearts: React.FC = () => {
  const fr = useCurrentFrame();
  return (
    <>
      {R(0, 13).map((k) => {
        const t = fr - k * 5;
        if (t < 0) return null;
        const y = 1700 - t * 16, x = 120 + ((k * 137) % 840) + Math.sin(t / 6 + k) * 30;
        return <div key={k} style={{position: 'absolute', left: x, top: y, fontSize: 56 + (k % 3) * 14, color: k % 2 ? '#ff3b5c' : '#ff8fa8', opacity: interpolate(t, [0, 6, 50, 70], [0, 1, 1, 0], {extrapolateRight: 'clamp'})}}>♥</div>;
      })}
    </>
  );
};
const DanceScene: React.FC<{from: number; to: number}> = ({from, to}) => {
  const fr = useCurrentFrame();
  const t = (f(from) + fr) / FPS; // tiempo en el video
  const idx = Math.max(0, Math.min(89, Math.round((t - MATTE_T0) * (30000 / 1001))));
  const op = 1; // corte seco: un fundido mezclaría la toma con zoom y el recorte (se ve doble)
  return (
    <AbsoluteFill style={{opacity: op}}>
      {/* fondo real del cuarto (sin zoom, alineado con el recorte), un poco apagado para que resalten los bailes */}
      <OffthreadVideo src={staticFile('dolor/aroll.mp4')} muted startFrom={f(from)} style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.82) saturate(0.9)'}} />
      <TikCard img="dolor/baile1.png" x={-30} y={170} w={440} rot={-7} delay={0} ox={30} />
      <TikCard img="dolor/baile2.png" x={670} y={150} w={440} rot={7} delay={3} />
      <Hearts />
      <Img src={staticFile(`dolor/matte/f_${String(idx).padStart(3, '0')}.webp`)} style={{position: 'absolute', width: '100%', height: '100%'}} />
    </AbsoluteFill>
  );
};

/* ---------- Pantalla negra mientras lee el celular ---------- */
const BlackRead: React.FC<{from: number; to: number; texts: T[]}> = ({from, to, texts}) => (
  <AbsoluteFill style={{background: '#000'}}>
    <Grain o={0.25} />
    <Texts from={from} to={to} texts={texts} y={720} />
  </AbsoluteFill>
);


/* ---------- Mapa conceptual: "para que esto funcione necesitas…" ---------- */
const MindMap: React.FC<{from: number; to: number}> = ({from, to}) => {
  const fr = useCurrentFrame();
  const cx = 540, cy = 930;
  const center = spring({frame: fr - (ws(99) - from), fps: FPS, config: {damping: 13, mass: 0.6}});
  const nodes: {at: number; x: number; y: number; lines: string[]}[] = [
    {at: ws(102), x: 540, y: 560, lines: ['ESTRATEGIA']},
    {at: ws(104), x: 285, y: 1320, lines: ['EQUIPO', 'CAPACITADO']},
    {at: ws(108), x: 795, y: 1320, lines: ['ESTRUCTURA', 'COMERCIAL']},
  ];
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{background: `radial-gradient(ellipse 60% 45% at 50% 48%, ${YELLOW}1f, rgba(0,0,0,0))`}} />
      {/* frase de arriba, sincronizada con la voz */}
      <Place y={230}><div style={{maxWidth: 820, textAlign: 'center', lineHeight: 1.15, textShadow: SHADOW}}>{R(95, 101).map((i) => <Wd key={i} i={i} from={from} kind="small" size={48} color="#fff" />)}</div></Place>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        {nodes.map((n, k) => {
          const p = interpolate(fr, [n.at - from - 2, n.at - from + 7], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});
          return <line key={k} x1={cx} y1={cy} x2={cx + (n.x - cx) * p} y2={cy + (n.y - cy) * p} stroke={YELLOW} strokeWidth={6} strokeLinecap="round" opacity={0.9} />;
        })}
      </svg>
      {/* nodo central */}
      <div style={{position: 'absolute', left: cx - 230, top: cy - 85, width: 460, height: 170, borderRadius: 85, background: YELLOW, display: 'flex',
        alignItems: 'center', justifyContent: 'center', transform: `scale(${center})`, boxShadow: `0 0 60px ${YELLOW}55`}}>
        <div style={{fontFamily: POP, fontWeight: 900, fontSize: 56, color: '#111', textAlign: 'center', lineHeight: 1}}>QUE<br />FUNCIONE</div>
      </div>
      {nodes.map((n, k) => {
        const p = spring({frame: fr - (n.at - from) - 4, fps: FPS, config: {damping: 12, mass: 0.55}});
        return (
          <div key={k} style={{position: 'absolute', left: n.x - 220, top: n.y - 80, width: 440, height: 160, borderRadius: 26, border: `5px solid ${YELLOW}`,
            background: '#111', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: Math.min(1, p * 1.5), transform: `scale(${p})`}}>
            <div style={{fontFamily: POP, fontWeight: 900, fontSize: n.lines.length > 1 ? 50 : 60, color: '#fff', textAlign: 'center', lineHeight: 1.05}}>
              {n.lines.map((l, j) => <div key={j}>{l}</div>)}
            </div>
          </div>
        );
      })}
      <Grain o={0.25} />
    </AbsoluteFill>
  );
};

/* ---------- Video de apoyo en superposición (tipo celular) sobre la pantalla negra ---------- */
const Overlay: React.FC<{src: string; startFrom: number; label: string; texts: T[]; from: number; to: number}> = ({src, startFrom, label, texts, from, to}) => {
  const fr = useCurrentFrame();
  const p = spring({frame: fr, fps: FPS, config: {damping: 14, mass: 0.6}});
  const w = 470, h = Math.round(w * 1564 / 720);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{background: `radial-gradient(ellipse 60% 40% at 50% 32%, ${YELLOW}1a, rgba(0,0,0,0))`}} />
      <div style={{position: 'absolute', left: (1080 - w) / 2, top: 110, width: w, height: h, borderRadius: 40, overflow: 'hidden', border: '7px solid #1c1c1c',
        boxShadow: '0 30px 90px rgba(0,0,0,0.7)', transform: `translateY(${interpolate(p, [0, 1], [60, 0])}px) scale(${interpolate(p, [0, 1], [0.88, 1])})`, opacity: Math.min(1, p * 1.6)}}>
        <OffthreadVideo src={staticFile(src)} muted startFrom={Math.round(startFrom * FPS)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
      </div>
      <div style={{position: 'absolute', left: (1080 - w) / 2 - 20, top: 80, padding: '10px 22px', borderRadius: 999, background: YELLOW, fontFamily: POP, fontWeight: 800,
        fontSize: 34, color: '#111', transform: `scale(${p}) rotate(-3deg)`}}>{label}</div>
      <Texts from={from} to={to} texts={texts} y={1180} />
    </AbsoluteFill>
  );
};

/* ---------- Checklist: lo que ya tienes ---------- */
const Checklist: React.FC<{from: number; items: [number[], number][]}> = ({from, items}) => {
  const fr = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: '#0b0b0c'}}>
      <AbsoluteFill style={{background: `radial-gradient(ellipse 70% 55% at 50% 50%, ${ACCENT}26, rgba(0,0,0,0.4))`}} />
      <Place y={420}><div style={{fontFamily: POP, fontWeight: 700, fontSize: 48, color: '#fff'}}>Con lo que ya tienes:</div></Place>
      {items.map(([ids, at], k) => {
        const p = spring({frame: fr - (f(at) - from), fps: FPS, config: {damping: 14, mass: 0.5}});
        return (
          <div key={k} style={{position: 'absolute', left: 150, top: 580 + k * 230, display: 'flex', alignItems: 'center', gap: 36, opacity: Math.min(1, p * 1.4),
            transform: `translateX(${interpolate(p, [0, 1], [-40, 0])}px)`}}>
            <div style={{width: 92, height: 92, borderRadius: 22, background: ACCENT, display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 60, fontWeight: 900, color: '#0b0b0c', fontFamily: POP, transform: `scale(${p})`}}>✓</div>
            <div style={{fontFamily: POP, fontWeight: 800, fontSize: 78, color: '#fff', letterSpacing: '-0.02em', textTransform: 'uppercase'}}>{ids.map((i) => W[i].w.replace(/[,.]$/, '')).join(' ')}</div>
          </div>
        );
      })}
      <Grain o={0.5} />
    </AbsoluteFill>
  );
};

/* ---------- Escenas ---------- */
type Sc = {from: number; to: number; el: React.ReactNode};
const DANCE = [10700, 13100];
const READ = [27800, 37500];
const SCENES: Sc[] = [
  // textos cortos: máximo ~4 palabras pequeñas y 1–2 grandes
  {from: 0, to: 6580, el: <Texts from={0} to={6580} texts={[
    {t: 0, pre: R(3, 5), main: [6]},
    {t: 2260, pre: R(8, 11), main: R(12, 14)},
    {t: 4340, pre: [15], main: [16], post: R(17, 19)},
  ]} />},
  {from: 6580, to: 9140, el: <Texts from={6580} to={9140} texts={[{t: 6580, pre: R(20, 22), main: R(25, 27), size: 200}]} />},
  {from: 9140, to: DANCE[0], el: <Texts from={9140} to={DANCE[0]} texts={[{t: 9140, pre: R(28, 32), main: [33]}]} />},
  {from: DANCE[0], to: DANCE[1], el: (
    <>
      <DanceScene from={DANCE[0]} to={DANCE[1]} />
      <Texts from={DANCE[0]} to={DANCE[1]} y={1080} texts={[{t: DANCE[0], pre: R(34, 35), main: [36], script: true}, {t: 11440, pre: R(37, 38), main: [39], post: R(40, 41)}]} />
    </>)},
  {from: DANCE[1], to: 14400, el: <Texts from={DANCE[1]} to={14400} texts={[{t: DANCE[1], pre: R(42, 45), main: R(46, 48)}]} />},
  {from: 14400, to: 17640, el: <Texts from={14400} to={17640} texts={[{t: 14400, pre: R(52, 54), main: R(55, 57), post: R(58, 60)}]} />},
  {from: 17640, to: 22020, el: <Checklist from={f(17640)} items={[[[63], 18120], [[65], 18700], [R(67, 68), 19440], [[72], 20740]]} />},
  {from: 22020, to: 24620, el: <Texts from={22020} to={24620} texts={[{t: 22020, pre: R(80, 83), main: [84]}]} />},
  {from: 24620, to: READ[0], el: <Texts from={24620} to={READ[0]} texts={[
    {t: 24620, pre: R(85, 86), main: [87], script: true},
    {t: 25640, pre: R(88, 92), main: [93], post: [94]},
  ]} />},
  // mientras lee el celular: mapa conceptual y dos videos de apoyo sobre negro
  {from: READ[0], to: 32960, el: <MindMap from={f(READ[0])} to={f(32960)} />},
  {from: 32960, to: 34460, el: <Overlay src="dolor/ov_camara.mp4" startFrom={1.0} label="improvisado" from={32960} to={34460}
    texts={[{t: 32960, pre: R(110, 113), main: R(114, 115), color: '#fff'}]} />},
  {from: 34460, to: READ[1], el: <Overlay src="dolor/ov_canal.mp4" startFrom={0.5} label="con estructura" from={34460} to={READ[1]}
    texts={[{t: 34460, pre: R(116, 118), main: [119], color: '#fff'}, {t: 35220, pre: [120], main: [121], post: [122]}, {t: 36360, pre: R(123, 124), main: R(125, 127)}]} />},
  {from: READ[1], to: 42600, el: <Texts from={READ[1]} to={42600} texts={[
    {t: READ[1], pre: [128], main: [129], post: R(131, 134), sans: true, size: 190},
    {t: 39580, pre: R(137, 140), main: [141], script: true},
    {t: 41420, pre: [142], main: R(143, 145)},
  ]} />},
];

/* ---------- Cámara: corte seco abierto / primer plano cada ~3 s ---------- */
const AROLL: [number, number, number][] = [[0, 10700, 6], [13100, 17640, 57], [22020, 27800, 87], [37500, 42700, 129]];
type Shot = {a: number; b: number; close: boolean; punch?: number};
const SHOTS: Shot[] = (() => {
  const out: Shot[] = [];
  for (const [a, b, punch] of AROLL) {
    let t = a, close = false;
    while (b - t > 4200) {
      const c = W.map((w) => w.s).filter((s) => s >= t + 2200 && s <= t + 3800 && b - s >= 1800);
      if (!c.length) break;
      const s = c.reduce((x, y) => (Math.abs(y - t - 3000) < Math.abs(x - t - 3000) ? y : x));
      out.push({a: t, b: s, close}); close = !close; t = s;
    }
    out.push({a: t, b, close});
    for (const sh of out) if (sh.a >= a && sh.b <= b && W[punch].s >= sh.a && W[punch].s < sh.b) sh.punch = punch;
  }
  return out;
})();
const Cam: React.FC<{children: React.ReactNode}> = ({children}) => {
  const fr = useCurrentFrame();
  const ms = (fr / FPS) * 1000;
  const c = SHOTS.find((k) => ms >= k.a && ms < k.b) ?? {a: 0, b: 1, close: false};
  const t = interpolate(ms, [c.a, c.b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.sin)});
  let z = c.close ? 1.3 + 0.04 * t : 1.0 + 0.05 * t;
  if (c.punch !== undefined) z *= 1 + (c.close ? 0.04 : 0.08) * spring({frame: fr - ws(c.punch), fps: FPS, config: {damping: 18, stiffness: 260, mass: 0.6}});
  const s = fr / FPS;
  return <AbsoluteFill style={{transform: `translate(${5 * Math.sin(s * 0.8)}px, ${4 * Math.sin(s * 1.1 + 0.6)}px) scale(${z})`, transformOrigin: c.close ? '50% 24%' : '50% 30%'}}>{children}</AbsoluteFill>;
};

/* ---------- Audio ---------- */
const MUS = Number(P.MUS ?? 1.6);
const SFX = Number(P.SFX ?? 1.7); // +4,6 dB respecto a la versión anterior
const POPS = [6, 14, 16, 27, 33, 36, 48, 57, 84, 87, 93, 115, 119, 121, 127, 141, 145];
// [instante, volumen, cuadros de anticipación]: sin anticipación donde la voz sigue hasta el corte
const WHOOSH: [number, number, number][] = [[10700, 0.12, 6], [13100, 0.08, 6], [17640, 0.12, 6], [22020, 0.08, 6], [27800, 0.14, 6], [32960, 0.14, 0], [34460, 0.14, 0]];
const voiceAt = (ms: number) => W.some((w) => ms >= w.s - 250 && ms <= w.e + 300);
const duck = (fr: number) => {
  let acc = 0;
  for (let k = -6; k <= 6; k++) acc += voiceAt(((fr + k) / FPS) * 1000) ? 0.028 : 0.06;
  return (acc / 13) * MUS;
};

export const Dolor: React.FC = () => (
  <AbsoluteFill style={{background: '#000'}}>
    <Cam>
      <AbsoluteFill style={{filter: 'contrast(1.03) saturate(0.98)'}}>
        <OffthreadVideo src={staticFile('dolor/aroll.mp4')} muted={!!P.muteVoice} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
      </AbsoluteFill>
    </Cam>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse 75% 65% at 50% 45%, rgba(0,0,0,0) 50%, rgba(0,0,0,0.3) 100%)'}} />
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0) 50%, rgba(0,0,0,0.42) 68%, rgba(0,0,0,0.25) 100%)'}} />
    {SCENES.map((s, k) => <Sequence key={k} from={f(s.from)} durationInFrames={f(s.to) - f(s.from)}>{s.el}</Sequence>)}

    <Audio src={staticFile('dolor_music.wav')} volume={(fr) => duck(fr)} />
    {/* pop suave en cada palabra grande */}
    {POPS.map((i) => <Sequence key={`p${i}`} from={ws(i)} durationInFrames={8}><Audio src={staticFile('pop.wav')} volume={0.05 * SFX} /></Sequence>)}
    {/* whoosh en los cambios de escena */}
    {WHOOSH.map(([t, v, pre]) => <Sequence key={`w${t}`} from={Math.max(0, f(t) - pre + 1)} durationInFrames={24}><Audio src={staticFile('air.wav')} volume={v * SFX} /></Sequence>)}
    {/* checklist */}
    {[18120, 18700, 19440, 20740].map((t) => <Sequence key={t} from={f(t)} durationInFrames={12}><Audio src={staticFile('tap.wav')} volume={0.12 * SFX} /></Sequence>)}
    {/* bailes: brillo y corazones */}
    <Sequence from={f(DANCE[0])} durationInFrames={60}><Audio src={staticFile('shimmer.wav')} volume={0.05 * SFX} /></Sequence>
    {[8, 18, 28, 40, 52].map((k) => <Sequence key={`h${k}`} from={f(DANCE[0]) + k} durationInFrames={8}><Audio src={staticFile('pop.wav')} volume={0.03 * SFX} /></Sequence>)}
    {/* llamado a la acción: whoosh justo en el corte (la voz no hace pausa antes) y golpe en EMPRESA */}
    <Sequence from={f(37500) + 2} durationInFrames={24}><Audio src={staticFile('air.wav')} volume={0.07 * SFX} /></Sequence>
    <Sequence from={ws(129) - 1} durationInFrames={60}><Audio src={staticFile('hit.wav')} volume={0.08 * SFX} /></Sequence>
    {/* mapa conceptual: golpe en el centro y tap en cada rama */}
    <Sequence from={ws(99)} durationInFrames={40}><Audio src={staticFile('hit.wav')} volume={0.05 * SFX} /></Sequence>
    {[102, 104, 108].map((i) => <Sequence key={`m${i}`} from={ws(i) + 4} durationInFrames={12}><Audio src={staticFile('tap.wav')} volume={0.2 * SFX} /></Sequence>)}
  </AbsoluteFill>
);
