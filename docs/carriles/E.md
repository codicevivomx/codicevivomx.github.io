# Carril E

Solo el carril E edita este archivo. Índice y reglas: [../carriles.md](../carriles.md).

- **Rama:** `motores/amatl` (desde `origin/main` en `54804bc`, sin seguirla)
- **Carpeta:** `C:\Users\Gato\Documents\biblioteca-e` · puerto 8005
- **Archivos que posee (temporal, por este encargo):** `kit/cuaderno.js`, `kit/cuaderno.css`, `kit/guiame.js`,
  `interactivos/amatl/`, `kit-instrumentos/fuentes/probar-amatl.mjs`.
- **Encargo:** Amatl y Tlamatini (21 dic 2026), y revisión de Ollin 2 (rama de D). Sin conectar piezas.
- **Estado (23 dic):** terminado, con `main` en `480c941a` y armados rehechos. Falta que Gato lo pruebe en su cel y abra el PR.

## Lo que se hizo

| Qué | Dónde |
|---|---|
| Amatl: dibujos, fotos, mediciones, descubrimientos; borrar, imprimir, «Terminar clase» | `kit/cuaderno.js`, `kit/cuaderno.css` |
| Tlamatini: misterio, predicción y comparación, declarados como datos | `kit/guiame.js` (`crearTlamatini`) |
| Página de prueba y su suite | `interactivos/amatl/`, `probar-amatl.mjs` |
| Diseño y cómo se conectará cada pieza | [../amatl-tlamatini.md](../amatl-tlamatini.md) |
| Revisión de Ollin 2 | [../revision-ollin2-por-E.md](../revision-ollin2-por-E.md) |

## 23 dic (noche) · «¿Por qué?» y pedidos de B · rama `motores/por-que`

- **«¿Por qué?»:** listo para conectarse, sin piezas conectadas ([../por-que.md](../por-que.md)).
- **Pedidos de B (4 a 9):** hechos en Tlamatini 1.1.0 y Amatl 1.1.0 ([../tlamatini-cambios.md](../tlamatini-cambios.md),
  [../amatl-cambios.md](../amatl-cambios.md)). Todo lo nuevo es opcional: la unidad no cambia hasta que B quiera.
- **A B, cuando quiera usarlos:** (1) enlazar `kit/tlamatini.css`; (2) `recordar: "unidad-lo-vivo-de-cerca"` y quitar el rodeo de
  `comparar()`, con `T.olvidar()` en «empezar de nuevo»; (3) `T.resultado("sal")` para leer la comparación. Para «¿Por qué?» faltan
  sus textos en `contenido/por-que/`: los de hoy viven en `PORQUE` de `datos.js`.
- **A D:** `revisar-motores.mjs`, una línea: reconoce `"coleccion"` con comillas, como va en un .json (partí de tu versión de la ronda 3).
- **A F:** los colores del cuaderno y del misterio están en `--am-*` y `--tl-*`, al principio de `kit/cuaderno.css` y `kit/tlamatini.css`.
- **Rendimiento sin medir:** [../medidas-pendientes.md](../medidas-pendientes.md).

## 23 dic (noche, segundo encargo) · rama `motores/por-que`

Estado al día, pedidos a otros carriles y decisiones pendientes: [../relevo/E.md](../relevo/E.md).

- **«¿Por qué?»:** aplicados los 13 cambios de «sale»; una prueba cuida que quien hace bien un paso no lea que se equivocó.
- **Amatl 1.2.0:** página «Clasificación». **Tlamatini 1.2.0:** `T.repetir`, la predicción que se repite fuera del Guíame.
- **Misterios:** ocho borradores en [../../contenido/misterios/LEER.md](../../contenido/misterios/LEER.md), sin conectar.
- **Aviso de gas:** ya aprobado por Gato (abajo, punto 5 del pedido a C).

## 23 dic (noche, tercer encargo) · Interfaz 1.0, misterios aprobados y pedidos

