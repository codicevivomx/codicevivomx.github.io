# Relevo F: muestra, interfaz, laboratorio y personajes

28 dic 2026, tarde. La historia completa está en `archivo/F.md` (no se lee al empezar).

## Dónde se trabaja

| Carpeta (`Documents\…`) | Rama | Último commit | Para qué |
|---|---|---|---|
| `biblioteca-f-interfaz` | `interfaz/ojos-y-manos` | `7d7253ee` | **La vigente**: las piezas de la interfaz única. Sale de `integracion/ronda-4` (`2f6bda97`) |
| `biblioteca-f-revision` | ninguna (commit `5c7525e5` de A) | — | Solo para mirar el microscopio de A. No se cambia nada ahí |
| `biblioteca-f-muestra` | `diseno/muestra` | `d08b75f7` | Muestra, portada 3D e interfaz |
| `biblioteca-f` | `diseno/pagina` | el de este archivo | Solo este relevo |
| `biblioteca-f-personajes` | `prototipos/f-personajes` | `69934f7f` | En pausa. Desde aquí se pide el turno |

Todo está subido. En `biblioteca-f` sale sin seguimiento `plantilla/interactivos/laboratorio-oscuro/`: **no agregarla**; es idéntica a la de `prototipos/f-laboratorio-oscuro` (`be29217c`).

## Encargo vigente: secciones 15 a 18 (28 dic, noche)

Gato aprobó las secciones 15 a 18 de Diseño. Los cinco puntos están en el kit, en `interfaz/ojos-y-manos` (de `340e245e` a `7d7253ee`): número de cada lente (`U.posiciones`), cuatro flechas, letrero que cambia (`cambia()`), «Ver la respuesta» (`U.pregunta`) y aviso de tope en dos partes. También un segundo botón de vidrio (`otro` en `U.decide`), que pidió A para el cierre. Cómo se usa: cabecera de `kit/ojos-y-manos.js` y `comodidad/F.md`.

**Gato pidió subir y parar (28 dic, 17:35). No está entregado: la prueba a 360 tiene 10 fallas sin revisar.**

**Hecho**
- Los cinco puntos y el segundo botón. Tipos y `revisar:reglas` sin errores en `7d7253ee`.
- Vistas las 17 parejas nuevas con el dibujo de Diseño (360, 433 y 1920). De ahí salieron dos arreglos: al quedar la parte en su lugar queda solo la palomita, y la mano ayudante ya no se encima en el cabezal a 1920. Los dos se vieron solo a 1920.
- El riel «Luz» ya tiene nombre para un lector de pantalla (su `id` estaba repetido).

**Prueba del kit (`probar-ojos-y-manos.mjs`)**
- **433:** con `e79c7ccb`, 133 bien, 1 falla y un corte. Las dos causas se corrigieron, pero **no se ha repetido**. Además salió con la letra de Windows y no con Inter: esas medidas no cuentan.
- **1920:** no se ha corrido.
- **360:** con `7d7253ee` y Inter, 191 bien y **10 fallas**. La corté cuando iba en «letra grande»; lo que sigue no se corrió. Todavía no se sabe cuáles son del kit y cuáles de la prueba:
  1. La respuesta de «Ver la respuesta» tapa 4.6 % de la imagen al salir.
  2. Cierre con dos botones: «Ver otra muestra» entra en la zona de las manos.
  3. «Abre Luz y Contraste en lugar de los letreros»: no pasa.
  4. Con esa hoja abierta, `carroX` sale tapado al 100 %.
  5. Con teclado en esa hoja: el foco no aparece en la luz al abrir o Escape no la cierra.
  6. «Tab no prende los controles alternativos»: no pasa. El foco que leyó está fuera de la interfaz.
  7. «Controles alternativos»: cuatro textos de Ajustes con contraste de 1.1 a 1.8 (puede ser foto a media entrada).
  8. Con el aviso de la pieza, el paso de la platina pide `grande` y no está señalado.
  9. Letra grande, luz del salón y botones: «Poner la laminilla» y el velo tapan 61 % de la caja.
  10. Lo mismo con la explicación abierta, que además entra en la zona de las manos.

**Falta**
- Revisar esas 10 fallas; pasar la prueba completa a 360, 433 y 1920.
- Repetir las fotos de `tope` y `grande` a 1920 (el aviso dura 5 s y ya se había ido) y las de `objetivo` y `llegada` en los tres anchos, con los dos arreglos.
- Medir qué tapa la interfaz en la copia del microscopio con el kit nuevo, y con eso justificar los límites 2, 2 y 15 %.
- Poner `7d7253ee` en `comodidad/F.md`, repetir el ensayo de unión (el último fue con `e79c7ccb`) y hacer el reporte con capturas de cerca.

