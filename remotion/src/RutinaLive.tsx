import React from 'react';
import {AbsoluteFill, OffthreadVideo, Audio, Img, Sequence, staticFile, useCurrentFrame, spring, interpolate, delayRender, continueRender} from 'remotion';
import words from './rutina_live_words.json';
import prodFrames from './rutina_prod.json';

/* Tipografía según las referencias: sans limpia (Montserrat), caligrafía elegante (Great Vibes) */
if (typeof document !== 'undefined' && !document.getElementById('rutina-fonts')) {
  const st = document.createElement('style');
  st.id = 'rutina-fonts';
  st.textContent = [['Montserrat', 500, 'montserrat-500'], ['Montserrat', 600, 'montserrat-600'], ['Montserrat', 700, 'montserrat-700'], ['GreatVibes', 400, 'greatvibes-400']]
    .map(([fam, w, file]) => `@font-face{font-family:'${fam}';font-weight:${w};font-display:block;src:url(${staticFile('fonts/' + file + '.woff2')}) format('woff2');}`).join('');
  document.head.appendChild(st);
  const h = delayRender('rutina-fonts');
  Promise.all(['500 40px Montserrat', '600 40px Montserrat', '700 40px Montserrat', '400 40px GreatVibes'].map((x) => document.fonts.load(x, 'áéíóúñ¿?')))
    .then(() => continueRender(h)).catch(() => continueRender(h));
}

export const RUTINA_LIVE_DURATION = 1406; // 46.9 s
const FPS = 30;
const LILA = '#CDB6F5', LILA_D = '#8C67D4', LILA_L = '#F1E8FF';
const MS = 'Montserrat', GV = 'GreatVibes';
const W: {w: string; start: number; end: number}[] = (words as any[]).map((x) => ({w: x.w.trim(), start: x.start / 1000, end: x.end / 1000}));
const PROD = new Set<number>(prodFrames as number[]);

const soft = '0 2px 4px rgba(0,0,0,.25), 0 4px 22px rgba(0,0,0,.40)';
/* letra pastel con brillo (como "GEL" / "capilar" de la referencia) */
const pastel = (size: number): React.CSSProperties => ({
  background: `linear-gradient(180deg, #FFFFFF 0%, ${LILA_L} 30%, ${LILA} 75%, #B79BEB 100%)`, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent',
  WebkitTextStroke: `${Math.max(1.5, size / 70)}px rgba(255,255,255,.95)`, filter: `drop-shadow(0 0 ${size / 9}px rgba(205,182,245,.95)) drop-shadow(0 3px 8px rgba(60,30,110,.35))`,
});

