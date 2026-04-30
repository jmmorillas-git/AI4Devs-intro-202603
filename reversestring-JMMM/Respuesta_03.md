Aquí tienes los dos ficheros. Un resumen de lo implementado:
  - index.html respeta fielmente el esqueleto que proporcionaste (con la llamada a script.js), añadiendo el CSS inline para reproducir el estilo de la imagen: botón azul para Reverse, gris para Copy, input con borde redondeado y fuente sans-serif limpia.
  - script.js implementa la lógica:

El botón Reverse invierte los caracteres y muestra el resultado. Si el input está vacío, el resultado queda vacío y el botón Copy se oculta.

El botón Copy solo aparece cuando hay texto invertido, y al pulsarlo copia al portapapeles mostrando brevemente el mensaje "Copied to clipboard!". Incluye un fallback para navegadores antiguos que no soporten la API moderna de portapapeles.