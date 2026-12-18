# Caza de bugs · noche del 16 dic (carril C)

Piezas: mechero, separación, balanza, termómetro y dinamómetro, contra `docs/estandar-instrumentos.md` y el estándar de
realismo. **Estado** de cada hallazgo: `arreglado` (con prueba en la suite), `confirmado` (visto en el navegador, sin
arreglar) o `por lectura` (sale de leer el código; falta verlo en un cel). Los anchos en px son del lienzo del cel.

## Gravedad alta

| # | Pieza | Qué pasa | Pasos | Ancho | Estado |
|---|---|---|---|---|---|
| A1 | Separación | Tomar la cápsula del platillo con las pinzas no vacía el platillo: la balanza sigue marcando la cápsula «fantasma» y el paso «Cápsula fría al platillo» puede cumplirse solo. Además, soltarla en un lugar no válido la manda al tripié aunque venga del platillo o del azulejo. | Cápsula al platillo → acercar las pinzas → pellizcar y llevarla → soltar en la mesa | todos | **arreglado** (`a36788e`; prueba en `captura-gestos`, grupo `pinzas`) |
| A2 | Separación | La cámara viaja con el dedo puesto cuando el paso se cumple a medio gesto (en el mechero ya se evitó el 16 dic con `if (gesto) return`). | Guíame → «Abrir el gas»: al pasar de 60° la cámara se va mientras giras | todos | **arreglado** (`a36788e`, misma guarda que el mechero; sin prueba propia) |
| A3 | Mechero | La llave del gas no sale de sus topes si se gira despacio: cada movimiento de menos de 3° se regresa al tope (`ponerLlave(v < 3 ? 0 : v > 87 ? 90 : v)`). Se siente como llave trabada. | Tomar la palanca cerrada y girarla muy despacio | todos | **arreglado** (`a36788e`; prueba en `flama`: girada en pasos de 1.3° sale del tope) |
| A4 | Termómetro | Al soltar la llave del gas casi cerrada (menos de 8°) ya no hay flama pero la llave no vale 0: los pasos «Apagar» y «Sacar» no se cumplen, y tocarla para «terminar de cerrar» la abre a 90°. | Guíame hasta «Apagar» → cerrar la llave arrastrando y soltar en cuanto se apaga | todos | **arreglado** (`a36788e`; prueba en `toques`) |
| A5 | Dinamómetro | Reto 1 en cel: el aviso «¡Reto! …» (4.5 s) queda encima de la tuerca del cero y del tubo: no se pueden tocar hasta que se va. Es lo que truena el grupo `prueba` de la suite a 390 px (`pantalla("cero")` da null). | Ponte a prueba → contestar → empieza el reto 1 → tocar la tuerca del cero de inmediato | 390 (y 360/412 por revisar) | **arreglado** (`1dc64d1`; `prueba` 7 de 7), confirmado con la captura `cel-reto-1`: (el aviso ya no sale si la tarjeta del reto trae el texto); la suite lo verifica en `prueba` |

## Gravedad media

