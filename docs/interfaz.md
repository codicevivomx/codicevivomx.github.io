# La interfaz de Amoxtli

Base para todo: instrumentos, unidades, cuaderno, vista del maestro y Tenochtitlan. **Versión 1.3.1.** Gato eligió «Tinta y vidrio» el 23 dic 2026, aprobó la guía de diseño el 25 (umbral, ayudantes y lugares) y el 26, claro y oscuro en todo el proyecto, con la orilla media. **La 1.3 está congelada:** solo recibe arreglos, y entra en una pieza cuando el encargo de esa pieza lo diga.
El muestrario se toca en `plantilla/interfaz/index.html` (abre con doble clic). Para pasar una pieza a esta interfaz: [adoptar-interfaz.md](adoptar-interfaz.md). Qué puede cambiar y qué no: `plantilla/interfaz/CAMBIOS.md`.

| Archivo | Qué tiene |
|---|---|
| `fundamentos.css` | todas las variables: color, letra, espacios, radios, vidrio, movimiento |
| `piezas.css` · `piezas.js` | las piezas: su HTML, cómo se ven y cómo responden |
| `ayudante.css` · `ayudantes.js` | ojo, asa de la liga, mano, lupa y flecha |
| `luz.css` · `luz.js` | la orilla en escena clara, el velo, los estados y la luz del salón prendida; cuándo cambia el vidrio |
| `iconos.js` | la familia de íconos |
| `puente.css` | los nombres viejos de `kit/tema.css` con los colores nuevos, mientras se cambia una pieza |
| `CAMBIOS.md` | versión y registro de cambios |
| `muestrario.*` | solo la vitrina. No se copia |
| `pruebas/` | contraste (sin Chrome), lugar de los botones, luz sobre foto real, tamaños, encimes y teclado (con Chrome) |

## Las seis reglas

1. **El instrumento es el protagonista.** La interfaz va en las orillas y se aparta mientras el dedo mueve la escena. En celular y en proyector tapa menos de la mitad: si hay un aviso, Guíame se guarda en su renglón.
2. **Un solo azul por pantalla: el botón que dice qué toca hacer o a dónde entras.** Nada más lo usa. Lo que se toca sobre el instrumento lo señala un ayudante, que es de vidrio oscuro.
3. **Lo elegido va en tinta**, no en azul: pestaña, interruptor y opción.
4. **Todo botón lleva el mismo borde de luz y el mismo resorte.** Es translúcido solo sobre la escena; dentro de una hoja lleva el cuerpo lleno. Nunca vidrio sobre vidrio.
5. **Misma pieza, mismo lugar.** Los lugares están en «Dónde van».
6. **Nada depende solo del color.** Cada estado lleva además figura, palabra o trazo.

## El umbral: cómo se inventa cada tema

**Cada cosa que se estudia ya tiene una frontera real. Esa frontera es el diseño.** De un lado está la pregunta; del otro, la práctica. El alumno la cruza. No se dibuja un borde: se encuentra el que existe. Si un tema no tiene frontera clara, no se inventa.

| Igual siempre | Lo decide el tema |
|---|---|
| Inter y sus tamaños | Luz y sombra: dos colores sacados de la escena |
| El vidrio, sin teñir | Lugar del **texto**, donde la escena deja calma |
| Lugar de los **botones** | Respuesta al dedo, **solo en la portada** |
| Un botón azul, que dice a dónde entras | Entrada: cruzar esa frontera |
| Pregunta, escena real y umbral | Sonido y ritmo del fenómeno |

Cada tema difiere del anterior en al menos tres de los cinco, y cada diferencia se explica con su ciencia. Todo brillo tiene una fuente de luz dentro de la escena.

**Ficha antes de programar, seis renglones:** pregunta · protagonista (uno) · umbral, con fuente · dónde vive el texto y por qué · cómo responde al dedo · qué se recuerda tras un segundo. Luego, tres bocetos con otro encuadre u otro lugar del texto, no con otro color. Gato elige.

| Tema | Umbral | Texto | Dedo (portada) | Botón | Sombra / luz |
|---|---|---|---|---|---|
| Flama | Pared azul del cono | Centrado, sobre el tubo | La flama se ladea | Entrar a la flama | `#050a1c` / `#a5e6ff` |
| Probeta | Superficie del agua | A un lado, junto a la escala | La piedra se mece | Meter la piedra | `#0f1c26` / `#a9e3f5` |
| Célula | Pared de la célula | Arriba; el núcleo manda abajo | Lento, como en un líquido | Entrar a la célula | `#22092f` / `#ffc9f8` |
| Canal | Superficie del agua | Bajo el agua | Ondas | Meterse al agua | `#06202a` / `#ffe08a` |
| Separación | El papel filtro | Del lado del agua filtrada | La gota cae | Por definir | De su escena |
| Templo Mayor | El pie de la escalinata | Sobre la plaza | Mirar alrededor | Por definir | De su luz de las 14:30 |
| Cuaderno | No lleva | Hoja blanca lisa | Escribir | Guardar | Blanco frío y tinta |

