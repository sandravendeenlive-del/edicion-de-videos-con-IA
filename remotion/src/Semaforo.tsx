import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, spring, interpolate, delayRender, continueRender} from 'remotion';

/* Historia normativas: "el semáforo de TU CUENTA" animado (versión premium fondo oscuro) */
if (typeof document !== 'undefined' && !document.getElementById('sema-fonts')) {
  const st = document.createElement('style');
  st.id = 'sema-fonts';
  st.textContent = [['P', 900, 'poppins-900'], ['P', 800, 'poppins-800'], ['P', 700, 'poppins-700'], ['M', 500, 'montserrat-500'], ['M', 600, 'montserrat-600'], ['C', 700, 'caveat-700']]
    .map(([fam, w, file]) => `@font-face{font-family:'${fam}';font-weight:${w};font-display:block;src:url(${staticFile('fonts/' + file + '.woff2')}) format('woff2');}`).join('');
  document.head.appendChild(st);
  const h = delayRender('sema-fonts');
  Promise.all(['900 40px P', '800 40px P', '700 40px P', '500 40px M', '600 40px M', '700 40px C'].map((x) => document.fonts.load(x, 'áéíóúñ¿?')))
    .then(() => continueRender(h)).catch(() => continueRender(h));
}

export const SEMAFORO_DURATION = 360; // 12 s
const FPS = 30;
const YEL = '#F6DF83', CREAM = '#FFF8E6', BG = '#0E0B09';
const useT = () => useCurrentFrame() / FPS;
const pop = (t: number, at: number, d = 12) => (t < at ? 0 : spring({frame: (t - at) * FPS, fps: FPS, config: {damping: d, stiffness: 160, mass: 0.6}}));
const ease = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: (x) => 1 - Math.pow(1 - x, 3)});

const LIGHTS = [
  {c: '#2BE06C', glow: 'rgba(43,224,108,', grad: 'radial-gradient(circle at 40% 35%,#B6FFC9,#2BE06C 40%,#119C44 75%,#0A6A2D)', t: 'VERDE', s: 'CUENTA SANA', at: 1.5,
    items: [<>Sin infracciones activas</>, <>LIVE, regalos y Para Ti <b>funcionando</b></>, <>Vendes y creces sin freno</>], icon: 'check'},
  {c: '#FFC83A', glow: 'rgba(255,200,58,', grad: 'radial-gradient(circle at 40% 35%,#FFF4B8,#FFC83A 40%,#E39A07 75%,#A86C00)', t: 'AMARILLO', s: 'ADVERTENCIA', at: 3.9,
    items: [<>Infracciones activas <b>(duran 90 días)</b></>, <>Fuera de Para Ti: menos alcance</>, <>LIVE o funciones limitadas un tiempo</>], icon: 'warn'},
  {c: '#FF3D63', glow: 'rgba(255,61,99,', grad: 'radial-gradient(circle at 40% 35%,#FFC2CC,#FF3D63 40%,#D4103A 75%,#8E0A25)', t: 'ROJO', s: 'RIESGO DE BLOQUEO', at: 6.3,
    items: [<>Infracciones acumuladas o falta grave</>, <>Te quitan el LIVE <b>o la cuenta</b></>, <>Abrir otra para evadir <b>también es infracción</b></>], icon: 'x'},
];
const CARD_TOP = 590, CARD_H = 284, CARD_GAP = 46;