Qué quedó hecho y qué falta: [../relevo/E.md](../relevo/E.md).

### A C · conectar mechero, separación, balanza y estereoscopio

**24 dic: confirma con Gato antes de empezar.** No aprobó las cuatro piezas que ya tienen esto conectado: faltan motores, hay números que no
se leen y aburren. El aviso de gas (punto 5) no depende de eso: sus palabras sí están aprobadas.

**0. Trae `motores/por-que`.** Al unir termómetro choca una línea, `pasosGuia = …`: va primero tu `conGas(...)` y después
`pasosGuia = T.conPasos(pasosGuia)`. Tu `lugar()` del tubo y mi `aqui()` del termómetro usan la misma regla de Ollin.

**1. Los textos ya están en tus cuatro archivos,** clave `tlamatini`, en sus dos copias. Gato aprobó esos; no se editan en la pieza sino en
`contenido/misterios/misterios.json`. En mechero y separación tú ya tenías otros: quita los tuyos de la raíz y corre
`node contenido/misterios/revisar.mjs --piezas`. Los de tus prácticas del mechero (combustión y tubo) no han pasado con Gato: mándaselos.

**2. Conecta como pH** (`ph.js`, `prepararMotores`; receta §4). En el `index.html`, los tres `<link>` de la receta. En la suite,
`pruebaTlamatini` de `kit-instrumentos/fuentes/tlamatini-pieza.mjs`, y que su servidor dé `/interfaz/` y `/pagina/`. Al terminar, pon
`"conectado": true` en esa pieza de `misterios.json` (y en `contenido/por-que/<pieza>.json` si ya tiene su «¿Por qué?»).

**3. Balanza: práctica nueva, `practicas.monedas`.** La pregunta se hace con las monedas, y la guía de hoy deja pesar cualquier cosa. No la
puse yo en `balanza.json` porque tu página la mostraría sin probar.

```json
"monedas": {
  "titulo": "Pesar dos monedas",
  "arranque": { "cargada": "en_mesa", "cero": 0, "platillo_limpio": true },
  "pista": "Pesa una moneda de $10 y luego una de $1: ¿cuál tiene más masa?",
  "listo": "Mediste la masa de dos monedas. Valer más no es tener más masa.",
  "guia": [
    {"id": "moneda_10", "titulo": "Moneda de $10", "texto": "Lleva la moneda de diez pesos con el dedo hasta el centro del platillo.", "textos": [{"si": "muestra == moneda_10", "texto": "Desliza las pesas, de la grande a la chica, hasta que el fiel quede en la raya del cero. Lo que suman es la masa de la moneda."}], "apunta": "balanza_platillo", "se_cumple": "muestra == moneda_10 y en_cero durante 1 s"},
    {"id": "moneda_1", "titulo": "Moneda de $1", "texto": "Regresa la moneda de diez a la mesa y lleva una de un peso al platillo.", "textos": [{"si": "muestra == moneda_1", "texto": "Desliza la pesa más chica hasta que el fiel quede en la raya del cero. Lee la masa de esta moneda."}], "apunta": "balanza_platillo", "se_cumple": "muestra == moneda_1 y en_cero durante 1 s"},
    { "id": "quitar", "titulo": "Vaciar el platillo", "texto": "Arrastra la moneda de regreso a la mesa.", "apunta": "balanza_platillo", "se_cumple": "carga == 0" },
    { "id": "guardar", "titulo": "Pesas a cero", "texto": "Desliza las pesas de vuelta a su cero: la flecha señala la que falta.", "apunta": "balanza_jinete_10g", "se_cumple": "carga == 0 y lectura == 0" }
  ]
}
```

- `T.conPasos` va en la lista de esta práctica, no en la de «solido». «Investigar» abre: `elegirPractica("monedas")` y luego Guíame.
- La comparación sale al terminar `moneda_1`: usa `masa_muestra` de la moneda de $1, por diez.

**4. Estereoscopio: dos pasos nuevos en `guia`, antes de «placa».**

