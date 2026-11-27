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
