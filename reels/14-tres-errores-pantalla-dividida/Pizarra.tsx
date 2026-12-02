import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame, Easing, getInputProps, delayRender, continueRender} from 'remotion';
import data from './pizarra_words.json';

/* Reel 14 — "Los 3 errores al implementar los lives" en pantalla dividida.
   Arriba: una tablet donde un marcador escribe, tacha, subraya y marca ✓ al ritmo de la voz.
   Abajo: Sandra en una ventana redondeada sobre negro (estilo de la referencia @ramiro.contenido). */

const FPS = 30;
const POP = 'Poppins';
const HAND = 'Caveat';
const YELLOW = '#fdf7ad';
const INK = '#1f2a56'; // tinta de marcador azul oscuro
const RED = '#e0342b';
const GREEN = '#1f9d55';
const W = data.words as {w: string; s: number; e: number}[];
export const PIZARRA_DURATION = Math.ceil((data.dur / 1000) * FPS);
const f = (ms: number) => Math.round((ms / 1000) * FPS);
const ws = (i: number) => f(W[i].s);
const P = getInputProps() as any;
const A = (n: string) => staticFile(`pizarra/${n}`);
const ease = Easing.bezier(0.22, 1, 0.36, 1);

if (typeof document !== 'undefined' && !document.getElementById('brand-fonts')) {
  const st = document.createElement('style');
  st.id = 'brand-fonts';
  st.textContent = [['Poppins', 700, 'normal', 'poppins-700'], ['Poppins', 800, 'normal', 'poppins-800'], ['Poppins', 900, 'normal', 'poppins-900'],
    ['Poppins', 800, 'italic', 'poppins-800i'], ['Caveat', 700, 'normal', 'caveat-700']]
    .map(([fam, w, sty, file]) => `@font-face{font-family:'${fam}';font-weight:${w};font-style:${sty};font-display:block;src:url(${staticFile('fonts/' + file + '.woff2')}) format('woff2');}`).join('');
  document.head.appendChild(st);
  const h = delayRender('brand-fonts');
  Promise.all(['700 40px Poppins', '800 40px Poppins', '900 40px Poppins', '700 40px Caveat'].map((x) => document.fonts.load(x, 'ÁÉÍÓÚÑáéíóúñ¿?✓')))
    .then(() => continueRender(h)).catch(() => continueRender(h));
}

/* ---------- Geometría ---------- */
const TAB = {x: 40, y: 110, w: 1000, h: 830, bez: 22};             // tablet (arriba)
const SCR = {x: TAB.x + TAB.bez, y: TAB.y + TAB.bez, w: TAB.w - 2 * TAB.bez, h: TAB.h - 2 * TAB.bez};
const CAM = {x: 40, y: 975, w: 1000, h: 790};                        // ventana de Sandra (abajo)

