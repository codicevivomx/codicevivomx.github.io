# Bitácora de rendimiento · vuelo de «Día claro»

Guía: [guia-rendimiento-3d.md](guia-rendimiento-3d.md). Cada renglón nace de una medida; también lo que falló. **Cuidado con la PC:** aquí se mide con una RTX 3060 Ti, que no trabaja por mosaicos como la del celular. Sirve para comparar una manera contra otra en imagen y en saltos; los milisegundos que mandan son los de `autopsia.html` en el celular de Gato.

## Cómo se mide
| Qué | Con qué |
|---|---|
| Milisegundos por parte, en el aparato | `T/dia-claro/autopsia.html`, botón «Medir» |
| Salto puro | `captura.mjs <carpeta> saltos:390:780:alta` |
| Agua a la vista | `captura.mjs <carpeta> agua:390:780:alta` |

- **Tope de la pantalla:** la autopsia no muestra los cuadros. Dibuja varios seguidos y le pide un píxel a la tarjeta, que no contesta hasta terminarlos. Repite tres veces, toma la de en medio y mide el cuadro completo tres veces por segundo del vuelo, para que el calor no parezca ganancia.
- **Salto puro, más estricto que en la guía:** la guía compara t − 0.0001 con t + 0.0001 cada 0.25 s. Una sombra que se rehace en 17.53 se le escapa. Aquí, en cada cuadro del vuelo, se dibuja el mismo instante con las listas y sombras del cuadro anterior y con las nuevas, sin mover la cámara. Además separa cuánto saltó por listas y cuánto por sombras.

## Etapa 0 · qué dice el código, antes de medir
Contado con los datos del vuelo, sin tarjeta de video:

- **Lo que entra y sale cada segundo.** Se confirma la guía: en el 17 entran 35,412 triángulos y salen 15,854. Pero no es el peor: en el 18 se mueven 57,160; en el 20, 60,237. Del 12 al 19 lo que más entra y sale son **hojas** (hasta 16,400 por segundo); del 20 al 22, casas y bardas; en el 23 entra la escalinata completa (17,400).
- **Las sombras se rehacen mucho más de lo que se ve.** En los 27 segundos, la zona más cercana se rehace 332 veces, unas 12 por segundo, y en 66 de ellas cambia de tamaño. Las otras tres: 99, 75 y 14. Cada cambio de tamaño cambia de golpe lo borroso de la orilla.
- **Hojas:** en el segundo 14 son 37,900 de 59,800 triángulos, y todas pasan por recorte y transparencia por muestra.

- **La sombra no cuesta igual en todos lados.** La guía dice «hasta 36 lecturas por píxel». Ese es el peor caso. Por el código: donde el sol no pega, cero; al sol y sin nada que tape, solo la búsqueda (12 en deluxe, 8 en alta); completas (36 y 22), nada más donde algo tapa.
- **El mapa de sombra cercano va adelantado 0.3 s.** En el canal la cámara va a 33 m/s: son 10 m, y esa zona mide 13. Cada vez que se rehace, lo que está junto a la cámara cambia de zona. Es la causa más probable de los saltos fuera del segundo entero.

