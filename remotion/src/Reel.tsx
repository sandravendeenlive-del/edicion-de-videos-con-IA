import React from 'react';
import {
  AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, interpolate, spring,
  staticFile, useCurrentFrame, Easing, delayRender, continueRender, getInputProps,
} from 'remotion';
import {FONT_CSS} from './fontcss';
import data from './words.json';

/* Reel 6 — "5 mitos y verdades sobre los lives de venta" (Sandra)
   Paleta: negro + blanco + acento cálido; FALSO en rojo coral, VERDADERO en verde. */

/* ---------- Fuentes locales ---------- */
const SANS = 'Inter';
const SERIF = "'Instrument Serif'";
if (typeof document !== 'undefined' && !document.getElementById('local-fonts')) {
  const st = document.createElement('style');
  st.id = 'local-fonts';
  st.textContent = FONT_CSS.replace(/url\(((?:f|is)\d+\.woff2)\)/g, (_, n) => `url(${staticFile('fonts/' + n)})`);
  document.head.appendChild(st);
  const h = delayRender('fonts');
  Promise.all(['500 40px Inter', '700 40px Inter', '800 40px Inter', '400 40px "Instrument Serif"', 'italic 400 40px "Instrument Serif"']
    .map((x) => document.fonts.load(x, 'áéíóúñ¿?“”'))).then(() => continueRender(h)).catch(() => continueRender(h));
}

const FPS = 30;
const W = data.words as {w: string; s: number; e: number}[];
export const DURATION = Math.ceil((data.dur / 1000) * FPS);
const f = (ms: number) => Math.round((ms / 1000) * FPS);
const ws = (i: number) => f(W[i].s);
const R = (a: number, b: number) => Array.from({length: b - a + 1}, (_, k) => a + k);
const ease = Easing.bezier(0.22, 1, 0.36, 1);

const BG = '#0b0b0c';
const ACCENT = '#ff8a3d'; // acento cálido
const RED = '#ff4b3e'; // FALSO
const GREEN = '#2fd27a'; // VERDADERO
const PAPER = '#f4f1ec';
const INK = '#0c0c0e';

/* ---------- Texto: palabra grande + palabras pequeñas montadas ---------- */
const Wd: React.FC<{i: number; from: number; font: 'sans' | 'serif'; size: number; weight?: number; color: string}> = ({i, from, font, size, weight, color}) => {
  const fr = useCurrentFrame();
  const at = ws(i) - from;
  const p = interpolate(fr, [at - 1, at + 3], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});
  return (
    <span style={{
      opacity: p, filter: `blur(${(1 - p) * 5}px)`, display: 'inline-block',
      fontFamily: font === 'serif' ? SERIF : SANS, fontSize: size,
      fontWeight: font === 'serif' ? 400 : weight ?? 500, color,
      letterSpacing: font === 'serif' ? (size > 80 ? '-0.035em' : '-0.01em') : size > 80 ? '-0.055em' : '-0.02em',
      marginRight: size > 80 ? '0.16em' : '0.24em', whiteSpace: 'pre',
    }}>{W[i].w}</span>
  );
};
type StackP = {pre?: number[]; main: number[]; post?: number[]; serif?: boolean; size?: number; color?: string; small?: string; from: number; mainColor?: string};
const txt = (ids?: number[]) => (ids ?? []).map((i) => W[i].w).join(' ');
const estW = (t: string, size: number, serif: boolean) => t.length * size * (serif ? 0.42 : 0.56);
const Stack: React.FC<StackP> = ({pre, main, post, serif, size: size0 = 150, color = '#fff', small, from, mainColor}) => {
  const fr = useCurrentFrame();
  const at = ws(main[0]) - from;
  const sc = interpolate(fr, [at - 1, at + 6], [1.06, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});
  // la palabra grande nunca más ancha que 960 px
  const size = Math.min(size0, Math.floor(960 / Math.max(1, txt(main).length * (serif ? 0.42 : 0.56))));
  const smallSize = Math.max(34, Math.round(size * 0.24));
  const mainW = estW(txt(main), size, !!serif);
  const preLong = !!pre && estW(txt(pre), smallSize, false) > Math.min(mainW * 0.92, 900);
  const postLong = !!post && estW(txt(post), smallSize, false) > Math.min(mainW * 0.7, 900);
  const smallLine = (ids: number[]) => ids.map((i) => <Wd key={i} i={i} from={from} font="sans" size={smallSize} color={small ?? color} />);
  return (
    <div style={{position: 'relative', display: 'inline-flex', flexDirection: 'column', alignItems: 'center', lineHeight: 0.92, textAlign: 'center', maxWidth: 980}}>
      {pre && preLong && (
        <div style={{maxWidth: 940, whiteSpace: 'normal', lineHeight: 1.15, marginBottom: Math.round(size * 0.06)}}>{smallLine(pre)}</div>
      )}
      {pre && !preLong && (
        <div style={{position: 'absolute', left: '4%', bottom: '86%', whiteSpace: 'nowrap', lineHeight: 1}}>{smallLine(pre)}</div>
      )}
      <div style={{transform: `scale(${sc})`, whiteSpace: 'nowrap'}}>
        {main.map((i) => <Wd key={i} i={i} from={from} font={serif ? 'serif' : 'sans'} size={size} weight={700} color={mainColor ?? color} />)}
      </div>
      {post && postLong && (
        <div style={{maxWidth: 940, whiteSpace: 'normal', lineHeight: 1.15, marginTop: Math.round(size * 0.08)}}>{smallLine(post)}</div>
      )}
      {post && !postLong && (
        <div style={{position: 'absolute', left: '50%', top: '90%', transform: 'translateX(-30%)', whiteSpace: 'nowrap', lineHeight: 1}}>{smallLine(post)}</div>
      )}
    </div>
  );
};
const Place: React.FC<{y: number; children: React.ReactNode; shadow?: boolean}> = ({y, children, shadow}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top: y, display: 'flex', justifyContent: 'center',
    textShadow: shadow ? '0 2px 30px rgba(0,0,0,0.55)' : 'none'}}>{children}</div>
);

