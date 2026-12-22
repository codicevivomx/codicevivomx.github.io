# Carril E

Solo el carril E edita este archivo. Índice y reglas: [../carriles.md](../carriles.md).

- **Rama:** `motores/amatl` (desde `origin/main` en `54804bc`, sin seguirla)
- **Carpeta:** `C:\Users\Gato\Documents\biblioteca-e` · puerto 8005
- **Archivos que posee (temporal, por este encargo):** `kit/cuaderno.js`, `kit/cuaderno.css`, `kit/guiame.js`,
  `interactivos/amatl/`, `kit-instrumentos/fuentes/probar-amatl.mjs`.
- **Encargo:** Amatl y Tlamatini (21 dic 2026), y revisión de Ollin 2 (rama de D). Sin conectar piezas.
- **Estado:** código y documentos escritos. **Faltan las pruebas finales y los armados** (PC ocupada). Sin push.

## Lo que se hizo

| Qué | Dónde |
|---|---|
| Amatl: dibujos, fotos, mediciones, descubrimientos; borrar, imprimir, «Terminar clase» | `kit/cuaderno.js`, `kit/cuaderno.css` |
| Tlamatini: misterio, predicción y comparación, declarados como datos | `kit/guiame.js` (`crearTlamatini`) |
| Página de prueba y su suite | `interactivos/amatl/`, `probar-amatl.mjs` |
| Diseño y cómo se conectará cada pieza | [../amatl-tlamatini.md](../amatl-tlamatini.md) |
| Revisión de Ollin 2 | [../revision-ollin2-por-E.md](../revision-ollin2-por-E.md) |

## Archivos de otros dueños que toqué (avisos)

- `eslint.config.js`: se agregó `interactivos/amatl/*.js` (aprobado por el coordinador).
- `kit-instrumentos/fuentes/suites-cambiadas.mjs` (A): `probar-amatl.mjs` en la lista del kit (aprobado por el coordinador).
- `kit/guiame.js` (A): dueño temporal por el encargo.

## Pruebas

- **`probar-amatl.mjs` (22 dic, 03:56):** 136 revisiones, todo bien, a 360, 390, 412 y 16:9. «Deshacer» con el dedo ya pasa.
- **Todo bien:** `tipos`, `lint`, `revisar:duenos`, `revisar:sonido`, `revisar:ajustes`, `armar:revisar`.
- **Capturas:** las 24 y el PDF impreso, vistas una por una.
- **Fallas previas, iguales en `main` (`54804bc`):** `probar-navegacion`, 1 (el pellizco no acerca); `probar-agarre`, 5
  (raspar el cerillo y llevarlo a la boca, y el alambre: bajarlo, subirlo y que la cámara no se mueva). Son del dueño del kit.
- **Suites del kit y de las 12 piezas:** corriendo por turnos.
- `captura-mechero` reescribe 8 imágenes de `docs/pulido/` cada vez que corre: se regresaron, no van en ningún commit.
- `revisar:manifiesto` da 9 fallas del microscopio que ya estaban en `main`: son de A y no se tocaron.

## Respuesta a la revisión de D

Números de `docs/revision-amatl-por-D.md` (rama `motores/ollin-2`).

| # | Qué se hizo |
|---|---|
| 1 | **Corregido:** las predicciones de un mismo paso se comparan juntas. Caso agregado a la suite |
| 2, 3 | Los armados van al final, en su propio commit. Quien fusione segundo trae `main` y corre `npm run armar` |
| 4 | **Medido:** cada pieza crece entre 23 y 195 bytes comprimidos. El empaquetador quita `crearTlamatini` de las que no la usan, así que se queda en `guiame.js` |
| 5 | **Corregido:** el botón pasa a «Guardado». Caso agregado |
| 6 | **Corregido,** con caso en la suite: en Firefox ya no se pide almacenamiento persistente. No se abrió Firefox de verdad |
| 7 | **Corregido,** con caso en la suite: se reintenta una vez antes de quedarse en memoria |
| 8 | **Resuelto distinto,** con caso en la suite: se borra primero de `cv-cuaderno`. Si eso falla no se borró nada y el aviso es cierto; callar el error habría hecho volver la página |
| 9 | **Corregido:** se pide solo esa página |
| 10 | **Corregido,** con caso en la suite: la hoja de impresión también se quita al cerrar el cuaderno |
| 11 | **Corregido:** sin el 12 a mano |
| 12 | **Hecho:** `probar-amatl-diag.mjs` ya se borró |
| 13 | Hechos |
| 14 | **Corregido:** el grupo se llama «Tu predicción» |
| 15 | Anotado en el diseño §5 |

Dudas de D: `guiame.js` es de E por este encargo; los pasos de Tlamatini sí cuentan en la evidencia (decisión 9); la
suite ya usa el puerto 8005 si no se le dice otro.

## Decisiones que tomé

1. **Sin texto libre** en el cuaderno: es la forma segura de no guardar datos personales de menores.
2. **Un cuaderno por aparato**, con las páginas de todas las piezas, no uno por alumno: eso pediría nombre o cuenta.
3. **IndexedDB nueva** y copia de `cv-cuaderno`, en vez de escribir en la lista vieja, que la célula recorta a 12.
4. **«Terminar clase» es también «borrar todo»:** un solo camino para vaciar.
5. **Un solo lápiz,** con deshacer y empezar de nuevo. Sin colores, goma ni grosor.
6. **Sin filtros ni búsqueda** en el cuaderno.
7. **`cuaderno.css` aparte,** para que solo lo cargue la pieza que use el cuaderno.
8. **El misterio usa el marco de la bienvenida** que ya existe, en vez de uno nuevo.
9. **«Predice» y «Compara» son pasos de Guíame:** cuentan en la evidencia y en «Paso 2 de 6».
10. **El experimento de prueba es geometría** (volumen ÷ área): no necesita datos con fuente.
11. **«Deshacer» se arregló en el cuaderno, no en la prueba.** Tras un trazo rápido Chrome se come el toque siguiente
    por 0.6 a 1 s, porque toma el trazo por un deslizamiento. La hoja ahora lo evita y la prueba toca de inmediato.
12. **El botón del misterio dice «Por mi cuenta».** «Explorar por mi cuenta» se partía en dos renglones a 360, 390 y en 16:9.

## Pedidos

- **A A:** revisar los cambios a `guiame.js`; sumar Amatl y Tlamatini a «Estado» de `metodo-piezas.md`.
- **A B:** conectar la célula a `C.guardar` (diseño §4).
- **A C:** conectar las piezas cuando se apruebe, y escribir sus misterios.
- **A D:** los hallazgos de la revisión de Ollin 2; el 1 (balanza «en cero») antes de conectar la pieza.
- **Al coordinador:** la fila de E en `carriles.md` no se agregó, porque D agregó la suya en el mismo renglón y chocaría.