**Siguiente paso:** abrir el ejemplo a 360 y revisar las fallas 3, 4, 5 y 8, una por una, antes de volver a formar la prueba.

- Carpeta temporal (se puede borrar sola): `C:/Users/Gato/AppData/Local/Temp/claude/s/837415972874/scratchpad`. Resultados en `com/t360.txt` y `com/t433.txt`; fotos en `com/ve3`; parejas en `dis/nue` (17) y `dis/fin` (27, del encargo anterior); `com/seis.sh` repite las fotos y mide el microscopio en un solo turno; `com/congela.sh k2` copia el último commit para probar.
- **Lección:** no pares la cadena de pruebas sin ver en su registro que el ancho terminó. Lo hice, y la prueba a 360 siguió sin turno unos dos minutos; ya está cerrada.
- «Ver la respuesta» y el segundo botón no tienen dibujo de Diseño.
- La unión con `motores/ver-por-dentro`, `integracion/comodidad`, `arreglo/comodidad-e`, `arreglo/comodidad-d` y `piezas/oficio-manos` sale sin choques (ensayada, no hecha).

## Encargo anterior: la hoja de Diseño en el kit (28 dic, tarde)

Gato aprobó la hoja de Diseño «Cómoda a la primera» (Galería). Reglas 2, 5 y 7 de `amoxtli-reunion/comodidad/COMODIDAD.md`. Mi hoja, con cómo se usa cada pieza y qué pido a cada quien: `comodidad/F.md`. Todo va en `interfaz/ojos-y-manos`: `50f0e14b`, `17c567f0`, `ebb0784f` y `4135be2e`.

- **Hecho en el kit:** mano ayudante y gesto a los 2.5 s, letrero del oficio (lee `letreros` de E), `U.sol` con Luz y Contraste, `U.tienes`, − y + dentro del letrero, y Tab ya no prende nada. El ejemplo, la prueba, el revisor y `docs/interfaz.md` van al día.
- **Falta:** justificar los límites de `revisar-tapado.js` (hoy 2, 2 y 15 %, provisionales) y entregar la comparación con cada imagen a 360, 433 y 1920.
- **La hoja `claude/comodidad-diseno.md` no se pudo abrir:** las medidas salieron de las imágenes. Falta comparar con su sección 11.
- **Espera a otros:** A une y rearma, porque las páginas cargan `armado/`. El círculo «de cerca» es de A.
- **Ojos y manos en la copia:** `ojos.js` y `demo.js` son de A; lo que probé con ellos vive en una copia fuera del repo.

## Encargo del 28 dic: kit corregido, cuaderno y reunión

1. **Kit corregido** (`interfaz/ojos-y-manos`): filas 4, 8, 12, 13, 22, 24, 26 y 27 de `docs/revision-interfaz-microscopio.md`; «Modo clase» en Ajustes; manos y contraste en `kit/ajustes.js`. Commits: `d0f6bd84`, `d5ccd2df`, `d0ee5786` y `d6be0dd7`. **A unió los dos primeros** (`96ac3ec8`).
   - Las manos y «Más contraste» viven en `codice-ajustes` (`verManos`, `zurdo`, `botones`, `altoContraste`). `codice-manos` se sigue escribiendo como copia, porque una pieza armada antes todavía la lee. «Más contraste» es ahora el mismo «Contraste» de las demás piezas.
   - Letra de «Modo clase»: 1.65 desde 1600 px; 1.25 a 1024, 1280 y 1366, porque 1.65 ahí no cabe. No quita la mano (Gato).
   - `U.paso({ …, bien: true })`: un logro que se queda, con palomita y explicación.
   - **`kit/demo.css` es de A y le cambié un renglón** (la regla de `prefers-reduced-motion`): le cortaba el difuminado a «Ojos y manos». Las demás piezas quedan igual.
   - El círculo «de cerca» sube con un botón abajo solo en celular; en PC tapaba Ajustes. `revisar-lugar.js` ya lo busca.
   - **Lo que debe hacer A:** unir `32426a03` (trae todo lo anterior; ensayado, no choca con `motores/ojos-y-manos` ni con `motores/ver-por-dentro`); en `ojos.js`, usar `bien: true` en «¡Ya se ven las células!» y «Guardado en tu cuaderno», y quitar su `U.logro` repetido; y volver a armar (`npm run armar`), porque las páginas cargan `armado/`.
