# Relevo de D (motores, molde e integración) · 27 dic 2026

Para un chat sin memoria. Lo anterior está en `docs/relevo/archivo/D.md`; no hace falta leerlo.

## Dónde
- **Rama:** `integracion/ronda-4`, la única a la que sube D. Lo último que se unió: la tercera tanda del 27 dic (abajo).
- **Carpeta:** `%LOCALAPPDATA%\Temp\claude\s\973568055865\scratchpad\antes`, sin rama puesta y con node_modules. Si ya no está: `git worktree add --detach <carpeta nueva> origin/integracion/ronda-4` y `npm ci`.
- No se trabaja en `biblioteca-infografias` ni en carpetas de otros chats. Las otras carpetas de D en ese scratchpad son copias viejas: lo útil ya está en ronda-4. No se borran sin permiso.

## Terminado (Gato aprobó unirlo el 26 dic)
1. **Molde** (`dinamometro-molde`), con presentación y «La aguja, de cerca» con el modelo real. **Aprobado.** Quieto dibuja 0 veces; respeta Deluxe; sin raya bajo el círculo.
2. **Blanco frío** (9d418754 de A), con sombra en balanza y mechero y los colores del kit en el estereoscopio (ya no usa `tono.js`; el archivo sigue ahí).
3. **Balanza con sal** (db95a41f de C, incluye ef3398b8).
4. **Probeta «Mide 37 mL»** (f71ead25 de E), con el cambio del catálogo y la piedra pegada al dedo. La probeta vieja no se borra.
5. Antes: prensa, dinamómetro, pH, termómetro, estereoscopio con luces, límites de celular y caja para escribir.

## A medias
Nada a medio unir.

## Encargo vigente (Gato, 28 dic, noche) · rama `integracion/comodidad`
**Commit definitivo para A: `5126c818`.** A ya lo tomó en `motores/ver-por-dentro` y conectó `leeTope` y `OF.sigue` (`a566f1bd`, según A). Lo que sigue en esta rama son documentos. Al 31 dic no hay nada a medio escribir.

**Errores de las pruebas de D, sin corregir** (los avisó A; la causa se leyó en el código, nada se vio en Chrome)
- Pasos `cierre`, `centra` y `cierre_40`: **sí están** en la práctica. `comodidad/pasos.mjs` no lee `es` ni un `paso()` con condiciones anidadas.
- «La frase no dice dónde» es falso: `pantalla.mjs` busca `{lado}` tal cual y la pantalla ya dice «izquierda».
- «Te pasas del tope y nada lo dice» puede ser falso: no cuenta un aviso que ya estaba en pantalla.
- «Pasa por debajo» puede ser falso: `choque.js` mide contra toda la caja de la platina, no contra su cara de arriba.
- «Ya no se puede continuar» y «se ve y no se mueve», con el tornillo chico: por ver en Chrome. A dice que responde y que la pantalla lo explica.
- La laminilla en la mano avisa a los 2.3 s (medido por A) y el límite es 2 s: no es error de la prueba.
- `probar-minijuego` (D) sigue en rojo: en un paso el juego no llega a abrirse. Causa sin confirmar.

**Propuesto a Gato, sin respuesta:** corregir primero estas pruebas y minijuego, y después seguir el orden de abajo.

**Qué trae**
- A `5cca0188`, C `f41390f2`, F `7d7253ee` y E `22df714a`, con el molde de D. Armados rehechos.
- La prueba de los ocho cuadros ya no cuenta botones que no se ven (parche de Coordinación).
- Los tres datos de C (pinza, gotero y papel) están en `microscopio-demo/comodidad.json`, que queda como lista única. `manos/controles-microscopio.json` ya no guarda copia; los dos medidores de C leen la lista única.

**Probado**
- Sin Chrome, sobre esta unión: las doce revisiones, `probar-comodidad` (37), `probar-pieza-nueva`, `medir-oficios` y `medir-recorrido` (dos mallas, las dos manos).
- En la nube, Coordinación jugó `ecdad152` en ligera: 80 de 80 a 433 y a 360. Es el commit de **antes** de sumar lo último de A, C y F. **Este no se ha jugado en Chrome.**

**En rojo a propósito** (`revisar:comodidad` del microscopio)
- Ocho sonidos suenan con la grabación de otro objeto (R8, A). Según A, `revolver.gira` no tiene grabación propia de giro.
- La crema de la portada (R7, Diseño), en Chrome.
- Los demás rojos de GitHub: `docs/rojos-de-github.md`.

