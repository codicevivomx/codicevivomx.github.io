# PR de A · `demo/microscopio` → `main`

Para Gato, antes de abrir el PR (A va primero en la fusión). **El PR no está abierto**: lo abres tú cuando lo pruebes.
La rama trae 48 commits sobre `main` (`git log --oneline origin/main..origin/demo/microscopio`).

## Qué trae

| Tema | Qué es | Dónde |
|---|---|---|
| **Maitl** (agarre) | Núcleo sin 3D y mano en el 3D: un dedo lleva, dos mueven la cámara sin soltar; flecha de altura; choques con formas simples; controles fijos que se sueltan al alejar el dedo (bug del mechero) | `kit/maitl-nucleo.js`, `kit/maitl.js`, `kit/formas.js`, página `interactivos/maitl/` |
| **Ollin** (física) | Núcleo y módulo térmico; altitud y «¿Dónde estás?» sin internet; peligro cerca de la mano; valores verificados con su margen | `kit/ollin/`, `docs/motor.md`, página `interactivos/ollin/` |
| **Caquiztli** (sonido) | El motor elige el sonido por material · acción; mismas etiquetas, mismo sonido; Gato solo veta; registro para las suites | `kit/caquiztli*.js`, `kit/sonidos/{eventos,banco,vetos}.js`, `docs/sonido.md` §0 |
| **Ajustes del aparato** | Volumen, sonidos vetados, estilo de mano, «Preparar para proyector», calidad (Avanzadas), ciudad/altitud, letra grande, alto contraste, reducir movimiento, modo clase. Sin datos personales y sin red | `kit/ajustes.js` (la pantalla es de B) |
| **Cámara** | Ya no queda bajo la mesa; «Controles alternativos» cabe a 360–412 px | `kit/camara.js` |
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
   ubicación del aparato no se guarda.
7. **Pellizco** sobre el 3D: acerca la cámara, no agranda la página.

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
- **Conflictos con la rama de C**: los dos tocamos `docs/carriles/C.md`, el armado de las piezas y los archivos del
  kit que C usa. Si C fusiona antes, hay que volver a correr `npm run armar`.

## Pruebas corridas (17 dic)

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

No corrí aquí las suites de las piezas de C (balanza, mechero, separación, termómetro, probeta, pH, dinamómetro,
clasifica, vacunas): su armado cambió porque `kit/sonido.js` y `kit/calidad.js` traen `kit/ajustes.js`. Las corre la CI
al subir; si alguna falla, es lo primero que hay que ver.
