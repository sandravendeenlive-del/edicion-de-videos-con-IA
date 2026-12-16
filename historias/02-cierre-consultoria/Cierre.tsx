import React from 'react';
import {AbsoluteFill, OffthreadVideo, Audio, Sequence, staticFile, useCurrentFrame, spring, interpolate, delayRender, continueRender} from 'remotion';

/* Historia de cierre "Empresas": Consultorías Live Manager + botón de WhatsApp (zona para el sticker de enlace de IG) */
if (typeof document !== 'undefined' && !document.getElementById('cierre-fonts')) {
  const st = document.createElement('style');
  st.id = 'cierre-fonts';
  st.textContent = [['P', 900, 'poppins-900'], ['P', 700, 'poppins-700'], ['C', 700, 'caveat-700']]
    .map(([fam, w, file]) => `@font-face{font-family:'${fam}';font-weight:${w};font-display:block;src:url(${staticFile('fonts/' + file + '.woff2')}) format('woff2');}`).join('');
  document.head.appendChild(st);
  const h = delayRender('cierre-fonts');
  Promise.all(['900 40px P', '700 40px P', '700 40px C'].map((x) => document.fonts.load(x, 'áéíóúñ¿?')))
    .then(() => continueRender(h)).catch(() => continueRender(h));
}

export const CIERRE_DURATION = 449; // 14.97 s
const FPS = 30;
const YEL = '#F6DF83', CREAM = '#FFFBF0', BROWN = '#3B2A1E', WA = '#25D366', WA_D = '#128C4B';
const useT = () => useCurrentFrame() / FPS;
const pop = (t: number, at: number, d = 11) => (t < at ? 0 : spring({frame: (t - at) * FPS, fps: FPS, config: {damping: d, stiffness: 170, mass: 0.6}}));
const ease = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: (x) => 1 - Math.pow(1 - x, 3)});

const WaIcon: React.FC<{s: number}> = ({s}) => (
  <svg width={s} height={s} viewBox="0 0 48 48">
    <path d="M24 5C13.5 5 5 13.3 5 23.6c0 3.6 1 6.9 2.8 9.8L5.2 43l10-2.6c2.7 1.5 5.8 2.3 8.8 2.3 10.5 0 19-8.4 19-18.7S34.5 5 24 5z" fill="#fff" />
    <path d="M24 8.4c-8.6 0-15.6 6.8-15.6 15.2 0 3.2 1 6.2 2.8 8.7l-1.7 6.2 6.5-1.7c2.4 1.4 5.1 2.1 8 2.1 8.6 0 15.6-6.8 15.6-15.3S32.6 8.4 24 8.4z" fill={WA} />
    <path d="M18.6 15.2c-.4-.9-.8-.9-1.2-.9h-1c-.4 0-.9.1-1.4.7-.5.5-1.8 1.8-1.8 4.3s1.9 5 2.1 5.3c.3.4 3.6 5.6 8.9 7.7 4.4 1.7 5.3 1.4 6.2 1.3 1-.1 3.1-1.2 3.5-2.4.4-1.2.4-2.2.3-2.4-.1-.2-.5-.4-1-.6l-3.4-1.6c-.5-.2-.8-.3-1.2.2-.4.5-1.3 1.6-1.6 2-.3.3-.6.4-1.1.1-.5-.3-2.2-.8-4.1-2.5-1.5-1.3-2.5-3-2.8-3.5-.3-.5 0-.8.2-1 .2-.2.5-.6.8-.9.3-.3.3-.5.5-.9.2-.4.1-.7 0-.9l-1.9-4z" fill="#fff" />
  </svg>
);

