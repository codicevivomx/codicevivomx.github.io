# Relevo del carril C (23 dic 2026, 19:20)

## Quién soy
- Carril C: mechero, separación, termómetro, balanza y demás piezas de química. Responde en español de México, corto.
- Carpeta: `c:\Users\Gato\Documents\biblioteca-C`, rama `piezas/quimica-completa`. Segunda carpeta: `C:\Users\Gato\Documents\biblioteca-C-sep` (rama `piezas/separacion-rapida`, limpia; su node_modules es un enlace al de biblioteca-C).
- Último commit de trabajo: `b4cb4fee` (une integracion/ronda-3). NO está subido. En GitHub sigue `08655af3`.
- Puertos: separación 8023, gestos 8025, Maitl del mechero 8033 (variable PUERTO); mechero y termómetro, sin confirmar (están en su captura). turno.mjs suma un desfase en el segundo turno.
- Congeladas: `piezas/mechero-niveles` y `piezas/separacion-niveles`.

## Hecho
1. Mechero en motores, pasos 1 a 4, y «gas suelto con Ollin» (`95a44d3a`, subido).
2. Semáforo de dos turnos de D (`08655af3`, subido).
3. Unida integracion/ronda-3 (`b4cb4fee`): armar, tipos, lint, niveles, dueños, manifiesto y probar-gas en verde. Chrome no se ha corrido después de unirla.

## Falta, en orden (encargo vigente: paso 5)
1. Paso 5, el agua del tubo en Ollin: SOLO está diseñado, no hay código escrito.
2. Corrida #310 de GitHub (de `08655af3`): a las 19:06 seguía en marcha; no sé cómo acabó y detuve mi espera. Revisar una vez con `npm run github`. Si sale roja por algo mío, va primero.
3. Docs: docs/plan-mechero-motores.md (paso 5), medidas-pendientes.md («rendimiento sin medir»), metodo-piezas.md («Estado»), carriles/C.md (pedido 13).
4. armar + revisiones, un commit por paso, subir a `piezas/quimica-completa` y reporte corto.
5. Después: el paso 6 necesita datos de materiales.

## Mensaje pendiente, tal cual
"C · Paso 5 aprobado: el agua del tubo pasa a Ollin
Sí, con el hervor según el lugar. 92.4 °C no va escrito en la pieza: sale de ebullicion_C de Ollin (Tizapán, unos 2300 m, por omisión). Decisión de Gato del 15 de diciembre.
1. Tubo de borosilicato con 8 mL de agua: calentar, hervir, evaporar y enfriar salen de la mesa. Borra la cuenta propia y todos sus números fijos: el tope de 100, el 98 y los umbrales de burbujas y de dejar de hervir, que ahora dependen del punto de ebullición. El agua nunca pasa de ese punto mientras quede líquida.
2. Las burbujas chicas salen antes y las grandes al hervir. El brinco del agua se queda en la pieza, pero le quita calor y agua a la mesa de Ollin: que no haya dos cuentas.
3. Tiempo real. Con el mechero medio debe hervir entre 10 y 60 s. No aceleres la física a escondidas. Si una espera pasa de 30 s, ofrece un botón «Adelantar el tiempo», visible y con un reloj que muestre cuánto avanzó. Usa M.adelantar. Los peligros también cuentan durante el adelanto; si pasa algo, se detiene ahí.
4. El Guíame avanza por lo que pasó (hirvió, se enfrió), nunca por segundos fijos.
5. Explicación corta para el alumno, al ver que hierve antes de 100: «Aquí hierve a unos 92 °C porque la ciudad está alta y hay menos presión de aire». Número y lugar salen de Ollin. Deja el texto propuesto para que Gato lo apruebe.
6. Revisa que ningún texto, ficha, pregunta o prueba siga diciendo 98 o 100 como dato de la pieza. Un 100 °C «al nivel del mar» sí es correcto.
Pruebas: dos lugares, Tizapán y uno al nivel del mar; hervir, evaporar y enfriar; tubo caliente bajo el dedo; adelanto con y sin error. quemador.js se comparte: corre también termómetro y separación.
Antes de terminar trae lo nuevo de integracion/ronda-3. No frenes por la corrida #310: sigue trabajando, y si sale roja, arréglala primero.
Tienes permiso de subir a piezas/quimica-completa. Un commit por paso. Sin main, sin force, sin PR.
Reporte corto: tabla de tiempos antes y después, qué código propio borraste, texto propuesto, qué falló y qué no probaste."

## Diseño que llevaba (propuesta mía, sin probar)
- `mechero/tubo.js` nuevo, sin three: declara el tubo y lee Ollin. `crearQuemador` recibe la opción `mesa(OL)`, que se llama ANTES de `OL0 = OL.guardar()`, y devuelve el mundo.
- Tubo de 16 × 150 mm, pared 0.9 mm: masa ≈ 14.2 g, área al aire ≈ 75 cm², mojada ≈ 23.6 cm², superficie ≈ 1.6 cm², capacidad 24 mL, `boca_angosta: true`. Cuentas mías de la geometría: «verificar».
- La flama necesita `boca_m` y el tubo `M.mover`; manda cambios de ≥ 5 mm (la bitácora de Ollin crece con cada acción).
- Brinco: si `riesgo_ebullicion_violenta` dura 2.5 s quieto, `M.verter("tubo","salpicadura",{masa_g})`: la masa sale con su energía. Pedido 13 a D: una acción para derramar a la mesa.
- Burbujas, vaho y vapor con k = (T − ambiente) / (ebullicion_C − ambiente). Dedo y mano: temperatura del vidrio, no la del agua.
- Quitar `ENFRIAR_RAPIDO` (12×, escondido) en los pasos «enfriar» y «c_enfriar»: usan el mismo botón. En `cuadro()` de mechero.js y `paso()` de quemador.js: `OL.cuadro` ya multiplica por `M.factor`: no multiplicar dos veces.
- Lugar: `ajustes.leer("ciudad"|"altitud")` y lugares.js con import diferido; `cargar(OL0)` borra el ambiente, hay que ponerlo otra vez.
- `SALPICA_C = 100` en mechero.js también es un número fijo.
- Texto propuesto: «En {lugar} hierve a unos {n} °C porque la ciudad está alta ({alt} m) y hay menos presión de aire.» Al nivel del mar: «Aquí hierve a unos {n} °C: {lugar} está cerca del nivel del mar.»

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