**Al conectar, A**
- En el ocular, en cada cuadro: `OF.sigue(id, t, { gira, ocular: true })` en vez de `OF.de(…)`; con `de` el cambio atraviesa los tornillos (lo pidió C).
- `tope_en`, `tope_con`, `enfocar_lejos` y `enfocar_lejos_40` pasan a `leeTope` de E.

**Después, en este orden**
1. Regla 8 de Motor, sin empezar a escribir: copiar `visual/visual.js`, `regla8.mjs` y `reloj.js` a `fuentes/visual/` y llamarla desde `comodidad/pantalla.mjs` con `camara: false`. Se usa «quemado»: mancha blanca plana, máximo 0.5 %. Sustituye al 20 % de `LIMITES.BLANCO`, también al abrir. Con una falla de juguete de mancha chica y los tres ejemplos `quemado-*.png`. Debe fallar con el microscopio quemado.
2. Perillas y tornillos: probarlas girando alrededor de su centro, hacia los dos lados. Hoy da por fija la de Pesar, y sí gira.
3. Ver R1 a R9 en Chrome: juguete, esta unión y `cbd70278`. También la práctica impresa, minijuego, Ollin, `probar-molde` (actividad) y `probar-cuadro-vacio`.
4. F21 de G, las herramientas que le faltan a la interfaz nueva para La sal (lectura, marca, presenta, lleva y balanza). Tope, 17 de enero. F16, poner agua a partir de datos, solo está anotado.

El respaldo de Motor (pesar-10) está en la rama `prototipos/motor-balanza`, `2839dcee`.

## Encargo anterior: «Cómoda a la primera» (Gato, 28 dic) · rama `arreglo/comodidad-d`, desde `cbd70278`
- Fuente: `amoxtli-reunion/comodidad/COMODIDAD.md`. Lo mío: `D.md` (por qué se nos pasaron las siete fallas) y `CONTRATO.md` (borrador 4; falta el «de acuerdo» de F).
- **Contrato:** `comodidad.json` en cada pieza, `kit/pieza/comodidad.js` lo revisa, `docs/comodidad.md` lo explica. `pieza:nueva` lo pide y no crea la pieza si falta algo.
- **La prueba:** `npm run revisar:comodidad` (`fuentes/revisar-comodidad.mjs`; lo que mide en pantalla, `fuentes/comodidad/pantalla.mjs`; cómo lee cada pieza, `en-pagina.js`). La prueba de la prueba: `probar-comodidad.mjs`, con `--chrome` para la pieza de juguete.
- **Lo aprobado:** `docs/aprobadas-por-gato.json` anota partes. «Por confirmar»: el sonido por dientes y la carga limpia (solo existen en `amoxtli-reunion/microscopio-tarde/cambios-de-la-tarde.diff`).
- **No se mide todavía:** hacia dónde va la parte respecto al dedo, que siempre haya salida, y dos dedos (G, 28 dic; propuesto a A).
- **Del molde, pendiente:** la página con la que nace una pieza sigue siendo la provisional (G, F2) y sus pasos se escriben a mano (F6).

## Encargo anterior: la fábrica está ABIERTA (Gato, 27 dic)
- **Parte 1, hecha:** el coordinador repitió en la nube `probar-molde` (88), `probar-panel` (33) y `captura-dinamometro` (131) sobre `49e8ca8e`: en verde.
- **Unir seis ramas, hecho:** `8c9bb6a3`, con armados y las 12 revisiones. En Chrome solo se vio el dinamómetro (práctica completa y aguja a 433). Falta ver balanza, probeta, separación y mechero; la probeta f1c20b9a venía «SIN VER EN CHROME».
- **Parte 2, para G (entrega el 2 ene): escrita.** Cómo se usa: `docs/molde.md`, «Llevar, equilibrar y mezclar». Ejemplo: `kit/ejemplos/balanza-molde.html`.
  - Llevar a su lugar: `kit/pieza/lleva.js`, encima de `mano.js` de A.
  - La mano: `hueco()` aparta el lugar de «Soltar», y la calidad no sube sola mientras se lleva algo.
  - Equilibrar, también solo la fina: `kit/pieza/balanza.js`. Botón que espera: `boton_si` en `practica.js`.
  - La sal en Ollin: `termico.disolver` (opcional), `mesa.calibra`, `trae`, `vaso.masa_g` y el mundo «aparte» para la aguja, en `kit/pieza/ollin.js`.
  - Pruebas: `probar-sal-balanza.mjs` (sin Chrome) y `probar-balanza-molde.mjs` (con turno; pasó a 360, 433, 1366 y 1920). `probar-mano-molde`, `probar-lupa-aguja` y `probar-dinamometro-molde` a 433, en verde.
  - Sin ver: la sal dibujada (es de C y de G), deluxe en el ejemplo, celular real y Safari. Gato no lo ha usado.
