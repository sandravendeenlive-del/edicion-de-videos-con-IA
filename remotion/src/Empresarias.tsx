import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, staticFile, useCurrentFrame, interpolate, spring, delayRender, continueRender} from 'remotion';

/* Reel "Consejos de empresarias exitosas" (Sandra). Estructura de la referencia (foto de cada empresaria sobre el pecho, palabras sueltas)
   con la tipografía de sus reels: número crema Poppins 900, palabra gruesa blanca y cursiva Playfair. */
if (typeof document !== 'undefined' && !document.getElementById('emp-fonts')) {
  const st = document.createElement('style'); st.id = 'emp-fonts';
  st.textContent = [['P', 'normal', 800, 'poppins-800'], ['P', 'normal', 900, 'poppins-900'], ['PF', 'italic', 600, 'playfair-600i']]
    .map(([fam, sty, w, file]) => `@font-face{font-family:'${fam}';font-style:${sty};font-weight:${w};font-display:block;src:url(${staticFile('fonts/' + file + '.woff2')}) format('woff2');}`).join('');
  document.head.appendChild(st);
  const h = delayRender('emp-fonts');
  Promise.all(['800 40px P', '900 40px P', 'italic 600 40px PF'].map((x) => document.fonts.load(x, 'ÁÉÍÓÚÑáéíóúñ¿?'))).then(() => continueRender(h)).catch(() => continueRender(h));
}

const FPS = 30;
export const EMPRESARIAS_DURATION = 2047; // 68.23 s
const sh = '0 3px 12px rgba(0,0,0,.65), 0 0 2px rgba(0,0,0,.6)';
const ease = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
const pop = (t: number, at: number) => (t < at ? 0 : spring({frame: (t - at) * FPS, fps: FPS, config: {damping: 13, stiffness: 160, mass: 0.6}}));

const ZOOM: [number, number][] = [[0, 1.08], [2.2, 1.28], [6.4, 1], [9.0, 1.16], [11.9, 1.3], [14.95, 1.04], [18.7, 1.2], [22.95, 1.32], [27.1, 1], [31.9, 1.18], [34.4, 1.3],
  [39.0, 1.02], [43.65, 1.2], [46.2, 1.32], [49.0, 1.1], [53.9, 1], [57.05, 1.2], [59.9, 1.32], [64.0, 1.12]];
