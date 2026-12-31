// Tarjeta 9:16 de horario de fin de año para El Botalón (HTML -> PNG a 2x con Playwright).
// Uso: node tarjeta.mjs <logo.png> <salida.png>
import {createRequire} from 'node:module';
const {chromium} = createRequire(import.meta.url)('playwright');
import path from 'node:path';
import fs from 'node:fs';
import os from 'node:os';
const [logo, out] = process.argv.slice(2);
const F = path.resolve('../../remotion/public/fonts');
const font = (fam, w, sty, file) => `@font-face{font-family:'${fam}';font-weight:${w};font-style:${sty};src:url(file://${F}/${file}.woff2)}`;
let r = 7; const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647;
const sparks = Array.from({length: 70}, () => { const s = 3 + rnd() * 7; return `<i style="left:${rnd() * 1080}px;top:${rnd() * 1920}px;width:${s}px;height:${s}px;opacity:${0.25 + rnd() * 0.6}"></i>`; }).join('');
const bulbs = Array.from({length: 15}, (_, i) => { const c = ['#FFD34D', '#FFFFFF', '#2BD46B', '#FF8A8A'][i % 4]; return `<b style="left:${i * 76 + 10}px;background:${c};box-shadow:0 0 18px 6px ${c}88"></b>`; }).join('');
const html = `<!doctype html><html><head><meta charset="utf-8"><style>
${font('P', 800, 'normal', 'poppins-800')}${font('P', 900, 'normal', 'poppins-900')}${font('PF', 600, 'italic', 'playfair-600i')}${font('GV', 400, 'normal', 'greatvibes-400')}
*{margin:0;padding:0;box-sizing:border-box} body{width:1080px;height:1920px;overflow:hidden}
.bg{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 38%,#c3121b 0%,#8e0a12 45%,#4a0408 100%)}
.sp i{position:absolute;border-radius:50%;background:#FFE7A3;box-shadow:0 0 8px #FFD36B}
.wire{position:absolute;top:0;left:0;width:1080px;height:90px}
.lights b{position:absolute;top:40px;width:18px;height:26px;border-radius:50%}
.wrap{position:absolute;left:90px;right:90px;top:105px;text-align:center;color:#fff}
.logo{width:620px;filter:drop-shadow(0 18px 40px rgba(0,0,0,.45))}
.tag{display:inline-block;font:900 46px P;letter-spacing:6px;color:#8e0a12;background:#FFF0B3;padding:6px 34px 8px;border-radius:12px;box-shadow:0 8px 22px rgba(0,0,0,.3)}
.date{font:800 44px P;margin-top:18px}
.sm{font:600 italic 56px PF;color:#FFF0B3;margin-top:8px}
.big{font:900 150px P;line-height:1;letter-spacing:-4px;color:#FFD36B;text-shadow:0 0 30px rgba(255,200,90,.45),0 8px 20px rgba(0,0,0,.45)}
.no{font:900 92px P;white-space:nowrap;line-height:1.02;letter-spacing:-2px;text-shadow:0 8px 20px rgba(0,0,0,.45)}
.hr{width:520px;height:3px;margin:36px auto;background:linear-gradient(90deg,transparent,#FFD36B,transparent)}
.nv{font:800 46px P;margin-top:26px} .nv b{color:#FFD36B;font-weight:900}
.hb{display:inline-block;margin-top:14px;font:900 50px P;color:#8e0a12;background:#FFF0B3;padding:6px 30px 10px;border-radius:14px;box-shadow:0 8px 22px rgba(0,0,0,.3)}
.fe{font:400 90px GV;line-height:1.1;margin-top:40px;text-shadow:0 0 22px rgba(255,80,80,.6),0 4px 14px rgba(0,0,0,.5)}
.gr{font:800 34px P;opacity:.92;margin-top:4px}
</style></head><body>
<div class="bg"></div><div class="sp">${sparks}</div>
<svg class="wire"><path d="M -20 16 ${Array.from({length: 16}, (_, i) => `Q ${i * 76 + 18} 70 ${(i + 1) * 76 - 20} 16`).join(' ')}" stroke="#2a0a0a" stroke-width="3" fill="none"/></svg><div class="lights">${bulbs}</div>
<div class="wrap">
  <img class="logo" src="file://${path.resolve(logo)}">
  <div style="margin-top:155px"><span class="tag">HOY</span></div>
  <div class="date">31 de diciembre</div>
  <div class="sm">atendemos hasta las</div>
  <div class="big">2:00 p.&nbsp;m.</div>
  <div class="hr"></div>
  <span class="tag">MAÑANA</span>
  <div class="date">1 de enero</div>
  <div class="no">NO LABORAMOS</div>
  <div class="nv">Nos vemos el <b>sábado 02</b></div>
  <div class="sm" style="font-size:44px;margin-top:4px">en nuestro horario habitual</div>
  <div class="hb">5:00 a.&nbsp;m. a 1:00 p.&nbsp;m.</div>
  <div class="fe">¡Feliz Año Nuevo!</div><div class="big" style="font-size:108px;margin-top:-4px">2027</div>
  <div class="gr">Gracias por preferirnos</div>
</div></body></html>`;
const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 1080, height: 1920}, deviceScaleFactor: 2});
const tmp = path.join(os.tmpdir(), 'botalon_tarjeta.html'); fs.writeFileSync(tmp, html);
await p.goto('file://' + tmp, {waitUntil: 'load'}); await p.evaluate(() => document.fonts.ready);
await p.screenshot({path: out}); await b.close(); console.log('ok', out);