La célula va sin membrana dibujada: a esa escala engañaría sobre su tamaño. Las llamas tampoco van como borde.

## El vidrio

Lo que se lee va en una hoja lisa; lo que se toca sobre la escena es vidrio. Así el texto no depende de lo que pase atrás y casi no se usa desenfoque.

1. **Los botones de las orillas toman el vidrio de su escena.** Escena clara, `data-tema="claro"`; escena oscura, `"oscuro"`. Lo decide la escena de atrás, no la hora ni el aparato.
2. **Los ayudantes son siempre oscuros**, también en escena clara. Llevan su propio `data-tema="oscuro"`.
3. **El botón azul es igual en todas:** color lleno y borde de luz. Blanco sobre azul da 5.9 a 1.
4. **Dentro de una hoja,** el mismo borde con el cuerpo lleno: `data-nitido` en la hoja y `.sobre` en el botón. No es vidrio sobre vidrio porque no deja ver lo de atrás.
5. **El vidrio no se tiñe por tema.** Ya deja pasar 22 % de la escena. El color del tema va en las **sombras**: arriba, abajo, miniaturas y detrás del texto.

**La receta** (`.sobre`): cuerpo translúcido (`--v-cuerpo`), desenfoque de 7 px, borde de 1.5 px (`--v-luz`), brillo suave arriba (`--v-brillo`) y sombra corta. El borde se pinta distinto en lo claro y en lo oscuro: está en «Claro y oscuro». Al tocarlo se comprime (`scale: .95 .91`) y regresa con el resorte.

El cuerpo no es a gusto: con 64 % en claro y 78 % en oscuro, el texto llega a 4.5 a 1 aunque atrás haya negro o blanco puros. Lo cuenta `pruebas/probar-contraste.mjs`. **Sin desenfoque:** `data-nitido`, o solo si el aparato pide menos transparencia.

## Claro y oscuro

**En lo oscuro el vidrio se dibuja con luz; en lo claro, con sombra.** Así se fotografía el vidrio: sobre negro se ilumina la orilla y sobre blanco se oscurece. La luz viene siempre de arriba a la izquierda. En lo claro, ahí la orilla casi se pierde, y abajo a la derecha pesa más, por fuera y por dentro. No es una línea dibujada: es el grueso del vidrio. Está en `luz.css`.

**Cuándo es claro y cuándo oscuro:**

1. **El texto manda.** Letra oscura, botones claros; letra blanca, botones oscuros. Todos los de la pantalla juntos: nunca dos vidrios. En el canal el texto va bajo el agua, así que son oscuros; en Tenochtitlan de día va sobre el cielo, así que son claros.
2. **Cambia al cambiar de lugar** (de la mesa al ocular), una vez y dentro del mismo fundido. Nunca con el dedo abajo.
3. **Si la luz baja en el mismo lugar,** pasa a oscuro por debajo de 52 % y no regresa a claro hasta pasar de 66 %. En medio se queda como estaba, y por eso no parpadea (`temaDe`). El velo se apaga junto con la escena; si no, parece niebla blanca.
4. **Solo se oscurece lo que en la vida es oscuro:** ocular, flama, noche. Leer la balanza no.

**Sombra y velo de cada tema.** Dos colores, siempre fríos: `--tema-sombra` pinta la orilla y `--tema-velo`, lo que va detrás del texto (`.velo`, que se pierde en ocho pasos).

| Tema | Sombra / velo | Tema | Sombra / velo |
|---|---|---|---|
| Balanza | `#24405f` / `#eef3f9` | Separación* | `#14505c` / `#e9f6f8` |
| Microscopio | `#3a3570` / `#f2f2fb` | Termómetro* | `#234a86` / `#edf3fc` |
| Tenochtitlan de día | `#0f3553` / `#dff0fc` | Estereoscópico* | `#1f4f4a` / `#eaf5f3` |
| Ocular | `#0b0f16` / `#0b0f16` | Jeringas* | `#1f4663` / `#ebf4fa` |
| pH* | `#4a2f6b` / `#f5f1fb` | | |

