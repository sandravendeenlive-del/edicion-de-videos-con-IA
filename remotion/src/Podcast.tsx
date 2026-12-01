import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame, Easing, getInputProps, delayRender, continueRender} from 'remotion';
import data from './podcast_words.json';

/* Reel 11 — escena tipo podcast (carpeta "Dolor 3").
   aroll.mp4 ya trae el corte limpio (86 s), la repisa en la pared y el micrófono en brazo articulado.
   Estilo de marca: amarillo #fdf7ad, Poppins, manuscrita Caveat. */

const FPS = 30;
const POP = 'Poppins';
const SCRIPT = 'Caveat';
const YELLOW = '#fdf7ad';
const W = data.words as {w: string; s: number; e: number}[];
export const PODCAST_DURATION = Math.ceil((data.dur / 1000) * FPS);
const f = (ms: number) => Math.round((ms / 1000) * FPS);
const ws = (i: number) => f(W[i].s);
const R = (a: number, b: number) => Array.from({length: b - a + 1}, (_, k) => a + k);
const ease = Easing.bezier(0.22, 1, 0.36, 1);
const P = getInputProps() as any;
const A = (n: string) => staticFile(`podcast/${n}`);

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
/* bloques de texto; cada uno dura hasta que empieza el siguiente (o hasta `to`) */
const Texts: React.FC<{texts: T[]; to: number; y?: number}> = ({texts, to, y = 1010}) => (
  <>
    {texts.map((t, k) => {
      const end = k + 1 < texts.length ? texts[k + 1].t : to;
      return <Sequence key={k} from={f(t.t)} durationInFrames={f(end) - f(t.t)}><Place y={y}><Stack {...t} from={f(t.t)} /></Place></Sequence>;
    })}
  </>
);
const Grain: React.FC<{o?: number}> = ({o = 0.3}) => {
  const fr = useCurrentFrame();
  return <Img src={staticFile('grain.png')} style={{position: 'absolute', width: '100%', height: '100%', mixBlendMode: 'overlay', opacity: o,
    transform: `translate(${(fr * 37) % 7 - 3}px, ${(fr * 53) % 7 - 3}px) scale(1.01)`}} />;
};

