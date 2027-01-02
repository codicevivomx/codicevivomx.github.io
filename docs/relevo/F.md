# Relevo F: interfaz del kit

2 ene 2027. Lo anterior (muestra, laboratorio, personajes, comandos y errores) está en `archivo/F.md`, al final; no se lee al empezar.

**Trabajo:** `Documents\biblioteca-f-interfaz`, rama `interfaz/ojos-y-manos`, último commit `45670309` (ya trae `b9cae592` de `integracion/comodidad`). Este relevo: `biblioteca-f`, rama `diseno/pagina`; ahí sale sin seguimiento `plantilla/interactivos/laboratorio-oscuro/`: **no agregarla**.

## Hecho

- **La luz sigue a la pieza** (`9e712aab`, `45670309`; 2 ene). En Conocer y al contestar en «Ponte a prueba», la luz ya no se apaga al girar, acercar o cambiar con flechas. Registro: `amoxtli-reunion/comodidad/F-luz-que-sigue.md`; fotos: `F-7-*.webp`.
  - `kit/luz-3d.js` la dibuja mientras la vista se mueve; quieta, la releva el contorno. Lo tapado va tenue, y una parte tapada por completo no lleva contorno.
  - `U.centrar(fn)` en el kit: «Ver todo» cuando la pieza sale de la pantalla.
  - `interfaz.js` envuelve `O.dibujado`; `demo.js`, `ojos.js` y `objetos.js` no se tocaron.
- **Dos acomodos** (1 ene, noche). Antes y después: `amoxtli-reunion/comodidad/F-5*.webp` y `F-6*.webp`; registro: `F-dos-acomodos.md`, ahí mismo.
  1. `4341e3ca` y `2afdd68c` «Cómo se ve» siempre a la vista. En PC y proyector las muestras van de cuatro en cuatro (foto de 152 a 127 px a 1920); en pantalla baja se queda al pie de la hoja.
  2. `efd99353` «Ya está sobre la luz» a 360: dos renglones y fuera del tubo; su letra baja de 23 a 19.8 px solo en ese momento. Con «Letra grande», tres renglones de 24 px, también fuera.
- **Cuatro acomodos** (1 ene, tarde). Antes y después: `amoxtli-reunion/comodidad/F-1…F-4*.webp`; registro: `F-cuatro-acomodos.md`, ahí mismo.
  1. `7fac92e7` «Ya está sobre la luz», de 400 a 899 px: dos renglones y fuera del tubo. Junto al menú quedan 112 px y «sobre la luz» con su flecha pide 147, así que la frase baja a la orilla, solo en ese momento (`data-cerca`). El ancho de `ojos.js` no se tocó: lo gana una regla del kit.
  2. `68663ae9` Con «Luz y contraste» abierta, en celular, «Enfoca» y «Recorre» suben arriba de la hoja. Con − y + se usan sin cerrarla; al arrastrar se cierra y el control se mueve. En `demo.js`: el dedo sobre un letrero mueve lo que dice el letrero (a 360 se lo quitaba el interruptor, tapado por la platina).
  3. `852489e4` «Ver otra muestra» va junto a «Acercarme más»; a 360 la letra parte en dos renglones dentro de cada botón.
  4. `c16cd4c7` «Letra grande» a 360: Calidad, Tus manos y Dibujo, Realista o Foto, de 15 a 17.7 px. Calidad va de dos en dos.
- **Miniaturas de Muestras por modo** (`c200f37b`): las de B, de `5fb04413`. Cambian al tocar Dibujo, Realista o Foto, con el difuminado del kit y sin mover la lista; solo se bajan las del modo que se ve. En Foto, Mejilla, Charco y Yogur enseñan la de Realista con la etiqueta «Realista» pegada al nombre, sobre la orilla del círculo: en el mismo renglón no cabe a 360, y en otro la lista brincaba. La cebolla morada sigue fuera. Al reabrir Muestras queda marcado lo que eligió el alumno, no lo que da el objetivo puesto. En el kit: `fotos: { dibujo, realista, foto }` en lugar de `foto`.
- **«Letra grande» a 360, explicación abierta** (`c200f37b`): acaba antes del 40 % del alto y, si no cabe, se recorre por dentro con la orilla difuminada. Tocarla la cierra. Por el ocular sigue debajo del campo, como estaba.
- Imágenes: `amoxtli-reunion/comodidad/F-miniaturas-por-modo.webp` y `F-explicacion-letra-grande-360.webp`.
- **Luz por detrás** en todo el kit (`59048017`), en lugar del contorno ámbar y blanco. Gato: «quedó bien». Antes y después: `amoxtli-reunion/comodidad/F-luz-por-detras/`.
- **«Ponte a prueba» y Conocer no iluminaban la parte** (`0546de14`). Causa: la página publicada carga `microscopio-demo/armado/demo.js` y no lo rehíce. `vistaQuieta()` no era.
- **Aro de «Ver la respuesta»** (`7b61051d`): azul 8, blanco 2.6, hueco 1.4.
- **«Letra grande» a 360** (`2138fdae`): el título crece 5 % sin sumar renglones, a 8 px de los botones. Los letreros con − y + crecen 5 % y no se enciman con el círculo «de cerca».

