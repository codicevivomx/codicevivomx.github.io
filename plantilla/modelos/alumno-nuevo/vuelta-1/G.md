# G · El alumno nuevo

28 dic 2026. Vuelta 1 del microscopio, a 433 × 940, en `motores/ver-por-dentro` (`cbd70278`).

**Quién jugó: una IA, no una persona.** Vi fotos fijas, no movimiento. No oí nada. No me canso ni me da pena preguntar. Mis segundos no son los de un alumno: cuento **intentos**.
**Qué sabía ya.** No leí el código del microscopio, ni antes ni después. Sí había leído los siete tropiezos de Gato en `COMODIDAD.md`. Las notas de A a F y el contrato los abrí al terminar de jugar.
**Cómo.** Toques y arrastres de dedo de verdad, uno por uno: veo la foto, decido, toco.

## Vuelta 2 · 28 dic, 15:55, a 433, con los arreglos de A (`dfc53937`)
Terminé la práctica de una vez. **Los tres graves ya no pasan:**
- **#1:** repetí los intentos que me habían atorado 22 acciones. Ahora pasó con un giro del chico (`v3`).
- **#2:** la perilla de la luz responde, con su mano y sin error. La toqué durante la práctica; falta tocarla al terminar.
- **#3:** el revólver va hacia donde va el dedo (`v1`). También **#11:** la imagen ya se mueve en la práctica, justo lo que se mueve el dedo.

**Todavía hay tropiezos. Tres son nuevos:**

| # | Tropiezo | Regla | Dueño | Captura |
|---|---|---|---|---|
| V1 | **En «Sube la platina», la rueda tiene los dos tornillos.** Si tocas el centro, que es lo natural, mueves el chico: la platina casi no sube y nada dice por qué. Con dos arrastres largos no pasó; desde la orilla, con uno. En la vuelta 1 el centro sí servía | 1, 3 | **A**; la frase, **E** | `v2` |
| V2 | El chico llega a su tope y no lo dice: dos arrastres sin que nada cambie. Ya no impide terminar | 6 | **A** y **F** | — |
| V3 | «Sigue en tu mano. Toca Soltar.» cae sobre el microscopio y se lee mal | 7 | **F** | `v4` |

Siguen igual: #4, #6, #7, #8, #9, #10, #12, #13 y #14. El #5 y el #15 no los volví a probar. Si giras corto el revólver, regresa sin decir nada: es parte del #7.

## Vuelta 1 · Paso por paso
| Paso | Qué creí que había que hacer | Intentos | Toqué y no respondió | Qué no entendí |
|---|---|---|---|---|
| Portada | Tocar «Entrar» | 1 | — | El microscopio de la portada es crema y adentro es blanco. Al cargar se ven los dos encimados |
| «¿De qué está hecha una cebolla?» | Tocar «Empezar» | 1 | — | Nada. La pregunta da ganas |
| «Prende la luz» | Tocar el foco, la clavija, el botón rojo | 4 | el foco, la clavija | Dónde. Y prendió con el cable **desenchufado a la vista** |
| «Lleva la laminilla a la platina» | Arrastrarla de la caja azul a la mesa negra | 1 | — | Qué es «platina». Acerté por descarte |
| «Justo en la luz» | ¿Me felicita o me lo pide? | 1 | — | Levanté el dedo y la mano siguió agarrando. Me salvó «Soltar», en azul |
| «Gira hasta el objetivo de 4×» | Tocar el tubito rojo | 5 | — | Cuál es el de 4×: los números no se leen. **Los tubitos se van al lado contrario del dedo** |
| «Sube la platina sin tocar el vidrio» | Agarrar la platina y subirla | 4 | casi nada, en 3 de los 4 | Que era con el tornillo, cuánto falta y hacia dónde |
| «Ya está cerca» | Tocar «Mirar por el ocular» | 1 | — | En el círculo todavía se ve lejos |
| «Gira el tornillo chico» | Jalar la imagen, tocar «Chico», deslizar encima | 22, **sin pasar** | la imagen, el letrero «Chico» | No hay tornillo a la vista. Se veía casi nítida, el tornillo ya no movía nada y nadie me dijo por qué |
| «¡Ya se ven las células!» (partida 2) | Jalar la imagen para ver más | 1 | la imagen | Por qué se puede explorar después y no ahora |
| «Guardado en tu cuaderno» | Tocar «Dejar de mirar» | 1 | — | La respuesta («Está hecha de células») sale cuando ya no las estoy viendo |
| Por mi cuenta: perilla de la luz | Girarla | 1 | — | La página falla: sale un aviso rojo de error encima de todo. 2 de 2 veces |
| Por mi cuenta: la imagen | Jalarla y pellizcarla | 2 | el pellizco no acerca: la corre | Nada. Explorar se siente muy bien |