/* ---------- Piezas visuales ---------- */
const Grain: React.FC<{o?: number}> = ({o = 1}) => {
  const fr = useCurrentFrame();
  return <Img src={staticFile('grain.png')} style={{position: 'absolute', width: '100%', height: '100%', mixBlendMode: 'overlay', opacity: o,
    transform: `translate(${(fr * 37) % 7 - 3}px, ${(fr * 53) % 7 - 3}px) scale(1.01)`}} />;
};
const Vignette: React.FC<{a?: number}> = ({a = 0.6}) => (
  <AbsoluteFill style={{background: `radial-gradient(ellipse 75% 65% at 50% 45%, rgba(0,0,0,0) 50%, rgba(0,0,0,${a}) 100%)`}} />
);

/* Etiqueta de mito: "MITO 3 de 5" arriba */
const MitoTag: React.FC<{n: number}> = ({n}) => {
  const fr = useCurrentFrame();
  const p = spring({frame: fr - 2, fps: FPS, config: {damping: 200, mass: 0.6}, durationInFrames: 12});
  return (
    <div style={{position: 'absolute', top: 190, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: p,
      transform: `translateY(${interpolate(p, [0, 1], [-24, 0])}px)`}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 18, padding: '14px 30px', borderRadius: 999,
        background: 'rgba(11,11,12,0.72)', border: `2px solid ${ACCENT}`, fontFamily: SANS}}>
        <span style={{fontSize: 34, fontWeight: 800, letterSpacing: '0.14em', color: ACCENT}}>MITO {n}</span>
        <span style={{fontSize: 30, fontWeight: 500, color: 'rgba(255,255,255,0.75)'}}>de 5</span>
      </div>
    </div>
  );
};

/* Sello FALSO / VERDADERO: entra grande y se queda como insignia arriba */
const Verdict: React.FC<{ok: boolean; hold?: number}> = ({ok, hold = 22}) => {
  const fr = useCurrentFrame();
  const col = ok ? GREEN : RED;
  const word = ok ? 'VERDADERO' : 'FALSO';
  const pin = spring({frame: fr, fps: FPS, config: {damping: 12, stiffness: 220, mass: 0.6}});
  const mv = interpolate(fr, [hold, hold + 12], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});
  const big = ok ? 140 : 250;
  const scale = interpolate(pin, [0, 1], [1.7, 1]) * interpolate(mv, [0, 1], [1, 0.36]);
  const y = interpolate(mv, [0, 1], [1010, 170]);
  const flash = interpolate(fr, [0, 2, 10], [0, 0.32, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <>
      <AbsoluteFill style={{background: col, opacity: flash, mixBlendMode: 'screen'}} />
      <AbsoluteFill style={{background: `rgba(0,0,0,${0.35 * (1 - mv)})`}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: y, display: 'flex', justifyContent: 'center', transformOrigin: '50% 0%', transform: `scale(${scale}) rotate(${-4 * (1 - mv)}deg)`, opacity: Math.min(1, pin * 1.5)}}>
        <div style={{fontFamily: SANS, fontWeight: 800, fontSize: big, lineHeight: 1, letterSpacing: '-0.03em', color: col,
          padding: '10px 34px 18px', border: `10px solid ${col}`, borderRadius: 26, background: 'rgba(11,11,12,0.55)', boxShadow: `0 0 70px ${col}55`}}>{word}</div>
      </div>
    </>
  );
};

