> **Archivo.** No se lee al empezar: lo vigente está en `docs/relevo/F.md`. Aquí queda la historia completa del carril F hasta el 26 dic 2026, 04:00.
> Corrección: donde dice que `laboratorio-oscuro/` está «solo en esta PC», ya no: es idéntica a la subida en `prototipos/f-laboratorio-oscuro` (`be29217c`).

# Relevo del carril F

Rama `diseno/pagina` · carpeta propia, puerto 8056 · fecha: 24 dic 2026.

## La fábrica (24 dic, `amoxtli-reunion/FABRICA.md`): dónde voy

| Paso | Estado |
|---|---|
| 1. Clips .mp4 | **Subidos**: los 20 de `cuatro/clips` y los nuevos de `plantilla/laboratorio/clips` |
| 1 y 3. Las seis carteleras | **Hechas**: `plantilla/laboratorio/`, vistas a 360, 433, 1366 y 1920. El clip nuevo de la probeta ya se vio dentro de la página, a 433×936, en una captura quieta |
| Laboratorio oscuro para C | **Subido** en `prototipos/f-laboratorio-oscuro`; C avisado |
| 2. Prototipo de personajes | **Hecho, por aprobar**, visto a 433×831 y 1366×768, en `prototipos/f-personajes` (carpeta `biblioteca-f-personajes`) |
| «De dibujo a realidad» | En pausa por orden de Gato |

- Laboratorio: `?tema=<id>` abre una cartelera, `?maestro` salta la llegada y `?llegada` la repite. Un tema nuevo es una línea en `CARTELERAS` (`laboratorio.js`), un clip y una piel en `orillas.js`.
- «Abrir» lleva a la práctica nueva si está en la rama; si no, a la del catálogo. Hoy, sin unir, siempre la del catálogo.
- Los clips se graban con `graba.mjs` desde los prototipos, sin tocarlos. El del canal cambia cuando Gato elija el estilo de B.

## Encargo grande del 24 dic (`Documents/amoxtli-reunion/ENCARGO.md`): dónde voy

| Paso | Estado |
|---|---|
| 1. Cuatro pruebas del laboratorio | **Terminadas.** Gato elige una; el reporte está abajo |
| 2. Propuestas | **Listas**: `docs/propuestas/escenario-*.md` y `panel-tlacuache.md` |
| 3. Prototipo «laboratorio oscuro» | **Cinco vueltas dadas**, en `prototipos/f-laboratorio-oscuro`. Gato lo prueba |
| 4. Reunión | **Lista**: `F.md` escrito y B ya hizo `RESUMEN.md` |

**Siguiente:** nada hasta que Gato decida: 1) cuál de las cuatro pruebas; 2) cuál de los dos laboratorios oscuros se queda, el de F o el de la entrada del mechero de C; 3) cuál manera de contar al tlacuache; 4) si alguna idea de `RESUMEN.md` se construye. Los commits llevan `[skip ci]`.

La carpeta `plantilla/interactivos/laboratorio-oscuro/` sale aquí sin seguimiento a propósito: vive en su propia rama. **No agregarla a `diseno/pagina`.**

## El laboratorio por temas: cuatro pruebas para elegir

A Gato no lo convencieron A («El estante») ni B («La mesa de los mundos»): B se ve ficticia y A mezcla realismo con juguete. **No se borran y no se construye la definitiva.** Quiere ver el tema mismo, con sus piezas de verdad.

- Página: `plantilla/laboratorio/cuatro/?prueba=cartelera | mesa | tamanos | salon`. Mismos 6 temas y datos (`plantilla/laboratorio/datos.js`).
- Prueba sin navegador: `node plantilla/laboratorio/cuatro/plato/probar-cuatro.mjs`.
- Provisionales: Vacunas en la Cartelera; Clasifica, Vacunas y Tenochtitlan en la Mesa; Mezclas y Tenochtitlan en el Salón.

| Prueba | Pesa al abrir, celular / proyector | Toques a un tema (maestro) | Provisional | Para completarla |
|---|---|---|---|---|
| 1. Cartelera viva | 0.8 a 1.4 MB / 0.9 a 2.6 MB, según el tema | 1 en la tira; 2 por «Soy maestro» | Vacunas (foto chica) | Una toma por cada tema nuevo. Es la más corta |
| 3. La mesa que cambia | 0.4 MB / 0.5 MB | 2 | Clasifica, Vacunas y Tenochtitlan | Decidir qué objeto real lleva cada tema sin equipo |
| 2. Viaje de tamaños | 0.6 MB / 0.7 MB | 1 en la parada; 2 por «Soy maestro» | Ninguno; Clasifica va aparte | Modelos o fotos entre 0.3 mm y 30 cm, y entre 1 m y 80 m: hoy hay dos huecos |
| 4. El salón vivo | 2.5 MB / 4.2 MB | 2 | Mezclas y Tenochtitlan | Animar a los alumnos usando cada equipo. Es la más cara |

- Las propuestas anteriores siguen en `plantilla/laboratorio/propuestas/`; `temas.json` trae las preguntas, que Gato confirma.
- Un tema está listo si su contenido de la SEP tiene una pieza principal en «listo». Hoy: 11 temas, 10 instrumentos, 11 contenidos y 21 en construcción.
- Pedidos a B, en `docs/carriles/F.md`: unidad por contenido, el canal en el catálogo y Tenochtitlan como pieza.
- «Entrar al laboratorio» de la portada **sigue llevando a la Biblioteca**.
- `cuarto.js` y `escena.js` devuelven un dato más (`enseres`, `flama`). `probar-salon`, `probar-entradas` y `probar-maqueta` ya pasaron con ese cambio.

## Qué quedó

1. **Interfaz 1.0.0** en `plantilla/interfaz/`: dirección B, «Tinta y vidrio», con esquinas redondeadas. Muestrario y página coinciden. Quien la adopte empieza por `docs/adoptar-interfaz.md`. La usa primero B y después A; F no toca sus archivos.
2. **Entradas que no se traban** (`pagina.js`: `ir`, `avisar`, `cruzar`, `regresar`). A los 1.5 s sale «Abriendo…» con «Volver»; sin internet, regresa y ofrece «Intentar de nuevo».
3. **Ventana de mañana, con profundidad**: tres imágenes modeladas en Blender que se recorren distinto con la cámara. El reloj marca la hora real. El atardecer solo sale al tocar la maqueta de Tenochtitlan y luego vuelve el día.
4. **Luz horneada** en pared, mesa, piso, repisa, cubierta y alféizar.
5. **Visita repetida**: se ve de inmediato una foto de la portada armada y el 3D la releva. Cada visita trae otro detalle. «Ver cómo se arma» la repite completa. Se guarda solo en el aparato.
6. **La maqueta de G, conectada** en la portada y el salón: 2,398 triángulos. Si entrega otra: `docs/pagina/maqueta.md`.