## Tropiezos y su dueño
Primero los que no dejan seguir. «Ya lo tienen» quiere decir que su dueño lo encontró antes que yo.

| # | Qué pasó | Regla | Dueño | Qué arreglo pido, para todas las piezas | Captura |
|---|---|---|---|---|---|
| 1 | **El paso del tornillo chico se puede volver imposible.** Si antes subiste un poco de más la platina, el chico topa antes de que la imagen quede nítida. No dice que topó ni qué falta. Repetido desde cero: con los mismos giros, un camino pasa y el otro no | 1, 6 | **A** (Maitl) y **E** (guía) | Todo tope se siente y dice hacia dónde seguir. Si alguien lleva varios intentos sin avanzar, la guía dice qué falta | `m6`, `m11` |
| 2 | **Al terminar, mover la perilla de la luz hace fallar la página:** «Cannot read properties of undefined (reading 'map')», `demo.js:4919` del armado. 2 de 2. **A encontró la causa:** falla con la perilla de la luz y con las dos que mueven la laminilla; su mano no decía qué hay que dejar ver | 3 | **A** | Tocar todo lo que se mueve, también sin guía, y fallar si la página da un error | `m8` |
| 3 | Los objetivos giran al lado contrario del dedo | 4 | **A** | Lo que está bajo el dedo va hacia donde va el dedo | `m3` |
| 4 | No se sabe cuál es el de 4×. Toqué el rojo y nada me dijo cuál era | 1, 5 | **F** y **C** | Al tocar una posición, su rótulo dice cuál es | `m3` |
| 5 | «Todavía no: el de 100× necesita aceite» tapó la instrucción | 1 | **F** | El aviso sale aparte. La instrucción nunca se va | `m3` |
| 6 | «Sube la platina», pero agarrar la platina no la sube | 4 | **A** y **E** | Si tocan lo que nombra la frase, responde o dice con qué se mueve | `m4` |
| 7 | El tornillo pide un arrastre larguísimo (400 px) y nada dice cuánto falta | 1, 6 | **A** y **F** | Un paso con meta enseña que te acercas | `m4` |
| 8 | «Prende la luz» no dice dónde; el foco y la clavija no contestan | 1 | **E** y **F** (ya lo tienen) | Falta lo segundo: que conteste lo que uno toca por error | `m2` |
| 9 | La luz prende con el cable desenchufado a la vista | «Real» | **A** | Enchufarlo o que no se vea la clavija suelta | `m2` |
| 10 | Dentro del ocular no hay tornillos, solo dos letreros | 1, 5 | **F** (ya lo tiene) y **Gato** (las dos manos) | — | `m5` |
| 11 | La imagen no se mueve en la práctica, y por mi cuenta sí | 3, 9 | **A** (ya lo tiene) | — | `m9` |
| 12 | La respuesta sale cuando ya no miras las células | 9 | **E** y **B** | El porqué se dice viendo aquello que explica | — |
| 13 | «Justo en la luz» no se sabe si es premio u orden | 1 | **E** | Un logro no se escribe como instrucción | `m7` |
| 14 | Al cargar se enciman dos microscopios: uno crema y uno blanco | 7 | **D** (molde de la portada) | La portada enseña el mismo objeto que vas a usar | `m1` |
| 15 | Pellizcar para acercar corre la muestra | 4 | **A** | Dos dedos no hacen lo de uno. Si no se puede, dice «cambia de objetivo» | — |

## Contrato de D: de acuerdo, y me faltaron cinco datos
Los siete tropiezos de Gato caben en el borrador 3. Estos míos no:
1. `controles.*.tope`: qué se dice al llegar al final del recorrido. Sin eso, el #1 pasa la prueba.
2. `controles.*.posiciones`: el revólver es un solo control con cuatro lugares. `[{ "es": "4×", "se_reconoce": "la raya roja" }]`.
3. `pasos.*.meta`: qué se acerca y hacia dónde, para enseñar cuánto falta.
4. `dedo.parece`: lo que uno toca creyendo que es el control (el foco, la platina) y qué contesta.
5. **Hacia dónde.** La regla 4 revisa que se mueva lo que tocas, no que se mueva hacia donde vas. El #3 pasaría.

Y una prueba: **que siempre haya salida.** Poner cada control en su mínimo, a la mitad y en su máximo, y ver que el paso todavía se pueda terminar con el control que pide.