/* Imagen generada: entrada rápida de cámara, deriva lenta, color natural */
type T = {t: number; pre?: number[]; main: number[]; post?: number[]; serif?: boolean; size?: number};
/* cut: segundo encuadre (acercamiento a otra zona de la imagen) desde el instante t */
type Cut = {t: number; fx: number; fy: number; z?: number};
const ImgScene: React.FC<{from: number; to: number; img: string; fx?: number; fy?: number; dx?: number; texts: T[]; ty?: number; tag?: number; cut?: Cut}> = ({from, to, img, fx: fx0 = 0.5, fy: fy0 = 0.45, dx = 0, texts, ty = 1240, tag, cut}) => {
  const fr0 = useCurrentFrame();
  const cutFr = cut ? f(cut.t) - f(from) : Infinity;
  const second = fr0 >= cutFr;
  const fr = second ? fr0 - cutFr : fr0; // cada encuadre arranca su propio movimiento
  const len = second ? f(to) - f(cut!.t) : Math.min(cutFr, f(to) - f(from));
  const fx = second ? cut!.fx : fx0;
  const fy = second ? cut!.fy : fy0;
  const zb: number = second ? (cut!.z ?? 1.45) : 1.08;
  const sp = spring({frame: fr, fps: FPS, config: {damping: 200, mass: 0.7}, durationInFrames: second ? 10 : 16});
  const z: number = interpolate(sp, [0, 1], [zb + (second ? 0.12 : 0.22), zb]) + interpolate(fr, [0, Math.max(1, len)], [0, 0.06]);
  const x = second ? interpolate(fr, [0, len], [0, -dx * 0.6]) : interpolate(fr, [0, len], [0, dx], {easing: Easing.inOut(Easing.sin)});
  const op = interpolate(fr0, [0, 3], [0, 1], {extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{background: BG, opacity: op}}>
      <AbsoluteFill style={{transform: `translateX(${x}px) scale(${z})`, transformOrigin: `${fx * 100}% ${fy * 100}%`}}>
        <Img src={staticFile(img)} style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'contrast(1.05) saturate(0.95)'}} />
      </AbsoluteFill>
      <Grain o={0.35} />
      <Vignette a={0.55} />
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0) 22%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.6) 68%, rgba(0,0,0,0.85) 100%)'}} />
      {tag && <MitoTag n={tag} />}
      {texts.map((t, k) => {
        const end = k + 1 < texts.length ? texts[k + 1].t : to;
        return (
          <Sequence key={k} from={f(t.t) - f(from)} durationInFrames={f(end) - f(t.t)} layout="none">
            <Place y={ty} shadow><Stack pre={t.pre} main={t.main} post={t.post} serif={t.serif ?? true} size={t.size ?? 210} from={f(t.t)} /></Place>
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};

/* Tarjeta negra con texto */
const Card: React.FC<{children: React.ReactNode; tag?: number; glow?: string}> = ({children, tag, glow = '50% 50%'}) => (
  <AbsoluteFill style={{background: BG}}>
    <AbsoluteFill style={{background: `radial-gradient(ellipse 70% 55% at ${glow}, ${ACCENT}2e, rgba(0,0,0,0.4))`}} />
    {tag && <MitoTag n={tag} />}
    {children}<Grain o={0.6} />
  </AbsoluteFill>
);
const White: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{background: PAPER}}>{children}<Grain o={0.45} /></AbsoluteFill>
);

/* Lista: palabras grandes que aparecen una debajo de otra */
const ListScene: React.FC<{from: number; pre: number[]; items: number[][]}> = ({from, pre, items}) => (
  <Card>
    <Place y={360}><div style={{maxWidth: 900, textAlign: 'center', lineHeight: 1.2}}>{pre.map((i) => <Wd key={i} i={i} from={from} font="sans" size={46} color="rgba(255,255,255,0.75)" />)}</div></Place>
    {items.map((it, k) => {
      const size = Math.min(190, Math.floor(940 / Math.max(1, txt(it).length * 0.42)));
      return <Place key={k} y={560 + k * 270}><div>{it.map((i) => <Wd key={i} i={i} from={from} font="serif" size={size} color={k % 2 ? ACCENT : '#ffffff'} />)}</div></Place>;
    })}
  </Card>
);

/* Texto sobre la toma a cámara */
const OnCam: React.FC<{from: number; texts: T[]; to: number; verdict?: boolean; ok?: boolean}> = ({from, texts, to, verdict, ok}) => (
  <>
    {verdict !== undefined && verdict && <Verdict ok={!!ok} />}
    {texts.map((t, k) => {
      const end = k + 1 < texts.length ? texts[k + 1].t : to;
      return (
        <Sequence key={k} from={f(t.t) - f(from)} durationInFrames={f(end) - f(t.t)} layout="none">
          <Place y={1230} shadow><Stack pre={t.pre} main={t.main} post={t.post} serif={t.serif ?? true} size={t.size ?? 220} from={f(t.t)} /></Place>
        </Sequence>
      );
    })}
  </>
);

type Sc = {from: number; to: number; el: React.ReactNode};
const SCENES: Sc[] = [
  // Gancho
  {from: 0, to: 3760, el: <OnCam from={0} to={3760} texts={[{t: 0, pre: R(1, 3), main: [4], post: R(5, 9), size: 250}]} />},
  // Mito 1
  {from: 3760, to: 7620, el: <ImgScene from={3760} to={7620} img="img/multitud.png" fy={0.4} tag={1} texts={[{t: 3760, pre: R(10, 17), main: R(18, 21), size: 190}]} />},
  {from: 7620, to: 10500, el: <OnCam from={7620} to={10500} verdict texts={[{t: 8300, pre: [23, 24], main: [25], post: R(26, 29), serif: false, size: 260}]} />},
  {from: 10500, to: 15560, el: <ImgScene from={10500} to={15560} img="img/desinteres.png" fy={0.4} dx={-30} cut={{t: 13560, fx: 0.5, fy: 0.42, z: 1.5}} texts={[{t: 10500, pre: R(30, 34), main: [35]}, {t: 13560, pre: R(41, 44), main: R(45, 47)}]} />},
  // Mito 2: tres tarjetas
  {from: 15560, to: 17540, el: <Card tag={2}><Place y={820}><Stack pre={R(48, 51)} main={R(52, 53)} serif size={220} from={f(15560)} /></Place></Card>},
  {from: 17540, to: 19700, el: <Card tag={2} glow="30% 70%"><Place y={820}><Stack pre={[54]} main={[55]} post={R(56, 61)} serif size={280} mainColor={ACCENT} from={f(17540)} /></Place></Card>},
  {from: 19700, to: 21580, el: <Card tag={2} glow="70% 35%"><Place y={820}><Stack main={[62]} post={R(63, 66)} serif size={270} mainColor={ACCENT} from={f(19700)} /></Place></Card>},
  {from: 21580, to: 24660, el: <OnCam from={21580} to={24660} verdict ok texts={[{t: 22220, pre: R(68, 77), main: [78, 79]}]} />},
  {from: 24660, to: 29920, el: <ImgScene from={24660} to={29920} img="img/agotada.png" fx={0.4} fy={0.35} cut={{t: 26160, fx: 0.62, fy: 0.3, z: 1.55}} texts={[{t: 24660, pre: R(80, 82), main: [83]}, {t: 26160, pre: R(84, 92), main: [93], post: [94, 95]}]} />},
  {from: 29920, to: 33660, el: <ImgScene from={29920} to={33660} img="img/equipo.png" fy={0.4} dx={25} texts={[{t: 29920, pre: R(96, 99), main: R(100, 102), size: 190}]} />},
  {from: 33660, to: 36620, el: <OnCam from={33660} to={36620} texts={[{t: 33660, pre: R(106, 111), main: [112, 113]}]} />},
  // Mito 3
  {from: 36620, to: 41280, el: <ImgScene from={36620} to={41280} img="img/descuentos.png" fy={0.6} tag={3} cut={{t: 38680, fx: 0.55, fy: 0.6, z: 1.6}} texts={[{t: 36620, pre: [114], main: [115], post: R(116, 127)}]} />},
  {from: 41280, to: 48600, el: <OnCam from={41280} to={48600} verdict texts={[{t: 41940, pre: R(129, 139), main: [140]}, {t: 46320, pre: R(141, 143), main: R(144, 146)}, {t: 47420, pre: R(147, 151), main: [152]}]} />},
  {from: 48600, to: 53540, el: <ImgScene from={48600} to={53540} img="img/oferta.png" fx={0.6} fy={0.45} dx={-25} cut={{t: 50960, fx: 0.62, fy: 0.42, z: 1.55}} texts={[{t: 48600, pre: R(153, 163), main: [164]}]} />},
  {from: 53540, to: 57280, el: (
    <White>
      <Place y={520}><Stack main={[165]} serif size={130} color="#8a5a33" from={f(53540)} /></Place>
      <Place y={860}><Stack pre={R(166, 167)} main={R(168, 170)} serif size={200} color={INK} small="#55565c" from={f(53540)} /></Place>
      <Place y={1230}><Stack pre={R(171, 173)} main={[174]} post={R(175, 177)} serif size={200} color={INK} mainColor="#c2561a" small="#55565c" from={f(53540)} /></Place>
    </White>)},
  // Mito 4
  {from: 57280, to: 62680, el: <ImgScene from={57280} to={62680} img="img/tienda.png" fx={0.5} fy={0.45} tag={4} cut={{t: 59740, fx: 0.44, fy: 0.52, z: 1.55}} texts={[{t: 57280, pre: [178], main: R(179, 180), post: R(181, 192)}]} />},
  {from: 62680, to: 68700, el: <OnCam from={62680} to={68700} verdict ok texts={[{t: 63340, pre: R(194, 197), main: R(198, 199), post: R(200, 212), size: 200}]} />},
  {from: 68700, to: 73740, el: <ImgScene from={68700} to={73740} img="img/centro.png" fx={0.35} fy={0.45} dx={20} cut={{t: 71960, fx: 0.47, fy: 0.4, z: 1.6}} texts={[{t: 68700, pre: R(213, 215), main: [216], post: R(217, 223)}, {t: 71960, pre: R(224, 228), main: R(229, 231), size: 180}]} />},
  // Mito 5
  {from: 73740, to: 80400, el: <ImgScene from={73740} to={80400} img="img/horas.png" fx={0.5} fy={0.45} tag={5} cut={{t: 77240, fx: 0.5, fy: 0.22, z: 1.6}} texts={[{t: 73740, pre: R(232, 241), main: R(242, 244), size: 180}, {t: 78160, pre: R(245, 248), main: R(249, 250)}]} />},
  {from: 80400, to: 84900, el: <OnCam from={80400} to={84900} verdict texts={[{t: 81060, pre: R(252, 256), main: R(257, 258), post: R(259, 264)}]} />},
  {from: 84900, to: 88520, el: <ListScene from={f(84900)} pre={R(265, 270)} items={[[271, 272], [273]]} />},
  {from: 88520, to: 96400, el: <OnCam from={88520} to={96400} texts={[{t: 88520, pre: R(274, 278), main: [279], size: 230}, {t: 90940, pre: R(280, 284), main: R(285, 286)}, {t: 93780, pre: R(289, 290), main: [291], post: R(292, 297)}]} />},
  // Cierre
  {from: 96400, to: 100733, el: <OnCam from={96400} to={100733} texts={[{t: 96400, pre: R(298, 303), main: [304], post: R(305, 307), size: 250}, {t: 99660, pre: R(308, 311), main: [312], size: 210}]} />},
];

/* ---------- Cámara en las tomas a cámara: corte seco cada ~3 s ---------- */
// [inicio, fin, palabra con zoom rápido]; los cortes caen en el inicio de palabra más cercano a cada 3 s
const AROLL: [number, number, number][] = [
  [0, 3760, 4], [7620, 10500, 25], [21580, 24660, 79], [33660, 36620, 112], [41280, 48600, 140],
  [62680, 68700, 198], [80400, 84900, 257], [88520, 96400, 291], [96400, 100800, 304],
];
type Shot = {a: number; b: number; close: boolean; punch?: number};
const SHOTS: Shot[] = (() => {
  const out: Shot[] = [];
  let close = false;
  for (const [a, b, punch] of AROLL) {
    let t = a;
    close = false; // cada bloque arranca abierto (el sello y el texto se leen mejor)
    while (b - t > 4200) {
      const cands = W.map((w) => w.s).filter((s) => s >= t + 2200 && s <= t + 3800 && b - s >= 1800);
      if (!cands.length) break;
      const s = cands.reduce((x, y) => (Math.abs(y - t - 3000) < Math.abs(x - t - 3000) ? y : x));
      out.push({a: t, b: s, close});
      close = !close;
      t = s;
    }
    out.push({a: t, b, close});
    for (const sh of out) if (sh.a >= a && sh.b <= b && W[punch].s >= sh.a && W[punch].s < sh.b) sh.punch = punch;
  }
  return out;
})();
const ArollCam: React.FC<{children: React.ReactNode}> = ({children}) => {
  const fr = useCurrentFrame();
  const ms = (fr / FPS) * 1000;
  const c = SHOTS.find((k) => ms >= k.a && ms < k.b) ?? SHOTS[0];
  const t = interpolate(ms, [c.a, c.b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.sin)});
  let z = c.close ? 1.3 + 0.04 * t : 1.0 + 0.05 * t;
  if (c.punch !== undefined) {
    z *= 1 + (c.close ? 0.04 : 0.08) * spring({frame: fr - ws(c.punch), fps: FPS, config: {damping: 18, stiffness: 260, mass: 0.6}});
  }
  const s = fr / FPS;
  const x = 5 * Math.sin(s * 0.8) + 2.5 * Math.sin(s * 2.3 + 1.3);
  const y = 4 * Math.sin(s * 1.1 + 0.6) + 2 * Math.sin(s * 2.9);
  const rot = 0.18 * Math.sin(s * 0.6 + 0.4);
  return <AbsoluteFill style={{transform: `translate(${x}px, ${y}px) rotate(${rot}deg) scale(${z})`, transformOrigin: c.close ? '50% 26%' : '50% 30%'}}>{children}</AbsoluteFill>;
};

