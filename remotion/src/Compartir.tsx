import React from 'react';
import {AbsoluteFill, OffthreadVideo, staticFile, useCurrentFrame, interpolate, delayRender, continueRender} from 'remotion';

/* Video del compartir de fin de año v3: montaje de momentos al inicio y las palabras sobre momentos de la noche. ~63 s. */
if (typeof document !== 'undefined' && !document.getElementById('cmp-fonts')) {
  const st = document.createElement('style'); st.id = 'cmp-fonts';
  st.textContent = [['M', 'normal', 600, 'montserrat-600'], ['M', 'normal', 700, 'montserrat-700'], ['PF', 'italic', 500, 'playfair-500i']]
    .map(([fam, sty, w, file]) => `@font-face{font-family:'${fam}';font-style:${sty};font-weight:${w};font-display:block;src:url(${staticFile('fonts/' + file + '.woff2')}) format('woff2');}`).join('');
  document.head.appendChild(st);
  const h = delayRender('cmp-fonts');
  Promise.all(['600 40px M', '700 40px M', 'italic 500 40px PF'].map((x) => document.fonts.load(x, 'áéíóúñ¿'))).then(() => continueRender(h)).catch(() => continueRender(h));
}

export const SHOW_SUBS = false;
export const COMPARTIR_DURATION = 2011; // 67.05 s
const FPS = 30, YEL = '#FFD84D';
const ease = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: (x) => 1 - Math.pow(1 - x, 3)});
const sh = '0 3px 18px rgba(0,0,0,.65), 0 0 2px rgba(0,0,0,.5)';
const Y = ({children}: {children: React.ReactNode}) => <span style={{color: YEL}}>{children}</span>;

const SUBS: [number, number, React.ReactNode][] = [
  [7.90, 11.10, <>Llegar al final de un año<br />nos invita a mirar atrás</>],
  [11.10, 13.95, <>y recordar todo<br />lo que <Y>hemos vivido</Y></>],
  [14.20, 18.80, <>Agradezco a cada uno de ustedes<br />por el trabajo que hacen</>],
  [18.90, 22.15, <>Yo sé que lo hacen<br />de <Y>corazón</Y></>],
  [22.20, 26.40, <>Una empresa no se construye<br />solo con instalaciones,<br />productos o ventas…</>],
  [26.40, 31.30, <>se construye principalmente<br />con <Y>personas</Y></>],
  [31.40, 34.20, <>Los resultados son importantes,</>],
  [34.20, 36.95, <>pero las <Y>personas</Y><br />que los hacen posibles<br />son mucho más importantes</>],
  [37.05, 43.70, <>Los veo como mis colaboradores,<br />porque somos como una <Y>familia</Y></>],
  [43.85, 46.90, <>Más allá de un equipo de trabajo,<br />hay una <Y>familia</Y></>],
  [47.00, 48.90, <>¿Cómo definirías este año<br />en una palabra?</>],
  [56.95, 63.55, <>Que el próximo año llegue<br />cargado de nuevas oportunidades<br />y <Y>sueños cumplidos</Y></>],
];
const WORDS: [number, number, string][] = [[53.30, 55.70, 'GRATITUD'], [55.80, 56.95, 'ESFUERZO']];

export const Compartir: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const vis = (a: number, b: number) => Math.min(ease(t, a, a + 0.25), 1 - ease(t, b - 0.2, b));
  const intro = 1 - ease(t, 3.4, 3.8), outro = ease(t, 63.95, 64.55);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <OffthreadVideo src={staticFile('compartir_cut.mp4')} muted />
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0) 62%, rgba(0,0,0,.45) 78%, rgba(0,0,0,.25) 100%)'}} />
      <AbsoluteFill style={{background: 'rgba(0,0,0,.35)', opacity: outro}} />
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0) 55%, rgba(0,0,0,.6) 80%, rgba(0,0,0,.4) 100%)', opacity: intro}} />

      {/* intro */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 1210, textAlign: 'center', color: '#fff', textShadow: sh, opacity: intro}}>
        <div style={{fontFamily: 'M', fontWeight: 700, fontSize: 30, letterSpacing: 9, opacity: ease(t, 0.15, 0.6)}}>COMPARTIR DE FIN DE AÑO</div>
        <div style={{fontFamily: 'M', fontWeight: 700, fontSize: 190, lineHeight: 1, letterSpacing: -6, color: YEL, marginTop: 6, transform: `scale(${0.9 + 0.1 * ease(t, 0.3, 1.1)})`, opacity: ease(t, 0.3, 0.8)}}>2026</div>
        <div style={{fontFamily: 'PF', fontStyle: 'italic', fontWeight: 500, fontSize: 56, marginTop: 6, opacity: ease(t, 0.9, 1.4)}}>un año para recordar</div>
      </div>

      {/* subtítulos */}
      {SHOW_SUBS && SUBS.map(([a, b, txt], i) => {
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
        <div style={{fontFamily: 'PF', fontStyle: 'italic', fontWeight: 500, fontSize: 70, transform: `translateY(${(1 - ease(t, 64.05, 64.65)) * 24}px)`}}>Vamos por el</div>
        <div style={{fontFamily: 'M', fontWeight: 700, fontSize: 230, lineHeight: 1, letterSpacing: -8, color: YEL, transform: `scale(${0.9 + 0.1 * ease(t, 64.35, 65.25)})`, opacity: ease(t, 64.35, 64.85)}}>2027</div>
        <div style={{fontFamily: 'M', fontWeight: 700, fontSize: 30, letterSpacing: 9, marginTop: 18, opacity: ease(t, 65.05, 65.55)}}>¡ÉXITOS PARA TODOS!</div>
      </div>
    </AbsoluteFill>
  );
};
