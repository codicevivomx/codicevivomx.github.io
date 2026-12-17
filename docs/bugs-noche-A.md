# Bugs de la noche · carril A (16 al 17 dic)

Caza con el mono (`probar-mono.mjs`) en todas las piezas del kit, a 360 × 640, 390 × 844, 412 × 915 y «pc»
(1280 × 800 a DPR 1 **con dedos**: el mono solo sabe tocar; el mouse no se prueba aquí).

Para repetir cualquiera (siempre con el semáforo):

```
node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "probar-mono" "PIEZAS=<pieza> PANTALLA=<pantalla> SEMILLA=<semilla> MONO=3000 node plantilla/modelos/kit-instrumentos/fuentes/probar-mono.mjs"
```

La misma `SEMILLA` + `PIEZAS` + `MONO` + `PANTALLA` repite los mismos gestos. `TRAZA=1` imprime cada gesto y `FUENTE=1`
carga el código fuente para que los errores salgan con línea.

Gravedad: **A** el alumno queda atorado o ve algo falso · **M** se nota y se recupera · **B** detalle.

## Corridas

| Semilla | Pantalla | Piezas | Eventos | Duración | Resultado |
|---|---|---|---|---|---|
| 1 | 360 × 640 | 15 (todas) | 45 538 | 54 min | microscopio-demo (bug 1), vacunas (bug 2), balanza y separación (nota 1) |
| 2 | 390 × 844 | 15 | 16 272 | 21 min | balanza (nota 1), ph (bug 5), vacunas (bug 2) |
| 3 | 412 × 915 | 15 | 15 244 | 26 min | balanza (nota 1), microscopio-demo (bug 4), vacunas (bug 3) |
| 4 | pc (1280 × 800, dedos) | 15 | 15 244 | 28 min | microscopio-demo (bug 4 y nota 1), ollin (nota 3), vacunas (bugs 2 y 3) |
| 5 | 360 × 640 | 15 | 15 788 | 23 min | balanza y microscopio-demo (nota 1) |
| 6 | 390 × 844 | 15 | 16 275 | 20 min | microscopio-demo (bug 4), vacunas (bug 3), termómetro (nota 1), maitl (nota 4), estereoscopio (no se repite) |
| 7 | 412 × 915 | 15 | 15 244 | 21 min | microscopio-demo (bug 4), probeta (bug 3), clasifica (bug 6) |
| 8 | pc | 15 | 16 976 | 24 min | probeta y vacunas (bug 3), vacunas (bug 4), microscopio-demo y separación (nota 5), termómetro (nota 1) |

**Total de la noche:** 8 rondas (una semilla por ronda; 360 px ×2, 390 ×2, 412 ×2, pc ×2) más 9 repeticiones exactas.
Son 8 semillas por pieza, no las 20 pedidas: cada ronda ocupa ~22 min de semáforo y los tres carriles se turnaron
toda la noche. Las semillas 9 en adelante siguen pendientes.

Desde la semilla 2, 1000 eventos por pieza (no 3000): así cada tanda de las 15 piezas cabe en menos de 30 min de semáforo.

## Bugs

### 1 · [A · arreglado] Microscopio: cerrar el ocular a medio arrastre deja el carro y la cámara en NaN

- **Semilla 1 · 360 × 640 · microscopio-demo · eventos 2162–2172.** Primero `E.carroY` = NaN; 26 eventos después,
  la cámara y `objetivo()` en NaN: la vista 3D queda vacía y no regresa sola.
- **Pasos:** abrir el ocular, poner el dedo en el campo y arrastrar; sin levantarlo, tocar «Volver al microscopio» con
  otro dedo (o que el ocular se cierre por otra vía) y seguir moviendo el primero.
- **Causa:** el campo conserva la captura del puntero; ya oculto mide 0 px y el arrastre calcula
  `um = fov / 0 = ∞`, `0 × ∞ = NaN`. `limitar()` deja pasar NaN, el carro lo guarda y su malla lo pasa a la cámara.
- **Arreglo** (`microscopio-demo/demo.js`): sin campo a la vista, el arrastre termina; `limitarCarro()` regresa a 0
  cualquier número roto. **Prueba:** `captura-demo.mjs`, grupo `urgente`, «cerrar el ocular a medio arrastre…».

