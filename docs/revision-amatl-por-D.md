# Revisión de Amatl (rama de E) hecha por D · 21 dic 2026

**Qué se revisó y qué no.** La rama `motores/amatl` (carpeta `biblioteca-e`) **no tenía ningún commit propio** a las
19:29 del 21 dic 2026: estaba en `54804bc`, igual que `main`. Lo que hay es trabajo sin guardar en esa carpeta, y eso
fue lo que leí: `kit/cuaderno.js`, `kit/cuaderno.css`, los cambios a `kit/guiame.js` (Tlamatini), la página
`interactivos/amatl/` y `probar-amatl.mjs`. Es una foto de un trabajo que sigue cambiando: **hay que repetir la
revisión cuando E haga commit**.

Solo leí. No corrí su suite (habría sido ocupar Chrome con archivos de otro carril) ni toqué nada en su carpeta. Cada
hallazgo dice si lo comprobé en el código o si es una sospecha por confirmar.

## Lo que está bien (no cambiar)

- **Privacidad.** `cuaderno.js` no usa red y no tiene ningún campo de texto: no puede pedir nombre. La hoja de dibujo
  dice «No escribas tu nombre», el encabezado avisa que quien use el aparato lo ve, y «Terminar clase» ofrece imprimir
  y después borrar todo, con dos toques. La suite revisa las dos primeras cosas leyendo el código.
- **Textos como texto.** Títulos y datos entran con `textContent`; la suite mete `<img onerror>` y comprueba que no
  corre. Las imágenes viejas solo se aceptan si empiezan con `data:image/`.
- **Fallas previstas.** Sin IndexedDB trabaja en memoria y lo dice; sin espacio avisa y devuelve `null`; un
  `cv-cuaderno` roto no truena; las páginas de la célula se copian sin tocar su lista.
- **Tlamatini no castiga.** Sin puntos ni reloj; si el alumno ya vio el resultado no se le pide adivinarlo; los
  errores en los datos se anotan en `sinEntender` y `faltan` en vez de salir a medias.
- **Accesibilidad.** Botones de 44 px, foco visible, `dialog` con título, avisos con `role="status"`, el lienzo con su
  descripción, borrar con confirmación que se cancela al tocar otra cosa.

## Hallazgos

Orden: primero lo que puede dar un resultado equivocado al alumno o romper la fusión.

