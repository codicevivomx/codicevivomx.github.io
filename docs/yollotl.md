# Yollotl · el motor de rendimiento

Diseño aprobado por Gato el 26 dic 2026. **La etapa 1 está escrita y sin conectar:** ninguna pieza la usa. Pasó sus pruebas en Chrome con la probeta. **La etapa 2 espera:** se conecta después de abrir la fábrica, cuando Gato lo diga. Dueño: A. Lo conecta al kit: D. Límite 17 ene.

## Etapa 1: qué hay y qué falta

| Parte | Dónde | Estado |
|---|---|---|
| En la pieza: `crearYollotl` | `kit/yollotl.js` | Tapada no dibuja, sus relojes se detienen y siguen con lo que les faltaba, y al cerrar suelta lo que se le encargó |
| En la página: `crearPuesto` | `kit/yollotl.js` | Nunca dos piezas vivas. Espera a que la que se va termine |
| Tope de 60, adornos a 30, lo escondido, soltar la tarjeta | `kit/arranque.js` (D) | Se usa tal cual; no se copió |
| «Lista», «cierra», «cerrada» | `kit/cierre.js` (B, D y F) | Copia idéntica a la de `diseno/muestra` |
| Prueba sin Chrome | `npm run revisar:yollotl` | 44 revisiones bien. Con cinco fallas metidas a propósito, falla las cinco veces |
| Prueba en Chrome con una pieza | `fuentes/probar-yollotl-pieza.mjs` | Corrida por el coordinador en la nube el 26 dic, sobre b568c157. `tapada`: 10 s con 0 dibujos y callada; al destaparla sigue, y se ve igual (cambia 0.005 % de los puntos). `vida`: 10 vueltas, 0 tarjetas vivas al cerrar |

**Lo que esa prueba no dice:** la memoria que midió es la del código de la página, no la de la tarjeta gráfica. Tampoco se ha probado en un celular real ni con otra pieza.

**Para la etapa 2, antes de conectar cada pieza:** estos siete relojes del kit pasan a `Y.cada`, cada uno con su dueño: `caquiztli.js`, `paneles.js`, `prueba.js` (además, el tiempo del reto usa `Y.hora`), `sonido.js`, `unidad.js`, `vacunas.js` y `pagina`. Mientras no pasen, siguen corriendo con la pieza tapada.

## Qué es

*Yollotl* es «corazón» en náhuatl (**verificar** con fuente antes de enseñarlo). Un solo lugar decide qué trabaja, a qué ritmo y con qué calidad. Las piezas dejan de decidirlo cada una. El alumno no lo ve; nosotros sí, en el panel de motores.

## Qué hay hoy

| Tarea | Dónde está hoy | Qué pasa |
|---|---|---|
| Apagar lo que no se ve, tope de 60, adornos a 30 | Límites de D (`kit/arranque.js`, en `respaldo/kit-limites`) | Escrito, sin probar en Chrome. Quedan fuera siete relojes que siguen corriendo con la pieza escondida: `caquiztli`, `paneles`, `prueba`, `sonido`, `vacunas`, `unidad` y `pagina` |
| Lo mismo, para la muestra | Arreglo de F (`diseno/muestra`) | Escrito; su prueba está corriendo |
| Nitidez y calidad | `kit/calidad.js` y `kit/tlahcuilo.js`. Aparte, cada una por su cuenta: canal, «Entrar a la célula», célula, paramecio, probeta-modelo y flama | Esas seis no bajan solas igual que las demás |
| «Si nada cambia, no se dibuja» | Cada instrumento, con su propia marca | La misma idea, repetida pieza por pieza |
| Cerrar y vaciar | D al quitar el marco, y F en la muestra | Dos versiones |
| Medir | `kit/medir.js` (D) y el panel de motores | Dos medidores que no se hablan |

Yollotl parte de lo de D y de F. No se vuelve a escribir: se junta, se prueba y se borra lo repetido.

## Las cinco partes

1. **Vista: ¿quién se ve?** Cada pieza está *a la vista*, *tapada* o *cerrada*. La página puede decir «estás tapada». Tapada no dibuja, no simula y no suena; al destaparse sigue donde iba, sin brincar en el tiempo.
2. **Ritmo.** Un solo ciclo para todos: tope de 60, adornos a 30. La pieza avisa «cambié»; si nadie avisa, no se dibuja. Los relojes sueltos también pasan por aquí.
3. **Calidad.** El único que decide nitidez y nivel. Si hay menos de 45 cuadros por segundo durante 2 s, baja primero la nitidez, en pasos chicos y sin pasar de donde ya no se lee, y después el nivel. No vuelve a subir en esa sesión. El cambio entra sin el dedo en la pantalla y con el fundido que ya tiene Tlahcuilo.
4. **Vida.** Una función abre y otra cierra. Toda pieza avisa igual: «lista» y «ya me fui». Al cerrar suelta el 3D, el sonido, los relojes y la memoria. La siguiente no abre hasta que la anterior terminó de irse: un solo 3D vivo.
5. **Medida.** Una sola cuenta para `?medir` y para el panel. Dice quién se pasó con nombre, número y momento: «Separación · Ollin · 21 ms de 16 · paso 7».

