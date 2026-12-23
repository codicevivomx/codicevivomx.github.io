# Página de Amoxtli · plan de arte y animación

Carril F, 23 dic 2026. Cubre el inicio, los botones, los alumnos y el salón, ya construidos.

## 1. Qué entendí

La página tiene que **dar ganas de tocar**. Hoy Amoxtli se explica con palabras; aquí se explica solo: las herramientas
nacen frente a ti como globos, pieza por pieza, y en siete segundos entiendes que están hechas de partes que se mueven.

- Del boceto anterior se queda **solo el fondo**. Falló por serio, vacío y sin vida: un objeto quieto en la oscuridad.
- **Izquierda, juego; derecha, calma.** Las herramientas se mueven siempre. El título y la información, nunca.
- «Intercaladas» es literal en el dibujo: cuatro cajas a distinta altura y tamaño, como un perfil de ciudad.
- La manta es un secreto: algo se adivina debajo y dan ganas de jalarla.
- «Caricaturesco pero 3D»: los modelos y la pintura de Tlahcuilo ya lo son. Lo caricaturesco que falta es el
  **movimiento**: peso, elasticidad y sorpresa.

## 2. Guion por tiempos

El reloj arranca cuando el primer instrumento terminó de bajar. Antes ya se leen el título, la información y el botón.
Si algo no ha bajado, el guion espera en ese punto; nunca salta.

| Segundo | Qué pasa | Dónde mira el ojo |
|---|---|---|
| antes de 0 | Fondo, título, información y botón, quietos y completos | título |
| 0.0–0.5 | Sube la primera columna. **Es la anticipación del escenario: anuncia dónde va a pasar algo** | columna central |
| 0.4–3.0 | **Microscopio**, el protagonista: base (pesada), brazo, platina, tornillos, revólver, tubo, ocular. El ocular, ligero, es el último y el que más rebota. Se prende la luz | microscopio |
| 3.0–4.5 | **Mechero**: base, tubo, collarín, y al final se enciende la flama | izquierda |
| 4.4–5.5 | **Probeta**: base, tubo, aro coral; el agua sube | arriba |
| 5.4–6.4 | **Estereoscopio, bajo su manta**: la tela está tendida en su columna y se levanta a golpes. Se oye y se ve el pop, pero no se ve qué es | manta verde |
| 6.3–7.2 | **Balanza, bajo su manta**: igual, ancha y baja | manta azul |
| 7.2–8.4 | **Una sola ráfaga** cruza la escena de izquierda a derecha: se inclina la flama, ondean las mantas. Es el punto final | barrido hacia la información |
| 8.4 en adelante | Vida en reposo (§3.4) | donde quiera |

La ráfaga termina a la derecha a propósito: **entrega la mirada a la información**.

## 3. Mis reglas

### 3.1 Animación

1. **El pop tiene cinco tiempos**: globo tenso (se encoge y tiembla), estallido, inflado, pasada y reposo.
2. **Se infla de verdad, no se escala.** Escalar una pieza de 0 a 1 se ve como un PowerPoint. Aquí primero hay
   un globo de hule con su nudo; al tronar, la malla nace redonda y se acomoda en su forma: el sombreador mezcla cada
   vértice entre una bola y su lugar real. Es la idea
   central del estilo, y sale casi gratis.
3. **El peso manda.** Cada pieza declara un solo número, su masa (0 a 1). De ahí salen todos los tiempos: lo pesado
   anticipa más, se infla lento, casi no se pasa y **hunde a las demás al caer**; lo ligero es rápido, se pasa mucho y
   rebota más veces.
4. **Todo se conserva.** Si una pieza se estira, adelgaza. Es lo que separa «goma» de «zoom».
5. **Todo reacciona.** Cuando llega una pieza, el instrumento completo se comprime un poco y la columna acusa el golpe.
6. **Todo es función del tiempo.** Las poses se calculan, no se acumulan. Así la tira de cuadros es repetible, pausar es
   exacto y un celular lento salta cuadros pero no se desincroniza. La única excepción es la tela, que se simula.

### 3.2 Color y luz