## Ciclos
| # | Truco | Hipótesis | Estado |
|---|---|---|---|
| 1 | 9 b · descartar caras de atrás en lo cerrado | Menos trabajo por triángulo | **Se tira sin programar.** Del 17 al 27 solo dan la espalda del 3 al 17 % de los triángulos, y los de lo cerrado ya quedan tapados por su propio frente. Además tules, varas y cortezas tienen el giro al revés: se borrarían |
| 2 | 9 a · de cerca a lejos y hojas al final, con sombreador propio | Lo tapado no se calcula; el de las hojas no carga con los demás materiales | **Funciona.** Alta, 5.3 → 4.9 ms (−8 %), con la imagen idéntica (0.00 %) |
| 3 | 14 · un solo paso para la escena y el hueco del agua | El celular deja de sacar y volver a meter las cuatro muestras de cada píxel | En la PC, 19.3 → 18.6 ms en siete segundos sumados (−4 %); cambia mucho 0.36 % de los píxeles en el peor (s 9). Falta el celular, que es donde debería notarse |
| 4 | 11 · sin agua a la vista, ni reflejo ni olas | Ahorro completo del reflejo | Escrito (`seco`, le pregunta a la tarjeta); falta medir |
| 5 | 5 y 15 · densidad y muestras | Deluxe dibuja más puntos que la pantalla | **Funciona.** Deluxe a 2 puntos por punto, 2 muestras y reescalado que no emborrona: 33.7 → 13.5 ms (−60 %, parejo en los seis segundos). Con lo medido en el celular daría entre 18 y 26 ms: el cálculo de Gato cuadra. Falta su celular |
| 6 | 17, 18 y 20 · cada pedacito cambia a su hora | El salto de un segundo se reparte en 0.5 s; depende solo del tiempo, así que de regreso es igual | **Funciona.** Lo que saltaba por la geometría queda en 0.15 % en el peor cuadro de ida. Lo que falta para llegar a 0.3 % es la sombra, que sola salta hasta 7 % |
| 7 | Propio · la zona de sombra la decide la cámara, no el mapa | Rehacer un mapa deja de cambiar la imagen | Baja el salto de la sombra de 7.1 a 0.9 % (ida) y 1.0 (regreso). No alcanza: 10 cuadros pasan de 0.3. Lo reemplaza la sombra horneada, donde lo ya calculado no se vuelve a calcular |
| 8 | Propio · las listas del segundo que sigue se arman de a poco | Sin tirón al cambiar de segundo | Prendido junto con el 6; el tirón solo se ve en el celular |
| 9 | Propio · sombra horneada en losas pegadas al suelo (`horno`) | Lo que no se mueve se calcula una vez: 4 lecturas en vez de 22 o 36, y se acaba el mapa que se rehace 12 veces por segundo | Alta, 9.5 → 8.0 ms (−16 %; −24 % en la plaza). El salto por sombra baja de 7 a 0.27 %. **La primera versión no entraba:** ver abajo |
| 10 | Propio · el agua mira el cielo en pocas direcciones y busca el reflejo una vez (`mar`) | El agua cuesta por puntos × muestras, no por sombra ni por fondo | Deluxe, 8.3 → 5.8 ms (−41 % en el lago). **La primera versión no entraba:** ver abajo |
| 11 | Propio · no leer lo que pesa cero en la mezcla de materiales (`lejos`) | Casi todo punto usa un material de los cuatro que se leen | Deluxe, 11.6 → 10.7 ms (−7 %), con la imagen idéntica (0.00 %) |
| 12 | Propio · al voltear, lo que se refleja entra y sale por pedacitos (`cuotas`) | El salto al voltear (3.6 % en el s 13.8) es el reflejo de los árboles, que se prende o se apaga completo según el tope de triángulos | **Funciona.** Volteando, 3.62 → 0.75 %. Lo que queda (tules en la orilla del cuadro, s 3.9) es otra cosa: la lista se recorta cada 3° y su margen es de 2.8° |
| 13 | Propio · las cuatro manchas grandes del muro en una sola textura, hecha al abrir (`piel`) | El material es lo que más cuesta en ciudad y plaza (38 ms en deluxe); un muro hace de 8 a 10 lecturas y cuatro son manchas de varios metros | En la PC −3 %; cambian un poco las manchas de los muros, no su aspecto. Prendido en la cuarta vuelta |
| 14 | Propio · primero se marca qué hoja queda al frente y solo esa se pinta (`previa`) | En el canal se pintan varias hojas una sobre otra, cada una con su luz y su sombra; marcar cuesta una lectura | En la PC −9 % en el s 5 y −6 % en alta s 9; en lo demás, igual. La imagen es idéntica. Prendido en la cuarta vuelta |
| 15 | Lecturas de lado más baratas en las manchas (`aniR`) | Deluxe lee hasta 8 veces cada textura vista de lado; las manchas de metros no lo necesitan | En la PC −4 % (−8 % en la plaza); imagen casi idéntica. Prendido en la cuarta vuelta |

