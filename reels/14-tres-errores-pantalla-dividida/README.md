# 14 · "Los 3 errores al implementar los lives" en pantalla dividida (50,3 s)

- Fuente: copy_7D4B56CB… (Sandra con cuaderno, 50,7 s). Solo se acortó la pausa tras "…los live en TikTok" (4,98 → 5,36 s).
- Composición `Pizarra` (src/Pizarra.tsx):
  - Arriba: tablet (marco oscuro, hoja cuadriculada) donde un marcador escribe en letra a mano (Caveat), tacha (rojo),
    subraya, encierra, recuadra, hace flechas y ✓ (verde), sincronizado con cada palabra. 6 páginas que se deslizan.
    Los trazos se ajustan al ancho real del texto (medido con canvas).
  - Abajo: Sandra en ventana redondeada sobre negro (estilo referencia @ramiro.contenido), mostrando cara y manos, sin el cuaderno.
- Sonido: voz + marcador escribiendo (public/marker.wav, sintetizado) + ding en ✓ + golpe en EMPRESA. Sin música.
- Encuadre de Sandra más cerrado (×1,3, centro x=625, desde y=480) para que no se vea el celular del trípode.
- v2: vuelve el encuadre original (×1,06) y el trípode se borra con `parche_tripode.png` (pared reconstruida a partir de la mediana del plano fijo, degradado por fila + grano), aplicado desde 4,98 s (el primer plano no tiene trípode).
- v3 (final): encuadre intermedio ×1,18 (centro x=585, desde y=455), sin parche; puede asomarse un borde del trípode.