/* ---------- Audio ---------- */
const P = getInputProps() as any;
const MUS = Number(P.MUS ?? 1.8);
const SFX = Number(P.SFX ?? 0.3); // FALSO / VERDADERO
const WH = Number(P.WH ?? 0.14); // whoosh al entrar cada imagen
const FALSOS = [7620, 41280, 80400];
const VERDADEROS = [21580, 62680];
// [instante, cuadros de anticipación]: sin anticipación donde la voz sigue hasta el corte
const IMGS: [number, number][] = [[3760, 8], [10500, 8], [24660, 8], [29920, 8], [36620, 8], [48600, 8], [57280, 8], [68700, 3]];
const TAPS = [272, 273];
const voiceAt = (ms: number) => W.some((w) => ms >= w.s - 250 && ms <= w.e + 300); // la música solo sube en pausas largas
// ducking suave: promedio de 13 cuadros para que la música no "salte"
const duck = (fr: number) => {
  let acc = 0;
  for (let k = -6; k <= 6; k++) acc += voiceAt(((fr + k) / FPS) * 1000) ? 0.028 : 0.06;
  return (acc / 13) * MUS;
};

export const Reel: React.FC = () => {
  return (
    <AbsoluteFill style={{backgroundColor: '#000'}}>
      <ArollCam>
        <AbsoluteFill style={{filter: 'contrast(1.03) saturate(0.98)'}}>
          <OffthreadVideo src={staticFile('aroll.mp4')} muted={!!P.muteVoice} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
        </AbsoluteFill>
      </ArollCam>
      <Vignette a={0.3} />
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0) 50%, rgba(0,0,0,0.4) 68%, rgba(0,0,0,0.25) 100%)'}} />

      {SCENES.map((s, k) => (
        <Sequence key={k} from={f(s.from)} durationInFrames={f(s.to) - f(s.from)}>{s.el}</Sequence>
      ))}

      <Audio src={staticFile('music.wav')} volume={(fr) => duck(fr)} />
      {FALSOS.map((t) => <Sequence key={`x${t}`} from={f(t) - 3} durationInFrames={20}><Audio src={staticFile('wrong.wav')} volume={SFX} /></Sequence>)}
      {VERDADEROS.map((t) => <Sequence key={`o${t}`} from={f(t) - 3} durationInFrames={30}><Audio src={staticFile('correct.wav')} volume={SFX} /></Sequence>)}
      {IMGS.map(([t, pre]) => <Sequence key={`w${t}`} from={Math.max(0, f(t) - pre)} durationInFrames={24}><Audio src={staticFile('air.wav')} volume={WH} /></Sequence>)}
      {TAPS.map((i) => <Sequence key={`t${i}`} from={ws(i)} durationInFrames={10}><Audio src={staticFile('tap.wav')} volume={0.02} /></Sequence>)}
    </AbsoluteFill>
  );
};
