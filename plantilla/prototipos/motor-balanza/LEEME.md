# Prueba del motor: balanza, farol y Soplaluz

Prototipo aislado. No cambia `kit/`, los motores ni la balanza real. Parte de `conectar/sal` db95a41f y `motores/blanco-frio` 9d418754.

- `formas/`: las piezas, hechas por código. La balanza conserva medidas, nodos, pivotes y números del modelo real.
- `motor/hoy.js`: usa `kit/` tal como está. `motor/mejorado.js`: el motor de prueba (con `cuarto.js`, `pintura.js` y `pantalla.js`).
- `motor/mundos.js`: cada lugar es un renglón (Tierra, noche, Luna, Marte): cuarto, sol, ambiente, mesa y gravedad.
- `balanza.html` + `juego/`: la balanza que se juega, con los dos motores y tres calidades. `juego/fisica.js` es el brazo de Ollin con la gravedad como dato. `comparador.html`: farol y Soplaluz.
- `interfaz/`: copia de la 1.3.0 de `diseno/muestra`. Con sus dos pruebas: `revisar-lugar.js` y `revisar-luz.js`.
- `visual/`: el medidor visual (regla 8 de comodidad) y sus ejemplos. Ver «Novena vuelta».
- `pruebas/`: `fisica.mjs` (contra Ollin y contra las masas de balanza.json), `juego.mjs` (juega la práctica completa con el dedo o el mouse, gira la vista y revisa lugar y luz en 24 pantallas), `tarda.mjs` (ms por cuadro), `estampa.mjs`, `publicar.mjs`. Usan Chrome sin tarjeta gráfica, así que sus cuadros por segundo solo sirven para comparar.

## Para retomar en otro chat
Este código se apoya en el resto del repositorio: sobre `prototipos/motor-balanza` 2839dcee (pesar-10), no sobre `main`, que ya cambió y rompe los cambios de texto del empaque.
```
git clone --filter=blob:none -b prototipos/motor-balanza https://github.com/codicevivomx/codicevivomx.github.io repo && cd repo
git checkout 2839dcee && unzip -o /ruta/motor-balanza.zip && npm i --no-save --no-package-lock --ignore-scripts=false esbuild@0.28
bash plantilla/prototipos/motor-balanza/ayudas/armar.sh /tmp/pesar
(cd /tmp/pesar && sha256sum -c --quiet "$OLDPWD"/plantilla/prototipos/motor-balanza/ayudas/huellas-pesar-12.txt)
```
Las ayudas para armar, jugar y fotografiar están en `ayudas/`.

Aviso: al unir las dos ramas, `balanza/armado/balanza.js` quedó como estaba en `motores/blanco-frio` y no se rehízo. No tomar ese archivo de aquí.

## La balanza completa con los dos motores (`completa/`)
Es la pieza real (`interactivos/balanza/`), con su código, sus datos, su guía, sus errores y sus pruebas. No se cambió ni un archivo de ella ni del kit: `pruebas/armar-pieza.mjs` la empaqueta y en ese paso cambia de dónde sale `crearTlahcuilo`.
- `motor/universal.js`: el motor nuevo para cualquier pieza. Lee la escena que la pieza ya armó. Por el tipo de material sabe qué pintar; comparando posiciones sabe qué se mueve; lo que trae su propio sombreador (flama, líquidos, aire caliente, manos, realces, sal) lo dibuja encima con ese mismo sombreador y con la profundidad correcta.
- `completa/tlahcuilo.js`: el interruptor. `T.dibujar` decide con cuál motor pinta. Si el nuevo falla, sigue con el de hoy. En vivo: `__motor.pon({ cual: "hoy" | "nuevo", mundo })`.
- `completa/balanza-modelo.js`, `muestras.js`, `hoy-objetos.js`: las formas con detalle, para los dos motores. Mismas masas, lugares y apoyos.
- `completa/piel.css`: acabado de la interfaz 1.3.0 sobre los controles de la pieza. No quita ni mueve ninguno. `barra.js`: cambiar de motor, calidad, lugar y medir (solo de la prueba; `?limpia` la quita).
- Armar: `node pruebas/armar-pieza.mjs salida balanza`. Sirve igual con `mechero`, `ph`, `separacion`, `termometro`, `dinamometro`, `prensa-jeringas`, `estereoscopio` y `microscopio-demo`: abren y se ven, sin formas nuevas.
- Publicar: `UNO=1 node pruebas/armar-pieza.mjs salida balanza` y luego `node pruebas/empacar.mjs salida`. Los paquetes van como texto en `.json`: el visor de páginas rechaza los `.bin`.
- Pruebas: `completa.mjs` (toda la práctica con el dedo), `parpadeo.mjs` (salto entre cuadros seguidos; límite 0.3 %). La prueba oficial de la pieza se corrió sobre esta página: resultados en el mensaje de entrega.

### Qué le falta al motor
- **`entrar-celula`** y los mundos de historia no dibujan con `T.dibujar`: todavía no pasan por aquí.
- Líquidos: se ven, con el sombreador de hoy. No doblan la luz ni quedan bien detrás del reflejo de su vaso.
- Lo que trae su propio sombreador no hace sombra sobre la mesa.
- «De cerca» del kit (`pintarZona`) sigue con el motor de hoy.

## Cómo se maneja (reglas de `docs/interfaz.md` y de `kit/camara.js`)
- Lo que se agarra manda: si el dedo cae en una pieza o a menos de 20 px, la mueve. Fuera de ahí, gira la vista.
- Un dedo gira; dos dedos o la rueda acercan hacia donde apuntas, sin cambiar el ángulo de visión; en PC, clic derecho o Shift recorre. Doble toque en algo lo encuadra; en lo libre, regresa. Con teclado: flechas, + y −, 0.
- El horizonte va derecho. La cámara no entra en la balanza ni baja de la mesa.
- La muestra sigue al dedo desde cualquier ángulo y pasa por encima de todo (`loma` y `bajoDedo` en `juego/juego.js`). Si la sueltas en la mesa, ahí se queda. Las pesas siguen la dirección que tienen en la pantalla.
- Nada se resuelve con un toque. Los botones equivalentes están en Ajustes, Controles alternativos.
- La predicción se contesta moviendo una marca junto a la aguja, y la marca se conserva hasta el final.
- Sin sonido: ninguno entra sin que se oiga y se apruebe.

## Qué falta en la interfaz 1.3.0 (para quien la cuida)
- El botón azul apagado sigue azul y su letra no se lee (1.7 a 1). Aquí se corrigió en `balanza.html`.
- Un ícono para «volver a la vista del paso». El de aquí está dibujado en `juego/juego.js` (`CENTRAR`).
- Un velo abajo, detrás de los botones: sobre la mesa azul, el azul y el vidrio claro perdían su orilla.
- `revisaLugar` no conoce `.pestanas` como grupo (marca «juntos») y `revisaLuz` cuenta lo que tiene opacidad 0.

## Qué habría que agregarle al motor, y a quién
- **Tlahcuilo:** capas (guardar lo quieto y repintar solo el pedazo que se mueve), sombra real con un modelo sencillo, cuarto reflejado, calcas de grabados, luces que alumbran, vidrio y agua que doblan, mundos como datos, vértices de 16 bytes. Afecta a todas las piezas 3D; se puede pasar por partes. Al poder girar salieron tres cosas que también le tocan: un tope a los reflejos anchos (`manso`, si no, la ventana quema la mesa vista de lado), la mesa que se funde con el cuarto en vez de cortarse en una raya, y guardar el mapa de sombra mientras solo se mueve la cámara.
- **Ollin mecánica:** que la gravedad entre como dato. Hoy es fija (9.80665). Afecta a balanza, dinamómetro y prensa.
- **kit/pieza/detalle.js:** `hayAlgo` revisa solo la columna del centro del círculo. Si ahí cae una parte lisa, avisa «salió vacío» sin que haya falla.
- **Números grabados:** el «1» parece una raya más. Viene del modelo de la balanza.
- Solo de la balanza: las formas nuevas, las monedas genéricas, la botella y la vista a 17 grados.

## Segunda vuelta: una práctica con la interfaz 1.3.0 (`completa/cara/`)

La balanza real sigue debajo, entera y con sus motores. La «cara» es una capa encima: pone cámara, textos, botón de abajo, mano y círculos, y le pregunta lo demás a la pieza. Los archivos de la pieza no cambian: `pruebas/armar-pieza.mjs` hace los cambios de texto solo en el paquete.