\* Solo calculado: falta verlo en su pieza.

**Estados de un botón, iguales en claro y en oscuro:**

| Estado | Cómo se ve | Además del color |
|---|---|---|
| Normal | Vidrio con su orilla | |
| Tocado | Se encoge. En lo oscuro el dedo deja luz; en lo claro, sombra | Movimiento |
| Elegido | Lleno: tinta en lo claro, blanco en lo oscuro | Sin orilla |
| Apagado | Plano, sin luz ni sombra. Con «Más contraste», orilla cortada | Al lado dice qué falta |
| Cargando | Conserva su orilla | Una rueda que gira y otra palabra: «Abriendo…» |
| Logrado | Aro verde | Palomita |
| Cuidado | `#ff9f1c` con letra de tinta | Triángulo |
| Peligro | `#a80d27` con letra blanca | Octágono |
| Error de la página | Hoja y filo de tinta | Eslabón roto |

El rojo se guarda para lo que lastima. Un error de la página nunca es rojo: el alumno no hizo nada mal. Una respuesta equivocada tampoco: sigue siendo «Todavía no».

**Proyector con la luz del salón prendida.** El negro del proyector se vuelve gris, y las escenas claras aguantan mejor que las oscuras. En Ajustes va «Más contraste» y, debajo y chico, «Para proyector con la luz prendida» (por dentro, `data-luz="prendida"`): quita transparencias, letra gris y trazos delgados, y en lo oscuro da un aro blanco al ayudante y al azul. Habla del salón de verdad, no del de la escena: **sale apagado aunque la escena sea clara**.

## Los tres botones

| Formato | Para qué | Cuántos | Pieza |
|---|---|---|---|
| **Principal**, azul | lo que toca hacer ahora | uno por pantalla | `.boton.principal` |
| **Secundario**, vidrio de su escena | lo demás que se puede hacer | los que hagan falta | `.boton.sobre` |
| **Redondo**, con ícono | regresar, cuaderno, ajustes, sonido, cerrar | en las esquinas | `.boton.sobre.icono.redondo`, 48 px, con `aria-label` |

No hay otro formato de botón. Todos llevan las cuatro esquinas redondas (`--r-control`, 15 px) y quedan separados de la orilla: **ninguno va a ras**.

## Los ayudantes

Una señal de vidrio sobre la escena: botón redondo de 56 px, ícono de 32, trazo redondo y un punto lleno.

| Ayudante | Para qué | Logrado: además del color |
|---|---|---|
| **Ojo** | Ponerse a la altura de lo que se lee | La línea punteada se vuelve continua |
| **Asa de la liga** | Mover una predicción. Lleva su número | Aro **blanco**, nunca verde, y se va la flecha |
| **Mano** | Llevar, jalar o tocar un objeto | El camino se vuelve continuo |
| **Lupa** | Ver de cerca: aguja, ocular | Se abre el detalle |
| **Flecha**, recta o que gira | Hacia dónde, cuando eso importa | Cambia por una palomita |

- **Todo ayudante se toca de verdad.** Arrastrarlo es arrastrar su objeto. Si parece botón y no responde, engaña. Al revés también: un video no enseña manijas, flechas ni frases que pidan usar el dedo.
- **La predicción va con la pregunta.** En la misma pantalla donde se pregunta «¿qué crees que pase?» ya se puede contestar moviendo algo. Lo que el alumno puso se conserva al avanzar.
- **Una predicción no es buena ni mala.** Por eso el asa no se pone verde.
- **La línea se detiene en la orilla del instrumento.** Nunca cruza la escala.
- Se esconde al tomar el objeto, salvo el ojo y el asa, que son lo que se arrastra.
- Uno activo a la vez.
- Los objetos reales (vaso, gotero, piedra) no son ayudantes.
- La flecha que dice hacia dónde es blanca con halo oscuro; en escena clara, `#12161d` con halo blanco. Se mece cinco veces y se queda quieta.

**La línea del ojo** va del borde del botón a la **orilla** del instrumento, no a su centro. Punteada: `stroke-dasharray="0.1 9"`, blanca, 3.4 px. Al llegar, sin guiones y `#5fe3ab`. Debajo lleva otra igual, `#0a1220` a 55 %, de 7 px, para que se vea sobre cualquier fondo. En escena clara, punteada con `var(--v-flecha)` y debajo `var(--v-halo)`; ya lograda, la verde lleva debajo la oscura, igual que en lo oscuro: verde sobre blanco se pierde.

## Dónde van

