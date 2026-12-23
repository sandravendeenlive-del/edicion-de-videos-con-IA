import React from 'react';
import {AbsoluteFill, OffthreadVideo, staticFile, useCurrentFrame, interpolate, delayRender, continueRender} from 'remotion';

/* Video del compartir de fin de año: frases clave de las palabras + momentos. ~59 s. */
if (typeof document !== 'undefined' && !document.getElementById('cmp-fonts')) {
  const st = document.createElement('style'); st.id = 'cmp-fonts';
  st.textContent = [['M', 'normal', 600, 'montserrat-600'], ['M', 'normal', 700, 'montserrat-700'], ['PF', 'italic', 500, 'playfair-500i']]
    .map(([fam, sty, w, file]) => `@font-face{font-family:'${fam}';font-style:${sty};font-weight:${w};font-display:block;src:url(${staticFile('fonts/' + file + '.woff2')}) format('woff2');}`).join('');
  document.head.appendChild(st);
  const h = delayRender('cmp-fonts');
  Promise.all(['600 40px M', '700 40px M', 'italic 500 40px PF'].map((x) => document.fonts.load(x, 'áéíóúñ¿'))).then(() => continueRender(h)).catch(() => continueRender(h));
}

export const COMPARTIR_DURATION = 1749; // 58.3 s
const FPS = 30, YEL = '#FFD84D';
const ease = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: (x) => 1 - Math.pow(1 - x, 3)});
const sh = '0 3px 18px rgba(0,0,0,.65), 0 0 2px rgba(0,0,0,.5)';
const Y = ({children}: {children: React.ReactNode}) => <span style={{color: YEL}}>{children}</span>;

const SUBS: [number, number, React.ReactNode][] = [
  [2.7, 5.9, <>Llegar al final de un año<br />nos invita a mirar atrás</>],
  [5.9, 8.75, <>y recordar todo<br />lo que <Y>hemos vivido</Y></>],
  [9.0, 13.6, <>Agradezco a cada uno de ustedes<br />por el trabajo que hacen</>],
  [13.7, 16.95, <>Yo sé que lo hacen<br />de <Y>corazón</Y></>],
  [17.00, 21.20, <>Una empresa no se construye<br />solo con instalaciones,<br />productos o ventas…</>],
  [21.20, 26.10, <>se construye principalmente<br />con <Y>personas</Y></>],
  [26.20, 29.00, <>Los resultados son importantes,</>],
  [29.00, 31.75, <>pero las <Y>personas</Y><br />que los hacen posibles<br />son mucho más importantes</>],
  [31.85, 38.50, <>Los veo como mis colaboradores,<br />porque somos como una <Y>familia</Y></>],
  [38.65, 41.70, <>Más allá de un equipo de trabajo,<br />hay una <Y>familia</Y></>],
  [41.80, 44.00, <>¿Cómo definirías este año<br />en una palabra?</>],
  [48.20, 54.80, <>Que el próximo año llegue<br />cargado de nuevas oportunidades<br />y <Y>sueños cumplidos</Y></>],
];
const WORDS: [number, number, string][] = [[44.05, 45.90, 'GRATITUD'], [45.90, 47.00, 'ESFUERZO'], [47.00, 48.20, 'PASIÓN']];

export const Compartir: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const vis = (a: number, b: number) => Math.min(ease(t, a, a + 0.25), 1 - ease(t, b - 0.2, b));
  const intro = 1 - ease(t, 2.3, 2.6), outro = ease(t, 55.2, 55.8);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <OffthreadVideo src={staticFile('compartir_cut.mp4')} muted />
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0) 62%, rgba(0,0,0,.45) 78%, rgba(0,0,0,.25) 100%)'}} />
      <AbsoluteFill style={{background: 'rgba(0,0,0,.35)', opacity: Math.max(intro, outro)}} />

      {/* intro */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 760, textAlign: 'center', color: '#fff', textShadow: sh, opacity: intro}}>
        <div style={{fontFamily: 'M', fontWeight: 700, fontSize: 30, letterSpacing: 9, opacity: ease(t, 0.15, 0.6)}}>COMPARTIR DE FIN DE AÑO</div>
        <div style={{fontFamily: 'M', fontWeight: 700, fontSize: 230, lineHeight: 1, letterSpacing: -8, color: YEL, marginTop: 10, transform: `scale(${0.9 + 0.1 * ease(t, 0.3, 1.1)})`, opacity: ease(t, 0.3, 0.8)}}>2026</div>
        <div style={{fontFamily: 'PF', fontStyle: 'italic', fontWeight: 500, fontSize: 56, marginTop: 6, opacity: ease(t, 0.9, 1.4)}}>un año para recordar</div>
      </div>

      {/* subtítulos */}
      {SUBS.map(([a, b, txt], i) => {
        const o = vis(a, b);
        if (o <= 0) return null;
        return (
          <div key={i} style={{position: 'absolute', left: 50, right: 50, top: 1380, textAlign: 'center', color: '#fff', fontFamily: 'M', fontWeight: 700, fontSize: 46, lineHeight: 1.25, whiteSpace: 'nowrap', textShadow: sh, opacity: o, transform: `translateY(${(1 - ease(t, a, a + 0.3)) * 14}px)`}}>{txt}</div>
        );
      })}

      {/* una palabra */}
      {WORDS.map(([a, b, w]) => {
        const o = vis(a, b);
        if (o <= 0) return null;
        return (
          <div key={w} style={{position: 'absolute', left: 0, right: 0, top: 1330, textAlign: 'center', fontFamily: 'M', fontWeight: 700, fontSize: 150, letterSpacing: 4, color: YEL, textShadow: sh, opacity: o, transform: `scale(${0.85 + 0.15 * ease(t, a, a + 0.35)})`}}>{w}</div>
        );
      })}

      {/* cierre */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 740, textAlign: 'center', color: '#fff', textShadow: sh, opacity: outro}}>
        <div style={{fontFamily: 'PF', fontStyle: 'italic', fontWeight: 500, fontSize: 70, transform: `translateY(${(1 - ease(t, 55.3, 55.9)) * 24}px)`}}>Vamos por el</div>
        <div style={{fontFamily: 'M', fontWeight: 700, fontSize: 230, lineHeight: 1, letterSpacing: -8, color: YEL, transform: `scale(${0.9 + 0.1 * ease(t, 55.6, 56.5)})`, opacity: ease(t, 55.6, 56.1)}}>2027</div>
        <div style={{fontFamily: 'M', fontWeight: 700, fontSize: 30, letterSpacing: 9, marginTop: 18, opacity: ease(t, 56.3, 56.8)}}>¡ÉXITOS PARA TODOS!</div>
      </div>
    </AbsoluteFill>
  );
};