/* ---------- Trazos a mano en la tablet ---------- */
type Write = {k: 'write'; at: number; text: string; x: number; y: number; size?: number; color?: string; dur?: number; hi?: boolean; center?: boolean};
type Stroke = {k: 'strike' | 'underline' | 'circle' | 'check' | 'cross' | 'arrow' | 'box'; at: number; x?: number; y?: number; of?: number; w?: number; h?: number; color?: string; dur?: number; x2?: number; y2?: number};
type Item = Write | Stroke;
const _cv: {ctx?: CanvasRenderingContext2D | null} = {};
const estW = (t: string, size: number) => {
  if (typeof document !== 'undefined') {
    _cv.ctx = _cv.ctx ?? document.createElement('canvas').getContext('2d');
    if (_cv.ctx) { _cv.ctx.font = `700 ${size}px Caveat`; return _cv.ctx.measureText(t).width; }
  }
  return t.length * size * 0.45;
};
// trazo con un poco de temblor para que parezca a mano
const wobble = (pts: [number, number][], amp = 2.5, seed = 1) => pts.map(([x, y], i) => [x + Math.sin(i * 1.7 + seed) * amp, y + Math.cos(i * 2.3 + seed) * amp] as [number, number]);
const toPath = (pts: [number, number][]) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');
const line = (x1: number, y1: number, x2: number, y2: number, n = 10, seed = 1) => wobble(Array.from({length: n + 1}, (_, k) => [x1 + (x2 - x1) * k / n, y1 + (y2 - y1) * k / n] as [number, number]), 2, seed);
const ellipse = (cx: number, cy: number, rx: number, ry: number, seed = 1) => wobble(Array.from({length: 40}, (_, k) => {
  const a = -2.2 + k / 39 * Math.PI * 2.15; return [cx + Math.cos(a) * rx * (1 + 0.04 * Math.sin(k)), cy + Math.sin(a) * ry] as [number, number];
}), 2, seed);
const bbox = (wr: Write) => { const size = wr.size ?? 70, tw = estW(wr.text, size); const x0 = wr.center ? wr.x - tw / 2 : wr.x; return {x0, tw, y: wr.y, size}; };
const fit = (s0: Stroke, items: Item[]): Stroke => {
  if (s0.of === undefined) return s0;
  const {x0, tw, y, size} = bbox(items[s0.of] as Write);
  switch (s0.k) {
    case 'strike': return {...s0, x: x0, y: y - size * 0.28, w: tw};
    case 'underline': return {...s0, x: x0, y: y + size * 0.16, w: tw};
    case 'circle': return {...s0, x: x0 + tw / 2, y: y - size * 0.3, w: tw + 70, h: size * 1.25};
    case 'box': return {...s0, x: x0 - 26, y: y - size * 0.86, w: tw + 52, h: size * 1.18};
    case 'check': return {...s0, x: x0 + tw + 26, y: y - size * 0.32};
    case 'cross': return {...s0, x: x0 + tw / 2, y: y - size * 0.3};
    default: return s0;
  }
};
const pathFor = (s0: Stroke, seed: number): string[] => {
  const s = s0 as Stroke & {x: number; y: number};
  const w = s.w ?? 200, h = s.h ?? 60;
  switch (s.k) {
    case 'strike': return [toPath(line(s.x - 8, s.y + 4, s.x + w + 8, s.y - 6, 12, seed))];
    case 'underline': return [toPath(line(s.x, s.y, s.x + w, s.y + 3, 12, seed))];
    case 'circle': return [toPath(ellipse(s.x, s.y, w / 2, h / 2, seed))];
    case 'box': return [toPath(wobble([[s.x, s.y], [s.x + w, s.y], [s.x + w, s.y + h], [s.x, s.y + h], [s.x, s.y - 4]], 2, seed))];
    case 'check': return [toPath(wobble([[s.x, s.y], [s.x + 14, s.y + 18], [s.x + 44, s.y - 26]], 1.5, seed))];
    case 'cross': return [toPath(line(s.x - 22, s.y - 22, s.x + 22, s.y + 22, 4, seed)), toPath(line(s.x + 22, s.y - 22, s.x - 22, s.y + 22, 4, seed + 1))];
    case 'arrow': {
      const x2 = s.x2!, y2 = s.y2!, a = Math.atan2(y2 - s.y!, x2 - s.x!);
      const h1: [number, number] = [x2 - 26 * Math.cos(a - 0.45), y2 - 26 * Math.sin(a - 0.45)];
      const h2: [number, number] = [x2 - 26 * Math.cos(a + 0.45), y2 - 26 * Math.sin(a + 0.45)];
      return [toPath(line(s.x!, s.y!, x2, y2, 10, seed)), toPath([h1, [x2, y2], h2])];
    }
  }
};
// posición de la punta del marcador en cada momento (para dibujar el marcador moviéndose)
const Marker: React.FC<{x: number; y: number; visible: number}> = ({x, y, visible}) => (
  <svg width={70} height={150} style={{position: 'absolute', left: x - 6, top: y - 136, opacity: visible, transform: 'rotate(18deg)', transformOrigin: '6px 136px'}}>
    <rect x={0} y={0} width={26} height={112} rx={8} fill="#2b2b33" />
    <rect x={0} y={0} width={26} height={26} rx={8} fill={YELLOW} />
    <path d="M3 112 L23 112 L16 134 L10 134 Z" fill="#555" /><rect x={10} y={130} width={6} height={8} fill={INK} />
  </svg>
);