1. **Primero, lo que hay que mirar.** Cada paso lo declara: escala, nivel, aguja. Nada lo tapa: ni botón, ni texto, ni línea, ni ayudante. Si no cabe, se mueve la cámara.
2. **Celular, abajo:** lo que toca hacer ahora. Un botón azul a todo lo ancho y, si hace falta, uno de vidrio. Sirve a zurdos y diestros.
3. **PC y proyector, a la izquierda:** texto y, debajo, botones o respuestas, en una sola columna. La escena queda del otro lado. El maestro se para junto al texto.
4. **Arriba:** regresar y nombre a la izquierda; cuaderno y ajustes a la derecha, uno bajo el otro y solo con ícono. Si hay botón de sonido, va en esa misma columna.
5. **Ayudante:** junto a su objeto, del lado con espacio. Cerca de la orilla cambia de lado.
6. **Mientras se arrastra,** lo que no se usa se apaga y regresa al mismo lugar. Ningún botón cambia de sitio.
7. **Respuestas cortas** (hasta 14 letras): en una fila. Largas: apiladas, y la cámara sube.
8. **Medidas:** 48 px de toque; 8 entre botones; 8 a los lados; 12 abajo más la zona segura del celular. En proyector todo crece 1.65, también las separaciones.
9. **Texto del paso:** título de dos renglones y dos de explicación. A 360 px, más que eso tapa la escena.
10. **En pantalla solo está lo que sirve en ese paso.** Lo demás va en Ajustes o en la propia pieza.

**Guíame** es una hoja con el número del paso grande, para que se vea desde el fondo del salón. En celular se apoya en la orilla de abajo; en PC y proyector va en la columna de la izquierda, como en la probeta, porque los instrumentos son altos y una franja al pie les quitaría altura. Una hoja redondea solo las esquinas que quedan libres (`--r-tarjeta`, 20 px).

**La portada de Amoxtli** va directo sobre el fondo, sin recuadro: título, frase, tres entradas del mismo nivel en vidrio y, abajo, el botón azul y «El salón».

## La interfaz única: «Ojos y manos» (Gato, 27 dic 2026)

Arriba se lee, en medio trabajan las manos, abajo se decide. Las piezas están hechas en `kit/ojos-y-manos.js` y `.css`, con las medidas de las imágenes que aprobó Gato; el dueño de cada práctica las coloca. Se copian de `kit/ejemplos/ojos-y-manos.html`, donde también se prueban: `?pantalla=conocer` abre directo en esa pantalla. La página enlaza `luz.css` **después** de `ojos-y-manos.css`; al revés se pierden la orilla de escena clara y «Más contraste». Todavía no están en ninguna práctica.

| Pantalla | Se lee | Trabajan las manos | Se decide |
|---|---|---|---|
| Celular | Hasta 96 px | Del 40 % del alto a los últimos 84 px | Últimos 84 px |
| PC y proyector (desde 900 px) | Columna izquierda, a media altura | Mitad de abajo de la escena | Al pie de la columna |