const CAPS: [number, string][] = [
  [3.0, "Carolina"],
  [3.4, "Herrera"],
  [3.86, "lanzó"],
  [4.34, "su"],
  [4.48, "marca"],
  [4.78, "a"],
  [4.94, "los"],
  [5.06, "42"],
  [5.62, "años"],
  [6.44, "y"],
  [6.68, "cuenta"],
  [7.04, "que"],
  [7.2, "diseña"],
  [7.56, "cosas"],
  [7.82, "que"],
  [8.08, "ni"],
  [8.22, "siquiera"],
  [8.62, "ella"],
  [9.04, "se"],
  [9.2, "pondría"],
  [9.58, "solo"],
  [10.12, "porque"],
  [10.36, "sabe"],
  [10.64, "que"],
  [10.9, "se"],
  [11.1, "venden"],
  [11.46, "así"],
  [11.94, "que"],
  [12.08, "no"],
  [12.22, "venda"],
  [12.42, "solo"],
  [12.64, "lo"],
  [12.78, "que"],
  [12.9, "a"],
  [13.0, "ti"],
  [13.06, "te"],
  [13.18, "gusta"],
  [13.44, "sino"],
  [13.68, "lo"],
  [13.82, "que"],
  [13.86, "la"],
  [13.96, "gente"],
  [14.2, "quiere"],
  [14.5, "comprar"],
  [16.16, "Jennifer"],
  [16.16, "López"],
  [16.58, "durante"],
  [16.92, "años"],
  [17.52, "lo"],
  [17.7, "que"],
  [17.8, "más"],
  [17.96, "le"],
  [18.06, "preguntaba"],
  [18.4, "a"],
  [18.5, "la"],
  [18.52, "gente"],
  [18.74, "era"],
  [18.92, "qué"],
  [19.2, "se"],
  [19.4, "hacía"],
  [19.66, "en"],
  [19.9, "su"],
  [20.08, "piel"],
  [20.36, "y"],
  [20.84, "de"],
  [20.96, "allí"],
  [21.12, "fue"],
  [21.24, "donde"],
  [21.4, "nació"],
  [21.7, "su"],
  [21.98, "marca"],
  [22.36, "de"],
  [22.62, "belleza"],
  [23.0, "así"],
  [23.44, "que"],
  [23.58, "fíjate"],
  [24.02, "en"],
  [24.22, "lo"],
  [24.32, "que"],
  [24.4, "tu"],
  [24.54, "cliente"],
  [24.9, "te"],
  [25.02, "pregunta"],
  [25.38, "porque"],
  [25.68, "ahí"],
  [25.8, "puede"],
  [25.94, "estar"],
  [26.16, "tu"],
  [26.34, "próximo"],
  [26.72, "producto"],
  [27.94, "Beatriz"],
  [28.46, "Fernández"],
  [29.24, "una"],
  [29.5, "clienta"],
  [29.9, "le"],
  [30.02, "dijo"],
  [30.16, "que"],
  [30.28, "su"],
  [30.44, "receta"],
  [30.86, "de"],
  [30.98, "waffles"],
  [31.34, "era"],
  [31.62, "terrible"],
  [31.96, "y"],
  [32.24, "le"],
  [32.38, "regaló"],
  [32.78, "otra"],
  [33.04, "y"],
  [33.28, "esa"],
  [33.5, "es"],
  [33.62, "la"],
  [33.64, "que"],
  [33.76, "usan"],
  [34.12, "hoy"],
  [34.46, "así"],
  [35.02, "que"],
  [35.14, "presta"],
  [35.5, "atención"],
  [35.78, "a"],
  [36.06, "las"],
  [36.24, "quejas"],
  [36.54, "de"],
  [36.64, "tus"],
  [36.8, "clientes"],
  [37.16, "porque"],
  [37.4, "eso"],
  [37.54, "va"],
  [37.66, "a"],
  [37.7, "ayudar"],
  [37.86, "que"],
  [38.06, "tu"],
  [38.2, "negocio"],
  [38.6, "mejore"],
  [40.14, "Sofía"],
  [40.62, "Vergara"],
  [41.26, "pasó"],
  [41.66, "de"],
  [41.78, "la"],
  [41.88, "televisión"],
  [42.34, "a"],
  [42.54, "vender"],
  [42.8, "sus"],
  [43.04, "propios"],
  [43.44, "jeans"],
  [43.7, "y"],
  [44.2, "dice"],
  [44.4, "que"],
  [44.54, "muchas"],
  [44.76, "mujeres"],
  [45.06, "le"],
  [45.2, "dan"],
  [45.34, "miedo"],
  [45.66, "negociar"],
  [46.26, "así"],
  [46.74, "que"],
  [46.84, "en"],
  [46.92, "la"],
  [47.0, "próxima"],
  [47.3, "negociación"],
  [47.92, "pide"],
  [48.4, "lo"],
  [48.58, "que"],
  [48.7, "mereces"],
  [49.06, "porque"],
  [49.32, "igual"],
  [49.62, "esa"],
  [49.94, "platica"],
  [50.34, "se"],
  [50.54, "la"],
  [50.64, "puede"],
  [50.8, "gastar"],
  [51.08, "el"],
  [51.2, "cliente"],
  [51.54, "en"],
  [51.74, "otra"],
  [51.9, "cosa"],
  [52.18, "y"],
  [52.58, "qué"],
  [52.68, "mejor"],
  [52.94, "que"],
  [53.1, "seas"],
  [53.34, "tú"],
  [53.54, "y"],
  [54.82, "Karol"],
  [55.14, "G"],
  [55.3, "iba"],
  [55.72, "a"],
  [55.78, "dejar"],
  [55.96, "la"],
  [56.1, "música"],
  [56.36, "hasta"],
  [56.74, "que"],
  [56.88, "había"],
  [57.0, "un"],
  [57.1, "cartel"],
  [57.42, "que"],
  [57.56, "hablaba"],
  [57.9, "de"],
  [58.14, "que"],
  [58.3, "la"],
  [58.46, "música"],
  [58.82, "también"],
  [59.22, "era"],
  [59.46, "un"],
  [59.56, "negocio"],
  [59.94, "así"],
  [60.38, "que"],
  [60.56, "no"],
  [60.74, "basta"],
  [61.08, "con"],
  [61.3, "tener"],
  [61.5, "solo"],
  [61.78, "talento"],
  [62.22, "sino"],
  [62.4, "también"],
  [62.72, "aprender"],
  [63.32, "a"],
  [63.62, "venderlo"]
];
// [inicio, fin, número, nombre, inicio lección, fin lección, lección gruesa, lección cursiva]; fotos en public/empresarias_<n>_<k>.jpg
const PTS: [number, number, string, string, number, number, string, string][] = [
  [2.2, 6.4, '1', 'Carolina Herrera', 11.94, 14.9, 'Vende lo que', 'quieren comprar'],
  [14.95, 19.9, '2', 'Jennifer López', 23.0, 27.0, 'Escucha lo que', 'te preguntan'],
  [27.1, 31.2, '3', 'Beatriz Fernández', 34.46, 38.95, 'Las quejas', 'te hacen crecer'],
  [39.0, 43.6, '4', 'Sofía Vergara', 46.26, 49.9, 'Pide lo que', 'mereces'],
  [53.9, 57.0, '5', 'Karol G', 59.94, 63.95, 'Talento +', 'saber venderlo'],
];

