import React from 'react';
import {AbsoluteFill, OffthreadVideo, staticFile, useCurrentFrame, interpolate, spring, delayRender, continueRender} from 'remotion';

/* Reel "Mis primeros 5 minutos de LIVE" (Sandra): títulos numerados estilo referencia (número crema + palabra gruesa + cursiva elegante),
   subtítulos de a una palabra y acercamientos en cada oración. */
if (typeof document !== 'undefined' && !document.getElementById('p5-fonts')) {
  const st = document.createElement('style'); st.id = 'p5-fonts';
  st.textContent = [['P', 'normal', 800, 'poppins-800'], ['P', 'normal', 900, 'poppins-900'], ['PF', 'italic', 600, 'playfair-600i']]
    .map(([fam, sty, w, file]) => `@font-face{font-family:'${fam}';font-style:${sty};font-weight:${w};font-display:block;src:url(${staticFile('fonts/' + file + '.woff2')}) format('woff2');}`).join('');
  document.head.appendChild(st);
  const h = delayRender('p5-fonts');
  Promise.all(['800 40px P', '900 40px P', 'italic 600 40px PF'].map((x) => document.fonts.load(x, 'ÁÉÍÓÚÑáéíóúñ¿?'))).then(() => continueRender(h)).catch(() => continueRender(h));
}

const FPS = 30;
export const PRIMEROS5_DURATION = 2687; // 89.57 s
const CREAM = '#FFF0B3', RED = '#E8141B';
const sh = '0 4px 18px rgba(0,0,0,.75), 0 0 3px rgba(0,0,0,.6)';
const ease = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
const pop = (t: number, at: number) => (t < at ? 0 : spring({frame: (t - at) * FPS, fps: FPS, config: {damping: 11, stiffness: 170, mass: 0.6}}));

