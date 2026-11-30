# 8 · Prueba escena tipo podcast (micrófono agregado)

- Micrófono generado con kie.ai (nano-banana) y recortado con recraft/remove-background: `microfono.png`.
- `capa_microfono_1080x1920.png`: capa lista (micrófono + sombra de contacto) para la toma de IMG_3173
  (cámara fija, Sandra sentada a la mesa). Base del micrófono en x≈250, y≈1660; alto 640 px.
- Se pone encima del video con:
  `ffmpeg -i base.mp4 -loop 1 -i capa_microfono_1080x1920.png -filter_complex "[1:v]format=rgba,noise=alls=6:allf=t[m];[0:v][m]overlay=0:0:shortest=1,format=yuv420p[v]" -map "[v]" -map 0:a salida.mp4`
- Funciona porque la cámara no se mueve. Si el encuadre cambia, hay que reubicar la capa.