- Armar: `CARA=1 UNO=1 node pruebas/armar-pieza.mjs salida balanza`. Probar: `node pruebas/moneda.mjs salida fotos "motor=nuevo&calidad=ligera&limpia" 433 872 1`.
- **Círculos de cerca:** el modelo real visto con otra cámara (`circulos` y `mueveCirculo` en `completa/tlahcuilo.js`). La pesa roja se mueve también desde el suyo.
- **La mano:** arrastrarla es arrastrar su objeto. El gesto se manda con otro número de dedo; con el mismo, `setPointerCapture` del lienzo se quedaba con el dedo de verdad.
- **Tinta:** el ancho se leía por puntos enteros y la línea brincaba de 1 a 2. Ahora se corre un poco en cada cuadro del afinado (`uAzar`). Mientras algo se mueve sigue como antes.
- **Números de los brazos:** `legible()` en `formas/balanza.js` los agranda y engorda las rayas. Ninguna raya cambia de lugar.
- **Yollotl etapa 1** (`completa/cara/yollotl.js` y `cierre.js`, copias de `motores/yollotl` abd56d3e): con la portada encima, o con el cuaderno a pantalla llena, la pieza queda tapada. No dibuja, no suena y sus relojes esperan. Al cerrar suelta la tarjeta gráfica. Los relojes sueltos de `caquiztli.js`, `paneles.js`, `prueba.js`, `sonido.js` y `balanza.js` pasan por él al empaquetar. Prueba: `pruebas/yollotl.mjs`.
- **Sonidos:** los mismos de hoy, ninguno nuevo. Prueba: `pruebas/sonidos.mjs`.

- **Hacia dónde falta:** al llevar algo al platillo, el texto dice si quedó atrás, delante o a un lado. En una pantalla plana puede verse encima y estar 40 cm atrás (pasaba a 360).
- **Los círculos se quedan mientras se escribe** la masa, si caben. A 360 × 740 caben.
- **Quieta no dibuja, también en un aparato lento:** el motor deja de afinar a los 1.2 s de quedar quieta (`prisa`) y no afina lo quieto mientras algo se mueve si el cuadro tarda más de 34 ms.
- Página para un celular: `CPS=1 CARA=1 UNO=1 node pruebas/armar-pieza.mjs carpeta balanza` y `node pruebas/empacar.mjs carpeta`. Ningún `.glb` ni `.mp3` queda suelto. Ver «Tercera vuelta».

- **Pruebas de la segunda vuelta** (Chrome sin tarjeta gráfica, una a la vez). Oficiales: 226 revisiones bien y 3 fallas (10 de 13 grupos limpios). `lectura`: 1 falla que ya trae la balanza real («caben enteros en el panel»). `sal` y `niveles`: 1 falla cada uno, solo en 1366 alta y 1920 deluxe, porque ahí cada cuadro tarda demasiado. `maestro` se detiene por su cuenta, igual que en la balanza real. `tecnica`: no terminó en 15 minutos; en 390 falla «la perilla avisa al llegar al tope» y la real pasa 35 de 35. Con 2 cuadros por segundo el dedo brinca más de media vuelta entre uno y otro.
- **Rapidez contra el motor de hoy, sin tarjeta gráfica** (390 × 844, nitidez 3, moviendo una pesa 3 s): ligera, 49 cuadros contra 49; alta, 6 contra 14. En un celular de verdad está por medirse.

## Tercera vuelta (27 dic): medir en un celular y girar más ligero

**El motor sigue en prueba.** Meta: 60 cuadros por segundo al girar, en alta, medidos en un celular de verdad.

- **Tira de prueba** (`completa/cara/medidor.js`, solo con `CPS=1`): motor nuevo o de hoy, ligera o alta, mano azul o la de hoy, sonido de la moneda y cuadros por segundo. «Medir» gira la vista 4 s con cada combinación y da un texto para copiar.
- **La mano del personaje, en azul** (`completa/manos/`, estilo `azul`). Entra desde abajo; al leer se queda casi en puro contorno.
- **Alta, más barata al girar.** Sin tarjeta gráfica, con la nitidez que el motor elige ahí: de unos 410 ms por cuadro a 75. A la misma nitidez cuesta 67 ms contra 35 del de hoy (`llvmpipe`: solo sirve para comparar). Se quitó:
  - el suavizado ×4 de la tarjeta: la tinta ya suaviza;
  - lecturas de sombra de más donde todas coinciden, y la lectura con seis derivadas;
  - **la luz de la mesa se calcula una vez** (`luzMesa` en `motor/mejorado.js`, 1 mm por punto) y se lee de ahí mientras nada más se mueve la cámara;
  - **la tinta solo se busca en el rectángulo donde hay pieza** (`dondeHayPieza`); alrededor va una pasada sencilla (`FS_LISO`);
  - el resplandor hace la misma cuenta con 4 y 16 lecturas en vez de 16 y 49, y la última pasada ya no mezcla cuando es entera.
- **La nitidez baja sola** al girar si el aparato no alcanza, y vuelve a subir. En ligera no baja de 1 por punto: abajo de eso los números de los brazos se deshacían.
- **Vidrio que guarda algo** (`revisaVidrios` en `motor/universal.js`, `uGuarda` en `motor/pintura.js`): si dentro cabe algo que se lee, el vidrio casi no refleja de frente, no dobla y no tapa la tinta de lo de adentro. Dibuja su propia orilla, solo la de afuera. En el dinamómetro se leen el resorte, el disco y las marcas; en la balanza no cambia nada.
- **Una sola escala: la mesa firme de 1.30 × 0.70 m** y 5 cm de grueso, a su tamaño real, en los dos motores. En `pruebas/armar-pieza.mjs`, `__mesaFirme` da sus orillas desde el centro de la balanza ya al frente: x de −0.80 a 0.50, z de −0.40 a 0.30. El motor nuevo la recorta y le busca el canto en el mismo sombreador (`bordeMesa`); el de hoy usa una caja (`lugar` en `motor/hoy.js`). Sin `firme`, la mesa se funde a lo lejos, como antes: farol, Soplaluz y dinamómetro no cambian. No hay fondo nuevo: abajo de la mesa se ve el mismo cuarto borroso.
- **La balanza guardada va 20 cm atrás**, no 36: con 36 se salía por el fondo. Por eso su vista se acerca y el dedo recorre lo justo (la pieza pedía 60 px y ahí hay 41).
- **Tamaños:** balanza 44.3 × 16.2 × 15.2 cm, moneda de $10 28 mm, vidrio de reloj 75 mm. La piedra creció 9 % por lado: 86.4 g de roca son 33 cm³ y daba 25. Su masa no cambió. En celular, la piedra y el crisol se recorrieron 3 cm hacia adentro: quedaban a menos de 2 cm de la orilla.
- **Coral** es el color de lo que se lee (el disco, la marca de la pesa): un poco más vivo y con menos cielo encima.
- **La perilla del cero:** `kit/gestos.js` (`crearGiro`) no cuenta los brincos de más de 90° y suma a lo más 30° por aviso. Si el aparato dibuja lento, el navegador junta varios movimientos en un aviso y se pierden. Aquí la balanza lee también los juntados (`getCoalescedEvents`). Con la página frenada a 2.5 cuadros por segundo, antes no avisaba del tope y ahora sí.
- **Sonido de la moneda.** El de hoy es «clavo sobre rejilla de metal» (`separacion-tela-d`): casi toda su fuerza está abajo de 650 Hz y en una bocina de celular casi no se oye. La tira deja oír tres que ya estaban en la sala, CC0, al mismo volumen que la pesa. **Queda el de hoy hasta que Gato elija.**

| Sonido | Archivo | En la salida | Sin lo de abajo de 650 Hz |
|---|---|---|---|
| La pesa (de comparación) | `separacion-pesa-d` | pico 0.21 | −33 dB |
| De hoy | `separacion-tela-d` | pico 0.15 | −61 dB |
| N.º 1, toques de metal | `balanza-fiel-tope-c` | pico 0.19 | −23 dB |
| N.º 2, moneda que se coloca | `balanza-muestra-d` | pico 0.20 | −25 dB |
| N.º 3, pesas que se colocan | `prensa-jeringas-pesa-b` | pico 0.22 | −22 dB |

