import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame, spring, interpolate, delayRender, continueRender} from 'remotion';

/* Historia normativas: "Caso real — así se pierde una cuenta" (estilo editorial claro, distinto al oscuro). Sin sonido. */
if (typeof document !== 'undefined' && !document.getElementById('blq-fonts')) {
  const st = document.createElement('style');
  st.id = 'blq-fonts';
  st.textContent = [['M', 'normal', 500, 'montserrat-500'], ['M', 'normal', 600, 'montserrat-600'], ['M', 'normal', 700, 'montserrat-700'],
    ['PF', 'italic', 500, 'playfair-500i'], ['PF', 'italic', 600, 'playfair-600i'], ['PF', 'normal', 500, 'playfair-500']]
    .map(([fam, sty, w, file]) => `@font-face{font-family:'${fam}';font-style:${sty};font-weight:${w};font-display:block;src:url(${staticFile('fonts/' + file + '.woff2')}) format('woff2');}`).join('');
  document.head.appendChild(st);
  const h = delayRender('blq-fonts');
  Promise.all(['500 40px M', '600 40px M', '700 40px M', 'italic 500 40px PF', 'italic 600 40px PF', '500 40px PF'].map((x) => document.fonts.load(x, 'áéíóúñ¿?')))
    .then(() => continueRender(h)).catch(() => continueRender(h));
}

export const BLOQUEO_DURATION = 900; // 30 s (más despacio para leer)
const FPS = 30;
const PAPER = '#F6F3EC', INK = '#16120F', MUTED = '#6E655D', RED = '#E0243F', LINE = '#D9D2C6', GREEN = '#1E9E55';
const useT = () => useCurrentFrame() / FPS;
const pop = (t: number, at: number, d = 14) => (t < at ? 0 : spring({frame: (t - at) * FPS, fps: FPS, config: {damping: d, stiffness: 150, mass: 0.7}}));
const ease = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: (x) => 1 - Math.pow(1 - x, 3)});
const vis = (t: number, a: number, b: number) => Math.min(ease(t, a, a + 0.35), 1 - ease(t, b - 0.35, b));

const S1 = [0, 9], S2 = [9, 21], S3 = [21, 30];
const PW = 500, SCALE = PW / 591;

const STEPS = [
  {n: '01', t: 'Te cortan un LIVE', d: <>Motivo: <b>bienes y servicios regulados</b>.<br />Réplicas, alcohol, suplementos o rifas.</>, c: '#E39A07'},
  {n: '02', t: 'Intentas saltarte la sanción', d: <>Abres otra cuenta, usas otro celular<br />o vuelves a transmitir lo mismo.</>, c: '#E0603A'},
  {n: '03', t: 'Bloqueo permanente', d: <>TikTok lo detecta como <b>elusión</b><br />y cierra la cuenta para siempre.</>, c: RED},
];