export const Cierre: React.FC = () => {
  const t = useT();
  const veil = ease(t, 0, 0.5);
  const q = pop(t, 0.35), l1 = pop(t, 0.75), cta = ease(t, 1.5, 1.9);
  const btn = pop(t, 1.9, 9);
  const pulse = t > 2.6 ? 1 + 0.035 * Math.sin((t - 2.6) * 2 * Math.PI * 0.9) : 1;
  const ring = t > 2.4 ? ((t - 2.4) % 1.6) / 1.6 : -1;
  const shine = t > 2.8 ? ((t - 2.8) % 2.4) / 2.4 : -1;
  const arrowB = Math.sin(t * 2 * Math.PI * 1.1) * 8;
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <OffthreadVideo src={staticFile('cierre.mp4')} muted />
      <AbsoluteFill style={{opacity: veil, background: 'linear-gradient(180deg,rgba(25,16,10,0) 52%,rgba(25,16,10,.5) 62%,rgba(25,16,10,.6) 80%,rgba(25,16,10,.42) 100%)'}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 1150, textAlign: 'center'}}>
        <div style={{fontFamily: 'C', fontWeight: 700, fontSize: 64, color: CREAM, textShadow: '0 4px 22px rgba(0,0,0,.6)', opacity: Math.min(1, q), transform: `translateY(${(1 - q) * 30}px)`}}>
          ¿Quieres que tu <span style={{color: YEL}}>empresa</span> venda en vivo?
        </div>
        <div style={{marginTop: 26, fontFamily: 'P', fontWeight: 700, fontSize: 30, letterSpacing: 5, color: CREAM, textShadow: '0 3px 14px rgba(0,0,0,.6)', opacity: cta * Math.min(1, l1)}}>
          ESCRÍBEME AQUÍ
          <svg viewBox="0 0 40 52" style={{display: 'block', margin: '8px auto 0', width: 34, height: 44, transform: `translateY(${arrowB}px)`}}>
            <path d="M20 4V44M6 31l14 14 14-14" fill="none" stroke={YEL} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
      {/* botón WhatsApp */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 1405, display: 'flex', justifyContent: 'center'}}>
        <div style={{position: 'relative', transform: `scale(${btn * pulse})`, opacity: Math.min(1, btn * 1.5)}}>
          {ring >= 0 && (
            <div style={{position: 'absolute', inset: 0, borderRadius: 60, border: `4px solid ${WA}`, transform: `scale(${1 + ring * 0.22}, ${1 + ring * 0.6})`, opacity: 1 - ring}} />
          )}
          <div style={{position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', gap: 20, padding: '20px 40px 20px 24px', borderRadius: 60,
            background: `linear-gradient(180deg, #2EE374 0%, ${WA} 55%, #1EBE5A 100%)`, boxShadow: `0 14px 36px rgba(0,0,0,.38), inset 0 -6px 0 ${WA_D}55, inset 0 2px 0 rgba(255,255,255,.35)`}}>
            <WaIcon s={74} />
            <div style={{textAlign: 'left', lineHeight: 1}}>
              <div style={{fontFamily: 'P', fontWeight: 700, fontSize: 24, letterSpacing: 3, color: '#EFFFF4', marginBottom: 6}}>CONSULTORÍAS</div>
              <div style={{fontFamily: 'P', fontWeight: 900, fontSize: 48, letterSpacing: -0.5, color: '#fff', textShadow: `0 2px 0 ${WA_D}`}}>
                <span style={{display: 'inline-block', width: 18, height: 18, borderRadius: 9, background: '#FE2C55', marginRight: 12, position: 'relative', top: -6, boxShadow: `0 0 0 ${5 + 3 * Math.sin(t * 8)}px rgba(254,44,85,.35)`}} />
                Live Manager
              </div>
            </div>
            {shine >= 0 && (
              <div style={{position: 'absolute', top: -20, bottom: -20, width: 90, left: `${-20 + shine * 140}%`, transform: 'skewX(-20deg)', background: 'linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,.45),rgba(255,255,255,0))'}} />
            )}
          </div>
        </div>
      </div>
      <Sequence from={Math.round(0.35 * FPS)}><Audio src={staticFile('pop_l.wav')} volume={0.5} /></Sequence>
      <Sequence from={Math.round(1.9 * FPS)}><Audio src={staticFile('pop_l.wav')} volume={0.7} /></Sequence>
    </AbsoluteFill>
  );
};