### Qué habría que agregar, y a quién
- **kit/gestos.js, `crearGiro`:** leer los movimientos juntados. Afecta a balanza y mechero.
- **balanza.js:** `LUGAR` −0.20, `MESA` z de −0.36 a 0.26, la vista «guardada» más cerca y 26 px en vez de 60 para llevarla. Son cinco cambios de texto en `pruebas/armar-pieza.mjs`.
- **Tlahcuilo y la fábrica:** la mesa con su medida como dato de cada pieza. Afecta a todas las que tienen mesa.
- **Caquiztli:** el evento de la moneda, aparte del de las demás muestras. Hoy el mismo archivo suena para todo lo que es «metal · golpe suave».
- **Tlahcuilo:** un vidrio que guarda algo que se lee no refleja de frente. Afecta a dinamómetro, probeta, termómetro y prensa.
- **Kit de manos:** el estilo azul. La versión del kit la hace A.

### Pruebas de esta versión (27dic-7)
Chrome sin tarjeta gráfica, una a la vez. **Nada de esto dice cómo va en un celular.**
- Propias: práctica de la moneda con el dedo a 433 y 360, práctica completa en alta, sonidos, «tapada» no gasta y parpadeo (máximo 0.1 %, límite 0.3 %): todas bien. La página empacada abre a 433, 360 y 1366.
- Oficiales de la balanza, 6 de 13 grupos. `visibles` 36 de 36, `guia` 30 de 30, `niveles` 20 de 20, `tecnica` completa (360, 390, 412 y 1280).
- `lectura`: 1 falla que ya trae la balanza real («caben enteros en el panel»). `sal`: 1 falla a 1366 en alta, por lentitud (15 cuadros en toda la frotada).
- Dos esperas agregadas a mi copia de la prueba, porque aquí cada cuadro tarda hasta 270 ms: a que caiga el último grano de sal, y a que la cámara termine de acomodarse al cerrar la guía (22 cuadros con cualquiera de los dos motores).
- No se repitieron los otros 7 grupos; en la vuelta anterior pasaron, salvo `maestro`, que se detiene igual que en la real.

### Dónde queda cada función de la balanza
| Hoy | Aquí |
|---|---|
| Empezar | Portada. Al volver dice «Seguir pesando» |
| Guíame: tarjeta, flecha y contorno rojo | Título, un renglón y la mano. Se apaga en Ajustes, «Ayuda paso a paso» |
| Lista de pasos y barra 1/16 | **No se ve** en la práctica de la moneda (son 4 pasos). Sigue en las otras prácticas |
| Menú de prácticas (4) | Ajustes, «Otras prácticas». Abren con la interfaz de hoy, entera |
| Muestra, lista de muestras (11) | «Pesar otra cosa». Sal y crisol abren su práctica; el vidrio de reloj va con la sal |
| Platillo vacío | Llevar la cosa a la mesa, o «Mover con botones», «Quitar» |
| Vista Ver todo | Regresar |
| Vista Brazos | Sola, al soltar la moneda; o «Volver a las pesas» |
| Vista Fiel | Círculo «La aguja, de cerca» |
| Vista Platillo, pasar el paño | Ajustes, «Limpiar el platillo» |
| Vista Cero, girar la perilla | Ajustes, «Ajustar el cero», con el círculo de la aguja |
| Leer los brazos, dibujo plano | La misma balanza, con «La pesa roja, de cerca» |
| Escribir la masa | Botón azul, cuando la aguja llega al 0 |
| Ver la suma | Ajustes. Dice los tres números, no el total |
| Lectura real | Ajustes, «Una lectura real» |
| Controles alternativos: 500, 100, 10 g y cero | Ajustes, «Mover con botones» |
| Pesas a cero | Ajustes |
| Guardar y sacar la balanza | Ajustes, «Guardarla»; o arrastrarla de la base, como hoy |
| Conocer, recorrido y fichas | Ajustes, «Conocer las partes» |
| Ponte a prueba: preguntas y retos | Ajustes. Un reto abre con la interfaz de hoy |
| ¿Por qué? | Al acertar, junto a «Pesar otra cosa» |
| Avisos y errores de cuidado | Hoja arriba del botón |
| Mi cuaderno | Arriba a la derecha, a un toque |
| Resumen de la sesión, borrar | Ajustes, «Mi sesión» |
| Soltar | Igual: la moneda sigue en la mano hasta tocarlo |
| Sonido, manos | Ajustes. Volumen, estilo de mano, letra grande y contraste: Ajustes, «Más ajustes» |
| Misterio y bienvenida | **No salen** aquí: la práctica empieza directo |
| Estilo A / B | Fuera: ya no se usa |
| Girar, acercar, llevar la base, frotar, recargarse | Igual, con el dedo |
| Motor, calidad, salón, cuadros por segundo y medir | Ajustes. Solo de esta prueba |

## Cuarta vuelta (27 dic): la estación Pesar (`completa/pesar/`)

Se arma con `PESAR=1 CARA=1`. Lo demás no la lleva: sin esa bandera, la balanza quieta sale igual que antes, punto por punto (433, ligera y alta). Un solo cambio también le toca: en ligera, el arranque del giro ahora se funde en 130 ms.

- **La mesa a su tamaño real** (1.30 × 0.70 m, cubierta a 0.80): piedra gris con chispas claras y amarillas, canto amarillo y dos cajoneras, todo en el sombreador (`FS_MESA_E`). Al trabajar baja 74 % su moteado, las chispas pierden el amarillo y **el canto se pierde** en el color de la piedra. La orilla se va de foco según qué tan lejos queda de lo que se mira.
- **El laboratorio de atrás no es una foto pegada.** Son imágenes redondas hechas a escala con el mapa de Diseño, desde los lugares donde de verdad se mira. El motor calcula en qué punto de la pared cae cada mirada (`lejos`), así que al mover la cabeza cada pared avanza lo suyo. Al trabajar: desenfoque de 1.5 a 1.8°, mitad de color y quieto. Se hicieron con un trazador propio (`hacer/`): sin Blender ni créditos.
- **El móvil,** completo y unido: brazo grande de 34 cm, en el lugar de la imagen vigente de Diseño. 6 × 24 = 4.5 × 32, 3 × 15 = 1.5 × 30, 1 × 20 = 2 × 10. Cada brazo es un resorte con freno. Se dibuja aparte (`estacion.js`) y solo si se ve: al pesar no cuesta.
- **Su momento** (`pesar.js`): la aguja llega a la raya, el dedo ya no está, los ojos suben, el móvil se nivela y la vista regresa. 0.5 s de subida, 1.5 s arriba. Una vez por pesada; un toque lo salta; con «menos movimiento», difuminado.
- **Tus ojos.** Al llegar, las cámaras de `laboratorio-que-sorprende.md`; al trabajar, 62° en celular y 46° en PC. Para ver más grande se acerca la cabeza. **La cabeza no se mueve con el dedo abajo:** si la pieza lo pide, espera (`frena`).
- **Soltar manda.** Levantar el dedo nunca suelta. Sobre el platillo los ojos se acercan y Soltar pasa de vidrio a azul.
- **Un solo botón azul,** «Pesar algo»: un toque y la balanza ya está al frente, en cero. Arriba a la izquierda, Menú; Regresar solo dentro de algo. «Pesar otra cosa» ya no estorba al pesar: es «Qué pesar», en el Menú.
- **La lámpara** alumbra desde arriba. En las vistas de Diseño queda fuera del cuadro; se ve en «La mesa».

### Por qué daba 56
En el celular de prueba, 56 en alta y en ligera, y las demás piezas 59 o 60. **No es la tarjeta** (daría distinto en cada calidad) **ni el cálculo:** girar cuesta unos 3 ms de procesador por cuadro, y frenándolo ocho veces no baja de 59. **Lo que solo tenía la balanza era la tira de prueba,** que cambiaba su número cada 0.3 s: 3.3 veces por segundo. Si cada cambio atrasa un cuadro, 60 − 3.3 = 56.7. Es una deducción: aquí no hay tarjeta gráfica para verlo. Ahora el contador se detiene al medir, y «Medir» prueba en alta con contador, sin vidrio y sin lo que se pinta encima, para que el aparato lo diga.

### Cuánto pesa
| Qué | Peso |
|---|---|
| Imágenes del cuarto: trabajar, llegar y la mesa completa (esta solo si se mira) | 6, 13 y 12 KB |
| Código de la estación, comprimido | unos 7 KB |
| Portada mientras abre | 33 KB en celular, 28 en PC |
| Girar, contra la versión anterior (sin tarjeta gráfica, solo para comparar) | alta 90 ms contra 97; ligera 39 contra 37 |