- **Arriba:** círculos de vidrio de 48, solo ícono. A la izquierda, Menú en la mesa y Regresar adentro de algo (`U.adentro`). A la derecha, Mi cuaderno, Ajustes y, en Ponte a prueba, el reloj (`U.reloj`).
- **Frase, sin tarjeta:** 8 palabras y dos renglones a 360. Si el paso trae explicación (`largo`, 25 palabras), una flecha va pegada a la última palabra y al tocar la frase sale de ella una tarjeta, en 0.2 s, sin orilla ni sombra y con su letra alineada a la frase. Se cierra al tocar la frase otra vez, al mover algo (dedo, rueda o teclado) o al cambiar de paso; la pieza no hace nada. Sin `largo` no hay flecha: una pregunta va sin él, y los logros y «Todavía no» no lo aceptan. `texto` va siempre a la vista, en lugar de las rayitas. **`donde`** (28 dic) también va siempre a la vista, pero junto con ellas: dice en qué lugar está lo que pide el paso. **Las rayitas son tantas como pasos** (ocho en el microscopio) y salen desde el paso 1: la bienvenida no lleva.
- **El velo de la frase va detrás del instrumento:** la pieza dice cuál es su lienzo, que se dibuja sobre transparente. Aclara el fondo y no toca el instrumento, así que **la cámara no debe poner nada oscuro detrás de la letra**.
- **Error y logro** (`U.error`, `U.logro`) toman el lugar de la frase: nunca hay dos mensajes a la vez y manda el error. «Todavía no» lo pone el kit; la pieza da solo qué revisar, en 10 palabras o menos. El logro dura 1.6 s y el error, 5. **Si el logro trae explicación o cierra un paso, va como paso con `bien: true`:** se queda con su palomita y no sale dos veces. **Soltar algo fuera de su lugar no es un error:** la cosa regresa a donde vive, el botón se va y se puede volver a tomar.
- **Señal del paso** (28 dic): el paso dice con `senala` qué control toca, con los nombres de `comodidad.json`, y la pieza dice dónde está en la pantalla (`enPantalla`). El kit lo marca desde que la vista se queda quieta, siempre por fuera. Se quita mientras el dedo trabaja y regresa 0.6 s después de soltar. Si el control no se ve, como los tornillos desde el ocular, se señala solo el letrero que lo nombra.
- **Mano ayudante** (28 dic): junto a lo que se señala sale una mano de 48, del lado con espacio, con una flecha hacia donde va el gesto. Sale desde el principio; a los 2.5 s sin tocar nada enseña el gesto, y luego cada 6, 12 y 24 s. **Se toca de verdad:** arrastrarla es arrastrar su objeto. Se quita mientras el dedo trabaja, con el botón azul, con «Mover con botones» y si no cabe sin tapar nada. El paso puede decir dónde va con `ayuda: { lado, hacia, junto }`.
- **«La tienes»** (`U.tienes`, 28 dic): mientras el alumno lleva algo en la mano, su frase toma el lugar de la del paso, el destino se marca aunque siga arrastrando y la mano ayudante sale junto a lo que lleva. Con `null` regresa la frase del paso.
- **Avisos de la pieza** (`U.aviso`, 28 dic): por qué algo espera, que un tornillo ya no gira más. Salen cinco segundos en el lugar del «dónde»; la instrucción no se va. **Primero qué pasó, en negrita; luego, qué hacer:** «**Ya no baja más.** Gira hacia arriba.» Cada parte va entera en su renglón si no caben juntas.
- **El número de cada posición** (`U.posiciones`, 28 dic): un control con lugares fijos, como el revólver, lleva un número junto a cada parte que se ve, con el color de su raya. Va oscuro el que pide la frase, y con palomita cuando ya quedó; en ese momento se van la luz, la mano ayudante y el dónde. Salen de `controles.*.posiciones`. Van por fuera de todas las partes: nunca tapan una lente, lo que se mira ni otro letrero; si no hay lugar, ese número no sale. Tocar el número es tocar su parte.
- **Algo que encontrar** (`U.pregunta`, 28 dic): la pregunta va en el lugar de la frase y «Ver la respuesta», de vidrio, abajo. **La respuesta sale solo al tocarlo** y se abre ahí mismo (31 dic): el botón crece hacia arriba y se vuelve la hoja, en el lugar de Luz y Contraste. La imagen y la pregunta no se mueven, y la imagen se puede seguir recorriendo. Se cierra con la ✕ o al abrir el sol; nunca sola. Con el tercer dato, la pieza dice dónde está eso de lo que habla y el kit le pone un aro de luz. Si hay un botón azul, la pregunta espera.
- **El botón azul empieza, confirma o sigue; nunca hace el paso** (Gato, 28 dic). El que lo hace es un control alternativo: `U.decide(texto, fn, { alterno: true })` solo lo enseña con «Mover con botones», y de vidrio.
- **Abajo, una sola cosa a la vez:** decidir (`U.decide`; donde hay dos caminos de verdad, con un segundo botón de vidrio, `otro`), Conocer (`U.conocer`) o las respuestas (`U.respuestas`). «Soltar» es de vidrio en el camino y azul al llegar (`U.lista`). Tres respuestas van en un renglón si caben enteras; si no, apiladas: 56 de alto como mínimo y 10 de separación; en PC, 400 de ancho (660 a 1920). Nunca se cortan ni se achican.
- **Al contestar** (`U.resultado`) se queda en la pantalla hasta tocar Seguir. Si no era: «Todavía no», el porqué en 10 palabras o menos, tu respuesta con ✕ y la buena con ✓. Si era: tu respuesta con ✓.
- **Menú:** un renglón sale solo si la pieza da su función. **Prácticas** (`practica()`) y **Muestras** (`muestras()`) se abren en la misma hoja, y una flecha regresa al menú. Prácticas dice en qué paso vas, con «Seguir», «Empezar otra vez» y «Por mi cuenta». Muestras trae la rejilla, la que está puesta, cómo se ve, los nombres y los créditos; lo que no trae su función no sale.
- **Ajustes** no lleva velo, para ver el instrumento al cambiar la calidad. Mientras está abierto, `U.nodo.dataset.hoja` vale `"ajustes"` (o `"menu"`): con eso la cámara corre el instrumento a lo que queda libre. Todo se guarda en `kit/ajustes.js` (28 dic): «Tus manos» es `verManos`; `botones` y `zurdo` van en el último grupo, **«Controles alternativos»**, al final y apagados de inicio; **solo se prenden ahí**. Si uno está prendido, el kit lo dice al abrir la pieza y al prenderlo, con el lugar donde se apaga, y Ajustes abre en ese grupo. «Más contraste» es `altoContraste`, el mismo «Contraste» de las demás piezas. Lo elegido antes en `codice-manos` se conserva. `manos()` dice qué eligió el alumno, y esconder la mano le toca a la pieza. «Más contraste» sale apagado de fábrica, sin importar si la escena es clara.
- **«Modo clase»** (`modoClase`, 28 dic) pone la letra de proyector desde 900 px: 1.65 desde 1600, y 1.25 a 1024, 1280 y 1366, que es lo que da un proyector viejo. Es por el tamaño en la pared: con 1.25 ahí la letra se ve igual o más grande que a 1920 con 1.65 (a 1024, 1.4 veces). Con 1.65 no cabía: las respuestas pisaban «Regresar» y «Seguir en el paso 3» quedaba cortado. En celular no cambia nada y por eso no sale. En las demás piezas quita la mano; **donde se usa esta interfaz, no** (Gato, 28 dic): el kit lo resuelve con `ajustes.conservarMano()`.
- **Con teclado:** Tab nunca prende nada, tampoco en PC: solo enseña dónde va el foco (Gato, 28 dic). Quien no puede arrastrar prende «Mover con botones» en Ajustes.
- **Ocular** (`U.ocular`): el campo, sus tamaños y la noche. Crece desde el brillo del ocular si la pieza dice dónde está en la pantalla. En celular, el campo empieza donde termina lo escrito y, mientras se mira, no vuelve a subir. La explicación de la frase sale debajo del campo, para no tapar lo que se está viendo.
- **Señalar una parte** (`U.contorno`): **luz por detrás** (Gato, 31 dic): azul `#2f7ff5` y blanco azulado `#cfe6ff`, solo por fuera de la silueta. La parte no cambia y no hay línea ni ámbar. Vale también para los letreros. Una luz a la vez. Mientras algo se mueve no se ve: se va en 0.12 s y regresa tras 0.25 s de quietud. La silueta la da la pieza, en px de la pantalla, y se calcula ya quieta, nunca en cada cuadro.
- **Ver por dentro:** `U.senala` pone un rótulo con su línea y `U.cerca`, el círculo «de cerca» con la suya: es fina, sin punto, y se queda 14 px antes de lo que señala. El punto que da la pieza va en la muestra o junto a la parte, no encima de ella. El instrumento transparente y lo que se ve en el círculo son de la pieza.
- **Luz y Contraste** (`U.sol`, 28 dic): un botón de sol, solo por el ocular y por fuera del campo, abajo a la derecha. Abre dos rieles en lugar de los letreros; la frase y la muestra se quedan a la vista. Se cierra con el mismo botón, al tocar fuera, con Escape o al salir. Mientras está abierta, `U.nodo.dataset.hoja` vale `"luz"` y la pieza esconde las manos.
- **Letrero del oficio** (`U.rotulo`, 28 dic; sustituye a «Grande» y «Chico»): un dibujo, el verbo y con qué se hace: «Acerca / tornillo grande». Sale de `letreros` en los datos de la pieza (`hace` y `que`, de E); si no los hay, de la primera palabra de `oficio.hace` y el `nombre` del control. Hay dibujo para acerca, enfoca y recorre; otro verbo sale sin dibujo. A mitad del paso puede cambiar («Enfoca» por «Acerca») con `cambia()`: es el mismo letrero y no se mueve de lado. Si mueve dos cosas (`tambien`), «Mover con botones» le pone cuatro flechas de 44 en lugar de − y +. En celular va pegado a la orilla del lado de su mano; en PC y proyector, junto a su `control`. Con `espeja`, «Soy zurdo» lo cambia de lado. **Por el ocular no**: la izquierda enfoca y la derecha recorre para todos. Con «Mover con botones», − y + van dentro del letrero, en lugar del dibujo, y por el ocular «con qué» se queda en una palabra.
- **En la zona de las manos** solo entra lo que lleva `data-manos`: los letreros, la mano ayudante, las respuestas, el sol con su hoja y el círculo «de cerca»; el kit ya se lo pone. `revisaLugar` falla con todo lo demás, y con una frase de tres renglones. **`revisaTapado`** (`interfaz/pruebas/revisar-tapado.js`, 28 dic) mide qué tanto tapa la interfaz la mano, el control del paso y lo que se mira; `vigilaTapado` lo hace en cada cuadro. Si la pieza no declara sus datos, falla.

