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
- **Ya está en mi rama:** Tlahcuilo 1.5.0, `19b0efcc`. Solo ese archivo, idéntico al de E (`40658164`); `niveles.json` es de su pieza. Se importa directo,
  no desde `kit/tlahcuilo.js` (cargaría three). Si E corrige algo adentro, manda el commit y se vuelve a copiar.
- Revisado por mí en fotos de la probeta: 433, 360 y PC, mesa difuminada, y la piedra entrando (resumen de 10 cuadros y 3 sueltos). El banco de E da el mismo
  tiempo por cuadro que la versión anterior. Observación sin exigir: la ola del golpe casi no se nota. Capturas en `carril-A/agua-E3`, `E4`, `E6`, `E-entra`.
- **Mi `kit/agua.js` ya lleva los números de E:** Tlahcuilo 1.5.1, `980a353e` (absorción, cuerpo, superficie, menisco, ola y golpes; `tinta(c, turbia)` para
  líquidos de color). `probar-agua-volumen` TODO BIEN (22). Vistas 2 de 43 capturas a 433: clara y con la superficie verde azulada. Sin ver: PC, ligera, flama,
  vapor, el movimiento y las dos aguas en la misma vista. Siguen a escalones la orilla de la piedra bajo el agua y la línea del fondo (regla 15).
- **Vidrio sobre vacío (D, sale como Tlahcuilo 1.2.1 en ronda-4):** `vidrioSobreVacio` cambia la mezcla del vidrio solo en pantalla o en la captura llamada
  «pantalla» de `kit/tinta.js`. `kit/fondo.js` necesita alfa 0 en lo vacío (`agua.js` líneas 46 y 51): no llamar «pantalla» a su textura. Al traer ronda-4,
  correr `probar-agua-volumen` y `probar-tlahcuilo`, y renumerar mi versión encima de la de D.

## Manos
- Izquierda y derecha corregidas: `c4301075` (Maitl 2.0.0). `MANO.abrir(metros)` para las pinzas que se abren: `ec8fd3f2` (Maitl 2.2.0), rama
  `motores/manos-lados`; D ya unió las dos a `integracion/ronda-4`. `probar-manos-lado` TODO BIEN (45). Al pedir 10 mm por lado, pulgar y medio se separan 18.6 mm.
- Sin ver: por la palma con los dedos abiertos y dentro del mechero (lo ve C al conectarlo; también lo usará en separación). La mano de ligera (`mano.glb`)
  no se abre: necesita Blender, en pausa.
- 2.1.0 quedó libre para el alcance en muescas, que vive en `motores/microscopio-seis`; D no lo une hasta que se lo pida.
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
## Pruebas (rama unida, 25 dic)
- `probar-sonido` 24 de 24. `probar-agua-volumen --gpu` TODO BIEN (vistas 3 de 43 capturas). `probar-tlahcuilo` TODO BIEN (91) a las 05:55.
- La falla del interruptor en deluxe era de la prueba: con la PC cargada deluxe dibuja a cientos de ms por cuadro y el toque tarda más que la espera fija.
  Ahora espera hasta 6 s a que la luz cambie. Nada tapaba el control (bajo el dedo está el lienzo).
- Pendientes: `probar-maitl-hilo-pagina`; las mesas de Maitl juntas en un solo Chrome nunca han pasado seguidas (D investiga).
## Decisión pedida a Gato (25 dic, sin respuesta)
- B avisó que Gato no quiere el microscopio crema con contorno café en ninguna pieza. El contorno es `TINTA = "#3A2716"` en `kit/tlahcuilo.js` (sepia aprobado
  el 20 dic); la crema es el color del paquete de C (`FFF4D6`). Cambian todas las piezas con Tlahcuilo: no tocar hasta que Gato lo diga directo.
- Pedido 33 de B: que Tlahcuilo acepte materiales propios de cada pieza; y en ligera el contorno casi duplica el tiempo por cuadro en «Entrar a la célula».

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
1. **Unido por D el 25 dic** (`integracion/ronda-4` `c5f811b7`): todo lo mío menos el agua 3D, desde `motores/microscopio-seis-sin-agua` `44a361bd`
   (Maitl 2.3.0, Tlahcuilo 1.5.5: `agua-recipiente.js` de E, `viaje.js`, `rayasFinas` apagada salvo que la pieza pida `rayasFinas: true`).
   **Fuera, solo en `motores/microscopio-seis`:** `kit/agua.js`, `fondo.js`, `volumen.js`, sus ejemplos y pruebas. Al traer ronda-4 la unión los quiere
   borrar: se restauran con `git checkout HEAD -- …` antes del commit (también `docs/tlahcuilo-cambios.md` y el comentario de `kit/tlahcuilo.js`).
   Para que entren: igualar a la de E en `ejemplos/dos-aguas.html` (`comparar-aguas.mjs --gpu`). Hoy la mía se ve peor (piedra sumergida más angosta,
   orilla a puntitos, mancha abajo: toma lo sumergido de una captura y los rayos de la orilla caen en su canto) y va más lenta (1.2–1.5 ms contra 0.3–0.4).
   La copia de la interfaz 1.0 (`kit/interfaz/`, `copiar-interfaz.mjs`) ya no está en esta rama; sigue en `respaldo/a-interfaz-1.0-24dic`.
   **Sigue:** microscopio en PC al marco del kit (`kit/camara.js`; guía: `probar-tarjeta-lado.mjs`): hoy sale chico y las laminillas se cortan abajo.
   De Tlahcuilo: tinta de pantalla muy gruesa en deluxe a 433 con la mesa completa; contorno del vidrio a rayas en separación ligera a 433.
2. Esperar la decisión de Gato sobre la tinta y la crema.
3. Avisos de D sobre mis mesas de ejemplo y el microscopio (arriba).