## Cómo se sabe que funciona

| Prueba | Pasa si |
|---|---|
| Pieza escondida o tapada, 10 s | 0 dibujos, 0 pasos de simulación, silencio |
| Pieza quieta, 10 s | 0 dibujos |
| Pantalla de 120 o 144 | Nunca más de 60 por segundo |
| Abrir y cerrar 10 piezas seguidas | Un solo 3D vivo cada vez; la memoria no sube en cada vuelta |
| Mismo cuadro antes y después de conectar | Iguales a la vista, en ligera, alta y deluxe |
| Bajar nitidez en movimiento | Revisado cuadro por cuadro a 433: sin salto ni cuadro vacío |

**Lo que no se puede medir desde la página:** el tiempo de la tarjeta gráfica, y la memoria en iPhone. Eso se comprueba usando un celular real.

## Orden y fechas

Son metas, no promesas: dependen de la fila de Chrome.

| Etapa | Qué entra | Meta |
|---|---|---|
| **1. Lo indispensable** | Apagar lo escondido, tope de 60, abrir, cerrar y vaciar. Probado en una pieza | 4 ene |
| 2. En todas | D lo conecta a los instrumentos; F cambia su arreglo por este y borra lo repetido | 10 ene |
| 3. Calidad en un solo lugar | Se quita lo repetido de `calidad.js`, Tlahcuilo y las piezas. Toma como suyo el cuadro nítido para leer escalas en ligera (`kit/reposo-nitido.js`), que se prueba y se une antes; al final queda una sola copia | 14 ene |
| 4. Medida en el panel | Quién se pasó y cuándo | 17 ene |

Si no cabe todo, se entregan la 1 y la 2. Mientras tanto F **no espera**: su demo sale con lo suyo.

## Qué puede salir mal

- **Algo debía seguir y se apagó** (un cronómetro, una voz). Se hace una lista por pieza antes de conectarla.
- **La pieza se ve distinta.** Se compara con capturas y se conecta una por una, para poder regresar.
- **En la PC va bien y en el celular no.** Un celular simulado no basta. Hace falta el de Gato.
- **Dos decidiendo a la vez** durante el cambio. Una pieza usa Yollotl completo o lo de antes, nunca la mitad.

## Quién toca qué

**La puerta es `kit/yollotl.js`.** Las piezas la usan a través de `calidad.js`, sin cambiar sus llamadas. En `kit/arranque.js` se queda solo lo que debe correr antes que todo: el tope, lo escondido y la tarjeta gráfica. Las pruebas de D son la vara: Yollotl no puede salir peor.

A escribe Yollotl y sus pruebas. D cambia el kit y conecta. F entrega su arreglo y borra lo suyo al final. Cada dueño prueba su pieza conectada.

---

## Aparte: Tlahcuilo en dos modos (propuesta de A con la opinión de B; decide Gato)

| | Base común | «Cerca» · instrumentos | «Mundo» · Tenochtitlan, canal |
|---|---|---|---|
| Qué carga | Niveles ligera, alta y deluxe; cambio con fundido; preparar todo antes de enseñarlo | Un modelo completo, por partes con nombre | Pedazos del terreno, según la distancia; se sueltan al alejarse |
| Qué dibuja | Colores y luz de la casa. El contorno se puede apagar | Contorno, vidrio, escalas, sombra en la mesa | Horizonte, bruma, muchas copias, un solo viento para todas |
| Medidas | Cada pieza dice su unidad y qué tan cerca y lejos mira | Metros, sobre una mesa | De un centímetro a los volcanes |
| Cámara | — | Alrededor de la mesa | Viaja; pide por adelantado lo que sigue |
| Rendimiento | Yollotl | Casi siempre quieto | Casi siempre en movimiento: cuida más la memoria |

**Acordado con B**
- **En ligera se quita detalle,** nunca la luz ni lo principal.
- **Bruma:** la pieza pone su propia cuenta de qué hay entre el ojo y cada cosa. Una bruma fija por distancia rompería el momento en que la cámara cruza el agua del canal.
- **Copias:** la base las reparte, varía su tono y tamaño, y pone menos en ligera. La forma de cada planta es de la pieza.
- **No se tocan** el ajolote, los peces, el fondo, el cruce del agua ni el estilo «vivo» del canal. Su agua tampoco se comparte por ahora.
- **«Entrar a la célula» no es ninguno de los dos modos.** No se inventa un tercero: usa los niveles, Yollotl y el viaje.
- **Las piezas de hoy siguen igual:** «cerca» es lo que ya usan.