```json
{"id": "luz_abajo", "titulo": "Luz de abajo", "corto": "Abajo", "texto": "Toca la placa (el disco de la base donde va la muestra) hasta dejar la de cristal.", "textos": [{"si": "placa == cristal", "texto": "Toca el botón «LUZ ABAJO», al frente de la base: la luz sube por el cristal."}], "apunta": "estereo_interruptor_abajo", "se_cumple": "placa == cristal y luz_abajo y no luz_arriba"},
{"id": "apaga_abajo", "titulo": "Apaga la de abajo", "corto": "Apagar", "texto": "Apaga la luz de abajo con el mismo botón, al frente de la base.", "apunta": "estereo_interruptor_abajo", "se_cumple": "no luz_abajo"},
```

- En `luz_abajo`, en `compara_luz` y en `apaga_abajo` no debe contar el error `silueta`: ahí la sombra es justo lo que se quiere ver.
- `apaga_abajo` va para que al poner la placa blanca no salte `placa_opaca`.

**5. Gas: las palabras aprobadas,** iguales en el aviso, en «¿Por qué?» y en los datos:
«No enciendas nada ni toques apagadores. Si puedes sin riesgo, cierra la llave. Avisa a tu maestro y sal. Él se encarga de ventilar.»
Cambian `GAS.huele` en tu `valores.js` y, en `mechero.json`, la regla «Si huele a gas: no enciendas cerillos ni luces…», y el `se_corrige` de
`huele_a_gas`. No le pidas al alumno ventilar ni abrir ventanas. En `termometro.json` y en la ficha del maestro ya está.

**6. Separación, «¿Por qué?».** `cuanto_recuperaste` ya no dice «un poco menos» si recuperó casi todo. Necesita el estado:
`crearPorQue({ pieza: "separacion", estado: () => estado() })`, el mismo que le das a `GUIAME.evaluar`. Sin eso sale el texto general.

**7. Tus pedidos:** el 14 (gas) y el 15 (`hallazgo()` en blanco con un lienzo 3D) están hechos; el 16 quedó avisado en la receta.

### A F · piezas de la interfaz que faltan para el kit

Usé solo `fundamentos.css`. Lo que me faltó lo armé con sus variables en `kit/`; cuando exista la pieza, la cambio.

1. **`piezas.css` encerrada en `.ax`.** Sus clases sueltas (`.boton`, `.opcion`…) chocan con `demo.css` y no la puedo cargar en una pieza.
2. **La tarjeta de «Predijiste / Pasó / por qué»,** con sus tres casos: se cumplió, no era lo que esperabas y todavía no se sabe.
3. **La tarjeta del misterio** y **la colección «Por descubrir»** del cuaderno.
4. **Una hoja de dibujo con barra** (lápiz, deshacer, tipo de línea): la usan el dibujo y la red.
5. **Los ajustes del alumno** (letra grande, alto contraste, sin movimiento, modo clase) dentro de `fundamentos.css`; hoy los pone `kit/interfaz.css`.

### A B · «El canal»

- **«No se sabe»:** en la predicción, `"no_se_sabe": true` y las opciones sin `si`. La comparación lo dice y no marca acierto ni error.
- **La red:** `C.red({ titulo, seres: [{ id, nombre }], flechas })`, de 2 a 14 seres; `C.flechas()` da lo que unió. Receta §6.
- Tu unidad no necesita ningún cambio. Tu página del cuaderno sigue con tus colores.
- **Con 13 o 14 seres** algunas flechas largas pasan detrás de otra caja. Con 12, solo las dos diagonales de esquina a esquina.
- **Toqué dos archivos tuyos, un renglón cada uno:** `clasifica/index.html` y `vacunas/index.html` enlazan ya `kit/tlamatini.css`. Sin él, el
  misterio sale con el estilo viejo. Tú ya los rehiciste en `unidades/lo-vivo-motores`: **al unir, quédate con los tuyos.**
