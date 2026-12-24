# Relevo · carril A (23 dic 2026, ~19:20)

## Quién soy
- Chat A (motores y microscopio). Responder en español de México, conciso. Modelo Fable 5.2; cada commit termina con
  `Co-Authored-By: Claude Fable 5.2 <noreply@anthropic.com>`.
- **Carpeta de trabajo:** `C:/Users/Gato/Documents/biblioteca-maitl-2` · **rama:** `motores/microscopio-seis`
  (sale de `origin/integracion/ronda-2` + `motores/microscopio-pendientes`). Último commit: el de esta hoja (ver `git log -1`).
- Subido a GitHub hasta `93b0e4f1`. Lo de después (revólver, portada, «Sube la platina», esta hoja) está **solo en local**.
- Puertos de mis pruebas: 8061 (`probar-microscopio-seis`), 8062 (`probar-revolver-ocular`), 8001 (`captura-demo`), 8057, 8059.
- La carpeta principal `biblioteca-infografias` está en `motores/tlahcuilo-retoques` (congelada). No trabajar ahí.
  `css-prensa.txt` (sin seguimiento, ahí) nunca se agrega.

## Hecho (en orden)
1. `docs/receta-conectar-pieza.md` subida (primera versión en `motores/microscopio-pendientes` `90f00acc`; la de esta rama
   trae los ejemplos reales del microscopio).
2. Microscopio con los seis, primera parte (`6ff79484`, `93b0e4f1`): Ollin (mesa = `plantilla/datos-instrumentos/microscopio.json`;
   aumento, campo y contacto con la laminilla salen de Ollin; la mano escribe en `aOllin`), Tlamatini (`microscopio-demo/tlamatini.json`,
   misterio + 2 predicciones, Guíame de 17 pasos; en `?captura=`, `?incognita=1` y `?guia=enfocar` sigue el de siempre; `&misterio=1`
   lo fuerza en pruebas), Amatl («Al cuaderno», medición, 3 descubrimientos, botón de ícono `#b-cuaderno`).
   Prueba `probar-microscopio-seis.mjs`: 40 de 40 (ligera).
3. Pedidos de B (local, sin subir): portada sin «cebolla» con `?incognita=1`; «Sube la platina» se cumple a ≤ 0.24 mm del foco
   (`MICRO * 0.8`); revólver por el ocular: ver «A medias».
4. `moverPlatina`: si el control llega a su tope pide 1 µm más a Ollin para que avise `toca_laminilla` (lo cazó el reto
   «chocar con 40×» de `captura-demo`). **Sin volver a correr esa tanda después del arreglo.**

## A medias (lo primero que hay que cerrar)
- **Revólver que no gira con el dedo por el ocular (B).** Reproducido con toque real en 360, 390 y 412 dentro de un marco:
  la cámara se quedaba en el encuadre de los tornillos porque el paso cambió con el dedo puesto y `soltar` no llamaba `cambio()`.
  Arreglo aplicado en `demo.js`: `cambio()` en `soltar` y en `pointercancel`, más la red `asegurarGuiado()` (junto a `seguirMarco`).
  **La corrida con el arreglo final nunca corrió:** estuvo en la fila 9 min y solté la ficha para el relevo. Volver a correr.
- Corrida de GitHub #316/#317 de `motores/microscopio-seis`: sin leer. Se consulta sin `gh`:
  `curl -s "https://api.github.com/repos/codicevivomx/codicevivomx.github.io/actions/runs?per_page=6"`.

## Falta (en orden)
1. Cerrar el revólver: `PARTE=marco` en verde, luego la prueba completa; `SOLO=base,guia,revolver,prueba` de `captura-demo`
   (antes: 54 ok, 2 fallas, las dos por el reto del choque, ya corregido). Abrir las capturas a tamaño completo. Subir.
