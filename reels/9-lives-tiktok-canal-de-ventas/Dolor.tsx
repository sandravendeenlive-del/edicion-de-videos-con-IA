import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame, Easing, getInputProps} from 'remotion';
import data from './dolor_words.json';

/* Reel 9 — "Dolor": canal de ventas con lives en TikTok.
   Pocas imágenes: solo los bailes de TikTok detrás de Sandra. Mientras lee el celular: pantalla negra con lo que dice. */

const FPS = 30;
const SANS = 'Inter';
const SERIF = "'Instrument Serif'";
const ACCENT = '#ff8a3d';
const W = data.words as {w: string; s: number; e: number}[];
export const DOLOR_DURATION = Math.ceil((data.dur / 1000) * FPS);
const f = (ms: number) => Math.round((ms / 1000) * FPS);
const ws = (i: number) => f(W[i].s);
const R = (a: number, b: number) => Array.from({length: b - a + 1}, (_, k) => a + k);
const ease = Easing.bezier(0.22, 1, 0.36, 1);
const P = getInputProps() as any;

/* ---------- Texto sincronizado con la voz ---------- */
const Wd: React.FC<{i: number; from: number; serif?: boolean; size: number; color: string; weight?: number}> = ({i, from, serif, size, color, weight = 500}) => {
  const fr = useCurrentFrame();
  const at = ws(i) - from;
  const p = interpolate(fr, [at - 1, at + 3], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});
  return <span style={{opacity: p, filter: `blur(${(1 - p) * 5}px)`, display: 'inline-block', fontFamily: serif ? SERIF : SANS, fontSize: size,
    fontWeight: serif ? 400 : weight, color, letterSpacing: serif ? '-0.035em' : '-0.02em', marginRight: size > 80 ? '0.16em' : '0.24em', whiteSpace: 'pre'}}>{W[i].w}</span>;
};
const txt = (ids?: number[]) => (ids ?? []).map((i) => W[i].w).join(' ');
type T = {t: number; pre?: number[]; main: number[]; post?: number[]; size?: number; sans?: boolean; color?: string};
const Stack: React.FC<T & {from: number}> = ({pre, main, post, size: s0 = 220, sans, color = ACCENT, from}) => {
  const fr = useCurrentFrame();
  const sc = interpolate(fr, [ws(main[0]) - from - 1, ws(main[0]) - from + 6], [1.06, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});
  const size = Math.min(s0, Math.floor(960 / Math.max(1, txt(main).length * (sans ? 0.6 : 0.42))));
  const small = Math.max(38, Math.round(size * 0.24));
  return (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', maxWidth: 980}}>
      {pre && <div style={{maxWidth: 940, lineHeight: 1.18, marginBottom: Math.round(size * 0.06)}}>{pre.map((i) => <Wd key={i} i={i} from={from} size={small} color="#fff" />)}</div>}
      <div style={{transform: `scale(${sc})`, whiteSpace: 'nowrap', lineHeight: 0.95}}>{main.map((i) => <Wd key={i} i={i} from={from} serif={!sans} size={size} weight={800} color={color} />)}</div>
      {post && <div style={{maxWidth: 940, lineHeight: 1.18, marginTop: Math.round(size * 0.1)}}>{post.map((i) => <Wd key={i} i={i} from={from} size={small} color="rgba(255,255,255,0.9)" />)}</div>}
    </div>
  );
};
const Place: React.FC<{y: number; children: React.ReactNode; shadow?: boolean}> = ({y, children, shadow = true}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top: y, display: 'flex', justifyContent: 'center', textShadow: shadow ? '0 2px 28px rgba(0,0,0,0.6)' : 'none'}}>{children}</div>
);
const Texts: React.FC<{from: number; to: number; texts: T[]; y?: number}> = ({from, to, texts, y = 1240}) => (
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
    <Texts from={from} to={to} texts={texts} y={760} />
  </AbsoluteFill>
);

