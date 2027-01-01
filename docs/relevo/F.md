# Relevo F: interfaz del kit

1 ene 2027. Lo anterior (muestra, laboratorio, personajes, comandos y errores) está en `archivo/F.md`, al final; no se lee al empezar.

**Trabajo:** `Documents\biblioteca-f-interfaz`, rama `interfaz/ojos-y-manos`, último commit `c16cd4c7`. Este relevo: `biblioteca-f`, rama `diseno/pagina`; ahí sale sin seguimiento `plantilla/interactivos/laboratorio-oscuro/`: **no agregarla**.

## Hecho

- **Cuatro acomodos** (1 ene, tarde). Antes y después: `amoxtli-reunion/comodidad/F-1…F-4*.webp`; registro: `F-cuatro-acomodos.md`, ahí mismo.
  1. `7fac92e7` «Ya está sobre la luz», de 400 a 899 px: dos renglones y fuera del tubo. Junto al menú quedan 112 px y «sobre la luz» con su flecha pide 147, así que la frase baja a la orilla, solo en ese momento (`data-cerca`). El ancho de `ojos.js` no se tocó: lo gana una regla del kit.
  2. `68663ae9` Con «Luz y contraste» abierta, en celular, «Enfoca» y «Recorre» suben arriba de la hoja. Con − y + se usan sin cerrarla; al arrastrar se cierra y el control se mueve. En `demo.js`: el dedo sobre un letrero mueve lo que dice el letrero (a 360 se lo quitaba el interruptor, tapado por la platina).
  3. `852489e4` «Ver otra muestra» va junto a «Acercarme más»; a 360 la letra parte en dos renglones dentro de cada botón.
  4. `c16cd4c7` «Letra grande» a 360: Calidad, Tus manos y Dibujo, Realista o Foto, de 15 a 17.7 px. Calidad va de dos en dos.
- **Miniaturas de Muestras por modo** (`c200f37b`): las de B, de `5fb04413`. Cambian al tocar Dibujo, Realista o Foto, con el difuminado del kit y sin mover la lista; solo se bajan las del modo que se ve. En Foto, Mejilla, Charco y Yogur enseñan la de Realista con la etiqueta «Realista» pegada al nombre, sobre la orilla del círculo: en el mismo renglón no cabe a 360, y en otro la lista brincaba. La cebolla morada sigue fuera. Al reabrir Muestras queda marcado lo que eligió el alumno, no lo que da el objetivo puesto. En el kit: `fotos: { dibujo, realista, foto }` en lugar de `foto`.
- **«Letra grande» a 360, explicación abierta** (`c200f37b`): acaba antes del 40 % del alto y, si no cabe, se recorre por dentro con la orilla difuminada. Tocarla la cierra. Por el ocular sigue debajo del campo, como estaba.
- Imágenes: `amoxtli-reunion/comodidad/F-miniaturas-por-modo.webp` y `F-explicacion-letra-grande-360.webp`.
- **Luz por detrás** en todo el kit (`59048017`), en lugar del contorno ámbar y blanco. Gato: «quedó bien». No se ve mientras se mueve la vista. Antes y después: `amoxtli-reunion/comodidad/F-luz-por-detras/`.
- **«Ponte a prueba» y Conocer no iluminaban la parte** (`0546de14`). Causa: la página publicada carga `microscopio-demo/armado/demo.js` y no lo rehíce. `vistaQuieta()` no era.
- **Aro de «Ver la respuesta»** (`7b61051d`): azul 8, blanco 2.6, hueco 1.4.
- **«Letra grande» a 360** (`2138fdae`): el título crece 5 % sin sumar renglones, a 8 px de los botones. Los letreros con − y + crecen 5 % y no se enciman con el círculo «de cerca».

## Probado

| Prueba | 360 | 433 | 1920 |
|---|---|---|---|
| Práctica completa, `probar-ocho-cuadros`, alta, sin `fuente` | 82/82 | 82/82 | 80/80 |
| Kit, `probar-ojos-y-manos` | 5 fallas | 6 fallas | 8 fallas |
| Interfaz del microscopio, `probar-interfaz-microscopio` | 1 falla | 1 falla | 1 falla |
| «Letra grande» de D (`bf38a8c4`), con tarjeta, pasos y botones | 2 fallas, antes de los acomodos | 31 de 31, antes | no aplica |

`tipos`, `lint`, `revisar:reglas` y `armar:revisar`: sin errores. Las tres primeras corrieron con `c16cd4c7`. En calidad ligera, la última vez fue con `c200f37b`. `probar-interfaz-microscopio` ya revisa las miniaturas y la explicación; `revisar-lugar.js` cuenta solo lo que se ve de un texto que se recorre.

## Fallas que siguen

Ninguna es nueva. Las 8 de 1920 salen idénticas con `c200f37b` (el relevo anterior contaba 7).

- **Kit:** foco y Escape con teclado en esa hoja; Tab no deja ver los controles alternativos; contraste de Ajustes (puede ser foto a media entrada); orilla del botón «Luz y contraste» y aviso de la platina (1920); respuestas largas con la luz del salón (433).
- **Con «Letra grande», en el ejemplo del kit:** «Poner la laminilla» tapa la caja 61 % a 360 y 31 % a 433.
- **Microscopio, a 360:** «Ya está sobre la luz» sigue en tres renglones; el encargo era a 433. Con la frase en la orilla la flecha quedaría pegada al tubo.
- **Interfaz:** la prueba espera «va en el 2» en Prácticas y la página dice 1.

## Falta

- **A:** al unir, `armado/demo.js` choca con lo suyo: correr `npm run armar -- microscopio-demo` y `armar:revisar`. Conectar `U.pregunta(punto, boton, donde)`.
- **A:** queda ámbar (`#e0a23a`) en el riel de Maitl, `kit/maitl.js`. No lo toqué.
- **Sin medir en el Moto real:** la luz. En PC, con el procesador 6 veces más lento, calcular la silueta toma de 185 a 355 ms, una sola vez, igual que antes; los cuadros no bajan.
- **Siguiente paso:** decidir con Diseño las fallas de arriba que son de acomodo; las demás, una por una a 360.

## Lecciones

- Todo cambio en un `.js` del kit o del microscopio lleva `npm run armar` en el mismo commit, y se prueba **sin** `fuente`.
- `npm run armar` necesita `node_modules`: enlace a `biblioteca-f\node_modules`, y al acabar quitar solo el enlace con `(Get-Item node_modules).Delete()`.
- Sin tarjeta de video un cuadro tarda más que las esperas y salen fallas falsas. `probar-ojos-y-manos` ya la usa.
- Para esconder algo en una prueba, `display`, no `visibility`: los difuminados se encadenan.

## Reglas vigentes

Solo la rama propia, con `[skip ci]`. Sin main, sin PR, sin forzar. No se borra nada sin permiso. Chrome solo con turno (`CARRIL=F`, una ficha, tope 15 min). En pausa hasta el 26 feb: personajes, laboratorios oscuros, mechero nuevo y casa. «Terminado» solo lo dice Gato.