| # | Pieza | Qué pasa | Pasos | Ancho | Estado |
|---|---|---|---|---|---|
| M1 | Separación | La física corre solo cuando ya cargó el módulo del mechero (`fisica` dentro de `if (MQ)`): con red lenta nada se mueve al principio. | Abrir con red lenta y pesar de inmediato | todos | **arreglado** (`c48c9de`; la física corre aunque no haya cargado el mechero; sin prueba propia, suites verdes) |
| M2 | Separación | `tTela`, `tBrinco`, `hirvio` y `E.brinco` no se reinician al reempezar. | Hervir hasta que brinque → «Empezar de nuevo» | todos | **arreglado** (`c48c9de`; `empezarDe` reinicia `tBrinco`, `tTela`, `hirvio`, `tPesarCaliente` y `E.brinco`; sin prueba propia) |
| M3 | Mechero | Con el cerillo afuera se anulan todos los controles (en separación solo el cerillo): no puedes abrir el gas con el cerillo en la mano (A lo marcó grave: abres el gas, sacas el cerillo, no prende y ya no puedes cerrar el gas). | Abrir el gas → sacar el cerillo → querer cerrar la llave | todos | **arreglado** (`a36788e`; prueba en `flama`) |
| M4 | Separación | La pesa de 10 g exige ±0.05 g (≈ ±2 px de dedo). | Paso de la pesa de 10 g | 360 | **decisión: no se cambia** (mismo criterio que M12: frenar la pesa en el equilibrio revelaría la respuesta; Guíame acerca la vista) |
| M5 | Separación | La flecha queda sobre la cápsula caliente en los pasos de espera; con la cápsula rota mueren también gas y aire. | Guíame → «Enfriar»; romper la cápsula y querer apagar | todos | **arreglado** (`c48c9de`; sin flecha en esperar/hervir/secar/enfriar; gas y aire vivos con la cápsula rota; dos pruebas) |
| M6 | Separación | No se puede volver a pellizcar sin levantar los dos dedos. | Pellizcar flojo → abrir y cerrar los dedos sin soltar | cel | **no era falla** (el kit ya re-agarra sin levantar los dedos; prueba nueva «9a … el segundo cierre agarra firme», `c48c9de`) |
| M7 | Balanza | Pasar de «Conocer» a «Guíame» en cel deja Conocer encendido y la tarjeta encogida (`empezarDe` apaga `E.conocer` sin avisar a la interfaz). | Conocer → Guíame | 390 | **arreglado** (abrir Guíame cierra Conocer; commit de balanza) |
| M8 | Balanza | Si un reto se acaba por tiempo, las pesas ya no encajan en sus muescas en uso libre (`E.encaje` se queda en `false`). | Reto «moneda» → dejar correr el reloj → mover la pesa de 100 g | todos | **arreglado** (`1bb9e6c`; al ocultarse el reloj del reto vuelve el encaje) |
| M9 | Termómetro | La columna cortada del reto «columna» se queda al terminar el reto: todas las lecturas libres salen con +4 °C. | Reto «columna» → terminar → medir libre | todos | arreglado en el código (`a36788e`, sin prueba propia) |
| M10 | Balanza | Un toque en la base la guarda (traerla es un arrastre) y el siguiente toque en el brazo cuenta el error «mal cargada». | Estado inicial → tocar la base → tocar el brazo | todos | **arreglado** (`818d752`, pedido de Gato: un toque en la base ya no la guarda; se guarda arrastrándola de la base hasta su lugar, y si se suelta a medio camino regresa a la mesa; pruebas en `errores` y Guíame) |
| M11 | Balanza | «Recargarse» se dispara con un dedo quieto 0.7 s en cualquier espacio libre (también el dedo ancla de un pellizco): rompe los retos que piden cero errores de cuidado. | Reto «moneda» → dejar un dedo quieto en el fondo 1 s | cel | **arreglado** (un segundo dedo cancela el «recargarse»; prueba «un pellizco (dos dedos) no cuenta…»; commit de balanza) |
| M12 | Balanza | La pesa de 10 g casi no se puede equilibrar desde «Ver todo» (ventana de ±1 a 2 px). El «ya casi» de hoy ayuda, no lo resuelve. | Guíame con la piedra en «Ver todo» | 360 | **decisión: no se cambia** (frenarla en el equilibrio revelaría la respuesta; hay «ya casi» y Guíame acerca a «brazos») |
| M13 | Dinamómetro | La zona del gancho queda sobre la argolla del objeto colgado: al querer descolgarlo se jala el resorte y se sobrecarga (error contado). | Colgar el hierro → arrastrar desde la argolla hacia la mesa | cel | **arreglado** (`4de0396`; hacia un lado o arriba descuelga, hacia abajo jala; prueba en `toques`) |
## Gravedad baja

- **Mechero/separación:** tocar el tubo teletransporta el cerillo a la boca; tocar la caja mientras cae el cerillo prende otro sin raspar (`quemador.js` 240-244).
- **Mechero:** `encendidoAntes` y `gasMax` no se reinician al reempezar; el tubo de ensayo de la práctica 3 no tiene zona de agarre; `responder()` no llama `tocoAlgo()` (sale el error «solo» mientras se contesta); el texto dice que el cerillo «dura 8 s» y `VIDA_CERILLO` vale 18 (**verificar** cuál es el bueno); `pointercancel` no asienta la llave.
- **Mechero/separación/las cinco:** el segundo dedo no suelta el control tomado; ninguna de balanza, termómetro y dinamómetro usa `kit/dedos.js` (estándar §12).
- **Termómetro (gestos que no harías así, estándar §2-§3):** sujetar cicla estuche → pinza → mano por toque; el agua se sirve de 50 mL por toque; un toque raspa el cerillo, abre el gas un cuarto de vuelta y pasa el collarín 0 ↔ 60. Los textos del JSON lo piden así: cambiarlo es rediseño (decide Gato).
- **Termómetro:** en el paso «Revisar» la ficha se abre y se cierra casi al instante (dudoso, ver en cel); la ventana del paso «Bajar» mide 7-15 px en la vista lejana.
- **Balanza:** guarda muerta en `guiaDelPaso` (`pide` nunca existe); `pointercancel` deja la pesa entre muescas; los arrastres que empiezan en la base o el brazo se tragan; la perilla del cero no da pista al toque y un deslizamiento recto no hace nada.
- **Dinamómetro:** en la lupa, arrastrar a la derecha baja el valor y la flecha derecha lo sube (signo cruzado); un toque regresa a la mesa el objeto colgado, sin gesto.