/* ---------- Checklist: lo que ya tienes ---------- */
const Checklist: React.FC<{from: number; items: [number[], number][]}> = ({from, items}) => {
  const fr = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: '#0b0b0c'}}>
      <AbsoluteFill style={{background: `radial-gradient(ellipse 70% 55% at 50% 50%, ${ACCENT}26, rgba(0,0,0,0.4))`}} />
      <Place y={420}><div style={{fontFamily: SANS, fontSize: 46, color: 'rgba(255,255,255,0.75)'}}>Con lo que ya tienes:</div></Place>
      {items.map(([ids, at], k) => {
        const p = spring({frame: fr - (f(at) - from), fps: FPS, config: {damping: 14, mass: 0.5}});
        return (
          <div key={k} style={{position: 'absolute', left: 150, top: 580 + k * 230, display: 'flex', alignItems: 'center', gap: 36, opacity: Math.min(1, p * 1.4),
            transform: `translateX(${interpolate(p, [0, 1], [-40, 0])}px)`}}>
            <div style={{width: 92, height: 92, borderRadius: 22, background: ACCENT, display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 64, fontWeight: 800, color: '#0b0b0c', fontFamily: SANS, transform: `scale(${p})`}}>✓</div>
            <div style={{fontFamily: SERIF, fontSize: 108, color: '#fff', letterSpacing: '-0.03em'}}>{ids.map((i) => W[i].w.replace(/[,.]$/, '')).join(' ')}</div>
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
  {from: 0, to: 6580, el: <Texts from={0} to={6580} texts={[{t: 0, pre: R(0, 5), main: [6]}, {t: 2260, pre: R(7, 13), main: [14], post: R(15, 19)}]} />},
  {from: 6580, to: 9140, el: <Texts from={6580} to={9140} texts={[{t: 6580, pre: R(20, 24), main: R(25, 27), size: 200}]} />},
  {from: 9140, to: DANCE[0], el: <Texts from={9140} to={DANCE[0]} texts={[{t: 9140, pre: R(28, 35), main: [36]}]} />},
  {from: DANCE[0], to: DANCE[1], el: (
    <>
      <DanceScene from={DANCE[0]} to={DANCE[1]} />
      <Texts from={DANCE[0]} to={DANCE[1]} y={1450} texts={[{t: DANCE[0], pre: R(37, 38), main: [39], post: R(40, 41), color: '#fff'}]} />
    </>)},
  {from: DANCE[1], to: 14400, el: <Texts from={DANCE[1]} to={14400} texts={[{t: DANCE[1], pre: R(42, 45), main: R(46, 48)}]} />},
  {from: 14400, to: 17640, el: <Texts from={14400} to={17640} texts={[{t: 14400, pre: R(49, 54), main: R(55, 57), post: R(58, 60)}]} />},
  {from: 17640, to: 22020, el: <Checklist from={f(17640)} items={[[[63], 18120], [[65], 18700], [R(67, 68), 19440], [[72], 20740]]} />},
  {from: 22020, to: 24620, el: <Texts from={22020} to={24620} texts={[{t: 22020, pre: R(76, 83), main: [84]}]} />},
  {from: 24620, to: READ[0], el: <Texts from={24620} to={READ[0]} texts={[{t: 24620, pre: R(85, 86), main: [87], post: R(88, 94)}]} />},
  {from: READ[0], to: READ[1], el: <BlackRead from={READ[0]} to={READ[1]} texts={[
    {t: READ[0], pre: R(95, 101), main: [102], color: '#fff'},
    {t: 30580, pre: R(103, 104), main: [105], color: '#fff'},
    {t: 31540, pre: R(106, 107), main: [108], post: [109], color: ACCENT},
    {t: 32960, pre: R(110, 113), main: R(114, 115), color: '#fff'},
    {t: 34460, pre: R(116, 120), main: [121], post: R(122, 127), color: ACCENT},
  ]} />},
  {from: READ[1], to: 42600, el: <Texts from={READ[1]} to={42600} texts={[{t: READ[1], pre: [128], main: [129], post: R(130, 134), sans: true, size: 190}, {t: 39580, pre: R(135, 142), main: R(143, 145)}]} />},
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
    <Sequence from={f(DANCE[0]) - 6} durationInFrames={24}><Audio src={staticFile('air.wav')} volume={0.14} /></Sequence>
    <Sequence from={f(READ[0]) - 4} durationInFrames={24}><Audio src={staticFile('air.wav')} volume={0.1} /></Sequence>
    {[18120, 18700, 19440, 20740].map((t) => <Sequence key={t} from={f(t)} durationInFrames={10}><Audio src={staticFile('tap.wav')} volume={0.03} /></Sequence>)}
  </AbsoluteFill>
);
