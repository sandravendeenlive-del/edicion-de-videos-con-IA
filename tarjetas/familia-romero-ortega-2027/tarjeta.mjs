// Tarjeta 9:16 para la familia Romero Ortega: gracias por el 2026, perdón entre hermanos, bendición y Feliz 2027.
// Uso: NODE_PATH=$(npm root -g) node tarjeta.mjs <salida.png>   (PNG 2160×3840)
import {createRequire} from 'node:module';
import path from 'node:path'; import fs from 'node:fs'; import os from 'node:os';
const {chromium} = createRequire(import.meta.url)('playwright');
const [out] = process.argv.slice(2);
const F = path.resolve('../../remotion/public/fonts');
const font = (fam, w, sty, file) => `@font-face{font-family:'${fam}';font-weight:${w};font-style:${sty};src:url(file://${F}/${file}.woff2)}`;
let r = 11; const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647;
const sparks = Array.from({length: 90}, () => { const s = 2 + rnd() * 6; return `<i style="left:${rnd() * 1080}px;top:${rnd() * 1920}px;width:${s}px;height:${s}px;opacity:${0.2 + rnd() * 0.7}"></i>`; }).join('');
const html = `<!doctype html><html><head><meta charset="utf-8"><style>
${font('P', 700, 'normal', 'poppins-700')}${font('P', 900, 'normal', 'poppins-900')}${font('PF', 500, 'normal', 'playfair-500')}${font('PF', 500, 'italic', 'playfair-500i')}${font('PF', 600, 'italic', 'playfair-600i')}${font('GV', 400, 'normal', 'greatvibes-400')}${font('M', 600, 'normal', 'montserrat-600')}
*{margin:0;padding:0;box-sizing:border-box} body{width:1080px;height:1920px;overflow:hidden}
.bg{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 20%,#2c3a6b 0%,#141d3d 45%,#070b1c 100%)}
.glow{position:absolute;left:-200px;right:-200px;top:-260px;height:900px;background:radial-gradient(ellipse at 50% 40%,rgba(255,214,130,.38) 0%,rgba(255,214,130,0) 62%)}
.sp i{position:absolute;border-radius:50%;background:#FFE7A3;box-shadow:0 0 10px #FFD36B}
.frame{position:absolute;inset:46px;border:2px solid rgba(255,211,107,.55);border-radius:28px}
.frame2{position:absolute;inset:62px;border:1px solid rgba(255,211,107,.25);border-radius:20px}
.wrap{position:absolute;left:100px;right:100px;top:200px;text-align:center;color:#fff}
.g{color:#FFD36B}
.t1{font:600 italic 60px PF;color:#FFF0B3}
.y{font:900 210px P;line-height:.95;letter-spacing:-6px;background:linear-gradient(180deg,#FFF3C9 0%,#FFD36B 55%,#C9962E 100%);-webkit-background-clip:text;color:transparent;filter:drop-shadow(0 8px 22px rgba(0,0,0,.5))}
.t2{font:500 italic 44px PF;line-height:1.35;margin-top:22px;color:#fff}
.orn{margin:48px auto;font:400 40px PF;color:#FFD36B;letter-spacing:18px}
.body{font:500 44px PF;line-height:1.42;color:#fff}
.body b{font:600 italic 48px PF;color:#FFF0B3}
.fe{font:400 118px GV;line-height:1;margin-top:60px;color:#fff;text-shadow:0 0 26px rgba(255,211,107,.55),0 4px 14px rgba(0,0,0,.6)}
.y2{font:900 150px P;line-height:.95;letter-spacing:-4px;margin-top:4px;background:linear-gradient(180deg,#FFF3C9 0%,#FFD36B 55%,#C9962E 100%);-webkit-background-clip:text;color:transparent;filter:drop-shadow(0 8px 22px rgba(0,0,0,.5))}
.fam{margin-top:56px;font:700 30px M;letter-spacing:8px;color:#FFD36B}
.fam2{font:400 92px GV;color:#fff;line-height:1.05;margin-top:6px;text-shadow:0 4px 14px rgba(0,0,0,.6)}
</style></head><body>
<div class="bg"></div><div class="glow"></div><div class="sp">${sparks}</div><div class="frame"></div><div class="frame2"></div>
<div class="wrap">
  <div class="t1">Gracias, Dios, por el</div>
  <div class="y">2026</div>
  <div class="t2">por lo vivido, lo aprendido<br>y por volver a encontrarnos</div>
  <div class="orn">✦ ✦ ✦</div>
  <div class="body">Que el <b>perdón</b> sane lo que<br>la distancia separó, y que el<br><b>amor de hermanos</b> sea más fuerte<br>que cualquier diferencia.</div>
  <div class="body" style="margin-top:34px">Que <b>Dios bendiga</b> cada uno de nuestros<br>hogares, a nuestros hijos y a los que vienen.</div>
  <div class="fe">¡Feliz Año Nuevo!</div>
  <div class="y2">2027</div>
  <div class="fam">CON AMOR, LA FAMILIA</div>
  <div class="fam2">Romero Ortega</div>
</div></body></html>`;
const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 1080, height: 1920}, deviceScaleFactor: 2});
const tmp = path.join(os.tmpdir(), 'romero_tarjeta.html'); fs.writeFileSync(tmp, html);
await p.goto('file://' + tmp, {waitUntil: 'load'}); await p.evaluate(() => document.fonts.ready);
await p.screenshot({path: out}); await b.close(); console.log('ok', out);