const CREAM = '#FFF0B3';
const heavy = (size: number, color = '#fff'): React.CSSProperties => ({fontFamily: 'P', fontWeight: 900, fontSize: size, lineHeight: 0.95, color, textShadow: sh, letterSpacing: -1});
const serif = (size: number): React.CSSProperties => ({fontFamily: 'PF', fontStyle: 'italic', fontWeight: 600, fontSize: size, lineHeight: 1, color: CREAM, textShadow: sh});
const HAS_PHOTOS = true;
const NPHOTOS: Record<string, number> = {'1': 3, '2': 3, '3': 2, '4': 3, '5': 3};
const AR: Record<string, number> = {"1_1": 0.667, "1_2": 0.733, "1_3": 0.667, "2_1": 0.75, "2_2": 0.667, "2_3": 0.667, "3_1": 0.623, "3_2": 0.788, "4_1": 0.679, "4_2": 0.724, "4_3": 0.562, "5_1": 0.763, "5_2": 0.586, "5_3": 0.681}; // ancho/alto de cada foto: el recuadro toma su forma para no recortarla

// fotos de la empresaria arriba de la cabeza (sin tapar la cara): van cambiando mientras cuenta su historia (como los recuadros de la referencia)
const Photos: React.FC<{t: number; a: number; b: number; n: string}> = ({t, a, b, n}) => {
  if (t < a || t > b) return null;
  const k = NPHOTOS[n], seg = (b - a) / k, i = Math.min(k - 1, Math.floor((t - a) / seg)), at = a + i * seg;
  const p = pop(t, at), out = 1 - ease(t, b - 0.2, b);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 80, display: 'flex', justifyContent: 'center', opacity: out}}>
      <Img src={staticFile(`empresarias_${n}_${i + 1}.jpg`)} style={{height: 480, width: Math.min(600, 480 * AR[`${n}_${i + 1}`]), objectFit: 'cover', objectPosition: 'center 18%', borderRadius: 18, border: '6px solid #fff',
        boxShadow: '0 14px 40px rgba(0,0,0,.45)', transform: `scale(${0.75 + 0.25 * p}) rotate(${(i % 2 ? -2 : 2) + (1 - p) * (i % 2 ? 6 : -6)}deg)`, opacity: Math.min(1, p * 2)}} />
    </div>
  );
};

// número grande + nombre, con la foto de la empresaria encima (como los recuadros de la referencia)
const Name: React.FC<{t: number; a: number; b: number; n: string; name: string}> = ({t, a, b, n, name}) => {
  if (t < a || t > b) return null;
  const p = pop(t, a), q = pop(t, a + 0.25), out = 1 - ease(t, b - 0.2, b);
  const [first, ...rest] = name.split(' ');
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1180, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: out}}>
      <div style={{display: 'flex', alignItems: 'flex-end', gap: 14, marginTop: 0}}>
        <div style={{...heavy(230, CREAM), lineHeight: 0.8, transform: `scale(${q})`, transformOrigin: 'bottom center'}}>{n}</div>
        <div style={{display: 'flex', flexDirection: 'column', paddingBottom: 6, opacity: Math.min(1, q * 2), transform: `translateX(${(1 - q) * 40}px)`}}>
          <div style={heavy(rest.length ? 70 : 96)}>{first}</div>
          {rest.length > 0 && <div style={{...serif(96), marginTop: -2}}>{rest.join(' ')}</div>}
        </div>
      </div>
    </div>
  );
};

