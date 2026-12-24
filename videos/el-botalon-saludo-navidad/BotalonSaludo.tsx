import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame, interpolate, spring} from 'remotion';
import {Snow, Lights, Firework, FW} from './Botalon';

/* Saludo navideño de El Botalón a sus clientes (video 9:16) y tarjeta fija (BotalonTarjeta). */
const FPS = 30;
export const SALUDO_DURATION = 19 * FPS;
const RED = '#E3121B';
const ease = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
const pop = (t: number, at: number) => (t < at ? 0 : spring({frame: (t - at) * FPS, fps: FPS, config: {damping: 12, stiffness: 150, mass: 0.7}}));
const sh = '0 3px 18px rgba(0,0,0,.6)';
const serif = (size: number): React.CSSProperties => ({fontFamily: 'PF', fontStyle: 'italic', fontWeight: 500, fontSize: size, lineHeight: 1.2, color: '#fff', textShadow: sh});
const bold = (size: number, color = '#fff'): React.CSSProperties => ({fontFamily: 'M', fontWeight: 700, fontSize: size, lineHeight: 1.12, color, textShadow: sh});
const script = (size: number): React.CSSProperties => ({fontFamily: 'GV', fontSize: size, lineHeight: 1.05, color: '#fff', textShadow: `0 0 26px ${RED}, 0 4px 14px rgba(0,0,0,.6)`});

const FIRE: FW[] = [
  {at: 0.9, x: 230, y: 300, c: ['#FF3B3B', '#FFD34D', '#FFFFFF']},
  {at: 1.6, x: 850, y: 260, c: ['#FFD34D', '#FF3B3B', '#FFE9A8']},
  {at: 14.4, x: 220, y: 260, c: ['#FFFFFF', '#FF3B3B', '#FFD34D']},
  {at: 15.1, x: 860, y: 300, c: ['#FF3B3B', '#FFFFFF', '#2BD46B']},
  {at: 15.9, x: 540, y: 170, c: ['#FFD34D', '#FF3B3B', '#FFFFFF']},
  {at: 17.0, x: 200, y: 1650, c: ['#FF3B3B', '#FFD34D', '#FFFFFF']},
  {at: 17.6, x: 880, y: 1620, c: ['#FFFFFF', '#FF3B3B', '#FFD34D']},
];

// escena con entrada y salida suaves
const Scene: React.FC<{t: number; a: number; b: number; children: (p: (d: number) => number) => React.ReactNode}> = ({t, a, b, children}) => {
  if (t < a - 0.1 || t > b + 0.1) return null;
  const out = 1 - ease(t, b - 0.45, b);
  const p = (d: number) => ease(t, a + d, a + d + 0.55);
  return <div style={{position: 'absolute', left: 0, right: 0, top: 820, textAlign: 'center', opacity: out}}>{children(p)}</div>;
};
const up = (v: number): React.CSSProperties => ({opacity: v, transform: `translateY(${(1 - v) * 24}px)`});

