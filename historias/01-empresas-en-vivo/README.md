# Historia: "Estas empresas ya venden en vivo conmigo"

- Video original: Drive (1080x1920, 19 s, sin audio). Sin difuminar (pedido de la usuaria).
- `titulo.html` → `titulo.png`: tarjeta café con "empresas" y "en vivo" resaltados en amarillo mantequilla, fija todo el video (fade de 0.35 s).
- Composición: `ffmpeg -i original.mov -loop 1 -i titulo.png -filter_complex "[1:v]format=rgba,fade=t=in:st=0:d=0.35:alpha=1[t];[0:v][t]overlay=0:0:shortest=1"`
