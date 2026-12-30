import React from 'react';
import {AbsoluteFill, OffthreadVideo, staticFile, useCurrentFrame, interpolate, spring, delayRender, continueRender} from 'remotion';

/* Reel carnicería El Botalón: cortes de cerdo con precio. Títulos en rojo (marca), etiqueta de precio, subtítulos de a una palabra,
   acercamientos y SFX. Todo dentro de la zona segura (x 90–910, y 260–1540) y sin tapar la cara. */
if (typeof document !== 'undefined' && !document.getElementById('carne-fonts')) {
  const st = document.createElement('style'); st.id = 'carne-fonts';
  st.textContent = [['P', 'normal', 800, 'poppins-800'], ['P', 'normal', 900, 'poppins-900'], ['PF', 'italic', 600, 'playfair-600i']]
    .map(([fam, sty, w, file]) => `@font-face{font-family:'${fam}';font-style:${sty};font-weight:${w};font-display:block;src:url(${staticFile('fonts/' + file + '.woff2')}) format('woff2');}`).join('');
  document.head.appendChild(st);
  const h = delayRender('carne-fonts');
  Promise.all(['800 40px P', '900 40px P', 'italic 600 40px PF'].map((x) => document.fonts.load(x, 'ÁÉÍÓÚÑáéíóúñ¿?'))).then(() => continueRender(h)).catch(() => continueRender(h));
}

const FPS = 30;
export const CARNICERIA_DURATION = 985; // 32.83 s
const RED = '#D6121B', CREAM = '#FFF0B3';
const sh = '0 4px 16px rgba(0,0,0,.55), 0 0 3px rgba(0,0,0,.5)';
const ease = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
const pop = (t: number, at: number) => (t < at ? 0 : spring({frame: (t - at) * FPS, fps: FPS, config: {damping: 10, stiffness: 180, mass: 0.6}}));
const heavy = (size: number, color = '#fff'): React.CSSProperties => ({fontFamily: 'P', fontWeight: 900, fontSize: size, lineHeight: 1, color, letterSpacing: -1});
const serif = (size: number, color = CREAM): React.CSSProperties => ({fontFamily: 'PF', fontStyle: 'italic', fontWeight: 600, fontSize: size, lineHeight: 1, color, textShadow: sh});

const ZOOM: [number, number][] = [[0, 1.0], [2.0, 1.12], [5.0, 1.0], [5.58, 1.18], [8.0, 1.0], [9.6, 1.18], [12.45, 1.05], [14.6, 1.2], [16.85, 1.0], [18.0, 1.14],
  [19.0, 1.18], [20.15, 1.0], [22.5, 1.18], [24.4, 1.06], [26.65, 1.0], [29.0, 1.14], [30.5, 1.08]];
const CAPS: [number, string][] = [
  [0.0, "Veanme"],
  [0.58, "en"],
  [0.72, "esta"],
  [0.94, "delicia"],
  [1.34, "de"],
  [1.52, "corte"],
  [1.88, "de"],
  [2.04, "cerdo"],
  [2.48, "les"],
  [2.68, "voy"],
  [2.88, "a"],
  [2.96, "mostrar"],
  [3.32, "todas"],
  [3.64, "sus"],
  [3.88, "partes"],
  [4.2, "para"],
  [4.46, "antojarlos"],
  [4.96, "un"],
  [5.24, "ratito"],
  [5.58, "La"],
  [5.86, "bondiola"],
  [6.42, "por"],
  [6.72, "tan"],
  [6.86, "solo"],
  [7.08, "18"],
  [7.44, "mil"],
  [7.68, "pesos"],
  [8.02, "Y"],
  [8.38, "veanme"],
  [8.8, "en"],
  [8.94, "esta"],
  [9.16, "delicia"],
  [9.56, "de"],
  [9.78, "panceta"],
  [10.3, "por"],
  [10.62, "tan"],
  [10.8, "solo"],
  [11.14, "11"],
  [11.58, "mil"],
  [11.78, "pesos"],
  [12.04, "la"],
  [12.2, "libra"],
  [12.48, "Las"],
  [12.84, "capitas"],
  [13.26, "de"],
  [13.44, "grasa"],
  [13.68, "de"],
  [13.88, "esta"],
  [14.0, "Costilla"],
  [14.68, "por"],
  [15.1, "tan"],
  [15.3, "solo"],
  [15.54, "20"],
  [15.72, "mil"],
  [15.94, "pesos"],
  [16.26, "el"],
  [16.6, "kilo"],
  [16.9, "Esta"],
  [17.14, "es"],
  [17.4, "la"],
  [17.5, "famosa"],
  [17.86, "papada"],
  [18.26, "ideal"],
  [18.58, "para"],
  [18.92, "los"],
  [19.08, "chicharrones"],
  [19.54, "o"],
  [19.7, "frijoles"],
  [20.16, "Espinazo"],
  [21.02, "a"],
  [21.3, "4"],
  [21.5, "mil"],
  [21.68, "pesos"],
  [21.96, "el"],
  [22.26, "kilo"],
  [22.54, "Tocino"],
  [23.18, "para"],
  [23.48, "hacer"],
  [23.82, "hallacas"],
  [24.46, "por"],
  [24.76, "tan"],
  [24.94, "solo"],
  [25.24, "12"],
  [25.58, "mil"],
  [25.78, "pesos"],
  [26.1, "el"],
  [26.4, "kilo"],
  [26.7, "Ya"],
  [27.28, "saben"],
  [27.66, "donde"],
  [27.9, "encontrar"],
  [28.28, "la"],
  [28.42, "mejor"],
  [28.62, "carne"],
  [28.94, "de"],
  [29.1, "cerdo"],
  [29.46, "aquí"],
  [29.76, "en"],
  [30.08, "el"],
  [30.16, "botalón"],
  [30.56, "Ahora"],
  [30.9, "dime"],
  [31.32, "cuál"],
  [31.46, "fue"],
  [31.56, "tu"],
  [31.68, "corte"],
  [31.96, "favorito"]
];
// [inicio, fin, corte, precio, unidad, nota]
const CUTS: [number, number, string, string, string, string][] = [
  [5.58, 8.0, 'BONDIOLA', '$18.000', '', ''],
  [9.6, 12.45, 'PANCETA', '$11.000', 'la libra', ''],
  [12.48, 16.85, 'COSTILLA', '$20.000', 'el kilo', ''],
  [16.9, 20.1, 'PAPADA', '', '', 'ideal para chicharrones'],
  [20.16, 22.5, 'ESPINAZO', '$4.000', 'el kilo', ''],
  [22.54, 26.65, 'TOCINO', '$12.000', 'el kilo', 'para hallacas'],
];

