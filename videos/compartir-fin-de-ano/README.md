# Compartir de fin de año 2026 (58 s, 1080×1920) — v2

Se armó con los dos videos que mandó la usuaria por Drive: las palabras (9.5 min) y los momentos (3.8 min). Ninguno de los dos se guarda en git.

## Estructura
- 0–2.6 s: regalos. Título "COMPARTIR DE FIN DE AÑO / **2026** / un año para recordar".
- Frases clave de las palabras, con subtítulos y palabras clave en amarillo:
  1. "Llegar al final de un año nos invita a mirar atrás y recordar todo lo que hemos vivido"
  2. "Agradezco a cada uno de ustedes por el trabajo que hacen. Yo sé que lo hacen de corazón" (frase seguida, con tomas de risas encima; v2 reemplazó "ventas bajas" y quitó los cortes del inicio)
  3. "Una empresa no se construye solo con instalaciones, productos o ventas… se construye con personas" (con tomas de la mesa encima)
  4. "Los resultados son importantes, pero las personas que los hacen posibles son mucho más importantes"
  5. "Los veo como mis colaboradores, porque somos como una familia"
  6. "Más allá de un equipo de trabajo, hay una familia"
- Ronda de momentos "¿Cómo definirías este año?": **GRATITUD · ESFUERZO · PASIÓN** en grande.
- "Que el próximo año llegue cargado de nuevas oportunidades y sueños cumplidos", sobre risas, karaoke y regalos.
- Cierre: "Vamos por el **2027** / ¡ÉXITOS PARA TODOS!", con el audio "éxito, un aplauso para todos".

## Audio
Solo el audio real: las voces con highpass y loudnorm por frase, y el ambiente bajito. No lleva música. Normalizado a −15 LUFS.

## Archivos
- `build.py` corta y concatena los segmentos (el audio de las palabras va sobre las tomas de los momentos donde sirve) y genera `cut.mov`.
- La composición de Remotion es `Compartir`, sobre `public/compartir_cut.mp4`, que está ignorado en git.
- Salida: `remotion/out/compartir-fin-de-ano-2026-v2.mp4`.

## v3 (67 s)
- **Inicio:** montaje de 6 momentos de 1.3 s cada uno (risas, regalos, karaoke) con el sonido ambiente y el título "2026" en la parte baja. Se quitaron la toma movida de las anchetas y la toma mal grabada del que habla.
- **Palabras:** casi todas van sobre momentos de la noche (risas, regalos, participaciones) y ya no sobre el mismo fondo. Solo se ven en cámara las dos participaciones del público (señora del vestido y joven de camisa blanca).
- **La pregunta** "¿cómo definirías este año en una palabra?" ahora es una toma continua de 5.9 s. Después vienen solo dos respuestas: GRATITUD y ESFUERZO.
- `shake.py` mide cuánto se mueve la cámara en cada segundo (phaseCorrelate). Sirvió para elegir solo tomas estables.
- Salida: `remotion/out/compartir-fin-de-ano-2026-v3.mp4`.

## v3 sin subtítulos
La usuaria pidió quitar los subtítulos. `SHOW_SUBS = false` en Compartir.tsx apaga las frases habladas. Se mantienen el título inicial, GRATITUD / ESFUERZO y el cierre 2027. Salida: `remotion/out/compartir-fin-de-ano-2026-v3-sin-subtitulos.mp4`.
