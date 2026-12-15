# Reel 15 – Rutina capilar línea de cebolla (Anyeluz)

- Video ya cortado por la usuaria (Drive), 47 s. Voz original, normalizada a -14 LUFS.
- Estilo según 3 referencias (títulos sobre la cabeza mezclando letra a mano + palabra fuerte, etiquetas flotantes, notas tipo celular, garabatos, texto en curva, estrellitas). Colores lila/morado del producto.
- Composición Remotion `Rutina` (`remotion/src/Rutina.tsx`), palabras en `rutina_words.json` (ms).
- Fondo: `remotion/public/rutina.mp4` (original pasado a h264, ignorado en git).
- Render: `npx remotion render src/index.ts Rutina out/rutina_raw.mp4 --codec=h264 --crf=16` + `ffmpeg -c:v libx264 -crf 20 -af loudnorm=I=-14:TP=-1.5:LRA=11`.

## v2
- Tipografía estilo referencias: Montserrat (línea fina + palabra fuerte), palabras pastel con brillo lila, caligrafía Great Vibes, estrellitas plateadas, corazón y perla.
- Resaltado de luz blanca (contorno + brillo + barrido) en los productos del cierre: máscaras con CLIPSeg + SlimSAM (`segprod.py`) y superposición con `glowprod.py` → `remotion/public/prod/` (no versionado).
- En los pasos (shampoo, mascarilla, acondicionador) hay un destello de luz suave con estrellitas.
- SFX reforzados (`*_l.wav`) y la pista original al 70% para dar espacio; se normaliza a -14 LUFS.

## v3
- Textos reubicados para no taparle la cara: "Capilar" y "caída" bajan al pecho, etiquetas de beneficios a la derecha, "dale click aquí abajo" sobre la flecha, "raíz a medios" sale antes de que aparezca su cara.
- v4: "hermoso / suave / Radiante" y "¿quieres probar esta Rutina?" bajan para no taparle la cara; "dale click aquí abajo" y la flecha van justo debajo.
- v5: textos del final aún más abajo (pecho), con sombra lila oscura para leerse sobre el producto.
- v6: flecha del inicio más abajo, señalando el pelo que se cae.
- v7: solo 8 efectos de sonido suaves (golpe en "calva", brillo en productos, whoosh en los pasos, un pop en beneficios); pista original al 90%.
- v8: vuelven los efectos de la v6 pero sin ningún "soplo" (air/whoosh).
- v9: solo pops (14) en las etiquetas, notas y "calva"; sin sonidos de viento/brillo.

## Versión LIVE
Mismo video y edición (v9), con el cierre nuevo: "¿quieres comprarlo ya mismo? · entra al LIVE · precios especiales". Composición `RutinaLive`; usa las imágenes del video original con el audio nuevo (el archivo nuevo de Drive trae la imagen solo hasta el segundo 25).
