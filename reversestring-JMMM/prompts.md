# Ejercicio Reverse string

El ejercicio se realizó con Claude, modelo Sonnet 4.6


# PROMPT 1

### Obetivo 
 - El objetivo es construir una página www que permita revertir un texto
### Salidas 
 - Se deben generar dos ficheros: 
    - index.html  Contiene el esqueleto de la página. Su contenido es html
    - scripts.js  Contiene el código javascript que realmente implementa la funcionalidad
### Descripción de la funcionalidad
 - el título de la página es "Reverse String"
 - la página debe pedir un texto dentro de una caja de texto. Esta caja de texto se sitúa por debajo del título
 - Cuando se pulse el botón "reverse", se mostrará, debajo del botón, el texto invertido.
 - el texto invertido se obtiene al dar la vuelta a los caracteres del texto original. Ejemplos:
    - texto: "abcde", texto invertido: "edcba"
    - texto: "esto Es un ejemplo.", texto invertido: ".olpmeje nu sE otse"
 - la pagina debe incluir un botón, etiquetado como "copy" (que se mostrará debajo del texto invertido), que, al pinchar, copia el texto invertido al portapapeles
### Datos de ejemplo
 - Incluyo dos ficheros
    - index.html  Contiene el esqueleto de la página. Su contenido es html. Dentro de él, se incluye la llamada a scripst.js
    - reversestring-example.png. Imagen, que muestra el aspecto que debe tener la página
### Restricciones
 - Antes de que generes los ficheros de salida, pregúntame cualquier duda que tengas
 - Cuando no tengas dudas, pideme permiso para generar los ficheros

## RESPUESTA 1

Tras revisar el enunciado, tengo algunas dudas antes de generar los ficheros:
Sobre el comportamiento:

¿El botón "Reverse" debe actuar solo al hacer clic, o también al pulsar Enter desde la caja de texto?
Cuando el usuario modifica el texto original después de haber revertido, ¿el texto invertido desaparece automáticamente, o se mantiene hasta que se vuelva a pulsar "Reverse"?
¿El botón "Copy" debe mostrarse siempre, o solo cuando haya texto invertido que copiar?

Sobre los ficheros de ejemplo:

Mencionas que adjuntas index.html y reversestring-example.png, pero no veo ningún fichero adjunto en tu mensaje. ¿Puedes compartirlos? Especialmente la imagen me ayudaría a respetar el estilo visual que tienes en mente.

Sobre el estilo:

¿Tienes alguna preferencia de estilo (colores, fuentes, tamaño)? ¿O me dejo guiar por la imagen de ejemplo cuando la comparta?


## PROMPT 2

1. Reverse sólo actúa al hacer click
2. El texto invertido se mantiene hasta que el usuario pincha de nuevo en el botón Reverse
3. El botón "Copy" sólo se mostrará cuando haya texto invertido

Adjunto los dos ficheros que  he indicado antes

## RESPUESTAS 2 y 3

Perfecto, ya tengo todo lo que necesito. La imagen es muy clara en cuanto al estilo (botón azul para Reverse, gris para Copy, fuente sans-serif, layout sencillo).
¿Me das permiso para generar los dos ficheros index.html y script.js?

-------------------

Aquí tienes los dos ficheros. Un resumen de lo implementado:
  - index.html respeta fielmente el esqueleto que proporcionaste (con la llamada a script.js), añadiendo el CSS inline para reproducir el estilo de la imagen: botón azul para Reverse, gris para Copy, input con borde redondeado y fuente sans-serif limpia.
  - script.js implementa la lógica:

El botón Reverse invierte los caracteres y muestra el resultado. Si el input está vacío, el resultado queda vacío y el botón Copy se oculta.

El botón Copy solo aparece cuando hay texto invertido, y al pulsarlo copia al portapapeles mostrando brevemente el mensaje "Copied to clipboard!". Incluye un fallback para navegadores antiguos que no soporten la API moderna de portapapeles.