2. **«Mi cuaderno»**: `32426a03` en `interfaz/ojos-y-manos`. `kit/cuaderno.js` 1.6.0 y `cuaderno.css`.
   - El aspecto nuevo sale solo si la página tiene `[data-om]`. En las demás piezas quedó idéntico: 19 piezas, 152 vistas comparadas elemento por elemento.
   - No hace nada distinto: guarda en el aparato, borra con dos toques, imprime y dibuja.
   - Queda claro también en el ocular, porque sus hojas son blancas. La hoja «red» (`cuaderno-red.js`) **no está vestida**.
   - El acomodo es el de siempre. Diseño dibuja la pantalla completa y ahí se ajusta. Dos cosas para ese dibujo: a 360 con letra grande «Deshacer» queda solo en un renglón, y el aviso queda muy pegado a lo que se recorre.
   - Hoy y nuevo: `amoxtli-reunion/ojos-y-manos/cuaderno/`.
   - Observación menor, de antes: al borrar una página, la miniatura de la que queda sale en blanco un cuadro (unas 10 milésimas).
3. **Reunión** (`amoxtli-reunion/reunion-28dic/F.md`): listo, y también `RESUMEN.md`, porque F fue el último. No se repite: una sola vuelta.
4. **Lecciones de esta noche:**
   - No detengas la tarea de la fila a la mitad de una prueba: `turno.mjs` se va y la prueba sigue viva, sin ficha y con el puerto ocupado. Parte los turnos antes de formarte. El ejemplo del kit tarda unos 3 minutos por ancho en 360 y 433: uno por turno.
   - Para ver el microscopio de A con mi kit sin tocar su carpeta: copia de `microscopio-demo`, `manos` y `kit` con `git archive`, y encima mis archivos. Se abre con `?captura=1&ojos=1&calidad=alta&fuente`.

## Terminado

- Muestra: portada 3D, tlacuache, «Cómo funciona» jugable, Laboratorio y «Para maestros». Sin «En camino»; la maqueta dice «Muy pronto».
- Vidrio de la probeta en la portada (`plantilla/pagina/graduacion.js`, `VIDRIO`).
- Interfaz 1.3.1 (`ce32eef1`): botón apagado con la luz del salón prendida, botón cargando y avisos. Todo en `luz.css`. Falta avisar el commit a C y E, que tienen el de la 1.3.0 (`9a8c5a6c`).
- `docs/interfaz.md`: la guía de diseño, única que manda.

**A medias:** la portada de Probeta. Gato aprobó la imagen el 27 dic; ya funciona en la muestra (`d08b75f7`) y **espero su respuesta al movimiento**: videos y capturas en `amoxtli-reunion/muestra-video/portada-probeta/`. Código: `plantilla/laboratorio/umbral-probeta.js`; se graba con `plantilla/laboratorio/tomas/graba-probeta-umbral.mjs` (lee la pieza de E de su commit `f71ead25`) y se revisa con `plantilla/muestra/pruebas/probar-umbral-probeta.mjs`. **Espero de otros:** el commit de D con la densidad real en el probador (opción de `arrancar()`, después de unir blanco frío).

**Interfaz única («Ojos y manos»), 27 dic:** Gato aprobó el diseño (`amoxtli-reunion/ojos-y-manos/LEEME.md`, secciones 4 y 5) y F fabricó sus piezas en `kit/ojos-y-manos.js` y `.css`, con las medidas de la Galería de Diseño de las 20:35. **Gato aprobó cómo se ven** las primeras (`cd74e269`). Coordinación revisó `1291ba78` y dijo que está lista para que A la coloque. Lo nuevo: Prácticas, Muestras, Ver por dentro, el contorno y las respuestas (`ojos-y-manos/piezas/con-diseno-2/`). Ejemplo: `kit/ejemplos/ojos-y-manos.html`. Prueba: `plantilla/interfaz/pruebas/probar-ojos-y-manos.mjs <carpeta> 360,433,1366,1920`. Uso: `docs/interfaz.md`, «La interfaz única». **No está en ninguna práctica:** la coloca el dueño de cada una. Lo que cada quien debe saber:

