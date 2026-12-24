# Relevo del carril C (23 dic 2026, 20:50)

## Quién soy
- Carril C: mechero, separación, termómetro, balanza y demás piezas de química. Responde en español de México, corto.
- Carpeta: `c:\Users\Gato\Documents\biblioteca-C`, rama `piezas/quimica-completa`. Segunda carpeta: `C:\Users\Gato\Documents\biblioteca-C-sep` (rama `piezas/separacion-rapida`, limpia; su node_modules es un enlace al de biblioteca-C).
- Último commit de trabajo: `b4cb4fee` (une integracion/ronda-3). NO está subido. En GitHub sigue `08655af3`.
- Puertos: separación 8023, gestos 8025, Maitl del mechero 8033 (variable PUERTO); mechero y termómetro, sin confirmar (están en su captura). turno.mjs suma un desfase en el segundo turno.
- Congeladas: `piezas/mechero-niveles` y `piezas/separacion-niveles`.

## Encargo vigente (23 dic, noche; sustituye a los anteriores)
1. Revisar una vez la corrida de GitHub y arreglar lo rojo mío. 2. Paso 5, agua del tubo en Ollin. 3. Mechero: Tlamatini, Amatl y «¿Por qué?» con
los archivos de E (rama `motores/por-que`); el aviso de gas solo cuando su texto diga «avisa y sal». 4. Separación: lo mismo; la cuenta única de
líquidos, después. 5. Plan corto para pasar la mano del mechero y la balanza a Maitl, sin hacerlo. Declarar en `motores.json` lo que no aplique.
Un commit por paso, solo a `piezas/quimica-completa`. Sin main, sin force, sin PR. Reporte corto: tiempos antes y después, textos para aprobar,
qué falló y qué no se probó.

## Hecho
1. Corrida #310: 2 fallas mías, arregladas (la prueba del collarín del mechero reinicia la mesa; en separación la mano enseña «sacar» si el paso pide
   otro cerillo).
2. **Paso 5.** `mechero/tubo.js`, `quemador.js` (opción `mesa`), `practicas.js`, botón «Adelantar el tiempo». Tabla de tiempos en
   `docs/plan-mechero-motores.md`. Prueba sin Chrome: `node plantilla/modelos/mechero/fuentes/probar-tubo.mjs`.
3. **Mechero con los seis motores.** Datos en `mechero.json` (`tlamatini`, `coleccion`, y `tlamatini` en cada práctica). `prepararMotores()` en
   `mechero.js`; `mechero/hallazgos.js` lo comparte separación. Sin conectar: los textos `fuga` y `dentro_del_cono` (pedido 14 a E).
4. **Separación, lo mismo.** `prepararMotores()` y `porquePaso()` en `separacion.js`. Falta la cuenta única de líquidos en Ollin.
5. Plan de la mano: `docs/plan-mano-maitl.md`. `motores.json` en clasifica y vacunas (Maitl, Ollin y Tlahcuilo no aplican).

## Decisiones vigentes de Gato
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
- A D: 11 y 12 en docs/carriles/C.md (12: que Ollin dé llamarada también arriba de 9.5 %). El 13 (derramar) aún no está escrito allá.

## Qué leer y qué no
- Sí: docs/lecciones.md, docs/ollin-piezas.md, docs/plan-mechero-motores.md; practicas.js líneas 29–42, 140–160, 307–345 y 480–600; quemador.js `paso` y `reiniciar`; mechero.js `cuadro`, `calorCercaDe` y `empezarDe`.
- No completos, por largos: mechero.js, captura-mechero.mjs, termico.js, mechero.json, kit/demo.css. Usa Grep.

## Siguiente paso exacto
En `plantilla/interactivos/mechero/quemador.js`, función `crearQuemador`: agrega la opción `mesa` antes de `const OL0 = OL.guardar()`. Crea `mechero/tubo.js` y su prueba `plantilla/modelos/mechero/fuentes/probar-tubo.mjs`, copiando el arranque de probar-gas.mjs. Comando: `node plantilla/modelos/mechero/fuentes/probar-tubo.mjs`.