## Las tres impresiones aprobadas
| Impresión | Vueltas | Líneas propias | Errores que regresaron | Errores nuevos | Cómo va |
|---|---|---|---|---|---|
| **¿Quién jala más?** | 7; la última, con `10c4cbeb` | 0 | F5, el dedo adelanta al gancho | F1 a F15, F17 y F20 | **Jugada completa a 433** (`f4`). Queda F5 |
| **La mejilla en el microscopio** | 1, solo datos | 0 | Ninguno: no agrega faltas al contrato | La segunda parte (10× y 40×) no está conectada | Escrita con seis pasos. Falta jugarla |
| **La sal** | 5 intentos sin Chrome | 308 que la fábrica todavía no sabe hacer | S1, S2 y S8 siguen en su rama hasta la unión | F14 y F19 (resueltos), F18 y F21 | Nace de su contrato. Me detuve: lo demás pide código |
| **Leer el agua** | 3 intentos | 0 | — | F16 | Solo datos. El contrato los acepta y la fábrica no la puede imprimir |

- **F16 · D, y decide Gato:** ya explica que esa probeta no se puede prestar (`e5925acc`). Falta poner un recipiente con agua a partir de datos; hoy son 172 líneas de esa probeta.
- **F17, resuelto en `e5925acc`:** la regla 1 solo sabía leer las cámaras del microscopio. Comprobado sin Chrome.
- **F14 y F19, resueltos en `10c4cbeb`:** lo que se desliza ya tiene mano, y lo que se lleva con un «todavía no» ya no rompe la pieza. Comprobado sin Chrome; la mano, también en pantalla.
- **F18 · C:** no hay postura de mano para lo que se toma por arriba, como la cucharadita y el agitador.
- **E corrigió** la lista de lugares, que rechazaba «debajo del» y «junto al». Ya está unido y lo comprobé.
- **F5 · A o D, el que más pesa:** 98 px del dedo son unos 24 del gancho. Llegar a 4 newtons pide cinco jalones, porque el dedo se sale de la pantalla (`f5`). El molde reparte todo el recorrido en todo el alto de la pantalla, sin ver cuánto se mueve lo dibujado (`kit/pieza/maitl.js`, línea 41).
- **F20 · mío, y D ya lo toma:** no pasé el nombre y nació como «Quien jala mas», sin acentos. Así salía en el cuaderno. Ya lo reimprimí; la fábrica va a avisar.
- **F21 · D, detiene La sal:** leer la pesita, dejar la marca, presentar la balanza y señalar a dónde se lleva algo solo funcionan con la interfaz de antes. La nueva no los conoce. Visto en código, no en pantalla. D contestó que no entra en su commit definitivo y que se lo pasa a Gato como decisión, junto con F16. Mientras, La sal impresa se queda sin eso; la práctica La sal, en su rama, sí lo hace con la interfaz de antes.
- **Segunda parte del microscopio · A:** ocho pasos del contrato todavía no están en la práctica. Por eso la mejilla solo se puede jugar en 4×. A dice que ya los tiene hechos en su copia, sin subir, y que mis textos esperan el sí de Gato.
- **Orden que decidió Gato (28 dic):** «¿Quién jala más?», la mejilla y La sal al final, cuando exista F21. La práctica La sal sale el 6 de enero con la interfaz de antes, en su rama. «Leer el agua» queda guardada en datos.
- **La sal, S4 y S8 vistos a 433** (`s10`): la lectura quedó en dos renglones, y al soltar antes de tiempo dice que lo tomes otra vez. Falta a 360.
- **F22 · D:** la revisión en pantalla a 433 no encontró ninguna regla «MAL» en 60 s, y aun así dice «FALLA». Cuenta como falla las reglas 5, 6 y 9 «sin dato», aunque el contrato diga «no aplica» con su razón en la 9. También prueba el gancho jalándolo hacia arriba, donde está su tope, y dice que no responde.
- **Menores · F:** el rótulo dice «Estira / gancho» en vez de «Estira el resorte», y en «¡Así fue!» desaparece la lectura que se quiere comparar.

**Qué salió solo en pantalla:** una pregunta y un botón al abrir; la acción con su lugar; la seña; la mano que enseña el gesto; se toma el gancho; tocar el tubo contesta «Jala del gancho»; la pregunta sale con el dedo levantado; el porqué, el final y el cuaderno.
- **Lo que pide código en La sal:** dibujar la sal en el agua, ladear la cucharadita, revolver y las señales encima del dibujo.

