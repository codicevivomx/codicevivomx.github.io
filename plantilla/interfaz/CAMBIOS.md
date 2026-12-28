# Interfaz de Amoxtli · registro de cambios

**Versión vigente: 1.3.1.** Está escrita en la primera línea de `fundamentos.css`, `piezas.css`, `ayudante.css` y `luz.css`.

Está congelada: un nombre de variable, de clase o de pieza no cambia ni desaparece dentro de la 1.

- **1.0.x**, arreglos: algo se veía o se leía mal. No hay que tocar nada en las piezas.
- **1.x.0**, algo nuevo: una pieza, un ícono o una variable más. Lo que ya usas sigue igual.
- **2.0.0**, algo se renombra o se quita. Solo con el visto bueno de Gato y con su tabla de cambio.

Solo F edita esta carpeta. Si falta algo o algo no te sirve, escríbelo en `docs/carriles/` de tu carril y F lo agrega aquí.

## La interfaz única («Ojos y manos») · 28 dic 2026

La versión no cambia. Para que sea cómoda a la primera (28 dic, nombres de `comodidad.json`):

- `U.paso` acepta `donde`, `senala` y `mira`. El kit señala la parte del paso desde el principio, por fuera.
- `U.rotulo` toma `{ nombre, oficio: { hace } }`. Con solo texto sigue sirviendo, pero la prueba falla.
- `U.decide(…, { alterno: true })` para el botón que hace el paso. `U.aviso` para avisar sin quitar la instrucción.
- «Controles alternativos» en Ajustes: apagados de inicio, y se avisa si se prenden.
- **Corregido:** al tocar un renglón de Ajustes la lista se movía, y un segundo toque prendía el de junto.
- Prueba nueva: `pruebas/revisar-tapado.js`.

Con la hoja de Diseño que aprobó Gato (28 dic):

- La señal del paso trae su **mano ayudante**. Sale sola; el paso puede afinarla con `ayuda`.
- **Letrero del oficio:** dibujo, verbo y con qué, en lugar de «Grande» y «Chico». `U.rotulo(L, fn)`, con `L` como viene en `letreros` de `comodidad.json`: `{ control, lado, espeja, hace, que }`. Las llamadas de antes siguen sirviendo.
- `U.sol`: Luz y Contraste, por el ocular. `U.nodo.dataset.hoja` puede valer ahora `"luz"`.
- `U.tienes`: lo que se lee y se señala mientras lleva algo en la mano.
- «Mover con botones» ya no se prende con Tab, y − y + van dentro del letrero.
- **Corregido:** un botón que sale debajo del dedo ya no se oprime al levantarlo. Al tocar la laminilla se tomaba y se soltaba en el mismo toque.

Con las secciones 15 a 18, que aprobó Gato (28 dic):

- `U.posiciones({ control, posiciones, puesta })`: el número junto a cada lente. `enPantalla("4×", "revolver")` dice dónde está cada una.
- `U.rotulo(…)` regresa también `cambia(letrero)`. Su función recibe ahora `(hacia, control)`; las que solo leen `hacia` siguen sirviendo.
- Un letrero con `tambien` lleva cuatro flechas de 44 con «Mover con botones».
- `U.pregunta({ pregunta, respuesta }, boton)`: la respuesta sale solo al tocar «Ver la respuesta».
- `U.aviso` pone en negrita la primera oración. La mano ayudante sale también junto a un letrero si el paso trae `ayuda.hacia`.
- `U.decide(…, { otro: { dice, hace } })`: un segundo botón, de vidrio. Todavía no tiene dibujo de Diseño.
- El «dónde» y los avisos bajan de 17 a 15 px en celular y de 19 a 18 por escala en PC, como en las imágenes. «Letra grande» los agranda.
- `revisar-tapado.js` mide cada posición y falla si una se ve sin su número.

Lo que se corrigió en `kit/ojos-y-manos.js` y `.css`, visto con el microscopio de verdad:

- «Modo clase» en Ajustes: letra de proyector desde 900 px, 1.25 a 1024, 1280 y 1366, y 1.65 desde 1600. En esta interfaz no quita la mano (Gato).
- Las manos y «Más contraste» se guardan en `kit/ajustes.js`. Quien ya había elegido algo lo conserva. **«Más contraste» y «Contraste» de las demás piezas son ahora el mismo ajuste:** prenderlo en una lo prende en todas.
- La línea del círculo «de cerca» es fina, sin punto, y no llega a tapar lo que señala. El círculo se corrió hacia la orilla.
- En celular, la explicación del ocular sale debajo del campo.
- El ancho de la frase cambia cuando ya está apagada, y el logro cabe en un renglón a 1280 y 1366. A 1920 sigue en dos: en uno entraría a la zona de las manos.
- A 1920, el logro del ocular ya no entra a la zona de las manos.
- A 1920, el letrero del círculo «de cerca» ya no tapa la punta de la platina.
- `U.paso({ …, bien: true })`: un logro que se queda, con palomita y explicación. Antes la pieza tenía que decir la misma frase dos veces: como logro y luego como paso (lo encontró A).
- Con «menos movimiento» prendido en el aparato, Menú, Ajustes y el cuaderno entraban y salían de golpe en las piezas: `kit/demo.css` les cortaba el difuminado. Ya no; las demás piezas quedan igual.
- Los botones de «Mi cuaderno» conservan su orilla completa también en el ocular.
- Con «Más contraste», los botones de color dentro de una hoja llevan la orilla oscura, como los demás. La blanca no se veía y el botón quedaba más chico.
- En PC y proyector el círculo «de cerca» ya no sube cuando hay un botón abajo: a 1920 tapaba la orilla de Ajustes. En celular sí sube, y ahora se desliza con su línea en vez de saltar; con «Menos movimiento» se apaga, cambia de lugar y vuelve. `revisar-lugar.js` ahora avisa si el círculo se encima con un botón.
- Con «Menos movimiento», la frase se va antes de que entre una hoja y vuelve cuando la hoja ya se fue: el título y la frase ya no se enciman.
- Con una hoja abierta también se esconden «Grande» y «Chico»; antes se asomaban cortados.
- En pantallas chicas con letra de proyector, «Grande» y «Chico» se acercan a las manos para no salirse.
- `revisar-lugar.js` ya no marca «orilla» abajo en una hoja que se recorre; antes solo perdonaba a Ajustes.

## Pruebas · 27 dic 2026

La versión no cambia. Si la página trae la interfaz única (`kit/ojos-y-manos.js`), `revisar-lugar.js` falla también si algo entra en la zona de las manos o si la frase pasa de dos renglones en celular. Las demás páginas dan lo mismo que antes. Se prueba con `probar-ojos-y-manos.mjs`.

En esa interfaz la hoja del menú y la de Ajustes son de vidrio y la frase va sin tarjeta: `revisar-lugar.js` ya las reconoce. «Créditos de las fotos», al pie de Muestras, es un renglón de letra: ahí pide 44 px y no 48 por la escala. El interruptor de `data-luz="prendida"` se llama ahí «Más contraste» y sale apagado.

En proyector (desde 1600 px) la hoja vieja de Ajustes (`kit/ajustes-pantalla.css`) pasa de 11–16 px a 18–24.

## 1.3.1 · 26 dic 2026

Tres arreglos, todos en `luz.css`. Nada se renombra y no hay que tocar nada en las piezas.

- **Botón apagado con la luz del salón prendida:** se veía igual que uno normal. Ahora su orilla va cortada.
- **Botón cargando:** se quedaba sin orilla, porque la rueda usa su lugar. Ya la conserva, en vidrio y en azul. El que lleva `data-estado` se queda con la suya.
- **Avisos en escena clara:** traían por dentro la sombra de los botones y parecían oprimibles. Ahora son una hoja lisa.
- `probar-lugar.mjs` revisa además un botón apagado y dos cargando, con la luz del salón apagada y prendida.

## 1.3.0 · 26 dic 2026

Es «claro y oscuro», la sección A7 de la guía, que Gato aprobó el 26 dic con la orilla **media**. Nada se renombra. **No la metas en una pieza antes de abrir la fábrica.**

**Cambia solo, sin tocar las piezas:**

