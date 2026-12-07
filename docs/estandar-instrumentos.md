# Estándar del instrumento interactivo (desde 5 dic 2026)

Lo que todo instrumento u objeto interactivo debe llevar y cumplir (microscopio, balanza, mechero, termómetro,
probeta…). Nace del microscopio. Se lee junto con `docs/metodo-piezas.md` (cómo se produce cada pieza) y
`docs/microscopio-tutorial.md` (el primer caso completo).

**Ventaja que defendemos** (comparado con BioNetwork, LabXchange, Labster): el instrumento se mueve con la mano,
como el real; los errores tienen consecuencias; la guía es interactiva (no texto); español y escuelas mexicanas;
cel, PC, proyector y USB sin internet.

## 1. Conocer (las partes)
- **Resaltado:** al tocar una parte en modo «Conocer» (botón ⓘ), se ilumina con el color de realce y aparece una
  etiqueta con su nombre que la señala.
- **Recorrido de partes:** botón «Conocer las partes»: una por una, con la cámara acercándose a cada pieza.
- **Ficha en 3 líneas:** Para qué sirve · Cómo se usa · Error común. Corta y concreta.

## 2. Usar (como en la vida real)
- Modo «Usar» por defecto: tocar/arrastrar mueve la pieza, nunca abre fichas.
- Manipulación directa en el 3D con física (inercia, topes, encaje) y zonas de agarre invisibles generosas.
- Sonido (sintetizado o foley corto) y vibración en cada acción importante. Arranca silenciado.
- Los errores tienen consecuencias visibles (y sonido), nunca un simple «incorrecto».

## 3. Guíame
- Pasos numerados que se marcan solos al cumplirse; la guía (contorno + flecha) apunta al control del paso.

## 4. Cuidar y seguridad (interactivo)
- Pasos de antes y después: cargar, limpiar, guardar, apagar.
- Errores de cuidado con consecuencia (ej. microscopio: dedo en la lente → mancha borrosa → limpiar con papel
  para lentes).

## 5. Resultado
- Lo que el instrumento muestra o mide, en versión ilustrada (qué buscar) y real (foto propia o con licencia
  libre y crédito; lectura real). La licencia de cada imagen (y de lo que se derive de ella) sigue a su origen.
- **Elegir muestras por la imagen real que existe:** para un catálogo nuevo (laminillas, especímenes, lecturas),
  se priorizan las que tienen imagen real **explorable** (escaneo completo o mosaico grande) con licencia libre
  verificada, del temario y aptas para escuela. Las que solo tienen fotos sueltas usan modo Realista generado
  (con texturas tomadas de esas fotos) y la foto aparte en «Así se ve en la vida real».

- **Explorar como de verdad (muestras):** cada muestra tiene 2–3 **planos de enfoque**; el control fino pasa de uno a
  otro con transición continua (lo enfocado nítido, lo demás borroso), nunca un corte. **«Señalar»** pone etiquetas finas
  con su línea sobre las estructuras, solo las que se ven en ese aumento y en el plano enfocado (máx. 4, sin encimarse ni
  tapar controles). Cada muestra lleva su **guía** en tarjetas cortas (ver «Laminilla nueva»).

## 6. Ponte a prueba
- Preguntas rápidas de partes y uso.
- **Reto práctico** con condiciones (ej. «enfoca la mejilla a 40× sin romper la laminilla en menos de 2 min»).

## 7. Niveles
- Secundaria / prepa / examen de admisión: mismo instrumento, más profundidad (ej. medir, aceite de inmersión).

## 8. Para todos
- Controles alternativos que funcionen con dedo, mouse (arrastre y rueda) y teclado.
- Nada depende solo del sonido o del color; contraste suficiente.
- Cel vertical, PC/proyector horizontal y versión USB sin internet.
- Arranque siempre en el mismo estado inicial.

## 9. Datos reales
- Cada dato verificado con fuente. Si el instrumento existe, es el que usaría un profesional. Exagerar la forma,
  nunca los datos.

## 10. Evidencia para el piloto
- Cuenta pasos completados, errores y tiempo de los retos, **sin datos personales**, para el antes/después que se
  le entrega al maestro y a la DGEST.

## 11. Acabado: nada se traspasa
- Ninguna pieza atraviesa a otra (geometría sin intersecciones visibles) y no hay parpadeo de caras encimadas.
- Resaltados, brillos y contornos respetan la profundidad: nunca se ven a través de otra pieza. Para una pieza
  tapada se mueve la cámara o se atenúa el resto (sin transparencias), no se pinta encima.
- Las etiquetas no tapan la pieza que señalan: van al lado, con su línea visible.
- Regla para revisar cada captura: si algo se ve «fantasma», encimado o atravesado, no pasa.

## 12. Interfaz que no estorba
- Lo protagonista (el instrumento, el campo del ocular) nunca queda tapado por botones, fichas ni mensajes.
- Mensajes con prioridad: la guía del paso actual manda; los avisos de logro («¡Listo!») duran unos segundos y
  se van solos; al cambiar de vista (p. ej. entrar al ocular) se limpian los mensajes de la vista anterior.
