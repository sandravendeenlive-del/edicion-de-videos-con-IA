import React from 'react';
import {AbsoluteFill, staticFile, useCurrentFrame, spring, interpolate, delayRender, continueRender} from 'remotion';

/* Historia normativas 3: "¿Por qué te cortan un LIVE?" — Bienes y servicios regulados (estilo oscuro del semáforo, sin sonido) */
if (typeof document !== 'undefined' && !document.getElementById('reg-fonts')) {
  const st = document.createElement('style');
  st.id = 'reg-fonts';
  st.textContent = [['P', 900, 'poppins-900'], ['P', 800, 'poppins-800'], ['P', 700, 'poppins-700'], ['M', 500, 'montserrat-500'], ['M', 600, 'montserrat-600'], ['C', 700, 'caveat-700']]
    .map(([fam, w, file]) => `@font-face{font-family:'${fam}';font-weight:${w};font-display:block;src:url(${staticFile('fonts/' + file + '.woff2')}) format('woff2');}`).join('');
  document.head.appendChild(st);
  const h = delayRender('reg-fonts');
  Promise.all(['900 40px P', '800 40px P', '700 40px P', '500 40px M', '600 40px M', '700 40px C'].map((x) => document.fonts.load(x, 'áéíóúñ¿?')))
    .then(() => continueRender(h)).catch(() => continueRender(h));
}

export const REGULADOS_DURATION = 420; // 14 s
const FPS = 30;
const YEL = '#F6DF83', CREAM = '#FFF8E6', BG = '#0E0B09', RED = '#FF3D63', GREEN = '#2BE06C';
const useT = () => useCurrentFrame() / FPS;
const pop = (t: number, at: number, d = 12) => (t < at ? 0 : spring({frame: (t - at) * FPS, fps: FPS, config: {damping: d, stiffness: 170, mass: 0.6}}));
const ease = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: (x) => 1 - Math.pow(1 - x, 3)});
const vis = (t: number, a: number, b: number) => Math.min(ease(t, a, a + 0.3), 1 - ease(t, b - 0.3, b));

const S1 = [0, 4.0], S2 = [4.0, 8.4], S3 = [8.4, 11.6], S4 = [11.6, 14];

const Glass: React.FC<{c: string; style?: React.CSSProperties; children: React.ReactNode}> = ({c, style, children}) => (
  <div style={{borderRadius: 30, background: 'linear-gradient(135deg, rgba(255,255,255,.09), rgba(255,255,255,.03))', border: `2px solid ${c}8C`, boxShadow: `0 0 40px ${c}2E, inset 0 1px 0 rgba(255,255,255,.12)`, ...style}}>{children}</div>
);

const Ban: React.FC<{s: number}> = ({s}) => (
  <svg width={s} height={s} viewBox="0 0 48 48"><circle cx={24} cy={24} r={20} fill="none" stroke="#fff" strokeWidth={5} /><path d="M10 10 L38 38" stroke="#fff" strokeWidth={5} strokeLinecap="round" /></svg>
);
const Check: React.FC = () => (
  <svg width={30} height={30} viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke={BG} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" /></svg>
);

const TRIGGERS = [
  {e: '🏷️', t: 'Réplicas o', b: '"tipo marca"'},
  {e: '🍷', t: 'Alcohol o vape', b: 'a la vista'},
  {e: '💊', t: 'Suplementos o', b: 'medicamentos'},
  {e: '🎟️', t: 'Rifas o cajas', b: 'misteriosas'},
];
const TIPS = [<>Vende <b>originales</b> o tu propia marca</>, <><b>Fondo limpio</b> antes de prender</>, <>Cuida <b>lo que dices</b> en vivo</>];

