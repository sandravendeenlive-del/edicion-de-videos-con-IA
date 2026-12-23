import React from 'react';
import {AbsoluteFill, OffthreadVideo, staticFile, useCurrentFrame, spring, interpolate, delayRender, continueRender} from 'remotion';

/* Reel heladería: "Mis 3 helados favoritos" — títulos grandes en rosado. */
if (typeof document !== 'undefined' && !document.getElementById('hel-fonts')) {
  const st = document.createElement('style'); st.id = 'hel-fonts';
  st.textContent = [['P', 'normal', 800, 'poppins-800'], ['P', 'normal', 900, 'poppins-900'], ['P', 'italic', 800, 'poppins-800i']]
    .map(([fam, sty, w, file]) => `@font-face{font-family:'${fam}';font-style:${sty};font-weight:${w};font-display:block;src:url(${staticFile('fonts/' + file + '.woff2')}) format('woff2');}`).join('');
  document.head.appendChild(st);
  const h = delayRender('hel-fonts');
  Promise.all(['800 40px P', '900 40px P', 'italic 800 40px P'].map((x) => document.fonts.load(x, 'ÁÉÍÓÚÑ¿?¡'))).then(() => continueRender(h)).catch(() => continueRender(h));
}

export const HELADOS_DURATION = 1065; // 35.5 s
const FPS = 30, PINK = '#FF3E9A', DEEP = '#C4126A', SOFT = '#FFD3E8';
const pop = (t: number, at: number, d = 11) => (t < at ? 0 : spring({frame: (t - at) * FPS, fps: FPS, config: {damping: d, stiffness: 170, mass: 0.6}}));
const ease = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
const big = (size: number): React.CSSProperties => ({fontFamily: 'P', fontWeight: 900, fontSize: size, lineHeight: 0.95, color: '#fff', letterSpacing: -1,
  WebkitTextStroke: `${Math.round(size / 18)}px ${DEEP}`, paintOrder: 'stroke fill', textShadow: `0 ${Math.round(size / 11)}px 0 ${DEEP}, 0 ${Math.round(size / 7)}px 30px rgba(120,0,60,.35)`});

const Pill: React.FC<{children: React.ReactNode; p: number; bg?: string; color?: string; size?: number}> = ({children, p, bg = '#fff', color = PINK, size = 44}) => (
  <div style={{display: 'inline-block', background: bg, color, fontFamily: 'P', fontWeight: 800, fontSize: size, padding: '14px 34px', borderRadius: 60, boxShadow: `0 8px 0 ${DEEP}, 0 14px 30px rgba(120,0,60,.3)`,
    transform: `scale(${p}) rotate(${(1 - p) * -6}deg)`, opacity: Math.min(1, p * 2)}}>{children}</div>
);

const Flavor: React.FC<{t: number; a: number; b: number; n: string; name: React.ReactNode; tag: string; size?: number}> = ({t, a, b, n, name, tag, size = 150}) => {
  if (t < a || t > b) return null;
  const out = 1 - ease(t, b - 0.25, b);
  const pn = pop(t, a), pt = pop(t, a + 0.15, 12), pg = pop(t, a + 0.7, 12);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1210, textAlign: 'center', opacity: out}}>
      <div style={{display: 'inline-flex', width: 130, height: 130, borderRadius: 65, background: PINK, border: '8px solid #fff', boxShadow: `0 8px 0 ${DEEP}`, alignItems: 'center', justifyContent: 'center',
        fontFamily: 'P', fontWeight: 900, fontSize: 82, color: '#fff', transform: `scale(${pn}) rotate(${(1 - pn) * 90}deg)`}}>{n}</div>
      <div style={{...big(size), marginTop: 6, transform: `scale(${0.6 + 0.4 * pt})`, opacity: Math.min(1, pt * 2)}}>{name}</div>
      <div style={{marginTop: 34}}><Pill p={pg}>{tag}</Pill></div>
    </div>
  );
};

export const Helados: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const i1 = pop(t, 0.2), i2 = pop(t, 0.45), i3 = pop(t, 2.2, 12), iOut = 1 - ease(t, 4.2, 4.45);
  const c1 = pop(t, 26.8), c2 = pop(t, 28.6, 12), c3 = pop(t, 30.6, 12);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <OffthreadVideo src={staticFile('helados.mp4')} muted />
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(255,62,154,0) 58%, rgba(255,62,154,.18) 80%, rgba(196,18,106,.28) 100%)'}} />

      {t < 4.45 && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 70, textAlign: 'center', opacity: iOut}}>
          <div style={{...big(104), transform: `scale(${i1})`}}>MIS <span style={{fontSize: 160, color: SOFT}}>3</span></div>
          <div style={{...big(92), marginTop: 4, transform: `scale(${0.5 + 0.5 * i2})`, opacity: Math.min(1, i2 * 2)}}>HELADOS<br />FAVORITOS</div>
          <div style={{marginTop: 22}}><Pill p={i3} size={38}>¡el último es el más pedido! 🍦</Pill></div>
        </div>
      )}

      <Flavor t={t} a={4.55} b={12.25} n="1" name={<>MORA<br /><span style={{fontSize: 104}}>CON LECHE</span></>} tag="acidita y cremosa 💜" />
      <Flavor t={t} a={12.35} b={20.5} n="2" name="SALPICÓN" size={140} tag="frutal con lechecita 🍓" />
      <Flavor t={t} a={20.6} b={26.7} n="3" name="OREO" size={190} tag="⭐ el más pedido" />

      {t >= 26.75 && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 1180, textAlign: 'center'}}>
          <div style={{...big(112), transform: `scale(${c1})`}}>¿CUÁL ES TU<br />FAVORITO?</div>
          <div style={{marginTop: 34}}><Pill p={c2} size={40}>¡tenemos muchísimos sabores más!</Pill></div>
          <div style={{marginTop: 30}}><Pill p={c3} bg={PINK} color="#fff" size={48}>Visítanos o escríbenos 💌</Pill></div>
        </div>
      )}
    </AbsoluteFill>
  );
};