- La página enlaza `kit/ojos-y-manos.css` y **después** `interfaz/luz.css`.
- `manos()` dice verManos, zurdo y botones. Viven en `kit/ajustes.js` (`codice-ajustes`); `codice-manos` queda solo como copia para lo que ya está armado; esconder la mano o cambiarla de lado le toca a A.
- El lienzo del instrumento va sobre transparente (el velo de la frase queda detrás) y nada oscuro detrás de la letra. Con una hoja abierta, `U.nodo.dataset.hoja` avisa para correr el instrumento: es de A.
- Lo que da la pieza: la silueta de `U.contorno`, los puntos de `U.senala` y `U.cerca` (px de la pantalla; `mueve` cuando gira la cámara) y lo de adentro del instrumento. La cámara deja 10 px libres alrededor de la parte señalada: en el ejemplo, a 360, el tornillo chico queda en la orilla y se le corta el blanco.
- `muestras()` sustituyó a `muestra()`, y `practica()` da los pasos. `U.resultado` va después de contestar.
- «Más contraste» («Para proyector con la luz prendida») habla del salón de verdad, no del de la escena: sale apagado, y si el alumno ya lo tocó se queda como lo dejó. Desde `d0f6bd84` es el mismo `altoContraste` de las demás piezas; `luzSalon` viejo se pasa una sola vez.
- La frase y su explicación siguen `amoxtli-reunion/ojos-y-manos/4c-frase-y-explicacion.md`.
- El piñón del círculo «de cerca» del ejemplo es un recorte de la imagen de Diseño; lo de adentro lo hace la pieza.
- No trae: peligro ni la pista a los 8 segundos. La explicación (`largo`) ya está aprobada: la flecha sale sola y se cierra sola.
- En el ejemplo quedaron sin uso `nada-*` y `laminilla-*`: no se borran sin permiso de Gato.
- `revisaLuz` pide 3 a 1 en el 60 % de la orilla; sobre gris medio ni la imagen aprobada llega. La prueba de estas piezas acepta 2.5 a 1 en la mitad, que es lo que ella tiene.
- La hoja vieja de Ajustes (`kit/ajustes-pantalla.css`) creció solo desde 1600 px.
- `demo.css` deja botones de 40 px en todas las piezas; solo se arregló la probeta (`probeta.css`), que fue lo pedido.
- «Códice Vivo» sigue en otras páginas; las lista `npm run revisar:reglas`.

## Siguiente (la fábrica ya está abierta, 26 dic)

1. **Solo si Gato aprueba el movimiento de Probeta:** Célula y Canal en ese estilo, una imagen cada una y esperar su sí. No regrabar sus clips de 540 × 1080. Cuando la muestra traiga la pieza nueva de E (hoy trae `40658164`), volver a correr el grabador con `mide`: si su cámara de inicio cambió, hay que grabar otra vez la llegada.
   **Aviso de Gato, 27 dic:** el salón será la base de un laboratorio 3D y la cartelera por temas quedará como la entrada «Rápido». Lo diseña Diseño: **no construir nada de eso todavía**.
2. Flama: el cerillo se ve borroso un instante al entrar, y «Volver» va a la izquierda (`plantilla/interactivos/sub-flama`; si toca a C o a D, avisarles).
3. Borde de luz en los botones dentro de las hojas: siguiente versión de la interfaz (anotado en la guía).
4. Pedestal con el dibujo definitivo.

## Probado

- **Chrome en PC, 26 dic:** vidrio, paso Laboratorio → «Para maestros» y «Muy pronto», a 360, 433, 1366 y 1920. `probar-escondidos` completo y `toques`, a 433: todo bien. Portada: 86 llamadas y 97,018 triángulos (107,770 en PC), igual que antes.
- **Interfaz 1.3.1, 27 dic:** `probar-lugar` completa, 79 revisiones, todo bien, a 360, 433, PC y proyector; con la 1.3.0 falla, como debe. No se corrió `probar-interfaz` (solo cambiaron sombras y contornos). Capturas: `amoxtli-reunion/muestra-video/interfaz-1.3.1/`.
- **Portada de Probeta, 27 dic:** pasa completa en 360, 433, 1366 y 1920 con `probar-umbral-probeta.mjs` (solo Chrome de la PC, sin ventana). Giro a 60 cuadros por segundo, también con el procesador frenado 4 veces; bajada, 80 a 91 de 91 cuadros; llegada, 61 de 61. Al salir nada sigue trabajando. Flama (`probar-umbral`) y lo escondido (completo, `toques` y `salidas`) pasan igual que antes. **Sin probar:** celular real, Safari y proyector. La práctica de E conserva su franja cálida; por eso la llegada pasa de azul a cálido poco a poco. Los `.mp4` nuevos se agregan con `git add -f` (`.gitignore` los tapa). `captura-muestra.mjs` con `escala` sale recortada en este Chrome: grabar sin ella.
- **Node:** `probar-mantas`, `probar-contraste` (118 pares), `armar --revisar`: bien.
- **Celular:** solo la portada de Flama, vista por Gato.
- **Sin ver:** el resto en celular real, Safari, proyector y salón reales, sonido, 10 minutos de memoria, 144 Hz completo.
- **No se cumple:** los clips de probeta, célula y canal se estiran 2.26 veces (tope 1.3), y el punto 2 de arriba.