## Lo que falló al mirar de cerca
Los números decían «cambia menos del 3 %». A tamaño completo, la primera versión sí se notaba:

- **Sombra horneada.** Entre las ramas se colaba luz que no existe: la sombra de un árbol salía calada y rizada (s 18), había manchas claras dentro de la sombra del templo (s 27) y las piedras que salen del muro perdían su sombra. Causa: se guardaba «llega el sol a lo que asoma atrás de la orilla», y lo de atrás era otra rama, no el suelo. Ahora solo cuenta lo que llega hasta el fondo, y se guarda a qué hondura está.
- **Agua del lago.** El agua lejana salía a cuadros junto a la isla. Causa: cada muestra buscaba el reflejo desde donde terminó la anterior. Ahora todas parten del mismo punto, y el cielo se mira en cinco direcciones, no en tres.
- **Tope de triángulos.** Hornear una losa grande de un jalón pasaba de 150,000 en el cuadro (hasta 175,751). Ahora se hornea por pedazos con lo que le sobra a la escena.

## Segunda vuelta (24 dic, 05:23)
Contra un mapa de sombra muy fino (4096), que hace de verdad. «Cambia mucho» es el % de puntos con más de 24 de 255 de diferencia:

| Segundo | Sombra de antes | Sombra horneada |
|---|---|---|
| 0 | 0.23 | 0.23 |
| 14 | 2.43 | 2.86 |
| 18 | 1.60 | 1.76 |
| 22 | 1.00 | 1.04 |
| 27 | 1.36 | 1.87 |

La horneada queda casi tan cerca de la verdad como la de antes; a cambio, la orilla sale un poco más suave. Ya no hay luz entre las ramas ni manchas.

- **Todo junto, deluxe:** 29.6 → 8.5 ms (−71 %). **Alta:** 9.0 → 7.3 (−20 %), sin contar el agua nueva.
- **Agua (`mar`):** lago −34 % en deluxe y −18 % en alta. Los cuadros del agua lejana desaparecieron.
- **Triángulos:** 148,228 en el peor cuadro de los tres niveles, 73 llamadas.
- **Salto puro:** ida 0.29 %; regreso 0.33 (dos cuadros); volteando 0.75 (cinco cuadros).
- **Ojo con la prueba de la guía (t ± 0.0001):** da hasta 3.1 % junto a los tules, pero eso es la cámara, que en ese instante avanza 6 mm. Por eso manda la otra, que no mueve la cámara.

## Tercera vuelta (24 dic, 06:28) · puntos 1 y 2, subidos para medir en el celular
- **Prueba del dibujante:** todo bien. Peor cuadro, 148,228 triángulos y 73 llamadas.
- **Salto puro, alta:** de ida 0.29 % en el peor cuadro, ninguno pasa de 0.3. De regreso pasan dos (0.35 y 0.32, s 19.9, por la sombra). Volteando pasan dos (0.35 en el s 19.1 y 0.31 en el 13.6).
- **El del s 19.1 no es de rendimiento:** al voltear falta un triángulo en un techo de paja. Los datos del vuelo no lo cuentan como visible desde ahí. Viene de antes.
- **Sombra en ligera, contra el mapa fino:** 3.06, 2.00 y 2.30 % (s 14, 18 y 27). Más suave que en alta, sin manchas ni luz falsa.
- **Peso:** 7.28 millones de bytes; el primer cuadro, 2.86 en alta.
- **Página y autopsia:** pasan completas a 390, 360 y 433 puntos de ancho; sin errores de la tarjeta.
- **Error mío en este turno:** la comparación «todo junto» salió con la versión vieja en los dos lados, así que no dice nada. Vale la de la segunda vuelta (deluxe −71 %, alta −20 %).

