import React from 'react';
import {AbsoluteFill, OffthreadVideo, Img, staticFile, useCurrentFrame, interpolate, spring, delayRender, continueRender} from 'remotion';
import {Snow, Lights, Firework, FW} from './Botalon';

/* "En una palabra, ¿cómo definirías este año?": toque navideño (nieve, luces), cada palabra en grande con brillo
   y cierre con Feliz Año Nuevo 2027 y pólvora. Zona segura x 90–910, y 260–1540; no tapa caras; subtítulos sin repetir los textos grandes. */
if (typeof document !== 'undefined' && !document.getElementById('an-fonts')) {
  const st = document.createElement('style'); st.id = 'an-fonts';
  st.textContent = [['P', 'normal', 800, 'poppins-800'], ['P', 'normal', 900, 'poppins-900'], ['PF', 'italic', 600, 'playfair-600i'], ['GV', 'normal', 400, 'greatvibes-400']]
    .map(([fam, sty, w, file]) => `@font-face{font-family:'${fam}';font-style:${sty};font-weight:${w};font-display:block;src:url(${staticFile('fonts/' + file + '.woff2')}) format('woff2');}`).join('');
  document.head.appendChild(st);
  const h = delayRender('an-fonts');
  Promise.all(['800 40px P', '900 40px P', 'italic 600 40px PF', '400 40px GV'].map((x) => document.fonts.load(x, 'ÁÉÍÓÚÑáéíóúñ¿?¡!'))).then(() => continueRender(h)).catch(() => continueRender(h));
}

const FPS = 30, VID = 24.4, END = 6.4;
export const ANONUEVO_DURATION = Math.round((VID + END) * FPS);
const RED = '#E3121B', GOLD = '#FFD36B', CREAM = '#FFF0B3';
const sh = '0 4px 18px rgba(0,0,0,.6), 0 0 3px rgba(0,0,0,.5)';
const ease = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
const pop = (t: number, at: number) => (t < at ? 0 : spring({frame: (t - at) * FPS, fps: FPS, config: {damping: 11, stiffness: 170, mass: 0.6}}));

// [inicio, fin, palabra]
const WORDS: [number, number, string][] = [ // cada palabra termina en el corte de su persona (cortes: 4.77 8.8 10.37 13.67 14.7 16.9 20.3 22.73)
  [3.84, 4.72, 'FELICIDAD'], [6.62, 8.75, 'AMOR'], [9.1, 10.33, 'SUEÑO CUMPLIDO'], [10.4, 11.75, 'GRATITUD'], [12.4, 13.62, 'ESFUERZO'],
  [13.72, 14.65, 'PASIÓN'], [15.24, 16.85, 'AGRADECER'], [18.56, 20.25, 'ÉXITO'], [20.4, 21.6, 'AGRADECIMIENTO'], [21.66, 22.7, 'BENDICIONES'], [23.04, 24.4, 'FELICIDAD'],
];
// subtítulos: solo lo que no está en los textos grandes
const CAPS: [number, number, string][] = [[4.66, 5.8, 'Kevin, ¿tú?'], [11.78, 12.35, 'Señor Leo'], [17.18, 18.5, 'Eduardo, ¿tú?']];
const ZOOM: [number, number][] = [[0, 1.0], [3.8, 1.12], [4.77, 1.0], [6.6, 1.14], [8.8, 1.0], [10.37, 1.06], [12.35, 1.14], [13.67, 1.0], [14.7, 1.04], [15.2, 1.14], [16.9, 1.0], [18.5, 1.14], [20.3, 1.04], [21.6, 1.14], [22.73, 1.0], [23.0, 1.16]];
const FIRE: FW[] = [
  {at: VID + 0.5, x: 250, y: 420, c: ['#FF3B3B', '#FFD34D', '#FFFFFF']},
  {at: VID + 1.3, x: 830, y: 380, c: ['#FFD34D', '#FF3B3B', '#FFE9A8']},
  {at: VID + 2.3, x: 540, y: 330, c: ['#FFFFFF', '#FFD34D', '#2BD46B']},
  {at: VID + 3.4, x: 220, y: 1560, c: ['#FFD34D', '#FFFFFF', '#FF3B3B']},
  {at: VID + 4.1, x: 860, y: 1520, c: ['#FF3B3B', '#FFFFFF', '#FFD34D']},
];