const Icon: React.FC<{k: string}> = ({k}) => (
  <svg width={32} height={32} viewBox="0 0 24 24">
    {k === 'check' && <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke={BG} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" />}
    {k === 'warn' && <><path d="M12 5v9" stroke={BG} strokeWidth={3.4} strokeLinecap="round" /><circle cx={12} cy={19} r={2} fill={BG} /></>}
    {k === 'x' && <path d="M6 6l12 12M18 6L6 18" stroke={BG} strokeWidth={3.4} strokeLinecap="round" />}
  </svg>
);

export const Semaforo: React.FC = () => {
  const t = useT();
  const badge = pop(t, 0.1), h1 = ease(t, 0.3, 0.8), big = pop(t, 0.55, 10);
  const pole = ease(t, 0.8, 1.35);
  const shineX = interpolate(t, [1.0, 1.8], [-30, 130], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const foot = pop(t, 8.6, 11);
  const all = t > 8.6 ? 1 : 0;
  return (
    <AbsoluteFill style={{background: BG, color: CREAM, overflow: 'hidden'}}>
      {/* resplandores de color que se encienden con cada luz */}
      {LIGHTS.map((L, i) => {
        const on = ease(t, L.at, L.at + 0.5);
        return <AbsoluteFill key={'g' + i} style={{opacity: on, background: `radial-gradient(600px 520px at 18% ${37 + i * 20}%, ${L.glow}.22), transparent 70%)`}} />;
      })}
      <AbsoluteFill style={{background: 'radial-gradient(900px 600px at 70% 8%, rgba(246,223,131,.10), transparent 70%)'}} />
      <AbsoluteFill style={{backgroundImage: 'radial-gradient(rgba(255,248,230,.05) 2px, transparent 2.5px)', backgroundSize: '40px 40px', backgroundPosition: `0 ${-t * 12}px`}} />

      {/* título */}
      <div style={{position: 'absolute', top: 140, left: 0, right: 0, textAlign: 'center'}}>
        <div style={{display: 'inline-flex', alignItems: 'center', gap: 14, fontFamily: 'P', fontWeight: 700, fontSize: 26, letterSpacing: 6, color: YEL, border: '2px solid rgba(246,223,131,.4)', borderRadius: 40, padding: '10px 28px', transform: `scale(${badge})`}}>
          <i style={{width: 14, height: 14, borderRadius: 7, background: '#FE2C55', boxShadow: `0 0 0 ${4 + 3 * Math.abs(Math.sin(t * 4))}px rgba(254,44,85,.3)`}} />NORMATIVAS DE TIKTOK
        </div>
        <div style={{fontFamily: 'C', fontWeight: 700, fontSize: 100, lineHeight: 1, marginTop: 26, opacity: h1, transform: `translateY(${(1 - h1) * 24}px)`}}>el semáforo de</div>
        <div style={{position: 'relative', display: 'inline-block', marginTop: 4, transform: `scale(${big})`}}>
          <div style={{fontFamily: 'P', fontWeight: 900, fontSize: 110, lineHeight: 0.95, letterSpacing: -2, background: 'linear-gradient(180deg,#FFF3B8,#F6DF83 50%,#E2B84E)', WebkitBackgroundClip: 'text', color: 'transparent', filter: 'drop-shadow(0 8px 24px rgba(246,223,131,.25))'}}>TU CUENTA</div>
          <div style={{position: 'absolute', inset: 0, fontFamily: 'P', fontWeight: 900, fontSize: 110, lineHeight: 0.95, letterSpacing: -2,
            background: `linear-gradient(100deg, transparent ${shineX - 12}%, rgba(255,255,255,.9) ${shineX}%, transparent ${shineX + 12}%)`, WebkitBackgroundClip: 'text', color: 'transparent'}}>TU CUENTA</div>
        </div>
      </div>

      {/* semáforo */}
      <div style={{position: 'absolute', top: CARD_TOP, left: 64, width: 216, transform: `translateX(${(1 - pole) * -360}px)`, opacity: pole}}>
        <div style={{position: 'absolute', left: 93, width: 30, top: 940, height: 60, background: '#231c18', borderRadius: '0 0 6px 6px'}} />
        <div style={{background: 'linear-gradient(90deg,#1b1613,#2c2420 45%,#16120f)', borderRadius: 108, padding: '62px 28px', display: 'flex', flexDirection: 'column', gap: 170,
          boxShadow: '0 30px 70px rgba(0,0,0,.7), inset 0 0 0 3px #3d332d, inset 0 2px 0 rgba(255,255,255,.08)'}}>
          {LIGHTS.map((L, i) => {
            const on = ease(t, L.at, L.at + 0.25);
            const flick = t > L.at && t < L.at + 0.25 ? (Math.floor(t * 30) % 2 ? 0.6 : 1) : 1;
            const breathe = 0.85 + 0.15 * Math.sin((t - L.at) * 3 + i);
            const wave = all ? 0.75 + 0.25 * Math.max(0, Math.sin((t - 8.6) * 4 - i * 1.4)) : 1;
            return (
              <div key={i} style={{position: 'relative', width: 160, height: 160}}>
                <div style={{position: 'absolute', inset: 0, borderRadius: 80, background: 'radial-gradient(circle at 40% 35%, #3a322d, #1a1512 70%)', boxShadow: 'inset 0 6px 14px rgba(0,0,0,.6)'}} />
                <div style={{position: 'absolute', inset: 0, borderRadius: 80, background: L.grad, opacity: on * flick * wave,
                  boxShadow: `0 0 30px ${L.c}, 0 0 ${70 + 30 * breathe}px ${L.glow}.6)`, transform: `scale(${1 + 0.06 * pop(t, L.at, 7) - 0.06 * Math.min(1, pop(t, L.at, 7))})`}} />
                <div style={{position: 'absolute', left: 30, top: 20, width: 54, height: 30, borderRadius: '50%', background: 'rgba(255,255,255,.45)', transform: 'rotate(-25deg)', opacity: 0.25 + 0.75 * on}} />
              </div>
            );
          })}
        </div>
      </div>

      {/* tarjetas */}
      {LIGHTS.map((L, i) => {
        const p = pop(t, L.at + 0.1, 13);
        if (p <= 0) return null;
        return (
          <div key={'c' + i} style={{position: 'absolute', left: 318, right: 64, top: CARD_TOP + i * (CARD_H + CARD_GAP), height: CARD_H, borderRadius: 30, padding: '26px 30px',
            background: 'linear-gradient(135deg, rgba(255,255,255,.09), rgba(255,255,255,.03))', border: `2px solid ${L.c}8C`,
            boxShadow: `0 0 40px ${L.c}2E, inset 0 1px 0 rgba(255,255,255,.12)`, transform: `translateX(${(1 - p) * 700}px)`, opacity: Math.min(1, p * 1.4)}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
              <div style={{width: 58, height: 58, borderRadius: 29, background: L.c, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 6px 18px ${L.c}73`, transform: `scale(${pop(t, L.at + 0.35, 8)})`}}><Icon k={L.icon} /></div>
              <div>
                <div style={{fontFamily: 'P', fontWeight: 900, fontSize: 46, lineHeight: 1, color: L.c}}>{L.t}</div>
                <div style={{fontFamily: 'P', fontWeight: 700, fontSize: 22, letterSpacing: 3, color: 'rgba(255,248,230,.75)', marginTop: 4}}>{L.s}</div>
              </div>
            </div>
            <div style={{marginTop: 16}}>
              {L.items.map((it, k) => {
                const q = ease(t, L.at + 0.5 + k * 0.28, L.at + 0.85 + k * 0.28);
                return (
                  <div key={k} style={{position: 'relative', fontFamily: 'M', fontWeight: 500, fontSize: 25, lineHeight: 1.3, paddingLeft: 26, marginTop: 6, opacity: q, transform: `translateX(${(1 - q) * 30}px)`}}>
                    <span style={{position: 'absolute', left: 2, top: 12, width: 10, height: 10, borderRadius: 5, background: L.c}} />
                    <span className="sema-li">{it}</span>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
      <style>{'.sema-li b{font-family:M;font-weight:600;color:#fff}'}</style>

      {/* pie */}
      <div style={{position: 'absolute', left: 64, right: 64, top: 1610, display: 'flex', alignItems: 'center', gap: 22, background: YEL, color: '#2A1E16', borderRadius: 26, padding: '22px 28px',
        boxShadow: '0 18px 40px rgba(0,0,0,.45)', transform: `translateY(${(1 - foot) * 300}px) scale(${0.9 + 0.1 * foot})`, opacity: Math.min(1, foot * 1.5)}}>
        <div style={{flex: 'none', width: 62, height: 62, borderRadius: 18, background: '#2A1E16', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `rotate(${t > 9.2 ? Math.sin((t - 9.2) * 14) * 10 * Math.max(0, 1 - (t - 9.2) / 0.8) : 0}deg)`}}>
          <svg width={34} height={34} viewBox="0 0 24 24"><rect x={6} y={2.5} width={12} height={19} rx={3} fill="none" stroke={YEL} strokeWidth={2.2} /><circle cx={12} cy={18} r={1.2} fill={YEL} /></svg>
        </div>
        <div>
          <div style={{fontFamily: 'P', fontWeight: 900, fontSize: 26, lineHeight: 1.15}}>¿En qué color está tu cuenta?</div>
          <div style={{fontFamily: 'M', fontWeight: 600, fontSize: 23, marginTop: 4}}>Perfil → ☰ → TikTok Studio → Comprobación de cuenta</div>
        </div>
      </div>

      {/* sonidos: solo pops */}
      {[0.55, ...LIGHTS.map((L) => L.at), 8.6].map((s, i) => (
        <Sequence key={'a' + i} from={Math.round(s * FPS)}><Audio src={staticFile('pop_l.wav')} volume={i === 0 ? 0.45 : 0.6} /></Sequence>
      ))}
    </AbsoluteFill>
  );
};
