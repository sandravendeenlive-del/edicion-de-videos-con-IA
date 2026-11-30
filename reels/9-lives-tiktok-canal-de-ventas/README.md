# 9 · Lives en TikTok como canal de ventas (carpeta "Dolor")

- Video ya cortado (42,6 s, un solo archivo). Transcripción corregida: "tu bodega", "implementar los live", "EMPRESA".
- Composición `Dolor` (src/Dolor.tsx), datos en `dolor_words.json`.
- Pocas imágenes: solo dos de bailes (kie.ai nano-banana), una tarjeta tipo TikTok a cada lado, **detrás** de Sandra y sobre el fondo real del cuarto, durante
  "ni hacer bailecitos en TikTok" (10,7–13,1 s). Sandra se recorta cuadro a cuadro con MODNet (Xenova/modnet, ONNX)
  desde 10,4 s, máscara suavizada entre cuadros y sin el respaldo de la silla (x < 115).
- Mientras lee el celular (27,8–37,5 s): pantalla negra con lo que dice, en 5 tarjetas.
- Checklist "Con lo que ya tienes": producto, inventario, equipo comercial, infraestructura.
- Cortes abierto/primer plano cada ~3 s en las tomas a cámara.
- Música: versión 2 de la pista Suno (desde 8,5 s). Mezcla: fondo 28,5 dB bajo la voz, peor 15,7 dB.

## Versión 2
- Zona segura de TikTok: textos a y≈1000 (antes 1240) y 840 px de ancho máximo, lejos de la descripción/nombre
  de abajo y de la columna de botones de la derecha. Pantalla negra a y≈720.
- Textos más cortos: máximo ~4 palabras pequeñas y 1–2 grandes por bloque.
- Más sonido: `pop.wav` (sintetizado) en cada palabra grande, whoosh en los cambios de escena, taps en el checklist,
  brillo y pops de corazones en los bailes, golpe en "EMPRESA". Mezcla: fondo 27 dB bajo la voz, peor 13 dB.

## Versión 3: estilo de marca (@soy.sandraibanez)
- Amarillo de la marca #fdf7ad (bloques grandes #f1e38c), medido en capturas de sus videos; reemplaza el naranja.
- Texto pequeño en Poppins 700 blanco; palabra grande en Poppins 900, MAYÚSCULAS, amarilla; algunas palabras en
  manuscrita amarilla (Caveat 700): influencer, orgánica, listo. Sombra oscura suave.
- Fuentes desde npm (@fontsource/poppins, @fontsource/caveat) copiadas a remotion/public/fonts/.
- Arreglo: "influencer" no aparecía (caía justo en el corte a los bailes); ahora sale sobre los bailes.