### 2 · [→ bug 4] Vacunas: un cuadro de 2.7 s dentro del microscopio del iframe

- **Semilla 1 · 360 × 640 · vacunas · evento 1919.** «un cuadro tardó 2734 ms», dentro del iframe `micro-marco`.
- **Pasos (los últimos del mono):** «Volver al microscopio», vista «Platina», abrir y cerrar «Controles alternativos»,
  tocar «Conocer».
- **Por qué dudoso:** las corridas usan GPU por software, y en un cambio de vista el microscopio arma texturas y
  contornos. Repetir con la misma semilla; si sale otra vez en el mismo evento, medir en un cel real antes de tocar nada.
  Es de vacunas (C) por el iframe y del microscopio (A) por lo que corre dentro.
- **Repetido exacto** (semilla 3, 412 px, 1000 eventos): otra vez un cuadro largo (2.4 s) **dentro del iframe**, en otro
  evento. Es el mismo costo del microscopio del bug 4, no algo propio de vacunas.

### 3 · [M · por investigar, quizá del kit] Vacunas y probeta: un pellizco sobre el 3D agranda la página entera

- **Semilla 3 · 412 × 915 · evento 341** (zoom × 1.93) y **semilla 4 · pc · evento 223** (× 5.00).
- **Pasos:** dos dedos que bajan sobre el lienzo 3D (en el iframe del microscopio o en la escena) y se separan.
- **Qué pasa:** en vez de mover la cámara, el navegador hace zoom de toda la página; los controles fijos se salen de
  pantalla hasta que el alumno des-pellizca. Distinto de la nota 2: aquí los dedos estaban **sobre el lienzo**, donde el
  pellizco sí debe ser de la cámara. Sospecha, sin comprobar: al lienzo (o al iframe) le falta `touch-action: none`
  en vacunas, o lo pierde al cambiar de vista. Pedido a C, con la semilla para repetirlo.
- **Repetido exacto** (semilla 3, 412 px, 1000 eventos): esta vez no hubo zoom (salió el cuadro largo del bug 4 antes).
  Salió en tres rondas de seis (semillas 3, 4 y 6); depende del momento en que llegan los dedos. Es el bug de pieza
  que más se repite esta noche.
- **También en la probeta** (semilla 7, 412 px, evento 199, × 2.73): «2 dedos» que empiezan sobre el lienzo, uno de ellos
  en la orilla derecha (x = 410 de 412), y se mueven por separado. El lienzo del kit sí tiene `touch-action: none`
  (`kit/demo.css`, `.lienzo`), así que no es tan simple como «falta la regla». Sospechas, sin comprobar: un dedo que
  cae en los 2 px de orilla toca la página y no el lienzo, o el gesto previo «dedos escalonados» deja al navegador
  decidiendo el zoom. No es un arreglo claro ni pequeño: queda para de día, con un cel real.
- **En la probeta se repite exacto** (mismo evento 199, mismo × 2.73). Es el caso bueno para investigarlo:
  `PIEZAS=probeta PANTALLA=412x915 SEMILLA=7 MONO=1000`. Antes del pellizco el mono tocó «Leer de cerca» (`#b-ocular`):
  vale revisar qué hay de verdad bajo (386, 731) y (410, 736) con la lectura de cerca abierta. Pedido a C.

### 4 · [M · reproducible aquí, por medir en cel] Microscopio: cuadros de varios segundos (8.7 s a 412 px, 3.8 s en pc)

- **Semilla 3 · 412 × 915 · evento 247**, luego «requestAnimationFrame no corrió en 2.5 s» (e799) y «el navegador dejó
  de aceptar toques» (e963). **Semilla 4 · pc · evento 385**: un cuadro de 3.8 s.
- **Pasos (semilla 3):** tocar «Dibujo» (`o-estilo`) en el ocular, abrir «Controles alternativos», doble toque, tres
  dedos y un arrastre lento.
