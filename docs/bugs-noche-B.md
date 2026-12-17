# Caza de bugs · página «Tenochtitlan, 1519» (noche del 16 al 17 dic 2026, carril B)

Recorrido: todas las paradas a 360, 390, 412 (cel, DPR 3, toques), 1280 y 1920 × 1080 (mouse), normal, en modo clase y
con «reducir movimiento». Herramienta: `historia/tenochtitlan/pagina/pruebas/probar-pagina.mjs` (con el semáforo),
que desde esta noche también recorre el modo clase completo con Av Pág y todas las paradas con «reducir movimiento».

Estado: **arreglado** (y probado), **arreglado sin probar** o **abierto**.

## Encontrados

### 1. La capa de relieve tiraba un error al quedar en reposo · arreglado
- Pasos: PC 1280, abrir la página, bajar al viaje y esperar en cualquier parada pintada.
- Pasaba: en consola `TypeError: Cannot read properties of undefined (reading '0')`, la página mostraba el aviso
  «Algo falló…» y el relieve nunca se encendía. El aviso tapaba la barra del modo clase (por eso fallaban también
  «Anterior» y Esc) y la línea de tiempo de las etapas.
- Causa: el paralaje en reposo llamaba a `pinta()` con una sola vista y la función esperaba dos.
- Arreglo: `pinta()` usa la misma vista cuando no le pasan la segunda (`pagina.js`).

### 2. Modo clase, letra un poco chica a 1280 · arreglado
- Pasos: PC 1280 × 800, «Modo clase».
- Pasaba: el texto de las tarjetas medía 19.4 px (tope que fijé para proyector a 1280: 20 px).
- Arreglo: la unidad del modo clase crece un poco más con la pantalla (`--u` en `estilos.css`): 21 px a 1280, 30 a 1920.

### 3. «Reducir movimiento»: de regreso a la primera parada, la imagen quedaba a medias · arreglado (era de la prueba)
- Pasos: con «reducir movimiento», recorrer las paradas y volver a la primera.
- Pasaba: la primera parada se revisaba con la sección del viaje a media pantalla. Era la prueba, no la página: al
  volver a la parada 1 la prueba ahora sube hasta el inicio del viaje, como haría un alumno.

### 4. Cel: al deslizar con el dedo, la página se pasa de largo · arreglado
- Pasos: 360, 390 o 412, bajar al viaje y deslizar con el dedo de la parada 1 a la 2.
- Pasaba: la página bajaba unos 11 000 px sin que la tarjeta 2 llegara a mandar. Consecuencias que salían en la
  prueba: sin acercamiento guiado a «El recinto sagrado», y a 390 el dedo acababa sobre el deslizador del corte y lo
  abría («empieza cerrado» fallaba).
- Causa probable: el paralaje en reposo (WebGL en cada cuadro) ocupaba el hilo principal mientras la página se
  deslizaba. En un cel con GPU pesa menos que en Chrome sin ventana, pero gasta batería igual.
- Arreglo: el vaivén se detiene mientras la página se desliza y vuelve 400 ms después. La prueba ahora anota a qué
  tarjeta llega tras cada arrastre. Probado a 360, 390 y 412 (00:08): con un arrastre manda la tarjeta 2.

### 5. Cel: al abrir la página se bajaba el relieve de la primera parada · arreglado
- Pasos: 390 o 412, abrir la página sin deslizar.
- Pasaba: la imagen del viaje asoma bajo la portada y con eso ya se pedían la vista pintada de PC y el relieve
  (la prueba pide que al abrir en cel no se baje nada de eso).
- Arreglo: el relieve se arma solo con la imagen al menos al 85 % a la vista.

### 6. Modo clase en cel: contador cortado y etiquetas que chocan · arreglado
- Pasos: 360 px, «Modo clase», parada 1.
- Pasaba: «Parte 1 de 4 · Parada 1 de 11» no cabía junto a los botones; las cinco etiquetas de la vista aérea, con la
  letra de proyector, se tapaban entre sí.
- Arreglo: en pantallas de menos de 600 px el contador dice solo «Parada 1 de 11» y las etiquetas conservan su
  tamaño normal (las grandes quedan para pantallas anchas).

### 7. Modo clase, «Antes y ahora» no cabe a 1280 ni a 1920 · arreglado
- Pasos: 1280 × 800 o 1920 × 1080, «Modo clase», ir a la parte 4.
- Pasaba: la parte mide unos 100 px (1280) o 165 px (1920) más que la pantalla y se desliza. A la vista todo cabe
  (imagen, deslizador, pie y los tres datos), pero el bloque del cuerpo es más alto que lo que contiene.
- Causa: en la rejilla de dos columnas, la columna de los datos ocupaba cuatro filas y aquí solo hay tres piezas a la
  izquierda; la cuarta fila, vacía, crecía (la prueba ya reporta la altura de cada pieza: «cuerpo 96-826» con la más
  baja en 662).
- Arreglo: en modo clase, en «Antes y ahora» la columna de los datos ocupa tres filas. Probado a 1280 y 1920 (01:29).

## Corridas

| Hora | Anchos | Resultado |
|---|---|---|
| 20:58 | 1280 | 9 fallas (1, 2, 3 y sus consecuencias) |
| 21:37 | 1280 | 1 falla (7) |
| 23:44 | los 5 | 13 fallas (4, 5, 6, 7) |
| 00:08 | los 5 | 2 fallas (7, a 1280 y 1920); cel en verde |
| 01:29 | 1280 y 1920 | **todo bien** |

## Revisado sin problemas
- Las once vistas pintadas cargan en 960 y 1920; las etiquetas caen en su punto, sin taparse ni salirse, a 1280 y
  1920 (y a 360, 390 y 412 fuera del modo clase).
- El vuelo pintado entre «La entrada al recinto» y «El Templo Mayor, de frente» carga y se ve completo (ida y
  vuelta), en cel (960) y en PC (1280).
- «Reducir movimiento»: en todas las paradas la vista entra con disolvencia, sin video, sin acercamiento y sin paralaje.
- Sin desborde horizontal en ningún ancho.