- **La ficha de la balanza (`clase.json`) dice 6, 7 y 9 preguntas por nivel, y la pieza trae 9, 10 y 12.** Viene así desde `main`;
  `clase.mjs` lo marca. No lo toqué.
- **Conserva una línea mía en `captura-clasifica.mjs` y `captura-vacunas.mjs`:** su servidor ahora da `/interfaz/` y `/pagina/`.
- **Y las fichas del maestro** (`maestros/clase.json`), por encargo de Gato: gas en el mechero, el hervor en el termómetro y el 6 del pH.

### A A

- `empaquetar-usb.mjs` no copia `plantilla/interfaz/` ni la letra de `plantilla/pagina/`. Hoy no afecta al microscopio; sí a la pieza que enlace Tlamatini o Amatl.
- `kit/ajustes-pantalla.css` trae de fábrica crema y café: el botón «Ajustes» se ve café junto a la interfaz nueva. En mi página de prueba
  lo cambié con sus variables `--cv-aj-*`; en las piezas te toca a ti.

- **Toqué tres archivos tuyos.** `kit/paneles.js`: los avisos tampoco tapan la pregunta ni «Predijiste»,
  y al predecir o comparar se vuelven a acomodar. `revision-uso.mjs` y
  `medir-arranque.mjs`: después de la bienvenida cierran también el misterio.

### A D

- `probar-ollin.mjs`: anoté `termometro/termometro.js` en `CONECTADAS`; ahora toma el hervor de Ollin.

## Archivos de otros dueños que toqué (avisos)

- `eslint.config.js`: se agregó `interactivos/amatl/*.js` (aprobado por el coordinador).
- `kit-instrumentos/fuentes/suites-cambiadas.mjs` (A): `probar-amatl.mjs` en la lista del kit (aprobado por el coordinador).
- `kit/guiame.js` (A): dueño temporal por el encargo.

## Pruebas

- **`probar-amatl.mjs` (22 dic, 03:56):** 136 revisiones, todo bien, a 360, 390, 412 y 16:9. «Deshacer» con el dedo ya pasa.
- **Todo bien:** `tipos`, `lint`, `revisar:duenos`, `revisar:sonido`, `revisar:ajustes`, `armar:revisar`.
- **Capturas:** las 24 y el PDF impreso, vistas una por una.
- **Fallas previas, iguales en `main` (`54804bc`):** `probar-navegacion`, 1 (el pellizco no acerca); `probar-agarre`, 5
  (raspar el cerillo y llevarlo a la boca, y el alambre: bajarlo, subirlo y que la cámara no se mueva). Son del dueño del kit. Prensa, 1: a 360 px la tarjeta de Guíame se pasa 7 px
  de la mitad en el paso «aparatos» (407 contra 400). Es de C.
- **Falla previa intermitente, de C:** en la prensa, a veces se pierde el primer arrastre que dobla la manguera (2 fallas, y el
  conteo queda corrido). Doce corridas alternadas cambiando solo el kit: falló 2 de 6 con el de `main` y 4 de 6 con el de
  esta rama. Son pocas para decir si hay diferencia; causa sin encontrar.
- **Antes del merge (`54804bc` + este cambio), todo bien:** `probar-kit` 176, cámara, alternativos, clasifica, dinamómetro,
  estereoscopio 70, probeta 103, balanza 271, microscopio 321 y mechero completo 348.
- **Sobre el merge (`d41f0b3`):** Amatl 136 y termómetro 97, todo bien. pH, separación, vacunas y mechero: ver la tabla.

| Falla intermitente | Rama | `main` | Qué se sabe |
|---|---|---|---|
| Mechero a 1552: Guíame del tubo se atora en «t_inclinar» | 2 de 3 | 1 de 2 | Previa: sale igual en `main`. De C |
| Vacunas: la primera corrida sale con 80 % vacunados | 2 de 3 | 1 de 3 | Previa: sale igual en `main`. La mesa se desplaza unos 65 px justo al tocar «Casi todos» y el dedo cae en la barra de vacunados. A un alumno le puede pasar. De C |
| pH: «agarrar la tira por la zona» | 1 de 4 | 0 de 3 | Causa sin encontrar; no se vio en `main` |
| Separación a 360: la cámara se mueve 6 cm en «secar» | 1 de 2 | 0 de 2 | Previa: en GitHub sale 4 de 4 en `main`. De D |

