import React from 'react';
import {AbsoluteFill, OffthreadVideo, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig, spring, interpolate, delayRender, continueRender} from 'remotion';
import words from './rutina_words.json';

if (typeof document !== 'undefined' && !document.getElementById('brand-fonts')) {
  const st = document.createElement('style');
  st.id = 'brand-fonts';
  st.textContent = [['Poppins', 700, 'poppins-700'], ['Poppins', 800, 'poppins-800'], ['Poppins', 900, 'poppins-900'], ['Caveat', 700, 'caveat-700']]
    .map(([fam, w, file]) => `@font-face{font-family:'${fam}';font-weight:${w};font-display:block;src:url(${staticFile('fonts/' + file + '.woff2')}) format('woff2');}`).join('');
  document.head.appendChild(st);
  const h = delayRender('brand-fonts');
  Promise.all(['700 40px Poppins', '800 40px Poppins', '900 40px Poppins', '700 40px Caveat'].map((x) => document.fonts.load(x, 'áéíóúñ¿?✓')))
    .then(() => continueRender(h)).catch(() => continueRender(h));
}

export const RUTINA_DURATION = 1407; // 46.9 s
const FPS = 30;
const LILA = '#C9B2F2', LILA_D = '#8F6BD6', LILA_L = '#EFE6FF', GOLD = '#F6D77A';
const W: {w: string; start: number; end: number}[] = (words as any[]).map((x) => ({w: x.w.trim(), start: x.start / 1000, end: x.end / 1000}));

const glow = '0 0 18px rgba(143,107,214,.55), 0 4px 18px rgba(0,0,0,.45)';
const sh = '0 3px 14px rgba(0,0,0,.5)';

/* ---------- utilidades ---------- */
const useT = () => useCurrentFrame() / FPS;
const pop = (t: number, at: number, d = 9) => (t < at ? 0 : spring({frame: (t - at) * FPS, fps: FPS, config: {damping: d, stiffness: 180, mass: 0.6}}));
const fadeOut = (t: number, end: number) => interpolate(t, [end - 0.18, end], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

const Star: React.FC<{x: number; y: number; s?: number; at: number; c?: string}> = ({x, y, s = 34, at, c = '#fff'}) => {
  const t = useT();
  const p = pop(t, at, 8);
  const tw = 0.75 + 0.25 * Math.sin((t - at) * 7 + x);
  return (
    <svg viewBox="0 0 20 20" style={{position: 'absolute', left: x - s / 2, top: y - s / 2, width: s, height: s, transform: `scale(${p * tw}) rotate(${(t - at) * 40}deg)`, filter: 'drop-shadow(0 0 6px rgba(201,178,242,.9))'}}>
      <path d="M10 0 C11 7 13 9 20 10 C13 11 11 13 10 20 C9 13 7 11 0 10 C7 9 9 7 10 0Z" fill={c} />
    </svg>
  );
};

/* Título grande mezclando letra a mano + palabra fuerte (como las referencias) */
const Big: React.FC<{from: number; to: number; script?: string; main: string; size?: number; color?: string; y?: number; stars?: boolean; scriptAfter?: boolean}> = ({from, to, script, main, size = 120, color = '#fff', y = 250, stars = true, scriptAfter}) => {
  const t = useT();
  if (t < from || t > to) return null;
  const p = pop(t, from + 0.08, 10), ps = pop(t, from, 12), o = fadeOut(t, to);
  const sc = script ? <div style={{fontFamily: 'Caveat', fontWeight: 700, fontSize: size * 0.55, color: LILA_L, textShadow: glow, transform: `translateY(${(1 - ps) * 20}px)`, opacity: ps, lineHeight: 1}}>{script}</div> : null;
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: y, textAlign: 'center', opacity: o}}>
      {!scriptAfter && sc}
      <div style={{display: 'inline-block', fontFamily: 'Poppins', fontWeight: 900, fontSize: size, lineHeight: 1.02, letterSpacing: -2, color,
        textShadow: color === '#fff' ? glow : `0 0 0 #fff, 0 6px 24px rgba(0,0,0,.35)`, WebkitTextStroke: color === '#fff' ? undefined : '3px #fff',
        transform: `scale(${0.6 + 0.4 * p})`, opacity: Math.min(1, p * 1.5)}}>{main}</div>
      {scriptAfter && sc}
      {stars && <>
        <Star x={170} y={y - 10} at={from + 0.15} /><Star x={920} y={y + size * 0.9} s={26} at={from + 0.25} c={LILA_L} /><Star x={930} y={y - 20} s={20} at={from + 0.35} />
      </>}
    </div>
  );
};