const Board: React.FC<{items: Item[]; from: number; to: number}> = ({items, from, to}) => {
  const fr = useCurrentFrame() + from;
  let cursor: {x: number; y: number} | null = null;
  const els = items.map((it, k) => {
    const start = it.at;
    if (it.k === 'write') {
      const size = it.size ?? 70;
      const tw = estW(it.text, size);
      const dur = it.dur ?? Math.max(6, Math.min(22, Math.round(it.text.length * 1.1)));
      const p = interpolate(fr, [start, start + dur], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
      if (p <= 0) return null;
      const x0 = it.center ? it.x - tw / 2 : it.x;
      if (p < 1) cursor = {x: x0 + tw * p, y: it.y + size * 0.15};
      return (
        <div key={k} style={{position: 'absolute', left: x0 - 6, top: it.y - size * 0.85, whiteSpace: 'nowrap', clipPath: p >= 1 ? 'none' : `inset(-20% ${(1 - p) * 100}% -20% -5%)`, paddingRight: 12}}>
          {it.hi && <div style={{position: 'absolute', left: -4, right: -4, top: size * 0.45, height: size * 0.55, background: YELLOW, borderRadius: 6, transform: 'skewX(-8deg)'}} />}
          <span style={{position: 'relative', fontFamily: HAND, fontWeight: 700, fontSize: size, color: it.color ?? INK, lineHeight: 1}}>{it.text}</span>
        </div>
      );
    }
    const dur = it.dur ?? 9;
    const p = interpolate(fr, [start, start + dur], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});
    if (p <= 0) return null;
    it = fit(it, items) as Stroke;
    const paths = pathFor(it, k + 1);
    const col = it.color ?? (it.k === 'strike' || it.k === 'cross' ? RED : it.k === 'check' ? GREEN : INK);
    if (p < 1) cursor = {x: it.k === 'arrow' ? it.x! + (it.x2! - it.x!) * p : it.x! + (it.w ?? 60) * p, y: it.k === 'arrow' ? it.y! + (it.y2! - it.y!) * p : it.y!};
    return (
      <svg key={k} width={SCR.w} height={SCR.h} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        {paths.map((d, j) => {
          const pj = Math.max(0, Math.min(1, p * paths.length - j));
          return <path key={j} d={d} fill="none" stroke={col} strokeWidth={it.k === 'strike' ? 9 : 7} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - pj} />;
        })}
      </svg>
    );
  });
  const page = spring({frame: fr - from, fps: FPS, config: {damping: 200}, durationInFrames: 10});
  return (
    <AbsoluteFill style={{transform: `translateX(${(1 - page) * 60}px)`, opacity: page}}>
      {els}
      {cursor && <Marker x={(cursor as any).x} y={(cursor as any).y} visible={1} />}
    </AbsoluteFill>
  );
};

