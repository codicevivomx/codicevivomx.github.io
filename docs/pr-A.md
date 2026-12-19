# PR de A · `demo/microscopio` → `main`

Para Gato, antes de abrir el PR (A va primero en la fusión). **El PR no está abierto**: lo abres tú cuando lo pruebes.
La rama trae 56 commits sobre `main` (`git log --oneline origin/main..origin/demo/microscopio`).

## Qué trae

| Tema | Qué es | Dónde |
|---|---|---|
| **Maitl** (agarre) | Núcleo sin 3D y mano en el 3D: un dedo lleva, dos mueven la cámara sin soltar; flecha de altura; choques con formas simples; controles fijos que se sueltan al alejar el dedo (bug del mechero) | `kit/maitl-nucleo.js`, `kit/maitl.js`, `kit/formas.js`, página `interactivos/maitl/` |
| **Ollin** (física) | Núcleo y módulo térmico; altitud y «¿Dónde estás?» sin internet; peligro cerca de la mano; valores verificados con su margen | `kit/ollin/`, `docs/motor.md`, página `interactivos/ollin/` |
| **Caquiztli** (sonido) | El motor elige el sonido por material · acción; mismas etiquetas, mismo sonido; Gato solo veta; registro para las suites | `kit/caquiztli*.js`, `kit/sonidos/{eventos,banco,vetos}.js`, `docs/sonido.md` §0 |
| **Sonidos continuos** (18 dic) | `S.seguir(evento, fuente, {curva})` sigue un valor que cambia: un continuo sube y baja su volumen (hervor, flama), un efecto se repite al ritmo del valor (goteo). `deOllin(M, id, campo)` lee el valor de Ollin. Conectado: el vaso de Ollin hierve con sonido (`ollin/vaso.hierve`) | `kit/caquiztli.js`, `interactivos/ollin/ollin-prueba.js`, `docs/sonido.md` §0 |
| **Sonido en cada paso de Guíame** (18 dic) | Cada renglón del registro lleva el paso vigente; `kit/sonidos/guiones.js` dice qué debe sonar (y qué nunca) en cada paso; `revisarSonido()` lo compara. Lo esperado puede llegar hasta 1.5 s después de cumplirse el paso (el clic del revólver llega al terminar de girar) | `kit/caquiztli-nucleo.js`, `kit/sonidos/guiones.js`, `captura-demo.mjs` |
| **Ajustes del aparato** | Volumen, sonidos vetados, estilo de mano, calidad (Avanzadas), ciudad/altitud, letra grande, alto contraste, reducir movimiento, **colores** (normal, rojo-verde, azul-amarillo; la pide B) y **«Modo clase / Preparar para proyector»**, que ahora es un solo ajuste (`modoClase`, quita la mano; quien tenía guardado `proyector` pasa solo). Sin datos personales y sin red | `kit/ajustes.js` (la pantalla es de B) |
| **Cámara** | Ya no queda bajo la mesa; «Controles alternativos» cabe a 360–412 px. **Arreglo del 18 dic** (regresión que halló C): el piso del punto que se mira ya no es lo más bajo de las mallas, sino lo más bajo entre las mallas y lo que la pieza misma puso como mirada; un pellizco o la rueda siguen sin poder bajarlo. Antes tumbaba 66 pruebas del mechero y 1 de la balanza | `kit/camara.js` |
| **Vocabulario y Ollin** (18 dic) | Acción «apagar» para `cerillo.apaga` y `flama.apaga` de C (la sala aún no tiene sonido: `revisar:sonido` lo avisa). Ollin da `burbujeo` 0–1 (qué tan fuerte hierve, del vapor que sale) y el hervor lo sigue | `kit/caquiztli-nucleo.js`, `kit/ollin/termico.js` |
| **Microscopio** | Arranque en frío sin NaN; cerrar el ocular a medio arrastre sin NaN; sonido por Caquiztli | `microscopio-demo/demo.js` |
| **Estereoscopio** | Sonido por Caquiztli | `estereoscopio/estereo.js` |
| **Pruebas y CI** | Mono para todas las piezas (`probar-mono.mjs`, `PANTALLA=`), suite del microscopio en 4 tandas, `turno.mjs` con cola justa, `revisar:sonido`, `revisar:ajustes`, `revisar:duenos`, tipos y linter | `.github/workflows/revisar.yml`, `plantilla/modelos/kit-instrumentos/fuentes/` |
| **Docs** | Revisión del código de C, bugs de la noche, pedidos a C | `docs/revision-C-por-A.md`, `docs/bugs-noche-A.md`, `docs/carriles/` |

## Qué probar (en tu cel, unos 15 min)

1. **Microscopio** (`microscopio-demo/`): la práctica completa con Guíame. Prende el sonido: el macro y el micro
   suenan de corrido al girar, el revólver hace clic al encajar, la pinza y la laminilla suenan al tocarlas.
2. **Volumen**: bájalo a 30 %, cierra y vuelve a abrir: debe recordarse. Abre el estereoscopio: mismo volumen.
3. **Sonidos parejos**: ¿alguno se oye mucho más fuerte o más débil que los demás? Ahora todos llevan la misma
   ganancia; los tornillos antes iban más bajos.
4. **Mismo sonido**: la pinza del microscopio y las pinzas del estereoscopio suenan igual (las dos son «metal ·
   golpe»). Es tu regla nueva; si un sonido no te gusta, se veta (`kit/sonidos/vetos.js`) y el motor pone el siguiente.
5. **Maitl** (`interactivos/maitl/`): toma la cápsula, llévala, sube con la flecha, gira el collarín y aleja el dedo:
   debe soltarse.