const useT = () => useCurrentFrame() / FPS;
const pop = (t: number, at: number, d = 10) => (t < at ? 0 : spring({frame: (t - at) * FPS, fps: FPS, config: {damping: d, stiffness: 170, mass: 0.6}}));
const fadeOut = (t: number, end: number) => interpolate(t, [end - 0.16, end], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

/* ---------- adornos ---------- */
const Glitter: React.FC<{x: number; y: number; s?: number; at: number}> = ({x, y, s = 40, at}) => {
  const t = useT(); const p = pop(t, at, 8); const tw = 0.7 + 0.3 * Math.sin((t - at) * 8 + x);
  return (
    <svg viewBox="0 0 40 40" style={{position: 'absolute', left: x - s / 2, top: y - s / 2, width: s, height: s, transform: `scale(${p * tw}) rotate(${(t - at) * 30}deg)`, filter: 'drop-shadow(0 0 5px rgba(255,255,255,.9)) drop-shadow(0 0 10px rgba(205,182,245,.8))'}}>
      <defs><linearGradient id="gl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" /><stop offset=".5" stopColor="#E9E4F2" /><stop offset="1" stopColor="#B9AFC9" /></linearGradient></defs>
      <path d="M20 0 C21.5 13 27 18.5 40 20 C27 21.5 21.5 27 20 40 C18.5 27 13 21.5 0 20 C13 18.5 18.5 13 20 0Z" fill="url(#gl)" stroke="#fff" strokeWidth=".8" />
    </svg>
  );
};
const Heart: React.FC<{x: number; y: number; s?: number; at: number; rot?: number}> = ({x, y, s = 64, at, rot = 10}) => {
  const t = useT(); const d = interpolate(t, [at, at + 0.4], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  if (t < at) return null;
  return (
    <svg viewBox="0 0 64 56" style={{position: 'absolute', left: x, top: y, width: s, height: s * 0.875, transform: `rotate(${rot}deg)`, overflow: 'visible', filter: 'drop-shadow(0 2px 6px rgba(0,0,0,.35))'}}>
      <path d="M32 52 C 10 36, 2 24, 6 13 C 10 3, 25 2, 32 14 C 39 2, 54 3, 58 13 C 62 24, 54 36, 32 52Z" fill="none" stroke="#fff" strokeWidth="3.2" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - d} />
    </svg>
  );
};
const Pearl: React.FC<{x: number; y: number; s?: number; at: number}> = ({x, y, s = 70, at}) => {
  const t = useT(); const p = pop(t, at, 9);
  return <div style={{position: 'absolute', left: x - s / 2, top: y - s / 2, width: s, height: s, borderRadius: '50%', transform: `scale(${p})`,
    background: 'radial-gradient(circle at 34% 30%, #FFFFFF 0%, #F6EEFF 28%, #D9C7F7 62%, #B49AE6 100%)', boxShadow: '0 4px 14px rgba(60,30,110,.35), inset 0 -4px 10px rgba(120,80,190,.35)'}}>
    <div style={{position: 'absolute', inset: s * 0.22, borderRadius: '50%', border: `${s * 0.05}px solid rgba(255,255,255,.75)`}} />
  </div>;
};

/* ---------- títulos: línea fina + palabra fuerte (estilo referencias) ---------- */
type Style = 'bold' | 'pastel' | 'script';
const Title: React.FC<{from: number; to: number; small?: string; main: string; size?: number; style?: Style; y?: number; deco?: 'heart' | 'pearl' | 'stars' | 'none'}> = ({from, to, small, main, size = 112, style = 'bold', y = 230, deco = 'stars'}) => {
  const t = useT();
  if (t < from || t > to) return null;
  const ps = pop(t, from, 14), pm = pop(t, from + 0.1, 11), o = fadeOut(t, to);
  const mainStyle: React.CSSProperties = style === 'script'
    ? {fontFamily: GV, fontWeight: 400, fontSize: size * 1.45, color: '#fff', textShadow: `0 0 14px rgba(255,255,255,.55), ${soft}`, lineHeight: 1.1}
    : style === 'pastel'
      ? {fontFamily: MS, fontWeight: 700, fontSize: size, letterSpacing: -2, lineHeight: 1.02, ...pastel(size)}
      : {fontFamily: MS, fontWeight: 700, fontSize: size, letterSpacing: -2.5, lineHeight: 1.02, color: '#fff', textShadow: soft};
  const reveal = style === 'script' ? `inset(-30% ${(1 - interpolate(t, [from + 0.05, from + 0.6], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})) * 100}% -30% -5%)` : undefined;
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: y, textAlign: 'center', opacity: o}}>
      {small && <div style={{fontFamily: MS, fontWeight: 500, fontSize: Math.max(50, size * 0.44), color: '#fff', textShadow: soft, letterSpacing: -0.5, lineHeight: 1.05,
        opacity: ps, transform: `translateY(${(1 - ps) * 16}px)`}}>{small}</div>}
      <div style={{position: 'relative', display: 'inline-block'}}>
        <div style={{...mainStyle, transform: style === 'script' ? undefined : `scale(${0.7 + 0.3 * pm})`, opacity: style === 'script' ? 1 : Math.min(1, pm * 1.6), clipPath: reveal, padding: '0 10px'}}>{main}</div>
        {deco === 'heart' && <div style={{position: 'absolute', left: '100%', top: 0}}><Heart x={size * 0.05} y={size * 0.3} s={66} at={from + 0.35} rot={14} /></div>}
        {deco === 'pearl' && <Pearl x={-size * 0.42} y={size * 0.5} s={size * 0.6} at={from + 0.05} />}
      </div>
      {deco !== 'none' && <>
        <Glitter x={150} y={size * 0.3} at={from + 0.2} s={44} /><Glitter x={940} y={size * 1.1} at={from + 0.3} s={32} /><Glitter x={905} y={-10} at={from + 0.4} s={22} />
      </>}
    </div>
  );
};

