# Microscopio · pendientes del 23 dic (rama `motores/microscopio-pendientes`)

Sale de `motores/microscopio-unidad`. Tres encargos del coordinador.

## 1. «planos diatomeas 10×: paso suave» en alta y deluxe

**No es un salto del producto: era la medida.** La falla no depende del nivel de calidad sino de dibujar con la tarjeta
de video (las suites de alta y deluxe corren con `GPU=1`; la de ligera, por software).

| Corrida (diatomeas 10×, 12 pasos de medio a arriba) | Salto mayor / cambio total (medida de antes) |
|---|---|
| main `b4b65f8`, alta con tarjeta | 0.49 / 0.91 = 0.54 → falla |
| esta rama, alta con tarjeta | 0.49 / 0.91 = 0.54 → falla (idéntico) |
| esta rama, «ligera» con tarjeta | 0.49 / 0.91 = 0.54 → falla (idéntico) |
| esta rama, alta por software | 0.23 / 0.94 = 0.24 → pasa |
| esta rama, ligera por software | 0.20 / 1.00 = 0.20 → pasa |
| alta con tarjeta, esperando 600 ms en cada paso | idéntico: no es que la imagen llegue tarde |

Qué pasa: la nitidez baja igual en las cinco (3.66, 3.62, 2.78, 2.42… hasta 1.30), o sea que el desenfoque es el
mismo. Lo que cambia es el fondo liso del campo: con la tarjeta sube o baja **un nivel de gris de 255** entre un paso y
otro (redondeo). Entre los pasos 0 y 1, donde la imagen casi no cambia, la diferencia media es 0.27 niveles con tarjeta
y 0.01 por software; es pareja en toda la imagen (0.2 a 0.4 en las 36 zonas) y nunca pasa de 5 niveles. No se ve. Pero
las diatomeas a 10× son motas tan chicas que todo el barrido cambia apenas 0.9 niveles en promedio, así que ese ruido
pesaba como medio barrido.

Arreglo de la prueba (`captura-demo.mjs`, grupo `laminillas`), sin tocar el umbral de 0.45: «paso suave» se mide con el
campo completo, pixel por pixel, **sin contar los cambios de un solo nivel**. Evidencia, con las mismas 13 imágenes de
cada corrida:

| | Antes (razón) | Sin cambios de un nivel | Con un corte fingido (6 pasos en un plano, 6 en el otro) |
|---|---|---|---|
| alta con tarjeta | 0.51 | 0.14 | 1.00 |
| alta por software | 0.24 | 0.14 | 1.00 |
| ligera por software | 0.20 | 0.16 | 1.00 |

La tarjeta y el software dan ahora lo mismo y un corte de verdad se sigue detectando. La prueba anota también la razón
de antes (`razonAntes`). `FOTOS=<carpeta>` guarda la imagen de cada paso.

## 2. Pedidos 4, 5 y 6 de B

- **`kit/prueba.js` sin reloj** (4): un reto sin `limite` (o `tiempo_s` en el archivo de datos) no muestra el reloj, no
  termina «fuera de tiempo», su botón dice «Empezar reto» y al lograrlo dice «¡Lo lograste!» sin el tiempo. La evidencia
  guarda igual lo que tardó. Con límite nada cambia. Las preguntas nunca llevaron reloj.
- **`kit/evidencia.js` recuerda un valor** (5): `sesion.poner("paso", 5)` y `sesion.leer("paso", 0)`, guardado con la
  sesión (se borra con `sesion.reiniciar()`). Ojo: `sesion.anotar(lista, x)` ya existía y es otra cosa (agrega a una
  lista); por eso no se llama `anotar` como propuse el 23 dic.
- **`kit/demo.css` en una página que se desplaza** (6): con `class="pagina-larga"` en `<body>` la página crece y se
  desplaza; sin la clase, todo sigue fijo a la pantalla como antes. La unidad puede enlazar `demo.css` y dejar de
  repetir los botones.
- Pruebas: `probar-sin-reloj.mjs` (node, 18 revisiones) y `probar-pagina-larga.mjs` (Chrome).

## 3. El modo de la unidad en alta y deluxe

`probar-enlace-unidad.mjs` acepta `CALIDAD=alta|deluxe GPU=1`. La primera corrida **falló en los dos niveles**: en
incógnita se veía lo escrito a lápiz en la laminilla. Causa: al cambiar de nivel, a media transición, Tlahcuilo vuelve a
prender las calcas del nivel que entra, y con ellas las etiquetas de las laminillas (también pasaba sin incógnita: se
prendían las dos etiquetas, la de cebolla y la de mejilla, hasta el siguiente movimiento). Arreglo en
`microscopio-demo/demo.js`: la página vuelve a acomodar el modelo en cada cuadro de la transición. La prueba pide ahora
una sola etiqueta sin incógnita y ninguna con incógnita, en los tres niveles.

### La medida nueva en deluxe: el campo cambia de resolución a medio barrido

Con la medida nueva, la primera corrida del grupo `laminillas` dio alta 106 ok, ligera 106 ok y **deluxe 3 fallas**
(cebolla 40×, mejilla 10×, hoja 10×): un solo paso con un cambio de 10 a 13 niveles, mayor que todo el barrido. Causa:
en deluxe, con la tarjeta, la calidad automática cambia la resolución del campo del ocular a medio barrido (de 676 a
507 px de ancho, y a veces de regreso), y los pasos de antes y de después no se pueden comparar pixel por pixel. No es
un corte entre planos (la medida de antes, a 64 × 64, da 0.22 a 0.31 en esos mismos barridos). La prueba repite el
barrido cuando el campo cambió de tamaño (hasta dos veces; lo anota en `repetido`) y falla si no logra uno parejo.
Que el campo cambie de resolución mientras se enfoca queda anotado en `docs/medidas-pendientes.md`: **rendimiento sin
medir**.

### Corridas de cierre (23 dic)

- Grupo `laminillas` con la medida nueva: alta 106 ok (dos corridas), ligera 106 ok, deluxe 105 ok y 1 falla nueva:
  «planos cebolla 10×: sin datos». Salía 1 de cada 3 veces al abrir la primera página en deluxe: la prueba daba por
  cargados los datos de la laminilla a los 2 s. Ahora los espera (tope 10 s). Después, cinco repeticiones en deluxe de
  cebolla, mejilla y hoja: 9 ok cada una, 0 fallas.
- **La tanda completa de `laminillas` en deluxe no se repitió** después de ese último cambio (turnos de 10 minutos):
  corre en GitHub al subir la rama. Las tandas 1, 2 y 4 no se corrieron en esta rama en la PC.
- `probar-enlace-unidad`: TODO BIEN en ligera, alta y deluxe. `probar-pagina-larga`: TODO BIEN. `probar-sin-reloj`:
  TODO BIEN (18). lint, tipos y armado al día. **Rendimiento sin medir** (`docs/medidas-pendientes.md`).
