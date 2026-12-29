# Tenis: zapato del gancho más desgastado

En los primeros 3.3 s el zapato "viejo" se ve más usado y sucio. El resto del video no cambia y el audio es el original.

- **Máscara:** polígonos clave marcados a mano cada 0.3 s, interpolados por SDF, que sirven de semilla para GrabCut en cada cuadro. Así no se ensucian la blusa negra, la pared ni las manos.
- **Blancos (cordones y suela):** tono amarillento y manchas café multiplicadas, que conservan el volumen, más raspones finos.
- **Lona:** desteñida, con polvo, raspones claros y algo de mugre.
- **Movimiento:** las texturas siguen al zapato con flujo óptico.
- **Uso:** `python3 envejecer.py src.mov viejo.avi 3.34`. Luego se une con el resto del video original.
- **Salida:** `remotion/out/tenis-zapato-desgastado.mp4`.