/* Etiqueta flotante alrededor de ella */
const Tag: React.FC<{from: number; to: number; x: number; y: number; text: string; icon?: 'star' | 'check' | 'clock'; rot?: number; big?: boolean}> = ({from, to, x, y, text, icon = 'star', rot = 0, big}) => {
  const t = useT();
  if (t < from || t > to) return null;
  const p = pop(t, from, 9), o = fadeOut(t, to);
  const bob = Math.sin((t - from) * 2.2 + x) * 6;
  const fs = big ? 50 : 40;
  const ic = icon === 'check'
    ? <svg viewBox="0 0 24 24" style={{width: fs * 0.9, height: fs * 0.9}}><circle cx="12" cy="12" r="11" fill={LILA_D} /><path d="M6.5 12.5l3.5 3.5 7.5-8" stroke="#fff" strokeWidth="2.8" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
    : icon === 'clock'
      ? <svg viewBox="0 0 24 24" style={{width: fs * 0.9, height: fs * 0.9}}><circle cx="12" cy="12" r="10" fill="none" stroke={LILA_D} strokeWidth="2.6" /><path d="M12 6.5V12l3.8 2.4" stroke={LILA_D} strokeWidth="2.6" fill="none" strokeLinecap="round" /></svg>
      : <svg viewBox="0 0 20 20" style={{width: fs * 0.8, height: fs * 0.8}}><path d="M10 0 C11 7 13 9 20 10 C13 11 11 13 10 20 C9 13 7 11 0 10 C7 9 9 7 10 0Z" fill={LILA_D} /></svg>;
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) translateY(${bob}px) rotate(${rot}deg) scale(${p})`, opacity: o,
      display: 'flex', alignItems: 'center', gap: 12, background: 'rgba(255,255,255,.93)', border: `3px solid ${LILA}`, borderRadius: 999, padding: `${fs * 0.24}px ${fs * 0.6}px ${fs * 0.28}px ${fs * 0.4}px`,
      boxShadow: '0 10px 30px rgba(60,30,110,.30)', fontFamily: 'Poppins', fontWeight: 800, fontSize: fs, color: '#4B2F86', whiteSpace: 'nowrap'}}>
      {ic}{text}
    </div>
  );
};

/* Garabato: círculo a mano */
const Circle: React.FC<{from: number; to: number; x: number; y: number; w: number; h: number; c?: string}> = ({from, to, x, y, w, h, c = GOLD}) => {
  const t = useT();
  if (t < from || t > to) return null;
  const d = interpolate(t, [from, from + 0.45], [0, 1], {extrapolateRight: 'clamp'});
  return (
    <svg viewBox="0 0 200 100" preserveAspectRatio="none" style={{position: 'absolute', left: x - w / 2, top: y - h / 2, width: w, height: h, opacity: fadeOut(t, to), overflow: 'visible'}}>
      <path d="M150 12 C 95 -4, 18 8, 10 48 C 4 82, 70 96, 120 92 C 180 86, 198 56, 186 32 C 176 14, 140 6, 112 10" fill="none" stroke={c} strokeWidth="5" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - d} />
    </svg>
  );
};

/* Flecha a mano */
const Arrow: React.FC<{from: number; to: number; x: number; y: number; w?: number; rot?: number; c?: string}> = ({from, to, x, y, w = 160, rot = 0, c = '#fff'}) => {
  const t = useT();
  if (t < from || t > to) return null;
  const d = interpolate(t, [from, from + 0.35], [0, 1], {extrapolateRight: 'clamp'});
  return (
    <svg viewBox="0 0 160 90" style={{position: 'absolute', left: x, top: y, width: w, height: w * 0.56, transform: `rotate(${rot}deg)`, opacity: fadeOut(t, to), overflow: 'visible', filter: 'drop-shadow(0 3px 8px rgba(0,0,0,.45))'}}>
      <path d="M6 18 C 50 4, 110 20, 140 70" fill="none" stroke={c} strokeWidth="6" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - d} />
      <path d="M118 62 L141 73 L146 48" fill="none" stroke={c} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" opacity={d > 0.95 ? 1 : 0} />
    </svg>
  );
};

/* Nota tipo celular (referencia 1) */
const Note: React.FC<{from: number; to: number; x: number; y: number; lines: string[]}> = ({from, to, x, y, lines}) => {
  const t = useT();
  if (t < from || t > to) return null;
  const p = pop(t, from, 10);
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${p}) rotate(-3deg)`, opacity: fadeOut(t, to), background: '#fff', borderRadius: 22, border: `4px solid ${LILA}`,
      padding: '14px 26px 16px 22px', boxShadow: '0 12px 30px rgba(60,30,110,.3)', fontFamily: 'Poppins', fontWeight: 700, fontSize: 36, color: '#3E2A70', lineHeight: 1.25, whiteSpace: 'pre'}}>
      {lines.map((l, i) => <div key={i}>{i === 0 ? '• ' : ''}{l}</div>)}
    </div>
  );
};

