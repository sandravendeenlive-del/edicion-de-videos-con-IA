import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame, Easing} from 'remotion';

/* Reel 7 — "Tener público no basta" (autoridad, solo texto en pantalla).
   Material: live de una importadora de juguetes; número de teléfono difuminado en public/aut.mp4. */

const FPS = 30;
const SANS = 'Inter';
const SERIF = "'Instrument Serif'";
const ACCENT = '#ff8a3d';
const ease = Easing.bezier(0.22, 1, 0.36, 1);

/* Texto: frase pequeña arriba + frase grande; las palabras entran una a una */
const Words: React.FC<{text: string; at: number; size: number; serif?: boolean; color: string; weight?: number}> = ({text, at, size, serif, color, weight = 500}) => {
  const fr = useCurrentFrame();
  return (
    <>
      {text.split(' ').map((w, k) => {
        const p = interpolate(fr, [at + k * 3, at + k * 3 + 5], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});
        return <span key={k} style={{display: 'inline-block', opacity: p, filter: `blur(${(1 - p) * 5}px)`, transform: `translateY(${(1 - p) * 10}px)`,
          fontFamily: serif ? SERIF : SANS, fontSize: size, fontWeight: serif ? 400 : weight, color, marginRight: '0.22em',
          letterSpacing: serif ? '-0.03em' : '-0.02em'}}>{w}</span>;
      })}
    </>
  );
};
const Text: React.FC<{pre?: string; main: string; post?: string; size?: number; y?: number; mainColor?: string}> = ({pre, main, post, size: s0 = 200, y = 1180, mainColor = '#fff'}) => {
  const preN = pre ? pre.split(' ').length : 0;
  const size = Math.min(s0, Math.floor(960 / (main.length * 0.42)));
  return (
    <div style={{position: 'absolute', left: 50, right: 50, top: y, textAlign: 'center', lineHeight: 1, textShadow: '0 2px 30px rgba(0,0,0,0.6)'}}>
      {pre && <div style={{marginBottom: 10, lineHeight: 1.2}}><Words text={pre} at={2} size={48} color="rgba(255,255,255,0.92)" /></div>}
      <div style={{whiteSpace: 'nowrap'}}><Words text={main} at={2 + preN * 3} size={size} serif color={mainColor} /></div>
      {post && <div style={{marginTop: 14, lineHeight: 1.2}}><Words text={post} at={6 + preN * 3} size={44} color="rgba(255,255,255,0.85)" /></div>}
    </div>
  );
};

/* Toma del material: entrada con golpe de cámara y acercamiento lento */
const Shot: React.FC<{from: number; dur: number}> = ({from, dur}) => {
  const fr = useCurrentFrame();
  const sp = spring({frame: fr, fps: FPS, config: {damping: 200, mass: 0.6}, durationInFrames: 10});
  const z = interpolate(sp, [0, 1], [1.12, 1.03]) + interpolate(fr, [0, dur * FPS], [0, 0.05]);
  return (
    <AbsoluteFill style={{transform: `scale(${z})`}}>
      <OffthreadVideo src={staticFile('aut.mp4')} muted startFrom={Math.round(from * FPS)} style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'contrast(1.04) saturate(1.02)'}} />
    </AbsoluteFill>
  );
};
const Shade: React.FC = () => (
  <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0) 25%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.55) 62%, rgba(0,0,0,0.8) 100%)'}} />
);
const Grain: React.FC<{o?: number}> = ({o = 0.3}) => {
  const fr = useCurrentFrame();
  return <Img src={staticFile('grain.png')} style={{position: 'absolute', width: '100%', height: '100%', mixBlendMode: 'overlay', opacity: o,
    transform: `translate(${(fr * 37) % 7 - 3}px, ${(fr * 53) % 7 - 3}px) scale(1.01)`}} />;
};