- Fondo: `radial-gradient` de #35373d a #0f1216, el de la presentación. La luz del fondo queda **detrás de las
  herramientas**, no al centro: así su silueta se recorta.
- Los instrumentos conservan su color. El color nuevo entra por las **mantas**: verde azulado y azul, parientes del
  verde de Biología y el azul de Física. Nada café ni sepia. El único rojo de la interfaz es el grana del botón.
- Columnas en gris azulado, dos tonos arriba del fondo: están para dar altura, no para verse.
- Un sol cálido muy de lado, desde la izquierda (de frente todo salía plano), sombra fría (la de Tlahcuilo) y sombra de contacto. La flama da un halo tenue.
- La flama descansa en amarillo y se pone azul por momentos o al tocarla. La azul casi no se ve en lo oscuro, y en el
  laboratorio la amarilla es justo la que se deja en espera por visible.

### 3.3 Composición

- Perfil de ciudad con columnas de distinta altura que se pierden en la oscuridad. Resuelven «intercaladas a distintas
  alturas» **con una razón física**: nada flota.
- Tres planos: las mantas al frente, el microscopio en medio, la probeta y el mechero atrás.
- Un protagonista: el microscopio ocupa cerca del doble que los demás.
- En el celular, título, herramientas e información, una debajo de otra. En PC, herramientas a la izquierda; a la
  derecha, título arriba y recuadro abajo, como en el dibujo.

### 3.4 Movimiento infinito

- **Capa continua**, apenas visible: la flama, la tela, el polvo de luz y un vaivén mínimo de cámara.
- **Capa de solistas**: gestos cortos con pausa larga (el revólver gira y encaja, suben burbujas en la probeta). El
  orden y el momento salen del número de turno, revueltos: no hay un ciclo que se note.
- Un solista a la vez. Primero pensé en un periodo distinto para cada uno, pero a veces coincidían tres.

### 3.5 Sonido

- Apagado hasta que se active. Pop sintetizado (0 KB): grave y largo en lo pesado, agudo y corto en lo ligero. El microscopio
  suena de grave a agudo, como una escalita: **el armado es una melodía**.
- Bajo la manta el mismo pop suena apagado, con un filtro.

## 4. Cómo hacerlo: dos caminos

| | A · 3D en vivo (three.js del repo) | B · Animación pregrabada (Blender → video o cuadros) |
|---|---|---|
| Calidad del pop | muy buena; la tela es ligera | la mejor posible, con tela de cine |
| Tocar, destapar, reaccionar | natural | cada reacción es otro video |
| Movimiento infinito sin repetición | sí | no: un video siempre se repite |
| Peso estimado | 200 KB de código comprimido + 576 KB de modelos | 2 a 6 MB con transparencia, y dos formatos |
| Nitidez en proyector | la que dé el equipo | fija |
| Celular sencillo | trabaja la tarjeta: menos resolución y sin suavizado | fácil de reproducir, caro de bajar |
| Cambiar un detalle | una línea | volver a renderizar |

**Elijo A.** Tocar y no repetirse son la mitad del encargo, y los modelos ya están separados por piezas.

En un celular sencillo: resolución 1×, tela con menos nudos, 30 cuadros por segundo como meta. Si no hay WebGL o falla
la carga, el título, la información y el botón siguen completos. **No hay librerías nuevas**: three.js, el cargador y
esbuild ya están en el repo.

## 5. El salón y los alumnos: la idea de partida (lo construido está en 13 y 14)

1. **Un solo personaje hasta que convenza.** Propio: cabeza grande, manos grandes (Amoxtli se usa con las manos), cuerpo
   simple, como un muñeco de vinilo. Sin parecido con nadie, sin escudo y sin uniforme real: sudadera lisa y tenis.
2. **Se modela en Blender** con la misma pintura (3 tonos y tinta), con esqueleto sencillo: columna, cabeza, brazos y
   manos de tres dedos y pulgar. Meta: menos de 200 KB y 8 000 triángulos.
