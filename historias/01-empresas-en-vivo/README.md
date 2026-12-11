# Historia: "Estas empresas ya venden en vivo conmigo"

- Video original: Drive (1080x1920, 19 s, sin audio). Sin difuminar (pedido de la usuaria).
- `titulo.html` → `titulo.png`: título blanco sin caja, "empresas" y "en vivo" en etiquetas amarillo mantequilla inclinadas (punto rojo de live), "conmigo" en letra a mano; velo suave arriba, fija todo el video (fade + caída suave de 0.45 s).
- Composición: `ffmpeg -i original.mov -loop 1 -i titulo.png -filter_complex "[1:v]format=rgba,fade=t=in:st=0:d=0.35:alpha=1[t];[0:v][t]overlay=0:0:shortest=1"`

## v4 (animada, Remotion)
- `HistoriaEmpresas.tsx` (composición `HistoriaEmpresas`): las palabras entran una por una, las etiquetas "empresas" y "en vivo" saltan con rebote y laten con cada corte del video, el punto rojo de live late, "conmigo" se escribe a mano y luego se dibuja el subrayado.
- Video de fondo: `remotion/public/historia1.mp4` (original convertido a h264, ignorado en git).

## v5 (centrada, sin animación)
- `titulo-centro.html` → `titulo-centro.png`, superpuesto fijo con ffmpeg en el centro vertical del video (v7: tamaño reducido 58px, centrado al 61% de la altura para no tapar caras), con un velo suave solo en la franja del título.