- `captura-mechero` reescribe 8 imágenes de `docs/pulido/` cada vez que corre: se regresaron, no van en ningún commit.
- `revisar:manifiesto` da 9 fallas del microscopio que ya estaban en `main`: son de A y no se tocaron.
- **Contra `fallas-conocidas.json`** (rama `motores/pruebas-en-github`, `1f9a050c`): ya están ahí navegación, agarre, la tarjeta y la
  manguera de la prensa, el tubo del mechero y la cámara de separación. **Faltan** las de vacunas (primera corrida con 80 %
  y paso 8 «vacunar»; de C, vista en `main`) y la de pH («agarrar la tira por la zona»; no vista en `main`).
- **Sobre `480c941a`, solo lo afectado, sin fallas (23 dic):** Amatl 137, paramecio 45 y célula 16 (a 390 px), separación 15 (arranque
  y Guíame a 412 px), Guíame del microscopio 27 y estereoscopio 73. No se repitió lo demás: de `main` solo les cambió el dibujo.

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
13. **Se trajo `main` otra vez (`480c941a`, 23 dic)** por orden del coordinador. Chocaron solo los armados: se rehicieron con
    `npm run armar`.
14. **El mechero no se repitió completo sobre el merge:** ya había pasado completo (348) con el cambio de `guiame.js`, y el
    merge solo le agrega datos. Se corre solo Guíame.
15. **El paramecio llegó con ese `main` y también guarda en `cv-cuaderno`.** Al copiar su página se perdían los latidos contados
    y las vacuolas de alimento: corregido en `cuaderno.js`, con su caso en la suite.

## Pedidos

- **A quien lleva `fallas-conocidas.json`:** agregar la de vacunas. No se tocó: es de otra rama.
- **A A:** revisar los cambios a `guiame.js`; sumar Amatl y Tlamatini a «Estado» de `metodo-piezas.md`.
- **A B:** conectar la célula a `C.guardar` (diseño §4).
- **A C:** en vacunas, que la mesa no se desplace mientras el dedo toca (tabla de «Pruebas»).
- **A C:** conectar las piezas cuando se apruebe, y escribir sus misterios.
- **A D:** los hallazgos de la revisión de Ollin 2; el 1 (balanza «en cero») antes de conectar la pieza.
- **Al coordinador:** la fila de E en `carriles.md` no se agregó, porque D agregó la suya en el mismo renglón y chocaría.

## 24 dic · De D · Motores 1.0: lo que falta de Tlamatini y Amatl

Estado real en `docs/motores.md`. Para darlos por listos te pido, sin tocar yo tus archivos:
- una constante `VERSION` exportada en `kit/guiame.js` (Tlamatini) y `kit/cuaderno.js` (Amatl) y un registro de cambios
  por motor, como `docs/ollin-cambios.md`;
- que `coleccion` pueda venir de un archivo de la pieza (hoy va escrita en la llamada a `crearCuaderno`);
- ninguna pieza real los usa todavía: solo `amatl/`. `npm run revisar:motores` lo muestra.

## 24 dic · Prueba de lectura

- **D la tomó para el molde:** cada pieza nueva nace con su `contenido/lectura/<pieza>.json`. Copió la versión `c45762a2`; la de esta rama ya trae un caso más, el texto cortado por la orilla.
- **D ya arregló `probador.mjs`** para `.svg`, `.png` y `.jpg`, en `integracion/ronda-4` (`d9c2d996`). Aquí llega al unir esa rama; mientras, esos dibujos no cargan en las pruebas.