**Se notaba si se buscaba:** en el tercer cuerpo del templo (s 27), la sombra de algunas piedras salidas se rompía en puntitos. Corregido en la cuarta vuelta.

## Cuarta vuelta (24 dic, 06:45, 07:20 y 07:29) · subida
- **Todo junto, con `piel`, `previa` y `aniR`:** deluxe 29.6 → 7.1 ms (−76 %); alta 9.0 → 6.7 (−25 %). Es la medida buena de «todo junto».
- **Piedras del templo (s 27):** los puntitos eran la orilla entre dos zonas de sombra, que se escogía al azar. Ahora las zonas se funden y ya no salen.
- **Lo que falló, primera versión del fundido:** metió saltos (0.54 % de ida, 0.86 volteando). La zona de afuera entraba con su capa nueva de golpe.
- **Lo que falló, segunda versión:** 2.9 % en el s 18.57. Mientras una zona cambia de detalle, a su capa vieja ya no se le hornean pedazos; donde faltaban se colaba todo el sol.
- **Fundido más largo (0.75 s en vez de 0.5):** se tira. Las capas se quedan ocupadas más tiempo y la zona que sigue no alcanza a cambiar: de ida pasan 16 cuadros en vez de 6.
- **`autopsia.html?prueba=trucos`:** mide cada truco por separado. La prueba normal no cambia. En la PC solo se distinguen la sombra y el agua; los demás los decide el celular.
- **Salto puro, alta, versión que quedó:** de ida 0.25 % en el peor cuadro, ninguno pasa de 0.3. De regreso pasan dos (0.35 y 0.32, s 19.9, por la sombra). Volteando pasa uno (0.35, s 19.1: el triángulo que falta en un techo).
- **Se nota si se busca, solo en deluxe:** en el canal (s 14) hay una línea clara de un punto donde la pared se junta con el fondo bajo el agua. Detrás queda pintado el cielo y con 2 muestras se mezcla más. Corregida en la quinta vuelta.

## Quinta vuelta (24 dic, 07:43 y 07:56) · subida
- **Línea clara bajo el agua, deluxe (s 14):** ya no sale. Hipótesis: era cielo pintado detrás del agua que se mezclaba al promediar 2 muestras. Ahora, abajo del nivel del agua, se pinta el mismo lodo que usa el agua donde no hay fondo. Comprobado a tamaño ampliado contra la versión de antes. Quedan puntitos azules en esa orilla, igual que antes de los trucos: no los trajo este cambio.
- **`tras` (prendido):** la sombra horneada también cuenta lo que se veía en el segundo que se acaba de dejar. Hipótesis: al cruzar de un segundo a otro, las piedras que salían de la lista se borraban de la sombra de golpe.
- **Salto puro, peor cuadro (tope 0.3 %):**

| | Ligera | Alta antes | Alta ahora | Deluxe |
|---|---|---|---|---|
| De ida | 0.17 | 0.25 | 0.18 | 0.16 |
| De regreso | 0.16 | 0.35 | 0.16 | 0.17 |
| Volteando | 0.33 (2 cuadros) | 0.35 (1) | 0.35 (1) | 0.36 (2) |

- **Volteando sigue sin pasar.** En los tres niveles está el del s 19.1, el triángulo que falta en un techo de paja; se arregla en los datos del vuelo, no aquí. El otro cambia según el nivel: s 13.6 en ligera y s 19.0 en deluxe.
- **Prueba del dibujante:** todo bien; peor cuadro 148,228 triángulos y 74 llamadas, como antes.
- **No se midió otra vez el costo** con `tras`: la sombra se hornea con los mismos topes por cuadro. Falta el celular.
- **Pares a ciegas para Gato:** 12, alta y deluxe (s 0, 9, 14, 18, 22 y 27), en `D:\respaldo-amoxtli-G\pares-a-ciegas-fluidez\pares`. Son de la cuarta vuelta: la línea clara todavía sale en uno de los de deluxe, s 14.

