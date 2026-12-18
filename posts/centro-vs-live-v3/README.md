# Carrusel centro vs live v3

Se usan las imágenes hechas con ChatGPT (diseño, colores y letras amarillas de ella) y solo se cambia la cara: se pega la cabeza de Sandra de la foto original, recortada con su silueta (rembg) y con el tono igualado al 60 % para que encaje. `cambiar_cara.py` hace el proceso.

## Cambio de texto de la foto 2
- Nuevo texto: "Así se vería tu / ▶ próxima transmisión / 🛍 vendiéndole a más de 500 personas / ¡al mismo tiempo!" (lo importante es la venta).
- `quitar_texto.py`: borra el texto viejo de ChatGPT reponiendo la parte de arriba de la calle con la foto original (alineada y con el color igualado); los bordes se completan con la imagen de IA.
- `texto2.html`: el texto nuevo. Salida: `2-asi-se-veria-tu-proxima-transmision.png`.