- Un solo mensaje a la vez en el mismo lugar; los botones van en filas compactas fuera del área de trabajo.
- Toda acción que el texto describe con la mano («abre la pinza», «quita la laminilla») se hace con la mano en el
  3D; el botón equivalente vive solo en Controles alternativos.
- Cada muestra del catálogo tiene sus tres vistas: Dibujo, Realista y (si existe) Foto real.

## Laminilla nueva (microscopio; el mismo patrón sirve para cualquier catálogo de muestras)

Una laminilla = **una entrada en `MUESTRAS`** (`celulas.js`: cómo se dibuja) **+ un módulo de datos**
`laminillas/<id>.js` (planos, señales y guía). Si la laminilla es solo foto, el dibujo puede faltar; el módulo de datos no.

1. **Imagen.** Dibujo y Realista generados (`crear`, `pintar`, `pintarR`) o foto real con licencia libre (§5, `foto`,
   `credito`). Si es foto explorable, el Dibujo se calca de ella con las mismas coordenadas (así las señales sirven en las
   tres vistas).
2. **Planos de enfoque** (en el módulo): `planos: [{ id, z, nombre, ve }]`, 2 o 3, con `id` = `arriba` | `medio` | `abajo`.
   `medio` es obligatorio y va en `z: 0` (es el plano de la laminilla, con el fondo). `z` = altura en «tolerancias de foco»
   del objetivo (+ = más arriba en la muestra; ±2 da una vuelta corta del micrométrico a 40×). `ve` = qué se enfoca ahí
   (sale en el cartel de Señalar). Qué se pinta en cada plano lo dice la entrada de `MUESTRAS`:
   - `capaDe(c, estilo)` → 0 (medio), 1 (arriba) o 2 (abajo) para cada célula (sin él, todas en medio);
   - `capas: { 1: fn, 2: fn }` para lo que no es célula (granos, otra capa de células, cloroplastos del interior…):
     `fn(ctx, s, m, { fov, dx, dy, lim, estilo, pinta })`, con el ctx ya en µm y movido por el carro.
   Los planos solo se separan a 10× y 40× (a 4× todo enfoca junto, como en el real; en la Foto hay un solo plano).
3. **Señales**: `senales: [{ nombre, aumentos: [4, 10, 40], plano, donde }]`, en orden de prioridad (salen máx. 4).
   Sin `plano` = vale en el plano que esté enfocado. `donde`:
   - `{ puntos: [[x, y], …] }`: µm de la imagen desde su centro (x a la derecha, y hacia abajo, carro centrado), medidos
     sobre la foto o el dibujo; sirven en todas las vistas;
   - `{ regla: "nucleo" }`: la estructura más cercana al centro del campo, calculada del dibujo (reglas en
     `senalar.js`: tejido, celula, nucleo, nucleolo, pared, membrana, citoplasma, granos, burbuja, bacteria, atras,
     estoma, ostiolo, oclusiva, cloroplasto, mesofilo, diatomea, rafe, estrias, restos). Para una forma nueva se agrega
     su regla ahí;
   - `foto: [[x, y], …]`: puntos marcados a mano sobre la foto real, para la vista Foto cuando la regla solo sirve en el
     dibujo.
   Una señal sale solo si el aumento está en la lista, su plano está enfocado, el punto cae dentro del campo y no queda
   bajo una burbuja.
4. **Guía** (1.° de secundaria; **máx. 2 renglones por tarjeta** en el cel): `guia: { que, buscar, truco, error,
   reto: { pregunta, opciones: [2–3], correcta, porque } }`. `porque` = una línea que explica la respuesta.
5. **Muestras muy densas** (sangre, bacterias, epidermis de células chicas): las «células» son baldosas de 100 µm y su
   contenido se genera al verlas (`generar` en `celulas2.js`); las reglas de Señalar recorren el contenido de las baldosas
   cercanas. Foto suelta (sin escala para recorrerla): en `fotos/creditos.json` como `<id>-<aumento>` (o
   `<id>-<aumento>-<algo>` si hay varias) y `fichaFotos: true` en `MUESTRAS` (crédito corto bajo el campo, completo en la ficha).
6. **Pruebas**: agregar el id a `LAMS` y sus casos a `esperado` en el grupo `laminillas` de `captura-demo.mjs`
   (`SOLO=laminillas`, `PARTE=1|2|3`): planos distintos y paso suave, Señalar por aumento y plano, guía completa.

## Cómo se reutiliza (regla de tres)
- Lo común (resaltado, ficha, Guíame, prueba, sonido, controles alternativos) se volverá un **kit**; cada
  instrumento aportará su modelo y un archivo de datos (partes, pasos, preguntas, retos).
- **No se generaliza todavía:** primero se termina el microscopio; con el **segundo instrumento** se extrae el kit
  de lo que de verdad se repitió.