## Nada de cortes duros (Gato, 24 dic 2026, para todo Amoxtli)

- **Todo cambio lleva difuminado:** de color, de sección, de imagen y de página. Nunca una raya recta entre dos fondos ni una imagen cortada contra el fondo.
- **De una sección a otra la luz cambia poco a poco al bajar.** El fondo es uno solo y se va tiñendo; las secciones no traen cada una su caja de color.
- **Una imagen se funde en sus cuatro orillas** (`mask-image` con degradado) o llega hasta la orilla de la pantalla. Un video o un dibujo encimado también: sin recortes cuadrados alrededor de una flama, un humo o un brillo.
- **Al abrir una práctica se entra en ella:** crece desde donde se tocó y lo de atrás se queda hasta que la práctica ya se ve. Sin pantalla negra ni brinco. Al salir se regresa al mismo lugar.
- **Con «menos movimiento»** se conserva el fundido (0.2 s) y se quita el viaje.

## Color, letra y movimiento

**Color.** El azul es añil vivo `#2f4bff`. No es rojo porque el rojo ya significa peligro, y porque el azul se distingue del verde y del rojo con los daltonismos comunes. Se cambia en una variable. Cuidado es naranja vivo `#ff9f1c` con tinta, nunca café. Todo lo demás es casi negro, blanco y grises fríos.