6. **Ollin** (`interactivos/ollin/`): elige otra ciudad en «¿Dónde estás?», recarga: debe seguir esa ciudad. La
   ubicación del aparato no se guarda. Prende el sonido y la parrilla: cuando el agua hierve se oye el hervor, y se
   calla solo al apagar la parrilla y enfriarse.
7. **Modo clase / proyector**: actívalo y la mano desaparece; desactívalo y vuelve.
8. **Pellizco** sobre el 3D: acerca la cámara, no agranda la página.

## Riesgos

- **Sonido distinto al que elegiste en la sala.** Con Caquiztli el motor elige; lo de `elecciones.json` ya no manda en
  el microscopio ni en el estereoscopio. Las etiquetas de los 91 objetos de la sala las puse yo
  (`hacer-banco-sonidos.mjs`, `ETIQUETAS`): si alguna está mal, un sonido puede no ir con su objeto.
- **Las piezas de C siguen con el sonido viejo** hasta que las migre (pedido en `docs/carriles/C.md`). Las dos formas
  conviven sin chocar.
- **Todas las piezas se rearmaron**: `kit/sonido.js` y `kit/calidad.js` ahora traen `kit/ajustes.js`. Si alguien ya
  tenía forzada la calidad por enlace, el enlace sigue mandando.
- **Peso**: el banco de sonidos agrega ≈ 28 KB sin comprimir a las piezas que usan Caquiztli; los sonidos solo bajan
  al prender el sonido.
- **No medido en un cel real**: los cuadros lentos del ocular a 40× (bug 4 de la noche) y el pellizco sobre paneles
  (`data-sin-pellizco` es opcional y ninguna pieza lo usa aún).
- **Pantalla de Ajustes de B**: revisada el 18 dic. `kit/ajustes-pantalla.js` (`historia/tenochtitlan`) usa los mismos
  10 nombres que `kit/ajustes.js` y su `ajustes.js` es idéntico; solo el boceto HTML viejo usaba otros nombres.
- **Continuos solo en Ollin**: la flama y el goteo tienen su receta en `docs/sonido.md`, pero ninguna pieza los usa
  aún. El `burbujeo` de Ollin es una escala (1 = 0.2 g/s de vapor), no física medida: si el hervor suena
  muy bajo o muy alto en el cel, se ajusta `BURBUJEO_G_S`.
- **«apagar» sin sonido**: si C declara un evento con esa acción antes de que Gato agregue un sonido a la sala, la CI
  falla.
- **«Ajustar el cero» de la balanza a 1280** falla en la rama de C con y sin la línea de la cámara: no es del kit;
  se lo pasé a C.
- **Conflictos con la rama de C**: los dos tocamos `docs/carriles/C.md`, el armado de las piezas y los archivos del
  kit que C usa. Si C fusiona antes, hay que volver a correr `npm run armar`.

## Pruebas corridas (17 y 18 dic)

Ver el reporte final del carril A (tabla con suite, resultado y hora). Node: `revisar:sonido`, `revisar:ajustes`,
`armar:revisar`, `revisar:duenos`, `tipos` y `lint` limpios.

| Suite (17 dic, Chrome salvo donde dice node) | Resultado |
|---|---|
| `captura-demo.mjs` (microscopio, 4 tandas) | 117 + 90 + 106 + 7 = 320 ok, 0 fallas |
| `captura-estereo.mjs` | 70 ok, 0 fallas |
| `probar-sonido.mjs` (con Caquiztli, vetos y ajustes) | 24 ok |
| `probar-kit.mjs` | 176 ok, 0 fallas |
| `probar-ollin-pagina.mjs` · `probar-ollin.mjs` (node) | TODO BIEN · TODO BIEN |
| `probar-mono.mjs` probeta 412 semilla 7 · vacunas 412 semilla 3 | TODO BIEN (el zoom ya se atribuye al panel, no al 3D) |

El 18 dic (después de lo nuevo): `revisar:sonido` 520 revisiones, `revisar:ajustes` 33, tipos, lint, `armar:revisar` y
`revisar:duenos` limpios. En Chrome: `captura-demo.mjs` tanda 1 118 ok, 0 fallas (con la revisión del sonido por paso de Guíame);
`probar-ollin-pagina.mjs` TODO BIEN (el hervor suena y se calla al enfriarse); `captura-estereo.mjs` 70 ok y
`probar-sonido.mjs` 24 ok (01:09, antes de la gracia de 1.5 s, que no los toca).

No corrí aquí las suites de las piezas de C (balanza, mechero, separación, termómetro, probeta, pH, dinamómetro,
clasifica, vacunas): su armado cambió porque `kit/sonido.js` y `kit/calidad.js` traen `kit/ajustes.js`. Las corre la CI
al subir; si alguna falla, es lo primero que hay que ver.

**18 dic, tarde (arreglo de la cámara, «apagar», burbujeo):** node limpio (`revisar:sonido` 520, `revisar:ajustes` 33,
`probar-ollin` con el burbujeo, tipos, lint, `armar:revisar`, `revisar:duenos`). Chrome en mi rama: `probar-camara.mjs`
TODO BIEN, `probar-ollin-pagina.mjs` TODO BIEN, `captura-estereo.mjs` 70 ok, `captura-demo.mjs` 4 tandas 118 + 90 + 106 + 7 ok, 0 fallas (la tanda 1 tuvo una vez un tropiezo de tiempo, 2965 ms
en «selector en el ocular»; repetida, 1408 ms y sin fallas). Chrome en la rama
de C (`instrumentos/piezas` en 7a34735) con mi `camara.js`: mechero `tubo,combustion,practicas,prueba` 41 ok y `guia`
37 ok, 0 fallas; balanza `tecnica` 121 ok y 1 falla («Ajustar el cero» a 1280, que no es de la cámara).