/* Etiqueta flotante (beneficios alrededor) */
const Tag: React.FC<{from: number; to: number; x: number; y: number; text: string; icon?: 'star' | 'check'; rot?: number; big?: boolean}> = ({from, to, x, y, text, icon = 'star', rot = 0, big}) => {
  const t = useT();
  if (t < from || t > to) return null;
  const p = pop(t, from, 9), o = fadeOut(t, to), bob = Math.sin((t - from) * 2.2 + x) * 6, fs = big ? 46 : 38;
  const ic = icon === 'check'
    ? <svg viewBox="0 0 24 24" style={{width: fs * 0.95, height: fs * 0.95}}><circle cx="12" cy="12" r="11" fill={LILA_D} /><path d="M6.5 12.5l3.5 3.5 7.5-8" stroke="#fff" strokeWidth="2.8" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
    : <svg viewBox="0 0 20 20" style={{width: fs * 0.8, height: fs * 0.8}}><path d="M10 0 C11 7 13 9 20 10 C13 11 11 13 10 20 C9 13 7 11 0 10 C7 9 9 7 10 0Z" fill={LILA_D} /></svg>;
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) translateY(${bob}px) rotate(${rot}deg) scale(${p})`, opacity: o,
      display: 'flex', alignItems: 'center', gap: 12, background: 'rgba(255,255,255,.94)', borderRadius: 999, padding: `${fs * 0.28}px ${fs * 0.62}px ${fs * 0.3}px ${fs * 0.42}px`,
      boxShadow: '0 0 0 3px rgba(205,182,245,.9), 0 0 22px rgba(205,182,245,.75), 0 10px 26px rgba(60,30,110,.28)', fontFamily: MS, fontWeight: 700, fontSize: fs, color: '#4A2F84', whiteSpace: 'nowrap', letterSpacing: -0.3}}>
      {ic}{text}
    </div>
  );
};

/* Garabato: círculo a mano */
const Circle: React.FC<{from: number; to: number; x: number; y: number; w: number; h: number}> = ({from, to, x, y, w, h}) => {
  const t = useT();
  if (t < from || t > to) return null;
  const d = interpolate(t, [from, from + 0.45], [0, 1], {extrapolateRight: 'clamp'});
  return (
    <svg viewBox="0 0 200 100" preserveAspectRatio="none" style={{position: 'absolute', left: x - w / 2, top: y - h / 2, width: w, height: h, opacity: fadeOut(t, to), overflow: 'visible', filter: 'drop-shadow(0 0 6px rgba(246,215,122,.7))'}}>
      <path d="M150 12 C 95 -4, 18 8, 10 48 C 4 82, 70 96, 120 92 C 180 86, 198 56, 186 32 C 176 14, 140 6, 112 10" fill="none" stroke="#F6D77A" strokeWidth="5" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - d} />
    </svg>
  );
};
const Arrow: React.FC<{from: number; to: number; x: number; y: number; w?: number; rot?: number}> = ({from, to, x, y, w = 160, rot = 0}) => {
  const t = useT();
  if (t < from || t > to) return null;
  const d = interpolate(t, [from, from + 0.35], [0, 1], {extrapolateRight: 'clamp'});
  return (
    <svg viewBox="0 0 160 90" style={{position: 'absolute', left: x, top: y, width: w, height: w * 0.56, transform: `rotate(${rot}deg)`, opacity: fadeOut(t, to), overflow: 'visible', filter: 'drop-shadow(0 3px 8px rgba(0,0,0,.45))'}}>
      <path d="M6 18 C 50 4, 110 20, 140 70" fill="none" stroke="#fff" strokeWidth="5.5" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - d} />
      <path d="M118 62 L141 73 L146 48" fill="none" stroke="#fff" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" opacity={d > 0.95 ? 1 : 0} />
    </svg>
  );
};
/* Nota tipo celular (referencia 1) */
const Note: React.FC<{from: number; to: number; x: number; y: number; lines: string[]}> = ({from, to, x, y, lines}) => {
  const t = useT();
  if (t < from || t > to) return null;
  const p = pop(t, from, 10);
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${p}) rotate(-3deg)`, opacity: fadeOut(t, to), background: '#fff', borderRadius: 22,
      boxShadow: '0 0 0 4px rgba(205,182,245,.95), 0 12px 30px rgba(60,30,110,.3)', padding: '14px 26px 16px 22px', fontFamily: MS, fontWeight: 600, fontSize: 36, color: '#3E2A70', lineHeight: 1.3, whiteSpace: 'pre'}}>
      {lines.map((l, i) => <div key={i}>{l}</div>)}
    </div>
  );
};
/* Texto en curva (referencia 3) */
const Curve: React.FC<{from: number; to: number; text: string; y: number}> = ({from, to, text, y}) => {
  const t = useT();
  if (t < from || t > to) return null;
  const n = text.length, shown = Math.floor(interpolate(t, [from, from + 0.45], [0, n], {extrapolateRight: 'clamp'}));
  return (
    <svg viewBox="0 0 1080 400" style={{position: 'absolute', left: 0, top: y, width: 1080, height: 400, opacity: fadeOut(t, to), overflow: 'visible'}}>
      <defs><path id="arc" d="M200 330 Q 540 30 880 330" /></defs>
      <text style={{fontFamily: MS, fontWeight: 600, fontSize: 64, fill: '#fff', filter: 'drop-shadow(0 0 10px rgba(205,182,245,.9)) drop-shadow(0 3px 8px rgba(0,0,0,.45))'}}>
        <textPath href="#arc" startOffset="50%" textAnchor="middle">{text.slice(0, shown)}<tspan fill="transparent">{text.slice(shown)}</tspan></textPath>
      </text>
    </svg>
  );
};