const ZOOM: [number, number][] = [[0.0, 1.0], [3.23, 1.2], [7.9, 1.12], [12.75, 1.0], [17.28, 1.12], [22.48, 1.2], [27.0, 1.12], [29.95, 1.0], [33.75, 1.0], [36.51, 1.12], [40.45, 1.0], [43.91, 1.12], [44.73, 1.2], [49.2, 1.0], [53.47, 1.12], [57.49, 1.0], [60.13, 1.2], [64.3, 1.12], [65.95, 1.0], [72.61, 1.12], [76.08, 1.2], [79.9, 1.0], [85.83, 1.2], [89.56, 1.12]];
const CAPS: [number, string][] = [
  [3.0, "Bueno"],
  [8.0, "Es"],
  [8.38, "lo"],
  [8.48, "peor"],
  [8.64, "que"],
  [8.76, "puedes"],
  [8.96, "hacer"],
  [9.16, "porque"],
  [9.36, "simplemente"],
  [9.76, "matas"],
  [10.28, "el"],
  [10.38, "algoritmo"],
  [10.78, "y"],
  [10.96, "la"],
  [11.08, "interacción"],
  [11.46, "que"],
  [11.64, "está"],
  [11.76, "esperando"],
  [12.06, "TikTok"],
  [12.32, "de"],
  [12.5, "ti"],
  [12.8, "¿Qué"],
  [13.0, "sí"],
  [13.16, "debes"],
  [13.42, "hacer?"],
  [13.94, "Arrancar"],
  [14.32, "como"],
  [14.58, "si"],
  [14.72, "tuvieras"],
  [15.0, "100"],
  [15.18, "personas"],
  [15.54, "conectadas"],
  [16.16, "con"],
  [16.24, "el"],
  [16.38, "producto"],
  [16.68, "en"],
  [16.86, "mano"],
  [17.3, "con"],
  [17.48, "el"],
  [17.64, "diálogo"],
  [17.96, "perfecto"],
  [18.38, "y"],
  [18.44, "sobre"],
  [18.62, "todo"],
  [18.86, "con"],
  [19.04, "las"],
  [19.18, "intenciones"],
  [19.66, "de"],
  [19.96, "vender"],
  [20.26, "y"],
  [20.7, "con"],
  [20.82, "la"],
  [20.88, "energía"],
  [21.12, "que"],
  [21.36, "tu"],
  [21.52, "live"],
  [21.72, "necesita"],
  [27.1, "¿Cómo"],
  [27.32, "van?"],
  [27.76, "No"],
  [28.2, "eso"],
  [28.48, "aburre"],
  [28.96, "y"],
  [29.08, "cualquier"],
  [29.2, "persona"],
  [29.5, "se"],
  [29.76, "va"],
  [30.0, "Voy"],
  [30.08, "a"],
  [30.16, "un"],
  [30.16, "ejemplo"],
  [30.44, "flash"],
  [30.94, "Si"],
  [31.04, "vas"],
  [31.18, "a"],
  [31.24, "vender"],
  [31.42, "sartenes"],
  [32.02, "de"],
  [32.08, "una"],
  [32.2, "vas"],
  [32.34, "a"],
  [32.44, "entrar"],
  [32.64, "diciendo"],
  [33.12, "chicos"],
  [33.78, "vamos"],
  [33.94, "a"],
  [34.06, "poner"],
  [34.24, "aquí"],
  [34.52, "a"],
  [34.68, "freír"],
  [34.92, "un"],
  [35.04, "huevo"],
  [35.24, "sin"],
  [35.48, "una"],
  [35.68, "gota"],
  [35.96, "de"],
  [36.08, "aceite"],
  [36.56, "Y"],
  [36.72, "así"],
  [36.86, "la"],
  [36.96, "gente"],
  [37.12, "se"],
  [37.28, "va"],
  [37.34, "preparando"],
  [37.74, "de"],
  [37.86, "qué"],
  [37.98, "es"],
  [38.1, "lo"],
  [38.18, "que"],
  [38.26, "va"],
  [38.36, "a"],
  [38.42, "ver"],
  [38.54, "y"],
  [38.74, "al"],
  [38.84, "que"],
  [38.94, "más"],
  [39.08, "le"],
  [39.2, "interese"],
  [39.52, "es"],
  [39.76, "el"],
  [39.86, "que"],
  [39.92, "se"],
  [40.02, "va"],
  [40.1, "a"],
  [40.18, "quedar"],
  [40.5, "Pero"],
  [40.62, "no"],
  [40.8, "vas"],
  [41.06, "únicamente"],
  [41.54, "con"],
  [41.7, "que"],
  [41.82, "se"],
  [41.94, "quede"],
  [42.1, "nuestro"],
  [42.38, "live"],
  [42.74, "sino"],
  [42.84, "que"],
  [42.96, "realmente"],
  [43.24, "nos"],
  [43.52, "compra"],
  [43.96, "Y"],
  [44.02, "ahí"],
  [44.14, "es"],
  [44.24, "donde"],
  [44.36, "viene"],
  [44.6, "el"],
  [49.3, "habla"],
  [49.74, "de"],
  [49.86, "los"],
  [49.98, "diferentes"],
  [50.36, "tonos"],
  [50.96, "y"],
  [51.1, "texturas"],
  [51.48, "de"],
  [51.6, "las"],
  [51.76, "bases"],
  [52.08, "y"],
  [52.42, "empiezas"],
  [52.84, "a"],
  [52.9, "hacer"],
  [53.04, "preguntas"],
  [53.52, "Y"],
  [53.58, "así"],
  [53.96, "cuando"],
  [54.08, "empiecen"],
  [54.28, "a"],
  [54.38, "contestar"],
  [54.7, "tus"],
  [54.92, "preguntas"],
  [55.34, "vas"],
  [55.54, "a"],
  [55.64, "saber"],
  [55.86, "con"],
  [56.1, "qué"],
  [56.38, "tipo"],
  [56.68, "de"],
  [56.8, "cliente"],
  [57.1, "estás"],
  [57.54, "Le"],
  [57.76, "vas"],
  [57.92, "a"],
  [58.0, "llamar"],
  [58.26, "por"],
  [58.46, "su"],
  [58.58, "nombre"],
  [58.84, "y"],
  [59.04, "al"],
  [59.18, "final"],
  [59.38, "le"],
  [59.6, "vas"],
  [59.76, "a"],
  [59.86, "vender"],
  [64.44, "No"],
  [64.72, "guardes"],
  [65.14, "lo"],
  [65.2, "mejor"],
  [65.38, "para"],
  [65.54, "el"],
  [65.64, "final"],
  [66.0, "Si"],
  [66.1, "tú"],
  [66.2, "estás"],
  [66.36, "vendiendo"],
  [66.68, "juguetes"],
  [67.2, "y"],
  [67.48, "en"],
  [67.58, "el"],
  [67.7, "minuto"],
  [67.94, "3"],
  [68.14, "de"],
  [68.3, "haber"],
  [68.4, "iniciado"],
  [68.68, "tu"],
  [68.82, "live"],
  [68.96, "entra"],
  [69.3, "otra"],
  [69.44, "persona"],
  [69.92, "vuelve"],
  [70.22, "y"],
  [70.3, "explica"],
  [70.72, "para"],
  [70.9, "quién"],
  [71.06, "es"],
  [71.24, "el"],
  [71.34, "producto"],
  [71.58, "que"],
  [71.76, "estás"],
  [71.94, "mostrando"],
  [72.66, "Porque"],
  [73.0, "cada"],
  [73.36, "segundo"],
  [73.82, "entra"],
  [74.28, "más"],
  [74.5, "gente"],
  [74.7, "nueva"],
  [74.86, "y"],
  [74.96, "es"],
  [75.04, "una"],
  [75.14, "oportunidad"],
  [75.46, "para"],
  [75.78, "venderlo"],
  [80.14, "del"],
  [80.32, "live"],
  [80.56, "no"],
  [81.0, "es"],
  [81.2, "para"],
  [81.32, "esperar"],
  [81.56, "a"],
  [81.66, "ver"],
  [81.78, "quién"],
  [81.98, "se"],
  [82.2, "conecta"],
  [83.04, "es"],
  [83.14, "para"],
  [83.3, "darle"],
  [83.44, "una"],
  [83.58, "razón"],
  [83.84, "a"],
  [84.0, "toda"],
  [84.28, "la"],
  [84.46, "persona"],
  [84.64, "que"],
  [84.8, "entra"],
  [85.08, "a"],
  [85.3, "que"],
  [85.42, "se"],
  [85.52, "quede"]
];

