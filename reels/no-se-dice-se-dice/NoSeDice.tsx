import React from 'react';
import {AbsoluteFill, OffthreadVideo, Img, staticFile, useCurrentFrame, interpolate, spring, delayRender, continueRender} from 'remotion';

/* Reel "No se dice / Se dice" (Sandra, ventas en LIVE): tabla que se va revelando con bloques rojo/amarillo, cierre con comentario LIVE. */
if (typeof document !== 'undefined' && !document.getElementById('nsd-fonts')) {
  const st = document.createElement('style'); st.id = 'nsd-fonts';
  st.textContent = [['M', 'normal', 500, 'montserrat-500'], ['M', 'normal', 600, 'montserrat-600'], ['M', 'normal', 700, 'montserrat-700']]
    .map(([fam, sty, w, file]) => `@font-face{font-family:'${fam}';font-style:${sty};font-weight:${w};font-display:block;src:url(${staticFile('fonts/' + file + '.woff2')}) format('woff2');}`).join('');
  document.head.appendChild(st);
  const h = delayRender('nsd-fonts');
  Promise.all(['500 40px M', '600 40px M', '700 40px M'].map((x) => document.fonts.load(x, 'ÁÉÍÓÚÑáéíóúñ¿?'))).then(() => continueRender(h)).catch(() => continueRender(h));
}

const FPS = 30;
export const NOSEDICE_DURATION = 1800; // 60 s
const RED = '#FF1A1A', YEL = '#FFE100', TXT_Y = '#FFD60A';
const ease = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

// [no se dice, se dice, t_revela_izq, t_revela_der]
const ROWS: [string, string, number, number][] = [
  ['Hola, bienvenidos', 'Si eres talla L, quédate', 1.0, 3.7],
  ['Esperemos que entre más gente', 'Empiezo con el que más me piden', 6.2, 10.45],
  ['Ahorita te muestro algo', 'En 5 min te muestro el de $60.000', 13.05, 17.2],
  ['Esta blusa está divina', 'No se encoge, no se motosea, no transparenta', 20.85, 24.9],
  ['¿Qué más quieren ver?', '¿Quieren ver pantalones o shorts?', 29.6, 33.45],
  ['Precio al privado', 'De $90.000, por este live en $60.000', 36.05, 40.2],
  ['Toma pantallazo y escríbeme', 'Comenta MÍO para dejártelo', 44.3, 48.6],
];
const TOP = 960, STEP = 94, COLW = 470, GAP = 24, LEFT = (1080 - COLW * 2 - GAP) / 2;
const TABLE_OUT = 50.55;
// acercamientos: [inicio, escala]; corte seco al cambiar de "No se dice" a "Se dice"
const ZOOM: [number, number][] = [[0, 1], [3.08, 1.14], [5.32, 1], [9.76, 1.14], [12.26, 1.04], [16.52, 1.18], [20.02, 1], [24.12, 1.14],
  [28.58, 1.04], [32.78, 1.18], [35.14, 1], [39.28, 1.14], [43.48, 1.04], [47.96, 1.18], [50.6, 1.28], [54.7, 1.06]];

// palabras del cierre, una a la vez (estilo referencia)
const CAP: [number, string][] = [
  [50.66, 'Mi nombre es'], [51.0, 'Sandra Ibáñez'], [51.6, 'y ayudo a'], [52.06, 'los dueños'], [52.5, 'de negocio'], [52.92, 'a duplicar'],
  [53.36, 'sus ventas'], [53.9, 'por los LIVE'], [54.76, 'Comenta'], [55.5, 'aquí abajo'], [55.9, 'LIVE'], [56.24, 'para enviarte'],
  [56.82, 'las 10'], [57.2, 'mejores formas'], [57.92, 'de cerrar ventas'], [58.9, 'en tus LIVE'],
];

const Cell: React.FC<{t: number; at: number; x: number; y: number; color: string; children: React.ReactNode}> = ({t, at, x, y, color, children}) => {
  const w = ease(t, at, at + 0.35); // el bloque se barre de izquierda a derecha
  const txt = ease(t, at + 0.05, at + 0.3);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: COLW, height: STEP - 14}}>
      <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', opacity: txt}}>{children}</div>
      <div style={{position: 'absolute', top: 6, bottom: 6, right: 0, width: `${(1 - w) * 100}%`, background: color}} />
    </div>
  );
};