| # | Qué | Dónde | Cómo lo sé | Propuesta |
|---|---|---|---|---|
| 1 | **La segunda comparación mira el mundo tarde.** Guíame solo evalúa el paso actual. Con dos predicciones sobre el mismo paso, la segunda se compara cuando el alumno toca «Seguir» en la primera, no cuando terminó el experimento. En la página de prueba no se nota (los vasos no cambian solos); en una pieza con Ollin sí: el agua se sigue calentando mientras el alumno lee. El comentario dice «se mira en el momento en que termina el paso», y solo es cierto para la primera | `guiame.js`, `pasosDe`, `hecho` del paso `compara_*` | leído en el código (`evaluar` avanza con `while … pasos[G.paso].hecho(s)`) | que todas las predicciones de un mismo `compara_tras` se comparen juntas, cuando lo hace la primera. Agregar a la suite un caso en que el estado cambie entre las dos comparaciones |
| 2 | **Los armados no están al día.** `guiame.js` cambió y ahora carga `condicion.js` desde ahí; las 12 piezas lo empaquetan, pero en la carpeta de E no hay ningún `armado/` modificado. `npm run armar:revisar` va a fallar | carpeta de E, `git status` | comprobado (0 archivos de `armado/` cambiados); no corrí `armar:revisar` allá | `npm run armar` antes del commit (lección del kit) |
| 3 | **Choque al fusionar con D.** Los dos carriles tocamos `suites-cambiadas.mjs` y los `armado/` (D cambió mechero, separación y termómetro porque `calibracion.json` creció). Ya moví mi línea lejos de la de E para que git no marque conflicto en `suites-cambiadas.mjs`; los armados sí chocarán | los dos árboles | comprobado en los dos `git diff` | quien fusione segundo corre `npm run armar` después de fusionar `main`, en vez de resolver el conflicto a mano |
| 4 | **Tlamatini pesa en todas las piezas.** Unas 95 líneas viven en `guiame.js`, que cargan las 12 piezas, y hoy ninguna lo usa («páginas ligeras») | `guiame.js` | leído; no medí cuántos KB suma al armado | medirlo con `npm run armar` (antes y después). Si pasa de 2–3 KB por pieza, sacarlo a `kit/tlamatini.js` y que lo importe solo quien lo use |
| 5 | **«Guardar en mi cuaderno» se puede tocar varias veces** y guarda una página igual cada vez | `pasosDe`, acciones del paso `compara_*` | leído | quitar o apagar el botón después del primer guardado |
| 6 | **`navigator.storage.persist()` en Firefox** abre una ventana de permiso al guardar la primera página. Un alumno no sabe qué contestar | `cuaderno.js`, `guardar` | sospecha: lo recuerdo de Firefox, no lo abrí ni lo probé. **Verificar** | probar en Firefox; si pregunta, llamarlo solo en Chrome o quitarlo |
| 7 | **Un solo tropiezo al abrir la base manda el cuaderno a memoria** por el resto de la visita: las páginas ya guardadas dejan de verse y el aviso dice que el navegador «no deja guardar» | `cuaderno.js`, `conBase` | leído; no lo provoqué | reintentar una vez al abrir el cuaderno antes de quedarse en memoria |
| 8 | **Borrar una página vieja puede decir «No se pudo hacer» aunque sí se borró**: el `localStorage.setItem` de `borrarPagina` no tiene `try`, y `vaciar` sí | `cuaderno.js`, `borrarPagina` | leído | el mismo `try` que en `vaciar` |
| 9 | **`hallazgo()` lee todo el cuaderno, con sus imágenes, cada vez** que se llama, solo para saber si ya existe | `cuaderno.js`, `hallazgo` | leído | pedir esa sola página por su id (`get`). Importa si una pieza lo llama en cada cuadro |
| 10 | **Si `afterprint` no llega** (pasa en algunos navegadores de cel), `data-cv-imprime` se queda puesto y la siguiente impresión de la página, que no sea del cuaderno, sale en blanco | `cuaderno.js`, `imprimir` | leído; no probado en cel (lección 4) | quitar la marca también al volver a la página (`focus`) o al cerrar el cuaderno |
| 11 | **La suite cuenta «12 piezas con Guíame» a mano.** Cuando C agregue la número 13 fallará sin que nada esté mal | `probar-amatl.mjs`, sección 1 | leído | quitar el `=== 12`; basta con que ninguna traiga `tlamatini` |
| 12 | **`probar-amatl-diag.mjs`** es casi una copia de la suite (difieren en 66 líneas) | carpeta de E | comprobado con `diff` | si es de diagnóstico, no subirla |
| 13 | **Faltan los documentos que el código cita:** `docs/amatl-tlamatini.md` (lo nombran `cuaderno.js` y `guiame.js`) y `docs/carriles/E.md` | carpeta de E | comprobado: no existen | escribirlos antes del PR |
| 14 | **La pregunta se lee dos veces** con lector de pantalla en las predicciones de opciones: es el texto del paso y también el nombre del grupo de botones | `pasosDe`, `pide.etiqueta` | leído; no probado con lector | nombre corto para el grupo («Opciones») |
| 15 | **El dibujo no tiene alternativa sin puntero.** Es de esperarse, pero el estándar de instrumentos pide decirlo | `cuaderno.js`, hoja de dibujo | leído | una línea en el documento de diseño: quien no puede dibujar guarda foto o medición |

## Dudas para E (no son errores)

- `guiame.js` es del kit (carril A). ¿El encargo de E lo autoriza a cambiarlo, o va como pedido en su archivo de
  carril? `revisar:duenos` no lo detecta porque es el kit mismo.
- Los pasos de Tlamatini cuentan como pasos en la evidencia (`sesion.pasos`), también los que se saltan porque el
  alumno ya había visto el resultado. ¿Eso es lo que se quiere en el reporte del maestro?