- **Repetido** (semilla 3, 412 px, ahora con 3000 eventos, así que es otra secuencia): otra vez, un cuadro de 4.5 s en el
  evento 860 y 8 cuadros de más de 2 s en la corrida, todos con el ocular abierto a 40× tras mover macro, diafragma y
  revólver. **Es reproducible en este Chrome**; lo que falta saber es si pasa en un cel real, porque aquí la GPU es
  por software y el ocular a 412 px y DPR 3 pinta un campo de unos 1200 px. Siguiente paso (de día, sin mono): medir
  con `?captura=ocular&k=2` cuánto tarda un cuadro del ocular a 40× en el cel de Gato; si pasa de 100 ms, el
  costo está en pintar el campo y se arregla ahí.
- **Repetido exacto** (semilla 3, 412 px, 1000 eventos): un cuadro de 3.5 s en el evento 878 (antes, 247). El momento
  cambia, el costo no: no es un gesto, es lo que pesa pintar.

### 5 · [no se repite] pH: un toque ya no llega a la página

- **Semilla 2 · 390 × 844 · evento 1003**: «tras el mono un toque en 195,422 ya no llega a la página (ningún
  pointerdown)», y luego el arrastre tampoco mueve la cámara.
- **Pasos:** cerrar «Ponte a prueba», tocar «Guíame» y luego «Tabla», y unos dedos escalonados de la barra hacia
  arriba. Puede ser el caso de la nota 1 (la tabla abierta encima del lienzo).
- **Repetido exacto** (semilla 2, 390 px, 1000 eventos): pasa. Fue pasajero; se deja anotado por si vuelve.

### 6 · [no se repite] Clasifica: tras «La reina pone huevos» un toque ya no llega a la página

- **Semilla 7 · 412 × 915 · evento 1006**: después de tocar «Cerrar Ponte a prueba», un doble toque, un toque largo
  arriba, dedos escalonados con cancelación y un arrastre desde «La reina pone huevos», el toque final de revisión en
  206,458 no produce ningún `pointerdown`.
- **Repetido exacto** (semilla 7, 412 px, 1000 eventos): pasa. Fue pasajero.

## Notas (no son bugs)

1. **Balanza y separación «inservible» al final (semilla 1, 360):** el mono terminó con un panel encima del lienzo (el
   ocular en la balanza, la lista de pasos de Guíame en separación) y no supo cerrarlo. Ya estaba en
   `docs/carriles/C.md` (punto 4 de los pedidos del mono). El mono debería cerrar paneles antes de esa revisión final.
2. **Zoom del navegador al pellizcar sobre un panel:** 34 veces en balanza, 60 en clasifica, 27 en el mechero y 17 en
   separación. Mismo caso que el punto 3 de C.md: verificar en un cel real.
3. **Ollin en pc, «un toque ya no llega a la página» (semilla 4, evento 1003):** el mono tocó «Usar mi ubicación»
   varias veces y el Chrome de prueba abre el aviso de permiso de ubicación, que se queda con los toques. No es de la
   página. Detalle aparte (B): si el alumno ignora ese aviso, el botón se queda en «Buscando la altitud…» para siempre,
   porque el `timeout: 15000` de `getCurrentPosition` empieza a contar hasta que da permiso. Propuesta, sin hacer:
   un tope propio de 20 s que regrese el botón.
4. **Maitl «inservible» (semilla 6, 390 px; se repite exacto):** el mono dejó el tubo en la mano y en la **esquina** de
   la mesa (x = 0.22, z = −0.20: los dos topes), y su revisión final arrastraba hacia afuera. Que no se mueva es lo
   correcto. El mono ahora prueba también el arrastre de regreso (`probar-mono.mjs`) y reporta el estado de la mano de
   Maitl cuando falla esta revisión. El estereoscopio de esa ronda pasa al repetirlo exacto.
5. **«Un toque ya no llega a la página», solo en pc** (Ollin en la ronda 4, microscopio y separación en la 8): no se
   repitió exacto en Ollin, y solo pasa con la emulación de dedos a 1280 × 800. Lo más probable es que sea del modo
   «pc» del mono (toques emulados en una pantalla de escritorio), no de las piezas. Hay que revisarlo en el mono antes
   de creerle a esas fallas.