export const NoSeDice: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const tab = 1 - ease(t, TABLE_OUT, TABLE_OUT + 0.4);
  const cb = spring({frame: Math.max(0, (t - 54.7) * FPS), fps: FPS, config: {damping: 14, stiffness: 160}}) * (t >= 54.7 ? 1 : 0);
  const typed = 'LIVE'.slice(0, Math.max(0, Math.min(4, Math.floor((t - 55.85) / 0.12) + 1)));
  const sent = t > 56.7;
  const cap = [...CAP].reverse().find(([a]) => t >= a);
  const zi = ZOOM.map(([a]) => a).filter((a) => t >= a).length - 1;
  const zs = ZOOM[zi][1] + 0.015 * (t - ZOOM[zi][0]); // empuje lento dentro de cada toma
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <OffthreadVideo src={staticFile('nosedice_src.mp4')} muted style={{filter: 'brightness(.82) contrast(1.06)', transform: `scale(${zs})`, transformOrigin: '540px 520px'}} />
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,.55) 0%, rgba(0,0,0,0) 20%, rgba(0,0,0,0) 36%, rgba(0,0,0,.72) 50%, rgba(0,0,0,.86) 100%)', opacity: 0.35 + 0.65 * tab}} />

      {tab > 0 && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 96, textAlign: 'center', opacity: ease(t, 0, 0.3) * (1 - ease(t, 7.0, 7.5)), fontFamily: 'M', fontWeight: 700, color: '#fff', textShadow: '0 3px 16px rgba(0,0,0,.75)'}}>
          <div style={{fontSize: 46, letterSpacing: 2}}>LO QUE DEBES DECIR</div>
          <div style={{fontSize: 78, lineHeight: 1.05, marginTop: 4}}>en tus <span style={{color: TXT_Y}}>LIVES</span></div>
        </div>
      )}
      {tab > 0 && (
        <div style={{position: 'absolute', inset: 0, opacity: tab}}>
          <div style={{position: 'absolute', left: LEFT, top: TOP - 74, width: COLW, textAlign: 'center', fontFamily: 'M', fontWeight: 700, fontSize: 44, color: '#fff'}}>No se dice</div>
          <div style={{position: 'absolute', left: LEFT + COLW + GAP, top: TOP - 74, width: COLW, textAlign: 'center', fontFamily: 'M', fontWeight: 700, fontSize: 44, color: '#fff'}}>Se dice</div>
          {ROWS.map(([no, si, a, b], i) => (
            <React.Fragment key={i}>
              <Cell t={t} at={a} x={LEFT} y={TOP + i * STEP} color={RED}>
                <span style={{fontFamily: 'M', fontWeight: 500, fontSize: 32, lineHeight: 1.16, color: '#fff', textShadow: '0 2px 8px rgba(0,0,0,.6)'}}>“{no}”</span>
              </Cell>
              <Cell t={t} at={b} x={LEFT + COLW + GAP} y={TOP + i * STEP} color={YEL}>
                <span style={{fontFamily: 'M', fontWeight: 600, fontStyle: 'italic', fontSize: 32, lineHeight: 1.16, color: TXT_Y, textShadow: '0 2px 8px rgba(0,0,0,.6)'}}>“{si}”</span>
              </Cell>
            </React.Fragment>
          ))}
        </div>
      )}

      {cap && t >= 50.66 && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 960, textAlign: 'center', fontFamily: 'M', fontWeight: 700, fontSize: 64, color: cap[1].includes('LIVE') ? TXT_Y : '#fff', textShadow: '0 3px 14px rgba(0,0,0,.7)'}}>{cap[1]}</div>
      )}

      {t >= 54.7 && (
        <div style={{position: 'absolute', left: 120, right: 120, top: 1080, height: 120, background: '#fff', borderRadius: 30, display: 'flex', alignItems: 'center', gap: 20, padding: '0 20px',
          boxShadow: '0 14px 40px rgba(0,0,0,.45)', transform: `scale(${cb})`, opacity: Math.min(1, cb * 2)}}>
          <Img src={staticFile('nosedice_avatar.jpg')} style={{width: 84, height: 84, borderRadius: 42}} />
          <div style={{flex: 1, height: 84, borderRadius: 42, border: '2px solid #e3e3e3', display: 'flex', alignItems: 'center', padding: '0 26px', fontFamily: 'M', fontWeight: 600, fontSize: 42, color: '#222'}}>
            {typed}<span style={{width: 3, height: 46, background: '#2b6cff', marginLeft: 3, opacity: !sent && Math.floor(t * 2.5) % 2 === 0 ? 1 : 0}} />
          </div>
          <div style={{width: 96, height: 72, borderRadius: 36, background: sent ? '#3b5bff' : '#5b6dff', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${sent ? 1 + 0.15 * Math.max(0, 1 - (t - 56.7) / 0.25) : 1})`}}>
            <svg width={40} height={40} viewBox="0 0 24 24"><path d="M12 4l-7 7h4.5v9h5v-9H19z" fill="#fff" /></svg>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