## Dónde está cada cosa

| Qué | Archivo |
|---|---|
| Textos de la página | `plantilla/pagina/textos.js` |
| Cuarto, ventana y luz | `plantilla/pagina/cuarto.js` |
| Salón: qué se carga y cuánto dura el atardecer (`OCASO`) | `plantilla/pagina/salon.js` |
| Escena de Blender que hornea la luz | `plantilla/pagina/horno/` (leer `LEEME.md`) |
| Imágenes horneadas | `plantilla/pagina/horneado/` |
| Maqueta de G y la sencilla de respaldo | `plantilla/pagina/templo.js`, `elenco.js` |
| Plan y razones | `docs/pagina/plan.md`, secciones 15 a 17 |

## Cómo trabajar

- Después de cambiar cualquier archivo de la página: `npm run armar -- ../pagina`. `armar:revisar` sin argumentos no la revisa.
- Si se mueve un objeto del salón, su sombra queda en el lugar viejo hasta volver a hornear.
- `FRENTE` y `SUPERFICIES` de `cuarto.js` deben ser iguales a los de `laboratorio.py`.
- Las medidas de cuadros por segundo están pospuestas: `docs/medidas-pendientes.md`.

## Cómo quedó probado

- Pasan `probar-salon`, `probar-pagina`, `probar-entradas`, `probar-maqueta`, `probar-ritmo` y `armar:revisar -- ../pagina`. GitHub no corre las de la página: no están en su lista.
- Cinco vueltas de ventana y luz, vistas a tamaño completo en 390, PC y proyector. Antes y después: `docs/pagina/ventana-y-luz.webp`.
- Salón, con la maqueta de G: 118,615 triángulos; el peor punto, 118,968 de 120,000. Luz y ventana: 178 KB de 600.
- Visita repetida, en esta PC: la foto sale a los 42 ms y el 3D llega cerca de 1 s.

## Lo que no convence o falta

- **Rendimiento sin medir** con la luz nueva, y nada se ha visto en un celular de verdad.
- En PC los alumnos se ven cerca de 24 % más chicos: es el precio de que el estante quepa entero.
- Las sombras horneadas no siguen a los alumnos ni a las mantas que se quitan.
- El sol en la mesa se nota poco porque la resina es oscura.
- Las plantas del alféizar siguen con color plano; ya no hay triángulos de sobra para rehacerlas.
- Se quitó el matraz desenfocado del primer plano: con esta luz parecía una mancha.

## Qué sigue

1. B adopta la interfaz 1.0 y después A.
2. Gato elige entre las cuatro pruebas y F construye el laboratorio definitivo en `plantilla/laboratorio/`.
3. Medir cuadros por segundo en un celular sencillo cuando Gato reabra las mediciones.
4. Que otro chat, que no hizo este trabajo, revise ventana y luz con su propia lista.

## 24 dic 2026, mediodía: lugar por omisión de Ollin

- `diseno/pagina` y `prototipos/f-laboratorio-oscuro` ya traen la Ciudad de México (2240 m, 92.6 °C), con los armados al día.
- Pasaron `probar-ollin`, `probar-referencias-calor` y `probar-ollin-pagina` (Chrome).
- Los clips de las cuatro pruebas no enseñan ni el lugar ni la temperatura: no hay que regrabarlos.
- Lo demás sigue igual: espera las decisiones de Gato.

## 24 dic 2026, tarde: seis carteleras

- `plantilla/laboratorio/`: llegada (una sola vez; se repite con `?llegada`; el maestro no la ve) y carteleras de célula, flama, probeta, ciudad, canal y vacunas. Cada una tiene su clip y su orilla viva (`orillas.js`).
- Visto a 433, 360, 1366 y 1920: sin botones chicos ni desborde, 63 a 80 cuadros por segundo en esta PC. **Sin probar** en un celular ni en un proyector de verdad.
- El clip de la probeta va y viene sin llegar al agua: si se hundiera, enseñaría la respuesta de la predicción.
- Escenas dibujadas, no a escala: el virus y los anticuerpos de `tomas/vacunas.html`. La greca de la ciudad es adorno, sin fuente.
- «Abrir» busca los prototipos de célula, flama y canal; mientras no estén en la rama, lleva a la pieza del catálogo. El canal dice «En construcción» y su clip es el del 3D actual, hasta que Gato elija estilo.
- Personajes: rama `prototipos/f-personajes`, carpeta `plantilla/interactivos/prototipo-personajes/` (su `LEER.md`).

## 24 dic 2026, 20:30: lista de F terminada

- **Laboratorio** (`plantilla/laboratorio/`, esta rama): seis carteleras vistas a 360, 433, 1366 y 1920.
- **Personajes** (`prototipos/f-personajes`): historia completa vista a 433×831; a 1366×768, hasta que la piedra se hunde. Detalles y pruebas en su `LEER.md`.
- **Manos:** el cambio de izquierda y derecha de A (`c4301075`) ya está tomado en `prototipos/f-personajes` y mi intercambio se quitó en el mismo commit (`0f0da4c7`). **No volver a voltear nada.** Esa rama sigue diciendo Maitl 1.10.0: le faltan 1.10.1 y 1.10.2.
- **Chrome:** callado y con candado de turno en las dos carpetas (archivos de `a9f3be25`). Mi última captura abrió bien con el candado. Aquí falta `docs/lecciones.md` de ese commit.
- **`probar-sonido`** en `prototipos/f-personajes` falla en el botón de Ajustes y en el roce del microscopio, y se cae en `__caquiztli`. En `integracion/ronda-4` pasa 24 de 24 (dato de D). Falta confirmar que sea por código viejo; no cambiar la prueba.

**Falta un aparato de verdad:** celular (velocidad, barra del navegador que se esconde) y proyector. **Blender sigue en pausa.**

**Decide Gato:** aprobar personajes; el estilo de mano transparente (recomendado: suave); cuál laboratorio oscuro se queda; el estilo del canal (de B), que cambia un clip.

## 24 dic 2026, 21:55: orden vigente de Gato