**Por dónde empezar, cuando toque:** solo las copias, en Tenochtitlan, que ya carga por mosaicos (`prueba-3d/ciudad.js`). El canal entra después, y solo si queda igual a la vista y no más lento.

## Pedidos a Tlahcuilo para después de Yollotl

Anotados por indicación de Gato. No se empiezan antes.

| Quién | Qué pide |
|---|---|
| B y G | Que una pieza pueda traer sus propios materiales |
| B y G | Un contorno más ligero |
| B y G | El fondo que se ve a través del vidrio |
| D | `kit/pintura.js` no corrige `grabado_crema` (CDBE98, beige) ni `grabado_blanco`. En el estereoscopio D lo corrigió dentro de la pieza; debe pasar al kit |

## Trabajo que sigue con la pieza quieta

Lo leyó G en el código del dinamómetro y la prensa, por indicación de Gato. No se ha medido cuánto gasta. Ya no dibujan (0 dibujos en 3 s), pero siguen trabajando:

- En cada cuadro, antes de salir: `CAM.revisar`, `controles.update`, `TLA.cuadro` y `moviendose`.
- La prensa rehace `poseCompleta()` cada 600 ms en «Ver todo».
- Relojes del kit que no paran: `paneles.js:62`, `sonido.js:227` (50 ms), `caquiztli.js:92` (100 ms) y `prueba.js:124`.
- «Conocer» con una ficha abierta dibuja siempre, porque el contorno late. Mientras tanto tampoco entra el cuadro nítido.

## Medido por los demás (25 dic)

Lo midió cada chat en Chrome de PC, algunas veces con el procesador frenado 6 veces. Nada en un celular real.

| Quién | Qué midió | Qué toma Yollotl |
|---|---|---|
| B, «Entrar a la célula» | Preparar los materiales antes del primer cuadro (`compileAsync`) bajó la pausa de 2.0 s a 0.4–0.9 s; con el procesador frenado, de 3.4 a 0.7–0.9 s | «Abrir» prepara todo antes de decir «lista» |
| D | Quietos seguían dibujando: microscopio 30.7 veces por segundo, termómetro 20 (E ya lo arregló) y paramecio 13.3 | Son los primeros de la prueba «pieza quieta: 0 dibujos» |
| D | El límite trae un aviso antes de cada cuadro (`__ritmo.antes(f)`) | Se conserva: por ahí entra el ciclo único |
| F, muestra con un juego abierto y el procesador frenado | Nada escondido dibuja. Portada 29–36, salón 30–35, laboratorio 51–61, prácticas 58–60 cuadros por segundo | Es la vara: Yollotl no puede salir peor |

## En el molde, a prueba (27 dic)

Solo con `?yollotl` en la dirección (`=callado`, sin letrero; `=mide`, solo cuenta). Sin eso no baja ningún archivo suyo. Código: `kit/yollotl-molde.js` y dos líneas en `kit/arranque.js`. No está en ninguna pieza.

Medido en Chrome de PC, a 433 px, con `probar-yollotl-molde.mjs` (16 bien, 0 mal). **Nada en un celular real.**

| Pieza | Sin Yollotl | Con Yollotl |
|---|---|---|
| Quieta, código por segundo | 13.4 ms | 5.7 ms |
| Algo opaco la cubre, dibujos por segundo | 59.9 | 0 |
| Algo opaco la cubre, código por segundo | 46.1 ms | 14.1 ms |
| En movimiento, dibujos por segundo | 59.7 | 58.8 |
| En movimiento, código por segundo | 60.7 ms | 64.3 ms |

- En movimiento no ahorra: cuesta 3.6 ms más por segundo. Lo que gana está en lo quieto y lo tapado.
- Tapada (detenida por completo): 0 dibujos, 0 ms y sus dos relojes parados. Sigue donde iba. Un toque la despierta en unos 10 ms.
- Con Ajustes abierto sigue dibujando, porque arriba queda a la vista una franja de la pieza.
- La calidad la baja `kit/calidad.js`, como hoy; Yollotl dice por qué. Forzada a ser lenta (la dibuja el procesador): «9 cuadros por segundo; lo que más tardó: Tlahcuilo, 90 ms de 16». Quedó en ligera y subió a 25: ahí no llega a 60.

## Relación con la fábrica

La fábrica abre el 31 dic (margen al 3 ene) **sin esperar a Yollotl**: usa los límites de D. Yollotl entra después, pieza por pieza, y no cambia lo que las piezas ya llaman.