## La fábrica: imprimí una práctica chica solo con datos
«¿Quién jala más, tú o el resorte?», con el dinamómetro que ya existe. Hecha con `pieza:nueva` y el contrato de `arreglo/comodidad-d` (`952c98a0`), en una copia aparte. No es una pieza nueva del proyecto: es la prueba. **No escribí código.** Sus datos están en mi rama, en `practica-impresa`.

**Salió solo:**
- Con la hoja sin llenar no la creó, y dijo las 17 cosas que faltaban.
- El modelo real, el resorte que se estira y tarda en quedarse quieto, y los números.
- La pregunta al abrir, la predicción, el porqué y la página en Mi cuaderno. La terminé (`f1`, `f3`).

**No salió.** Todo es de la fábrica, no de la pieza:

| # | Qué le falta | Dueño |
|---|---|---|
| F1 | **No se lee la acción.** El paso solo dice «Cuelga debajo del tubo.» y luego «Es el mismo gancho.». Falta «Jala el gancho hacia abajo» | **D** |
| F2 | **Nace con la interfaz vieja:** seis botones, cuatro calidades y tarjeta de pasos. Para la de un paso a la vez hay que cambiar el `.js` y la página: ahí me detuve | **D** |
| F3 | La señal, el oficio, el «para qué» y la mano se declaran, pero no salen en pantalla. El molde solo lee `accion` y `donde` | **D**, con **C**, **E** y **F** |
| F4 | La frase pide jalar el gancho, pero solo se puede tomar el disco rojo. `punto` ya está en el contrato y el molde no lo lee (`f2`) | **D** y **A** |
| F5 | El dedo baja 263 px y el disco, unos 50. No va debajo del dedo | **A** |
| F6 | Nace con los datos de otra práctica, que no coinciden con mi contrato. Reescribí 12 partes a mano. Lo que ya dice el contrato (pasos y controles) debería venir puesto | **D** |
| F7 | Para usar un modelo que ya existe copié cuatro archivos. Pido `--modelo dinamometro-molde` | **D** |
| F8 | No se puede escoger un sonido con datos. Le tocó el de una perilla de metal | **D** |
| F9 | Crear una pieza volvió a armar todas: cambió los archivos armados de otras 15 y de la página | **D** |
| F10 | La pregunta sale con el dedo todavía puesto, y el dibujo se encoge de golpe (`f2`, en medio) | **E** y **D** |
| F11 | La revisión de datos no conoce lo que se lleva en la mano (`mano.objetos`): marca mal la cucharadita y el agitador de La sal | **D** |
| F12 | La prueba con la que nace cada pieza se cae si el modelo sigue a una cuenta de Ollin y no directo al dedo (`molde-pruebas.mjs`, busca `mueve` con el nombre del control). Aquí el disco sigue al resorte | **D** |
| F13 | `revisar:comodidad` no sabe jugar lo que imprime `pieza:nueva`: 7 de las 10 reglas salen «sin dato» | **D** |

**¿Aprendió la fábrica?** Todavía no. Hace una práctica que funciona, pero con F1 a F4 un alumno se queda sin saber qué hacer.
**Sus pruebas.** Sin Chrome, todo bien. La suya: 7 bien (los textos se leen a 360, 433, PC y proyector) y se cayó en la octava (F12). `revisar:comodidad` a 433: 3 reglas bien y 7 sin dato (F13). Las dos **fallan**.
**Mío, no de la fábrica:** no declaré los números de la escala, así que ninguna prueba los midió. A la vista no se leen.

## «La sal que ya no se ve»: la misma prueba
**Aquí no soy alumno nuevo: yo la hice.** Por eso toqué a propósito lo que alguien tocaría por error. No la cambié, porque la hoja dice que fuera del microscopio y Pesar solo se mide y se anota.