export const AnoNuevo: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const zi = ZOOM.filter(([a]) => t >= a).length - 1;
  const zs = ZOOM[zi][1] + 0.01 * (t - ZOOM[zi][0]);
  const word = WORDS.find(([a, b]) => t >= a && t <= b);
  const cap = CAPS.find(([a, b]) => t >= a && t <= b);
  const e = t - VID, fin = ease(t, VID - 0.4, VID + 0.2);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {t < VID + 0.25 && <OffthreadVideo src={staticFile('anonuevo_src.mp4')} muted style={{transform: `scale(${zs})`, transformOrigin: '540px 760px'}} />}
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,.35) 0%, rgba(0,0,0,0) 14%, rgba(0,0,0,0) 58%, rgba(0,0,0,.45) 76%, rgba(0,0,0,.2) 100%)'}} />
      <Lights t={t} />

      {t < 3.75 && (() => {
        const p = pop(t, 0.2), q = pop(t, 0.9), r = pop(t, 1.6), out = 1 - ease(t, 3.5, 3.75);
        return (
          <div style={{position: 'absolute', left: 90, right: 170, top: 1250, textAlign: 'center', opacity: out}}>
            <div style={{fontFamily: 'P', fontWeight: 800, fontSize: 56, color: '#fff', textShadow: sh, opacity: Math.min(1, p * 2)}}>En una palabra,</div>
            <div style={{fontFamily: 'PF', fontStyle: 'italic', fontWeight: 600, fontSize: 70, color: CREAM, textShadow: sh, marginTop: 6, opacity: Math.min(1, q * 2)}}>¿cómo definirías</div>
            <div style={{display: 'inline-block', marginTop: 14, fontFamily: 'P', fontWeight: 900, fontSize: 76, color: '#fff', background: RED, borderRadius: 14, padding: '6px 28px 10px', boxShadow: '0 10px 28px rgba(0,0,0,.45)', transform: `rotate(-2deg) scale(${r})`}}>ESTE AÑO?</div>
          </div>
        );
      })()}

      {word && (() => {
        const [a, b, w] = word, p = pop(t, a), out = 1 - ease(t, b - 0.15, b);
        const size = Math.min(130, Math.floor(780 / (w.length * 0.68)));
        return (
          <div style={{position: 'absolute', left: 90, right: 170, top: 1300, textAlign: 'center', opacity: out}}>
            <div style={{fontFamily: 'GV', fontSize: 64, color: GOLD, textShadow: sh, opacity: Math.min(1, p * 2), marginBottom: -6}}>✦ mi año fue ✦</div>
            <div style={{fontFamily: 'P', fontWeight: 900, fontSize: size, color: '#fff', letterSpacing: -1, whiteSpace: 'nowrap', transform: `scale(${0.6 + 0.4 * p})`, opacity: Math.min(1, p * 2),
              textShadow: `0 0 24px ${RED}, 0 0 46px rgba(227,18,27,.55), 0 4px 14px rgba(0,0,0,.6)`}}>{w}</div>
          </div>
        );
      })()}

      {cap && !word && (
        <div style={{position: 'absolute', left: 90, right: 170, top: 1330, textAlign: 'center', fontFamily: 'P', fontWeight: 800, fontSize: 54, color: '#fff', textShadow: sh, opacity: ease(t, cap[0], cap[0] + 0.1)}}>{cap[2]}</div>
      )}

      {e > -0.4 && (() => {
        const l1 = pop(t, VID + 0.4), l2 = pop(t, VID + 0.8), l3 = pop(t, VID + 1.3), l4 = ease(t, VID + 2.0, VID + 2.6), l5 = ease(t, VID + 2.8, VID + 3.4);
        return (
          <AbsoluteFill style={{opacity: fin}}>
            <Img src={staticFile('anonuevo_fin.png')} style={{width: 1080, height: 1920, filter: 'blur(14px) brightness(.55)', transform: `scale(${1.1 + 0.03 * ease(t, VID, VID + END)})`}} />
            <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, rgba(120,0,8,.35) 0%, rgba(30,0,4,.8) 78%)'}} />
            <Lights t={t} />
            <div style={{position: 'absolute', left: 90, right: 90, top: 560, textAlign: 'center'}}>
              <div style={{fontFamily: 'PF', fontStyle: 'italic', fontWeight: 600, fontSize: 66, color: '#fff', textShadow: sh, opacity: Math.min(1, l1 * 2)}}>¡Feliz</div>
              <div style={{fontFamily: 'GV', fontSize: 168, lineHeight: 1.05, color: '#fff', textShadow: `0 0 26px ${RED}, 0 4px 14px rgba(0,0,0,.6)`, transform: `scale(${0.7 + 0.3 * l2})`, opacity: Math.min(1, l2 * 2)}}>Año Nuevo!</div>
              <div style={{fontFamily: 'P', fontWeight: 900, fontSize: 250, lineHeight: 0.95, letterSpacing: -8, color: GOLD, textShadow: '0 0 34px rgba(255,200,90,.55), 0 8px 22px rgba(0,0,0,.6)', transform: `scale(${l3})`}}>2027</div>
              <div style={{fontFamily: 'PF', fontStyle: 'italic', fontWeight: 600, fontSize: 50, lineHeight: 1.3, color: CREAM, textShadow: sh, marginTop: 30, opacity: l4, transform: `translateY(${(1 - l4) * 20}px)`}}>
                Que este nuevo año llegue lleno de<br />felicidad, gratitud y bendiciones
              </div>
              <div style={{fontFamily: 'P', fontWeight: 800, fontSize: 40, color: '#fff', textShadow: sh, marginTop: 26, opacity: l5}}>¡Gracias por un 2026 inolvidable!</div>
            </div>
          </AbsoluteFill>
        );
      })()}
      {FIRE.map((f, i) => <Firework key={i} t={t} f={f} />)}
      <Snow t={t} n={e > -0.4 ? 110 : 55} op={e > -0.4 ? 1 : 0.7} />
    </AbsoluteFill>
  );
};