- **Segunda tanda, unida el 27 dic con el sí de Gato, por commit y en este orden:** `069c5287` estereoscopio a 360 · `09951c80` revisión de Ollin · `d20745ac` mano en movimiento (aprobó el puño) · `2e509a3d` microscopio «¿Por qué?» · `56077145` hoja de la probeta · `f449ea45` separación «¿Por qué?» · `864fd897` célula en proyector. Solo chocó `armado/`.
- **El platillo (falla que halló la nube):** lo puesto en una superficie que se mueve va con ella: `acompanar()` en `kit/maitl-nucleo.js`, Maitl 2.4.0. A 6 cuadros por segundo, el código viejo no avanzaba ni en 20 s; ahora, 1.5 s. Pruebas: `probar-maitl-nucleo.mjs` (última parte) y `probar-balanza-molde.mjs <carpeta> 433,1366 lento`.
- **Ollin térmico 1.8.1:** la sal que se apartaba en el aire. Prueba: `probar-resto-ollin.mjs`.
- **«Soltar»:** de vidrio al llevar algo y azul sobre su lugar (`sobre()` en `kit/pieza/mano.js`); mientras, los demás botones van oscuros.
- **`revisar:sonido`** ya entiende una página que usa sonidos de varias piezas (la célula): cada toque se revisa contra la suya.
- **Pruebas de E, unidas (`d0e5c786`, 27 dic):** `probar-por-que` ya acepta el botón en cualquiera de las dos orillas, y `probar-mide` espera a que la hoja llegue al cuaderno.
- **Guardar, en el molde (27 dic):** «Guardando…» y solo «Guardado» cuando la hoja llegó al cuaderno; si falla, lo dice y queda «Volver a guardar» (`kit/pieza/practica.js`; `docs/molde.md`). En la probeta lo hace E. Pruebas: `probar-practica.mjs` y `probar-guardar-molde.mjs`.
- **Visto en Chrome ya junto (27 dic):** ejemplo de la balanza (360, 433, 1366, 1920 y a 6 cuadros por segundo), mano, aguja a 433, balanza (arranque, toques y física), célula a 390 y en proyector, probeta a 433, mesas de Maitl y «¿Por qué?».
- **Falla que ya estaba y sigue:** mesa «agarres» de Maitl: falla si antes se abrió otra mesa en el mismo Chrome; sola pasa, y con el código viejo pasa lo mismo.
- **Tercera tanda, unida la noche del 27 dic con el sí de Gato (`0bfa04f5`):** `766b29b4` pruebas-e · `896afabb` letra-proyector · `93f21104` probeta-guardando · `9402f77a` estereoscopio-celular · `a01beeb9` clasifica-mouse · `056f6243` balanza-dos-avisos. Sin choques.
- **Tabla de piezas:** `npm run panel:piezas` lee el código y escribe `docs/panel-piezas.md`; con `-- --revisar` falla si ya no está al día. Los motores salen de `revisar-motores.mjs --json`.
- **Pedidos de G al molde, sin hacer (no estaban en el encargo de esa noche; los decide Gato):**
  1. «La aguja, de cerca» (`kit/pieza/balanza.js`): en celular el rótulo sale a la izquierda y tapa el vaso donde cae la sal. Debe ir arriba o abajo del círculo si a la izquierda no hay lugar. Es el único que le estorba.
  2. `conTlahcuilo`: decir en los datos qué nodos no se juntan (el agua del vaso).
  3. `conMarca`: la flecha «distancia» en escalas acostadas.
  4. `conBalanza`: aceptar más de una `vista`.
  5. `conMano`: por dónde se toma y a qué altura viaja cada objeto, quitar la sombra y la línea de Maitl, y un conector para `kit/escribe.js`.
  6. Los que llegaron después están en `historia/estilos-3d`, `docs/propuestas/practica-con-el-molde.md`, «Registro de la fábrica».