export const BotalonSaludo: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const lg = pop(t, 0.3), lgSmall = ease(t, 2.6, 3.3);
  const f1 = pop(t, 14.2), f2 = ease(t, 15.0, 15.5), f3 = pop(t, 15.5), f4 = ease(t, 16.4, 17.0);
  return (
    <AbsoluteFill style={{background: '#200004'}}>
      <Img src={staticFile('botalon_saludo_bg.png')} style={{width: 1080, height: 1920, transform: `scale(${1.06 + 0.06 * ease(t, 0, 19)})`}} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, rgba(110,0,8,.45) 0%, rgba(30,0,3,.82) 78%)'}} />
      <Lights t={t} />
      {/* logo: grande al inicio y luego arriba */}
      <div style={{position: 'absolute', left: 0, right: 0, top: interpolate(lgSmall, [0, 1], [620, 230]), textAlign: 'center'}}>
        <Img src={staticFile('botalon_logo.png')} style={{width: interpolate(lgSmall, [0, 1], [820, 560]), transform: `scale(${lg})`, filter: 'drop-shadow(0 18px 40px rgba(0,0,0,.5))'}} />
      </div>

      <Scene t={t} a={3.3} b={7.6}>{(p) => (<>
        <div style={{...serif(68), ...up(p(0))}}>Querido cliente:</div>
        <div style={{...bold(62), marginTop: 40, ...up(p(0.5))}}>Gracias por elegirnos</div>
        <div style={{...bold(62), ...up(p(0.8))}}>y por hacernos parte</div>
        <div style={{...bold(62), ...up(p(1.1))}}>de sus <span style={{color: '#FF4A4A'}}>momentos especiales.</span></div>
      </>)}</Scene>

      <Scene t={t} a={7.8} b={11.2}>{(p) => (<>
        <div style={{...serif(64), ...up(p(0))}}>Que esta Navidad</div>
        <div style={{...serif(64), ...up(p(0.3))}}>su mesa se llene de</div>
        <div style={{...bold(84, '#FF4A4A'), marginTop: 26, ...up(p(0.8))}}>amor, unión</div>
        <div style={{...bold(84, '#FF4A4A'), ...up(p(1.0))}}>y alegría</div>
      </>)}</Scene>

      <Scene t={t} a={11.4} b={14.0}>{(p) => (<>
        <div style={{...serif(64), ...up(p(0))}}>y que el <span style={{fontFamily: 'M', fontStyle: 'normal', fontWeight: 700}}>2027</span> llegue con</div>
        <div style={{...bold(76), marginTop: 26, ...up(p(0.4))}}>salud, prosperidad</div>
        <div style={{...bold(76), ...up(p(0.6))}}>y muchas <span style={{color: '#FF4A4A'}}>bendiciones</span></div>
      </>)}</Scene>

      {t >= 14.1 && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 800, textAlign: 'center'}}>
          <div style={{...script(160), transform: `scale(${0.7 + 0.3 * f1})`, opacity: Math.min(1, f1 * 2)}}>Feliz Navidad</div>
          <div style={{...serif(58), marginTop: 10, ...up(f2)}}>y próspero</div>
          <div style={{display: 'inline-block', marginTop: 16, background: RED, color: '#fff', fontFamily: 'M', fontWeight: 700, fontSize: 64, letterSpacing: 6, padding: '16px 44px', borderRadius: 18, boxShadow: '0 14px 34px rgba(0,0,0,.45)', transform: `scale(${f3})`}}>AÑO NUEVO</div>
          <div style={{...serif(52), marginTop: 56, ...up(f4)}}>¡Felices fiestas! Con cariño,</div>
          <div style={{...bold(40), letterSpacing: 4, marginTop: 10, ...up(f4)}}>EL BOTALÓN DE LOS GARCÍA</div>
        </div>
      )}
      {FIRE.map((f, i) => <Firework key={i} t={t} f={f} />)}
      <Snow t={t} n={100} op={1} />
    </AbsoluteFill>
  );
};

/* Tarjeta fija (imagen) con el mensaje completo */
export const BotalonTarjeta: React.FC = () => {
  const t = 15.5; // momento con pólvora abierta
  return (
    <AbsoluteFill style={{background: '#200004'}}>
      <Img src={staticFile('botalon_saludo_bg.png')} style={{width: 1080, height: 1920, transform: 'scale(1.08)'}} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, rgba(110,0,8,.45) 0%, rgba(30,0,3,.84) 78%)'}} />
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: 0.07, mixBlendMode: 'overlay'}}><filter id="gr"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="3" /></filter><rect width="100%" height="100%" filter="url(#gr)" /></svg>
      <Lights t={1.3} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 330, textAlign: 'center'}}>
        <Img src={staticFile('botalon_logo.png')} style={{width: 540, filter: 'drop-shadow(0 18px 40px rgba(0,0,0,.5))'}} />
        <div style={{...script(150), marginTop: 30}}>Feliz Navidad</div>
        <div style={{display: 'inline-block', marginTop: 8, background: RED, color: '#fff', fontFamily: 'M', fontWeight: 700, fontSize: 46, letterSpacing: 5, padding: '12px 34px', borderRadius: 14, boxShadow: '0 12px 30px rgba(0,0,0,.45)'}}>Y PRÓSPERO AÑO NUEVO</div>
        <div style={{...serif(50), marginTop: 60}}>Querido cliente:</div>
        <div style={{...bold(44), lineHeight: 1.35, marginTop: 22, padding: '0 90px', fontWeight: 600}}>
          Gracias por elegirnos y por hacernos parte de sus momentos especiales. Que esta Navidad su mesa se llene de <span style={{color: '#FF4A4A'}}>amor, unión y alegría</span>, y que el 2027 llegue con salud, prosperidad y muchas <span style={{color: '#FF4A4A'}}>bendiciones</span>.
        </div>
        <div style={{...serif(50), marginTop: 50}}>¡Felices fiestas! Con cariño,</div>
        <div style={{...bold(36), letterSpacing: 4, marginTop: 10}}>EL BOTALÓN DE LOS GARCÍA</div>
      </div>
      {[{at: 15.0, x: 170, y: 330, c: ['#FF3B3B', '#FFD34D', '#FFFFFF']}, {at: 15.15, x: 910, y: 1690, c: ['#FFD34D', '#FF3B3B', '#FFFFFF']}].map((f, i) => <Firework key={i} t={t} f={f} />)}
      <Snow t={7} n={90} op={1} />
    </AbsoluteFill>
  );
};
