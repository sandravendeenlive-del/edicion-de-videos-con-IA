import React from 'react';
import {AbsoluteFill, OffthreadVideo, staticFile, useCurrentFrame, interpolate, spring, delayRender, continueRender} from 'remotion';

/* Reel "7 reglas para vender cualquier cosa" (Sandra, termo). Títulos grandes DETRÁS de Sandra (como la referencia):
   video base -> texto -> Sandra recortada (reglas_fg.webm con alfa, segmentación mediapipe) -> textos de adelante.
   Todo dentro de la zona segura (arriba > 260 px, derecha < 910 px, nada esencial bajo 1400 px).
   Tipografía de sus reels: número crema Poppins 900, palabra gruesa blanca y cursiva Playfair. */
if (typeof document !== 'undefined' && !document.getElementById('reglas-fonts')) {
  const st = document.createElement('style'); st.id = 'reglas-fonts';
  st.textContent = [['P', 'normal', 800, 'poppins-800'], ['P', 'normal', 900, 'poppins-900'], ['PF', 'italic', 600, 'playfair-600i']]
    .map(([fam, sty, w, file]) => `@font-face{font-family:'${fam}';font-style:${sty};font-weight:${w};font-display:block;src:url(${staticFile('fonts/' + file + '.woff2')}) format('woff2');}`).join('');
  document.head.appendChild(st);
  const h = delayRender('reglas-fonts');
  Promise.all(['800 40px P', '900 40px P', 'italic 600 40px PF'].map((x) => document.fonts.load(x, 'ÁÉÍÓÚÑáéíóúñ¿?'))).then(() => continueRender(h)).catch(() => continueRender(h));
}

const FPS = 30;
export const REGLAS_DURATION = 2020; // 67.33 s
const CREAM = '#FFF0B3';
const sh = '0 4px 18px rgba(0,0,0,.6), 0 0 3px rgba(0,0,0,.5)';
const ease = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
const pop = (t: number, at: number) => (t < at ? 0 : spring({frame: (t - at) * FPS, fps: FPS, config: {damping: 12, stiffness: 160, mass: 0.6}}));
const heavy = (size: number, color = '#fff'): React.CSSProperties => ({fontFamily: 'P', fontWeight: 900, fontSize: size, lineHeight: 0.95, color, textShadow: sh, letterSpacing: -1});
const serif = (size: number): React.CSSProperties => ({fontFamily: 'PF', fontStyle: 'italic', fontWeight: 600, fontSize: size, lineHeight: 1, color: CREAM, textShadow: sh});

// acercamientos marcados: 1.0 / 1.18 por oración y 1.24 en cada regla; desde 62.9 s plano abierto (el video trae el pantallazo de la bio)
const ZOOM: [number, number][] = [[0, 1.1], [2.3, 1.24], [5.5, 1.24], [8.35, 1.0], [10.0, 1.18], [12.85, 1.0], [14.5, 1.24], [17.4, 1.0], [19.65, 1.2], [22.4, 1.24],
  [25.3, 1.12], [27.45, 1.24], [29.5, 1.0], [31.7, 1.2], [34.1, 1.24], [37.5, 1.0], [39.35, 1.2], [41.35, 1.16], [44.6, 1.0], [46.65, 1.2], [48.55, 1.08],
  [50.45, 1.24], [52.25, 1.0], [54.3, 1.18], [57.45, 1.3], [60.2, 1.06], [62.9, 1.0]];