## Sexta vuelta (24 dic, 09:03 a 09:24) · subida

- **Voltear ya pasa en los tres niveles.** Peor cuadro (tope 0.3 %): ligera 0.28, alta 0.28 y deluxe 0.25; antes 0.33, 0.35 y 0.36. De ida y de regreso quedó igual que en la quinta vuelta.
- **Hipótesis que se cumplió:** el recorrido se contó a unos cuantos ángulos y entre ellos se escapan triángulos. Ahora, al voltear, lo sólido dura un segundo más de cada lado; las hojas también, hasta el s 14. Desde el s 15, lo que se ve de frente solo dura más al irse.
- **Lo que falló en el camino:**

| Intento | Volteando (ligera / alta / deluxe) | Escena y reflejo (tope 140,000) |
|---|---|---|
| Todo dura más, también las hojas | 0.28 / 0.28 / 0.24 | 148,494: no cabe |
| Solo lo sólido | 0.32 / 0.26 / 0.25 | 144,000: no cabe |
| Lo sólido, y las hojas hasta el s 14 | 0.28 / 0.28 / 0.25 | 141,484: no cabe |
| Lo mismo, solo en lo que se ve de lado | 0.32 / 0.38 / 0.35 | 130,874 |
| Igual, y desde el s 15 solo al irse | 0.33 / 0.35 / 0.36 | 130,874 |
| **El que quedó** | **0.28 / 0.28 / 0.25** | **135,111** |

- **Lo que cuesta:** al voltear se dibujan más triángulos (en alta, volteando a brincos, de 119,778 a 129,551). De frente no cambia nada. Falta medirlo en el celular.
- **No se midió** el salto volteando de regreso: la prueba solo voltea de ida.
- **Defectos viejos que salieron al mirar los cuadros (s 0.5, volteando 14°, pantalla angosta):** una franja de unos 2° sin cerros ni casas, porque el conteo se hizo a 0, 28 y 55 grados y ahí no llegó ninguno; y una nube con un escalón de orillas rectas. No los trajeron los trucos: ya estaban.

## Séptima vuelta (24 dic, 09:27) · subida

- **La franja sin cerros ni casas ya no está.** Se contó otra vez lo que se ve, ahora también a ±14 y ±42 grados en vertical (`visto.py`), y se volvió a empacar el vuelo. Visto a 14° de cada lado, antes y ahora. Total de la página: 7.28 millones de bytes, igual que antes.
- **Salto puro, peor cuadro (tope 0.3 %):** de ida y de regreso, 0.19 o menos en los tres niveles. Volteando: alta 0.25, deluxe 0.26 y **ligera 0.37 en un cuadro (s 19.0): no pasa.** Son orillas de sombra que se corren menos de un punto (0.26 de los 0.37). Se subió así porque el hueco se veía durante segundos y esto es un solo cuadro.
- **Cupo:** 135,175 de 140,000; volteando a brincos, 129,079 triángulos en alta y 121,380 en deluxe.
- **Hipótesis equivocada:** creí que el escalón de la nube era el espejo del panorama, que en `comun.glsl` estaba al revés. Se corrigió la cuenta, pero la nube quedó igual: el escalón está pintado en el panorama (`cielo-a.webp`). Pendiente; se arregla volviendo a pintar ese cielo.
- **Pendiente también:** a −14° en el s 0.5 hay hojas sueltas en el aire, de un árbol lejano al que le falta el tronco.
- **`prueba-sombras.mjs`** había quedado vieja desde que entraron los trucos y fallaba al abrir; ya corre: 62 programas, todo bien.