## Decisiones de Gato vigentes

- La 1.3 está **congelada**: solo arreglos. F no la mete en ninguna pieza.
- Nada nuevo en la muestra. Las ideas se anotan, no se construyen.
- En pausa hasta el 26 feb: personajes, laboratorios oscuros, mechero nuevo y casa. Blender, hasta que él avise.
- Nadie borra archivos sin uso: D junta una sola lista. Los míos, en `diseno/muestra`:
  - `muestra/clips/`: `probeta-cel`, `probeta-pc`, `tlacuache`, `personajes-v`, `personajes-h` (`.mp4` y `.webp`).
  - `muestra/fuentes/`: `graba-probeta.mjs`, `anima-tlacuache.mjs`. `interactivos/entrar-celula/armado/parte-AAIVBOSP.js`.
  - La muestra ya no usa `flama-v.mp4`, `flama-h.mp4` y `vacunas-*` de `laboratorio/clips/`, ni `tenochtitlan-*` de `laboratorio/cuatro/clips/`, pero `laboratorio.js` sí: no borrarlos.
- Nada escondido trabaja, un solo marco de práctica, tope de 60 cuadros (adornos 30), ningún corte duro, y si parece que se toca, se toca.
- En la fila, F va después de D, A y G (27 dic). Turnos de menos de 4 minutos. Si C: baja de 20 GB: parar, guardar, subir y avisar.
- Las decisiones se piden al final, bajo «DECISIÓN PARA GATO», con recomendación. «Terminado» solo lo dice él.

## Errores que costaron tiempo

- La sesión regresa sola a otra carpeta: empezar cada comando con `cd /c/Users/…/Documents/biblioteca-f-muestra`.
- El turno siempre termina con código 0: leer la línea `SALIDA n`. Si el guion corre varias pruebas, `SALIDA 0` tampoco basta: poner `echo CODIGO $?` tras cada una y buscar su «todo bien».
- En `window`, un `resize` llega en el orden en que se registró cada quien, aunque se pida `capture`: el que deba frenar a otro se registra antes (`Page.addScriptToEvaluateOnNewDocument`).
- No esperar a que la fila quede vacía: D se vuelve a formar en cuanto acaba y se fue media hora sin entrar. Formarse detrás de quien ya está. Solo se permite una ficha por chat: juntar grabar y probar en un mismo guion.
- No editar un guion ya formado: hacer otro. Una ficha por chat. No usar `--foco` ni `--integracion`.
- Probar sobre una copia (`foto-arbol.sh`), no sobre el árbol que se está editando. La copia no lleva las carpetas de sonidos: sus 404 no son fallas.
- Las capturas de celular simulan la densidad: una orilla de 1.5 px sale de 1.
- Las hojas reducidas esconden defectos: ver cada captura completa.
- `armar.mjs` pide `esbuild` y esta carpeta no lo tiene: usar el enlace de abajo. `muestra/index.html` lo escribe `arma.mjs`; se edita `partes.html`.
- Sin Python en la PC. Nada de `git stash` a secas, `git add -A plantilla` ni `rm` con comodín.

## Comandos

Turno, desde `biblioteca-f-personajes` (en segundo plano; `--estado` enseña la fila):

    CARRIL=F node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "<marca>" "sh <guion.sh>"; echo SALIDA $?

Armar la portada tras cambiar `plantilla/pagina/*.js` (PowerShell, en `biblioteca-f-muestra`):

    cmd /c mklink /J node_modules ..\biblioteca-f\node_modules
    node plantilla/modelos/kit-instrumentos/fuentes/armar.mjs ../pagina
    node plantilla/modelos/kit-instrumentos/fuentes/armar.mjs --revisar ../pagina
    cmd /c rmdir node_modules
    node plantilla/muestra/fuentes/arma.mjs

Pruebas (con turno): `plantilla/muestra/pruebas/probar-escondidos.mjs <salida> [toques|salidas|temprano|lento|mide|tarde|tarjeta]`, `probar-dedo`, `probar-umbral`, `captura-muestra`. Guiones de copia y fotos: `archivo/F-guiones/` (copiarlos a la carpeta temporal). Puerto 8056.

Subir: commit con `[skip ci]` y `git push origin HEAD:diseno/muestra`. Sin main, sin forzar, sin PR.

## Leer primero

En `biblioteca-f-muestra`: 1. `CLAUDE.md` · 2. `docs/interfaz.md` · 3. `plantilla/muestra/LEER.md` · 4. `plantilla/laboratorio/umbral.js`. Y 5. `Documents\amoxtli-reunion\FABRICA.md`.
