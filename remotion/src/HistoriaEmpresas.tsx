import React from 'react';
import {AbsoluteFill, OffthreadVideo, staticFile, useCurrentFrame, useVideoConfig, spring, interpolate, delayRender, continueRender} from 'remotion';

if (typeof document !== 'undefined' && !document.getElementById('brand-fonts')) {
  const st = document.createElement('style');
  st.id = 'brand-fonts';
  st.textContent = [['Poppins', 800, 'poppins-800'], ['Poppins', 900, 'poppins-900'], ['Caveat', 700, 'caveat-700']]
    .map(([fam, w, file]) => `@font-face{font-family:'${fam}';font-weight:${w};font-display:block;src:url(${staticFile('fonts/' + file + '.woff2')}) format('woff2');}`).join('');
  document.head.appendChild(st);
  const h = delayRender('brand-fonts');
  Promise.all(['900 40px Poppins', '800 40px Poppins', '700 40px Caveat'].map((x) => document.fonts.load(x)))
    .then(() => continueRender(h)).catch(() => continueRender(h));
}

export const HISTORIA_DURATION = 569;
const YELLOW = '#F6DF83', CAFE = '#3B2A1E', MARFIL = '#FFFBF0';
// cortes de escena del video (s) → pulso de las etiquetas al ritmo de los cortes
const CUTS = [0.47, 1.1, 1.63, 2.2, 3.07, 3.8, 4.47, 5.07, 5.7, 6.3, 7.1, 8.1, 8.57, 9.37, 10.43, 11.3, 12.07, 13.13, 14.17, 15.27, 16.37, 17.77];

const useIn = (at: number, damping = 11) => {
  const f = useCurrentFrame(), {fps} = useVideoConfig();
  return spring({frame: f - at, fps, config: {damping, stiffness: 170, mass: 0.7}});
};

const beat = (f: number, fps: number) => {
  let b = 0;
  for (const c of CUTS) { const d = f - c * fps; if (d >= 0 && d < 8) b = Math.max(b, 1 - d / 8); }
  return b;
};

const Word: React.FC<{at: number; children: React.ReactNode}> = ({at, children}) => {
  const p = useIn(at, 14);
  return <span style={{display: 'inline-block', opacity: Math.min(1, p * 1.4), transform: `translateY(${(1 - p) * 40}px)`}}>{children}</span>;
};

const Pill: React.FC<{at: number; rot: number; phase: number; children: React.ReactNode}> = ({at, rot, phase, children}) => {
  const f = useCurrentFrame(), {fps} = useVideoConfig();
  const p = useIn(at, 9);
  const bob = Math.sin((f + phase) / 22) * 3;
  const pulse = 1 + beat(f, fps) * 0.06;
  return (
    <span style={{display: 'inline-block', marginLeft: 14, background: YELLOW, color: CAFE, padding: '8px 30px 18px', borderRadius: 26,
      boxShadow: '0 14px 34px rgba(0,0,0,.32), inset 0 -6px 0 rgba(59,42,30,.10)',
      transform: `translateY(${bob}px) rotate(${rot * p}deg) scale(${p * pulse})`, textShadow: 'none'}}>{children}</span>
  );
};

export const HistoriaEmpresas: React.FC = () => {
  const f = useCurrentFrame(), {fps} = useVideoConfig();
  const veil = interpolate(f, [0, 12], [0, 1], {extrapolateRight: 'clamp'});
  const dot = 1 + 0.35 * Math.max(0, Math.sin(f / 5));
  const sc = interpolate(f, [34, 52], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const ul = interpolate(f, [48, 62], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const line: React.CSSProperties = {fontFamily: 'Poppins', fontWeight: 900, fontSize: 80, lineHeight: 1, letterSpacing: -2, color: '#fff',
    textShadow: '0 3px 0 rgba(0,0,0,.15), 0 8px 30px rgba(0,0,0,.55)'};
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <OffthreadVideo src={staticFile('historia1.mp4')} muted />
      <AbsoluteFill style={{opacity: veil, background: 'linear-gradient(180deg, rgba(25,16,10,.62) 0%, rgba(25,16,10,.40) 22%, rgba(25,16,10,0) 42%)'}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 240, textAlign: 'center'}}>
        <div style={line}><Word at={3}>Estas</Word><Pill at={10} rot={-3} phase={0}>empresas</Pill></div>
        <div style={{...line, marginTop: 26}}>
          <Word at={18}>ya</Word> <Word at={21}>venden</Word>
          <Pill at={27} rot={2.5} phase={30}>
            <span style={{display: 'inline-block', width: 28, height: 28, borderRadius: '50%', background: '#FE2C55', marginRight: 16, position: 'relative', top: -10,
              boxShadow: `0 0 0 ${8 * dot}px rgba(254,44,85,${0.35 - 0.2 * (dot - 1)})`}} />en vivo
          </Pill>
        </div>
        <div style={{display: 'inline-block', position: 'relative', marginTop: 8}}>
          <div style={{fontFamily: 'Caveat', fontWeight: 700, fontSize: 128, color: MARFIL, textShadow: '0 6px 28px rgba(0,0,0,.65)',
            clipPath: `inset(-30% ${(1 - sc) * 100}% -30% -5%)`}}>conmigo</div>
          <svg viewBox="0 0 360 30" style={{position: 'absolute', left: -10, right: -10, bottom: 6, width: 'calc(100% + 20px)', height: 30}} preserveAspectRatio="none">
            <path d="M6 20 C 110 6, 250 6, 354 15" fill="none" stroke={YELLOW} strokeWidth={8} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ul} />
          </svg>
        </div>
      </div>
    </AbsoluteFill>
  );
};
