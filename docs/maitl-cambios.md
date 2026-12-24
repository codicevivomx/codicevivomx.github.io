# Maitl · registro de cambios

Una fila por cambio en la forma de uso (`kit/maitl.js` → `crearMano`, `kit/maitl-controles.js` → `crearControles`). Lo más
nuevo arriba. La versión vive en `kit/versiones.js` y cada puerta la da como `VERSION`; `npm run revisar:versiones` falla si no
coincide con la primera fila. Las versiones empezaron a contarse el 23 dic 2026: las filas de antes se reconstruyeron del
historial. **Mayor:** una pieza que ya lo usa tiene que revisarse. **Menor:** crece y nada se rompe.

| Fecha | Versión | Cambio | Qué hace una pieza que ya lo usaba |
|---|---|---|---|
| 24 dic 2026 | 1.7.0 | Encajes (`encajes` en `tacto.json`, o la opción `encajes`): meter, posar, colgar, pinzar y enroscar, con tolerancia y con el motivo si no entra; avisos `alEncajar`, `alSalirEncaje` y `alRosca`; `M.enroscar`; lo que tiene rosca se gira arrastrando el dedo sobre ello | Nada. Para usarlos, declararlos: receta, punto 1 |
| 24 dic 2026 | 1.6.0 | Agarres con postura, condición y herramienta (`agarres`, `herramienta`, `no_tocar` en `tacto.json`; `condiciones`); dos dedos sobre la herramienta la aprietan; `desvios` y `alRodear` para el aire caliente; `M.puntoMano`, `M.herramienta`, `M.apretar`, `M.abrir`. `manos/manos.js` pasa a `kit/manos.js`, con catálogo de modelos | Nada: la ruta vieja de `manos.js` sigue sirviendo. `agarres` ya se revisa al cargar: si lo declaraste, sigue la receta |
| 24 dic 2026 | 1.5.0 | Huecos y objetos acostados (`tacto.json`): `hueco`, formas en lista, `giro`, `recibe`, `reposo`, `rumbo` y `mesa`; aviso `alSalirse`. Estados nuevos en `M.nucleo`: `dentro`, `tumba`, `resbala`, `fuera` | Nada. Para usarlo, declararlo: receta, punto 1 |
| 23 dic 2026 | 1.4.1 | La flecha de altura, los aros y la línea de apoyo toman la tinta y el acento de la interfaz 1.0; antes, crema y mostaza | Nada |
| 23 dic 2026 | 1.4.0 | Encajado: `M.encajar(id)` y `desde` en cada objeto, para lo que queda puesto en algo que la página mueve (la laminilla en la platina, el gotero en su frasco). `queToca(ev)`: la página dice qué objeto toca el dedo | Nada |
| 21 dic 2026 | 1.3.0 | Controles (`kit/maitl-controles.js`): `crearControles` con fricción, muescas, topes, forzado, seguro y rosca declarados en `tacto.json`; `C.limites` para topes que cambian; `VIBRA` y `limitarVibracion` | Nada |
| 19 dic 2026 | 1.2.0 | Tacto real: opción `tacto: leerTacto(datos)`. Con ella lo cargado pesa, lo soltado se queda donde cae y nada se atraviesa. `M.sincronizar(id, { motivo })` y `M.cancelar(donde, { motivo })` piden el motivo | Nada si no pasa `tacto`. Al pasarlo, dar el motivo cuando la página mueve algo sin la mano |
| 16 dic 2026 | 1.1.0 | Formas y obstáculos (`forma`, `obstaculos`), flecha de altura, `M.cancelar`, `M.cerrarGesto` y controles fijos (`fijos`, `alTomarControl`, `alMoverControl`, `alSoltarControl`) | Nada. La perilla «Altura» vive solo en `alternativos` |
| 15 dic 2026 | 1.0.0 | Primera versión: `crearMano` con un dedo que lleva, dos que mueven la cámara, zonas, condición y «Soltar» | — |