const CAPS: [number, string][] = [
  [2.7, "reglas"],
  [3.26, "Y"],
  [3.34, "te"],
  [3.44, "lo"],
  [3.52, "voy"],
  [3.6, "a"],
  [3.64, "demostrar"],
  [4.02, "con"],
  [4.6, "este"],
  [4.82, "termo"],
  [6.04, "Háblale"],
  [6.48, "a"],
  [6.82, "una"],
  [7.16, "sola"],
  [7.6, "persona"],
  [8.38, "Esto"],
  [8.82, "no"],
  [9.04, "es"],
  [9.24, "para"],
  [9.44, "todo"],
  [9.58, "el"],
  [9.72, "mundo"],
  [10.06, "es"],
  [10.18, "para"],
  [10.34, "esa"],
  [10.5, "persona"],
  [10.82, "que"],
  [11.0, "se"],
  [11.14, "sirve"],
  [11.34, "el"],
  [11.46, "café"],
  [11.62, "a"],
  [11.74, "las"],
  [12.08, "de"],
  [12.18, "la"],
  [12.26, "mañana"],
  [12.52, "y"],
  [12.9, "se"],
  [13.0, "lo"],
  [13.08, "está"],
  [13.18, "tomando"],
  [13.48, "frío"],
  [13.78, "a"],
  [14.0, "las"],
  [14.14, "10"],
  [15.26, "Vende"],
  [15.64, "lo"],
  [15.76, "que"],
  [15.88, "cambia"],
  [16.32, "más"],
  [16.6, "no"],
  [16.82, "lo"],
  [16.98, "que"],
  [17.14, "es"],
  [17.46, "A"],
  [17.58, "nadie"],
  [17.8, "le"],
  [17.92, "va"],
  [18.02, "a"],
  [18.08, "dar"],
  [18.1, "emoción"],
  [18.5, "el"],
  [18.76, "acero"],
  [19.0, "inoxidable"],
  [19.7, "pero"],
  [19.88, "sí"],
  [20.1, "que"],
  [20.28, "su"],
  [20.42, "café"],
  [20.66, "siga"],
  [20.92, "caliente"],
  [21.3, "durante"],
  [21.64, "horas"],
  [23.08, "No"],
  [23.38, "lo"],
  [23.6, "digas"],
  [24.36, "demuéstralo"],
  [25.36, "Vean"],
  [26.0, "no"],
  [26.2, "bota"],
  [26.52, "ni"],
  [26.68, "una"],
  [26.88, "gota"],
  [27.14, "de"],
  [27.26, "agua"],
  [28.42, "Cuenta"],
  [28.86, "lo"],
  [29.14, "malo"],
  [29.52, "Pesa"],
  [29.86, "un"],
  [30.0, "poco"],
  [30.4, "mucho"],
  [30.62, "más"],
  [30.8, "que"],
  [30.92, "uno"],
  [31.08, "plástico"],
  [31.76, "pero"],
  [32.04, "como"],
  [32.24, "te"],
  [32.38, "dije"],
  [32.6, "esto"],
  [33.0, "me"],
  [33.04, "vas"],
  [33.2, "a"],
  [33.28, "creer"],
  [33.54, "lo"],
  [33.72, "demás"],
  [34.78, "Di"],
  [34.88, "el"],
  [35.08, "precio"],
  [35.42, "sin"],
  [35.72, "sentir"],
  [36.2, "que"],
  [36.38, "tienes"],
  [36.6, "que"],
  [36.72, "pedir"],
  [36.94, "perdón"],
  [37.54, "Vale"],
  [37.94, "60"],
  [38.28, "mil"],
  [38.54, "y"],
  [38.78, "punto"],
  [39.38, "pero"],
  [39.78, "es"],
  [39.9, "que"],
  [40.02, "no"],
  [40.66, "es"],
  [40.8, "que"],
  [40.94, "nada"],
  [42.14, "Da"],
  [42.24, "una"],
  [42.5, "razón"],
  [42.88, "concreta"],
  [43.56, "para"],
  [43.84, "comprarlo"],
  [44.38, "hoy"],
  [44.62, "Por"],
  [44.72, "ejemplo"],
  [45.18, "me"],
  [45.34, "quedan"],
  [45.64, "solo"],
  [46.7, "Ojo"],
  [47.14, "pero"],
  [47.3, "si"],
  [47.44, "no"],
  [47.52, "es"],
  [47.62, "verdad"],
  [48.08, "no"],
  [48.22, "lo"],
  [48.34, "hagas"],
  [48.6, "porque"],
  [48.8, "después"],
  [49.06, "pierdes"],
  [49.58, "credibilidad"],
  [50.36, "Y"],
  [51.26, "Pide"],
  [51.62, "la"],
  [51.86, "venta"],
  [52.3, "Mucha"],
  [52.54, "gente"],
  [52.7, "explica"],
  [53.14, "súper"],
  [53.62, "bien"],
  [53.82, "el"],
  [53.94, "producto"],
  [54.3, "pero"],
  [54.46, "el"],
  [54.68, "CTA"],
  [55.06, "o"],
  [55.32, "el"],
  [55.48, "cierre"],
  [55.78, "de"],
  [55.88, "la"],
  [55.98, "venta"],
  [56.3, "no"],
  [56.56, "lo"],
  [56.78, "hace"],
  [57.48, "¿Quién"],
  [57.7, "lo"],
  [57.82, "quiere?"],
  [58.28, "Escríbeme"],
  [58.66, "al"],
  [58.76, "DM"],
  [59.22, "comenta"],
  [59.54, "información"],
  [60.26, "porque"],
  [60.62, "si"],
  [60.76, "no"],
  [61.02, "de"],
  [61.12, "nada"],
  [61.32, "sirve"],
  [61.66, "todos"],
  [62.0, "los"],
  [62.14, "puntos"],
  [62.36, "anteriores"]
];
// [inicio, fin, número, frase cursiva, palabra grande detrás]
const RULES: [number, number, string, string, string][] = [
  [2.3, 5.4, '7', 'si entiendes estas', 'REGLAS'],
  [5.54, 9.6, '1', 'Háblale a', 'UNA PERSONA'],
  [14.56, 18.6, '2', 'Vende', 'LO QUE CAMBIA'],
  [22.44, 27.35, '3', 'No lo digas,', 'DEMUÉSTRALO'],
  [27.48, 31.6, '4', 'Cuenta', 'LO MALO'],
  [34.16, 38.4, '5', 'Di', 'EL PRECIO'],
  [41.38, 45.2, '6', 'Una razón para', 'HOY'],
  [50.5, 54.6, '7', 'Pide', 'LA VENTA'],
];
// textos de adelante a la altura del pecho
const FRONT: [number, number, string, string][] = [
  [0.05, 2.25, 'Puedes vender', 'cualquier cosa'],
  [59.2, 62.3, 'Comenta', 'INFORMACIÓN'],
  [65.15, 67.33, 'Link en la', 'biografía'],
];

