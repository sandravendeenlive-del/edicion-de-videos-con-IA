# Reel "7 reglas para vender cualquier cosa" (Sandra con el termo), 67.3 s

El video ya venía cortado. Lo que pidió la usuaria:

- **Títulos detrás de Sandra**, como en su referencia. La cabeza tapa un poco la parte de abajo de la palabra.
- **Letra de sus reels:** número crema en Poppins 900, frase en cursiva Playfair y palabra grande en blanco.
- **Subtítulos** a la altura del pecho.
- **Acercamientos más marcados.**

**Capas:** video base, títulos de atrás, Sandra recortada y textos de adelante.

- **Recorte:** `work_matte.py` usa el modelo `selfie_multiclass_256x256` de mediapipe para sacar la máscara de cada cuadro. Con ffmpeg se arma `reglas_fg.webm` (VP9 con alfa).
- **Remotion** pone la máscara encima de los títulos con `OffthreadVideo transparent`. Las dos capas usan el mismo zoom.

**Reglas (detrás):**
- 7 *si entiendes estas* REGLAS
- 1 *Háblale a* UNA PERSONA
- 2 *Vende* LO QUE CAMBIA
- 3 *No lo digas,* DEMUÉSTRALO
- 4 *Cuenta* LO MALO
- 5 *Di* EL PRECIO
- 6 *Una razón para* HOY
- 7 *Pide* LA VENTA

**Adelante, a la altura del pecho:**
- Puedes vender *cualquier cosa*
- Comenta *INFORMACIÓN*
- Link en la *biografía*
- Subtítulos de una palabra a la vez (top 1180).

**Zona segura:** los títulos empiezan en y > 260 px, van en x 90–910 y no hay nada esencial bajo 1400 px. Los textos son más chicos para que no se corten al subirlos.

**Acercamientos:** van de 1.0 a 1.24. El origen del zoom está alto (460px 230px) para que empuje la cabeza hacia abajo y el título de atrás se siga leyendo. Desde 62.9 s el plano queda abierto porque el video trae el pantallazo de la bio.

**Audio:** la voz original a −15 LUFS, más SFX sintetizados (`rg_sfx.py`). No lleva música.

**Composición:** `Reglas`. Los archivos `remotion/public/reglas_*` están ignorados en git. Salida: `remotion/out/7-reglas-vender-termo.mp4`.