### Qué habría que agregar, y a quién
- **kit/camara.js:** el ángulo de la cámara como dato de la práctica, que valga para toda la pantalla y no para la franja libre; y poder mirar arriba del instrumento (hoy la mirada se queda dentro de su caja). Afecta a todas.
- **balanza.js y las demás:** `irA` pregunta si hay un dedo abajo antes de mover la cabeza; el tiempo entre vistas es un dato.
- **Tlahcuilo:** una estación por mesa: sus imágenes, su material y su objeto. `crearEstacion` ya es una pieza aparte.
- **Diseño:** confirmar las posiciones de las otras mesas y muebles en `hacer/traza.c`; el mapa no trae todas y varias las puse yo.

### Pruebas de esta versión (pesar-2)
Chrome sin tarjeta gráfica, una a la vez. `pruebas/estacion.mjs` juega todo con el dedo (433 en ligera y en alta, 360 en alta; la página empacada, a 433): 27 de 27. La práctica de la moneda sin la estación, otra vez a 433 en ligera: bien. `pruebas/estacion-momento.mjs`: saltar con un toque, «menos movimiento», Menú y PC a 1366: 21 de 21. Parpadeo: máximo 0.24 % en alta y 0.09 % en ligera (límite 0.3 %); en ligera, empezar a girar daba 1.3 % desde antes y se corrigió. Con el dedo abajo, la cámara se movió 0.00 mm.
**Sin comprobar:** nada en un celular de verdad; ni calor ni batería; lector de pantalla; proyector. Tampoco las pruebas oficiales de la balanza sobre esta mesa, ni la práctica jugada completa a 1366. Las otras cuatro prácticas abren con la interfaz de hoy sobre esta mesa: las vi abrir, no las jugué.

## Quinta vuelta (27 dic): el cuarto de Diseño, la visita completa y la aguja de frente (`completa/laboratorio/`)

**Recorrido:** ves el laboratorio desde la esquina → tocas «Pesar» → llega el personaje y entras a sus ojos → «Pesar algo» → traes la balanza con las dos manos y Soltar → pesas → el móvil se nivela → la aguja a la altura de los ojos, con «Seguir» → «¿Cuánto marca?» → la guardas → sales y te da la masa → vuelves al laboratorio. «Rápido» se salta todo con un toque.

- **Dos cuartos, nunca juntos.** El laboratorio en vivo y la mesa con la balanza usan la misma pantalla y se turnan. Entre uno y otro la pantalla se aclara, se suelta uno y entra el otro.
- **El cuarto en vivo** sale de `el-cuarto.glb` de Diseño y de los instrumentos reales aligerados: 78 mil triángulos en `cuarto.bin`, con la luz ya calculada (`hacer/`). Solo sirve para la esquina, la llegada y la salida.
- **Al llegar:** las seis caras de Diseño. No salen en espejo. Izquierda y fondo van a 2048; las cuatro lisas, a 896.
- **Al trabajar:** de la imagen de 4096 se saca una sola vez el fondo borroso y se suelta. En ligera y alta se abre a la mitad, porque de todos modos va borrosa.
- **La aguja de frente:** ojos a 0.908 m del piso, a 35 cm en celular y 50 en PC, con 62°.
- **El toque no se pierde:** si el cuarto se está cambiando de calidad, «Pesar» espera a que acabe.

### Cuánto pesa y cuánta memoria usa
| | Ligera | Alta |
|---|---|---|
| Cuarto en vivo | 7 MB | 22 MB |
| Al llegar | 11 MB | 44 MB |
| Trabajando | 7 MB | 7 MB |
| Lo más, al cambiar de uno a otro | 19 MB | 55 MB |

Por descargar: laboratorio 0.9 MB (591 KB la geometría), caras de la llegada 372 KB, fondo de trabajo 224 KB. Son cuentas de lo que se le pide a la tarjeta, no una lectura del aparato.

### La entrada a la mesa, sin pantalla vacía (pesar-6)
Entre un cuarto y otro se ve la última imagen, desenfocada (`retrata`, `#lab-foto`), y se difumina cuando lo que sigue ya está pintado. «Pesar algo» sale hasta entonces. Las caras se bajan en el laboratorio, la de enfrente se abre durante la caminata si cabe en el límite, y las demás entran después, para cuando giras a ver el cuarto. Las caras lisas van a 896 y todo va ya a la medida que se usa. Contando también las imágenes abiertas que esperan, lo más es 55 MB en alta y 19 en ligera.

| Aquí, sin tarjeta gráfica, a 433 | Antes | Ahora |
|---|---|---|
| Alta: del toque a la mesa | 6.0 s | 3.8 s (2 s son la caminata) |
| Alta: en blanco | 3.3 s | nada (0.8 s con la imagen desenfocada) |
| Ligera: del toque a la mesa | 4.9 s | 3.3 s |
| Ligera: en blanco | 2.4 s | nada (0.5 s desenfocada) |

`pruebas/entrada.mjs` lo mide, también con red lenta (`LENTA=ms`) y sin las caras (`SIN=1`: abre con el fondo borroso).

### Medir, ahora con el tiempo libre
60 es el tope de la pantalla, así que no dice qué tan cerca está del límite. «Medir» apaga el contador y dice **cuánto trabaja** en cada cuadro y **cuánto queda libre** de los 16.7 ms: dibuja cuadros seguidos y espera a que la tarjeta termine cada uno. Suma página y tarjeta una tras otra, así que cuenta de más. No cuenta lo que tarda el navegador en juntar los botones con la imagen; por eso también dibuja **todo al doble** y vuelve a contar. Y lo repite **sin el cuarto de atrás**, que es lo primero que se simplificaría.

Sin tarjeta gráfica, solo para comparar contra la versión que se midió en el celular (60 en alta): alta 72 a 76 ms contra 69 a 71; ligera 41 contra 37. Llegó a costar 81: afuera de la mesa se calculaban ocho miradas a los cajones, que trabajando ya no se ven.

### Qué habría que agregar, y a quién
- **kit/camara.js:** su caja se queda con la balanza al fondo y corre el punto de mira 7 cm. Afecta a las piezas que se traen.
- **Maitl:** tomar la base desde cualquier punto, con las dos manos, y que Soltar también valga para ella. Afecta a las que se traen: balanza, microscopio y estereoscopio.
- **kit/pieza (aviso de «vista vacía»):** revisar solo si de verdad se pintó en ese cuadro. Afecta a las que comparten pantalla con el laboratorio.
- **Tlahcuilo:** cuarto en seis caras o borroso según la vista, y soltar uno al entrar el otro. Afecta a todas las mesas.

### Fuera, a propósito
Hoja de Prácticas y Retos al llegar, «Ponme un reto», pizarrón al volver, las otras mesas (dicen «todavía no abre») y las rayitas del título. Techo y pared derecha del cuarto en vivo solo existen vistos desde adentro.

### Pruebas de esta versión (pesar-5)
`pruebas/laboratorio.mjs` (la visita), `pruebas/estacion.mjs` (la práctica con el dedo), `pruebas/estacion-momento.mjs` (saltar, menos movimiento, Menú y PC), `pruebas/prisa.mjs` (tocar antes de tiempo) y `pruebas/parpadeo.mjs`. **Sin comprobar:** el celular con este cuarto; calor y batería; lector de pantalla; proyector; las otras prácticas entrando desde el laboratorio.

## Sexta vuelta (28 dic): la pintura de Diseño en la mesa Pesar (`motor/suave.js`)
**Meta:** que la balanza, el móvil, la mesa y la mano queden como las imágenes de Diseño. La receta es suya: `claude/pintura-suave.md`. Es «Ahora» en el botón «Pintura». Cambia en vivo la pintura, el modelo y la mano. **Desde la séptima vuelta ya no es la base.**

**Qué se quitó, porque se duplicaba:** la sombra de una pieza sobre otra, los rincones oscuros, el brillo de orilla, la línea en cada unión, el resplandor, los bordes oscuros de la pantalla, el grano y los tres tonos. Queda la luz de Diseño, una sombra suave al pie y la silueta.