2. Pedidos de B «después de estrenar los motores» (detalle: `docs/carriles/B.md` § Pedidos, rama `unidades/lo-vivo-motores` `5824f162`):
   Caquiztli (eventos `unidad-lo-vivo-de-cerca/foto.enfoca`, `…/respuesta.bien` «pantalla · tocar», `…/pagina.guarda` «papel · golpe suave»;
   que el sonido obedezca solo al volumen de Ajustes, sin otro botón; corregir la receta: dice que el botón es de `kit/ajustes.js`),
   versión y registro de cambios de Maitl, Tlahcuilo y Caquiztli (modelo: `docs/ollin-cambios.md`), colores de Ajustes
   (`kit/ajustes-pantalla.css`) en variables (la paleta la da F). Nada empezado.
3. Seguir con los seis en el microscopio: pasos 6 a 10 de `docs/ollin-plan-balanza-microscopio.md` (cambian lo que ve el alumno:
   los aprueba Gato viéndolos) y la laminilla, el aceite y el papel como objetos de Maitl.
4. Carga paso 3: solo cuando Maitl 2 esté en main (no lo estaba a las 18:10).

## Mensajes pendientes, tal cual
- «A · URGENTE: docs/receta-conectar-pieza.md todavía no está en GitHub y frena a B, C y D. Súbela hoy, aunque sea corta: un ejemplo
  real por motor, qué datos declara la pieza, qué no debe programar y errores comunes. Después termina el microscopio como primera
  pieza con los seis: es la referencia para todas.» (receta: hecha; microscopio: primera parte)
- «Falla encontrada por B: en celular, mirando por el ocular, el revólver no gira con el dedo. Causa probable: lo tapa la tarjeta del
  paso. Compruébalo antes de arreglar. «Girar revólver» en Perillas sí funciona. 1. Arréglalo para que gire con el dedo a 360, 390 y
  412, con la guía abierta. Agrega una prueba con toque real que falle antes del arreglo y pase después. 2. La portada dice «cebolla»
  aun con ?incognita=1: quita el nombre. 3. La guía da por hecho «Sube la platina» a 7 mm del foco, pero el tornillo chico solo recorre
  0.3 mm. El paso debe cumplirse cuando ya se pueda terminar de enfocar con el chico. […] Termina primero lo que tengas a medias y luego
  haz esto antes de seguir conectando motores. Tienes permiso de subir a tu rama. Sin main, sin force, sin PR.»
- «A: 1. Sigue primero el revólver […]. 2. Caquiztli: sonidos propios para la unidad, y que el sonido obedezca solo al volumen de
  Ajustes, sin otro botón. 3. Versión y registro de cambios de Maitl, Tlahcuilo y Caquiztli, como lo pidió D. 4. Ajustes tiene café y
  crema: pon sus colores en variables. La paleta final la da F. […] Nadie rompe la forma de uso actual: la unidad de B debe seguir
  funcionando igual.»

