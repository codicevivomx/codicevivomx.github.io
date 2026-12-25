# Tlahcuilo · registro de cambios

Una fila por cambio en la forma de uso (`kit/tlahcuilo.js` → `crearTlahcuilo` y `niveles.json`). Lo más nuevo arriba. La versión
vive en `kit/versiones.js` y la puerta la da como `VERSION`; `npm run revisar:versiones` falla si no coincide con la primera fila.
Las versiones empezaron a contarse el 23 dic 2026: las filas de antes se reconstruyeron del historial. **Mayor:** una pieza que ya
lo usa tiene que revisarse. **Menor:** crece y nada se rompe. Ejemplo mínimo: `plantilla/interactivos/tlahcuilo/`.

| Fecha | Versión | Cambio | Qué hace una pieza que ya lo usaba |
|---|---|---|---|
| 25 dic 2026 | 1.6.0 | **Sin ver en una pieza.** `reposoNitido: true` en `crearTlahcuilo` (pedido de G: en ligera, a 390 px, los números del dinamómetro no se leían): con la vista quieta un cuarto de segundo, el último cuadro se repite al doble de puntos; al volver a dibujar, regresa. Solo en ligera, no cuenta para la calidad automática y, si el primero tarda más de 120 ms, en ese aparato no se repite (`kit/nitidez.js`; `T.nitidez.ms` dice cuánto tardó) | Nada: apagado si no se pide. La pieza que lo pida no debe llamar a `T.dibujar` cuando está quieta |
| 25 dic 2026 | 1.5.5 | **Sin ver encendida en una pieza.** Las líneas de `rayasFinas` (ligera) quedan apagadas; la pieza que las quiera las pide: `crearTlahcuilo({ …, rayasFinas: true })`. Encendidas en todas no mejoraban nada visible en termómetro, pH, mechero ni separación, y en el microscopio dejaban a la vista un trazo de la pinza (visto por D). Para verlas antes de encender: `ver-rayas-finas.mjs` | Nada. Quien tenía las líneas desde 1.4.2 las pierde hasta pedirlas |
| 25 dic 2026 | 1.5.4 | **Visto en Chrome con y sin las líneas, a 433 y PC, en termómetro, microscopio y separación (3 pares de 44 a tamaño completo).** Tras el filtro las líneas casi no cambian nada: no estorban, pero tampoco se nota mejora en estas piezas. `rayasFinas` (ligera) solo pone línea a marcas de hasta 15 mm y que vengan en grupo: ocho o más de largo parecido en la misma malla. Los brillos a lo largo del vidrio y la columna de mercurio ya no la llevan (en el termómetro a 433 parecían marcas junto a los grados; aviso de D). `ver-rayas-finas.mjs` toma cada vista con y sin las líneas | Nada |
| 25 dic 2026 | 1.5.3 | **Visto en Chrome a 433 junto al agua de E (`ejemplos/dos-aguas.html`); mejora poco.** `kit/agua.js`: en el canto de lo sumergido la tolerancia de profundidad crece con la cuesta de la captura; la orilla sale más pareja y la piedra un poco más ancha. Sigue más angosta que en `kit/agua-recipiente.js`, que llena el recipiente: los rayos de la orilla caen todos en el canto de la captura. `comparar-aguas.mjs` toma las dos en la misma vista y mide el cuadro de cada una | Nada |
| 25 dic 2026 | 1.5.2 | **Sin ver en una pieza.** Al unir `integracion/ronda-4`: lo de 1.2.1 (`vidrioSobreVacio`, de D) queda junto con las dos aguas (1.5.1). La captura de `kit/fondo.js` conserva alfa 0 en lo vacío, que `kit/agua.js` necesita; `probar-agua-volumen` lo comprueba | Nada |
| 25 dic 2026 | 1.5.1 | **Visto en Chrome a 433 en el ejemplo (2 de 43 capturas), no en una pieza.** `kit/agua.js` toma los números de `kit/agua-recipiente.js` para que las dos aguas se vean y se muevan igual: absorción por metro (9, 2.2, 1), luz que guarda el agua, tono de la superficie, menisco de 1 mm, amortiguado de la ola (3.4 y 4.6 por segundo), tope de 1.6 mm y golpes en m/s (al entrar 0.032 de lado, 0.018 al fondo y −0.062 el anillo; al salir −0.012). `color` ya no tiene valor por omisión: sin color es agua; con color (`A.color("#…", turbia)`) tiñe como antes y `A.color(null)` vuelve al agua. Sigue mal: la orilla de la piedra y la línea del fondo a escalones | Si dabas `color` a `crearAgua`, nada. Si no, el agua sale más clara y menos azul |
| 25 dic 2026 | 1.5.0 | **Visto en fotos de la probeta de E a 433 y PC; sin ver el movimiento ni a 360.** Segunda puerta del agua: `kit/agua-recipiente.js` (`crearAguaRecipiente`, `crearOla`), hecha por E en la probeta modelo. Agua y vidrio con refracción en un recipiente redondo, **sin three y sin modelos**, en su propio lienzo WebGL 2; lo que se mete al agua lo da la pieza como GLSL (`figuras`) y sus niveles, en su `niveles.json`. Reparto (decisión de Gato, 24 dic): esta para recipientes en piezas que no cargan three; `kit/agua.js` para escenas 3D. Se importa directo de su archivo, no desde `kit/tlahcuilo.js`, para no cargar three. Comparada con la versión anterior de la probeta: se ve igual en las fotos y el banco de E da el mismo tiempo por cuadro dentro del ruido. Falta igualar `kit/agua.js` a sus números de color y de ola | Nada |
| 24 dic 2026 | 1.4.3 | **Sin ver.** `rayasFinas`, con lo que G vio en la prensa: la línea va por el eje de cada raya (antes, por la diagonal del cuadro, y la punta salía doble o gorda), una sola por raya; y se desvanece cuando las rayas vecinas quedan a menos de unos 2.5 px en pantalla (de lejos formaban una franja casi sólida; con 4 px se apagaban también de cerca a 360, medido por G) | Nada |
| 24 dic 2026 | 1.4.2 | **Sin ver.** Ligera: las rayas delgadas de las escalas (grabados planos) llevan además una línea de un pixel por dentro, para que no se pierdan entre pixeles (`rayasFinas` en `kit/npr.js`; pedido de G: en la prensa de jeringas a 433 faltaban las rayas de 6.5 a 9.4 cm de la regla). Media, alta y deluxe no cambian | Nada. En ligera las escalas se ven un poco más marcadas de lejos |
| 24 dic 2026 | 1.4.1 | **Visto en Chrome a 433 y PC (ejemplos), no en una pieza.** Agua: la orilla de lo sumergido tapa a medias según los cuatro puntos vecinos de la captura (`uPunto` en `kit/fondo.js`); mejora poco: sigue a escalones en un lado. Ejemplo de la flama: el alambre es de 0.5 mm y va arriba del cono, para que la cámara no lo cruce | Nada |
| 24 dic 2026 | 1.4.0 | **Sin ver en una pieza.** Entrar a lo que no se ve (`kit/viaje.js`, de «Entrar a la célula», de B): `crearViaje` y `parejo` (acercarse a paso parejo, con el dedo o solo), `crearAvisoModelo` («Desde aquí es un modelo»), `calentar` (compilar detrás de la portada) y `fundido` (reducir movimiento). Ejemplo: arriba del archivo | Nada |
| 24 dic 2026 | 1.3.0 | **Sin ver: no usar todavía en una pieza.** **Agua que dobla** (`kit/agua.js`): lo de adentro se ve más ancho y lo de atrás volteado; se mece con el aviso de contacto de Maitl. **Volúmenes que la cámara atraviesa** (`kit/volumen.js`): flama, vapor y humo. Los dos usan una sola captura del fondo (`kit/fondo.js`) | Nada: se agregan aparte. Ejemplos abajo |
| 25 dic 2026 | 1.2.1 | **Visto en Chrome a 433 en termómetro, separación, pH y balanza, en ligera, alta y deluxe; sin ver a 360, PC ni celular real.** El vidrio tiñe igual sobre la mesa que sobre el fondo vacío de la página (`vidrioSobreVacio` en `kit/npr.js`): antes la orilla de la mesa parecía un nivel de agua en una probeta vacía, y en ligera la parte vacía de un vaso no se veía. Con página oscura y en las capturas del fondo queda como antes (el agua que dobla lee ahí el alfa); la captura de la tinta de deluxe se llama `pantalla`. Prueba: `probar-vidrio-vacio.mjs` | Nada |
| 23 dic 2026 | 1.2.0 | Opciones `sol` (sombra en la mesa) y `calca` (lo que no lleva tinta de pantalla); `T.pintorDe`, `T.tintaAjustes`; la tinta de deluxe se elige con una letra (`TINTA_DELUXE` en `kit/tinta.js`); «deluxe» se recuerda en Ajustes; el cambio de nivel ya no espera a que la página dibuje | Nada. Sin `sol` no hay sombra |
| 21 dic 2026 | 1.1.0 | Nivel `deluxe` con tinta en pantalla y cono de luz (`luz` en el manifiesto, `T.luz`); subida y bajada solas; la página dibuja con `T.dibujar(escena, camara)` | Cambiar `renderer.render` por `T.dibujar`. Sin `deluxe` en el manifiesto, igual que antes |
| 21 dic 2026 | 1.0.0 | Primera versión: esqueleto desde el manifiesto, niveles ligera y alta, `T.empezar`, `T.cuadro`, `T.poner`, `T.elegir` | — |

