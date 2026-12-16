import React from 'react';
import {AbsoluteFill, Img, Audio, Sequence, staticFile, useCurrentFrame, spring, interpolate, delayRender, continueRender} from 'remotion';

/* Historia "Consultorías Live Manager": capturas de Sandra haciendo live en su tienda (polaroids que se apilan) + botón de WhatsApp */
if (typeof document !== 'undefined' && !document.getElementById('hlive-fonts')) {
  const st = document.createElement('style');
  st.id = 'hlive-fonts';
  st.textContent = [['P', 900, 'poppins-900'], ['P', 700, 'poppins-700'], ['C', 700, 'caveat-700']]
    .map(([fam, w, file]) => `@font-face{font-family:'${fam}';font-weight:${w};font-display:block;src:url(${staticFile('fonts/' + file + '.woff2')}) format('woff2');}`).join('');
  document.head.appendChild(st);
  const h = delayRender('hlive-fonts');
  Promise.all(['900 40px P', '700 40px P', '700 40px C'].map((x) => document.fonts.load(x, 'áéíóúñ¿?')))
    .then(() => continueRender(h)).catch(() => continueRender(h));
}

export const HLIVE_DURATION = 450; // 15 s
const FPS = 30;
const YEL = '#F6DF83', CREAM = '#FFF8E6', BROWN = '#3B2A1E', RED = '#FE2C55', WA = '#25D366', WA_D = '#128C4B';
const useT = () => useCurrentFrame() / FPS;
const pop = (t: number, at: number, d = 11) => (t < at ? 0 : spring({frame: (t - at) * FPS, fps: FPS, config: {damping: d, stiffness: 150, mass: 0.7}}));

const SHOTS = [1, 2, 3, 4, 5, 6].map((i) => `live/full${i}.jpg`);
const T0 = 0.3, HOLD = 1.95, MOVE = 0.5, STEP = HOLD + MOVE;
const PW = 560, PH = Math.round(PW * 2306 / 1125); // pantalla del celular
const io = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const slideIdx = (t: number) => {
  if (t < T0) return 0;
  const j = Math.floor((t - T0) / STEP), loc = t - T0 - j * STEP;
  return Math.min(SHOTS.length - 1, j + io(Math.min(1, Math.max(0, (loc - HOLD) / MOVE))));
};

const WaIcon: React.FC<{s: number}> = ({s}) => (
  <svg width={s} height={s} viewBox="0 0 48 48">
    <path d="M24 5C13.5 5 5 13.3 5 23.6c0 3.6 1 6.9 2.8 9.8L5.2 43l10-2.6c2.7 1.5 5.8 2.3 8.8 2.3 10.5 0 19-8.4 19-18.7S34.5 5 24 5z" fill="#fff" />
    <path d="M24 8.4c-8.6 0-15.6 6.8-15.6 15.2 0 3.2 1 6.2 2.8 8.7l-1.7 6.2 6.5-1.7c2.4 1.4 5.1 2.1 8 2.1 8.6 0 15.6-6.8 15.6-15.3S32.6 8.4 24 8.4z" fill={WA} />
    <path d="M18.6 15.2c-.4-.9-.8-.9-1.2-.9h-1c-.4 0-.9.1-1.4.7-.5.5-1.8 1.8-1.8 4.3s1.9 5 2.1 5.3c.3.4 3.6 5.6 8.9 7.7 4.4 1.7 5.3 1.4 6.2 1.3 1-.1 3.1-1.2 3.5-2.4.4-1.2.4-2.2.3-2.4-.1-.2-.5-.4-1-.6l-3.4-1.6c-.5-.2-.8-.3-1.2.2-.4.5-1.3 1.6-1.6 2-.3.3-.6.4-1.1.1-.5-.3-2.2-.8-4.1-2.5-1.5-1.3-2.5-3-2.8-3.5-.3-.5 0-.8.2-1 .2-.2.5-.6.8-.9.3-.3.3-.5.5-.9.2-.4.1-.7 0-.9l-1.9-4z" fill="#fff" />
  </svg>
);

const Phone: React.FC<{src: string; pos: number; enter: number}> = ({src, pos, enter}) => {
  const ap = Math.abs(pos);
  if (ap > 1.9) return null;
  const sc = (1 - 0.22 * Math.min(1, ap)) * (0.6 + 0.4 * enter);
  return (
    <div style={{position: 'absolute', left: 540 - PW / 2 - 14, top: 300, width: PW + 28, height: PH + 28, borderRadius: 62, background: '#1b1512', padding: 14,
      boxShadow: '0 30px 60px rgba(59,42,30,.35), 0 6px 14px rgba(59,42,30,.2), inset 0 0 0 2px #3a302b',
      transform: `translateX(${pos * 400}px) translateY(${(1 - enter) * 1200}px) scale(${sc}) rotate(${pos * 6}deg)`, zIndex: 100 - Math.round(ap * 10),
      opacity: Math.min(1, (1.9 - ap) * 2), filter: `brightness(${1 - 0.12 * Math.min(1, ap)})`}}>
      <div style={{width: PW, height: PH, borderRadius: 50, overflow: 'hidden'}}>
        <Img src={staticFile(src)} style={{width: '100%', height: '100%', display: 'block'}} />
      </div>
    </div>
  );
};

