# Historias de normativas

1. (pendiente) Cómo perdió sus 4 cuentas: recopilación + texto.
2. "Lo primero que reviso": `Revision.tsx` (composición `Revision`, 13.9 s). Video de Drive con el número de teléfono de la diapositiva (9.0–11.6 s) difuminado con seguimiento (`remotion/public/revision.mp4`, ignorado en git). Poco texto, 4 golpes: "ANTES DE TRABAJAR CON UNA EMPRESA / lo primero que reviso…" → "no son sus ~~ventas~~ ni ~~seguidores~~" → "sino la [salud de su cuenta]" → mini semáforo que se enciende + "con el semáforo de normativas / SIGUIENTE HISTORIA →". Sin audio original, solo pops. Salida: `remotion/out/historia-lo-primero-que-reviso.mp4`.
3. `semaforo.html` → `semaforo.png`: "El semáforo de tu cuenta" (verde / amarillo / rojo).
   - `semaforo-top.html` → `semaforo-top.png`: versión premium fondo oscuro, luces con brillo, tarjetas de vidrio con íconos ✓ ! ✕ y pie amarillo "¿En qué color está tu cuenta?".
   - `Semaforo.tsx` (composición `Semaforo`, 12 s): versión animada de la premium. El semáforo entra desde la izquierda, cada luz parpadea al encenderse con su resplandor y su tarjeta entra desde la derecha con los puntos uno a uno (v2: orden rojo arriba, amarillo, verde abajo; rojo 1.5 s, amarillo 3.9 s, verde 6.3 s), el pie entra a los 8.6 s. Solo pops. Salida: `remotion/out/semaforo-normativas-animado-v2.mp4`.

Nota: TikTok no tiene un "semáforo" oficial con ese nombre. El semáforo es una forma de explicar su sistema real de sanciones:
- Comprobación/Estado de la cuenta en TikTok Studio (✓ sin problemas, ⚠ hay un problema).
- Infracciones (strikes) que caducan a los 90 días; la primera suele ser solo advertencia.
- Restricciones de funciones (LIVE, comentarios, Para Ti) y, si se acumulan o hay falta grave, bloqueo de LIVE o de la cuenta. Crear otra cuenta para evadir es infracción.


Nota de audio: a la usuaria no le gustaron ni la música ni los pops. Entregar estas historias SIN sonido (pista de audio en silencio): `*-sin-sonido.mp4`. La música se pone en Instagram.

## Semáforo v3 (corrección de la usuaria)
- ROJO = ADVERTENCIA: restricciones por 7 días · suspensión temporal del LIVE · cierre por elusión.
- AMARILLO = RESTRICCIONES TEMPORALES (mismos puntos).
- VERDE igual (cuenta sana).
- Sin sonido. Salida: `remotion/out/semaforo-normativas-animado-v3.mp4` y `semaforo-top.png`.