## Decisiones vigentes
- Push solo a mis ramas; nunca main, force, PR ni merge. Congeladas: `motores/maitl-2`, `motores/tlahcuilo-retoques`,
  `motores/microscopio-unidad`. No subir a `integracion/ronda-2` (PR #102 abierto).
- No tocar: `kit/ollin/` (D), `kit/cuaderno.js` y `kit/guiame.js` (E), piezas y paquetes de C, `crearGiro` de `kit/gestos.js`.
- Mediciones pospuestas: anotar en `docs/medidas-pendientes.md` y reportar «rendimiento sin medir».
- Semáforo: todo lo que abra Chrome o Blender pasa por `turno.mjs`; turnos ≤ 10 min, solo lo que cambió; suites completas en GitHub.
  Si existe `C:/Users/Gato/Documents/pc-ocupada.txt`, nada pesado. No vaciar el semáforo ni cerrar procesos ajenos.
- Aprobado por Gato: tinta C, textos del modo incógnita, guía de 6 pasos, arreglo del aceite.
- Por aprobar (Gato): textos de `tlamatini.json`, «Al cuaderno», lugar del botón «Mi cuaderno», «observa la muestra» en la portada.
- Preguntar antes de borrar archivos. Repo público: sin nombres de la escuela ni de personas. Sin Python en esta PC (node y sed).

## Errores que ya costaron tiempo
- Editar fuentes con un turno formado o corriendo: el armado queda viejo y la suite no corre. Primero `npm run armar`, luego formar.
- La marca de `turno.mjs` debe reconocer el comando (p. ej. `"captura-demo"`, no un nombre inventado).
- `probar-kit.mjs` abre Chrome: no es «solo node».
- Medir la posición de una pieza con la cámara viajando da falsos: esperar `__demo.viajando() === false`.
- Saltar pasos con `__demo.irPaso` no reproduce fallas que dependen de un gesto real: usar el recorrido con el dedo.
- Reescribir en cada cuadro la platina de Ollin al ras del tope le borra `choca`: se manda solo si cambió.
- Los archivos tienen CRLF: editar con guiones de node que normalizan `\r\n` y lo regresan.
- El commit `6ff79484` dice «45 ok»: son 40.

## Comandos (desde `biblioteca-maitl-2`, con `MSYS_NO_PATHCONV=1` delante en Git Bash)
- `npm run armar && npm run lint && npm run tipos` · 1 min, sin turno.
- `node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "probar-revolver-ocular" "PARTE=marco node plantilla/modelos/microscopio/fuentes/probar-revolver-ocular.mjs"` · 2 min (sin `PARTE`: ~8 min).
- `node …/turno.mjs "probar-microscopio-seis" "node plantilla/modelos/microscopio/fuentes/probar-microscopio-seis.mjs"` · 1 min.
- `node …/turno.mjs "captura-demo" "SOLO=base,guia,revolver,prueba node plantilla/modelos/microscopio/fuentes/captura-demo.mjs <carpeta>"` · 4 min.
- `node …/turno.mjs "probar-enlace-unidad" "node plantilla/modelos/microscopio/fuentes/probar-enlace-unidad.mjs"` · ~1 min (comprueba «12 pasos» en la lista; no cambió).
- Sin turno: `node plantilla/modelos/kit-instrumentos/fuentes/probar-sin-reloj.mjs`, `probar-ollin-optica.mjs`, `revisar-duenos.mjs`.
- Capturas: `C:/Users/Gato/AppData/Local/Temp/carril-A/{microscopio-seis,revolver-ocular,seis-suite}`.

## Pedidos abiertos con otros chats
- A D: `probar-microscopio-seis.mjs`, `probar-revolver-ocular.mjs` y `probar-enlace-unidad.mjs` no están en `suites-cambiadas.mjs`.
- A B: avisar cuando el revólver esté subido; su suite (`probar-unidad.mjs`) usa el botón de Perillas como respaldo.
- A Gato: las aprobaciones de arriba. Escrito en `docs/carriles/A.md` (última sección; le falta lo de B).

## Qué leer y qué no
- Leer: esta hoja, `docs/lecciones.md`, `docs/receta-conectar-pieza.md`, la última sección de `docs/carriles/A.md`.
- No leer enteros: `microscopio-demo/demo.js` (2,300 líneas: buscar `aOllin`, `moverPlatina`, `asegurarGuiado`, `soltar`,
  `PASOS_TODOS`, `CON_MISTERIO`), `captura-demo.mjs` (1,300), `docs/carriles/*.md`, `docs/tlahcuilo.md`, `docs/motor.md`.

## Siguiente paso exacto
1. `git status` (debe estar limpio) y `npm run armar`.
2. Correr `PARTE=marco` de `probar-revolver-ocular.mjs`. Si «el revólver gira con el dedo» sigue MAL, abrir
   `carril-A/revolver-ocular/marco-390-antes-de-girar.png` y revisar en `demo.js` que `encuadrarPaso()` se llame tras `soltar`
   (el `cambio()` nuevo) y que `asegurarGuiado()` no salga antes por `aseguradoDe`.
3. En verde: prueba completa, `captura-demo` con `SOLO=base,guia,revolver,prueba`, `probar-microscopio-seis`, actualizar
   `docs/carriles/A.md` (respuesta a B) y `git push origin motores/microscopio-seis`.