- **Visto en Chrome ya junto (`0bfa04f5`):** estereoscopio Guíame en cinco tamaños de celular, clasifica (arranque, grupos y errores), probeta a 433, balanza (arranque, errores y prueba), célula en proyector, y la letra del kit a 1920 en diez piezas y a 360 en cuatro. Todo en verde.
- **Unión del 27 dic por la tarde (Gato la aprobó).** Entraron, cada una en su commit: `arreglo/quimica-noche` (`627c404a`), `arreglo/vivo-noche` (`82743364`), `arreglo/medir-noche` (`15365000`), `arreglo/microscopio-360` (`29c5f4a4`), `arreglo/prensa-noche` (`270a8b77`), `interfaz/caja-comun` (`3a44b22b`) y `motores/mano-personaje` (`d00b7fb7`) con su arreglo. No entraron `piezas/la-sal`, el motor gráfico nuevo ni `diseno/muestra`.
  - **Mano azul:** sale solo donde la pieza dice `"modelo": "personaje"` dentro de `"mano"`; sin eso, la holograma. Hoy solo la pide `maitl/ejemplos/mano-molde.html`.
  - **El arreglo de la mano, corregido:** tal como venía, también cambiaba el puño: los dedos se metían 5 mm en el cilindro y el brazo entraba de lado. Ahora el «desde» del agarre vale para todo menos el puño. El agarre del mango no se ha visto aquí: lo usa la sal.
  - **Caja común, corregida:** a 412 y 433 px se partía «Controles alternativos» en estereoscopio y microscopio (una regla en `kit/caja.css`).
  - `probar-ollin.mjs`: la lista de B sin `balanza/mesa.js`; quedan 4 pendientes.
- **Rama `prueba/todo-junto` (`e9af9acd`): de ahí solo falta la sal, que no pasa sin el sí de Gato.** Trae ronda-4, `motores/mano-personaje` (`d00b7fb7`) `piezas/la-sal` (`05881062`) e `interfaz/caja-comun` (`3a44b22b`, sumada a las 09:27 con el EN VERDE de E). 12 revisiones en verde; en Chrome, mano, ejemplo de la balanza a 433 y la sal completa a 433 y 360.
  - **Falla que solo se ve ahí:** en la sal, la mano azul no pinza la cucharadita ni la varilla y tapa el vaso. Las pruebas no lo notan. Causa probable, según A y sin comprobar: a la azul solo se le midió el agarre «cilindro», y la sal pide «pellizco». Salida reversible, sin probar: `"modelo": "holograma"` dentro de `"mano"` en los datos de la sal.
  - **Caja común, ya junta:** `captura-caja` en las ocho piezas a 360, 1366 y 1920: 198 pantallas bien. Guíame del estereoscopio en cinco tamaños de celular: bien. No jugué prácticas completas con ella; E jugó cinco a 360.
  - **Letra que no crece en proyector:** en el microscopio, los botones de calidad (13 px) y su aviso (12 px) son fijos. Ya estaba en ronda-4, no viene de la caja. `panel-piezas.mjs` no lo ve: solo mira las reglas desde 1600 px. Falta enseñarle también la letra fija de fuera.
- **Guardado con dos textos:** al fallar, el molde dice «Tu hoja no se guardó» y «Volver a guardar»; la probeta, «La hoja no se guardó» y «Guardar en mi cuaderno».
- **No unir:** `arreglo/fallas-conocidas`.
- No editar `docs/estandar-instrumentos.md` (lo divide B) ni el bloque de proyector de `kit/demo.css`: E trae ronda-4 y lo resuelve en su rama.

## Qué se probó, ya todo junto (PC, Chrome con turno, 26 dic)
- **Molde:** práctica completa a 360 y 433. «La aguja, de cerca», ya unida, a 433 en ligera, alta y deluxe.
- **Balanza:** sal a 360, 433 y 1366; brazos a 360 y 433; Guíame a 360.
- **Probeta:** práctica completa y «Mide 37 mL» a 360 y 433. Su prueba fallaba por tocar la flecha antes de que saliera; ahora la espera y falla si tarda más de 200 ms.
- **Estereoscopio y mechero:** una captura de cada uno, a 433.
- Las 12 revisiones sin Chrome.

