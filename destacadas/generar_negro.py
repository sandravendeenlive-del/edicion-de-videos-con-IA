import subprocess, os
T=dict(ink='#FFF8E7', y='#FDF7AD', b='#C9A27E', red='#FF3B4E', bg='radial-gradient(circle at 50% 45%, #1C1C1C 0%, #0E0E0E 55%, #050505 100%)')
icons={
'bodega':'''
  <path d="M6 108 Q120 34 234 108" class="s"/>
  <path d="M18 100 V204 H222 V100" class="s"/>
  <path d="M2 204 H238" class="s"/>
  <rect x="94" y="48" width="52" height="22" rx="11" class="live"/><circle cx="105" cy="59" r="4" fill="#fff"/><text x="127" y="64.5" class="lt">LIVE</text>
  <rect x="30" y="112" width="22" height="14" rx="3" class="s thin"/><rect x="188" y="112" width="22" height="14" rx="3" class="s thin"/>
  <path d="M64 204 V112 H176 V204" class="s"/>
  <path d="M64 124 H176 M64 136 H176 M64 148 H176" class="s thin"/>
  <rect x="76" y="176" width="28" height="28" rx="2" class="bx y"/><rect x="106" y="176" width="28" height="28" rx="2" class="bx b"/><rect x="136" y="176" width="28" height="28" rx="2" class="bx y"/>
  <rect x="91" y="148" width="28" height="28" rx="2" class="bx b"/><rect x="121" y="148" width="28" height="28" rx="2" class="bx y"/>
  <circle cx="200" cy="170" r="5.5" fill="#FFF8E7"/>
  <path d="M200 178 V194 M200 194 L194 204 M200 194 L206 204 M192 184 H208" class="s" style="stroke-width:5"/>
  <path d="M222 22 C223.6 33 226 35.4 237 37 C226 38.6 223.6 41 222 52 C220.4 41 218 38.6 207 37 C218 35.4 220.4 33 222 22Z" class="star"/>''',
'vendo':'''
  <rect x="68" y="28" width="104" height="184" rx="20" class="s"/>
  <path d="M106 42 H134" class="s thin"/>
  <rect x="84" y="58" width="58" height="26" rx="13" class="live"/>
  <circle cx="96" cy="71" r="4.5" fill="#fff"/>
  <text x="122" y="77.5" class="lt" style="font-size:15px">LIVE</text>
  <path d="M100 122 H140 L136 168 H104 Z" class="s y" />
  <path d="M110 122 C110 100 130 100 130 122" class="s thin"/>
  <path d="M120 186 h0" class="s"/>
  <path d="M196 70 c-6 -10 -20 -6 -18 6 c1 8 12 14 18 20 c6 -6 17 -12 18 -20 c2 -12 -12 -16 -18 -6z" class="heart"/>
  <path d="M204 122 c-4 -7 -13 -4 -12 4 c1 5 8 9 12 13 c4 -4 11 -8 12 -13 c1 -8 -8 -11 -12 -4z" class="s thin"/>
  <path d="M46 96 C36 108 36 132 46 144 M32 84 C16 104 16 136 32 156" class="s thin"/>''',
'empresas':'''
  <rect x="34" y="96" width="50" height="108" rx="4" class="s"/>
  <path d="M46 114 H72 M46 132 H72 M46 150 H72 M46 168 H72 M46 186 H72" class="s thin"/>
  <path d="M124 40 V14" class="s"/>
  <path d="M96 204 V58 L124 40 L152 58 V204" class="s"/>
  <path d="M112 66 V196 M136 66 V196" class="s thin"/>
  <rect x="160" y="76" width="48" height="128" rx="4" class="s"/>
  <path d="M172 96 L196 84 M172 120 L196 108 M172 144 L196 132 M172 168 L196 156" class="s thin"/>
  <path d="M18 204 H224" class="s"/>
  <path d="M22 176 L70 140 L100 156 L172 92" class="gap"/>
  <path d="M22 176 L70 140 L100 156 L172 92" class="arrow"/>
  <path d="M146 92 H174 V120" class="gap"/>
  <path d="M148 92 H174 V118" class="arrow"/>''',
}
def svg(n,size):
    return f'''<svg viewBox="0 0 240 240" width="{size}" height="{size}" style="overflow:visible">
<style>.s{{fill:none;stroke:{T['ink']};stroke-width:9;stroke-linecap:round;stroke-linejoin:round}}.thin{{stroke-width:6}}.op{{opacity:.35}}
.y{{fill:{T['y']}}}.b{{fill:{T['b']}}}.star{{fill:{T['y']}}}.live{{fill:{T['red']}}}.lt{{font-family:P,sans-serif;font-weight:800;font-size:14px;fill:#fff;text-anchor:middle;letter-spacing:.5px}}
.heart{{fill:{T['red']}}}.bx{{stroke:#111;stroke-width:4}}.gap{{fill:none;stroke:#121212;stroke-width:24;stroke-linecap:round;stroke-linejoin:round}}.arrow{{fill:none;stroke:{T['y']};stroke-width:11;stroke-linecap:round;stroke-linejoin:round}}</style>
{icons[n]}</svg>'''
font="@font-face{font-family:P;src:url(../remotion/public/fonts/poppins-800.woff2)}"
for n in icons:
    open(f'{n}-negro.html','w').write(f'<!doctype html><meta charset=utf-8><style>{font}html,body{{margin:0;width:1080px;height:1920px;background:{T["bg"]};display:flex;align-items:center;justify-content:center}}</style>{svg(n,560)}')