/* Texto en curva (referencia 3: "Siempre con aire frío") */
const Curve: React.FC<{from: number; to: number; text: string; y: number}> = ({from, to, text, y}) => {
  const t = useT();
  if (t < from || t > to) return null;
  const n = text.length, shown = Math.floor(interpolate(t, [from, from + 0.5], [0, n], {extrapolateRight: 'clamp'}));
  return (
    <svg viewBox="0 0 1080 400" style={{position: 'absolute', left: 0, top: y, width: 1080, height: 400, opacity: fadeOut(t, to), overflow: 'visible'}}>
      <defs><path id="arc" d="M200 330 Q 540 30 880 330" /></defs>
      <text style={{fontFamily: 'Poppins', fontWeight: 800, fontSize: 66, fill: '#fff', filter: 'drop-shadow(0 0 10px rgba(143,107,214,.8)) drop-shadow(0 3px 8px rgba(0,0,0,.5))'}}>
        <textPath href="#arc" startOffset="50%" textAnchor="middle">{text.slice(0, shown)}<tspan fill="transparent">{text.slice(shown)}</tspan></textPath>
      </text>
    </svg>
  );
};

/* ---------- subtítulos cortos arriba de la cabeza ---------- */
const BIG: [number, number][] = [[2.1, 4.0], [4.0, 7.2], [7.8, 10.0], [10.06, 12.4], [18.06, 20.4], [25.0, 26.35], [26.38, 28.8], [29.6, 30.5], [32.46, 34.0], [39.1, 39.9], [40.85, 42.45], [42.46, 46.9]];
const KEY = /^(cabello|calva|caída|mascarilla|cebolla|hidratar|nutrir|biotina|queratina|aminoácidos|shampoo|raíz|limpiar|acondicionador|puntas|desenredar|suavidad|tónico|caspa|seco|enjuagar)$/i;
type Chunk = {text: string[]; start: number; end: number};
const chunks: Chunk[] = (() => {
  const out: Chunk[] = []; let cur: string[] = []; let st = 0;
  W.forEach((x, i) => {
    if (!cur.length) st = x.start;
    cur.push(x.w);
    const next = W[i + 1];
    const brk = /[.,]$/.test(x.w) || cur.length >= 3 || !next || next.start - x.end > 0.25;
    if (brk) { out.push({text: cur, start: st, end: next ? Math.min(next.start, x.end + 0.6) : x.end + 0.6}); cur = []; }
  });
  return out;
})();