3. **La cara son dibujos que se cambian** (ojos y boca en una textura chica), no huesos: más caricatura y más barato.
4. **Primero la actuación**: respira, parpadea, sigue al dedo con la mirada, levanta la mano, se asombra. Se prueba con
   la misma regla de tiras de cuadros que el pop.
5. **De uno a un grupo**: mismo esqueleto, variaciones de peinado, tono de piel, altura, lentes y color de sudadera.
   Seis alumnos con ritmos distintos. Al menos uno en silla de ruedas y otro con auxiliar auditivo.
6. **El paso del inicio al salón**: la cámara retrocede y las columnas resultan ser las patas del estante. Las mismas
   herramientas quedan en sus repisas: no se vuelven a cargar y la página se siente un solo lugar.
7. El estante es claro (blanco hueso y verde), nada de madera café.

## 6. Qué puede salir mal

| Riesgo | Cómo lo evito |
|---|---|
| Se ve como plantilla de presentación | inflado real de la malla, masas distintas, reacción en cadena |
| Mareo o distracción al leer | el texto no se mueve; un solista a la vez; botón de pausa; «reducir movimiento» |
| Celular lento | calidad automática del kit, piezas juntadas por cuerpo, pausa fuera de pantalla |
| La tela atraviesa el instrumento | choca con volúmenes simples más grandes que la pieza |
| La introducción cansa a la segunda visita | el botón sirve desde el primer instante y nada bloquea la lectura |
| Nadie descubre que la manta se quita | el puntero cambia, y la manta «respira» como si algo quisiera salir |
| El texto en 3D no lo leen los lectores de pantalla | cada herramienta es un botón real de HTML sobre el dibujo, también con teclado |

## 7. Textos

Van en `plantilla/pagina/textos.js`. Elige Gato:

- Frase: quedó puesta «El laboratorio que sí puedes tocar», más corta y más de secundaria. La anterior está lista como alternativa en el mismo archivo,
  con la instrucción para cambiarla.
- Botón: «Entrar al laboratorio» está bien; no lo cambiaría.

## 8. Prueba del pop: vueltas de mejora

Instrumento de prueba: el microscopio, con 13 piezas. Tiras de un cuadro cada 40 ms. Mientras el semáforo estuvo ocupado,
las primeras vueltas se vieron con un dibujante por software en node que corre el mismo código de la escena.

| Vuelta | Qué mostró la tira | Qué cambió |
|---|---|---|
| 1 | El «globo» parecía la misma pieza en chico: los modelos tienen pocos vértices y al volverlos bola se juntaban en los polos. El aro del estallido parecía mira de videojuego. Instrumentos chicos sobre columnas enormes: otra vez vacío | Un globo de hule de verdad, con nudo y brillo, del color de la pieza; al tronar nace la pieza, todavía redonda. Fuera el aro. Instrumentos 40 % más grandes, columnas más delgadas |
| 2 | Las tiras de hule formaban una margarita. La pieza nacía muy chica y quedaba un hueco al tronar. Hasta tres globos a la vez. La base se hundía en la columna al pasarse de aire | Tiras acostadas sobre la piel del globo, desiguales. La pieza nace casi del tamaño del globo. Las piezas de apoyo (guía, piñón, luz) salen calladas, sin globo. Al engordar, la pieza sube |
| 3 | Bajo la manta: la tela se resbalaba sola, parecía cartón y los oculares la atravesaban (un fantasma con ojos) | La tela se agarra de lo que toca, dobla más, tiene esquinas redondas y choca con bloques fieles a cada pieza. Lo de abajo no se dibuja hasta que la mano la levanta |
| 4 (ya en Chrome) | El microscopio y las mantas salían planos y quemados. La flama de polígonos parecía un rayo. Orillas de la tela con picos. El líquido, deslavado por el vidrio | Luz de lado. Flama del mechero del repo (`mechero/flama.js`). La tela se dibuja con el doble de nudos de los que se simulan. El líquido se pinta después del vidrio. Los globos casi blancos bajan un tono para que se vea su brillo |
| 5 (ya en Chrome) | La manguera colgaba cortada en el aire hasta que llegaba la columna de enfrente. Con todo destapado, 139 000 triángulos | La manguera rodea su columna y esconde la punta. Fuera cuatro piezas que no se ven, o casi, y columnas con menos caras |