**Sin ver ya junto:** celular real, Safari, sonido con oído, deluxe a 360 y su costo en un celular lento, Deluxe elegido desde Ajustes, prácticas completas de mechero y estereoscopio con el blanco frío, y computadora y proyector (salvo la sal). Gato no ha jugado la balanza y la probeta ya unidas.

**Siguiente paso exacto:** esperar el encargo de Gato sobre `piezas/la-sal`. Al unirla, pedir ahí la mano azul y ver el agarre del mango.

## Después de abrir, en este orden
- Pestañas del kit: «Ver todo» y la tocada se ven elegidas a la vez; solo una. Guíame trae letra de 11 px.
- Balanza: contorno punteado en ligera (ya estaba) y sus pesitas aún algo cremas (color de A, en `kit/pintura.js`).
- `probador.mjs`: densidad real como opción de `arrancar()` (lo pidió F, por sus bordes finos).
- Fichas a 360 de B (`contenido/celular-escuela`, ad95e4e6).
- Sonidos de A, 4 al 10 ene: en su rama, un puente opcional en `kit/pieza/caquiztli.js`; D lo revisa.
- `motores/reposo-nitido` (0eefc638): no juntarlo con «La aguja, de cerca» hasta que A lo resuelva.
- Letra: pH (162 avisos) y termómetro (85), los revisa E.
- Sin unir; se enseñan primero a Gato: `conectar/celula-sube-ocular` 44c8a539, `conectar/letra-proyector` cb9b4e48, `conectar/mechero-separacion-manos` 399e6746.
- La memoria sube unos 2 MB por apertura: anotado, no detiene.

## Decisiones vigentes de Gato
- Una pieza a la vez. Nadie une nada sin su sí. Nada nuevo en las cinco piezas del encargo: solo arreglos.
- Arreglos de acomodo ya probados: D los sube y avisa. Aspecto, textos y formas nuevas de usar algo: se preguntan.
- «Listo» = visto en Chrome, sin nada escondido trabajando y jugado por él.
- En pausa hasta el 26 feb: personajes, la casa, laboratorios oscuros e idea del mechero. `diseno/muestra` no va en la fábrica.
- Nombres: junto a su objeto; si no caben, al tocar. Nunca se esconde el que pide el paso.
- No borrar archivos ni ramas (falta su lista). Blender, en pausa. Sin main, sin PR, sin forzar, con `[skip ci]`.
- No tocar: `kit/cuaderno.js`, `kit/guiame.js` y la caja de escribir (E), `kit/tinta.js`, `kit/pieza/presenta.js` (G).

## Errores que costaron tiempo
- Unir algo al molde sin repetir `probar-lupa-aguja`: dibujaba quieto y nadie lo vio. Siempre correrla.
- −0.0000 y 0.0000 son textos distintos: comparar números, no textos.
- Los choques en `armado/` no se arreglan a mano: `git checkout --ours <archivo>` y `npm run armar`.
- Una falla que se quita al usar la tarjeta gráfica no era lentitud de la prueba: era una falla con cuadros lentos (el platillo, 27 dic). Repetir siempre a 6 cuadros por segundo.
- No armar ni editar mientras corre una prueba propia.
- Una prueba nueva debe fallar con el código viejo; si no, no prueba nada.
- Antes de quitar una carpeta de trabajo: `cmd //c "rmdir <carpeta>\node_modules"` (es un enlace; si no, borra el original).

## Comandos
```
npm run armar
npm run tipos && npm run lint && npm run armar:revisar && npm run revisar:piezas
node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs --estado
CARRIL=D node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "probar-lupa-aguja" "node plantilla/modelos/dinamometro-molde/fuentes/probar-lupa-aguja.mjs <carpeta> 433"
git push origin HEAD:refs/heads/integracion/ronda-4
```
Las demás revisiones: `revisar:` niveles, duenos, manifiesto, sonido, motores, reglas, versiones y ajustes. Chrome, siempre con turno, uno a la vez y menos de 10 minutos. Lo que no mide velocidad lo corre el coordinador en la nube: dale rama, commit y comando.

## Leer primero
1. `docs/molde.md`
2. `plantilla/interactivos/kit/pieza.js`
3. `plantilla/interactivos/dinamometro-molde/dinamometro-molde.json`
4. `docs/lecciones.md`
5. `amoxtli-reunion/FABRICA.md` (en Documentos, fuera del repo)