const Captions: React.FC = () => {
  const t = useT();
  if (BIG.some(([a, b]) => t >= a && t < b)) return null;
  const c = chunks.find((k) => t >= k.start && t < k.end);
  if (!c) return null;
  const p = pop(t, c.start, 13);
  return (
    <div style={{position: 'absolute', left: 60, right: 60, top: 270, textAlign: 'center', transform: `translateY(${(1 - p) * 14}px)`, opacity: Math.min(1, p * 1.6)}}>
      <span style={{fontFamily: 'Poppins', fontWeight: 800, fontSize: 54, color: '#fff', textShadow: sh, letterSpacing: -0.5}}>
        {c.text.map((w, i) => {
          const clean = w.replace(/[.,]/g, '');
          const k = KEY.test(clean);
          return <span key={i} style={k ? {color: LILA_L, textShadow: glow} : undefined}>{clean.toLowerCase()}{i < c.text.length - 1 ? ' ' : ''}</span>;
        })}
      </span>
    </div>
  );
};

/* ---------- final: llamado a la acción ---------- */
const CTA: React.FC = () => {
  const t = useT();
  if (t < 42.46) return null;
  const p1 = pop(t, 42.5, 12), p2 = pop(t, 44.1, 9);
  const b = Math.abs(Math.sin((t - 44.1) * 4)) * 22;
  return (
    <>
      <div style={{position: 'absolute', left: 0, right: 0, top: 250, textAlign: 'center'}}>
        <div style={{fontFamily: 'Caveat', fontWeight: 700, fontSize: 76, color: LILA_L, textShadow: glow, opacity: p1, transform: `translateY(${(1 - p1) * 20}px)`}}>¿quieres probarla?</div>
        <div style={{fontFamily: 'Poppins', fontWeight: 900, fontSize: 92, color: '#fff', textShadow: glow, letterSpacing: -2, lineHeight: 1.02, transform: `scale(${p2})`}}>Dale click<br />aquí abajo</div>
      </div>
      {t > 44.1 && <svg viewBox="0 0 60 90" style={{position: 'absolute', left: 500, top: 1430 + b, width: 80, height: 120, filter: 'drop-shadow(0 0 10px rgba(143,107,214,.9)) drop-shadow(0 4px 8px rgba(0,0,0,.4))'}}>
        <path d="M30 6V78M10 56l20 22 20-22" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>}
      <Star x={190} y={260} at={42.6} /><Star x={900} y={330} s={28} at={42.8} c={LILA_L} /><Star x={160} y={520} s={22} at={44.3} /><Star x={930} y={540} s={30} at={44.4} />
    </>
  );
};

/* ---------- tres palabras finales ---------- */
const Trio: React.FC = () => {
  const t = useT();
  if (t < 40.85 || t > 42.45) return null;
  const items: [string, number][] = [['hermoso', 40.9], ['suave', 41.52], ['radiante', 41.94]];
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 230, textAlign: 'center', opacity: fadeOut(t, 42.45)}}>
      {items.map(([w, at], i) => {
        const p = pop(t, at, 9);
        return <div key={w} style={{fontFamily: i === 1 ? 'Caveat' : 'Poppins', fontWeight: i === 1 ? 700 : 900, fontSize: i === 1 ? 110 : 96, lineHeight: 1.05, letterSpacing: i === 1 ? 0 : -2,
          color: i === 2 ? LILA : '#fff', WebkitTextStroke: i === 2 ? '3px #fff' : undefined, textShadow: glow, transform: `scale(${p})`, opacity: Math.min(1, p * 1.5)}}>{w}</div>;
      })}
      <Star x={200} y={40} at={41.0} /><Star x={880} y={160} s={28} at={41.6} c={LILA_L} /><Star x={240} y={300} s={24} at={42.0} /><Star x={860} y={330} s={34} at={42.0} />
    </div>
  );
};