## Sonidos que no son suyos (prestados de otro objeto)

| Pieza | Dónde | Suena | Debería |
|---|---|---|---|
| Mechero | sacar el cerillo | cerillo encendiéndose | caja de cerillos (**arreglado hoy**, respaldo `trinquete` hasta tener archivo) |
| Mechero | tope de la llave | interruptor (cambio de laminilla) | tope de la llave (**arreglado hoy**, respaldo `tope`) |
| Mechero | manguera, cápsula, tubo de ensayo | vidrio | hule / porcelana (falta archivo) |
| Mechero | sonda | interruptor | propio (falta archivo) |
| Mechero | «Prepárate» | interruptor | sin sonido o propio |
| Separación | llegar piseta, probeta y vasos | vidrio genérico | plástico (piseta) y vidrio propio |
| Separación | tela de alambre | pinza | metal propio |
| Separación | chisporroteo y rotura | crujido | propios |
| Dinamómetro | dejar hierro o madera en la mesa | vidrio | metal / madera |
| Dinamómetro | tuerca del cero y enganchar | trinquete | propios (no tiene `declararSonidos`) |
| Dinamómetro | acierto / soltar el jalón | revolver | propios |
| Balanza | pesa en muesca / muestra / recipiente / tope del fiel / base | revolver / interruptor / vidrio / pinza / interruptor | propios (declarados, sin archivo); frotar con el paño no suena |
| Termómetro | fin de cualquier traslado y paralaje | pinza | propios; «Esperar 1 min» suena a interruptor |

Los que dicen «falta archivo» necesitan grabación o síntesis nueva: no los cambié (sería inventar sonidos sin que Gato los oiga).

## Mono de A (≥ 20 semillas por pieza)

1000 eventos por pieza y semilla, 360 × 640 @3; una semilla en las cinco piezas tarda ≈ 9 min (tandas de 3 semillas).

| Semilla | Mechero | Balanza | Separación | Termómetro | Dinamómetro |
|---|---|---|---|---|---|
| 1 | FALLA → arreglado | FALLA → arreglado | ok | ok | ok |
| 2 | `[inservible]` con «Prepárate» abierto (MO4) | lectura de cerca (MO3) | `[inservible]` (MO5) | lectura de cerca (MO3) | ok |
| 3 | ok | ok | `[inservible]` (MO5) | ok | ok |
| 4 | ok | lectura de cerca (MO3) | ok | ok | ok |
| 5 | MO4 | ok | cámara bajo la mesa (MO2) + MO5 | ok | ok |
| 6 | cámara bajo la mesa (MO2) | ok | ok | lectura de cerca (MO3) | ok |
| 7 | ok | ok | ok | ok | ok |
| 8 | ok | ok | ok | ok | ok |
| 9 | ok | MO3 | ok | ok | ok |
| 10 | MO4 (el punto «libre» cae en la tarjeta de Guíame) | MO3 | ok | ok | ok |
| 11 | ok | ok | ok | ok | ok |
| 12 | MO4 (tarjeta de Guíame) | ok | ok | ok | ok |
| 13 | ok | MO3 | ok | ok | ok |
| 14 | ok | ok | ok | MO5 | MO5 |
| 15 | ok | MO3 | ok | ok | ok |
| 16 | ok | ok | MO4 (el punto «libre» cae en la lista de pasos) | ok | ok |
| 17 | ok | ok | ok | ok | ok |
| 18 | ok | ok | ok | ok | MO7 |
| 19 | ok | ok | MO4 (lista de pasos) | MO3 | ok |
| 20 | MO6 | ok | ok | ok | ok |

**Total:** 20 semillas × 5 piezas = 100 corridas de 1000 eventos. Fallas reales encontradas y arregladas: MO1 (paneles encimados, mechero) y MO2 (cámara bajo la mesa, las cinco piezas). Lo demás: MO3, MO4 y MO5 son del mono (revisión final); MO6 es del kit (pedido a A); MO7 no se reproduce.