1. **Personajes primero**, por código y sin Blender: textura (tres para elegir: `prototipo-personajes/aspectos.html`), **esperar su elección**, lugar y movimientos; al final, video desde elegir hasta la cara. Las manos de adentro no se rehacen, se queda «suave» y se quita ese botón. No está aprobado.
2. **Después, la muestra** (rama nueva `diseno/muestra`; no es urgente, debe quedar muy bien). Referencia de orden, no de diseño: `Documents/amoxtli-reunion/muestra`. Primero solo portada, paso al tlacuache y «Cómo funciona», con video en cel; luego esperar su visto bueno. No se publica.
   - **Regla nueva para todo Amoxtli, por escribir en `docs/interfaz.md` y avisar a D:** nada de cortes duros. Todo cambio de color, sección, imagen o página se difumina; se entra a una práctica sin negro ni brinco y se regresa al mismo lugar.
   - **Botones:** principal azul (uno por pantalla), secundario de vidrio oscuro, redondo con ícono. Regresar arriba a la izquierda; cuaderno y ajustes arriba a la derecha.
   - **Canal (B):** `prototipos/b-el-canal` `9c94dd9e`, el último visto; esperar el commit que mande de `b-el-canal-motores`. **Célula (B):** `unidades/entrar-celula` `fc1d5e25`, sin ver. **Flama (C):** `prototipos/C-flama` `e46ea1d7`, `sub-flama/index.html`; se abre con `__P.mini.abrir("dentro-de-la-flama")`, que avisa al cerrar; conviene armarla. **Probeta (E):** `piezas/probeta-modelo` `eee95612`, `probeta-modelo/`; vista completa a 360 y 433 (E); Gato la aprobó «con detalles» (dato de E). `840b218d` trae esos detalles, sin ver: esperar el commit que E mande. Sin probar dentro de un marco; no tapar «Mi cuaderno» ni «Ajustes», arriba a la derecha.
   - **Cerrar igual en todas (B):** `kit/cierre.js` 1.0.0, en `unidades/entrar-celula` `60c07f0d`; probado en Node, falta en Chrome dentro de un marco. `esperarLista(marco)` antes de poner el `src` (hasta 8 s); `pedirCierre(marco)` da `{contesto, guardado}` en 3 s como máximo. «Atrás» del celular lo atiende la muestra. Los commits de canal y célula para la muestra aún no llegan.
   - Hoy ninguna avisa al cerrar por su cuenta: la muestra lleva su propio botón, sin encimarlo con los de la pieza. El canal, la célula y la flama no están aprobados por Gato, y ninguna de las cuatro está probada en un celular real.
   - **Falta:** el archivo del banner del tlacuache con la flama recortada; no está en las ramas ni en esa carpeta.

## 24 dic 2026, 22:50: última orden de Gato y dónde va

Orden: B (a pincel) una sola vuelta más; mandar las tres texturas lado a lado y decir «reporte final» cuando lo sea. Mientras se espera Chrome: lugar, bata y después la muestra. Todo con difuminados y marcado «sin ver».

- **Texturas:** avance mandado; la vuelta final está formada en la fila de Chrome. Las tres se conservan hasta que Gato elija.
- **Lugar, bata y página conectada** (`prototipos/f-personajes` `afc2c1e1`): escritos y medidos, **sin ver** en Chrome. Falta: lentes, cabello, sonido, calidad ligera y el video final.
- **Regla de cortes duros y los tres botones:** escritas en `docs/interfaz.md`; interfaz 1.1.0 suma `.redondo`.
- **Muestra** (`diseno/muestra`): se arma sobre el commit de la probeta de E y toma de esta rama `plantilla/pagina`, `plantilla/interfaz` y `plantilla/laboratorio`. Primero portada, tlacuache y «Cómo funciona».

## 24 dic 2026, 23:45: dónde va cada cosa

- **Texturas: reporte final enviado** (`prototipos/f-personajes` `df31c0b1`). Recomendada: A, hecha a mano. A B (a pincel) le falta que la pincelada siga la forma: en la bata parece papel arrugado. Las manos de adentro conservan su contorno oscuro en las tres. Se espera la elección de Gato; no se borra ninguna.
- **Personajes** (`prototipos/f-personajes` `2ac58341`): lugar, bata, lentes, cabello, banda, entrar y salir por la pupila, y sonido. Pasan `probar-agarre`, `probar-bata` y `probar-oye` en los cuatro alumnos. **Sin ver en Chrome** desde los arreglos y **sin oír**. La primera abierta tardaba 4 min 47 s; el arreglo falta medirlo. Tomas formadas en la fila: `personajes-pagina`.
- **Muestra** (`diseno/muestra` `2cd0a72f`): portada, tlacuache como boceto y «Cómo funciona», **sin ver**. Su turno graba la probeta y toma 360, 433, PC, proyector y movimiento reducido. Después: corregir, video en cel y esperar el visto bueno de Gato.
- **Para las partes 4 a 6 de la muestra:** canal de B, `prototipos/b-el-canal-motores` `e000204a`, carpeta `plantilla/interactivos/el-canal/`; B dice 98 revisiones en verde, sin probar «atrás» ni un celular. La célula de B todavía no: espera su commit.
- **Siguiente:** ver las dos tomas a tamaño completo y corregir; luego calidad ligera y el video de personajes desde elegir hasta la cara.

## 25 dic 2026, 00:30: Gato eligió la textura A

- **Orden vigente:** se queda la A, hecha a mano; B y C salen de lo que sigue y quedan en `df31c0b1`. Primero la muestra en Chrome; después los personajes. Correcciones en A: cabello en hebras finas, con puntas delgadas y menos brillo; sin el pedazo raro de atrás; botones redondos; tela de la bata sin cuadrícula; manos de adentro sin contorno y con la piel de afuera.
- **Carga:** medirla en frío antes (`df31c0b1`) y después. No pasar los personajes a Gato si tardan más de 10 s en la PC.
- **Personajes** (`prototipos/f-personajes`): las cinco correcciones están escritas. `probar-agarre` y `probar-bata` pasan en los cuatro. El cabello se vio en el visor sin Chrome; textura, botones, tela y manos, **sin ver**.
- **Muestra** (`diseno/muestra` `0e3b3ff0`): corre en Chrome en PC, proyector y con movimiento reducido. Corregido después y **sin ver**: los pasos 3 y 4 mostraban el principio del clip, la raya de arriba en PC y el hilo sobre el texto en cel. Su turno está formado en la fila.
- **Para las partes 4 a 6 de la muestra** (después del visto bueno): célula de B, `unidades/entrar-celula` `2ba2b1ea`; no usar `unidades/entrar-celula-2`. Canal de B, `prototipos/b-el-canal-motores` `e000204a`. Flama de C, `prototipos/C-flama` `e46ea1d7`.
- **Siguiente:** mirar las tomas de la muestra a tamaño completo, corregir y mandar video en cel y tiras; luego medir la carga de los personajes y verlos en Chrome.

