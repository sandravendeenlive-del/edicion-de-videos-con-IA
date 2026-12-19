# Historia CTA — "Si quieres lograr esto en el 2027, sígueme"

Foto para historia, 1080×1920. Usa la imagen de Sandra rodeada de gente (la versión de ChatGPT con su cara original y sin texto: `fix2_notext.png` del carrusel centro-vs-live-v3), recortada a 9:16 y centrada en ella.

Texto en blanco **arriba**, en el espacio del cielo y los cables, centrado, con un degradado oscuro suave arriba (v3: antes iba abajo y luego a un lado):
- "Si quieres lograr esto"
- "en el **2027**" ("2027" en amarillo #FFD84D)
- Botón amarillo grande: "SÍGUEME →" (sin el usuario, a pedido)

Se generó con `cta.html` y Playwright, con la imagen como `foto.png` al lado (no está en git). Salida: `remotion/out/historia-cta-2027.jpg`.

## v4: más nítida y en el formato actual de Instagram
La foto salía borrosa porque la imagen de ChatGPT mide 1086×1448 y se estiraba. Para arreglarlo:
- Se agrandó ×4 con Real-ESRGAN en ONNX (`nitidez_esrgan.py`, modelo de `imgdesignart/realesrgan-x4-onnx`).
- Se mezcló 60 % con la original más un enfoque leve (`foto_hd.png`), para que la cara no se vea plástica.

Salidas:
- **Publicación 3:4** (formato actual del feed), imagen completa sin recortar, a 1440×1920. HTML: `cta_post.html`. Salida: `remotion/out/post-cta-2027-3x4.jpg`.
- **Historia 9:16** en HD, a 1440×2560. HTML: `cta_story.html`. Salida: `remotion/out/historia-cta-2027-hd.jpg`.

## v5: con la foto original (nítida)
La usuaria reenvió la foto original de Sandra en la calle del centro (1450×2576, sin la gente agregada con IA). Se usa directamente, sin agrandar, con el mismo texto centrado arriba.

- **Historia 9:16** (1440×2560): imagen completa, texto en el cielo y los cables. HTML: `cta_original_story.html`. Salida: `remotion/out/historia-cta-2027-foto-original.jpg`.
- **Publicación 3:4** (1440×1920): recorte desde y=560 de la original, para que Sandra quede entera. HTML: `cta_original_post.html`. Salida: `remotion/out/post-cta-2027-foto-original-3x4.jpg`.
