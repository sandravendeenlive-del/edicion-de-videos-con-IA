# Compartir El Botalón de los García: versión navideña (56.7 s)

La base es la edición final que hizo la usuaria en CapCut (Drive, 51.1 s de contenido y 40 s negros al final, que se quitaron).

- **De amarillo a rojo:** `rojo.py` pasa a rojo los textos amarillos que ya venían dentro del video (2026, GRATITUD, ESFUERZO, PASIÓN, "sueños cumplidos", 2027). Busca el amarillo solo en la franja y=650–1650 y solo en los tramos 0–3.4 s y 38.5–51.15 s, para no tocar las lámparas.
- **Toques navideños:** nieve suave en todo el video y una guirnalda de luces que titilan en el borde de arriba (composición `Botalon`).
- **Cierre (51.1–56.7 s):** el último cuadro va desenfocado con un velo rojo oscuro, así no se tapa ninguna cara. Encima van el logo y el texto "les desea una / *Feliz Navidad* / y un próspero / AÑO NUEVO".
- **Audio:** el original con fade, más un brillo (shimmer) y un pop suave al aparecer el logo (SFX Kit, CC0).

Los archivos `remotion/public/botalon_*` (video, foto final y logo) están ignorados en git. Salida: `remotion/out/compartir-el-botalon-navidad.mp4`.

## v2
- **Subtítulos:** se agregaron en las partes habladas que no los traían quemados: 1.1–12.7 s y 16.8–35.8 s. Las palabras clave van en rojo. Durante el título, el subtítulo va más arriba (y=1030) para no chocar.
- **Título del inicio:** el quemado dura hasta 1.9 s. Desde el cuadro 57 se dibuja el mismo título en la misma posición hasta los 4.6 s.
- **`rojo.py`:** ahora recolorea solo dentro de la zona exacta de cada texto, con umbrales más amplios para que las transiciones también queden rojas sin teñir la limonada ni las manos.
- **Cierre:** el fondo es una toma sin texto (3.0 s) desenfocada. Tiene 5 cohetes de pólvora visuales sincronizados con el sonido.
- **`navidad_sfx.py`:** sonido sintetizado de cohetes (silbido, estallido y chispas), cascabeles y una campanita do-mi-sol-do.
- Salida: `remotion/out/compartir-el-botalon-navidad-v2.mp4`.