## 25 dic 2026, 01:45: la muestra, vista en Chrome

- **Muestra** (`diseno/muestra` `2a4b80d5`): portada, tlacuache y «Cómo funciona» vistos en Chrome a 433×936, 360×740, 360×640, PC y proyector (el proyector, antes de los últimos cambios de cel). La práctica se jugó completa dentro de la muestra a 433 y 360, con toques.
- Corregido y visto: la liga del clip queda en 56; la piedra cabe entera bajo el texto en cel; «Preparando el agua» ya no tapa botones, porque la práctica se carga escondida desde el primer paso; el clip sigue al regresar.
- **Por resolver:** en la última grabación, un toque en «Prueba con la probeta» no abrió la práctica. En las otras cuatro corridas sí. Se repite con cada toque anotado (`k-con`, `k-sin`).
- E tiene un cambio más en `piezas/probeta-modelo` (`32b6b25e`), sin ver en Chrome. Se trae cuando avise que pasó; la muestra usa `d2c136c2`.
- **Personajes** (`prototipos/f-personajes` `509af2ca`): la manga de la bata ya no atraviesa la mano y la correa ya no asoma por dentro de los lentes; visto en el visor. En Chrome, **sin ver**; la carga, **sin medir**.
- **Siguiente:** turno formado con la cinta de la muestra y, en seguida, los personajes (frío, elegir, caras, atrás y dentro). Luego, medir en frío la versión de antes (`df31c0b1`).

## 25 dic 2026, 03:20: carga medida, trabones de la muestra y personajes corregidos

- **Personajes, carga en frío** (Chrome, tarjeta sin nada guardado): listos en 7.7 s a 1366×768 y en 4.6 s a 433×936. El agua termina de prepararse a los 27 y 21 s, mientras se elige y se viste. Lo de antes tardó 4 min 47 s una vez; con el mismo método, **sin medir**.
- **Personajes** (`prototipos/f-personajes` `ee407280`): cabello de atrás desde la coronilla, lentes redondos, dientes blancos, tela de la bata más lisa y el hilo de la piedra ya no empieza en el aire. `probar-bata` y `probar-agarre` pasan en los cuatro con este modelo. En Chrome, **sin ver**.
- **Muestra** (`diseno/muestra` `aba8bdcb`): la primera vez se trababa 1.7 s al llegar al salón (los instrumentos ligeros no se preparaban antes) y 4 s al salir de la práctica (se volvía a preparar). Los dos están corregidos y **sin ver**. La hoja del salón sube entera. Trae la probeta `32b6b25e` de E, jugada completa a 360. E ya quitó la raya de la mesa en un commit posterior: se trae cuando avise que pasó en Chrome.
- **Turno formado:** mide y graba la muestra, luego fotos y video de los personajes. Falta después: el video de la silla de ruedas, calidad ligera, 360 y proyector, y la medida de lo de antes.
- **Siguiente:** mirar los dos videos cuadro por cuadro y mandarlos a Gato.

## 25 dic 2026, 04:35: video de personajes mandado; la muestra se regraba

- **Personajes** (`prototipos/f-personajes` `f115f239`): video de elegir hasta la cara final y seis tiras, vistos cuadro por cuadro y mandados a Gato. Carga en frío a 1366×768: **antes 266 s, ahora 7.5 y 7.7 s**. Vistos también los cuatro de cerca, y 360 y 1920. **Por aprobar.**
- **Fluidez al elegir:** 40 cuadros por segundo de los 3 a los 6 s, igual en ligera y alta; el agua acabó de prepararse a los 6.8 s. Parece ser eso y no el dibujo: falta la segunda medida, ya sin agua preparándose.
- **Muestra** (`diseno/muestra` `49075bfd`): la práctica ya entra y sale fundida (visto). De la portada al salón la luz cambiaba en un cuadro y se asomaban dos rayas; ahora cada lámpara tarda al menos 0.6 s y los muebles nacen del color del fondo. **Sin ver en Chrome.**
- **Turno formado** (04:26): muestra en cel (`cinta8`), fluidez, silla de ruedas, `rizos` y `chongo` vistiéndose, y `probar-salon`.
- **Siguiente:** mirar todo eso, mandar el video de la muestra en cel con sus tiras y esperar el visto bueno de Gato antes de las partes 4 a 6.

## 25 dic 2026, 05:10: la fluidez no era el agua; segundo arreglo del salón

- **Corrección:** los 40 a 53 cuadros por segundo al elegir **no eran por el agua**: con el agua lista seguía igual. La bata y los lentes colgados se recalculaban enteros en cada cuadro (14 a 15 ms). Ahora se mueven de una pieza: 0.1 a 0.2 ms medidos en node. **Falta medirlo en Chrome.**
- **Personajes** (`prototipos/f-personajes` `2386bd34`): vistos en Chrome, en tiras, la silla de ruedas completa, `rizos` y `chongo` vistiéndose. La orilla de la banda salía dentada: ya es lisa y las manos la toman (0.3 cm); en Chrome, **sin ver**.
- **Muestra** (`diseno/muestra` `659602d4`): en `cinta8` el salón todavía se prendía casi en un cuadro y los alumnos entraban como siluetas negras. Ahora la luz sube pareja en 0.9 s, no se adelanta si hay un trabón y todo nace de su propia luz. **Sin ver en Chrome.** `probar-salon` pasó con la versión anterior.
- **Turno formado** (05:01, va después de E y A): muestra en cel (`cinta9`), PC y proyector; fluidez; banda; video de personajes y de la silla con el código nuevo; `probar-salon`.
- **Siguiente:** mirar `cinta9` cuadro por cuadro, mandar a Gato el video de la muestra en cel con sus tiras y esperar su visto bueno antes de las partes 4 a 6.

## 25 dic 2026, 06:05: fluidez medida; la muestra, a un detalle de mandarse