Con el tope de cámara: mechero semilla 6 y separación semilla 2 pasan (antes fallaban).

Hallazgos del mono:

- **MO1 (M, mechero, 360 px, confirmado):** «Prepárate» y «Controles alternativos» se abrían a la vez, uno encima del otro, y tapaban todo el lienzo. Pasos: abrir «Prepárate» → abrir «Controles alternativos». Al repetir la semilla salió la misma clase de falla con «Prepárate» encima de la tarjeta de Conocer. Arreglo: un panel a la vez («Prepárate», «Controles alternativos» y Conocer; el Guíame no reabre «Prepárate» con otro abierto); dos pruebas en `extras`.
- **MO2 (M, balanza, mechero y separación, 360 px, confirmado):** en Conocer (ficha «Platillo»), girando con dos dedos, la cámara bajó de la mesa (y = −0.004 m) y se veía el modelo por debajo. Arreglo: la cámara nunca baja de 1 cm sobre la mesa, en las cinco piezas (en mechero y separación salió con las semillas 5 y 6, hasta y = −0.128 m tras gestos de 2 y 3 dedos); en la balanza verificado con la misma semilla.
- **MO3 (sin arreglo, probable falso positivo):** al final de la semilla 1 la balanza quedó en la lectura de cerca («Leer los brazos»), que ocupa toda la pantalla, y el mono no encontró lienzo libre. Es el diseño (tiene «Volver a la balanza»); lo marco para que A decida si el mono debe cerrar ese modo antes de revisar.
- **MO3 también en el termómetro** (semilla 2): termina en la lectura de cerca a pantalla completa.
- **MO4 (mechero, probable falso positivo del mono):** con «Prepárate» abierto (solo), el punto «libre» que elige el mono cae sobre la lista; el panel se cierra tocando su chip.
- **MO5 (separación, termómetro y dinamómetro: falso positivo del mono, por lectura del mono):** **Causa:** `__mono.retrato()` compara solo `cam()` (posición redondeada a 5 decimales). Con la cámara en vertical sobre la mesa (separación semilla 5: 0.18, 0.81, −0.03; dinamómetro semilla 14: −0.01, 1.04, 0.03), girar con un arrastre horizontal cambia el azimut y la vista sí gira, pero la posición se mueve menos de 1e-5 (radio r·sen φ con φ ≈ 0) y el mono cree que no se movió. **Pedido a A:** que `retrato()` incluya hacia dónde mira la cámara (cuaternión o azimut). Lo de abajo es el camino que seguí: con el lienzo libre y sin paneles, ningún arrastre gira la cámara al final de las semillas 2 y 3 (14 intentos). Descartados: el gesto de la página (`gesto: null`) y los controles de órbita (activos, 0 punteros, estado −1). Con el tope de cámara la semilla 2 ya pasa; la 5 sigue. En las dos corridas de la semilla 5 la cámara quedó en la misma pose (0.18, 0.81, −0.03), que apunta al rescate de `kit/camara.js` (`revisar` → `dentro()/pegada()` → `volver()`): si el arrastre de prueba termina pegado a una pieza alta (el soporte universal), la regresa a la misma pose y el mono ve «nada se movió». **Para A** (el kit es suyo): reproducir con `PIEZAS=separacion SEMILLA=5 MONO=1000` y contar `camaraKit().rescates` antes y después de la revisión final.
- **MO6 (B, kit, mechero semilla 20):** un pellizco con un dedo en el encabezado (sobre el lienzo, donde `touch-action` no es `none`) agrandó la página entera (zoom × 1.09). **Pedido a A:** `touch-action: none` (o `pan-y`) en la barra de arriba de `kit/demo.css`, o `user-scalable=no` si Gato lo acepta. Al repetir la semilla no salió el zoom (depende del tiempo).
- **MO7 (en estudio, dinamómetro semilla 18):** al final, un toque en el centro del lienzo libre (modo Conocer, sin paneles) no produjo ningún `pointerdown`, y los arrastres tampoco. Justo antes hubo un toque cancelado (`touchCancel`) a medias: puede ser del emulador táctil de Chrome y no de la pieza. Repetida la misma semilla: **TODO BIEN** (no se reproduce: lo más probable es el emulador o el tiempo, no la pieza).
- **Nota (navegador, no de la pieza):** el pellizco del mono agranda la página entera (zoom del navegador) varias veces por pieza, y un deslizamiento desde la orilla regresa a la página anterior.

