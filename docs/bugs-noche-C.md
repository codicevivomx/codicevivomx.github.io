# Caza de bugs · noche del 16 dic (carril C)

Piezas: mechero, separación, balanza, termómetro y dinamómetro, contra `docs/estandar-instrumentos.md` y el estándar de
realismo. **Estado** de cada hallazgo: `arreglado` (con prueba en la suite), `confirmado` (visto en el navegador, sin
arreglar) o `por lectura` (sale de leer el código; falta verlo en un cel). Los anchos en px son del lienzo del cel.

## Gravedad alta

| # | Pieza | Qué pasa | Pasos | Ancho | Estado |
|---|---|---|---|---|---|
| A1 | Separación | Tomar la cápsula del platillo con las pinzas no vacía el platillo: la balanza sigue marcando la cápsula «fantasma» y el paso «Cápsula fría al platillo» puede cumplirse solo. Además, soltarla en un lugar no válido la manda al tripié aunque venga del platillo o del azulejo. | Cápsula al platillo → acercar las pinzas → pellizcar y llevarla → soltar en la mesa | todos | por lectura (`separacion.js` 1163, 1214-1218, 1311, 1384) |
| A2 | Separación | La cámara viaja con el dedo puesto cuando el paso se cumple a medio gesto (en el mechero ya se evitó el 16 dic con `if (gesto) return`). | Guíame → «Abrir el gas»: al pasar de 60° la cámara se va mientras giras | todos | por lectura (`encuadrarPaso`) |
| A3 | Mechero | La llave del gas no sale de sus topes si se gira despacio: cada movimiento de menos de 3° se regresa al tope (`ponerLlave(v < 3 ? 0 : v > 87 ? 90 : v)`). Se siente como llave trabada. | Tomar la palanca cerrada y girarla muy despacio | todos | por lectura (`mechero.js` GIROS.gas) |
| A4 | Termómetro | Al soltar la llave del gas casi cerrada (menos de 8°) ya no hay flama pero la llave no vale 0: los pasos «Apagar» y «Sacar» no se cumplen, y tocarla para «terminar de cerrar» la abre a 90°. | Guíame hasta «Apagar» → cerrar la llave arrastrando y soltar en cuanto se apaga | todos | por lectura (`termometro.js` soltar no llama `asentarLlave`) |
| A5 | Dinamómetro | Reto 1 en cel: el aviso «¡Reto! …» (4.5 s) queda encima de la tuerca del cero y del tubo: no se pueden tocar hasta que se va. Es lo que truena el grupo `prueba` de la suite a 390 px (`pantalla("cero")` da null). | Ponte a prueba → contestar → empieza el reto 1 → tocar la tuerca del cero de inmediato | 390 (y 360/412 por revisar) | por lectura; el bisect lo confirma o lo corrige |

## Gravedad media

| # | Pieza | Qué pasa | Pasos | Ancho | Estado |
|---|---|---|---|---|---|
| M1 | Separación | La física corre solo cuando ya cargó el módulo del mechero (`fisica` dentro de `if (MQ)`): con red lenta nada se mueve al principio. | Abrir con red lenta y pesar de inmediato | todos | por lectura |
| M2 | Separación | `tTela`, `tBrinco`, `hirvio` y `E.brinco` no se reinician al reempezar. | Hervir hasta que brinque → «Empezar de nuevo» | todos | por lectura |
| M3 | Mechero | Con el cerillo afuera se anulan todos los controles (en separación solo el cerillo): no puedes abrir el gas con el cerillo en la mano si lo tomó otro dedo. | Sacar el cerillo y, sin soltarlo, girar la llave con otro dedo | cel | por lectura |
| M4 | Separación | La pesa de 10 g exige ±0.05 g (≈ ±2 px de dedo). | Paso de la pesa de 10 g | 360 | por lectura |
| M5 | Separación | La flecha queda sobre la cápsula caliente en los pasos de espera; con la cápsula rota mueren también gas y aire. | Guíame → «Enfriar»; romper la cápsula y querer apagar | todos | por lectura |
| M6 | Separación | No se puede volver a pellizcar sin levantar los dos dedos. | Pellizcar flojo → abrir y cerrar los dedos sin soltar | cel | por lectura |
| M7 | Balanza | Pasar de «Conocer» a «Guíame» en cel deja Conocer encendido y la tarjeta encogida (`empezarDe` apaga `E.conocer` sin avisar a la interfaz). | Conocer → Guíame | 390 | por lectura |
| M8 | Balanza | Si un reto se acaba por tiempo, las pesas ya no encajan en sus muescas en uso libre (`E.encaje` se queda en `false`). | Reto «moneda» → dejar correr el reloj → mover la pesa de 100 g | todos | por lectura |
| M9 | Termómetro | La columna cortada del reto «columna» se queda al terminar el reto: todas las lecturas libres salen con +4 °C. | Reto «columna» → terminar → medir libre | todos | por lectura |
| M10 | Balanza | Un toque en la base la guarda (traerla es un arrastre) y el siguiente toque en el brazo cuenta el error «mal cargada». | Estado inicial → tocar la base → tocar el brazo | todos | por lectura |
| M11 | Balanza | «Recargarse» se dispara con un dedo quieto 0.7 s en cualquier espacio libre (también el dedo ancla de un pellizco): rompe los retos que piden cero errores de cuidado. | Reto «moneda» → dejar un dedo quieto en el fondo 1 s | cel | por lectura |
| M12 | Balanza | La pesa de 10 g casi no se puede equilibrar desde «Ver todo» (ventana de ±1 a 2 px). El «ya casi» de hoy ayuda, no lo resuelve. | Guíame con la piedra en «Ver todo» | 360 | por lectura |
| M13 | Dinamómetro | La zona del gancho queda sobre la argolla del objeto colgado: al querer descolgarlo se jala el resorte y se sobrecarga (error contado). | Colgar el hierro → arrastrar desde la argolla hacia la mesa | cel | por lectura |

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

Pendiente de correr: los resultados se anotan aquí.
