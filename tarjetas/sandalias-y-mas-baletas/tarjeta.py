# Genera la tarjeta navideña de Sandalias y Más Baletas en dos versiones de color (rojo/verde y rosado).
import sys, pathlib
F = '/home/user/edicion-de-videos-con-ia/remotion/public/fonts'
LOGO = sys.argv[1]; OUT = pathlib.Path(sys.argv[2])
THEMES = {
  'rojo': dict(ink='#A3141C', ink2='#8A1218', plaid_bg='#EFE6CF', plaid1='rgba(30,72,44,.88)', plaid2='rgba(214,178,92,.85)', plaid3='rgba(160,20,28,.55)',
               rb='#C4161C', rd='#7A0A10', rl='#EE5258'),
  'rosado': dict(ink='#7A1747', ink2='#A8185F', plaid_bg='#FFF1F6', plaid1='rgba(232,110,160,.78)', plaid2='rgba(255,255,255,.9)', plaid3='rgba(122,23,71,.45)',
               rb='#D6337A', rd='#8E1650', rl='#F68AB9'),
}
def html(th):
    c = THEMES[th]
    return f"""<!DOCTYPE html><html><head><meta charset="utf-8"><style>
@font-face{{font-family:GV;src:url(file://{F}/greatvibes-400.woff2)}}
@font-face{{font-family:PF;font-weight:500;src:url(file://{F}/playfair-500.woff2)}}
@font-face{{font-family:PF;font-style:italic;font-weight:500;src:url(file://{F}/playfair-500i.woff2)}}
@font-face{{font-family:M;font-weight:600;src:url(file://{F}/montserrat-600.woff2)}}
html,body{{margin:0;width:1080px;height:1920px;overflow:hidden}}
.bg{{position:absolute;left:-600px;top:-600px;width:2400px;height:3200px;transform:rotate(45deg);background-color:{c['plaid_bg']};
 background-image:
  repeating-linear-gradient(0deg, transparent 0 70px, {c['plaid3']} 70px 76px, transparent 76px 150px),
  repeating-linear-gradient(90deg, transparent 0 70px, {c['plaid3']} 70px 76px, transparent 76px 150px),
  repeating-linear-gradient(0deg, transparent 0 40px, {c['plaid2']} 40px 44px, transparent 44px 150px),
  repeating-linear-gradient(90deg, transparent 0 40px, {c['plaid2']} 40px 44px, transparent 44px 150px),
  repeating-linear-gradient(0deg, {c['plaid1']} 0 52px, transparent 52px 150px),
  repeating-linear-gradient(90deg, {c['plaid1']} 0 52px, transparent 52px 150px);}}
.card{{position:absolute;left:44px;right:44px;top:70px;bottom:86px;border-radius:34px;background:#FBF6EC;box-shadow:0 18px 50px rgba(0,0,0,.35);overflow:hidden}}
.card:before{{content:'';position:absolute;inset:0;background:radial-gradient(ellipse at 50% 30%,rgba(255,255,255,.7),rgba(235,222,200,.35));}}
.grain{{position:absolute;inset:0;opacity:.18;mix-blend-mode:multiply}}
.c{{position:absolute;left:0;right:0;text-align:center;color:{c['ink']}}}
.feliz{{font-family:GV;font-size:200px;line-height:1;transform:rotate(-5deg);margin-left:-20px}}
.nav{{font-family:PF;font-weight:500;font-size:186px;line-height:1;letter-spacing:-3px;margin-top:0px}}
.pan{{font-family:M;font-weight:600;font-size:38px;letter-spacing:12px;margin-top:26px}}
.div{{display:flex;align-items:center;justify-content:center;gap:22px;margin-top:34px}}
.div i{{display:block;width:200px;height:2px;background:{c['ink']}}}
p{{font-family:PF;font-style:italic;font-weight:500;font-size:42px;line-height:1.28;margin:0 auto;width:880px;color:{c['ink']}}}
.sig1{{font-family:M;font-weight:600;font-size:30px;letter-spacing:9px}}
.sig2{{font-family:PF;font-weight:500;font-size:44px;letter-spacing:5px;margin-top:10px}}
.band{{position:absolute;left:0;right:0;top:1452px;height:64px;background:linear-gradient(180deg,{c['rd']} 0%,{c['rb']} 22%,{c['rl']} 45%,{c['rb']} 70%,{c['rd']} 100%);box-shadow:0 6px 14px rgba(0,0,0,.25)}}
</style></head><body>
<div class="bg"></div>
<div class="card"><svg class="grain" width="100%" height="100%"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="3" seed="4"/><feColorMatrix values="0 0 0 0 .5  0 0 0 0 .45  0 0 0 0 .38  0 0 0 .6 0"/></filter><rect width="100%" height="100%" filter="url(#n)"/></svg></div>
<div class="c" style="top:120px"><img src="file://{LOGO}" style="width:380px"></div>
<div class="c" style="top:400px">
  <div class="feliz">¡Feliz</div>
  <div class="nav">NAVIDAD!</div>
  <div class="pan">Y PRÓSPERO AÑO NUEVO</div>
  <div class="div"><i></i><svg width="46" height="46" viewBox="-10 -10 20 20"><path d="M0-10L1.1-1.1 10 0 1.1 1.1 0 10-1.1 1.1-10 0-1.1-1.1Z M-6-6L0 0 6 6 M6-6L0 0-6 6" fill="{c['ink']}" stroke="{c['ink']}" stroke-width=".6"/></svg><i></i></div>
</div>
<div class="c" style="top:1010px">
  <p>Gracias por elegirnos y por dejarnos acompañar cada uno de tus pasos este año. Cada par que llevaste a casa fue una alegría para nosotros.</p>
  <p style="margin-top:28px">Que esta Navidad llegue llena de amor, paz y momentos bonitos junto a quienes más quieres.</p>
</div>
<div class="band"></div>
<svg style="position:absolute;left:240px;top:1270px" width="600" height="400" viewBox="0 0 600 400">
 <defs>
  <linearGradient id="lp" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="{c['rl']}"/><stop offset=".45" stop-color="{c['rb']}"/><stop offset="1" stop-color="{c['rd']}"/></linearGradient>
  <linearGradient id="lp2" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{c['rl']}"/><stop offset=".45" stop-color="{c['rb']}"/><stop offset="1" stop-color="{c['rd']}"/></linearGradient>
  <linearGradient id="tl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="{c['rd']}"/><stop offset=".5" stop-color="{c['rl']}"/><stop offset="1" stop-color="{c['rb']}"/></linearGradient>
  <radialGradient id="kn" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="{c['rl']}"/><stop offset=".6" stop-color="{c['rb']}"/><stop offset="1" stop-color="{c['rd']}"/></radialGradient>
  <filter id="ds"><feDropShadow dx="0" dy="8" stdDeviation="8" flood-opacity=".3"/></filter>
 </defs>
 <g filter="url(#ds)">
  <path d="M292 214 C 262 270 214 330 150 392 L 206 380 L 226 400 C 268 330 300 268 312 220 Z" fill="url(#tl)"/>
  <path d="M308 214 C 338 270 386 330 450 392 L 394 380 L 374 400 C 332 330 300 268 288 220 Z" fill="url(#tl)"/>
  <path d="M300 200 C 250 120 140 60 92 110 C 52 152 92 238 168 240 C 222 242 268 224 300 200 Z" fill="url(#lp)"/>
  <path d="M300 200 C 246 168 170 130 122 140 C 150 120 230 140 300 200 Z" fill="{c['rd']}" opacity=".55"/>
  <path d="M300 200 C 350 120 460 60 508 110 C 548 152 508 238 432 240 C 378 242 332 224 300 200 Z" fill="url(#lp2)"/>
  <path d="M300 200 C 354 168 430 130 478 140 C 450 120 370 140 300 200 Z" fill="{c['rd']}" opacity=".55"/>
  <path d="M120 150 C 150 110 220 120 270 170" stroke="#fff" stroke-opacity=".28" stroke-width="6" fill="none" stroke-linecap="round"/>
  <path d="M480 150 C 450 110 380 120 330 170" stroke="#fff" stroke-opacity=".22" stroke-width="6" fill="none" stroke-linecap="round"/>
  <rect x="270" y="166" width="60" height="70" rx="22" fill="url(#kn)"/>
 </g>
</svg>
<div class="c" style="top:1680px"><div class="sig1">CON CARIÑO,</div><div class="sig2">FAMILIA SANDALIAS Y MÁS BALETAS</div></div>
</body></html>"""
for th in THEMES:
    (OUT / f'tarjeta_{th}.html').write_text(html(th))
print('ok')
