# Relevo del carril C (24 dic 2026, 00:00)

## Quién soy
- Carril C: mechero, separación, termómetro, balanza y demás piezas de química. Responde en español de México, corto.
- Carpeta: `c:\Users\Gato\Documents\biblioteca-C`, rama `piezas/quimica-completa`. Segunda carpeta: `C:\Users\Gato\Documents\biblioteca-C-sep` (rama `piezas/separacion-rapida`, limpia; su node_modules es un enlace al de biblioteca-C).
- Último commit de trabajo: `758a276e` (interfaz 1.0). Mira con `git status -sb` si ya está subido.
- Puertos: separación 8023, gestos 8025, Maitl del mechero 8033 (variable PUERTO); mechero y termómetro, sin confirmar (están en su captura). turno.mjs suma un desfase en el segundo turno.
- Congeladas: `piezas/mechero-niveles` y `piezas/separacion-niveles`.

## Encargo vigente (24 dic, 01:20; sustituye a los anteriores)
Un commit por paso, en este orden, solo a `piezas/quimica-completa`; sin main, sin force, sin PR; un solo proceso pesado a la vez y con turno.
1. Ver la corrida de GitHub y arreglar lo rojo mío. Lo que falle solo porque falta /interfaz/ se anota para D; no se tapa.
2. Aviso de gas: traer `contenido/por-que/mechero.json` de `motores/por-que` (4eb2d88e) sin cambiarlo y conectar «fuga».
3. Velocidad del mechero: comparar 08655af3 y 1ca58664 en la PC, alternados, 3 veces cada uno, en el mismo turno. Si la interfaz cuesta cuadros, buscar
   primero en sombras, transparencias y desenfoques. La meta sigue en 30: no bajar la prueba ni quitar funciones.
4. Mechero en PC: la guía tapa «Práctica» y la parte alta del soporte, y corta los nombres de los pasos. Que no tape nada; números como en separación.
5. Separación: los 49 pasos en etapas con nombre (Preparar, Filtrar, Evaporar, Pesar). Se ven las etapas y solo los pasos de la actual, botones de
   44 px. No cambiar los pasos.
6. Balanza en PC: «Controles alternativos» tapa el aviso «La balanza está guardada». En el cel, que se note que el panel sigue hacia abajo.
7. Correr en la PC lo que faltó: Guíame completo de separación, «Encender» y termómetro.
8. Balanza a Maitl con `docs/plan-mano-maitl.md`: declarar, controles y llevar muestras. Borrar el arrastre viejo cuando pasen las pruebas. El mechero
   espera las etapas 4 y 5 de Maitl.
La cuenta única de líquidos va después. Reporte corto, con capturas.

## Hecho
1. Corrida #310: 2 fallas mías, arregladas (la prueba del collarín del mechero reinicia la mesa; en separación la mano enseña «sacar» si el paso pide
   otro cerillo).
2. **Paso 5.** `mechero/tubo.js`, `quemador.js` (opción `mesa`), `practicas.js`, botón «Adelantar el tiempo». Tabla de tiempos en
   `docs/plan-mechero-motores.md`. Prueba sin Chrome: `node plantilla/modelos/mechero/fuentes/probar-tubo.mjs`.
3. **Mechero con los seis motores.** Datos en `mechero.json` (`tlamatini`, `coleccion`, y `tlamatini` en cada práctica). `prepararMotores()` en
   `mechero.js`; `mechero/hallazgos.js` lo comparte separación. Sin conectar: los textos `fuga` y `dentro_del_cono` (pedido 14 a E).
4. **Separación, lo mismo.** `prepararMotores()` y `porquePaso()` en `separacion.js`. Falta la cuenta única de líquidos en Ollin.
5. Plan de la mano: `docs/plan-mano-maitl.md`. `motores.json` en clasifica y vacunas (Maitl, Ollin y Tlahcuilo no aplican).
6. **Interfaz 1.0.** Las tres páginas enlazan `fundamentos.css` y `puente.css` y llevan `<body class="… ax" data-tema="claro">`. Antes y después:
   `docs/carriles/C-capturas/interfaz/`. También: «Controles alternativos» ya no tapa «Resumen» en PC (y la cámara no lo cuenta como estorbo:
   `evitar()`), el panel de la balanza se ve completo, y la lista de pasos de separación lleva solo números en PC.

## Decisiones vigentes de Gato
- 24 dic: aprobados los textos de hervor, esperas, tubo vacío, misterios y predicciones, con sus opciones y respuestas.
- 24 dic, Maitl: la muestra que se suelta se queda donde cae; si se sale de la mesa, regresa a su lugar. Con algo en la mano, un dedo lo mueve y dos dedos
  mueven la cámara sin soltarlo; si el gesto usa dos dedos (pinzas), la cámara no se mueve.