## De la revisión de A a mi código (`docs/revision-C-por-A.md` en `origin/demo/microscopio`)

Arreglados esta noche, cada uno con su prueba: **#1** (cerillo afuera: los demás controles responden, `a36788e`),
**#4** (`reiniciar()` del cerillo), **#2** y **#3** (el raspón). Estado de estos tres últimos: ver la tabla de suites
en `docs/carriles/C.md`: los tres en `de43efd`, con prueba en el grupo `prende` (15 ok).

Para después (media y baja; el número es el de A):

- **#10 (M)** Dos manos cargan y alisan el `.glb` dos veces en el hilo principal a los 800 ms: medir `alisar()` en un cel lento y, si pasa de ~30 ms, compartir la geometría o alisar al exportar.
- **#15 (M, por ver en pantalla)** `matD` (estilos con `solido`) escribe profundidad también donde la mano ya se desvaneció: puede recortar la otra mano, las chispas o un rótulo con una orilla invisible. Mirar las dos manos cruzadas en `manos/variantes.html`; si se nota, `discard` con alfa casi cero.
- **#5** `CER.lado` solo se actualiza al tomar el cerillo: al girar la vista al otro lado de la caja se dibuja contra la cara que ya no se ve (solo visual).
- **#6** `MQ.cayendo()` sin `?.` en separación y mechero. **#7** `empezarCerillo` usa `CER.cab0` sin revisar que `iniciar()` ya corrió. **#8** `qCerillo(p)` recibe un argumento que no usa.
- **#9** Probeta: confirmar que `pointercancel` también deja los controles apagados con la lectura de cerca abierta.
- **#11** Basura por cuadro en `pasoCerillo` (1 `Quaternion` y 3-4 `Vector3` nuevos mientras la caja está en alto). **#14** `classList.toggle("raspando")` en cada cuadro.
- **#12** `DEMOS_HECHOS` crece sin tope (separación). **#13** `crearCerillo` y `crearManos` no tienen `quitar()`.
- **#16** `alisar()` supone geometría con índice y promedia por índice, no por posición (posible línea fina en costuras de UV).
- **#17** Segundo dedo durante el raspado: `cancelar()` no llama `soltarRaspar()` (sin aviso ni registro en `?trazos=1`). **#18** «Raspar un cerillo» de alternativos en separación se salta `puede`. **#19** Vacunas: `acomodarMesa` se reprograma cada 150 ms aunque la página esté oculta.

## Zoom de la página en probeta y vacunas (bug 3 de A) · 17 dic

Repetido con el mono de A más un diagnóstico que imprime qué hay bajo cada dedo y su `touch-action`.

- **Probeta** (`PIEZAS=probeta PANTALLA=412x915 SEMILLA=7 MONO=1000`): se repite exacto (evento 199, × 2.73). El gesto
  anterior (e181–188) ya hizo zoom con el panel «Leer de cerca» (`#ocular`) abierto, y el pellizco 199 empieza sobre ese
  panel. El fondo del panel es del kit (`.ocular`, `touch-action: auto`); el lienzo 3D sí tiene `none`. El mono decide
  «todos los dedos sobre el lienzo» **después** del gesto, cuando el panel ya se cerró: la falla está mal atribuida.
  **No es de la pieza.** Para A: (1) en el mono, guardar `__mono.en()` al bajar los dedos, no al terminar; (2) si se
  quiere que ningún pellizco agrande la página en los paneles de pantalla completa, `.ocular { touch-action: pan-y }`
  en `kit/demo.css` (es del kit; ojo: también quita el zoom de accesibilidad en ese panel).
- **Vacunas** (semilla 3 a 412 px, evento 543; semilla 4 en pc, evento 223): se repiten los dos. Vacunas no tiene 3D:
  `M.lienzoEl()` cae al canvas visible más grande, que es `canvas#patio`, un dibujo fijo (`role="img"`) dentro de la mesa
  que se desplaza. Pellizcar ahí agranda la página igual que pellizcar el texto de al lado; la foto del microscopio
  (que sí se pellizca) ya tiene `touch-action: none`. **No es de la pieza:** el mono no debería contar como «lienzo 3D»
  un canvas cuando la pieza no tiene `#lienzo`. Semilla 4 en pc dio además «el navegador dejó de aceptar toques»
  (evento 664), sin investigar (en la ronda de A no salió).