export const Bloqueo: React.FC = () => {
  const t = useT();
  const v1 = vis(t, S1[0], S1[1]), v2 = vis(t, S2[0], S2[1]), v3 = ease(t, S3[0], S3[0] + 0.4);
  const phone = pop(t, 0.5, 16);
  const ring = ease(t, 2.0, 2.6);
  return (
    <AbsoluteFill style={{background: PAPER, color: INK, overflow: 'hidden'}}>
      {/* textura sutil */}
      <AbsoluteFill style={{backgroundImage: `linear-gradient(${LINE}55 1px, transparent 1px), linear-gradient(90deg, ${LINE}55 1px, transparent 1px)`, backgroundSize: '60px 60px', opacity: 0.5}} />

      {/* cabecera fija */}
      <div style={{position: 'absolute', top: 130, left: 90, right: 90}}>
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', opacity: ease(t, 0.05, 0.4)}}>
          <div style={{fontFamily: 'M', fontWeight: 700, fontSize: 24, letterSpacing: 6, color: RED}}>● CASO REAL</div>
          <div style={{fontFamily: 'M', fontWeight: 600, fontSize: 22, letterSpacing: 4, color: MUTED}}>NORMATIVAS DE TIKTOK</div>
        </div>
        <div style={{height: 2, background: INK, marginTop: 18, transformOrigin: 'left', transform: `scaleX(${ease(t, 0.1, 0.8)})`}} />
        <div style={{marginTop: 34, opacity: ease(t, 0.25, 0.7), transform: `translateY(${(1 - ease(t, 0.25, 0.7)) * 24}px)`}}>
          <div style={{fontFamily: 'PF', fontStyle: 'italic', fontWeight: 500, fontSize: 84, lineHeight: 1}}>Así se pierde</div>
          <div style={{fontFamily: 'M', fontWeight: 700, fontSize: 86, lineHeight: 1.05, letterSpacing: -2}}>una cuenta<span style={{color: RED}}>.</span></div>
        </div>
      </div>

      {/* 1: la captura */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 520, opacity: v1}}>
        <div style={{position: 'absolute', left: 90, top: 0, width: PW + 24, borderRadius: 60, background: INK, padding: 12, boxShadow: '0 40px 80px rgba(22,18,15,.25)',
          transform: `translateY(${(1 - phone) * 900}px) rotate(${-2 * phone}deg)`}}>
          <div style={{position: 'relative', width: PW, height: Math.round(1280 * SCALE), borderRadius: 48, overflow: 'hidden'}}>
            <Img src={staticFile('bloqueo.jpg')} style={{width: '100%', height: '100%', display: 'block'}} />
            <div style={{position: 'absolute', left: 140 * SCALE, top: 508 * SCALE, width: 215 * SCALE, height: 36 * SCALE, border: `4px solid ${RED}`, borderRadius: 10, opacity: ring, transform: `scale(${1.3 - 0.3 * ring})`}} />
          </div>
        </div>
        {/* nota al margen */}
        <div style={{position: 'absolute', left: 640, top: 330, width: 360, opacity: ease(t, 3.0, 3.6), transform: `translateX(${(1 - ease(t, 3.0, 3.6)) * 40}px)`}}>
          <svg width={120} height={70} viewBox="0 0 120 70" style={{marginLeft: -40}}><path d="M115 50 C 80 60, 40 50, 8 18" fill="none" stroke={RED} strokeWidth={4} strokeLinecap="round" /><path d="M8 18 l4 18 M8 18 l18 2" stroke={RED} strokeWidth={4} strokeLinecap="round" /></svg>
          <div style={{fontFamily: 'M', fontWeight: 700, fontSize: 24, letterSpacing: 4, color: RED}}>"INFRACCIÓN POR ELUSIÓN"</div>
          <div style={{fontFamily: 'PF', fontStyle: 'italic', fontWeight: 500, fontSize: 46, lineHeight: 1.1, marginTop: 12}}>¿y eso qué significa?</div>
          <div style={{fontFamily: 'M', fontWeight: 500, fontSize: 28, lineHeight: 1.35, color: MUTED, marginTop: 14, opacity: ease(t, 4.6, 5.2)}}>Que intentaron saltarse una sanción anterior.</div>
        </div>
      </div>

      {/* 2: la línea de tiempo */}
      <div style={{position: 'absolute', left: 90, right: 90, top: 640, opacity: v2}}>
        <div style={{fontFamily: 'M', fontWeight: 700, fontSize: 24, letterSpacing: 6, color: MUTED}}>CÓMO PASA, PASO A PASO</div>
        <div style={{position: 'relative', marginTop: 40}}>
          <div style={{position: 'absolute', left: 43, top: 40, width: 3, height: 470, background: LINE}} />
          <div style={{position: 'absolute', left: 43, top: 40, width: 3, height: 470 * ease(t, S2[0] + 0.5, S2[0] + 7.5), background: INK}} />
          {STEPS.map((s, i) => {
            const at = S2[0] + 0.5 + i * 3.5;
            const p = pop(t, at, 15);
            return (
              <div key={s.n} style={{position: 'relative', display: 'flex', gap: 36, marginTop: i ? 70 : 0, opacity: Math.min(1, p * 1.4), transform: `translateY(${(1 - p) * 40}px)`}}>
                <div style={{flex: 'none', width: 90, height: 90, borderRadius: 45, background: i === 2 ? RED : PAPER, border: `3px solid ${i === 2 ? RED : INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: 'M', fontWeight: 700, fontSize: 32, color: i === 2 ? '#fff' : INK}}>{s.n}</div>
                <div style={{paddingTop: 4}}>
                  <div style={{fontFamily: 'M', fontWeight: 700, fontSize: 44, lineHeight: 1.1, color: i === 2 ? RED : INK}}>{s.t}</div>
                  <div className="blq-d" style={{fontFamily: 'M', fontWeight: 500, fontSize: 30, lineHeight: 1.4, color: MUTED, marginTop: 10}}>{s.d}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <style>{`.blq-d b{font-weight:700;color:${INK}}`}</style>

      {/* 3: qué hacer */}
      <div style={{position: 'absolute', left: 90, right: 90, top: 640, opacity: v3}}>
        <div style={{fontFamily: 'M', fontWeight: 700, fontSize: 24, letterSpacing: 6, color: MUTED}}>SI TE CORTAN UN LIVE</div>
        {[{ok: false, txt: <>No abras otra cuenta para seguir vendiendo</>}, {ok: true, txt: <>Apela desde la notificación y <b>corrige el motivo</b></>}].map((r, i) => {
          const p = pop(t, S3[0] + 0.5 + i * 1.6, 15);
          return (
            <div key={i} style={{display: 'flex', alignItems: 'center', gap: 28, marginTop: 40, paddingBottom: 36, borderBottom: `2px solid ${LINE}`, opacity: Math.min(1, p * 1.4), transform: `translateX(${(1 - p) * 60}px)`}}>
              <div style={{flex: 'none', width: 76, height: 76, borderRadius: 38, background: r.ok ? GREEN : RED, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                <svg width={36} height={36} viewBox="0 0 24 24">{r.ok ? <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#fff" strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" /> : <path d="M6 6l12 12M18 6L6 18" stroke="#fff" strokeWidth={3.2} strokeLinecap="round" />}</svg>
              </div>
              <div className="blq-d" style={{fontFamily: 'M', fontWeight: 500, fontSize: 38, lineHeight: 1.3, color: INK}}>{r.txt}</div>
            </div>
          );
        })}
        <div style={{marginTop: 90, opacity: ease(t, S3[0] + 4.0, S3[0] + 4.6), transform: `translateY(${(1 - ease(t, S3[0] + 4.0, S3[0] + 4.6)) * 30}px)`}}>
          <div style={{fontFamily: 'PF', fontStyle: 'italic', fontWeight: 500, fontSize: 64, lineHeight: 1.1}}>¿Tu cuenta está en riesgo?</div>
          <div style={{display: 'inline-flex', alignItems: 'center', gap: 18, marginTop: 30, background: INK, color: PAPER, fontFamily: 'M', fontWeight: 700, fontSize: 34, letterSpacing: 1, padding: '24px 40px', borderRadius: 60}}>
            Escríbeme y la revisamos
            <svg width={30} height={30} viewBox="0 0 24 24" style={{transform: `translateX(${Math.sin(t * 6) * 5}px)`}}><path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke={PAPER} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" /></svg>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
