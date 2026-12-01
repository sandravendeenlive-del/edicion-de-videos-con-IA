# 11 · Escena tipo podcast: "¿Cuál es uno de los errores…?" (carpeta "Dolor 3")

- Bruto de 4:41 → corte de 86 s (`plan_corte.py`). Se quitaron silencios, la toma "Ey", y las repeticiones:
  "Te estoy hablando de un nuevo canal…" (3 tomas, se usa la última), "Y es así como los empresarios…" (2),
  "y sobre todo armando un ecosistema…" (2), "estrategia / estructura / equipo" (4) y el cierre (7, se usa la última, mirando a cámara).
- Estudio: repisa flotante con planta, libros, lámpara cálida y cuadro en la pared izquierda (perspectiva suave, sombra y
  brillo de la lámpara) + micrófono de podcast en brazo articulado entrando desde arriba a la izquierda, a la altura de la boca
  y sin tocar la cara (`capa_estudio.py`, parámetros {"sw":600,"sy":350,"mw":470,"rot":-14,"mx":-150,"my":590}).
  Se verificó con MODNet que Sandra nunca entra en la zona de la repisa (su cabeza llega hasta y=543).
  Imágenes: kie.ai nano-banana + recraft/remove-background (10 créditos).
- Edición `Podcast` (src/Podcast.tsx): textos de marca, cortes abierto/primer plano cada ~3 s, bailes de TikTok, checklist,
  mapa conceptual y videos de apoyo "improvisado" / "con estructura" (reutilizados del reel 9).
- Mezcla: fondo 27,2 dB bajo la voz, peor 10,1 dB.

## Versión 2
- Sin repisa (se veía falsa).
- Micrófono integrado con `microfono_integrado.py`: tono igual al negro del pelo con leve tinte frío, realce de la luz que viene
  de la izquierda, "light wrap" (los bordes toman la luz de la pared) y desenfoque de profundidad 1,4 px; grano igual al video.
  Posición: brazo desde la izquierda a la altura de la boca ({"mw":470,"rot":-14,"mx":-150,"my":590}).
- Para máximo realismo en próximos videos: grabar con un micrófono real en brazo (no hay que sincronizar nada).

## Versión 3
- Micrófono nítido (sin desenfoque, light wrap 0,25): {"mw":470,"rot":-14,"mx":-150,"my":590,"blur":0,"wrap":0.25}. Sin repisa.

## Versión 4 (final)
- Sin micrófono: toma original con el corte limpio, textos, música y efectos.

## Versión 5 (corte de Sandra)
- Base: el corte que subió Sandra a "Dolor 3" (copy_BEA34BBB…, 79,9 s, sin "videítos"). Se recortó el silencio de 1 s antes de "Comenta EMPRESA" (73,21 → 73,95 s) → 78,8 s. El "¡Gracias!" del final era un error del transcriptor (silencio).
- Palabras alineadas al nuevo corte (270/270); las de "videítos" quedan fuera de pantalla. Todos los tiempos del guion se reubicaron anclados a sus palabras.
- Mezcla: fondo 27,1 dB bajo la voz, peor 11,4 dB. Sin micrófono.
- v5.1: se quitó el live de otra persona en "prender una cámara y hacer el ridículo" (riesgo de denuncia); ahí queda Sandra a cámara con el texto.
