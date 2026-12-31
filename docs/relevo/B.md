# Relevo · chat B (28 dic 2026)

Modelo: Opus. Nada corriendo. Detenido a petición de Gato. Lo viejo está en `docs/relevo/archivo/B.md`: no se lee al empezar.

## EMPIEZA AQUÍ · Laminilla «Cebolla morada», 28 dic (a medias; Gato pidió subir y detenerse)
**Encargo de Gato:** la morada va como otra laminilla y la de lugol se queda. Dibujo a 4×, 10× y 40×, Realista y mapa de qué encontrar. Núcleo tan pálido como en la foto real. Mismo morado en el dibujo y en la célula abierta. Sin tocar `demo.js` ni conectar la entrada (espera el commit definitivo de D). Los textos los redacta E. Entrega: una imagen con los tres aumentos y la célula abierta, el peso y qué no se comprobó.

**Hecho**
- `arreglo/que-encontrar` adelantada a `integracion/comodidad` (`b6751464`) y subida. **Todavía no tiene código de la laminilla.** Copia: `C:\Users\Gato\AppData\Local\Temp\claude\s\860815287004\scratchpad\wt-cel` (`node_modules` es un enlace: no borrarlo recursivamente).
- Prototipo de estudio en `docs/relevo/B-morada/` (no es del sitio): `morada.mjs` cambia el dibujo en memoria, `seco.mjs` lo prueba sin Chrome y `camino5.mjs` hace las capturas (Chrome, con turno). Es la versión anterior: **su núcleo sigue demasiado marcado.**
- Núcleo real medido en 8 células de `entrar-celula/fotos/campo-1600.webp` (`nuc.mjs`, `mide.mjs`): frente a lo que lo rodea, ΔE de 1.2 a 5.5 y luz de −3.6 a +3.3. Se reconoce por su textura de granitos y un aro delgado e incompleto, no por ser más oscuro.

**Falta**
1. `celulas.js`: entrada `morada` en `MUESTRAS`, con las semillas de la cebolla (7 y 107) para que sea el mismo acomodo, y su id en `GRANO` y `FASE`. Color de la vacuola: `[238,238,243] · exp(−[0.0040, 0.0135, 0.0030] · 46 · k)`, la misma ley de `entrar-celula/datos.js`. Realista desde `pintarCebollaR`, sin el recorte café del núcleo ni las texturas teñidas a la vista.
2. Núcleo nuevo: sin relleno gris ni contorno cerrado, solo granitos y un aro tenue. Medirlo con `mide.mjs` y buscar ΔE menor de 6.
3. `laminillas/morada.js` (planos, señales y guía) y `encontrar.morada` en `comodidad.json` (tres puntos o más), más su id en `LAMS` y `esperado` de `captura-demo.mjs`. Sin ese mapa, `revisar:encontrar` falla.
4. Pasar a E datos y fuentes (**no se le ha enviado nada**):
   - Cebolla morada al microscopio, objetivos 10× y 40×, sin paso de tinte; pide rotular pared, citoplasma, vacuola y núcleo: https://www.eduqas.co.uk/media/04fjkbt5/tg05de-1.pdf
   - Vacuola con antocianinas, a veces más del 90 % del volumen; el núcleo, cuerpo denso en el citoplasma: https://www.bio.fsu.edu/~outlaw/shared/Plant_Bio_CDs/B--Laboratory/Manual/05--Autotrophy_&_Osmotrophy.doc
   - El color está en la vacuola: Collings 2019, doi 10.3390/plants8120596.
   - Ninguna de las dos prácticas escribe «viva» ni «sin teñir»: se deduce del procedimiento.
5. Foto de 10× (rosa): decidir el tope. Lo medido apunta a **dejarla**: el tope es igual a ambos lados y la mancha ya se asoma con el carro en el centro (0.3 % del campo), así que acortarlo no la quita. Recortarla pediría cambiar el mosaico o `demo.js`.
6. Revisar lo que depende del id y no es mío: nombre y foto de la muestra en `interfaz.js`, comparaciones con `"cebolla"` en `ojos.js` y mancha del modelo 3D. Avisar a quien toque.
7. Pruebas (lint, tipos, armar, armar:revisar, encontrar, reglas), Chrome con turno, comparar el color del dibujo con el de la célula abierta, peso, imagen y reporte.