const heavy = (size: number, color = '#fff'): React.CSSProperties => ({fontFamily: 'P', fontWeight: 900, fontSize: size, lineHeight: 0.95, color, textShadow: sh, letterSpacing: -1});
const serif = (size: number): React.CSSProperties => ({fontFamily: 'PF', fontStyle: 'italic', fontWeight: 600, fontSize: size, lineHeight: 0.95, color: CREAM, textShadow: sh});

// título numerado: [n grande] [palabra gruesa / palabra chica]  + cursiva grande debajo
const Title: React.FC<{t: number; a: number; b: number; n: string; big: React.ReactNode; small?: React.ReactNode; script: React.ReactNode; top?: number}> = ({t, a, b, n, big, small, script, top = 1120}) => {
  if (t < a || t > b) return null;
  const out = 1 - ease(t, b - 0.25, b);
  const pn = pop(t, a), pb = pop(t, a + 0.12), ps = pop(t, a + 0.3), pc = pop(t, a + 0.45);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: out}}>
      <div style={{display: 'flex', alignItems: 'flex-end', gap: 14}}>
        <div style={{...heavy(250, CREAM), lineHeight: 0.8, transform: `scale(${pn})`, transformOrigin: 'bottom center'}}>{n}</div>
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'flex-start', paddingBottom: 8}}>
          <div style={{...heavy(104), opacity: Math.min(1, pb * 2), transform: `translateX(${(1 - pb) * 40}px)`}}>{big}</div>
          {small && <div style={{...heavy(56), marginTop: 6, opacity: Math.min(1, ps * 2), transform: `translateX(${(1 - ps) * 40}px)`}}>{small}</div>}
        </div>
      </div>
      <div style={{...serif(138), marginTop: -6, opacity: Math.min(1, pc * 2), transform: `translateY(${(1 - pc) * 30}px)`}}>{script}</div>
    </div>
  );
};