const Lesson: React.FC<{t: number; a: number; b: number; big: string; script: string}> = ({t, a, b, big, script}) => {
  if (t < a || t > b) return null;
  const p = pop(t, a), q = pop(t, a + 0.3), out = 1 - ease(t, b - 0.2, b);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1240, textAlign: 'center', opacity: out}}>
      <div style={{...heavy(92), transform: `scale(${0.8 + 0.2 * p})`, opacity: Math.min(1, p * 2)}}>{big}</div>
      <div style={{...serif(128), marginTop: 4, opacity: Math.min(1, q * 2), transform: `translateY(${(1 - q) * 26}px)`}}>{script}</div>
    </div>
  );
};

export const Empresarias: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const zi = ZOOM.filter(([a]) => t >= a).length - 1;
  const zs = ZOOM[zi][1] + 0.012 * (t - ZOOM[zi][0]);
  const cap = [...CAPS].reverse().find(([a]) => t >= a);
  const busy = PTS.some(([a, b, , , la, lb]) => (t >= a && t <= b) || (t >= la && t <= lb));
  const capOn = cap && t - cap[0] < 0.8 && t >= 2.2 && t < 64.0 && !busy; // como en Primeros5: a la altura del pecho y solo cuando no hay título
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <OffthreadVideo src={staticFile('empresarias_src.mp4')} muted style={{transform: `scale(${zs})`, transformOrigin: '520px 820px'}} />

      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0) 48%, rgba(0,0,0,.3) 62%, rgba(0,0,0,.3) 85%, rgba(0,0,0,0) 100%)'}} />

      {t < 2.2 && (() => {
        const p = pop(t, 0.1), q = pop(t, 0.55), out = 1 - ease(t, 1.95, 2.2);
        return (
          <div style={{position: 'absolute', left: 0, right: 0, top: 1190, textAlign: 'center', opacity: out}}>
            <div style={{...heavy(80), transform: `scale(${0.8 + 0.2 * p})`, opacity: Math.min(1, p * 2)}}>Consejos de</div>
            <div style={{...serif(132), marginTop: 2, opacity: Math.min(1, q * 2)}}>empresarias</div>
            <div style={{...heavy(80, CREAM), marginTop: 6, opacity: Math.min(1, q * 2)}}>EXITOSAS</div>
          </div>
        );
      })()}

      {PTS.map(([a, b, n, name, la, lb, big, script]) => (
        <React.Fragment key={n}>
          {HAS_PHOTOS && <Photos t={t} a={a + 0.6} b={la - 0.1} n={n} />}
          <Name t={t} a={a} b={b} n={n} name={name} />
          <Lesson t={t} a={la} b={lb} big={big} script={script} />
        </React.Fragment>
      ))}

      {t >= 64.0 && (() => {
        const p = pop(t, 64.05), q = pop(t, 64.4), r = pop(t, 67.3);
        return (
          <div style={{position: 'absolute', left: 0, right: 0, top: 1200, textAlign: 'center'}}>
            <div style={{...heavy(64), opacity: Math.min(1, p * 2)}}>Soy</div>
            <div style={{...serif(120), opacity: Math.min(1, q * 2), transform: `translateY(${(1 - q) * 24}px)`}}>Sandra Ibañez</div>
            <div style={{display: 'inline-block', marginTop: 26, fontFamily: 'P', fontWeight: 900, fontSize: 58, color: '#fff', background: '#E8141B', borderRadius: 16, padding: '8px 34px',
              boxShadow: '0 6px 20px rgba(0,0,0,.4)', transform: `scale(${r})`}}>SÍGUEME</div>
          </div>
        );
      })()}

      {capOn && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 1240, textAlign: 'center', fontFamily: 'P', fontWeight: 800, fontSize: 60, color: '#fff', textShadow: sh,
          transform: `scale(${0.85 + 0.15 * ease(t, cap![0], cap![0] + 0.12)})`}}>{cap![1]}</div>
      )}
    </AbsoluteFill>
  );
};