/* ---------- Escenas especiales ---------- */
/* Checklist sobre la toma: "el producto, el inventario, la infraestructura… su equipo comercial" */
const Chips: React.FC<{from: number; items: [number, string][]}> = ({from, items}) => {
  const fr = useCurrentFrame();
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0) 30%, rgba(0,0,0,0.55) 55%, rgba(0,0,0,0.55) 85%, rgba(0,0,0,0.2) 100%)'}} />
      <Place y={880}><div style={{fontFamily: POP, fontWeight: 700, fontSize: 46, color: '#fff', textShadow: SHADOW}}>Con lo que ya tienen:</div></Place>
      {items.map(([i, label], k) => {
        const p = spring({frame: fr - (ws(i) - from), fps: FPS, config: {damping: 13, mass: 0.5}});
        return (
          <div key={k} style={{position: 'absolute', left: 170, top: 970 + k * 120, display: 'flex', alignItems: 'center', gap: 24, opacity: Math.min(1, p * 1.5),
            transform: `translateX(${interpolate(p, [0, 1], [-40, 0])}px)`}}>
            <div style={{width: 74, height: 74, borderRadius: 18, background: YELLOW, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: POP, fontWeight: 900, fontSize: 48, color: '#111', transform: `scale(${p})`}}>✓</div>
            <div style={{fontFamily: POP, fontWeight: 900, fontSize: 66, color: '#fff', textTransform: 'uppercase', textShadow: SHADOW}}>{label}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
/* Bailes de TikTok: dos tarjetas arriba, a los lados de la repisa */
const TikCard: React.FC<{img: string; x: number; y: number; w: number; rot: number; delay: number}> = ({img, x, y, w, rot, delay}) => {
  const fr = useCurrentFrame();
  const p = spring({frame: fr - delay, fps: FPS, config: {damping: 14, mass: 0.6}});
  const bob = Math.sin((fr + delay * 3) / 5) * 8;
  return (
    <div style={{position: 'absolute', left: x, top: y + bob, width: w, height: w * 16 / 9, borderRadius: 30, overflow: 'hidden', opacity: p,
      transform: `scale(${interpolate(p, [0, 1], [0.7, 1])}) rotate(${rot}deg)`, boxShadow: '0 30px 80px rgba(0,0,0,0.5)', border: '6px solid #111'}}>
      <Img src={A(img)} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1.08 + 0.04 * Math.sin(fr / 3)})`}} />
      <div style={{position: 'absolute', left: 0, bottom: 0, height: 6, width: `${(fr % 75) / 75 * 100}%`, background: '#fff'}} />
    </div>
  );
};
/* Mapa conceptual sobre la toma oscurecida */
const MindMap: React.FC<{from: number; pre: number[]; center: number; nodes: [number, string[]][]}> = ({from, pre, center: ci, nodes: nd}) => {
  const fr = useCurrentFrame();
  const cx = 540, cy = 930;
  const c = spring({frame: fr - (ws(ci) - from), fps: FPS, config: {damping: 13, mass: 0.6}});
  const pos = [[540, 560], [285, 1320], [795, 1320]];
  const bg = interpolate(fr, [0, 6], [0, 1], {extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: `rgba(0,0,0,${0.86 * bg})`}} />
      <AbsoluteFill style={{background: `radial-gradient(ellipse 60% 45% at 50% 48%, ${YELLOW}1f, rgba(0,0,0,0))`, opacity: bg}} />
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
      <Grain o={0.2} />
    </AbsoluteFill>
  );
};
/* Video de apoyo tipo celular sobre fondo oscuro */
const Overlay: React.FC<{src: string; startFrom: number; label: string}> = ({src, startFrom, label}) => {
  const fr = useCurrentFrame();
  const p = spring({frame: fr, fps: FPS, config: {damping: 14, mass: 0.6}});
  const w = 470, h = Math.round(w * 1564 / 720);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{background: `radial-gradient(ellipse 60% 40% at 50% 32%, ${YELLOW}1a, rgba(0,0,0,0))`}} />
      <div style={{position: 'absolute', left: (1080 - w) / 2, top: 110, width: w, height: h, borderRadius: 40, overflow: 'hidden', border: '7px solid #1c1c1c',
        boxShadow: '0 30px 90px rgba(0,0,0,0.7)', transform: `translateY(${interpolate(p, [0, 1], [60, 0])}px) scale(${interpolate(p, [0, 1], [0.88, 1])})`, opacity: Math.min(1, p * 1.6)}}>
        <OffthreadVideo src={A(src)} muted startFrom={Math.round(startFrom * FPS)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
      </div>
      <div style={{position: 'absolute', left: (1080 - w) / 2 - 20, top: 80, padding: '10px 22px', borderRadius: 999, background: YELLOW, fontFamily: POP, fontWeight: 800,
        fontSize: 34, color: '#111', transform: `scale(${p}) rotate(-3deg)`}}>{label}</div>
    </AbsoluteFill>
  );
};

/* ---------- Guion ---------- */
const DUR = 85986;
const MAP = [63220, 70560];
const OV1 = [70560, 73820];
const OV2 = [73820, 77680];
const DANCE = [22160, 27200];
const CHIPS = [43960, 50560];
const TEXTS: T[] = [
  {t: 0, pre: R(0, 4), main: [5]},
  {t: 2460, pre: R(11, 13), main: [14], post: R(15, 16)},
  {t: 5040, pre: R(17, 20), main: [21]},
  {t: 6560, pre: R(25, 28), main: [29], post: R(30, 32)},
  {t: 9960, pre: R(36, 38), main: R(39, 40), post: R(41, 42)},
  {t: 13300, pre: R(49, 53), main: [54], script: true},
  {t: 16680, pre: R(58, 61), main: R(62, 64)},
  {t: 19640, pre: R(65, 67), main: R(68, 70)},
  {t: DANCE[0], pre: R(72, 76), main: [77]},
  {t: 24440, main: R(78, 79)},
  {t: 25140, pre: R(80, 81), main: [82], script: true},
  {t: DANCE[1], pre: R(87, 88), main: R(89, 90)},
  {t: 28160, pre: R(94, 96), main: R(97, 99)},
  {t: 31660, pre: R(106, 108), main: [109], post: R(110, 113)},
  {t: 34280, pre: R(114, 117), main: [118], script: true},
  {t: 36260, pre: R(122, 123), main: R(124, 125)},
  {t: 38440, pre: R(126, 129), main: R(130, 132)},
  {t: 41120, pre: R(133, 137), main: R(138, 140)},
];
const TEXTS_B: T[] = [
  {t: CHIPS[1], pre: R(166, 168), main: [169], post: R(170, 171)},
  {t: 53900, pre: R(174, 177), main: R(180, 181)},
  {t: 56500, pre: R(182, 186), main: [187]},
  {t: 58260, main: [188]},
  {t: 59020, main: R(189, 190)},
  {t: 59860, pre: R(192, 195), main: [196]},
  {t: 61600, pre: R(197, 199), main: R(200, 202)},
];
const TEXTS_END: T[] = [
  {t: OV2[1], pre: R(252, 253), main: [254]},
  {t: 78340, pre: R(255, 258), main: R(259, 260)},
  {t: 80400, pre: [261], main: [262], post: R(264, 267)},
  {t: 82080, pre: R(272, 275), main: [276], script: true},
  {t: 84880, pre: R(277, 278), main: R(279, 281)},
];

/* ---------- Cámara: corte seco abierto / primer plano cada ~3 s ---------- */
const AROLL: [number, number, number][] = [[0, MAP[0], 5], [OV2[1], DUR + 400, 262]];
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
  let z = c.close ? 1.28 + 0.04 * t : 1.0 + 0.04 * t;
  if (c.punch !== undefined) z *= 1 + (c.close ? 0.04 : 0.07) * spring({frame: fr - ws(c.punch), fps: FPS, config: {damping: 18, stiffness: 260, mass: 0.6}});
  const s = fr / FPS;
  return <AbsoluteFill style={{transform: `translate(${4 * Math.sin(s * 0.8)}px, ${3 * Math.sin(s * 1.1 + 0.6)}px) scale(${z})`, transformOrigin: c.close ? '42% 40%' : '45% 42%'}}>{children}</AbsoluteFill>;
};

/* ---------- Audio ---------- */
const MUS = Number(P.MUS ?? 1.6);
const SFX = Number(P.SFX ?? 1.5);
const voiceAt = (ms: number) => W.some((w) => ms >= w.s - 250 && ms <= w.e + 300);
const duck = (fr: number) => {
  let acc = 0;
  for (let k = -6; k <= 6; k++) acc += voiceAt(((fr + k) / FPS) * 1000) ? 0.028 : 0.06;
  return (acc / 13) * MUS;
};
const POPS = [5, 14, 21, 29, 39, 64, 68, 77, 78, 89, 97, 109, 124, 130, 138, 169, 180, 187, 188, 189, 196, 200, 254, 259, 279];
const S: [string, number, number, number][] = [ // [archivo, ms, volumen, cuadros]
  ['air', CHIPS[0], 0.1, 24], ['correct', W[147].s, 0.07, 24], ['correct', W[149].s, 0.07, 24], ['correct', W[151].s, 0.07, 24], ['correct', W[158].s, 0.07, 24],
  ['air', DANCE[0], 0.1, 24], ['shimmer', DANCE[0], 0.04, 50],
  ['air', MAP[0], 0.1, 24], ['hit', W[209].s, 0.05, 40], ['tap', W[217].s + 130, 0.1, 12], ['tap', W[219].s + 130, 0.1, 12], ['tap', W[223].s + 130, 0.1, 12],
  ['air', OV1[0], 0.12, 24], ['wrong', W[235].s, 0.05, 20], ['air', OV2[0], 0.12, 24], ['kaching', W[254].s, 0.06, 30], ['hit', W[262].s, 0.07, 50],
];

export const Podcast: React.FC = () => (
  <AbsoluteFill style={{background: '#000'}}>
    <Cam>
      <OffthreadVideo src={A('aroll.mp4')} muted={!!P.muteVoice} style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'contrast(1.04) saturate(1.02)'}} />
    </Cam>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse 80% 70% at 45% 45%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.28) 100%)'}} />
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0) 45%, rgba(0,0,0,0.38) 62%, rgba(0,0,0,0.12) 80%, rgba(0,0,0,0) 100%)'}} />

    <Sequence from={f(DANCE[0])} durationInFrames={f(DANCE[1]) - f(DANCE[0])}>
      <TikCard img="baile1.png" x={-20} y={110} w={300} rot={-7} delay={0} />
      <TikCard img="baile2.png" x={780} y={90} w={300} rot={7} delay={3} />
    </Sequence>
    <Sequence from={f(CHIPS[0])} durationInFrames={f(CHIPS[1]) - f(CHIPS[0])}>
      <Chips from={f(CHIPS[0])} items={[[147, 'producto'], [149, 'inventario'], [151, 'infraestructura'], [158, 'equipo comercial']]} />
    </Sequence>
    <Texts texts={TEXTS} to={CHIPS[0]} />
    <Texts texts={TEXTS_B} to={MAP[0]} />

    <Sequence from={f(MAP[0])} durationInFrames={f(MAP[1]) - f(MAP[0])}>
      <MindMap from={f(MAP[0])} pre={R(203, 209)} center={209} nodes={[[217, ['ESTRATEGIA']], [219, ['ESTRUCTURA', 'COMERCIAL']], [223, ['EQUIPO', 'CAPACITADO']]]} />
    </Sequence>
    <Sequence from={f(OV1[0])} durationInFrames={f(OV1[1]) - f(OV1[0])}>
      <Overlay src="ov_camara.mp4" startFrom={1.0} label="improvisado" />
    </Sequence>
    <Texts texts={[{t: OV1[0], pre: R(225, 228), main: R(229, 231)}, {t: 72700, pre: R(232, 234), main: [235], script: true}]} to={OV1[1]} y={1180} />
    <Sequence from={f(OV2[0])} durationInFrames={f(OV2[1]) - f(OV2[0])}>
      <Overlay src="ov_canal.mp4" startFrom={0.5} label="con estructura" />
    </Sequence>
    <Texts texts={[{t: OV2[0], pre: R(236, 240), main: R(243, 245)}, {t: 76180, pre: R(246, 248), main: R(249, 251)}]} to={OV2[1]} y={1180} />
    <Texts texts={TEXTS_END} to={DUR} />

    <Audio src={A('music.wav')} volume={(fr) => duck(fr)} />
    {POPS.map((i) => <Sequence key={`p${i}`} from={ws(i)} durationInFrames={8}><Audio src={staticFile('pop.wav')} volume={0.05 * SFX} /></Sequence>)}
    {S.map(([n, t, v, d], k) => <Sequence key={`s${k}`} from={f(t)} durationInFrames={d}><Audio src={staticFile(`${n}.wav`)} volume={v * SFX} /></Sequence>)}
  </AbsoluteFill>
);
