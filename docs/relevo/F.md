# Relevo F: muestra, interfaz, laboratorio y personajes

27 dic 2026, noche. La historia completa está en `archivo/F.md` (no se lee al empezar).

## Dónde se trabaja

| Carpeta (`Documents\…`) | Rama | Último commit | Para qué |
|---|---|---|---|
| `biblioteca-f-interfaz` | `interfaz/ojos-y-manos` | `6687f274` | **La vigente**: las piezas de la interfaz única. Sale de `integracion/ronda-4` (`2f6bda97`) |
| `biblioteca-f-revision` | ninguna (commit `5c7525e5` de A) | — | Solo para mirar el microscopio de A. No se cambia nada ahí |
| `biblioteca-f-muestra` | `diseno/muestra` | `d08b75f7` | Muestra, portada 3D e interfaz |
| `biblioteca-f` | `diseno/pagina` | el de este archivo | Solo este relevo |
| `biblioteca-f-personajes` | `prototipos/f-personajes` | `69934f7f` | En pausa. Desde aquí se pide el turno |

Todo está subido. En `biblioteca-f` sale sin seguimiento `plantilla/interactivos/laboratorio-oscuro/`: **no agregarla**; es idéntica a la de `prototipos/f-laboratorio-oscuro` (`be29217c`).

## En curso (28 dic): revisar el microscopio de A como revisor externo

Commit `5c7525e5` de `motores/ojos-y-manos`. Solo se mira y se apunta. Entrega: `docs/revision-interfaz-microscopio.md` en `interfaz/ojos-y-manos` y las capturas en `amoxtli-reunion/ojos-y-manos/revision-microscopio/`. Modo noche: solo mi rama, nadie une a main.

**Hecho:** 203 fotos vistas una por una: 360, 433, 1366 y 1920 completos, y 433 en zurdo y con letra grande; también el foco del teclado a 433. Tabla subida con 27 fallas (2 graves). El número de cada fila es el de su captura. **Falta:** 433 con botones, con «Más contraste» y con «Menos movimiento»; hojas y pistas; foco y hojas a 360, 1366 y 1920; segunda pasada y reporte. Las pruebas corren solas en turnos cortos; las fotos quedan en el borrador `scratchpad/rev/` y las notas en `notas.md`. En zurdo, la laminilla y el interruptor van con la derecha por decisión de Gato (27 dic): no es falla.

## Después de la revisión (encargo del 28 dic): «Mi cuaderno» con la interfaz nueva

Rama `interfaz/ojos-y-manos`. Archivos: `plantilla/interactivos/kit/cuaderno.js` y `cuaderno.css` (A no los toca). **Borrador escrito en `biblioteca-f-interfaz`, sin probar y sin subir.** Reconoce la interfaz nueva por `[data-om]`. Falta: fotos de hoy en todas las piezas, probarlo y comparar.

1. Lo usan todas las piezas: el aspecto nuevo sale SOLO si la pieza usa ojos y manos. En las demás queda idéntico; se comprueba con capturas de antes y después.
2. Vidrio en Listo, Dibujar, Imprimir, Terminar clase, Deshacer, Empezar de nuevo, Volver y Guardar. Difuminados en los cambios de color. Títulos, letra y márgenes de Menú y Ajustes.
3. Sube desde la mesa y regresa a ella; con «Menos movimiento», difuminado.
4. No cambia lo que hace: guardar solo en el aparato, borrar con dos toques, imprimir y dibujar. Se queda «No escribas tu nombre».
5. Vistas: vacío, con páginas, dibujo y Terminar clase, en 360, 433, 1366 y 1920, con «Más contraste» y letra grande.
6. Sin acomodos nuevos: Diseño dibuja la pantalla completa y se ajusta después. Reporte con hoy y nuevo juntos.

## Terminado

- Muestra: portada 3D, tlacuache, «Cómo funciona» jugable, Laboratorio y «Para maestros». Sin «En camino»; la maqueta dice «Muy pronto».
- Vidrio de la probeta en la portada (`plantilla/pagina/graduacion.js`, `VIDRIO`).
- Interfaz 1.3.1 (`ce32eef1`): botón apagado con la luz del salón prendida, botón cargando y avisos. Todo en `luz.css`. Falta avisar el commit a C y E, que tienen el de la 1.3.0 (`9a8c5a6c`).
- `docs/interfaz.md`: la guía de diseño, única que manda.

**A medias:** la portada de Probeta. Gato aprobó la imagen el 27 dic; ya funciona en la muestra (`d08b75f7`) y **espero su respuesta al movimiento**: videos y capturas en `amoxtli-reunion/muestra-video/portada-probeta/`. Código: `plantilla/laboratorio/umbral-probeta.js`; se graba con `plantilla/laboratorio/tomas/graba-probeta-umbral.mjs` (lee la pieza de E de su commit `f71ead25`) y se revisa con `plantilla/muestra/pruebas/probar-umbral-probeta.mjs`. **Espero de otros:** el commit de D con la densidad real en el probador (opción de `arrancar()`, después de unir blanco frío).

**Interfaz única («Ojos y manos»), 27 dic:** Gato aprobó el diseño (`amoxtli-reunion/ojos-y-manos/LEEME.md`, secciones 4 y 5) y F fabricó sus piezas en `kit/ojos-y-manos.js` y `.css`, con las medidas de la Galería de Diseño de las 20:35. **Gato aprobó cómo se ven** las primeras (`cd74e269`). Coordinación revisó `1291ba78` y dijo que está lista para que A la coloque. Lo nuevo: Prácticas, Muestras, Ver por dentro, el contorno y las respuestas (`ojos-y-manos/piezas/con-diseno-2/`). Ejemplo: `kit/ejemplos/ojos-y-manos.html`. Prueba: `plantilla/interfaz/pruebas/probar-ojos-y-manos.mjs <carpeta> 360,433,1366,1920`. Uso: `docs/interfaz.md`, «La interfaz única». **No está en ninguna práctica:** la coloca el dueño de cada una. Lo que cada quien debe saber:

- La página enlaza `kit/ojos-y-manos.css` y **después** `interfaz/luz.css`.
- `manos()` dice verManos, zurdo, botones y luzSalon. Se guardan en `codice-manos`; esconder la mano o cambiarla de lado le toca a A.
- El lienzo del instrumento va sobre transparente (el velo de la frase queda detrás) y nada oscuro detrás de la letra. Con una hoja abierta, `U.nodo.dataset.hoja` avisa para correr el instrumento: es de A.
- Lo que da la pieza: la silueta de `U.contorno`, los puntos de `U.senala` y `U.cerca` (px de la pantalla; `mueve` cuando gira la cámara) y lo de adentro del instrumento. La cámara deja 10 px libres alrededor de la parte señalada: en el ejemplo, a 360, el tornillo chico queda en la orilla y se le corta el blanco.
- `muestras()` sustituyó a `muestra()`, y `practica()` da los pasos. `U.resultado` va después de contestar.
- «Más contraste» («Para proyector con la luz prendida») habla del salón de verdad, no del de la escena: sale apagado, y si el alumno ya lo tocó se queda como lo dejó. Por dentro sigue siendo `data-luz="prendida"` y `luzSalon`.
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