/* ---------- sonidos ---------- */
const SFX: [number, string, number][] = [
  [3.55, 'hit.wav', 0.35], [4.05, 'pop.wav', 0.3], [8.95, 'shimmer.wav', 0.3], [10.1, 'pop.wav', 0.3],
  [13.88, 'pop.wav', 0.28], [14.34, 'pop.wav', 0.28], [14.76, 'pop.wav', 0.28], [16.42, 'tap.wav', 0.35],
  [18.1, 'pop.wav', 0.3], [19.44, 'air.wav', 0.2], [22.64, 'tap.wav', 0.35], [25.4, 'pop.wav', 0.3],
  [26.42, 'pop.wav', 0.3], [29.7, 'shimmer.wav', 0.3], [30.52, 'correct.wav', 0.18], [31.64, 'correct.wav', 0.18],
  [32.5, 'pop.wav', 0.3], [34.3, 'pop.wav', 0.28], [35.02, 'pop.wav', 0.28], [39.16, 'air.wav', 0.2],
  [40.92, 'pop.wav', 0.28], [41.56, 'pop.wav', 0.28], [41.96, 'shimmer.wav', 0.32], [44.16, 'pop.wav', 0.3],
];

export const Rutina: React.FC = () => {
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <OffthreadVideo src={staticFile('rutina.mp4')} />
      {SFX.map(([at, f, v], i) => <Sequence key={i} from={Math.round(at * FPS)} durationInFrames={60}><Audio src={staticFile(f)} volume={v} /></Sequence>)}

      {/* velo muy suave arriba para que se lean los textos */}
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(20,10,35,.38) 0%, rgba(20,10,35,.12) 26%, rgba(20,10,35,0) 38%)'}} />

      <Captions />

      {/* gancho */}
      <Arrow from={0.3} to={2.1} x={700} y={170} w={170} rot={-150} />
      <Big from={2.1} to={4.0} script="antes casi me quedo" main="CALVA" size={150} color={LILA} y={240} />
      {/* rutina */}
      <Big from={4.0} to={7.2} script="mi rutina" main="Capilar" size={130} y={240} />
      <Tag from={5.8} to={7.2} x={540} y={520} text="línea de cebolla" />
      <Big from={7.8} to={10.0} script="adiós a la" main="CAÍDA" size={140} color={LILA} y={240} />

      {/* paso 1 */}
      <Big from={10.06} to={12.4} script="paso 1" main="Mascarilla" size={118} y={240} />
      <Tag from={13.88} to={17.9} x={270} y={900} text="Biotina" rot={-4} />
      <Tag from={14.34} to={17.9} x={800} y={1060} text="Queratina" rot={3} />
      <Tag from={14.76} to={17.9} x={300} y={1230} text="Aminoácidos" rot={-2} />
      <Note from={16.4} to={17.95} x={330} y={500} lines={['20 minutos', '  y enjuago']} />
      <Circle from={16.5} to={17.95} x={320} y={482} w={330} h={170} />

      {/* paso 2 */}
      <Big from={18.06} to={20.4} script="paso 2" main="Shampoo" size={130} y={240} />
      <Tag from={19.44} to={22.3} x={790} y={760} text="raíz a medios" icon="star" />
      <Arrow from={19.6} to={22.3} x={560} y={790} w={150} rot={150} />
      <Note from={22.6} to={24.9} x={790} y={760} lines={['3 minutos más']} />
      <Big from={25.0} to={26.35} script="ayuda a disminuir la" main="caída" size={120} color={LILA} y={240} stars={false} />

      {/* paso 3 */}
      <Big from={26.38} to={28.8} script="paso 3" main="Acondicionador" size={98} y={240} />
      <Tag from={28.4} to={29.6} x={540} y={520} text="medios a puntas" />
      <Big from={29.6} to={30.5} script="con" main="Vitamina E" size={110} color={GOLD} y={240} />
      <Tag from={30.52} to={32.4} x={290} y={950} text="desenreda" icon="check" rot={-3} />
      <Tag from={31.64} to={32.4} x={790} y={1090} text="suavidad" icon="check" rot={3} />

      {/* paso 4 */}
      <Big from={32.46} to={34.0} script="último paso" main="Tónico" size={130} y={240} />
      <Tag from={34.3} to={36.9} x={260} y={640} text="anti caída" icon="check" rot={-4} big />
      <Tag from={35.02} to={36.9} x={820} y={760} text="anti caspa" icon="check" rot={4} big />
      <Tag from={36.1} to={37.0} x={540} y={1560} text="sobre cabello seco" icon="star" />
      <Curve from={39.1} to={39.9} text="sin enjuagar" y={150} />

      <Trio />
      <CTA />
    </AbsoluteFill>
  );
};
