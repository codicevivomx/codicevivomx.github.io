# Relevo · carril A (25 dic 2026, madrugada)
## Quién soy
- Chat A: Maitl, Tlahcuilo, Caquiztli y el microscopio. Español de México, conciso. Cada commit termina con
  `Co-Authored-By: Claude Code <noreply@anthropic.com>` y su asunto con `[skip ci]`.
- **Carpeta principal:** `C:/Users/Gato/Documents/biblioteca-maitl-2` · rama `motores/microscopio-seis`.
- **Carpeta de las manos:** `C:/Users/Gato/Documents/biblioteca-a-manos` · rama `motores/manos-lados` (su `node_modules` es un enlace: no borrarlo).
- `biblioteca-infografias` está congelada en `motores/tlahcuilo-retoques`: no trabajar ahí; `css-prensa.txt` nunca se agrega.
- Manda `Documents/CLAUDE.md`, luego `amoxtli-reunion/FABRICA.md` y el último mensaje de Gato.
## Último mensaje de Gato (24 dic, noche)
1. Unir la base a mi rama y que gane el aspecto de la base, con respaldo antes. **Hecho.**
2. El agua: la de E (sin three) para recipientes en piezas sin three; la mía para escenas 3D. Mismo color, brillo y movimiento. Si en la misma vista una se ve
   peor o va más lenta, no se une hasta igualarla.
3. Mis cinco ajustes los hace E antes de unir (hechos, `21ef78b7`); el cambio en `revisar-motores.mjs` lo acepta D.
4. **Sin decisiones grandes.** Revisar el agua de E en cuanto tenga fotos.
## Estado de las ramas
- `motores/microscopio-seis`, `c650769e`: une `integracion/ronda-4` (`4631376e`). Del aspecto quedó todo lo de la base (css, tema, paneles, ajustes, demo del
  microscopio, `kit/maitl.js`, `kit/manos.js`). Lo mío que sigue: Tlahcuilo 1.4.3 (`agua.js`, `fondo.js`, `volumen.js`, `npr.js`, `viaje.js`), el alcance en
  muescas (`maitl-controles.js`, `tacto.js`), los ejemplos `hilo`, `mano-clara`, `soplar` y las pruebas. Maitl 2.1.0, Tlahcuilo 1.4.3.
- **Respaldo de la interfaz 1.0:** `respaldo/a-interfaz-1.0-24dic` (`931516a5`). Ahí quedaron también el encuadre del microscopio en PC (`completaMesa`) y la
  tarjeta de pasos abajo, que la unión perdió.
- Sin uso y sin borrar (falta permiso de Gato): `kit/interfaz/`, `copiar-interfaz.mjs` y el guion «interfaz» de `package.json`.
- Respaldos de las copias temporales: `respaldo/a-wt-{e3,nueva,obj,prueba}-24dic`.
- Candado de Chrome de D (`2585a106`): no se copia a mano, no se cambia y no se salta. Chrome abre callado (`--mute-audio`); las pruebas de sonido siguen midiendo.
## Agua de E (`piezas/probeta-modelo`, `kit/agua-recipiente.js`)
- Ronda 3 (`303a799a`), 10 fotos vistas a tamaño completo el 25 dic (`carril-A/agua-E3/`). Iguales en color, vidrio, menisco, superficie y escala: 1-abre,
  2-arriba, 3-altura y 5-oro. Cambios que E atribuye a pedidos de Gato (sin confirmar con él): sin el vaso borroso del fondo, pico de servir, pirita en racimo.
- **No se une todavía.** Falta: (1) repetir 4-cuelgan (salió el respaldo en líneas, y «Preparando el agua» tapa las etiquetas de 40 g); (2) igualar la velocidad
  en oro y pirita: 6.7 ms contra 2.9 con la PC cargada; que E mida con la PC quieta, las dos seguidas. Pedido a E el 25 dic, 00:50.