- **Personajes** (`prototipos/f-personajes` `69934f7f`): al elegir, **189 a 193 cuadros por segundo** en Chrome, en esta PC (antes 45 a 53); adentro, 188 a 193. Vistos en tiras con el código nuevo: de elegir hasta la cara final (`trenza`) y la silla de ruedas. La banda de `rizos` ya es lisa y pasa por encima del cabello; en uno o dos cuadros asoma la punta de un rizo. **Por aprobar.** Sin ver en celular; sonido sin oír.
- **Muestra** (`diseno/muestra` `c174f496`): vista completa en cel (`cinta10`), PC y proyector, con la práctica jugada hasta el final. El salón se prende parejo, sin puntos blancos ni vidrio negro. El clip de «Cómo funciona» está regrabado con la probeta de E sin la raya de la mesa. `probar-salon` pasa.
- **Lo que faltaba:** al oscurecer hacia el tlacuache la página se trababa 0.27 s y la luz brincaba, porque ahí se pintaba el dibujo por primera vez. Ahora se pinta antes, invisible, durante la portada. **Sin ver en Chrome.**
- **Turno formado** (06:02, después de E, A y C): `cinta11`, la muestra completa en cel.
- **Siguiente:** comprobar en `cinta11` que ya no brinca, mandar a Gato el video de la muestra, sus tiras y el de la silla de ruedas, y esperar su visto bueno antes de las partes 4 a 6.

## 25 dic 2026, 06:20: los dos videos, mandados

- **Muestra** (`diseno/muestra` `a3c879a8`): el paso al tlacuache ya no brinca (`cinta11`: la luz baja pareja; antes saltaba 34 niveles en un cuadro, ahora 12 como mucho en toda la cinta). Vista completa en tiras y mandada a Gato: video en cel y seis tiras. **Por aprobar.** Primer dibujo en 0.8 a 0.9 s y lista en 2.7 a 2.8 s, en esta PC.
- **Personajes** (`prototipos/f-personajes` `69934f7f`): mandado también el video de la silla de ruedas. **Por aprobar.**
- **Queda dicho a Gato:** la pirámide atraviesa la manta rosa un cuadro al armarse la portada aprobada (sin tocar); la frase del tlacuache sigue sin fuente leída; nada probado en celular real; sonido de personajes sin oír.
- **Siguiente:** esperar el visto bueno. Después, partes 4 a 6: célula de B `unidades/entrar-celula-2` `a257a190`, canal de B `prototipos/b-el-canal-motores` `e000204a`, flama de C `prototipos/C-flama` `e46ea1d7`. Se traen carpetas, no merges.

## 25 dic 2026, 13:52: visto bueno a las partes 1 a 3; escritas las 4 a 6

- **Gato dio el visto bueno** a portada, tlacuache (como boceto) y «Cómo funciona». Pidió seguir con laboratorio, «En camino» y «Para maestros», el botón «Entrar a la célula», quitar el parpadeo de la manta y confirmar la fuente.
- **Muestra** (`diseno/muestra` `e778c5a7`): todo eso está escrito, **sin ver en Chrome**. Las prácticas son copias tal cual: célula `a257a190`, canal `e000204a`, flama `e46ea1d7`, probeta `40658164`. La prueba de node de la flama pasa con mi kit; las de célula y canal abren Chrome y van con turno.
- **Manta:** la plataforma de la maqueta sube 0.16 s antes que el primer cuerpo que levanta la tela, y la atravesaba. Ahora, como los demás instrumentos tapados, no se dibuja mientras la manta la cubre. **Sin ver.**
- **Fuente del tlacuache:** confirmada, *El Tlacuache* 984, INAH Morelos, página 3. Anotada en `plantilla/muestra/LEER.md`.
- **Avisado a C y D:** el «Volver» del minijuego va arriba a la izquierda y el sonido de la flama a la derecha. C lo cambia cuando D cambie el suyo.
- **Turno formado** (13:49, después de E, A, B, D y C): las vistas en cinco tamaños, las cuatro prácticas jugadas con el dedo y el clip de personajes para «En camino».
- **Siguiente:** mirar todo a tamaño completo, corregir, grabar el recorrido en cel y mandarlo a Gato.

## 25 dic 2026, 15:10: muestra completa vista en cel y PC; se corrige el color de los clips

- **Muestra** (`diseno/muestra` `e347c50f`): laboratorio, «En camino» y «Para maestros» vistos en 360, 433, PC y proyector. Probeta, célula, canal y flama jugadas completas con toques simulados; regresan a su cartelera. `probar-salon`, `probar-canal` y `probar-entrar` pasan. La pirámide ya no atraviesa la manta.
- **Color de los clips:** estaban guardados en rango completo y Chrome los pintaba con los negros aplastados (la pared de la flama mide 9, 20, 40 y se veía 0, 0, 18). Convertidos todos al rango normal, y `graba.mjs` y `graba-probeta.mjs` ya graban así. **Sin ver en Chrome.** Los clips de `plantilla/laboratorio/` en esta rama (`diseno/pagina`) siguen como estaban: se traen de `diseno/muestra` cuando se vean bien.
- **Clip del canal:** era de una versión anterior; se vuelve a grabar con `e000204a` en este turno.
- **Flama:** a mi copia le faltaba su fondo, `mechero/laboratorio.webp` (de ahí el 404). Ya está; **sin ver**.
- **Al abrir la célula** la página se ocupa unos 3 s en esta PC. En pantalla no se congela: la escena de atrás sigue y se funde. El aviso «Abriendo la práctica…» sale ahora aunque la página esté ocupada; **sin ver**.
- **Turno formado** (15:04, después de A, D, B, C, E y G): canal, vistas, flama, canal en PC y recorrido en cel.
- **Siguiente:** mirar esa vuelta, mandar el video en cel a Gato y traer juntos «Volver» de D y el sonido de C cuando los suban.

## 25 dic 2026, 17:00: muestra completa, vista y mandada a Gato

- **Muestra** (`diseno/muestra` `2c290879`): las seis partes vistas en Chrome a 360, 433, PC y proyector, con toques simulados, y el recorrido completo en cel cuadro por cuadro en los cambios. Todo entra y sale fundido. **Por aprobar** laboratorio, «En camino» y «Para maestros».
- **Corregido en esta vuelta:** la cartelera del canal está regrabada con `e000204a`. En «Cómo funciona», al arreglar el color de los clips se había aclarado la pared y se notaba el recuadro; el clip lleva otra vez el tono aprobado (`TONO` en `graba-probeta.mjs`). En PC, el fondo de la flama ya no parece una mancha negra.
- **Medido en esta PC:** primer dibujo 0.07 a 0.19 s (1.2 s la primera vez, en frío) y lista en 1.6 a 1.9 s. Abrir la célula tarda 2.7 s; mientras, la escena de atrás sigue y sale «Abriendo la práctica…». La flama abre en 0.06 s.
- **Defecto visto en la portada, sin tocar:** al armarse, dos postes y el cuerpo del instrumento atraviesan la manta azul cerca de medio segundo. Es lo mismo que hacía la pirámide; el permiso de Gato era solo para la pirámide. Se le preguntó.
- **Al salir de la flama** se alcanza a ver, fundido, el primer texto del minijuego encima del título (0.3 s). Es de la pieza de C; menor.
- **No se cumple todavía:** «Volver» de la flama a la izquierda (falta el cambio de D y el de C, que entran juntos) y los botones redondos con ícono en célula y canal (llegan con la interfaz 1.1.0).
- **Sin probar:** celular real. **Sin oír:** el sonido.
- **Siguiente:** respuesta de Gato sobre la manta azul y su visto bueno. Después, traer a `diseno/pagina` los clips corregidos de `plantilla/laboratorio/` (esta rama tiene los de antes), con `graba.mjs` y `tomas/recetas.json`, y verlos en Chrome.

