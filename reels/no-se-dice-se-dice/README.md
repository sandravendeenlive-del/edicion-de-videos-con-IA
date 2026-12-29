# Reel "No se dice / Se dice" (Sandra, ventas en LIVE), 60 s

El video ya venía cortado. El formato copia la referencia que mandó la usuaria (otro reel de "No se dice / Se dice"):

- **Tabla de dos columnas:** "No se dice" en blanco y "Se dice" en amarillo itálica. Desde el inicio hay 7 filas de bloques rojos y amarillos. Cada bloque se barre y deja ver la frase justo cuando Sandra la dice.
- **Frases cortas por fila:**
  - "Hola, bienvenidos" → "Si eres talla L, quédate"
  - "Esperemos que entre más gente" → "Empiezo con el que más me piden"
  - "Ahorita te muestro algo" → "En 5 min te muestro el de $60.000"
  - "Esta blusa está divina" → "No se encoge, no se motosea, no transparenta"
  - "¿Qué más quieren ver?" → "¿Quieren ver pantalones o shorts?"
  - "Precio al privado" → "De $90.000, por este live en $60.000"
  - "Toma pantallazo y escríbeme" → "Comenta MÍO para dejártelo"
- **Cierre (50.5 s):** la tabla se va y aparecen subtítulos de a una o dos palabras. A los 54.7 s sale una caja de comentario con la foto de Sandra, se escribe "LIVE" y se envía.
- **Fondo:** el video original un poco más oscuro, con un degradado negro en la mitad de abajo para que se lea la tabla. La cara no se tapa.
- **Audio:** la voz original normalizada a −15 LUFS. Encima van sonidos sintetizados (`nsd_sfx.py`): un barrido por cada bloque, el tecleo y un "pop" al enviar. No lleva música.
- **Composición:** `NoSeDice`. Los archivos fuente `remotion/public/nosedice_*` están ignorados en git. Salida: `remotion/out/no-se-dice-se-dice-live.mp4`.

## v2
- La foto del círculo del comentario ahora es la foto de perfil que mandó la usuaria (recorte de la cara).
- Acercamientos: corte seco a 1.14–1.18 en cada "Se dice", vuelta a 1.0–1.04 en cada "No se dice", 1.28 en el cierre y empuje lento dentro de cada toma (`ZOOM` en NoSeDice.tsx).
- Salida: `remotion/out/no-se-dice-se-dice-live-v2.mp4`.

## v3
- Título arriba solo los primeros 7 s: "LO QUE DEBES DECIR / en tus LIVES" (LIVES en amarillo), con un degradado oscuro arriba.
- Salida: `remotion/out/no-se-dice-se-dice-live-v3.mp4`.