/* ---------- subtítulos cortos (sans limpia, palabra clave en lila pastel) ---------- */
const BIG: [number, number][] = [[2.1, 4.0], [4.0, 7.2], [7.8, 10.0], [10.06, 12.4], [18.06, 20.4], [25.0, 26.35], [26.38, 28.8], [29.6, 30.5], [32.46, 34.0], [39.1, 39.9], [40.85, 42.45], [42.46, 46.9]];
const KEY = /^(cabello|calva|caída|mascarilla|cebolla|hidratar|nutrir|biotina|queratina|aminoácidos|shampoo|raíz|limpiar|acondicionador|puntas|desenredar|suavidad|tónico|caspa|seco|enjuagar)$/i;
type Chunk = {text: string[]; start: number; end: number};
const chunks: Chunk[] = (() => {
  const out: Chunk[] = []; let cur: string[] = []; let st = 0;
  W.forEach((x, i) => {
    if (!cur.length) st = x.start;
    cur.push(x.w);
    const next = W[i + 1];
    if (/[.,]$/.test(x.w) || cur.length >= 3 || !next || next.start - x.end > 0.25) { out.push({text: cur, start: st, end: next ? Math.min(next.start, x.end + 0.6) : x.end + 0.6}); cur = []; }
  });
  return out;
})();
const Captions: React.FC = () => {
  const t = useT();
  if (BIG.some(([a, b]) => t >= a && t < b)) return null;
  const c = chunks.find((k) => t >= k.start && t < k.end);
  if (!c) return null;
  const p = pop(t, c.start, 14);
  return (
    <div style={{position: 'absolute', left: 60, right: 60, top: 270, textAlign: 'center', transform: `translateY(${(1 - p) * 12}px)`, opacity: Math.min(1, p * 1.6)}}>
      <span style={{fontFamily: MS, fontWeight: 600, fontSize: 52, color: '#fff', textShadow: soft, letterSpacing: -0.6}}>
        {c.text.map((w, i) => {
          const clean = w.replace(/[.,]/g, ''); const k = KEY.test(clean);
          return <span key={i} style={k ? {fontWeight: 700, color: '#E4D4FF', textShadow: `0 0 12px rgba(160,120,235,.9), ${soft}`} : undefined}>{clean.toLowerCase()}{i < c.text.length - 1 ? ' ' : ''}</span>;
        })}
      </span>
    </div>
  );
};

