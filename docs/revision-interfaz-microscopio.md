# Revisión externa: la interfaz dentro del microscopio

**Qué se revisó:** `motores/ojos-y-manos`, commit `5c7525e5`, abierto en una carpeta aparte. F solo mira y apunta; no se cambió nada de A.
**Contra qué:** las imágenes aprobadas de Diseño, el muestrario de F y las reglas de `docs/interfaz.md`.
**Capturas:** carpeta `amoxtli-reunion`, `ojos-y-manos/revision-microscopio/`. El número de la primera columna es el del archivo; la tabla va de lo más grave a lo menor.
**Avance:** vistas una por una 221 fotos: 360, 433, 1366 y 1920 completos; 433 en zurdo y con letra grande; a 433, también el foco del teclado, las hojas, Conocer y Ponte a prueba. Faltan 433 con botones y con «Más contraste», y repetir hojas y foco en los otros anchos.

**Lo del kit, corregido el 28 dic:** filas 4 (mi parte), 8, 12, 13, 22, 24, 26 y 27. Con el microscopio de A y el kit nuevo se vieron la 4, 8, 12, 13, 22 y 27: a 433 en zurdo y con letra grande, y a 1280×720 y 1024×768 con «Modo clase». La 24 y la 26 se vieron solo en el ejemplo del kit. La fila 4 no se cierra hasta que A apunte la línea a la muestra (`ojos.js:159`).

**Grave** = enseña algo equivocado o no se puede leer. **Media** = se nota y estorba. **Menor** = detalle.