export const HistoriaLive: React.FC = () => {
  const t = useT();
  const t1 = pop(t, 0.05), t2 = pop(t, 0.35, 9);
  const btn = pop(t, 1.6, 9);
  const pulse = t > 2.4 ? 1 + 0.035 * Math.sin((t - 2.4) * 2 * Math.PI * 0.9) : 1;
  const ring = t > 2.2 ? ((t - 2.2) % 1.6) / 1.6 : -1;
  const shine = t > 2.6 ? ((t - 2.6) % 2.4) / 2.4 : -1;
  const idx = slideIdx(t), enter = pop(t, 0.15, 14);
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse 90% 60% at 50% 45%, #FFFDF5 0%, ${CREAM} 55%, #F9E9B8 100%)`}}>
      {/* puntitos decorativos */}
      <AbsoluteFill style={{backgroundImage: 'radial-gradient(rgba(59,42,30,.07) 2.5px, transparent 3px)', backgroundSize: '44px 44px', opacity: 0.8}} />
      {/* título */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 70, textAlign: 'center'}}>
        <div style={{fontFamily: 'C', fontWeight: 700, fontSize: 92, lineHeight: 1, color: BROWN, opacity: Math.min(1, t1), transform: `translateY(${(1 - t1) * 30}px)`}}>Consultorías</div>
        <div style={{display: 'inline-flex', alignItems: 'center', gap: 18, marginTop: 14, background: BROWN, color: YEL, fontFamily: 'P', fontWeight: 900, fontSize: 56, letterSpacing: 1, padding: '10px 36px 14px 30px', borderRadius: 22,
          transform: `scale(${t2}) rotate(-2deg)`, boxShadow: '0 14px 30px rgba(59,42,30,.25)'}}>
          <span style={{width: 26, height: 26, borderRadius: 13, background: RED, boxShadow: `0 0 0 ${6 + 3 * Math.sin(t * 8)}px rgba(254,44,85,.3)`}} />
          LIVE MANAGER
        </div>
      </div>
      <AbsoluteFill>{SHOTS.map((src, k) => <Phone key={src} src={src} pos={k - idx} enter={enter} />)}</AbsoluteFill>
      {/* botón WhatsApp (aquí va el sticker de enlace) */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 1525, display: 'flex', justifyContent: 'center'}}>
        <div style={{position: 'relative', transform: `scale(${btn * pulse})`, opacity: Math.min(1, btn * 1.5)}}>
          {ring >= 0 && <div style={{position: 'absolute', inset: 0, borderRadius: 60, border: `4px solid ${WA}`, transform: `scale(${1 + ring * 0.22}, ${1 + ring * 0.6})`, opacity: 1 - ring}} />}
          <div style={{position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', gap: 18, padding: '18px 44px 18px 22px', borderRadius: 60,
            background: 'linear-gradient(180deg, #2EE374 0%, #25D366 55%, #1EBE5A 100%)', boxShadow: `0 14px 34px rgba(18,140,75,.35), inset 0 -6px 0 ${WA_D}55, inset 0 2px 0 rgba(255,255,255,.35)`}}>
            <WaIcon s={70} />
            <div style={{textAlign: 'left', lineHeight: 1}}>
              <div style={{fontFamily: 'P', fontWeight: 700, fontSize: 24, letterSpacing: 3, color: '#EFFFF4', marginBottom: 6}}>ESCRÍBEME AQUÍ</div>
              <div style={{fontFamily: 'P', fontWeight: 900, fontSize: 44, color: '#fff', textShadow: `0 2px 0 ${WA_D}`}}>por WhatsApp</div>
            </div>
            {shine >= 0 && <div style={{position: 'absolute', top: -20, bottom: -20, width: 90, left: `${-20 + shine * 140}%`, transform: 'skewX(-20deg)', background: 'linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,.45),rgba(255,255,255,0))'}} />}
          </div>
        </div>
      </div>
      {SHOTS.slice(1).map((src, j) => <Sequence key={'s' + src} from={Math.round((T0 + j * STEP + HOLD + 0.3) * FPS)}><Audio src={staticFile('pop_l.wav')} volume={0.5} /></Sequence>)}
      <Sequence from={Math.round(1.6 * FPS)}><Audio src={staticFile('pop_l.wav')} volume={0.45} /></Sequence>
    </AbsoluteFill>
  );
};