| Parte | Cómo quedó |
|---|---|
| Luz | Su «Fórmula corta» con `luzPesar` y exposición 1. No hay mapa de sombra que dibujar |
| Modelo | El `.glb` del kit, sin cambios: es el que usó Diseño. El mío, con más detalle, queda en «Antes» |
| Esferas | Aparte: rugosidad .26, metal .12, y sus cuatro paneles de reflejo calculados en el dibujo |
| Contorno | Solo la silueta, del lado de atrás. En alta se busca en la profundidad; en ligera es la copia volteada, nunca de menos de 1.2 puntos. Las reglas no llevan |
| Mesa | `#5b6c84` con pecas de tres colores, dibujadas aquí una vez (0 KB). Al trabajar se pierde hacia ti |
| Cuarto de atrás | 52 % de color y velo claro de 38 %, como su montaje. Un poco menos borroso que en pesar-6 |
| Mano | Sus tres tonos, 78 a 96 % de frente y 45 % en la manga, sin rayas. Se calcula qué transparencia da lo mismo sobre la mesa y sobre un costado claro |

**Lo que no es igual, a propósito:** los números y las rayas de las reglas van más oscuros, para que se lean. Sobre blanco puro la mano se ve más llena. Las monedas no vienen en la receta: se oscurecieron para que su oro no saliera amarillo limón. La mesa no refleja la balanza.

**Se nota más:** el polvo que la práctica deja en el platillo al quitar la moneda. Ya estaba; en el platillo gris no se veía.

### Medido contra Diseño, con su misma cámara
Diez puntos lisos de «Ajusta el cero», de 0 a 255 (`pruebas/receta.mjs` y `pruebas/puntos.py`): **10 de 10 a 8 o menos**, en alta y en ligera. Antes: 2 de 10. Esferas al llegar, siete puntos cada una: 16 de 28 a 8 o menos; las diferencias grandes están arriba, donde cae el brillo. La viga y la perilla llevan su color un poco más oscuro que en la receta: la fórmula corta aclara lo oscuro, como avisa Diseño.

### Cuánto cuesta (sin tarjeta gráfica: solo para comparar)
| | pesar-2, la que dio 60 en el Moto | pesar-6 | pesar-7 |
|---|---|---|---|
| Alta, girando | 67 a 69 ms | 68 a 74 ms | 41 ms |
| Ligera, girando | 33 a 37 ms | 36 a 41 ms | 29 a 30 ms |

### Qué habría que agregar, y a quién
- **`kit/npr.js` (C):** la misma fórmula; Coordinación ya la probó allá. Afecta a todas las piezas.
- **`kit/manos.js` y `manos/personaje.js` (C):** el estilo «diseno» y `comoDiseno()`, que imita la mezcla en luz de Diseño sin cambiar cómo se pinta la mano. Afecta a toda pieza con mano azul.
- **`interactivos/balanza`:** nada. No cambian masas, datos ni modelo.

### Pruebas de esta versión (pesar-7)
Práctica completa con el dedo en alta y ligera a 433; visita completa en alta a 433 y a 1366 y en ligera a 360; momento del móvil, menos movimiento, Menú y otra pesada; tocar con prisa; parpadeo .14 % en alta y .03 % en ligera (límite .3 %). «Ahora → Antes → Ahora» regresa idéntica, punto por punto. **Sin comprobar:** el Moto, calor, batería, proyector y las otras prácticas con esta pintura.

## Séptima vuelta (28 dic): «Mezcla», la base es «Antes» (`motor/mezcla.js`)
Gato comparó y en la balanza prefirió «Antes»: se ve de más calidad. «Mezcla» es el mismo dibujo y el mismo modelo de «Antes», con siete cambios. Era la que abría; ahora abre «Fuerte» (octava vuelta). El botón «Pintura» recorre Antes, Mezcla y Ahora (o `?pintura=antes|mezcla|ahora`).

**Regla:** ningún cambio quita detalle ni hace que un material deje de parecer lo que es.

| Parte | En «Mezcla» |
|---|---|
| Modelo, acero, partes oscuras, monedas, vidrio, números, polvo, cuarto de atrás | Los de «Antes», sin tocar |
| Lo blanco (base, poste, rieles, reglas) | Volumen suave: arriba casi blanco, costado gris azulado. La luz se comprime para que la base conserve su curva; con la fórmula de Diseño tal cual se quemaba |
| Sombra en la mesa | A la mitad de fuerza y con orilla de 8 mm |
| Sombra sobre lo blanco | No hay: dejaba manchas con picos en el poste y junto al cero de la aguja. Sobre el metal sigue |
| Mesa | Un tono entre las dos, con pecas a dos tercios de su tamaño y más tenues |
| Contorno | 78 % de lo que medía |
| Esferas | Las de «Antes», con el color 12 % más lejos de su gris y 5 % más claro |
| Mano | La tenue de «Ahora» |

**Cómo está hecho:** `mezcla.js` cambia renglones del texto de `pintura.js` al arrancar. Si uno de esos renglones ya no está, avisa con un error. Por eso «Antes» no se puede alterar desde aquí.

### Cuánto cuesta (girando, sin tarjeta gráfica: solo para comparar)
| | pesar-2, la que dio 60 en el Moto | Antes | Mezcla | Ahora |
|---|---|---|---|---|
| Alta | 69 a 82 ms | 75 a 76 ms | 66 a 68 ms | 44 a 46 ms |
| Ligera | 37 a 38 ms | 40 a 41 ms | 37 a 38 ms | 30 a 33 ms |

Cuesta menos que «Antes» porque lo blanco ya no busca sombra ni parte su reflejo en escalones.

### Pruebas de esta versión (pesar-8)
«Antes» y «Ahora» salen idénticas a pesar-7, 0 puntos distintos. Con «Mezcla»: práctica completa en alta a 433; visita completa en alta a 433 y a 1366 y en ligera a 360; momento del móvil, menos movimiento, Menú y otra pesada; tocar con prisa; parpadeo .14 % en alta y .03 % en ligera (límite .3 %). **Sin comprobar:** el Moto, calor, batería, proyector y las otras prácticas.

## Octava vuelta (28 dic): «Fuerte» y todas las prácticas (pesar-9)
A Gato le gustó la limpieza de «Mezcla», pero las sombras de «Antes» le dan más calidad. «Fuerte» es «Mezcla» con la sombra de «Antes». Es la que abre. El botón «Pintura» recorre Antes, Mezcla, Fuerte y Ahora (o `?pintura=antes|mezcla|fuerte|ahora`). Las otras tres no cambiaron. **Falta elegirla.**

**Regla de Gato:** mejorar el aspecto no es cambiar el diseño. Aquí solo cambian sombra, luz y color.

| En «Fuerte» (`motor/mezcla.js`, `FUERTE`) | Mezcla | Fuerte |
|---|---|---|
| Lo que deja pasar la sombra | .52 | .12 |
| Orilla de la sombra | 8 mm | 4.5 mm |
| Mesa, donde da la luz | 1.62, 1.58, 1.46 | 1.16, 1.13, 1.07 |
| Lo blanco, qué tan alto sube | .44 | .46 |
| Contorno de las reglas | Completo | Solo por fuera donde hay números (`uRegla`, `motor/pantalla.js`) |
| Números de las reglas en ligera | Igual que el resto | Con más tinta, .66 |

**La línea que pisaba los números:** el canto de abajo de cada regla es también una orilla, y su línea caía encima de los números. Ahora, sobre lo blanco de las reglas, la línea se dibuja solo del lado de afuera. No cambian forma, medidas ni números.

**La señal del platillo (`completa/pesar/brillo.js`):** era un disco amarillo de orilla dura que pintaba la viga. Ahora es un brillo azul difuminado, pegado a la orilla por dentro. El acero se ve.