| # | Cuadro | Ancho | Qué pasa | Gravedad | Cómo se arregla | De quién |
|---|---|---|---|---|---|---|
| 1 | 4 · La pones | Todos | Dice «Justo en la luz», pero la muestra y el aro están adelante del hueco, fuera del rayo; el aro se sale de la platina. Al soltar, la laminilla se desliza sola hasta el hueco. | Grave | Mover la meta al hueco (`OJ_FRENTE`), para que la muestra ya quede en el rayo cuando el botón se pone azul. | A |
| 2 | 3 → 4 | 360, 433 | Al acercarse la cámara, el ocular negro pasa detrás de la frase: letra negra sobre negro. | Grave | Apagar la frase durante el viaje y encender la nueva al llegar. | A |
| 28 | 3 · La tomas, cerca de la caja | 433 | Con la laminilla en la mano junto a la caja, la vista se acerca a la caja: la platina negra queda detrás de la frase (1.2 a 1) y el ocular y los objetivos salen de la pantalla. Al soltar, sigue así más de segundo y medio. | Grave | No acercarse a la caja; o que el velo de arriba pase delante de la platina, como en el cuadro 4. | A |
| 3 | 3 y 4 | Todos | Aro ámbar, aro azul, sombra gris, hilo y punto, todos de orilla dura. El ámbar es el color de «Cuidado». No están en el diseño. | Media | Dejar una sola señal, con orilla difuminada y en azul. | A |
| 4 | 6 · Subes la platina | Todos; peor en zurdo | La línea gruesa y su punto tapan la punta del objetivo: justo la distancia que hay que cuidar. En Diseño es una línea fina que llega a la muestra, sin punto. En zurdo cruza toda la platina. | Media | Línea fina sin punto, dirigida a la muestra. | F (kit) y A (a dónde apunta) · **Kit: corregido.** Falta que A la dirija al vidrio (`ojos.js`, `deCerca()`) |
| 5 | 7 · Acercas el ojo | Todos | La lente se ve apagada, no hay manos y siguen los tres botones. Antes del campo cruza una medialuna gris. En Diseño la luz ya se asoma en la lente, con las dos manos en los tornillos y sin botones. | Media | Encender la lente al acercarse, centrar el campo en ella desde el primer instante, y seguir el diseño en manos y botones. | A |
| 6 | Después del 8 | Todos | Al dejar de mirar no hay frase de cierre: solo vuelve «Mirar por el ocular». | Media | Una frase corta de cierre y el siguiente paso. | A |
| 7 | 1 · Llegas | Todos | No entran las dos manos que pide Diseño. La frase es otra: «¿De qué está hecha una cebolla?» en vez de «Vamos a ver una cebolla». | Media | Poner las dos manos en espera; confirmar la frase. | A |
| 8 | 3 → 4 y 4 → 5 | 360, 433 | La frase cambia de renglones antes de apagarse: pasa de 2 a 3 y de 2 a 1, y queda encima del tubo. | Media | Cambiar el ancho de la frase cuando ya está apagada. | F (kit) y A · **Kit: corregido** |
| 9 | 2 al 8 | Todos | Son 8 rayitas y «Prende la luz» ya trae 2 llenas. En «Gira el tornillo chico» están las 8 llenas antes de lograrlo. En Diseño son 7, empieza con 1 y la última se llena al ver las células. | Media | No contar «Llegas» como paso y llenar la última solo al lograrlo. | A |
| 10 | 8 · Enfocas | 1366, 1920 | El campo tapa el objetivo y media laminilla. En Diseño a 1920 se ven completos los dos. | Media | Bajar el microscopio en la cámara del ocular, no achicar el campo. | A |
| 11 | 6 · Subes la platina | 360 | El botón de Ajustes toca y tapa la orilla del ocular. | Media | Bajar o correr un poco la cámara a 360. | A |
| 12 | 8 · Enfocas | 360 | La explicación tapa cerca de 40 % del campo, justo cuando dice «Cada cuadro alargado es una célula». | Media | En el ocular, ponerla debajo del campo. | F (kit) · **Corregido** |
| 13 | 3 · Error | 360, y 433 con letra grande | «Toma la laminilla por una orilla» da 4.4 a 1 a 360 y 4.0 a 1 con letra grande. Se pide 4.5. | Media | Usar el tono oscuro de la explicación. | F (kit) · **Corregido** |
| 14 | 6 · Subes la platina | Todos | El círculo «El objetivo, de cerca» se quita justo cuando dice «Ya está cerca». No se alcanza a ver a qué distancia quedó. | Media | Dejarlo hasta tocar «Mirar por el ocular». | A |
| 15 | 1 · Llegas | 433 | El microscopio llega con orillas en picos y, ya en pantalla, cambia de golpe por el fino. | Media | Esperar al modelo fino antes de quitar la pantalla de carga, o cambiarlo difuminado. | A |
| 16 | 3 · La llevas | Todos | A medio camino la laminilla va por debajo de la platina, sobre la lámpara. Para quedar arriba tiene que atravesarla. | Media | Que suba al tomarla y viaje siempre por encima de la platina. | A |
| 25 | Portada, antes del 1 | 433 | Sale otro microscopio, de color crema, y no el blanco que se usa. Dice «demo». Luego vienen dos «Empezar» seguidos: el de la portada y el del cuadro 1. | Media | Imagen nueva con el microscopio blanco y un solo «Empezar». | A, con Diseño |
| 26 | 2 a 8 · Con teclado | 433 | El foco se nota en todos los botones, pero con teclado no se puede prender, mover ni girar nada mientras «Mover con botones» esté apagado, y nadie lo avisa. | Media | Prender «Mover con botones» solo, al usar la tecla Tab. | F (kit) y A · **Corregido** |
| 17 | 4 · La pones | 360 | Las rayitas que faltan quedan encima del tubo blanco y casi no se ven. | Menor | Se arregla con 7 rayitas o más angostas. | A |
| 18 | 8 · Enfocas | Todos | El frasco se ve a través del guante. En zurdo, además, un pedazo sale sin tapar entre los dedos. | Menor | Apartar el frasco en la vista del ocular. | A |
| 19 | 8 · Enfocas | Todos | Dice «Gira el tornillo chico», pero ese tornillo no se ve y el índice queda suelto junto a las perillas del carro. | Menor | Que el dedo toque algo visible, como en Diseño. | A (postura: C) |
| 20 | 8 · Lo logras y guardas | Todos | El logro se apaga y vuelve igual, ya sin palomita. «Guardado en tu cuaderno» sale sin palomita y con flecha. Los logros van con palomita y sin flecha. | Menor | Un solo cambio, y «Guardado» como logro. | A |
| 21 | 5 · Giras | 1366, 1920 | La mano queda detrás de la cabeza y no toca el revólver. En zurdo sí lo toca. Mientras gira, el rayo sigue prendido sin objetivo encima. | Menor | Acercar la mano al disco y apagar el rayo mientras gira. | A |
| 22 | 6 · Subes la platina | 433 en zurdo y con letra grande, 1366, 1920 | El rótulo del círculo pisa la esquina de la platina; en zurdo y con letra grande tapa media palabra «Amoxtli». | Menor | Correr el círculo un poco hacia afuera. | F (kit) · **Corregido** |
| 23 | 7 · Acercas el ojo | 1366, 1920 | Los tres botones siguen claros cuando ya todo está oscuro y cambian después. | Menor | Cambiar botones y fondo al mismo tiempo. | F (kit) y A |
| 24 | 8 · Lo logras | 1366, 1920 | «¡Ya se ven las células!» sale en dos renglones aunque cabe en uno. | Menor | Quitar el salto en pantalla ancha. | F (kit) · **Corregido** |
| 27 | Ajustes | 433 | Al bajar la lista, la ✕ pisa «Deluxe». Con teclado, «Menos movimiento» queda medio borrado aunque tenga el foco. | Menor | Más aire arriba y abajo al bajar con el foco. | F (kit) · **Corregido** |
| 29 | Conocer y Ponte a prueba · Objetivo 4× | 433 | La línea ámbar rodea la parte del objetivo que está escondida: parece marcar el disco. | Menor | Marcar solo lo que se ve, o girar un poco la vista. | A |
| 30 | 6 · Ya está cerca, y Ponte a prueba | 360, 433 | Los botones de abajo tapan el pie del microscopio y cortan «Amoxtli». | Menor | Subir un poco la vista cuando hay botón. | A |