- El ayudante sigue siendo oscuro en todas partes, y sobre una escena clara su cuerpo sube de 78 a 90 % (`--v-ayudante`).
- El aro de «logrado» se ve también en escena clara: lleva por fuera un filo verde hondo (`--v-logro`). El aro blanco del asa lleva uno de tinta (`--v-filo`), porque el asa nunca es verde. En lo oscuro quedan igual.

**Entra solo si enlazas `luz.css`, después de `ayudante.css`:**

- La orilla de sombra del vidrio claro. Cada pieza pone sus dos colores, `--tema-sombra` y `--tema-velo`, en el mismo elemento que lleva `.ax`.
- `.velo`, la sombra clara o oscura que va detrás del texto.
- `data-estado="logrado|cuidado|peligro|error"` en un botón, siempre con su ícono, y `.aviso.error`.
- `data-luz="prendida"`, para el proyector con la luz del salón prendida.
- En proyector la orilla de todo el vidrio crece a 2.5 px (2 si la pantalla es de un punto por píxel). Es lo único que cambia en lo oscuro.

**Nuevo:** el ícono `error`, un eslabón roto; `temaDe` en `luz.js`, para una pieza cuya luz baja sin cambiar de lugar; y `pruebas/revisar-luz.js`, que mide letra y orilla sobre la foto real de la pantalla.

## 1.2.1 · 26 dic 2026

- El borde de luz sale parejo en cualquier lugar de la pantalla. En los ayudantes se veían tramos el doble de gruesos, porque 1.4 px no cae en píxeles enteros. No hay que tocar nada en las piezas.
- `revisaLugar` tolera medio píxel también en las orillas, como ya hacía con los tamaños: en proyector marcaba 19.797 contra 19.8.

## 1.2.0 · 26 dic 2026

Gato aprobó la guía de diseño y el vidrio de las escenas claras. Nada se renombró.

- **Nuevo:** los ayudantes, en `ayudante.css` y `ayudantes.js`: ojo, asa de la liga, mano, lupa, flecha y flecha que gira. Necesitan `piezas.css`. Sustituyen a `.senal`, que sigue funcionando en las piezas que ya la usan.
- **Nuevo:** borde de luz del botón azul (`--acento-luz`). Aparece solo, sin tocar las piezas.
- **Cambia lo que ya usas:** en `data-tema="claro"`, la sombra del vidrio es azulada y un poco más firme (`--v-sombra`).
- **Nuevo:** `data-tema="oscuro"` y `data-nitido` también sirven en un elemento de adentro, no solo donde va `class="ax"`. Variables `--v-flecha` y `--v-halo`, para lo que se dibuja directo sobre la escena.
- **Nuevo:** `pruebas/revisar-lugar.js`, la prueba del lugar de los botones, y el contraste de los ayudantes en `probar-contraste.mjs`.
- **`docs/interfaz.md`** es un solo documento con la guía aprobada: umbral, vidrio, ayudantes, lugares y nueve pruebas.

## 1.1.0 · 24 dic 2026

- **Nuevo:** `.redondo`, para el botón de un solo ícono (regresar, cuaderno, ajustes, cerrar). Se suma a `.boton.sobre.icono`. Nada de lo que ya usas cambia.
- **Reglas de Gato en `docs/interfaz.md`:** «Nada de cortes duros» y «Los tres botones».

## 1.0.0 · 23 dic 2026

Gato eligió la dirección B, «Tinta y vidrio».

- **Esquinas.** Botones con las esquinas de la portada (`--r-control`, 15 px) y separados de la orilla. Ningún botón va a ras.
- **Hojas.** Se apoyan en la orilla y redondean las esquinas que quedan libres, también en PC (`--r-tarjeta`, 20 px).
- **Portada del muestrario** igual a la de la página: tres entradas del mismo nivel, «Entrar al laboratorio» y «El salón».
- **Se quitó** la dirección A y el atributo `data-direccion`. Si quedó escrito en alguna página, no hace nada.
- **Nuevo:** `puente.css`, para adoptarla sin reescribir los colores, y `.grupo`, varios íconos en un solo vidrio.

## 0.1.0 · 23 dic 2026

Propuesta con dos direcciones, A «Vidrio líquido» y B «Tinta y vidrio», para que Gato eligiera.
