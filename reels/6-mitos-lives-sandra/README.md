# 6 · 5 mitos y verdades sobre los lives de venta (Sandra)

- Fuente: 5 clips (IMG_2863–2867), partes del mismo video en orden. Duración final: 100,7 s.
- Corte: `plan_corte.py` calcula los segmentos por energía real del audio; `plan.json` es el resultado.
  La pregunta del mito 4 se leyó dos veces: se usa solo la segunda toma (2866, 31,46–36,34 s).
- Paleta: negro + blanco + acento cálido `#ff8a3d`; FALSO en `#ff4b3e`, VERDADERO en `#2fd27a`.
- Imágenes: kie.ai nano-banana (`scripts/genimg.py escenas.json carpeta/`), 4 créditos cada una. En `img/` (JPG);
  para renderizar, copiarlas a `remotion/public/img/` como PNG con el mismo nombre o cambiar la extensión en `Reel.tsx`.
  `centro`: se difuminó un letrero con letras inventadas al fondo.
- Música: Suno V5 en kie.ai, estilo "Enseñanza" (105 bpm). La pista dura 71 s; se alargó a 101,5 s con un salto
  59,62 s → 27,55 s (14 compases exactos) y crossfade de 0,12 s, nivelada a -19 LUFS.
- Mezcla medida (`mixcheck.py`): fondo 29,0 dB bajo la voz en promedio, 9,5 dB en el peor momento.
  MUS = 1.8, G = 0.038; la música solo sube en pausas largas (voz ±250/300 ms).

## Versión 2
- Cambio de plano cada ~3 s (37 planos, promedio 2,7 s, máximo 3,9 s):
  cortes secos abierto/primer plano en las tomas a cámara (en el inicio de palabra más cercano a cada 3 s),
  segundo encuadre en las imágenes de más de 4 s (`cut` en `ImgScene`) y tarjetas del mito 2 divididas en tres.
- Efectos: `wrong.wav` (zumbido grave doble) en FALSO y `correct.wav` (campanita Mi6→Si6) en VERDADERO,
  sintetizados en numpy; whoosh (`air.wav`) solo al entrar cada imagen, sin el de 73,7 s (la voz no hace pausa ahí).
- Mezcla: fondo 28 dB bajo la voz en promedio. FALSO/VERDADERO quedan 11–14 dB bajo la voz, whoosh ~16 dB.
  La única ventana sobre el límite (80,0 s) es el sonido de FALSO en la pausa después de "¿más horas?".

## Versión 3
- La mitad de las imágenes (5 de 9): multitud, agotada, descuentos, tienda y horas. Las escenas de desinteres,
  equipo, oferta y centro pasan a toma a cámara con el mismo texto y cortes abierto/primer plano cada ~3 s. Las imágenes quitadas siguen en `img/` por si se quieren recuperar.

## Versión 4
- Se recortó el silencio entre "replicar" y "Y ahí sí" (2866: 102,25 → 103,34 s; −0,467 s). Quedan ~0,17 s de respiro.
  Textos y cortes posteriores adelantados 467 ms; duración final 100,27 s; fundido de la música ajustado.