/* ---------- final ---------- */
const Trio: React.FC = () => {
  const t = useT();
  if (t < 40.85 || t > 42.45) return null;
  const p1 = pop(t, 40.9), p2 = pop(t, 41.52), r = interpolate(t, [41.94, 42.35], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1340, textAlign: 'center', opacity: fadeOut(t, 42.45)}}>
      <div style={{fontFamily: MS, fontWeight: 500, fontSize: 64, color: '#fff', textShadow: soft, opacity: p1, transform: `scale(${0.8 + 0.2 * p1})`}}>hermoso</div>
      <div style={{fontFamily: MS, fontWeight: 700, fontSize: 104, letterSpacing: -2, lineHeight: 1.05, ...pastel(104), opacity: Math.min(1, p2 * 1.5), transform: `scale(${0.7 + 0.3 * p2})`}}>suave</div>
      <div style={{fontFamily: GV, fontSize: 150, color: '#fff', lineHeight: 1.0, textShadow: `0 0 16px rgba(255,255,255,.6), ${soft}`, clipPath: `inset(-30% ${(1 - r) * 100}% -30% -5%)`}}>Radiante</div>
      <Glitter x={250} y={330} at={42.0} s={54} /><Glitter x={840} y={300} at={42.1} s={40} /><Glitter x={790} y={60} at={41.0} s={30} /><Glitter x={280} y={110} at={41.6} s={26} />
    </div>
  );
};
const CTA: React.FC = () => {
  const t = useT();
  if (t < 42.46) return null;
  const p1 = pop(t, 42.55, 13), p2 = pop(t, 44.3, 10), p3 = pop(t, 45.36, 10);
  const blink = 0.55 + 0.45 * Math.abs(Math.sin((t - 44.3) * 3.2));
  const dark = `0 2px 14px rgba(40,20,70,.9), ${soft}`;
  return (
    <>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1250, textAlign: 'center'}}>
        <div style={{fontFamily: MS, fontWeight: 500, fontSize: 56, color: '#fff', textShadow: dark, opacity: p1, transform: `translateY(${(1 - p1) * 16}px)`}}>¿quieres comprarlo</div>
        <div style={{fontFamily: GV, fontSize: 140, color: '#fff', lineHeight: 1.0, textShadow: `0 2px 16px rgba(40,20,70,.9), 0 0 16px rgba(255,255,255,.5), ${soft}`, clipPath: `inset(-30% ${(1 - interpolate(t, [43.6, 44.2], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})) * 100}% -30% -5%)`}}>ya mismo?</div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1480, textAlign: 'center'}}>
        <div style={{display: 'inline-flex', alignItems: 'center', gap: 18, fontFamily: MS, fontWeight: 700, fontSize: 54, color: '#4A2F84', background: 'rgba(255,255,255,.96)', borderRadius: 999, padding: '12px 42px 14px 34px',
          boxShadow: '0 0 0 3px rgba(205,182,245,.9), 0 0 26px rgba(205,182,245,.8)', transform: `scale(${p2})`}}>
          <span style={{width: 26, height: 26, borderRadius: '50%', background: '#FF2D55', boxShadow: `0 0 ${10 + 10 * blink}px rgba(255,45,85,${blink})`, opacity: blink}} />
          entra al <span style={{color: '#FF2D55', fontWeight: 800}}>LIVE</span>
        </div>
      </div>
      {t >= 45.36 && <div style={{position: 'absolute', left: 0, right: 0, top: 1590, textAlign: 'center', transform: `scale(${p3})`}}>
        <div style={{display: 'inline-flex', alignItems: 'center', gap: 10, fontFamily: MS, fontWeight: 700, fontSize: 44, color: '#fff', textShadow: dark}}>
          <svg viewBox="0 0 20 20" style={{width: 34, height: 34}}><path d="M10 0 C11 7 13 9 20 10 C13 11 11 13 10 20 C9 13 7 11 0 10 C7 9 9 7 10 0Z" fill="#E4D4FF" /></svg>
          <span style={{color: '#E4D4FF'}}>precios especiales</span>
          <svg viewBox="0 0 20 20" style={{width: 34, height: 34}}><path d="M10 0 C11 7 13 9 20 10 C13 11 11 13 10 20 C9 13 7 11 0 10 C7 9 9 7 10 0Z" fill="#E4D4FF" /></svg>
        </div>
      </div>}
      <Glitter x={180} y={1330} at={42.7} s={48} /><Glitter x={900} y={1430} at={42.9} s={36} /><Heart x={850} y={1250} at={43.0} s={60} rot={12} />
    </>
  );
};