/* ---------- Páginas de la tablet (tiempos = inicio de palabra) ---------- */
const cx = SCR.w / 2;
type Page = {from: number; to: number; items: Item[]};
const PAGES: Page[] = [
  {from: 0, to: ws(16), items: [
    {k: 'write', at: ws(3), text: '3 ERRORES', x: cx, y: 300, size: 190, center: true, dur: 14},
    {k: 'underline', at: ws(4) + 10, of: 0},
    {k: 'write', at: ws(9), text: 'al implementar', x: cx, y: 480, size: 100, center: true},
    {k: 'write', at: ws(13), text: 'lives en TikTok', x: cx, y: 630, size: 116, center: true, hi: true},
  ]},
  {from: ws(16), to: ws(51), items: [
    {k: 'write', at: ws(16), text: '1. El empleado', x: 50, y: 135, size: 124},
    {k: 'underline', at: ws(19) + 8, of: 0},
    {k: 'write', at: ws(34), text: 'sonriente', x: 175, y: 310, size: 88, center: true},
    {k: 'write', at: ws(35), text: 'bonita', x: 470, y: 310, size: 88, center: true},
    {k: 'write', at: ws(37), text: 'simpática', x: 765, y: 310, size: 88, center: true},
    {k: 'strike', at: ws(38), of: 2},
    {k: 'strike', at: ws(38) + 5, of: 3},
    {k: 'strike', at: ws(38) + 10, of: 4},
    {k: 'write', at: ws(44), text: 'vendedor en cámara', x: cx - 30, y: 500, size: 110, center: true, hi: true},
    {k: 'check', at: ws(46) + 6, of: 8},
    {k: 'write', at: ws(50), text: 'presentador', x: cx, y: 680, size: 100, center: true},
    {k: 'cross', at: ws(50) + 16, of: 10},
  ]},
  {from: ws(51), to: ws(87), items: [
    {k: 'write', at: ws(51), text: '2.', x: 50, y: 150, size: 124},
    {k: 'write', at: ws(55), text: 'Toda la mercancía', x: 160, y: 150, size: 116},
    {k: 'strike', at: ws(61), of: 1},
    {k: 'write', at: ws(64), text: 'estrategia del producto:', x: 50, y: 300, size: 84},
    {k: 'write', at: ws(67), text: 'el que más se vende', x: 120, y: 430, size: 92},
    {k: 'check', at: ws(71), x: 50, y: 400},
    {k: 'write', at: ws(74), text: 'rentabilidad', x: 120, y: 560, size: 92, hi: true},
    {k: 'check', at: ws(74) + 10, x: 50, y: 530},
    {k: 'write', at: ws(81), text: 'la oferta', x: 120, y: 690, size: 92},
    {k: 'check', at: ws(81) + 8, x: 50, y: 660},
  ]},
  {from: ws(87), to: ws(122), items: [
    {k: 'write', at: ws(87), text: '3. Una sola persona', x: 50, y: 135, size: 116},
    {k: 'write', at: ws(96), text: 'hace TODO', x: 70, y: 265, size: 100},
    {k: 'circle', at: ws(97), of: 1},
    {k: 'write', at: ws(100), text: 'live', x: 160, y: 430, size: 90, center: true},
    {k: 'write', at: ws(102), text: 'WhatsApp', x: 470, y: 430, size: 90, center: true},
    {k: 'write', at: ws(104), text: 'pedidos', x: 780, y: 430, size: 90, center: true},
    {k: 'write', at: ws(109), text: 'despachos', x: 470, y: 550, size: 90, center: true},
    {k: 'cross', at: ws(110), of: 1},
    {k: 'write', at: ws(120), text: 'ESTRUCTURA COMERCIAL', x: cx, y: 712, size: 84, center: true},
    {k: 'box', at: ws(121) + 6, of: 8},
  ]},
  {from: ws(122), to: ws(149), items: [
    {k: 'write', at: ws(126), text: 'producto', x: 120, y: 170, size: 96},
    {k: 'check', at: ws(126) + 8, x: 50, y: 140},
    {k: 'write', at: ws(128), text: 'inventario', x: 120, y: 300, size: 96},
    {k: 'check', at: ws(128) + 8, x: 50, y: 270},
    {k: 'write', at: ws(131), text: 'personal', x: 120, y: 430, size: 96},
    {k: 'check', at: ws(131) + 8, x: 50, y: 400},
    {k: 'arrow', at: ws(139), x: 560, y: 260, x2: 660, y2: 440},
    {k: 'write', at: ws(139), text: 'nuevo canal', x: 690, y: 520, size: 88, center: true},
    {k: 'write', at: ws(146), text: 'LIVES TikTok', x: cx, y: 700, size: 124, center: true, hi: true},
    {k: 'circle', at: ws(148) + 6, of: 8},
  ]},
  {from: ws(149), to: f(data.dur) + 30, items: [
    {k: 'write', at: ws(149), text: 'Comenta', x: cx, y: 200, size: 106, center: true},
    {k: 'write', at: ws(150), text: 'EMPRESA', x: cx, y: 400, size: 190, center: true, dur: 10},
    {k: 'box', at: ws(151), of: 1},
    {k: 'write', at: ws(155), text: 'checklist', x: 200, y: 580, size: 100},
    {k: 'check', at: ws(155) + 8, x: 120, y: 550},
    {k: 'write', at: ws(160), text: '¿a quién contratar?', x: cx, y: 720, size: 96, center: true, hi: true},
  ]},
];