### Lo que cambió al jugar
- **Las prácticas del Menú** (sólido, monedas, polvo y crisol caliente) todavía usan la interfaz de la pieza. Con la cámara de esta mesa fallaban: la pesa por mover quedaba fuera de la pantalla, la base no se asentaba al guardarla, la tarjeta tapaba el platillo, la lectura de cerca salía en negro, y los avisos se encimaban con la tarjeta (a 360) y con Ajustes (en PC). En PC, además, la tarjeta tapaba una pesa y la muestra, y al arrastrar con el ratón se pintaba de azul el texto de la página. Corregido en `piel.css`, `pesar.js`, `estacion.js` y `pruebas/armar-pieza.mjs`.
- **Regañaba al que leyó bien:** después de escribir la masa, al subir la vista decía que el fiel se ve corrido. Ya no.
- **El círculo de la pesa roja** sale cuando le toca. Mientras falta la de 100 g, solo está el de la aguja (`interfaz-unica.md`, 4b).
- **Al llegar, girar es voltear la cabeza.** El cuarto es una foto de 360° tomada desde los ojos. Antes el giro daba la vuelta a la mesa, los ojos se iban medio metro a un lado y lo que está parado se veía inclinado.
- **Con la moneda ya sobre el platillo** se va la flecha de subir y bajar: solo falta tocar Soltar.
- **La primera pesada dice la acción** («Recorre la pesa de 100 g»). Las siguientes, la meta («Lleva la aguja a la raya»).
- **Letra para proyector:** está en Ajustes, en PC. Sale sola desde 1600 px de ancho o con «Preparar para proyector». A 1280×720 crece 1.25 veces; a 1920×1080, 1.65. También con `?proyector`.
- **Botones de prueba:** se esconden desde Ajustes. «Medir» ya no va en azul lleno.
- Ajustes, en celular, deja ver el instrumento. El título de «Mi cuaderno» ya no trae recuadro.

### Cuánto cuesta (girando, sin tarjeta gráfica: solo para comparar)
| | pesar-2, la que dio 60 en el Moto | Antes | Mezcla | Fuerte | Ahora |
|---|---|---|---|---|---|
| Alta | 70 a 78 ms | 76 a 86 ms | 71 a 76 ms | 72 ms | 54 a 55 ms |
| Ligera | 41 ms | 45 a 46 ms | 40 a 42 ms | 41 a 42 ms | 36 a 40 ms |

«Fuerte» cuesta lo mismo que «Mezcla» y que la versión que dio 60. Contraste de los números contra su fondo, en alta: tarjeta del cero 14.3 y reglas 15.0 (Antes: 14.4 y 14.7; Mezcla: 10.2 y 13.7).

### Qué habría que agregar, y a quién
- **`kit/demo.css`:** `.boton.sobre` fija 13 px y no crece con el proyector. Aquí se corrigió con `!important`.
- **`kit/camara.js`:** la franja libre no baja de 30 %, y no toma en cuenta la tarjeta del paso. En celular la tarjeta tapa la pieza. Aquí el mínimo es 12 % y la tarjeta cuenta.
- **Foco en el título del cuaderno (`kit/`):** pinta un aro donde no hay nada que tocar.
- **`kit/paneles.js`:** el aviso esquiva el texto de la tarjeta, pero no su orilla. A 360 se le encimaba de 2 a 4 px. Falta sumar `#pasos` a lo que estorba.
- **`kit/demo.css`, en PC:** Ajustes queda a media escena y el aviso lo toca, de 7 a 24 px entre 1280 y 1920. Aquí va a la orilla.
- **`balanza.js`, vistas «platillo» y «fiel»:** en celular la tarjeta tapa la orilla del platillo o la aguja. Para la aguja no hay que subir los ojos, porque se lee mal: solo cambia a dónde miran.
- **`kit/demo.css`, con ratón:** arrastrar en lo vacío selecciona el texto de los botones. Falta `user-select: none`.
- **`balanza.js`:** `E.respondio` no se borra al avanzar el paso. Le pasa a la pieza de hoy, no solo a esta copia.
- **Giro con fondo de 360° (quien haga las otras mesas):** la vista que enseña el cuarto nítido debe girar la cabeza, no dar la vuelta a la mesa.

### Pruebas de esta versión (pesar-9)
- **Prácticas completas con «Fuerte»:** moneda, sólido, dos monedas, polvo y crisol, en ligera y en alta, a 360×740, 433×831, 1366×768 y 1920×1080. Terminan las cinco en los ocho casos, sin nada encimado ni cortado, y el motor no falla. Se juega con `pruebas/practicas.mjs` (nueva) y `pruebas/estacion.mjs`. Aquí no hay tarjeta gráfica: alta se jugó con menos puntos por pixel (de 1 a .45), con el mismo acomodo.
- Después de jugar en alta hubo dos arreglos que no dependen de la calidad (en celular, que la tarjeta no tape platillo ni aguja; en PC, la tarjeta y el texto azul). Se volvieron a jugar en ligera: en celular, las cinco; en PC, sólido y polvo.
- **«Antes», «Mezcla» y «Ahora» no cambiaron:** contra pesar-8, 9 puntos distintos de 1.4 millones, y por 3 de 255.
- Parpadeo con «Fuerte»: .12 % en alta y .03 % en ligera (límite .3 %). Visita completa a 433 y 1366, tocar con prisa, momento del móvil, segunda pesada y letra de proyector a 1280×720.
- **Sin comprobar:** el Moto, calor, batería, un proyector de verdad y deluxe jugada completa.

## Novena vuelta (28 dic): el medidor visual, regla 8 de comodidad (pesar-10, `visual/`)
El motor sabía cuánto tarda un cuadro y no cómo se veía. Ahora mira la imagen terminada y dice si cansa o si no se entiende.

- `visual/visual.js`: las medidas y los límites (`LIMITES`). Sin dependencias y sin conocer ninguna pieza: corre igual en la página y en la prueba.
- `visual/vivo.js`: el ojo mientras se usa. Lee la imagen ya chica (un octavo) sin frenar a la tarjeta, una vez cada .45 s, y vigila la cámara en cada cuadro. Apagado no hace nada.
- `motor/cede.js`: la luz que cede. Un solo número, `uCede`, antes del hombro de la pintura. En 0 la imagen es la misma de siempre.
- `visual/regla8.mjs`: la prueba en pantalla. `visual/revisa.mjs` la corre aquí; en el repositorio la puede llamar `comodidad/pantalla.mjs` con un renglón (viene en el archivo).
- `visual/reloj.js`: detiene el tiempo de la página y lo avanza cuadro por cuadro. Así la cámara se mide a 60 por segundo exactos en un aparato lento.
- `visual/prueba.mjs` y `visual/ejemplos/`: prueba la prueba, sin Chrome. Cada ejemplo que Gato aprobó debe pasar y cada uno que no, fallar.
- `completa/pesar/pesar-comodidad.js` y `comodidad.json`: lo que Pesar le presta a las pruebas (`window.__comodidad`) y lo que hoy declara. Los huecos son a propósito: es lo que la pantalla todavía no dice.

### Los límites
| Qué | Límite | Pasa | No pasa |
|---|---|---|---|
| Blanco quemado: mancha plana de 250 o más | .5 % de la pantalla | «Fuerte», ajustar el cero: 0.0 % | «Ahora», la misma vista: 6.1 % |
| Lo que se toca destaca | Nada que no toque llama 1.3 veces más, si mide .2 % de la pantalla | pesar-9, pesa de 100 g | pesar-8: la pesa roja llamaba 2.3 veces más |
| Lo que se lee | Como letra de 12 px en celular, 14 en PC y 24 en proyector; contraste 4.5 en texto y 3 en trazos (los de `revisar:lectura`) | Pesa roja en su círculo: 29.6 | Regla de 100: 3.4 |
| Brinco: la imagen cambia de un cuadro a otro | 6 de 255, y 4 veces más que sus vecinos | pesar-10 | pesar-9: 14, al irse los círculos |
| La cámara | 2.5 pantallas por segundo y .6 de jalón | El viaje más rápido de Pesar: 2.16 y .51 | El mismo viaje en un décimo de segundo |
| Se mueve sola | Más de 2.5 s sin un dedo, un paso o un cambio en lo que se lee | | |
| Destellos | 3 por segundo en la cuarta parte de la pantalla (WCAG 2.3.1) | | |

### La luz que se ajusta sola
Está en Ajustes, apagada: «El ojo del motor» y «Luz que se ajusta sola». Mide cuánta luz traía lo quemado, calcula cuánto debe ceder y llega ahí en 1.5 segundos, sin subir y bajar. Al apagarla, la imagen regresa idéntica.
- En «Ahora», ajustar el cero: de 6.1 % a 0.0 %. Lo blanco pasa de 255 a 244 y sigue blanco. Lo demás no cambia.
- En «Antes», «Mezcla» y «Fuerte» no actúa: ninguna vista de la práctica se quema.
- Lo casi blanco cede color por color y lo de color vivo cede entero. Con los tres parejos, el blanco salía crema.
- **No le pone volumen a una pintura que no lo trae.** Quita el deslumbre y separa la orilla; la parte de arriba sigue pareja.