## Probado

| Prueba | 360 | 433 | 1920 |
|---|---|---|---|
| Práctica completa, `probar-ocho-cuadros`, alta, sin `fuente` | 82/82 | 82/82 | 80/80 |
| Muestras, `probar-muestras` | 46/46 | 46/46 | 46/46 |
| La luz nunca se pierde, `probar-luz-partes`, 25 partes | bien | bien | bien |
| Interfaz, `probar-interfaz-microscopio` | sin fallas | 1 falla | sin fallas |
| Kit, `probar-ojos-y-manos` | 5 fallas | 6 fallas | 7 fallas |

En la última corrida del kit solo miré el total: 18, igual que antes.

Con `9e712aab`; Muestras, con `2afdd68c`. `tipos`, `lint`, `revisar:reglas` y `armar:revisar`: sin errores. No se repitió la calidad ligera. Girando a 360 con el procesador 6 veces más lento: 57, 60 y 57 cuadros por segundo antes; 59, 58 y 59 después. `probar-interfaz-microscopio` ya revisa que las diez y «Cómo se ve» queden a la vista sin deslizar.

## Fallas que siguen

Ninguna es nueva.

- **Kit:** foco y Escape con teclado en esa hoja; Tab no deja ver los controles alternativos; contraste de Ajustes (puede ser foto a media entrada); orilla del botón «Luz y contraste» (1920); respuestas largas con la luz del salón (433).
- **Con «Letra grande», en el ejemplo del kit:** «Poner la laminilla» tapa la caja 61 % a 360 y 31 % a 433.
- **Interfaz, a 433 con «Letra grande»:** la explicación de «llegas» mide 56 px y la prueba pide 72; ahora es un solo renglón. Sale igual con `b9cae592`.

## Falta

- **A:** al unir, `armado/demo.js` choca con lo suyo: correr `npm run armar -- microscopio-demo` y `armar:revisar`. Conectar `U.pregunta(punto, boton, donde)`.
- **A:** queda ámbar (`#e0a23a`) en el riel de Maitl, `kit/maitl.js`. No lo toqué.
- **Sin medir en el Moto real:** la luz, quieta y girando. En PC, con el procesador 6 veces más lento, calcular la silueta toma de 185 a 355 ms, una sola vez, igual que antes; los cuadros no bajan.
- **Siguiente paso:** decidir con Diseño las fallas de arriba que son de acomodo; las demás, una por una a 360.

## Lecciones

- Una luz en 3D con pasadas de three.js bajaba de 60 a 48 cuadros; con WebGL directo y lo que tapa en una sola malla, no baja.
- Las variables nuevas del kit llevan `--om-`: `--pie` chocó con la de la página de ejemplo. Y todo cambio en `ojos-y-manos.css` se prueba también con `probar-ojos-y-manos`.
- Una sola ficha de Chrome por chat: juntar las corridas en un comando.
- Todo cambio en un `.js` del kit o del microscopio lleva `npm run armar` en el mismo commit, y se prueba **sin** `fuente`.
- `npm run armar` necesita `node_modules`: enlace a `biblioteca-f\node_modules`, y al acabar quitar solo el enlace con `(Get-Item node_modules).Delete()`.
- Sin tarjeta de video un cuadro tarda más que las esperas y salen fallas falsas. `probar-ojos-y-manos` ya la usa.
- Para esconder algo en una prueba, `display`, no `visibility`: los difuminados se encadenan.

## Reglas vigentes

Solo la rama propia, con `[skip ci]`. Sin main, sin PR, sin forzar. No se borra nada sin permiso. Chrome solo con turno (`CARRIL=F`, una ficha, tope 15 min). En pausa hasta el 26 feb: personajes, laboratorios oscuros, mechero nuevo y casa. «Terminado» solo lo dice Gato.