**Letra.** Inter en cinco tamaños: 15 rótulo, 18 texto, 23 título, 36 encabezado, 64 cifra. Los números no bailan (`tabular-nums`). Contraste de 4.5 a 1; sobre una escena se logra oscureciendo con la sombra del tema, sin recuadro.

**Espacios** 4, 8, 12, 18, 28 y 44. **Botones** de 48 px; el principal, 56.

**Movimiento.** Un resorte para lo que se toca (0.6 s) y 0.32 s para lo que entra. Cada movimiento tiene su causa. Con «menos movimiento», todo cambia sin animarse.

**Íconos.** Cuadro de 24, trazo redondo de 1.8 y un punto lleno. El punto es lo que se toca o a donde se llega. Un ícono solo siempre lleva su nombre en `aria-label`.

**Imágenes** al tamaño real de la pantalla, contada en puntos y no en píxeles de CSS. **Ninguna imagen ni clip se estira más de 1.3 veces.** A pantalla completa, los clips se graban en 960 × 1920 (vertical) y 1920 × 1080 (horizontal), y su imagen fija mide lo mismo.

**Proyector.** `data-tamano="proyector"` cambia una variable (`--e: 1.65`) y crecen juntos letra, botones y trazos. Las flechas de Guíame se guardan: el paso se cambia con Re Pág y Av Pág, que es lo que manda un control de presentaciones.

## Sí y no

| Pieza | Sí | No |
|---|---|---|
| Botón principal | «Entrar al laboratorio», uno por pantalla | dos botones azules |
| Ayudante | la mano junto al vaso, y con ella se lleva el vaso | una flecha azul o naranja, o una que no responde |
| Guíame | un título y una o dos frases | explicar el porqué ahí: para eso está «¿Por qué?» |
| Logro | «Paso 24 completo» | confeti, puntos o rachas |
| Peligro | franja rayada, «Peligro: cierra el gas» y el botón que lo resuelve | solo pintar de rojo |
| Respuesta que no es | «Todavía no» y una pista | tache rojo, «Incorrecto» |
| Confirmación | «Empezar de nuevo» en el botón | «Aceptar» |
| Error | qué pasó, qué se conservó y qué hacer | «Error 404» |
| Ícono | con nombre visible, o con `aria-label` si es muy conocido | un ícono raro sin nombre |
| Vidrio | sobre la escena | dentro de otro vidrio, o con textos largos |
| Fondo | casi negro, blanco, gris frío | crema, beige, papel, café, tornillos, placas |
| Reporte | blanco, tinta y renglones para escribir | fondos o color que gasten tinta |

## Nueve pruebas, en orden

Si una falla, la pieza no avanza, pero la revisión recorre las nueve y dice todo de una vez. Las revisa un chat que no hizo la pieza, a tamaño completo, en 360, 433, PC y proyector. «Terminado» lo dice Gato.