### Brincos que encontró y ya no están
Los círculos, el botón azul y los letreros del laboratorio desaparecían de un cuadro a otro. Ahora se van y llegan en .18 a .22 s (`cara.js`, `lab.js`). No cambió nada más de la interfaz.

**La pantalla gris al abrir** la encontró la prueba de D. `kit/arranque.js` esconde la portada al tocar «Empezar», y el `[hidden] { display: none !important }` de `kit/demo.css` le ganaba a la regla que la deja puesta. Ahora la portada se queda hasta que todo está listo y se difumina.

### Pesar contra las diez reglas
Con `revisar:comodidad` de `integracion/comodidad` 10c4cbeb, sin cambiarla, a 360, 433 y 1920, y con esta prueba para la 8.

| Regla | | Qué pasa |
|---|---|---|
| 1 | No | La seña sale desde el principio. La frase dice la acción y no dice dónde |
| 2 | Sí | El botón azul no hace ningún paso |
| 3 | No | A 360 y 433, la pesa de 500 g no se puede tomar cuando toca otra. La perilla sí gira, con el gesto de girar; la prueba la arrastra derecho y la da por fija |
| 4 | No | A 360 y 433, si tocas la pesa de 500 g se mueve la que marca el paso: la de 100 o la roja. A 1920 no pasa |
| 5 | No | El letrero dice «La pesa roja, de cerca». Ninguna pesa dice cuánto suma. Falta declarar por dónde la toma la mano (`sale`) |
| 6 | No | Al levantar el dedo, la moneda se queda en la mano y sale «Soltar», pero nada nuevo avisa que la sigues sosteniendo. La perilla no dice qué hacer cuando ya no gira más |
| 7 | Sí, ya | Nada tapa lo del paso. Al abrir se asomaba una pantalla gris, «Cargando la balanza…»; ya no |
| 8 | No | Sin blanco quemado, sin brincos y la cámara no se mueve sola. Los números de las reglas de 100 y 500 no se leen: 3.0 a 3.5 px en celular (a 433, de 6.1 a 6.9 al escribir la masa) y 6.3 a 6.5 en 1920 |
| 9 | No | No declara nada que encontrar |
| 10 | Falta anotar | En `aprobadas-por-gato.json` no hay nada de esta estación, así que nada la protege |

**La 3, la 4 y la 8 tienen la misma causa en celular:** las tres pesas quedan a 14 px una de otra. Un círculo de cerca para la que toca, como el de la roja, arreglaría las tres.

### Qué habría que agregar, y a quién
- **`kit/toques.js`, `ordenarToques` (A):** la pieza del paso gana aunque el dedo caiga de lleno en otra. Debería ganar solo entre iguales. Afecta a todas las piezas.
- **`kit/pintura-suave.js`, `finalSuave` (A):** la base del microscopio recibe 1.58 de luz y su hombro la deja en 253. Con la luz que cede queda en 242. Son estos renglones, después de calcular `alto` y `vivo`:
  ```glsl
  vec4 q = vec4(c, alto), d = max(q - 0.55, 0.0); q = min(q, 0.55) + d / (1.0 + uCede * d);
  c = mix(q.rgb, c * (q.a / max(alto, 1e-4)), vivo); alto = q.a;
  ```
  Con `uCede` en 1.4 basta. En 0 no cambia nada.
- **`docs/comodidad.md` (D):** la regla 8 mide el blanco total (20 %); el microscopio quemado saca 5 y pasa. Va la mancha. Una perilla se prueba girando. Y es opcional que la pieza preste `cajas()`, `cifras()`, `cajaSenal()`, `prueba`, `haz(paso)` y `alumbra`.

### Pruebas de esta versión (pesar-10)
- **Medidor:** 360×740, 433×831 y 1920×1080, en ligera y en alta; la cámara, en alta, en los cinco momentos de la práctica, 936 cuadros por tamaño. La misma prueba reprueba a pesar-9 en dos.
- **Sin la luz que cede no cambia nada:** contra pesar-9, las cuatro pinturas en tres vistas. En ligera, idénticas o con 2 de 255 en el .01 % de los puntos; en alta, a lo más 2 de 255 en el 1.5 %, que es lo que varía el afinado.
- **Igual de rápido** (girando, sin tarjeta gráfica): «Fuerte» 65 a 66 ms contra 66 a 67 en alta, y 38 contra 38 en ligera.
- **Prácticas jugadas con el dedo:** las cinco en ligera a 433; moneda y sólido a 1366; la moneda en alta a 433 y 360. Sin fallas.
- **Sin comprobar:** el Moto, cuánto cuesta ahí el ojo prendido (aquí, de 1 a 4 ms cada .45 s), calor, batería y un proyector de verdad. La medida de atención es un cálculo de contraste, no la mirada de una persona.

## Décima vuelta (28 dic): un círculo que sigue a la pesa (pesar-11, `completa/pesar/pesar-pesas.js`)
Decisión de Gato: un solo círculo «de cerca» para las pesas, el de la que tocas, más el chico de la aguja. La luz que se ajusta sola sigue apagada y la pintura no cambió.

- **El círculo** empieza en la pesa que pide el paso, se recorre en .2 s a la que toques y enseña su flecha con su número. Al dejar una pesa en su lugar espera .7 s, para ver dónde quedó, y pasa a la que sigue. Se arrastra desde cualquier punto del círculo; un toque no mueve nada.
- **Las dos pesas grandes se miran desde más arriba** (35°). De frente, la pesa roja tapaba el número de la de 500 cuando estaban juntas. La roja se ve como siempre.
- **Su letrero dice para qué es:** «Suma de 100 en 100», «Suma de 10 en 10», «Suma de 0.1 en 0.1» (desde pesar-12), con un dibujo de los tres brazos que marca cuál es.
- **La línea** del círculo a su pesa se corta donde pasaría encima de otra pesa.
- **La frase lleva abajo su lugar,** siempre a la vista: «En el brazo de atrás.» La explicación sigue saliendo al tocarla.
- **«Sigue en tu mano.»** sale a los 1.9 s de levantar el dedo, con la mano que señala hacia dónde falta. También al traer la balanza: «Sigue en tus manos.» Nada se suelta solo.
- **`completa/pesar/comodidad.json` ya no es solo para la prueba:** la página toma de ahí el lugar de cada paso, los oficios, el aviso y el tope. Se empaca como `pesar-datos.js`.

### Lo que se cambia al empacar, sin tocar el kit
- **`kit/toques.js`, `ordenarToques`:** gana la pieza que el dedo tocó de lleno. La del paso solo gana donde no se tocó ninguna.
- **La perilla del cero** (`rueda`, en `pesar-pesas.js`): mide unos 14 px en un celular y el giro alrededor no cuenta a menos de 14 px del centro, así que deslizar el dedo encima no hacía nada. Ahora rueda al subir o bajar el dedo, y darle la vuelta la gira igual que siempre. En su tope dice «La perilla ya no gira más · Gírala hacia el otro lado.»

### También se corrigió, de paso
- **La lupa del kit salía encima de los brazos** al arrastrar una pesa, en color crema: era otro círculo. `cara.css` escondía `.fino` y la clase es `.kit-fino`.
- Con el celular acostado, los círculos se quedaban en el lugar de antes, encima de la balanza. Ahora va uno a cada lado.
- Al ajustar el cero, la mano que señala la moneda seguía prendida fuera de la pantalla.
- La mano que señala una pesa ya no se le encima a las otras: se comía el toque.

### La prueba nueva: `pruebas/dedo.mjs`
Con dedos del navegador, toca cada pesa en cada paso, al centro y 3 px arriba y abajo, y mira qué se movió, qué enseña el círculo, si su número se lee y si algo tapa. Corre igual en una versión anterior: a 433, pesar-10 saca 8 fallas y pesar-11 ninguna.

| Regla | | 360 | 433 | 1920 |
|---|---|---|---|---|
| 3 · toques en que la pesa se mueve, de 21 | antes | 14 | 15 | 20 |
| | ahora | 21 | 21 | 21 |
| 3 · la perilla, tocada de lleno, de 8 | antes | 0 | 0 | 0 |
| | ahora | 8 | 8 | 8 |
| 4 · toques que mueven otra pesa | antes | 6 | 6 | 1 |
| | ahora | 0 | 0 | 0 |
| 8 · número de las pesas de 100 y 500, como letra | antes | 3.0 a 3.1 px | 3.4 a 3.5 px | 6.3 a 6.5 px |
| | ahora | 17.2 a 18.1 px | 20.9 a 21.9 px | 24.2 a 25.4 px |