- La suite corre por omisión en el puerto 8001, que es el de A. Con el semáforo no chocan, pero convendría que el
  valor por omisión fuera el de E.
- No vi prueba en cel real ni en Safari; IndexedDB con imágenes es justo donde Safari se porta distinto (lección 4).

## Lo que no revisé

`cuaderno.css` a fondo (solo las reglas de impresión y de tamaño), `amatl.css`, las capturas, el comportamiento real
en navegador y el contenido pedagógico del misterio de ejemplo.

## Segunda ronda · commit `708a0f40` (22 dic 2026)

E hizo commit el 22 dic a las 03:29. Repetí la revisión **sobre ese commit** con `git show` (no sobre su carpeta, que
ya trae más cambios sin guardar). Solo leí: no corrí `probar-amatl.mjs` ni nada en su carpeta.

| # | Estado en `708a0f40` | Cómo lo sé |
|---|---|---|
| 1 | **Corregido.** Las comparaciones de un mismo paso comparten la lista `miran` y se resuelven todas la primera vez; la suite tiene el caso con el mundo cambiando (`x` pasa de 5 a 9 y las dos dicen «Pasó: 5») | leído en `guiame.js` y en la suite; no la corrí |
| 2 | **Sigue abierto en este commit.** No trae ningún `armado/`, y `guiame.js` cambió: `armar:revisar` fallaría aquí. E avisa que van en un commit aparte al final; en su carpeta ya hay armados rehechos sin guardar | `git show --stat` (0 archivos de `armado/`) |
| 3 | Igual: quien fusione segundo trae `main` y corre `npm run armar`. E y D lo dejamos escrito | los dos archivos de carril |
| 4 | **Abierto.** Sin medir cuánto suma Tlamatini a cada pieza | `carriles/E.md` |
| 5 | **Corregido.** El botón pasa a «Guardado» y no repite; si no se pudo guardar, vuelve a servir | leído |
| 6 | **Corregido** con una revisión del nombre del navegador (en Firefox no se pide). Sigue sin probarse en Firefox | leído |
| 7 | **Corregido.** Un reintento antes de quedarse en memoria | leído |
| 8 | **Resuelto distinto y está bien:** borra primero de `cv-cuaderno`; si eso falla no se borró nada y el aviso es cierto | leído |
| 9 | **Corregido.** `hallazgo` pide solo esa página | leído |
| 10 | **Corregido.** La hoja de impresión también se quita al cerrar el cuaderno y antes de imprimir otra vez | leído |
| 11 | **Corregido.** Ya no cuenta 12 a mano | leído |
| 12 | **Corregido.** `probar-amatl-diag.mjs` no está en el commit | `git ls-tree` |
| 13 | **Corregido.** Existen `docs/amatl-tlamatini.md` y `docs/carriles/E.md` | `git show --stat` |
| 14 | **Corregido.** El grupo se llama «Tu predicción». Sin probar con lector de pantalla | leído |
| 15 | **Corregido.** Anotado en el diseño §5 | leído |

Dudas: contestadas (`guiame.js` es de E por su encargo; los pasos de Tlamatini cuentan en la evidencia por decisión;
la suite usa el puerto 8005).

**Lo que queda antes de fusionar Amatl** (lo dice el propio `carriles/E.md`, no lo comprobé corriendo nada):

- La última corrida de la suite (21 dic, 19:24) dio 3 fallas: «Deshacer» no quita el último trazo con toques a 360,
  390 y 412 px. Causa sin confirmar. Es el control principal del dibujo en cel.
- Las correcciones de esta ronda solo pasaron `tipos` y `lint`: falta correr la suite sobre ellas.
- Faltan `armar`, `armar:revisar`, `revisar:duenos`, `revisar:sonido`, `revisar:ajustes` y las suites de las 12 piezas
  con Guíame (todas empaquetan `guiame.js`).
- Sin probar en cel real, Safari ni Firefox.

No encontré hallazgos nuevos en el código de este commit.