## 9. Crítica de la pantalla completa

- La manta azul se metía bajo el recuadro y se salía del celular: más chica y más al centro.
- Pausa y sonido caían encima de una manta: ahora van arriba a la derecha, donde no pasa nada.
- En 390×844 el botón quedaba cortado: herramientas e información más compactas; cabe todo en una pantalla.

## 10. Medidas (Chrome en esta PC; falta un celular sencillo)

En el celular de gama alta de Gato la copia marcó 89 cuadros por segundo al inicio y después 119–120. **Es la frecuencia de esa
pantalla, no lo que le sobra a la tarjeta.** No es permiso para gastar: la meta sigue siendo 30 o más en un celular sencillo, sin probar todavía.

**Rendimiento sin medir.** La versión con botones nuevos y salón se mide en la ronda de D con la PC libre; está anotada en
[medidas-pendientes.md](../medidas-pendientes.md), junto con triángulos, llamadas y pesos, que sí están bajo el tope.

Lo que se alcanzó a ver antes de posponer las mediciones, **con la PC ocupada por otros programas**, solo orienta (cuadros por segundo, procesador ×4 más lento):

| | Entrada | Reposo | Viaje | Salón |
|---|---|---|---|---|
| Primer encargo, tarjeta de video (PC libre) | 74 a 83 | 70 a 76 | | |
| Primer encargo, sin tarjeta (PC libre) | 35 | 23 | | |
| Versión actual, tarjeta de video (PC ocupada) | 23 | 43 | 30 | 34 |
| Versión actual, sin tarjeta (PC ocupada) | | | 11 | 17 |

- La tela era lo que más cuentas pedía. En calma se simula a media marcha y en el salón a un cuarto: las cuentas por cuadro bajaron de 20.6 a 7.4 ms.
- Sin tarjeta lo caro es dibujar, no calcular. Si la ronda lo confirma, lo primero que quitaría en ese nivel es la tinta del estante y de los muebles.

## 11. Botones e interfaz

Crítica de Gato: junto a los instrumentos se veían demasiado simples. Probé tres direcciones **dentro de la pantalla real**, cada una en reposo,
con el puntero encima y hundida: [botones-comparados.webp](botones-comparados.webp).

**Elegí A, «cuerpo esmaltado».** El recuadro es una placa del mismo esmalte crema del microscopio; el botón principal, una tecla de hule grana
que se hunde en su hueco; pausa y sonido, perillas con estrías como las del macrométrico. Es la única en que la interfaz parece
una pieza más del equipo, y la que se entiende como «esto se toca» sin explicarlo.

- Se hunden al tocar y regresan con un resorte. Al pasar el puntero se levantan un poco.
- El principal invita con **un solo saltito** de vez en cuando, y nunca mientras alguien lo usa. No parpadea.
- Nombres: una sola placa a la vez, en un lugar libre, que se va sola. Ya no hay etiquetas encima del mechero ni del microscopio.
- El recuadro no se mueve. Texto a 4.5:1 o más, 44 px o más y foco visible: lo revisa `probar-pagina.mjs`.

## 12. Retoques del inicio

- **Manta azul:** más chica y corrida, para que asome la punta graduada del brazo de la balanza. Antes no había forma de adivinarla.
- **Manta verde:** el pico salía de que la tela chocaba con un cuerpo que no seguía al cabezal. Ahora lo sigue y la tela cae redonda.
- **Columnas:** la orilla azul era un borde parejo; ahora es un reflejo suave que solo aparece de un lado.
- **Mechero:** ya usa el modelo ligero de C (`mechero-ligera.glb`). Para cambiarlo basta la ruta en `elenco.js`.

## 13. El alumno