## 25 dic 2026, 19:45: la demo, casi lista; pausas hasta el 26 de febrero

- **Orden vigente (Gato):** la demo es la prioridad 1, meta 27 o 28 dic. «Listo» = visto en Chrome, sin nada escondido trabajando y jugado por él. No agregar nada más.
- **Dónde va** (`diseno/muestra`, `aa35e806` subido; `fb811d04` y lo de encima, sin subir hasta que pase la prueba de red): rendimiento, piedra jugable, tlacuache en cuatro escenas y los diez puntos «antes de la demo» ya están hechos.
- **Visto en Chrome:** bajar temprano (1, 3 y 6 s), tocar contra deslizar, las cuatro escenas en 360, 433, PC y proyector, canal sin la mancha verde, salón, personajes. Con pantalla de 144 nada pasa de 60 ni trabaja escondido.
- **Lo que encontró la prueba de red, corregido y por repetir:** sin internet no se podía salir de la práctica; la flama a medio abrir pedía dos toques para regresar.
- **Cortes duros al abrir y al salir de una práctica** (brillo de 117 a 42 y de 40 a 112 en un cuadro): corregidos, por ver.
- **Por medir otra vez:** con el procesador frenado 6 veces, la portada (31) y el salón (16) salieron más lentos que en la corrida anterior; falta saber si fue la PC ocupada. La probeta tarda en cerrarse más que las otras.
- **Esperan a Gato:** la célula corregida de B (`6b243c85`, arranque sin trabarse). La muestra sigue con `a257a190`, la que él pidió.
- **En pausa hasta el 26 de febrero (Gato, 25 dic):** personajes (`prototipos/f-personajes`, `69934f7f`, completo y sin aprobar) y laboratorios oscuros (`plantilla/interactivos/laboratorio-oscuro/`, solo en esta PC, sin seguimiento). No se borra nada. Las ideas nuevas se anotan y no se construyen.
- **Archivos sin uso, para la lista única de D** (todos en `diseno/muestra`, `plantilla/muestra/`): `clips/probeta-cel.mp4`, `clips/probeta-cel.webp`, `clips/probeta-pc.mp4`, `clips/probeta-pc.webp`, `clips/tlacuache.mp4`, `clips/tlacuache.webp`, `fuentes/graba-probeta.mjs`, `fuentes/anima-tlacuache.mjs`.
- **No se cumple todavía:** «Volver» de la flama a la izquierda (espera el cambio de D y C).
- **Sin probar:** celular real, Safari, sonido oído, memoria de 10 minutos (la mide D), el cruce del agua en el canal.
- **Siguiente:** resultados del turno de Chrome, video en cel, subir y reporte. Después de la demo, el pedestal con el dibujo definitivo.
- Las decisiones se piden al final del mensaje, bajo «DECISIÓN PARA GATO», con recomendación.

## 25 dic 2026, 21:10: la demo, entregada para que Gato la juegue

- **Vigente en `diseno/muestra`: `606bace7`.** Lleva la célula corregida de B (`db220d68`, autorizada por Gato). Falta para «listo»: que Gato la juegue. No agregar nada más.
- **Arreglado desde la sección anterior:** abrir y salir de una práctica se funde; salir a media carga ya no congela (la probeta se detenía hasta 4.1 s; ahora 0.02 a 0.3 s); la escena anterior ya no se asoma al bajar rápido; sin destello ni aro azul; la capa «Abriendo…» ya no se aplasta (chocaba con la animación `.asoma` de la portada, ahora se llama `previa`); la primera pintura del tlacuache se funde.
- **Pasan en Chrome** (`muestra/pruebas/`): recorrido completo, `salidas` (modo nuevo; también vigila el aro), `temprano`, `lento` y `probar-dedo` a 360. En versiones anteriores de hoy: `toques`, `tarjeta`, dedo a 433 y mantas.
- **Con el procesador frenado 6 veces y un juego abierto en la PC:** portada 29 a 36 cuadros por segundo, salón 30 a 35, lo demás de 51 a 62 (el tlacuache baja a 26 al entrar). La versión `28ff2a34` da lo mismo en el mismo turno (portada 24 a 33, salón 33 a 37): no es un retroceso. Con el juego cerrado, la portada dio 40 a 52 y el salón 58. Falta repetir `mide` con la PC libre.
- **El cruce del agua del canal** lo vio B cuadro por cuadro a 433: parejo.
- **Se suma a los archivos sin uso, para la lista de D:** `plantilla/interactivos/entrar-celula/armado/parte-AAIVBOSP.js`.
- **No se cumple todavía:** «Volver» de la flama a la izquierda (espera a D y C).
- **Sin probar:** celular real, Safari, sonido oído, 10 minutos de memoria (los mide D), `HZ=144` completo (4 medidas no llegaron a 144).
- **Siguiente:** lo que Gato encuentre al jugarla. Después, «Volver» de la flama y el pedestal con el dibujo definitivo.

## 25 dic 2026, 22:05: predecir desde la primera pantalla y clips nítidos

