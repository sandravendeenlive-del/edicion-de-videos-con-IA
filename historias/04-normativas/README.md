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

## 4. "¿Por qué te cortan un LIVE?" — Bienes y servicios regulados
- `Regulados.tsx` (composición `Regulados`, 14 s, sin sonido), mismo estilo oscuro del semáforo, título fijo "¿por qué te cortan un LIVE?".
- 0–4 s: aviso rojo "LIVE finalizado · Bienes y servicios regulados" (dibujado, no es captura) que se sacude.
- 4–8.4 s: "LO QUE LA ACTIVA": réplicas o "tipo marca", alcohol o vape a la vista, suplementos o medicamentos, rifas o cajas misteriosas.
- 8.4–11.6 s: "CÓMO EVITARLA": vende originales o tu marca, fondo limpio, cuida lo que dices.
- 11.6–14 s: "¿te cortaron un live? / escríbeme ↓" con espacio para el sticker de WhatsApp.
- La captura que mandó la usuaria es de "cuenta bloqueada por elusión" (otra norma): se guarda para la historia de las cuentas perdidas, no se usó aquí.
- Salida: `remotion/out/historia-por-que-te-cortan-un-live.mp4`.

## 5. "Caso real: así se pierde una cuenta" (estilo editorial claro, más profesional)
- `Bloqueo.tsx` (composición `Bloqueo`, 30 s, sin sonido; v2 más despacio para alcanzar a leer: 0–9 s captura, 9–21 s pasos cada 3.5 s, 21–30 s qué hacer). Fondo papel claro con cuadrícula sutil, Playfair itálica + Montserrat, acento rojo.
- 0–5.2 s: captura real "Cuenta bloqueada… infracción por elusión" en un celular (captura completa sin difuminar, a pedido: se ve que es la cuenta de Sandra; `remotion/public/bloqueo.jpg`, ignorado en git), círculo rojo en "infracción por elusión" + nota "¿y eso qué significa? Que intentaron saltarse una sanción anterior".
- 5.2–12.4 s: "Cómo pasa, paso a paso": 01 te cortan un LIVE (bienes y servicios regulados) → 02 intentas saltarte la sanción (otra cuenta, otro celular, volver a transmitir) → 03 bloqueo permanente por elusión.
- 12.4–17 s: "Si te cortan un live": ✕ no abras otra cuenta · ✓ apela y corrige el motivo + "¿Tu cuenta está en riesgo? / Escríbeme y la revisamos".
- Salida: `remotion/out/historia-caso-real-cuenta-bloqueada-lenta.mp4`.
- **Versión con sonido** (`historia-caso-real-cuenta-bloqueada-con-sonido.mp4`): efectos reales del paquete libre **SFX Kit (wyzowl, CC0)** — whoosh suave en cada cambio de parte, marcador al dibujar el círculo, pops en cada paso, "thud" en el bloqueo, error/éxito en ✕/✓ y brillo en el botón final. Música de fondo instrumental tipo deep house suave (118 bpm) generada con MusicGen, bajita para que los efectos se escuchen. Mezcla: `mezcla_sonido.py`, normalizada a −16 LUFS.
- **Versión final** (`historia-caso-real-cuenta-bloqueada-efectos.mp4`): solo efectos de sonido, **sin música de fondo** (no gustó), y captura completa sin difuminar.