Muñeco propio: cabeza y manos grandes, sudadera lisa y tenis, sin escudo ni uniforme. **Cambié Blender por un modelador en código**
(`modelos/fuentes/alumno.mjs`): las formas se funden como plastilina, sale con esqueleto y volver a exportar tarda segundos, sin hacer
fila en el semáforo. Los cuatro personajes, con sus peinados y accesorios, pesan 87 KB. La cara la dibuja el sombreador, no una textura:
ojos, párpados, cejas y boca se mezclan sin saltos.

La actuación va por **momentos** (mira, halla, cuenta, duda) que cada quien elige según lo que acaba de hacer. Cada parte del cuerpo
sigue su meta con un resorte, y las manos llegan a su objeto calculando el codo.

| Vuelta | Qué mostró la tira | Qué cambió |
|---|---|---|
| 1 | Cabeza en punta, mirada fija de muñeco, manos chicas, fleco de casco | Cachetes, iris más grande, manos 24 % más grandes, fleco por mechones |
| 2 | Los dedos salían pegados y la manga jalaba el torso al levantar el brazo | Dedos y mangas como piezas aparte |
| 3 | Ya usa el microscopio, pero el asombro era un solo gesto y los párpados cerraban cuadrados | Asombro en cuatro tiempos: se congela, entiende, se echa atrás y ríe. Párpados nuevos. Un ademán distinto por frase |
| 4 (los cuatro juntos) | La mano tapaba la cara al levantar el matraz y al gotear; los lentes de los goggles parecían otros ojos; quien contaba daba la espalda | Agarre más abajo, gotero visible, lentes de color y casi siempre le cuenta a quien tiene enfrente |

Tiras: [alumno-vueltas.webp](alumno-vueltas.webp).

## 14. El salón

**Un solo lugar.** La cámara solo retrocede; no hay corte. Las columnas del inicio terminan en la repisa de un estante de metal, las luces
se prenden de izquierda a derecha y debajo aparecen los alumnos. Lo mueve el desplazamiento; el botón «Ver el salón» solo desplaza por ti
y se vuelve «Volver». Viaje: [salon-viaje.webp](salon-viaje.webp).

- **Cuarto:** pared fría clara con azulejo, estructura metálica y mesa de resina oscura. Nada de madera café.
- **Vida propia:** luz de ventana con sombra de hojas que se mecen, planta, y un reloj que da la hora de verdad.
- **Cuatro alumnos, un esqueleto:** microscopio, matraz con gotero, balanza con un limón y cuaderno. Uno usa silla de ruedas y auxiliar auditivo;
  otro, lentes. Cuando alguien descubre algo, los demás voltean cada quien a su tiempo, y no siempre todos. Nadie mira a la cámara.
- **Sin ciclo:** cada quien elige su siguiente momento y su duración según lo que acaba de hacer. En 30 minutos simulados, menos del 2 % de las
  secuencias de 12 cambios se repite, y casi nunca cambian dos a la vez.
- **El recuadro no se mueve:** cambian el texto y las indicaciones a la mitad del camino. Se editan en `textos.js` (`indicaciones`: de 1 a 4 renglones).
- **Celular:** el salón ocupa lo que se ve arriba del recuadro y el título se va. Si hay poco alto, se corta el estante y no a los alumnos.

**Cómo cabe en el mismo tope.** El salón es un archivo aparte que se baja cuando se pide (o cuando el puntero ya va al botón). Al prenderse la luz, los
instrumentos del estante se cambian por modelos ligeros en el mismo cuadro, a oscuras. La tela se dibuja con la cuarta parte de caras y se simula más despacio.

| Vuelta | Qué se vio en Chrome | Qué cambió |
|---|---|---|
| 1 | 195 000 triángulos a medio viaje, título cortado en el celular, orillas negras donde acababan pared y piso | Modelos ligeros desde que aparece el cuarto, el salón usa el lugar del título, cuarto más grande |
| 2 | El salón se asomaba un instante al cargar; en 360 px los botones se salían; el mechero seguía prendido con «reducir movimiento» | Se prepara sin dibujarse; fila más compacta; el cuadro quieto también apaga la flama |
| 3 | La manguera del mechero desaparecía a medio viaje; con poco alto se cortaban las cabezas | Manguera también en el modelo ligero; encuadre más alto |