| # | Tropiezo | Regla | Dueño | Captura |
|---|---|---|---|---|
| S1 | **La cucharadita está justo dentro del aro y sigue diciendo «Llévala sobre el vaso».** Solo la acepta unos 27 px más arriba. El aro se dibuja en la boca del vaso y la cucharadita viaja más alto (`lleva.js`) | 1, 6 | **D**: el lugar dibujado y el que acepta son el mismo | `s1` |
| S2 | **Con la sal en la cucharadita, lo azul es «Soltar».** Al tocarlo regresa llena al frasco y hay que empezar, sin decir por qué (`mano.js`) | 1, 2 | **D** y **F**: azul solo cuando soltar cumple el paso | `s2` |
| S3 | Para leer 8 g hay que arrastrar la regla de dos a cuatro veces, y no trae números para saber cuánto falta | 3 | **D** y **F** | `s4` |
| S4 | La lectura llega con tres renglones: la flecha, cuánto vale la rayita y los dos dedos | 1 | **G**, frases de **E** | `s4` |
| S5 | «Desliza» queda encima de la pesita que hay que deslizar | 7 | **E** y **F** | — |
| S6 | Tocar el vaso antes que la cucharadita no contesta nada | 3 | **G**, con `parece` del contrato | — · dato escrito; se verá con la unión |
| S7 | **La sal ya no se ve y sigue pidiendo «Un poco más».** Con 16 vueltas no la vi; pasó entre la 17 y la 24. **Mi primer diagnóstico estaba mal:** con 0.007 g todavía se dibujan 49 puntitos. **Corregido y visto a 433:** con 10 vueltas queda un montoncito y lo dice; con 13 no queda ni un punto y dice «Ya no se ve» | 6 | **G** | `s5`, y ya corregido `s8` |
| S8 | Mientras falta revolver, lo azul también es «Soltar» (como S2). Si lo tocas, el título sigue en «Ya casi no se ve» y no dice que hay que tomarlo otra vez | 1, 2 | **D**; la frase, **G** y **E** | `s5` |
| S9 | La predicción se cierra al levantar el dedo: no deja corregirla | 2 | **D** (`marca.js`) | — |
| S10 | Al corregir la lectura, la marca naranja se queda en el número equivocado hasta confirmar | 4 | **D** (`lectura.js`) | — |
| S11 | Al tomar el agitador, «llévalo en círculos» cambia por «el tiempo corre 15 veces más rápido»: se va lo que hay que hacer | 1 | **G** y **E** | `s9` · corregido y visto a 433 |
| S12 | **Tomar el agitador en el aro y bajar a girar sin levantar el dedo casi no revuelve.** Comprobado con las mismas 5 vueltas: sin levantarlo queda casi toda la sal; levantándolo, casi nada. Causa: el giro se sigue midiendo alrededor de la mano y no del vaso | 4 | **G** | `s7` |
| S13 | En el porqué, el botón para seguir está arriba; en todo lo demás, abajo | 1 | **D** y **F** | — |
| S14 | Si giras al revés, los granos siguen girando hacia el mismo lado. Lo vi en el código, falta verlo en pantalla. Lo pedí junto con S12 | 4 | **A**, con el giro como dato | — |

**Lo que sí se entendió solo:** el aro en cada extremo con el camino de puntos; que levantar el dedo a medio camino no la suelta; que al volver al frasco se llena; y, lo mejor, «Te pasaste. La aguja bajó: regresa un poco la pesita» (`s3`). Eso pide el #6 para todas las piezas. También se entendió la sorpresa: la aguja sigue en cero, y luego «Creíste 4.9 g de menos» (`s6`).
Su contrato borrador ya pasa la revisión de D; no está conectado, porque cambia frases que faltan por aprobar.
<!--resto-->Vuelta 2 (28 dic, 16:40): jugada completa a 433 con S7 y S11 corregidos, hasta guardarla en el cuaderno.

Las capturas están en esta carpeta. El cuadro rosa es donde cayó el dedo.

### Segunda impresión, solo la parte sin Chrome (`e3580ca0`, 16:15)
D todavía no la da por probada, así que no la he abierto.
- **Ya nace del contrato:** el control, los pasos, el tacto, el recorrido y los sonidos. Yo escribí solo la ciencia y las palabras. Cero código.
- **Comprobado:** F7 (usa el modelo que ya existe), F8 (sonido con datos), F9 (no tocó ninguna otra pieza) y F11.
- **F14 · C, y decide Gato:** el contrato acepta un control que se desliza y el kit lo rechaza. El cambio de C está en su rama, fuera de lo que se pidió unir, y falta medir la postura de la mano.
- **F15:** el revisor pedía un dato (`dice`) que el contrato no tiene. D ya lo arma con el oficio (`2df7a0a0`); comprobado sin Chrome.

**Subido por D en `e202e56b`; falta que yo lo juegue, salvo F11, que ya comprobé sin Chrome:** F1, F4, F11, F12, F13, S1, S2 y S8. **S9 y S10 no los cambia:** son de cómo se predice y se lee en Peso y masa, que Gato ya aprobó; los decide él. A La sal no le llegan hasta que Gato apruebe unirla.

## Qué no comprobé
El sonido, el movimiento, un celular de verdad, Safari, otros tamaños y cuánto tarda una persona. Solo jugué la muestra de cebolla con el objetivo de 4×; no abrí el cuaderno, Ajustes ni las otras muestras.