- **Vigente en `diseno/muestra`: `66e8f625`.** Punto 1 escrito y **sin ver en Chrome** (`c17cdb3b`). Punto 2 preparado: el grabador ya saca el tamaño nítido, pero **los 14 clips de la página siguen siendo los de antes**.
- **Punto 1:** la liga y su flecha aparecen en «Una pregunta»; al bajar se conserva lo que el alumno puso. La comprobación nueva está en `muestra/pruebas/probar-dedo.mjs`, sin correr.
- **Punto 2, lo medido:** los clips son de 540×1080 y 1280×720. En un celular de 1220 puntos de ancho se estiran 2.26 veces; por eso se ven borrosos. Se regraban en 960×1920 y 1920×1080 (1.27 veces). Misma toma, mismo encuadre: `laboratorio/tomas/recetas.json`.
- **Fila de Chrome (orden de Gato, 25 dic 22:00):** D primero, luego lo que D necesite, luego G; F graba cuando la fila esté libre, en turnos de menos de 7 minutos. Un vigilante espera a que nadie corra ni espere.
- **Siguiente:** 1) grabar; 2) codificar cuidando el peso y comparar con los de antes; 3) dedo a 433 y 360; 4) fotos a 360, 433, 1366 y 1920; 5) recorrido y medida con el procesador frenado; 6) video. Cada uno en su turno corto.
- **Reglas propuestas en `docs/interfaz.md`** (rama `diseno/muestra`), por aprobar: si parece que se toca, se toca; la predicción va con la pregunta; nada se estira más de 1.3 veces.
- **En pausa:** los bordes de `laboratorio/orillas.js`. No se empezó.

## 25 dic 2026, 23:25: la piedra espera a la predicción; la guía de diseño, pendiente de recibir

- **Vigente en `diseno/muestra`: `0d108a7c`, sin ver en Chrome** (las pruebas las corre el coordinador en la nube: `probar-dedo.mjs`, y `probar-escondidos.mjs` porque también baja la piedra).
- **Hecho:** la piedra no baja hasta que el alumno mueva la liga. Si la toca antes, dice «Primero pon la liga donde crees que llegará el agua.» y la flecha vuelve a señalar la liga. Un toque sin moverla no cuenta. Quien no juega la sigue viendo bajar sola en «Descubre por qué»; si ahí mueve la liga, la piedra sube para predecir sin ver la respuesta. Comprobado sin Chrome, con una página de mentiras: 10 casos.
- **Detenido:** `docs/interfaz.md`, `plantilla/interfaz` 1.2.0 y la portada de Flama. Gato aprobó la guía (25 dic, 23:09), pero `guia-direccion-de-arte.md` y `guia-diseno-codigo.md` viven en el proyecto de claude.ai y este chat no puede leerlo. Se los pedí.
- **Cambia lo de los clips:** solo se graba el de Flama. Los demás esperan a que Gato la vea en su celular. Turnos de menos de 4 minutos, al final de la fila, D primero. El vigilante quedó apagado; no se grabó ningún clip.
- **E espera la 1.2.0** para la probeta: ojo de dos estados con su línea, asa de la liga con número (activa o no), cuatro flechas que se detienen a los 10 segundos y tres respuestas apiladas en celular.

## 26 dic 2026, 01:10: guía, interfaz 1.2.1, «Cómo funciona» y la portada de Flama

- **Vigente en `diseno/muestra`: `ed27fe57`.** Orden del 26 dic, 00:30, en cuatro puntos; la de las 01:25 la sustituye (abajo).
- **1. Guía:** la parte A ya vive en `docs/interfaz.md`; es el único documento que manda.
- **2. `plantilla/interfaz` 1.2.1** (`0218b073`, E avisado): ayudantes, borde de luz del azul y botones de las orillas claros en escena clara. Vista en Chrome a 360, 433, PC y proyector. Pruebas nuevas: `probar-lugar.mjs` (con Chrome) y `probar-contraste.mjs` (sin Chrome, 106 pares).
- **3. Portada de Flama:** el umbral es la pared azul del cono, sin orilla dibujada (`laboratorio/umbral.js`, una imagen de 25 KB). El dedo ladea la flama; «Entrar a la flama» cruza y la práctica abre ya por dentro. **Espera el visto bueno de Gato en su celular. El clip no se grabó.** Las demás portadas no se tocaron.
- **4. «Cómo funciona»:** sin flecha naranja; el asa de la liga lleva el número y una mano invita a bajar la piedra. `probar-dedo.mjs` pasa a 433 y a 360.
- **5. Célula (lo encontró D):** en un equipo lento se quedaba en «Sigue cargando la célula…», porque la muestra tocaba «Empezar» antes de que el botón estuviera conectado. Con la carga retrasada 1.5 s, la versión de antes falla 2 de 2 y la nueva abre 2 de 2 (`probar-escondidos.mjs <salida> tarde`). D avisado.
- **`probar-escondidos` en la PC:** las prácticas abren y cierran limpias. La única falla era una regla vieja que no contaba con la flama en vivo; ya se cambió, y falta repetir el recorrido completo.
- **No se cumple todavía:** los clips de probeta, célula y canal siguen estirados 2.26 veces (la regla propuesta es 1.3); los botones dentro de hojas no llevan borde de luz y `.desliza.ahora` sigue azul (los ve el chat de escenas claras).
- **Sin probar:** celular de verdad, Safari, 10 minutos de memoria.
- **Archivos sin uso, para la lista de D (no se borró nada):** `muestra/clips/probeta-cel`, `probeta-pc` y `tlacuache` (`.mp4` y `.webp`), `muestra/fuentes/graba-probeta.mjs` y `anima-tlacuache.mjs`, `interactivos/entrar-celula/armado/parte-AAIVBOSP.js`. Si Gato aprueba el umbral, también `laboratorio/clips/flama-v.mp4` y `flama-h.mp4`.
- **Cómo se sacó la imagen:** `laboratorio/graba.mjs` con `tam` a doble tamaño, y con ffmpeg se cambió el fondo del laboratorio por la sombra `#050a1c`, sin tocar flama, alfiler ni tubo.
- **Siguiente:** con el sí de Gato, grabar el clip de Flama si todavía lo quiere, y pasar las otras tres portadas a su umbral.

## 26 dic 2026, 01:25: orden nueva, portada de Flama primero y luego interfaz 1.3.0