**Siguiente paso:** el punto 1, en `wt-cel`, empezando por el Dibujo y probándolo con `seco.mjs` antes de pedir turno.

## Cambios sueltos rescatados, 31 dic
Estaban sin commit en copias temporales. Quedan como parches en `docs/relevo/B-pendientes/`; sin revisar ni aprobar, no aplicarlos sin comparar antes con lo ya unido.
- `mesa-letreros-y-penumbra.patch`: sobre `bff3040f` (`conectar/sub-paramecio`, 25 dic). Letreros que se apartan del punto azul y orilla negra del ocular que se difumina.
- `ensayo-tlahcuilo-entrada.patch`: sobre `1f8d8787` (24 dic). Ensayo de Tlahcuilo en la entrada de la célula, solo para comparar.

**Capturas `piloto-*` (12, del 15 dic, no son de B):** el 31 dic se movieron, con permiso de Gato, de `plantilla/biblioteca/capturas/` a `C:\Users\Gato\Documents\amoxtli-reunion\capturas-piloto\`. No se suben ni se borran.

## Dónde trabajo
- **Carpeta:** `C:\Users\Gato\Documents\biblioteca-B`, rama `unidades/entrar-celula`: solo lleva este relevo al día.
- **Copias de trabajo:** en `C:\Users\Gato\AppData\Local\Temp\claude\s\676457683738\scratchpad\`. Todas sus ramas están subidas. Si ya no existen, crea otra con `git worktree add <carpeta> <rama>`.
- **Guiones y capturas viejas:** `respaldo-temporal\` (local, no se sube).

| Pieza | Rama · commit | Copia | Estado |
|---|---|---|---|
| Entrar a la célula, ya con ronda-4 | `unidades/entrar-celula-proyector` · `864fd897` | `wt-arr` | Aprobada; ya en ronda-4 |
| Su portada en proyector | `unidades/entrar-celula-proyector` · `a19380c4` (ya incluida) | `wt-arr` | Aprobada por Gato el 26 dic |
| Textos y fichas de maestros | `contenido/celular-escuela` · `ad95e4e6` | `wt-cel` | Sin unir; D avisado, va después de abrir la fábrica |
| El canal | `prototipos/b-el-canal-motores` · `99ceeeaf` | `wt-mot` | Sin unir. Aprobados: estilo «vivo», ajolote, troncos y la pregunta |
| Sal sobre foto real | `prueba/sal-sobre-foto` · `f82929d1` | `wt-sal` | Solo la dirección aprobada. No construir más |
| Estereoscopio «Luces», mesa de célula y paramecio | `4ba0b51b`, `397944b5`, `b24ca909` | – | Ya en ronda-4 |
| Ocular que sube · letra en proyector | `conectar/celula-sube-ocular` · `44c8a539`; `conectar/letra-proyector` · `cb9b4e48` | `wt-sub`, `wt-let` | No están en ronda-4: preguntar a D |

## Qué hay que encontrar, 28 dic · rama `arreglo/que-encontrar` · `673d4534` (desde `arreglo/comodidad-d` `cbd70278`, subida, sin unir)
- Mapa de la cebolla en `microscopio-demo/comodidad.json` (diez puntos), formato en `docs/estandar/muestras.md` y prueba `npm run revisar:encontrar`, que D llama desde `revisar:comodidad` (regresa una promesa).
- Diagnóstico, mapa en imagen y propuesta sin construir: `amoxtli-reunion/comodidad/B*`
- **Fotos recorridas (sí de Gato):** `2a021aa6`, con `tope` y `entrada` por foto; a 4× no hay foto. El tope en `demo.js` lo pone A; no aplicar mi parche. E ya unió los puntos (`22df714a`).
- **Camino 4 (sí a la idea, sin conectar):** Gato eligió la morada (arriba). Fuentes leídas y costo, en `B-cuatro-caminos.md`.
- **Siguen en espejo:** hoja, sangre y maguey.
- `revisar:reglas` da 1 en esa rama por colores de `ojos.js`, que no es mío.

## Turno de noche, 27 dic · rama `arreglo/vivo-noche` (desde ronda-4 `0bfa04f5`, subida, sin unir)

**Vacunas, segunda noche (28 dic):** `11a6327f` en `arreglo/vivo-noche`, sin unir. Patio completo al mover la barra y «Saber más» con fuentes. Vista en Chrome a 360, 433, 1024, 1366, 1920 y acostado; 120 de 120 pruebas. Antes y después: `amoxtli-reunion/vacunas-patio-28dic/`. **Preguntas que Gato ve el 29 dic:** unir la rama; que las frases digan qué mover (Pesar: «Recorre la pesa de 100 g»; microscopio: «Gira hasta el de raya roja, 4×»).

**Reunión del 28 dic:** mi archivo es `amoxtli-reunion/reunion-28dic/B.md`. Aviso del brote de Vacunas con la frase completa: `3525af40`, en commit aparte (visto en Chrome a 390, 14 de 14).
- **Las dos ramas de abajo ya están en ronda-4** (D, `0bfa04f5`).
- **Números propios:** célula y paramecio leen los de Ollin (`ac16c489`); valores y simulación idénticos. Las copias 6 y 7 siguen ahí.
- **«Entrar a la célula»:** 5 de 5 motores; Tlahcuilo no aplica, con su razón. El «1 de 6» era de una versión anterior.
- **Jugadas a 360, 433, 1366 y 1920:** las siete piezas. Al paramecio, a 433 y 1920, el tope del turno le cortó la corrida única: a 1920 el final se jugó aparte; a 433 no se vieron los controles alternativos.
- **Corregido:** crédito de la foto del estereoscopio (12 px y completo); criterios cortados, «Diatomea» partida y fuentes del árbol en Clasifica (`82743364`); las 8 tarjetas de la Balanza de Vacunas ya no dicen «(verificar)»: llevan su fuente leída (`12657772`). Dos se recortaron a lo que la fuente dice (alergia y gastos).
- **Capturas:** `amoxtli-reunion\noche-27dic-B\`.
- **Espera a Gato:** patio de Vacunas en PC, «Saber más» de Vacunas, la frase «El brote se apagó y ningún bebé.» y unir la rama.
- **Para D:** `revisar:motores` pone a la unidad en «Ollin a medias» solo porque la célula que pinta lee `kit/ollin/datos/`. Leer datos no es usar el motor; el arreglo va en `revisar-motores.mjs`.
- **Para quien lleve el microscopio:** el crédito de la foto va a 10.5 px, gris sobre negro.
- **Falsos «MAL» fuera de 390 px:** varias pruebas comparan con 390 × 844 fijo o suponen la foto arriba de la pregunta. Célula a 1366 y 1920 con el procesador frenado 6 veces: 29 y 10 cuadros por segundo, con mi vigía encima; falta medir limpio.

## Hecho el 27 dic (la fábrica está abierta)
- **Ya en ronda-4** (D, `83e34b7d`): «Entrar a la célula» con proyector y aviso (`864fd897`) y «tubos» a 360 (`069c5287`). Gato aprobó aviso, gota y «tubos»; los probará en su celular.
- **`arreglo/estereoscopio-celular` · `9402f77a`** (desde ronda-4, falta el sí de Gato para unirla): «Seguir» a la vista en los oculares, y placa, enfoque y dioptrías fuera de la tarjeta a 360 × 640 y 360 × 740. «Luz de abajo» fallaba por la placa. Prueba: `estereoscopio/pruebas/captura-guia-celular.mjs`.
- **`arreglo/clasifica-mouse` · `a01beeb9`** (desde ronda-4, falta el sí de Gato): con el mouse, la tarjeta ya no se suelta al arrastrarla de lado. Con el dedo, de lado sigue recorriendo la fila.
- **«Letra grande» desde 1600 px** en paramecio, unidad, Clasifica y Vacunas: igual que la normal, sin nada cortado; no se cambió nada. A 1600 px dos letreros del paramecio se parten en dos renglones con las dos letras: anotado, no tocado.
- **Sin ver:** iPhone o Safari, celular real, deluxe y alta ya unidas, «grabar-entrar» y «probar-movimiento».

Después: cuando Gato apruebe los textos, rehacer los PDF clase-microscopio, clase-probeta, clase-separacion-de-mezclas, dgest, maestros-borrador y piloto-*. Cuando entre `motores/blanco-frio` (de A), quitar en el mismo cambio `tono.js` y la línea de `P.tinta` del estereoscopio.

## Qué probé
- **Chrome, 26 dic:** Entrar a la célula con toques a 360 y 433, en verde; vista a 360, 433, 1366 y 1920, y en ligera, alta y deluxe. Modo proyector a 1024, 1366 y 1920: nada encimado. Las 41 fichas a 360.
- **Node:** agua, gota, enfoque, moverse y textos, en verde. Lint, tipos, armado y reglas pasan.
- **Sin ver:** celular de verdad, proyector del salón, sonido con el oído, la vibración al tope (la prueba Gato). Rendimiento sin medir en «El canal».
- **Capturas:** `C:\Users\Gato\Documents\amoxtli-reunion\entrar-celula\`.

## Decisiones de Gato vigentes
- Nadie une nada sin su sí. «Terminado» solo lo dice Gato.
- Entrar a la célula: no cambiar viaje, foto ni célula. Tlahcuilo no aplica (razón en `motores.json`). Su portada sin membrana la hace F.
- No cambiar el ajolote ni pulir más el corte de la mesa. Las orillas dentadas del microscopio en ligera: anotadas, no tocar.
- Tlahcuilo «cerca» y «mundo»: solo por escrito, hasta que vea el diseño de Yollotl.
- Textos: proyector del salón primero, celular personal opcional. Las piezas necesitan internet; sin él, solo el microscopio en USB.
- Celular acostado, después. En pausa hasta el 26 feb: personajes, laboratorios oscuros, la casa y la idea del mechero.
- El sistema de diseño no es de B. No borrar archivos: anotarlos. Sin uso: las copias viejas de Ollin en `sub-celula-vegetal/comun/` (esperan su permiso).

## Errores que ya costaron tiempo
- `?captura` detiene el tiempo: lo que se mueve sale congelado. Lo que se mueve se juzga en el recorrido real.
- `?fuente` no es lo que abre el alumno: probar también la versión armada.
- Las hojas de `comun/` son copias: un arreglo en `kit/` no les llega.
- Desde 1600 px la letra ya crece sola a 1.65.
- `npm run armar` toca `plantilla/pagina/armado`: regresarlo con `git checkout --` antes del commit.
- `revisar:motores` no sigue `import()`: el comentario `entrada="entrar.js"` de `index.html` lo declara. No quitarlo.
- El servidor de pruebas sirve desde `plantilla/`. No hay `python`: usar `uv run`.
- Las 12 capturas `plantilla/biblioteca/capturas/piloto-*` sin seguimiento no son de B: no agregarlas.

## Comandos
- Sin turno: `npm run lint`, `tipos`, `armar:revisar`, `revisar:reglas`, `revisar:motores`, `revisar:sonido`.
- Con Chrome: `CARRIL=B node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "<marca>" "<comando>"`; la fila, con `--estado`.
- Pruebas en `entrar-celula/pruebas/`: `probar-entrar.mjs <carpeta> 433 ligera`, `probar-proyector.mjs <carpeta>`, `captura-entrar.mjs`.
- Subir: `git push origin HEAD:unidades/entrar-celula`, con `[skip ci]`.

## Leer primero
1. `CLAUDE.md`  2. esta hoja  3. `docs/lecciones.md`  4. la última nota de `docs/carriles/B.md`  5. `plantilla/interactivos/entrar-celula/entrar.js`