export const Primeros5: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const zi = ZOOM.filter(([a]) => t >= a).length - 1;
  const zs = ZOOM[zi][1] + 0.012 * (t - ZOOM[zi][0]);
  const cap = [...CAPS].reverse().find(([a]) => t >= a);
  const capOn = cap && t - cap[0] < 0.9;
  const ip = pop(t, 0.15), ip2 = pop(t, 0.6), ip3 = pop(t, 1.3);
  const iOut = 1 - ease(t, 2.8, 3.05);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <OffthreadVideo src={staticFile('primeros5_src.mp4')} muted style={{transform: `scale(${zs})`, transformOrigin: '540px 700px'}} />
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0) 50%, rgba(0,0,0,.32) 62%, rgba(0,0,0,.32) 82%, rgba(0,0,0,0) 100%)'}} />

      {/* gancho */}
      {t < 3.05 && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 1130, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: iOut}}>
          <div style={{display: 'flex', alignItems: 'flex-end', gap: 14}}>
            <div style={{...heavy(250, CREAM), lineHeight: 0.8, transform: `scale(${ip})`, transformOrigin: 'bottom center'}}>5</div>
            <div style={{display: 'flex', flexDirection: 'column', alignItems: 'flex-start', paddingBottom: 10}}>
              <div style={{...heavy(62), opacity: Math.min(1, ip2 * 2)}}>primeros</div>
              <div style={{...serif(118), opacity: Math.min(1, ip2 * 2)}}>minutos</div>
            </div>
          </div>
          <div style={{display: 'flex', alignItems: 'center', gap: 18, marginTop: 18, opacity: Math.min(1, ip3 * 2), transform: `scale(${0.8 + 0.2 * ip3})`}}>
            <div style={heavy(60)}>de mi</div>
            <div style={{fontFamily: 'P', fontWeight: 900, fontSize: 56, color: '#fff', background: RED, borderRadius: 16, padding: '6px 26px', boxShadow: '0 6px 20px rgba(0,0,0,.45)', display: 'flex', alignItems: 'center', gap: 12}}>
              <span style={{width: 18, height: 18, borderRadius: 9, background: '#fff', opacity: Math.floor(t * 2.5) % 2 ? 1 : 0.4}} />LIVE
            </div>
          </div>
        </div>
      )}

      <Title t={t} a={3.25} b={7.9} n="1" big={<span>No <span style={{color: RED, WebkitTextStroke: '3px #fff', paintOrder: 'stroke fill'}}>esperes</span></span>} small="a que entre" script="gente" />
      <Title t={t} a={22.5} b={27.0} n="2" big="Di" small="lo que va a" script="pasar" />
      <Title t={t} a={44.75} b={49.2} n="3" big="Toca" small="los" script="dolores" />
      <Title t={t} a={60.15} b={64.3} n="4" big="Vende" small="desde el" script="principio" />
      <Title t={t} a={76.1} b={79.9} n="5" big="Repite" small="la misma" script="rueda" />

      {/* cierre */}
      {t >= 85.85 && (() => {
        const c1 = pop(t, 85.9), c2 = pop(t, 86.3);
        return (
          <div style={{position: 'absolute', left: 0, right: 0, top: 1150, textAlign: 'center'}}>
            <div style={{...heavy(118), transform: `scale(${c1})`}}>Comenta</div>
            <div style={{...serif(150), marginTop: 4, opacity: Math.min(1, c2 * 2), transform: `translateY(${(1 - c2) * 30}px)`}}>qué vendes</div>
          </div>
        );
      })()}

      {capOn && t >= 3.0 && t < 85.85 && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 1240, textAlign: 'center', fontFamily: 'P', fontWeight: 800, fontSize: 60, color: '#fff', textShadow: sh,
          transform: `scale(${0.85 + 0.15 * ease(t, cap![0], cap![0] + 0.12)})`}}>{cap![1]}</div>
      )}
    </AbsoluteFill>
  );
};