- **Portada de Flama:** las 12 imágenes (quieta, con el dedo y a la mitad de la entrada, a 360, 433, PC y proyector) se vieron completas y ya las tiene Gato. `probar-umbral.mjs` pasa en los cuatro tamaños. Falta que la apruebe en su celular. **El clip se graba solo después de ese sí.**
- **Verla en la nube:** desde la raíz del repositorio, `git checkout ed27fe57`, `python3 -m http.server 8080` y abrir `/plantilla/muestra/index.html#laboratorio`, miniatura «Flama». Comando sin probar: esta PC no tiene Python.
- **Interfaz 1.3.0, en preparación:** el ayudante sube su cuerpo a 90 % en escena clara (`--v-ayudante`), sin renombrar nada ni pegar el bloque 3. Contraste en verde, 114 pares, y visto en Chrome en los cuatro tamaños (`b3ac44be`). C y E todavía no la toman.
- **Muestrario de la interfaz:** a 360, «Entrar al laboratorio» tocaba las dos orillas de su botón; ya tiene 16.6 px de aire (`6ee2d334`, **lo último subido en `diseno/muestra`**). `probar-interfaz.mjs` pasa completa y ahora también pide ese aire. La portada real ya lo tenía (13.6 px).
- **Visto, sin tocar:** en la portada 3D el vidrio de la probeta casi no se ve y el aro naranja parece flotar. Ya estaba así en la demo entregada (`606bace7`). Gato aprobó esa portada tal cual, así que él decide.
- **Detenido:** la orilla de sombra, «el texto manda», cuidado, peligro y error, «Luz del salón prendida» y `revisaLuz`. Llegan con la `luz.css` que rehace el chat de diseño sobre la 1.2.1, cuando Gato elija la orilla.
- **Siguiente:** 1) con el sí de Gato, el clip de Flama; 2) con la nueva `luz.css`, completar la 1.3.0 y avisar el commit a C y E.

## 26 dic 2026, 02:45: interfaz 1.3.0 completa, con la orilla media

- **Vigente en `diseno/muestra`: `9a8c5a6c`** (incluye el botón a 360, `6ee2d334`). C y E ya tienen el commit. **No se mete en ninguna pieza antes de abrir la fábrica** (orden de Gato).
- **Qué trae:** `luz.css` (se enlaza aparte, después de `ayudante.css`), `luz.js` y `pruebas/revisar-luz.js`; aro de «logrado» con un filo verde hondo en claro; ícono de error (eslabón roto); «Luz del salón prendida» en Ajustes. Ayudante al 90 % en claro y 78 % en oscuro.
- **Lo que se cambió sobre la hoja de la guía:** en proyector la orilla pide 1.55 px por la escala y no 1.5, porque con 1.5 el navegador la dejaba en 2 px en una pantalla densa; el aro de «logrado» en claro se resolvió en `ayudante.css` (la hoja nueva ya no lo traía); el botón claro ya no se mancha al pasar el ratón; el girador de carga no se adelgaza.
- **Medido con densidad real:** orilla de 1.33 px a 360, 1.43 px a 433 y 2.5 px en proyector denso; 2 px en uno de 1920 × 1080. Letra mínima 5.9 a 1; 3.0 con la luz del salón prendida (simulada). `probar-lugar` y `probar-contraste` (118 pares) pasan. Se vieron completas 21 de 25 capturas; las 4 de celular con densidad simulada quedaron sin ver (se vieron las de densidad real). `probar-interfaz` pasa completa con el código final (20 pantallas, teclado, Escape, transparencia y movimiento reducidos).
- **Ojo, para todos:** el probador compartido solo simula la densidad y Chrome recorta los bordes a puntos enteros: en sus capturas de celular una orilla de 1.5 px sale de 1. En un aparato sale completa.
- **Capturas:** `Documents/amoxtli-reunion/muestra-video/interfaz-1.3.0/`.
- **No se cumple todavía:** los clips de probeta, célula y canal siguen estirados 2.26 veces; los botones dentro de hojas no llevan borde de luz; `.desliza.ahora` sigue azul en lo oscuro.
- **Sin probar:** celular de verdad, Safari, proyector y salón reales.
- **Siguiente:** nada nuevo. Esperan a Gato: la portada de Flama en su celular y el vidrio de la probeta en la portada 3D.

## 26 dic 2026, 03:15: vidrio de la probeta y adiós a «En camino» (orden 50)

- **Aprobado por Gato:** interfaz 1.3.0 (congelada: no entra en ninguna pieza antes de abrir la fábrica), portada de Flama vista en su celular, y las tres reglas de `docs/interfaz.md`, que ya pasaron de «Propuestas» a la guía.
- **Vidrio de la probeta en la portada 3D:** faltaba dibujar la mitad del vidrio. El del kit va en dos pasadas (una tiñe, otra pone los brillos) y la portada solo pintaba la primera: sobre lo oscuro no se notaba. Ahora van juntas en una sola (`VIDRIO`, en `plantilla/pagina/graduacion.js`), sin más triángulos ni llamadas. Se tiñe con la lámpara del estante, para que se lea también contra la pared clara del salón y no brinque.
- **«En camino» ya no está en la muestra** (Ciudad, Personajes y Más temas): del Laboratorio se pasa a «Para maestros». Tampoco el botón de Tenochtitlan; la maqueta, en la portada y en el salón, solo dice «Muy pronto».
- **Probador:** D ya tiene el hallazgo de los bordes delgados. Lo hará como opción de `arrancar()`, después de unir blanco frío, y avisa con el commit.
- **Archivos que la muestra ya no usa, para la lista de D (no se borró nada):** se suman `muestra/clips/personajes-{v,h}.{mp4,webp}` (nadie más los usa), `laboratorio/clips/flama-{v,h}.mp4`, `laboratorio/clips/vacunas-{v,h}.{mp4,webp}` y `laboratorio/cuatro/clips/tenochtitlan-{v,h}.{mp4,webp}`. **Estos tres de `laboratorio/` los usa todavía la página del laboratorio** (`laboratorio.js`): no se borran mientras ella viva.
- **Subido:** `diseno/muestra`, `0c32a20d`. **Visto en Chrome** a 360, 433, PC y proyector: vidrio, paso del Laboratorio a «Para maestros» y «Muy pronto». Toques: todo bien. Dibujar cuesta lo mismo (86 llamadas; 97,018 triángulos en celular y 107,770 en PC, antes y después).
- **Recorrido completo de `probar-escondidos.mjs`:** todo bien en 1.8 min, a 433. Nada escondido trabaja, a lo más un marco, y no se baja ningún clip de «En camino». Los seis 404 de sonidos son de mi copia de prueba, que no lleva esas carpetas: los archivos sí están en la rama.
- **Sin probar:** celular real, Safari, proyector y salón reales, sonido, 10 minutos de memoria y 144 Hz.
- **Para después de abrir la fábrica:** (3) Probeta, Célula y Canal con el estilo de Flama: primero una sola, en imagen, y esperar el sí de Gato, sin regrabar sus clips de 540 × 1080; (4) Flama: el cerillo borroso un instante al entrar, y «Volver» a la izquierda (avisar a C o a D si les toca); (5) borde de luz de los botones dentro de las hojas, en la siguiente versión de la interfaz.