/* ---------- resaltado de luz blanca en el producto (máscaras precalculadas) ---------- */
const ProductGlow: React.FC = () => {
  const f = useCurrentFrame();
  if (!PROD.has(f)) return null;
  return <Img src={staticFile(`prod/o_${String(f).padStart(5, '0')}.png`)} style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920}} />;
};


/* destello de luz suave sobre el producto (momentos sin máscara limpia) */
const LightFlash: React.FC<{at: number; x: number; y: number; r?: number}> = ({at, x, y, r = 380}) => {
  const t = useT(); const d = t - at;
  if (d < 0 || d > 1.3) return null;
  const glow = interpolate(d, [0, 0.25, 0.7, 1.3], [0, 0.85, 0.5, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const sw = interpolate(d, [0.1, 0.95], [-1.2, 1.2], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return <>
    <div style={{position: 'absolute', left: x - r, top: y - r * 1.3, width: r * 2, height: r * 2.6, borderRadius: '50%', mixBlendMode: 'screen', opacity: glow,
      background: 'radial-gradient(closest-side, rgba(255,255,255,.55), rgba(241,232,255,.25) 55%, rgba(241,232,255,0) 100%)'}} />
    <div style={{position: 'absolute', left: x - r, top: y - r * 1.3, width: r * 2, height: r * 2.6, overflow: 'hidden', mixBlendMode: 'screen', opacity: glow,
      WebkitMaskImage: 'radial-gradient(closest-side, #000 60%, transparent 100%)'}}>
      <div style={{position: 'absolute', left: `${sw * 100}%`, top: '-20%', width: '40%', height: '140%', transform: 'rotate(22deg)',
        background: 'linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,.75), rgba(255,255,255,0))'}} />
    </div>
    <Glitter x={x - r * 0.55} y={y - r * 0.7} at={at + 0.15} s={46} /><Glitter x={x + r * 0.6} y={y - r * 0.2} at={at + 0.3} s={36} /><Glitter x={x + r * 0.3} y={y + r * 0.8} at={at + 0.45} s={28} />
  </>;
};

/* ---------- efectos de sonido (más presentes: la pista ya trae música) ---------- */
const SFX: [number, string, number][] = [
  [3.58, 'pop_l.wav', 0.8],
  [13.88, 'pop_l.wav', 0.8], [14.34, 'pop_l.wav', 0.8], [14.76, 'pop_l.wav', 0.8], [16.42, 'pop_l.wav', 0.8],
  [19.44, 'pop_l.wav', 0.8], [22.64, 'pop_l.wav', 0.8],
  [30.52, 'pop_l.wav', 0.8], [31.64, 'pop_l.wav', 0.8],
  [34.3, 'pop_l.wav', 0.8], [35.02, 'pop_l.wav', 0.8], [36.1, 'pop_l.wav', 0.8],
  [41.52, 'pop_l.wav', 0.8], [43.62, 'pop_l.wav', 0.8], [44.3, 'pop_l.wav', 0.8], [45.36, 'pop_l.wav', 0.8],
];

export const RutinaLive: React.FC = () => (
  <AbsoluteFill style={{background: '#000'}}>
    <OffthreadVideo src={staticFile('rutina_live.mp4')} volume={0.85} />
    {SFX.map(([at, f, v], i) => <Sequence key={i} from={Math.round(at * FPS)} durationInFrames={75}><Audio src={staticFile(f)} volume={v} /></Sequence>)}
    <ProductGlow />
    <LightFlash at={4.65} x={330} y={980} r={330} />
    <LightFlash at={16.55} x={460} y={520} r={330} />
    <LightFlash at={27.05} x={300} y={820} r={340} />
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(20,10,35,.34) 0%, rgba(20,10,35,.10) 26%, rgba(20,10,35,0) 38%)'}} />

    <Captions />

    {/* gancho */}
    <Arrow from={0.3} to={2.1} x={820} y={800} w={200} rot={95} />
    <Title from={2.1} to={4.0} small="antes casi me quedo" main="calva" size={150} style="pastel" deco="heart" />
    {/* rutina */}
    <Title from={4.55} to={7.2} small="mi rutina" main="Capilar" size={120} style="script" deco="stars" y={1330} />
    <Title from={7.8} to={10.0} small="adiós a la" main="caída" size={140} style="pastel" deco="stars" y={1300} />

    {/* paso 1 */}
    <Title from={10.06} to={12.4} small="paso 1" main="Mascarilla" size={112} deco="pearl" />
    <Tag from={13.88} to={17.9} x={790} y={1260} text="Biotina" rot={-4} />
    <Tag from={14.34} to={17.9} x={830} y={1420} text="Queratina" rot={3} />
    <Tag from={14.76} to={17.9} x={770} y={1580} text="Aminoácidos" rot={-2} />
    <Note from={16.4} to={17.95} x={330} y={500} lines={['20 minutos', 'y enjuago']} />
    <Circle from={16.5} to={17.95} x={325} y={500} w={340} h={180} />

    {/* paso 2 */}
    <Title from={18.06} to={20.4} small="paso 2" main="Shampoo" size={120} deco="pearl" />
    <Tag from={19.44} to={21.4} x={790} y={760} text="raíz a medios" />
    <Arrow from={19.6} to={21.4} x={560} y={790} w={150} rot={150} />
    <Note from={22.6} to={24.9} x={790} y={760} lines={['3 minutos más']} />
    <Title from={25.0} to={26.35} small="ayuda a disminuir la" main="caída" size={120} style="pastel" deco="none" />

    {/* paso 3 */}
    <Title from={26.38} to={28.8} small="paso 3" main="Acondicionador" size={96} deco="pearl" />
    <Title from={29.6} to={30.5} small="con" main="Vitamina E" size={100} style="script" deco="stars" />
    <Tag from={30.52} to={32.4} x={790} y={1380} text="desenreda" icon="check" rot={-3} />
    <Tag from={31.64} to={32.4} x={820} y={1540} text="suavidad" icon="check" rot={3} />

    {/* paso 4 */}
    <Title from={32.46} to={34.0} small="último paso" main="Tónico" size={124} deco="pearl" />
    <Tag from={34.3} to={36.9} x={260} y={640} text="anti caída" icon="check" rot={-4} big />
    <Tag from={35.02} to={36.9} x={820} y={760} text="anti caspa" icon="check" rot={4} big />
    <Tag from={36.1} to={37.0} x={540} y={1560} text="sobre cabello seco" />
    <Curve from={39.1} to={39.9} text="sin enjuagar" y={150} />

    <Trio />
    <CTA />
  </AbsoluteFill>
);