- Sin ver: el movimiento (ola y golpes), 360, PC y la ronda 2.
- Cuando pase: traer `agua-recipiente.js` y `niveles.json`, exportarlo en `kit/tlahcuilo.js`, fila 1.5.0 en `docs/tlahcuilo-cambios.md`.
- **Igualar mi `kit/agua.js` a los números de E** (cm, luz lineal), sin el resplandor del cuarto: agua 1.333, vidrio 1.50, Schlick; absorción
  `exp(-recorrido·(0.090, 0.022, 0.010))`; cuerpo `(0.010, 0.078, 0.125)·(1 − exp(-0.55·recorrido))·(0.42 + 1.15·exp(-0.42·hondo))·(0.86 + 0.55·red de luz)`;
  superficie `(0.16, 0.40, 0.52)·(0.35 + 0.65·smoothstep(0.35, 1, r/R))·(1 − 0.8·|d.y|)`; menisco 0.10 cm con `exp(-dist/0.13)`; final `c/(1 + 0.35·c)` y gamma 2.2;
  ola `ω² = 981·κ/R` con κ 1.84 y 3.83, amortiguado 3.4 y 4.6 por segundo, tope 0.16 cm; golpes en cm/s: al entrar 3.2 lado, 1.8 fondo, −6.2 anillo; al tocar
  1.2 y −1.6 − 0.6; al salir −1.2.
## Manos
- Izquierda y derecha corregidas en el kit por orden de Gato: `c4301075` (Maitl 2.0.0), unido por D en ronda-4 (`6db23b3d`). `probar-manos-lado` TODO BIEN;
  vistas 19 de 24 capturas entre D y yo, 5 sin ver. F quitó su intercambio; C revisa sus agarres.
- **En curso, sin commit, en `biblioteca-a-manos` sobre `4631376e`:** `M.abrir(metros por lado, 0 a 0.03)` para que los dedos sigan los aros de las pinzas que
  se abren (pedido de C: en el mechero los aros se separan 10 mm por lado y la postura «aros» era fija). Solo la mano con huesos (`mano2.glb`); la ligera
  necesita Blender, en pausa. Ejemplo `lados.html?pose=aros&abre=10` y parte «abrir» en `probar-manos-lado.mjs`. Ficha en la fila (registro `logs/lados5.log`).
  Falta: ver las capturas `aros-*`, fila y versión en `docs/maitl-cambios.md` (en esa rama sería 2.1.0; en `microscopio-seis` 2.1.0 ya es la unión: al
  juntarlas, renumerar), commit, subir y avisar a C (apertura = `pr().abiertas() × 2 / 0.14`, de 0 a 0.010 m) y a D.
- La mano holograma se dibuja bajo los aros de metal: es estilo de C y cambia el aspecto; lo ve Gato antes.
## Fábrica (lista de A) y lo que no se ha visto
1. Freno del agua, hilo y contacto (Maitl 1.8.0 a 1.10.2): visto a 360, 433 y PC en la página del hilo. Sin ver: `aguas` en una pieza 3D, `cuelga` con `tubo`.
2. Mano transparente (1.9.0): visto a 433 y PC. Sin ver: a 360 y dentro de una pieza.
3. Agua y volúmenes (Tlahcuilo 1.3.0 a 1.4.3): visto a 433 y PC el 24 dic. **Mal todavía (regla 15):** orilla de la piedra a escalones bajo el agua, muescas
   en la superficie tras el golpe, el interior de la flama es un azul parejo, bandas tenues en la flama ligera. Primera apertura sin caché: sin medir.
4. Mantener para soplar (1.10.0): visto a 360, 433 y PC. Sin ver: el botón aparte y dentro de una pieza.
5. Ayudar a quien se atore: abierto.
- Rayas finas (1.4.3, `ae01149a`): G las vio a 360 y 433 (no hay banda negra y aparecen poco a poco). A 360 quedan justo en el umbral (2.61 px). Yo, sin ver.
- `muescas.alcance` (Maitl 1.11.0) y `kit/viaje.js` (partes 1, 4 y 6 de B): probados en node, sin ver en una pieza. Faltan las partes 2, 3 y 5 de B.
## Pruebas
- `probar-sonido` en la rama unida: 24 de 24, con Chrome callado.
- **Falla abierta:** `probar-tlahcuilo` en mi rama, 88 bien y 1 mal: «con la luz apagada, el cono se apaga» (deluxe, el cono queda en 0.61). En la base pasa
  (89 de 89). Sin repetir después de `c650769e`. Si sigue, probar con el `maitl-controles.js` de la base para aislar mi cambio de alcance.
- `probar-agua-volumen --gpu` no ha corrido en la rama unida. Comando:
  `node $T "probar-tlahcuilo|probar-agua-volumen" "node $K/probar-tlahcuilo.mjs && node $K/probar-agua-volumen.mjs --gpu"`.