- Gas: CUALQUIER gas sin flama es un error, también a 20°; ningún texto dice que poca apertura es segura; ventilar toma tiempo y se ve; 1.7 s y 7.9 s son calibración y no se muestran; cerillo 18 s, un solo dato, calibración.
- Límites: «No toques kit/, Maitl, Ollin ni las páginas de B. Lo que necesites de otros va en «Pedidos».» «Baja lo que se ve, nunca lo que se hace.»
- Lo marcado «verificar» no se le muestra al alumno (incluye la tela de alambre). No borrar mechero.glb: lo usa F.
- Mesa de resina oscura mate, pared blanca fría, piso gris claro; «No pongas la mesa todavía en las piezas». El tubo no frena la flama.
- Mediciones pospuestas: revisa triángulos y llamadas contra 48 mil y 107; mide solo si pasas un tope.
- Semáforo: una ficha, turnos de 10 min o menos y solo lo que cambiaste; suites completas en GitHub; no cierres procesos ajenos. Menos de 20 GB libres: no correr. Si existe `C:\Users\Gato\Documents\pc-ocupada.txt`, no lanzar pruebas.
- GitHub: una consulta a los 40 min del push y otra 15 min después.

## Errores que ya costaron tiempo
- No edites fuentes ni JSON, ni armes, mientras corre una tanda de Chrome: la página cambia a media prueba.
- En una unión, los conflictos de `armado/` se resuelven volviendo a armar, no a mano.
- Pruebas con dos lecturas fijas fallan en GitHub (máquina lenta): sigue toda la bajada.
- La marca de turno.mjs debe aparecer en la línea de comando de cada proceso de la tanda.
- Las capturas regeneradas (docs/carriles/C-capturas, docs/pulido) quedan modificadas SIN commit a propósito. Nada de `git stash` suelto ni `git commit -a`.
- mechero.json tiene dos copias idénticas: plantilla/datos-instrumentos y plantilla/interactivos/mechero.

## Comandos (desde biblioteca-C)
- Sin turno: `node plantilla/modelos/mechero/fuentes/probar-gas.mjs`; `npm run armar`; `npm run tipos|lint|revisar:niveles|revisar:duenos|revisar:manifiesto|revisar:motores`. Todo junto tardó menos de 5 min; no medí cada uno.
- Con turno: `CARRIL=C node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "captura-mechero" "SOLO=tubo,fisica node plantilla/modelos/mechero/fuentes/captura-mechero.mjs"`. Grupos: practicas, tubo, fisica, guia2, seguro, posturas, niveles, flama, errores. Igual captura-separacion.mjs (SOLO=flama) y captura-termometro.mjs (SOLO=toques). Tiempo por grupo sin confirmar.
- Maitl del mechero: `PIEZA=mechero PUERTO=8033 node plantilla/modelos/kit-instrumentos/fuentes/probar-maitl-intencion.mjs` (con turno).
- Fila: `node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs --estado`.

## Pedidos abiertos con otros chats
En `docs/carriles/C.md`:
- D: 11, 12, 13 y **17 (urgente: las pruebas del kit no encuentran `/interfaz/` y revisan mis páginas sin estilo)**.
- E: 14 (texto del gas, «avisa y sal»), 15 y 16.
- A: 18 (avisar cuando el kit enlace la interfaz, para quitar mis enlaces).

## Qué leer y qué no
- Sí: docs/lecciones.md, docs/adoptar-interfaz.md, docs/plan-mechero-motores.md, docs/plan-mano-maitl.md; en mechero.js `prepararMotores` y `REGLAS_HALLAZGO`; en separacion.js `prepararMotores` y `porquePaso`.
- No completos, por largos: mechero.js, separacion.js, captura-mechero.mjs, mechero.json, kit/demo.css. Usa Grep.

## Pruebas en la PC (24 dic, 01:16)
- Mechero: 76 de 76 (guia2 a 1552 y 390, tubo, niveles) y motores y manos 27 de 28. Separación: arranque, flama, motores, manos y conocer, sin fallas.
  Balanza: 71 de 71 (toques, lectura, visibles y Guíame a 360).
- Única falla: cuadros por segundo con la mano del mechero, 26 (pide 30). El 23 dic, antes de la interfaz, dio 28. No está comprobado que sea solo la PC
  cargada: ver qué dice GitHub; si allá también falla, comparar contra `08655af3`.

## Siguiente paso exacto
1. Ver la corrida de GitHub de `piezas/quimica-completa` a los 40 min de subir y otra vez 15 min después. Arreglar lo rojo mío.
2. Después: la cuenta única de líquidos de separación en Ollin.