const Cut: React.FC<{t: number; c: (typeof CUTS)[number]}> = ({t, c: [a, b, name, price, unit, note]}) => {
  if (t < a || t > b) return null;
  const p = pop(t, a), q = pop(t, a + 0.35), out = 1 - ease(t, b - 0.2, b);
  return (
    <div style={{position: 'absolute', left: 90, right: 170, top: 1230, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: out}}>
      <div style={{...heavy(92), background: RED, padding: '10px 34px 14px', borderRadius: 14, boxShadow: '0 10px 30px rgba(0,0,0,.45)', transform: `rotate(-3deg) scale(${p})`}}>{name}</div>
      {price && <div style={{display: 'flex', alignItems: 'baseline', gap: 12, marginTop: 14, background: '#fff', borderRadius: 14, padding: '6px 26px 10px', boxShadow: '0 10px 30px rgba(0,0,0,.4)',
        transform: `rotate(2deg) scale(${q})`}}>
        <span style={heavy(82, RED)}>{price}</span>{unit && <span style={{fontFamily: 'P', fontWeight: 800, fontSize: 36, color: '#222'}}>{unit}</span>}
      </div>}
      {note && <div style={{...serif(64), marginTop: 14, opacity: Math.min(1, q * 2), transform: `translateY(${(1 - q) * 20}px)`}}>{note}</div>}
    </div>
  );
};

export const Carniceria: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const zi = ZOOM.filter(([a]) => t >= a).length - 1;
  const zs = ZOOM[zi][1] + 0.012 * (t - ZOOM[zi][0]);
  const cut = CUTS.find(([a, b]) => t >= a && t <= b);
  const cap = [...CAPS].reverse().find(([a]) => t >= a);
  const hook = t < 5.5, fin = t >= 26.7;
  const capOn = cap && t - cap[0] < 0.8;
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <OffthreadVideo src={staticFile('carniceria_src.mp4')} muted style={{transform: `scale(${zs})`, transformOrigin: '520px 420px'}} />
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0) 52%, rgba(0,0,0,.35) 66%, rgba(0,0,0,.35) 80%, rgba(0,0,0,0) 92%)'}} />

      {hook && (() => {
        const p = pop(t, 0.1), q = pop(t, 0.5), out = 1 - ease(t, 5.3, 5.55);
        return (
          <div style={{position: 'absolute', left: 90, right: 170, top: 1230, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: out}}>
            <div style={{...serif(66), opacity: Math.min(1, p * 2)}}>Todas las partes del</div>
            <div style={{...heavy(118), background: RED, padding: '8px 36px 14px', borderRadius: 16, marginTop: 12, boxShadow: '0 10px 30px rgba(0,0,0,.45)', transform: `rotate(-3deg) scale(${q})`}}>CERDO</div>
          </div>
        );
      })()}

      {CUTS.map((c) => <Cut key={c[0]} t={t} c={c} />)}

      {fin && (() => {
        const two = t >= 30.5, a = two ? 30.55 : 26.7;
        const p = pop(t, a), q = pop(t, a + 0.35);
        return two ? (
          <div style={{position: 'absolute', left: 90, right: 170, top: 1230, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
            <div style={{...serif(64), opacity: Math.min(1, p * 2)}}>¿Cuál es tu corte</div>
            <div style={{...heavy(104), background: RED, padding: '8px 32px 14px', borderRadius: 16, marginTop: 12, boxShadow: '0 10px 30px rgba(0,0,0,.45)', transform: `rotate(-3deg) scale(${q})`}}>FAVORITO?</div>
          </div>
        ) : (
          <div style={{position: 'absolute', left: 90, right: 170, top: 1230, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: 1 - ease(t, 30.3, 30.5)}}>
            <div style={{...serif(60), opacity: Math.min(1, p * 2)}}>La mejor carne de cerdo</div>
            <div style={{...heavy(96), background: RED, padding: '8px 32px 14px', borderRadius: 16, marginTop: 12, boxShadow: '0 10px 30px rgba(0,0,0,.45)', transform: `rotate(-2deg) scale(${q})`}}>EL BOTALÓN</div>
          </div>
        );
      })()}

      {capOn && (
        <div style={{position: 'absolute', left: 90, right: 170, top: 1110, textAlign: 'center', fontFamily: 'P', fontWeight: 800, fontSize: 54, color: '#fff', textShadow: sh,
          transform: `scale(${0.85 + 0.15 * ease(t, cap![0], cap![0] + 0.12)})`}}>{cap![1]}</div>
      )}
    </AbsoluteFill>
  );
};