## Agua que dobla (1.3.0)

```js
const F = crearFondo({ renderer, escena, camara });                       // kit/fondo.js: una para toda la pieza
const A = crearAgua({ fondo: F, radio: 0.0129, nivel: nivel_m });          // kit/agua.js, en metros
nodoDelVaso.add(A.nodo);  F.sin(vidrio);                                   // el vidrio lo pone la pieza (renderOrder 5) y no sale en la captura
alContacto: (c) => A.golpe(c),                                             // el aviso de Maitl, tal cual
A.nivel(nivel_m);  A.paso(dt);  F.capturar();  renderer.render(escena, camara);        // cada cuadro, en este orden
```

Sirve para recipientes redondos y derechos. Para inclinar o verter sigue `kit/liquido.js`. Ejemplo:
`interactivos/tlahcuilo/ejemplos/agua.html`.

## Volúmenes que se atraviesan (1.3.0)

```js
const V = crearVolumen({ fondo: F, ...FLAMA, escala: 0.0065 });            // kit/volumen.js. FLAMA o VAPOR; escala: metros del radio del tubo
V.nodo.position.set(0, 0.15, 0);  escena.add(V.nodo);
V.paso(dt);  F.capturar();  renderer.render(escena, camara);               // cada cuadro
V.u.uAlto.value = 3;  V.fuerza(0);  V.adentro();                           // cambia el cono · se va suave · 0–1, qué tan adentro está la cámara
```

Una receta propia es un objeto con `caja`, `u` y `glsl` (arriba de `kit/volumen.js`). Ejemplo:
`interactivos/tlahcuilo/ejemplos/volumen.html` (con `?que=vapor`, el vapor).

**De dónde sale:** el agua, del dibujo de E para la probeta; la flama, de «Dentro de la flama», de C. **Es un modelo:** la luz del agua y los
colores de la flama están dibujados para que se entiendan; la forma en que el agua dobla la luz (índice 1.333) sí es la ley de Snell.
**Verificar:** la cita del índice. No se le muestra al alumno.