1. **Cambio:** pon el elemento en otro tema. Si también queda bien, es adorno: se quita.
2. **Dedo:** tápalo. Si nada se pierde, se quita.
3. **Regla:** si se puede trazar con regla dónde acaba un fondo, está mal. Se mira también a la mitad de cada cambio.
4. **Tamaño:** la misma cosa no sale en dos tamaños, salvo que compararlos sea la lección.
5. **Un trazo:** una sola manera de dibujar por pantalla.
6. **Un segundo:** se mira y se quita. Se recuerda una sola cosa.
7. **Zona protegida:** libre. La cuida la prueba automática, `pruebas/revisar-lugar.js`.
8. **Pulgar:** se alcanza con una mano, cualquiera de las dos.
9. **Hermanos:** se nota que son familia y no se confunden.

**Qué trae cada entrega para revisarse:**

- Rama y commit, para abrir la pieza y no juzgar solo por fotos.
- Capturas completas, una por archivo, sin recortar ni juntar: 360 × 740, 433 × 872, 1366 × 768 y 1920 × 1080 en modo proyector.
- **Portada:** quieta, con el dedo encima y a la mitad de la entrada. Para «Hermanos», otra portada al lado.
- **Práctica:** cada paso al empezar, mientras se arrastra y logrado. En la probeta, además, verter con 0, 3 y 37 mL.
- El resultado de `revisaLugar` por paso y tamaño, y lo que no se pudo probar.

**La luz, sobre foto real** (`pruebas/revisar-luz.js`; el ejemplo de cómo se corre está en `probar-lugar.mjs`):

- **Letra:** 4.5 a 1, o 3 a 1 si es grande, contra lo peor que tenga atrás.
- **Orilla en lo claro:** al menos 60 % del contorno llega a 3 a 1. **En lo oscuro,** 15 %: ahí lo que se busca es el ícono blanco.
- **Con «Más contraste»:** letra 3 a 1 y orilla 2 a 1. Es un cálculo con 1000 lux de proyector y 250 de salón, no una medida en un salón.
- Un solo vidrio por pantalla y ninguna crema.

## Qué le falta a cada pantalla

La columna dice lo particular; los lugares de siempre están en «Dónde van».

| Pantalla | Vidrio | Qué falta |
|---|---|---|
| Portadas | el de su texto | Pasar las claras |
| Mesa clara | claro | Regresar; quitar pestañas y menús que no se usan en el paso |
| Lectura de cerca | la de hoy se queda | La lente va después de abrir la fábrica, y solo si se leen los tres brazos en un celular y la pesa roja se mueve dentro |
| Ocular | oscuro | Quitar la tarjeta blanca; Regresar; el principal es negro |
| Guíame | el de la pieza | Un paso a la vista, sin tapar lo que pide tocar |
| Preguntas | hoja llena con borde, abajo en celular y a la izquierda en PC | No apagar la escena: ahí está la pista |
| Cuaderno | claro, siempre | Quitar el recuadro azul del título; Regresar en vez de «Listo»; que «Borrar» pregunte antes |
| Ajustes | hoja llena | Un solo azul, sin pastillas, y «Más contraste» |
| Avisos | hoja llena | Ícono y qué hacer; hoy es una barra negra |
| Errores | hoja llena, filo de tinta | «Reintentar»; nunca rojos |
| Minijuegos | el de su texto | «Volver» a la izquierda, sin aro azul |
| Tenochtitlan de día | claro | Quitar dos cajas de texto y marcar la orilla |
| Página de Tenochtitlan | oscuro | Quitar el dorado y las pastillas |
| Página pública | oscuro | Cambiar la de inicio, que sigue en crema |
| Ficha del maestro y reporte | ninguno al imprimir | Inter y tinta; que el menú del navegador también imprima sin botones; renglón a mano para nombre y grupo |
| Proyector con luz | lleno | Probarlo en un salón de verdad |

El muestrario todavía enseña Guíame en PC como franja al pie, y los botones dentro de las hojas, sin borde de luz: va en la siguiente versión, después de abrir la fábrica (Gato, 26 dic 2026).

## Para usarla

```html
<body class="ax" data-tema="claro">
  <button type="button" class="boton sobre icono redondo" aria-label="Ajustes">…</button>
</body>
```

`piezas.js` devuelve el HTML de cada pieza: `P.guia({ n: 24, de: 45, titulo, texto })`. Los ayudantes, igual: `ayudante("ojo", { estado: "mueve", hacia: "arriba", nombre: "Baja los ojos al nivel del agua" })`. Cómo se enlazan: [adoptar-interfaz.md](adoptar-interfaz.md).