export const Regulados: React.FC = () => {
  const t = useT();
  const head = pop(t, 0.1);
  const v1 = vis(t, S1[0], S1[1]), v2 = vis(t, S2[0], S2[1]), v3 = vis(t, S3[0], S3[1]), v4 = ease(t, S4[0], S4[0] + 0.3);
  const alert = pop(t, 0.9, 9);
  const shake = t > 1.0 && t < 1.7 ? Math.sin((t - 1.0) * 60) * 14 * (1 - (t - 1.0) / 0.7) : 0;
  const redGlow = ease(t, 0.9, 1.3) * (1 - ease(t, 3.7, 4.0));
  return (
    <AbsoluteFill style={{background: BG, color: CREAM, overflow: 'hidden'}}>
      <AbsoluteFill style={{background: 'radial-gradient(900px 600px at 70% 8%, rgba(246,223,131,.10), transparent 70%)'}} />
      <AbsoluteFill style={{opacity: redGlow, background: 'radial-gradient(700px 600px at 50% 52%, rgba(255,61,99,.28), transparent 70%)'}} />
      <AbsoluteFill style={{opacity: v3, background: 'radial-gradient(700px 600px at 50% 55%, rgba(43,224,108,.16), transparent 70%)'}} />
      <AbsoluteFill style={{backgroundImage: 'radial-gradient(rgba(255,248,230,.05) 2px, transparent 2.5px)', backgroundSize: '40px 40px', backgroundPosition: `0 ${-t * 12}px`}} />

      {/* título fijo */}
      <div style={{position: 'absolute', top: 150, left: 0, right: 0, textAlign: 'center', opacity: Math.min(1, head)}}>
        <div style={{display: 'inline-flex', alignItems: 'center', gap: 14, fontFamily: 'P', fontWeight: 700, fontSize: 26, letterSpacing: 6, color: YEL, border: '2px solid rgba(246,223,131,.4)', borderRadius: 40, padding: '10px 28px', transform: `scale(${head})`}}>
          <i style={{width: 14, height: 14, borderRadius: 7, background: '#FE2C55', boxShadow: `0 0 0 ${4 + 3 * Math.abs(Math.sin(t * 4))}px rgba(254,44,85,.3)`}} />NORMATIVAS DE TIKTOK
        </div>
        <div style={{fontFamily: 'C', fontWeight: 700, fontSize: 92, lineHeight: 1, marginTop: 26, opacity: ease(t, 0.3, 0.7)}}>¿por qué te cortan un</div>
        <div style={{display: 'inline-block', marginTop: 8, fontFamily: 'P', fontWeight: 900, fontSize: 104, lineHeight: 1, letterSpacing: -2, background: 'linear-gradient(180deg,#FFF3B8,#F6DF83 50%,#E2B84E)', WebkitBackgroundClip: 'text', color: 'transparent', transform: `scale(${pop(t, 0.5, 10)})`}}>LIVE?</div>
      </div>

      {/* 1: aviso */}
      <div style={{position: 'absolute', left: 90, right: 90, top: 820, opacity: v1, transform: `translateX(${shake}px) scale(${0.85 + 0.15 * alert})`}}>
        <Glass c={RED} style={{padding: '44px 40px', textAlign: 'center'}}>
          <div style={{width: 110, height: 110, borderRadius: 55, background: RED, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 ${30 + 20 * Math.abs(Math.sin(t * 5))}px ${RED}`}}><Ban s={64} /></div>
          <div style={{fontFamily: 'P', fontWeight: 900, fontSize: 52, marginTop: 26, color: '#fff'}}>LIVE finalizado</div>
          <div style={{fontFamily: 'M', fontWeight: 500, fontSize: 30, marginTop: 10, color: 'rgba(255,248,230,.75)'}}>Infracción de las normas:</div>
          <div style={{display: 'inline-block', marginTop: 18, fontFamily: 'P', fontWeight: 800, fontSize: 38, color: RED, border: `2px solid ${RED}`, borderRadius: 18, padding: '10px 24px', opacity: ease(t, 1.6, 2.0)}}>Bienes y servicios regulados</div>
        </Glass>
      </div>

      {/* 2: qué la activa */}
      <div style={{position: 'absolute', left: 70, right: 70, top: 730, opacity: v2}}>
        <div style={{textAlign: 'center', fontFamily: 'P', fontWeight: 700, fontSize: 30, letterSpacing: 6, color: RED, marginBottom: 30}}>LO QUE LA ACTIVA</div>
        <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 30}}>
          {TRIGGERS.map((g, i) => {
            const p = pop(t, S2[0] + 0.35 + i * 0.45, 11);
            return (
              <div key={i} style={{transform: `scale(${p})`, opacity: Math.min(1, p * 1.5)}}>
                <Glass c={RED} style={{padding: '34px 20px 30px', textAlign: 'center', height: 300}}>
                  <div style={{fontSize: 92, lineHeight: 1}}>{g.e}</div>
                  <div style={{fontFamily: 'M', fontWeight: 500, fontSize: 30, marginTop: 20}}>{g.t}</div>
                  <div style={{fontFamily: 'P', fontWeight: 800, fontSize: 34, color: '#fff'}}>{g.b}</div>
                </Glass>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3: cómo evitarla */}
      <div style={{position: 'absolute', left: 80, right: 80, top: 820, opacity: v3}}>
        <div style={{textAlign: 'center', fontFamily: 'P', fontWeight: 700, fontSize: 30, letterSpacing: 6, color: GREEN, marginBottom: 34}}>CÓMO EVITARLA</div>
        {TIPS.map((tip, i) => {
          const p = pop(t, S3[0] + 0.3 + i * 0.45, 13);
          return (
            <div key={i} style={{marginTop: i ? 26 : 0, transform: `translateX(${(1 - p) * 500}px)`, opacity: Math.min(1, p * 1.4)}}>
              <Glass c={GREEN} style={{display: 'flex', alignItems: 'center', gap: 22, padding: '26px 30px'}}>
                <div style={{flex: 'none', width: 56, height: 56, borderRadius: 28, background: GREEN, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Check /></div>
                <div className="reg-tip" style={{fontFamily: 'M', fontWeight: 500, fontSize: 36, lineHeight: 1.2}}>{tip}</div>
              </Glass>
            </div>
          );
        })}
      </div>
      <style>{'.reg-tip b{font-family:P;font-weight:800;color:#fff}'}</style>

      {/* 4: cierre */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 820, textAlign: 'center', opacity: v4}}>
        <div style={{fontFamily: 'C', fontWeight: 700, fontSize: 84, lineHeight: 1.05, transform: `translateY(${(1 - v4) * 30}px)`}}>¿te cortaron<br />un live?</div>
        <div style={{display: 'inline-block', marginTop: 34, fontFamily: 'P', fontWeight: 900, fontSize: 60, color: '#2A1E16', background: YEL, borderRadius: 24, padding: '10px 40px 16px', transform: `scale(${pop(t, S4[0] + 0.4, 9)}) rotate(-2deg)`, boxShadow: '0 16px 36px rgba(0,0,0,.45)'}}>escríbeme</div>
        <svg viewBox="0 0 40 52" style={{display: 'block', margin: '30px auto 0', width: 44, height: 58, opacity: ease(t, S4[0] + 0.8, S4[0] + 1.1), transform: `translateY(${Math.sin(t * 7) * 8}px)`}}>
          <path d="M20 4V44M6 31l14 14 14-14" fill="none" stroke={YEL} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </AbsoluteFill>
  );
};