/* ---------- Escena ---------- */
const Tablet: React.FC = () => {
  const fr = useCurrentFrame();
  const pg = PAGES.find((p) => fr >= p.from && fr < p.to) ?? PAGES[PAGES.length - 1];
  return (
    <div style={{position: 'absolute', left: TAB.x, top: TAB.y, width: TAB.w, height: TAB.h, borderRadius: 54, background: '#16161a',
      boxShadow: '0 30px 80px rgba(0,0,0,0.6), inset 0 0 0 3px #2a2a30'}}>
      <div style={{position: 'absolute', left: TAB.bez, top: TAB.bez, width: SCR.w, height: SCR.h, borderRadius: 34, overflow: 'hidden', background: '#fbfaf6'}}>
        {/* hoja cuadriculada */}
        <AbsoluteFill style={{backgroundImage: 'linear-gradient(rgba(60,90,160,0.13) 2px, transparent 2px), linear-gradient(90deg, rgba(60,90,160,0.13) 2px, transparent 2px)', backgroundSize: '48px 48px'}} />
        <Sequence from={pg.from} key={pg.from} layout="none">
          <Board items={pg.items} from={pg.from} to={pg.to} />
        </Sequence>
      </div>
      <div style={{position: 'absolute', left: TAB.w / 2 - 5, top: 8, width: 10, height: 10, borderRadius: 5, background: '#2f2f36'}} />
    </div>
  );
};
const SandraWin: React.FC = () => {
  const fr = useCurrentFrame();
  const s = fr / FPS;
  // fuente 1080x1920: se muestra la franja de la cara y las manos (sin el cuaderno)
  // encuadre original (como la primera versión); el trípode se borra con un parche de pared desde el segundo plano (≈5 s)
  const scale = CAM.w / 1080 * 1.06, srcTop = 430, centerX = 540;
  return (
    <div style={{position: 'absolute', left: CAM.x, top: CAM.y, width: CAM.w, height: CAM.h, borderRadius: 40, overflow: 'hidden', background: '#111',
      boxShadow: '0 30px 80px rgba(0,0,0,0.6)'}}>
      <div style={{position: 'absolute', left: CAM.w / 2 - centerX * scale + 3 * Math.sin(s * 0.8), top: -srcTop * scale + 2 * Math.sin(s * 1.1), width: 1080 * scale, height: 1920 * scale}}>
        <OffthreadVideo src={A('aroll.mp4')} muted={!!P.muteVoice} style={{width: '100%', height: '100%', filter: 'contrast(1.04) saturate(1.02)'}} />
        {fr >= f(4980) && <Img src={A('parche_tripode.png')} style={{position: 'absolute', left: 0, top: 0, width: '100%', height: '100%', filter: 'contrast(1.04) saturate(1.02)'}} />}
      </div>
    </div>
  );
};

/* ---------- Audio: voz + marcador al escribir + efectos (sin música) ---------- */
const SFX = Number(P.SFX ?? 1);
const sfxList = (() => {
  const out: {n: string; at: number; v: number; d: number}[] = [];
  for (const pg of PAGES) for (const it of pg.items) {
    if (it.k === 'write') { const d = (it as Write).dur ?? Math.max(6, Math.min(22, Math.round((it as Write).text.length * 1.1))); out.push({n: 'marker', at: it.at, v: 0.09, d}); }
    else if (it.k === 'check') out.push({n: 'correct', at: it.at, v: 0.05, d: 24});
    else if (it.k === 'cross' || it.k === 'strike') out.push({n: 'marker', at: it.at, v: 0.08, d: 8});
    else out.push({n: 'marker', at: it.at, v: 0.06, d: 9});
  }
  for (const pg of PAGES.slice(1)) out.push({n: 'air', at: pg.from, v: 0.06, d: 24});
  out.push({n: 'hit', at: ws(150), v: 0.07, d: 50});
  return out;
})();

export const Pizarra: React.FC = () => (
  <AbsoluteFill style={{background: '#000'}}>
    <Tablet />
    <SandraWin />
    {sfxList.map((s, k) => <Sequence key={k} from={Math.max(0, s.at)} durationInFrames={s.d}><Audio src={staticFile(`${s.n}.wav`)} volume={s.v * SFX} /></Sequence>)}
  </AbsoluteFill>
);