const Behind: React.FC<{t: number; r: (typeof RULES)[number]}> = ({t, r: [a, b, n, script, big]}) => {
  if (t < a || t > b) return null;
  const p = pop(t, a), q = pop(t, a + 0.2), out = 1 - ease(t, b - 0.25, b);
  const size = Math.min(150, Math.floor(760 / (big.length * 0.66))); // ancho máx ~760 px: dentro de la zona segura
  return (
    <div style={{position: 'absolute', left: 90, right: 170, top: 270, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: out}}>
      <div style={{display: 'flex', alignItems: 'flex-end', gap: 16, opacity: Math.min(1, p * 2), transform: `translateY(${(1 - p) * -30}px)`}}>
        <div style={{...heavy(104, CREAM), lineHeight: 0.8}}>{n}</div>
        <div style={{...serif(62), paddingBottom: 2}}>{script}</div>
      </div>
      <div style={{...heavy(size), letterSpacing: -2, marginTop: 6, whiteSpace: 'nowrap', transform: `scale(${0.6 + 0.4 * q})`, opacity: Math.min(1, q * 2)}}>{big}</div>
    </div>
  );
};

export const Reglas: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const zi = ZOOM.filter(([a]) => t >= a).length - 1;
  const zs = ZOOM[zi][1] + 0.014 * (t - ZOOM[zi][0]);
  const vst: React.CSSProperties = {position: 'absolute', inset: 0, width: '100%', height: '100%', transform: `scale(${zs})`, transformOrigin: '460px 230px'} // origen alto: el zoom empuja la cabeza hacia abajo y deja ver el título de atrás;
  const cap = [...CAPS].reverse().find(([a]) => t >= a);
  const front = FRONT.find(([a, b]) => t >= a && t <= b);
  const capOn = cap && t - cap[0] < 0.8 && !front;
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <OffthreadVideo src={staticFile('reglas_src.mp4')} muted style={vst} />
      {RULES.map((r) => <Behind key={r[0]} t={t} r={r} />)}
      <OffthreadVideo src={staticFile('reglas_fg.webm')} muted transparent style={vst} />

      {front && (() => {
        const [a, b, big, script] = front, p = pop(t, a), q = pop(t, a + 0.3), out = 1 - ease(t, b - 0.2, b);
        return (
          <div style={{position: 'absolute', left: 90, right: 170, top: 1130, textAlign: 'center', opacity: out}}>
            <div style={{...heavy(66), transform: `scale(${0.8 + 0.2 * p})`, opacity: Math.min(1, p * 2)}}>{big}</div>
            <div style={{...serif(92), marginTop: 4, opacity: Math.min(1, q * 2), transform: `translateY(${(1 - q) * 26}px)`}}>{script}</div>
          </div>
        );
      })()}

      {capOn && (
        <div style={{position: 'absolute', left: 90, right: 170, top: 1180, textAlign: 'center', fontFamily: 'P', fontWeight: 800, fontSize: 54, color: '#fff', textShadow: sh,
          transform: `scale(${0.85 + 0.15 * ease(t, cap![0], cap![0] + 0.12)})`}}>{cap![1]}</div>
      )}
    </AbsoluteFill>
  );
};