- Pendientes: `probar-maitl-hilo-pagina`; las mesas de Maitl juntas en un solo Chrome nunca han pasado seguidas (D investiga).
## Avisos por atender
- D: en mis mesas de ejemplo se enciman en PC «Huecos / Encajes» con «De arriba», y a 360 el control de altura con la lista; en el microscopio a 1280 un aviso
  cae sobre la caja de laminillas (ahora `demo.js` es el de la base: volver a mirar).
- D: en el microscopio, el pellizco con el segundo dedo tardío (arreglo de G en `conectar/dinamometro`, `d11ff796`) y el modo ocular puede quedarse quieto al acercar.
- D: lienzo vacío al esconderse la barra del navegador: puesto en `agua.html`, `volumen.html` y `mano-clara.html`, sin ver; falta en `soplar.html` y las mesas.
- Pedidos de G a Tlahcuilo (`docs/relevo/G.md`): fondo opaco para el vidrio, mínimo en pixeles del contorno, `uColor` en «metal pintado», tinta tras el vidrio
  en deluxe. Cambian el aspecto de piezas viejas: esperan a que Gato apruebe la probeta.
## Por aprobar (Gato)
- Nada de lo mío está aprobado. La interfaz 1.0 quedó solo en el respaldo; lo que se ve ahora es la base.
- Permiso para borrar: las copias temporales `wt-*` y lo que quedó sin uso de la interfaz 1.0.
- Maitl etapa 6 (mesa común): sin empezar; no es de la lista de la fábrica.
## Decisiones vigentes
- Sin main, sin forzar, sin PR. No subir a `integracion/ronda-*` (de D). Ramas congeladas: `motores/maitl-2`, `motores/tlahcuilo-retoques`, `motores/microscopio-unidad`.
- No tocar: `kit/ollin/`, `suites-cambiadas.mjs`, `revisar-motores.mjs`, `bateria-base.mjs` (D); `kit/cuaderno.js`, `kit/guiame.js` (E); piezas y paquetes de C;
  `crearGiro` de `kit/gestos.js`.
- Una prueba pesada a la vez, con turno; una ficha por chat; una sola espera viva. Si existe `Documents/pc-ocupada.txt`, nada pesado. Blender en pausa.
- Si C: baja de 20 GB: detenerse, guardar, subir y avisar. Nada que sea copia única en la carpeta temporal. Preguntar antes de borrar.
- Sin café, crema ni beige. Sin nombres de la escuela ni de personas.
## Errores que ya costaron tiempo
- Correr solo `lint` y `tipos`: faltan `revisar:duenos`, `revisar:sonido`, `revisar:ajustes`, `revisar:versiones` y `armar:revisar`.
- La marca de `turno.mjs` es una expresión que debe reconocer **todos** los comandos de node de la ficha.
- Editar fuentes de una carpeta con ficha en la fila o corriendo.
- Los archivos tienen CRLF: editar con guiones de node que exijan una sola aparición. Un comentario `//` a media línea larga se come el resto.
- `probar-sonido` en ramas viejas pide `SITIO=<…/plantilla/interactivos>`.
- Mi rama vieja falló en sonido por traer la interfaz 1.0: antes de culpar a una prueba, unir la base.
- Si la página de una prueba no carga, imprimir su consola antes de repetir.
## Comandos (con `CARRIL=A MSYS_NO_PATHCONV=1`)
- `T=plantilla/modelos/kit-instrumentos/fuentes/turno.mjs`, `K=plantilla/modelos/kit-instrumentos/fuentes`.
- Sin turno: `npm run armar && npm run lint && npm run tipos && npm run revisar:duenos && npm run revisar:sonido && npm run revisar:ajustes && npm run revisar:versiones && npm run armar:revisar`.
- Manos: `node $T "probar-manos-lado" "node $K/probar-manos-lado.mjs"` (capturas en `carril-A/manos-lado/`).
- Registros: `AppData/Local/Temp/claude/s/788534637141/scratchpad/logs/`. Capturas: `AppData/Local/Temp/carril-A/`.
## Siguiente paso
1. Leer el resultado de la ficha de manos, ver sus capturas, cerrar `abrir` y avisar a C y a D.
2. Cuando E mande la foto 4 repetida y los tiempos con la PC quieta: decidir si su agua se une.
3. Igualar `kit/agua.js` a los números de E y repetir `probar-tlahcuilo|probar-agua-volumen`.
