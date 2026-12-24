# El Botalón de los García: saludo navideño a los clientes

Mismo estilo que la tarjeta final del compartir: un plato del restaurante desenfocado con velo rojo, nieve, luces, pólvora, el logo y fuentes Great Vibes, Playfair itálica y Montserrat.

**Mensaje:** "Querido cliente: Gracias por elegirnos y por hacernos parte de sus momentos especiales. Que esta Navidad su mesa se llene de amor, unión y alegría, y que el 2027 llegue con salud, prosperidad y muchas bendiciones. Feliz Navidad y próspero Año Nuevo. ¡Felices fiestas! Con cariño, El Botalón de los García."

- **Video (`BotalonSaludo`, 19 s):** el logo entra con pólvora y sube; después pasan 3 frases y el cierre "Feliz Navidad / y próspero AÑO NUEVO". El sonido es sintetizado (`saludo_sfx.py`): cohetes, cascabeles y campanitas, sin música.
- **Imagen (`BotalonTarjeta`):** el mensaje completo en una sola tarjeta 1080×1920.
- **Salidas:** `remotion/out/el-botalon-saludo-navidad.mp4` y `remotion/out/el-botalon-tarjeta-feliz-navidad.jpg`.

## Nitidez
Los fondos desenfocados ahora se guardan en PNG; antes eran JPG con mucha compresión y se veían en bloques. La tarjeta tiene un grano sutil contra el bandeado, se renderiza a escala 2 (2160×3840) y sale en PNG y en JPG de calidad máxima.