Con `revisar:comodidad` de `integracion/comodidad` b6751464, sin cambiarla, a 360, 433 y 1920: de la 1 a la 8, bien. Quedan dos huecos: `vista` (las cámaras de Pesar viven en `pesar.js`, en otro formato) y la regla 9, `encontrar`, que proponen E y B.
**La prueba arrastra ahora cada pesa a lo largo de su brazo** (`va`), y antes en diagonal: por eso las dos versiones se comparan con `dedo.mjs`, que hace lo mismo en las dos.

`visual/regla8.mjs` no medía los letreros que dejan pasar el dedo. Ya los mide, y encontró uno: en proyector, el segundo renglón del letrero de oficio salía de 21 px; quedó de 24.8.

### Qué habría que agregar, y a quién
- **`kit/toques.js` (A):** el mismo cambio de orden. Afecta a todas las piezas; aquí se jugaron las cinco prácticas de la balanza con él.
- **`kit/gestos.js`, `crearGiro` (A):** que una perilla chica también ruede bajo el dedo. `rueda` sirve tal cual en su opción `angulo`.
- **`kit/pieza/detalle.js` (D):** el círculo que sigue a lo que tocas: a dónde mira cada control, cuánto se ve y su letrero.
- **`docs/aprobadas-por-gato.json` (D):** el círculo único de las pesas, con las palabras de Gato del 28 dic.

### Pruebas de esta versión (pesar-11)
- **Jugadas con el dedo, sin fallas:** las cinco prácticas en ligera a 433; la moneda en ligera a 360, 1366 y 1920, y en alta a 433 y 360; la visita completa al laboratorio en ligera a 433.
- **Regla 8:** en ligera y en alta, a 360, 433 y 1920. La cámara, cuadro por cuadro, en ligera.
- **Después de jugarlas** solo se escondió la lupa del kit (un renglón de `cara.css`). Con eso se repitieron `dedo.mjs` a 433 y las capturas.
- **«¿Y si…?» y la práctica sin estación** abren y ponen sus dos círculos de siempre, sin errores.
- **En la orilla del límite:** al tocar «Seguir», a 360, la cámara a veces arranca con un jalón de .66 (límite: .60). Pasa igual en pesar-10; no se cambió.
- **«El de hoy», en Ajustes, se ve muy blanco en la estación.** También en pesar-10.
- **Sin comprobar:** el Moto y la yema de un dedo de verdad; un proyector de verdad.

## Undécima vuelta (31 dic): el letrero de las pesas (pesar-12)
Decisión de Gato: «Suma de 10 en 10» en lugar de «Suma decenas». Las otras dos hablan igual. Solo cambian tres textos de `completa/pesar/comodidad.json`.

- **Por qué esos números:** la de 500 g cae en muescas de 100; la de 100 g, en muescas de 10. La roja no tiene muescas: se desliza libre y su raya más chica es 0.1 g.
- **`pruebas/letrero.mjs` (nueva):** toca las tres pesas y mide su letrero a 360 × 740, 360 × 640, 433, 1366 y 1920, con Letra grande y con Modo clase. A 360, el más largo mide 224 px y queda de 8 a 232. Siempre en un renglón, sin tocar el botón, la aguja ni su letrero.
- **`dedo.mjs`** en ligera, a 360, 433 y 1920, y la moneda completa a 360: sin fallas.
- **Encontrado, sin corregir:** «Letra grande» no hace nada en la estación, tampoco en pesar-11. `tamano()`, en `cara.js`, escribe `--e: 1` en cada `.ax` y le gana al 1.18 de `kit/interfaz.css`. En proyector y Modo clase sí crece.
- **Sin comprobar:** el Moto; la calidad alta; las otras cuatro prácticas; si un alumno entiende «de 0.1 en 0.1».

## ¿Y si…? (beta, `completa/y-si/`)
La misma moneda en la Tierra y en la Luna, en la balanza real. El alumno la pesa, predice, cambia solo la gravedad, compara y explica. La etiqueta «Es hipotético» está siempre a la vista.

- Armar: `YSI=1 CARA=1 UNO=1 node pruebas/armar-pieza.mjs salida balanza`.
- **La gravedad entra a Ollin y a Maitl como dato** (dos cambios de texto al empaquetar). Nadie le dice a la balanza qué marcar: el brazo se equilibra igual porque la gravedad multiplica a los dos lados. Lo que sí cambia es el regreso: con el mismo empujón la aguja vuelve a pasar por su lugar en 0.4 s en la Tierra y en 1.3 s en la Luna, y termina en el mismo punto.
- Luna: 1.62 m/s², NASA, Moon Fact Sheet (NSSDC). La fuente sale en la tabla.
- **La mano del alumno** (en `completa/manos/`; `personaje.js`, `personas.js` y los dos `.glb` son de `prototipos/f-personajes` 69934f7f). `manos.js` decide por dónde entra: con la moneda, desde la derecha y tomándola de la orilla; con las pesas, desde arriba. Botón «Mano: la mía / holograma».
- Cambios a la copia de `personaje.js`, por si sirven allá: dos rutas; la manga se alarga para que no se vea dónde acaba; y se dibuja siempre en su turno, porque sólida quedaba debajo de los aros de Maitl.
- Ajustes: sombra, vidrio, reflejos y luz de la Luna se apagan uno por uno. «Medir cada efecto» compara con, sin y con.

### Cuánto cuesta
| Cosa | Se descarga | Por cuadro* |
|---|---|---|
| Motor completo (el cuadro entero, en la Luna) | 32 KB | 98 ms |
| Sombra real | dentro del motor | 10 ms |
| Vidrio | dentro del motor | 3 ms |
| Reflejos (el cuarto que se refleja) | 6 KB, dentro del motor | 14 ms |
| Luz de la Luna | menos de 1 KB, dentro del motor | 0; 0.1 s al llegar |
| Mano del alumno | 147 KB en alta y 54 KB en ligera, más 6 KB | 10 ms |
| Mano holograma | 55 KB en alta y 19 KB en ligera | 2 ms |
| La beta (textos, tabla, flechas) | 5 KB | 0 |

\* Calidad ligera, 433 × 872, **sin tarjeta gráfica**: solo sirve para comparar una cosa con otra. En un celular de verdad se mide con el botón. En alta aquí no se pudo medir: el ruido (±60 ms) es más grande que cada efecto.

## El motor en `dinamometro-molde` (solo a la vista)
Se armó con `UNO=1 node pruebas/armar-pieza.mjs salida dinamometro-molde`. Lo que salió:
1. **No entraba:** la fábrica pide Tlahcuilo desde `kit/pieza/tlahcuilo.js` y el interruptor solo veía a las piezas viejas. Corregido aquí.
2. **Pintaba el fondo encima:** la fábrica pone su fondo y su mesa (`cv_fondo`, `cv_mesa`) como mallas sueltas. Corregido aquí (`FONDOS` en `motor/universal.js`). Falta que la fábrica las marque, para no reconocerlas por su nombre.
3. **El vidrio estorbaba:** velo blanco y reflejos en pico sobre el resorte, el disco rojo y las marcas. Corregido en la tercera vuelta (`uGuarda`).
4. **La interfaz oscura choca** con el salón claro: arriba queda una banda negra.
5. Los cilindros reflejan manchas que parecen dibujos. Falta suavizar el reflejo en piezas chicas y lisas.

### Qué haría falta en las demás (sin construir)
- **Microscopio:** el cuerpo entra igual. El campo del ocular se dibuja aparte (2D) y no pasa por aquí. Falta: la luz del LED atravesando la muestra, vidrio que no vele la laminilla (la misma falla 3) y el brillo del aceite.
- **Estereoscopio:** igual que el microscopio. Su muestra en la platina es una foto: el motor tiene que aceptar texturas de color (hoy las deja con el sombreador de siempre, sin sombra).
- **Probeta-modelo:** el agua y el vidrio son de `kit/agua-recipiente.js`, con su propia refracción. No usa `T.dibujar`, así que el motor no entra. Falta decidir: o ese dibujo se queda y solo comparte la luz y el cuarto, o el agua pasa a ser un material del motor.
- **Líquidos** (`kit/liquido.js`: probeta vieja, pH, separación, mechero): se ven con su sombreador, encima. Falta que el motor los conozca: que doblen lo de atrás, que se tiñan con el espesor, que queden detrás del reflejo de su vaso y que hagan sombra con color.