/* Contador de resultados */
const Counter: React.FC<{a: number; b: number; at: number; len: number; fmt?: (n: number) => string}> = ({a, b, at, len, fmt = (n) => String(Math.round(n))}) => {
  const fr = useCurrentFrame();
  const p = interpolate(fr, [at, at + len], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  return <span>{fmt(a + (b - a) * p)}</span>;
};
const Results: React.FC = () => {
  const fr = useCurrentFrame();
  const op = interpolate(fr, [0, 6], [0, 1], {extrapolateRight: 'clamp'});
  const op2 = interpolate(fr, [40, 48], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const mil = (n: number) => (n < 1000 ? String(Math.round(n)) : (n / 1000).toFixed(1).replace('.', ',') + ' mil');
  return (
    <div style={{position: 'absolute', left: 40, right: 40, top: 1060, textAlign: 'center', textShadow: '0 2px 30px rgba(0,0,0,0.7)'}}>
      <div style={{opacity: op, fontFamily: SANS, fontSize: 48, fontWeight: 500, color: '#fff'}}>En ese live pasaron de</div>
      <div style={{opacity: op, fontFamily: SERIF, fontSize: 230, lineHeight: 1, color: '#fff', letterSpacing: '-0.03em'}}>
        10 <span style={{color: 'rgba(255,255,255,0.6)', fontSize: 150}}>→</span> <span style={{color: ACCENT}}><Counter a={10} b={552} at={4} len={36} /></span>
      </div>
      <div style={{opacity: op, fontFamily: SANS, fontSize: 46, fontWeight: 500, color: 'rgba(255,255,255,0.9)'}}>personas conectadas</div>
      <div style={{opacity: op2, marginTop: 34, fontFamily: SANS, fontSize: 64, fontWeight: 800, color: '#fff'}}>
        + <Counter a={60} b={21100} at={44} len={30} fmt={mil} /> <span style={{fontWeight: 500, fontSize: 48}}>me gusta</span>
      </div>
    </div>
  );
};

/* Plano a plano: [inicio en el material (s), duración (s)] y el texto que lleva */
type S = {src?: number; dur: number; el?: React.ReactNode; card?: boolean};
const SHOTS: S[] = [
  {src: 3.9, dur: 3.0, el: <Text pre="Súper conocidos. Venden un montón" main="al por mayor." />},
  {src: 20.95, dur: 2.4, el: <Text pre="…y nunca habían hecho" main="un live." size={240} />},
  {src: 18.75, dur: 2.1, el: <Text pre="Con ese público, prendes la cámara" main="¿y vendes solo?" />},
  {card: true, dur: 1.2, el: <Text main="Pues no." size={260} y={820} mainColor={ACCENT} />},
  {src: 14.15, dur: 1.75, el: <Text pre="Un live que vende" main="se prepara antes." />},
  {src: 15.95, dur: 2.7, el: <Text pre="Qué productos, en qué orden," main="cómo arrancar." />},
  {src: 1.75, dur: 1.9, el: <Text pre="Capacitamos a quien" main="transmite" size={230} />},
  {src: 9.15, dur: 3.0, el: <Text pre="a mostrar el producto" main="de cerca…" size={230} />},
  {src: 12.45, dur: 1.65},
  {src: 29.85, dur: 2.65},
  {src: 23.5, dur: 2.6},
  {src: 32.6, dur: 1.85},
  {src: 34.5, dur: 2.05, el: <Text pre="Tener público" main="no basta." size={240} />},
  {src: 36.6, dur: 2.45, el: <Text pre="Lo que vende es" main="la estructura." mainColor={ACCENT} />},
];
const starts: number[] = [];
SHOTS.reduce((t, s) => (starts.push(t), t + Math.round(s.dur * FPS)), 0);
export const AUT_DURATION = SHOTS.reduce((t, s) => t + Math.round(s.dur * FPS), 0);
const at = (i: number) => starts[i];
const span = (i: number, j: number) => starts[j] + Math.round(SHOTS[j].dur * FPS) - starts[i];

export const Autoridad: React.FC = () => (
  <AbsoluteFill style={{background: '#000'}}>
    {SHOTS.map((s, k) => (
      <Sequence key={k} from={at(k)} durationInFrames={Math.round(s.dur * FPS)}>
        {s.card ? (
          <AbsoluteFill style={{background: '#0b0b0c'}}>
            <AbsoluteFill style={{background: `radial-gradient(ellipse 70% 55% at 50% 50%, ${ACCENT}33, rgba(0,0,0,0.4))`}} />
          </AbsoluteFill>
        ) : (<><Shot from={s.src!} dur={s.dur} /><Shade /></>)}
        <Grain />
        {s.el}
      </Sequence>
    ))}
    {/* textos que cruzan dos planos */}
    <Sequence from={at(8)} durationInFrames={span(8, 9)}><Text pre="…y a cerrar la venta" main="ahí mismo, en vivo." /></Sequence>
    <Sequence from={at(10)} durationInFrames={span(10, 11)}><Results /></Sequence>

    <Audio src={staticFile('aut_music.wav')} volume={0.9} />
    <Sequence from={at(3) - 4} durationInFrames={24}><Audio src={staticFile('wrong.wav')} volume={0.22} /></Sequence>
    {[0, 4, 6, 10, 12].map((i) => <Sequence key={i} from={Math.max(0, at(i) - 6)} durationInFrames={24}><Audio src={staticFile('air.wav')} volume={0.35} /></Sequence>)}
    <Sequence from={at(10) + 40} durationInFrames={30}><Audio src={staticFile('correct.wav')} volume={0.25} /></Sequence>
  </AbsoluteFill>
);
