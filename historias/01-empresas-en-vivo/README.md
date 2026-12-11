# Historia: "Estas empresas ya venden en vivo conmigo"

- Video original: Drive (1080x1920, 19 s, sin audio).
- `difuminar.py` genera el filtro de ffmpeg que difumina números de teléfono y comentarios (nombres de usuarios) en cada clip de live.
- `titulo.html` → `titulo.png`: tarjeta café con "empresas" y "en vivo" resaltados en amarillo mantequilla, fija todo el video (aparece con fade de 0.35 s).
- Composición: `ffmpeg -i blurred.mp4 -loop 1 -i titulo.png -filter_complex "[1:v]format=rgba,fade=t=in:st=0:d=0.35:alpha=1[t];[0:v][t]overlay=0:0:shortest=1"`
