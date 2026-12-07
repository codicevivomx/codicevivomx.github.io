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

## El kit: cómo se arma un instrumento nuevo (modelo + archivo de datos)

Desde el estereoscópico (7 dic 2026) lo común vive en `plantilla/interactivos/kit/`, sacado del microscopio por la regla de
tres (lo que de verdad se repitió). El microscopio ya corre sobre el kit (misma suite en verde) y el estereoscópico
(`plantilla/interactivos/estereoscopio/`) es el primer instrumento hecho con él: es el ejemplo a copiar.

### Lo que pone cada instrumento

| Pieza | Dónde | Qué es |
|---|---|---|
| Modelo | `plantilla/modelos/<id>/fuentes/modelar.py` → `<id>.glb` | Blender por código; nodos `<prefijo>_<parte>` con el pivote en su eje; materiales simples con extras `cv_tipo`, `cv_hex`, `cv_gris` (los pinta `npr.js`) |
| Datos | `plantilla/interactivos/<id>/<id>.json` | la forma de `plantilla/datos-instrumentos/` (carril C, su `README.md`): partes, controles, guía, cuidado, errores, resultado, prueba, niveles, evidencia, fuentes |
| Página | `index.html` + `<id>.js` + `<id>.css` | la cáscara común (`../kit/demo.css`, `tema.css`, `tema.js`) con los mismos ids; el JS conecta modelo, datos y kit, y hace lo propio del instrumento (física, vista por el ocular, sonidos) |
| Pruebas | `plantilla/modelos/<id>/fuentes/captura-<id>.mjs`, `medir-<id>.mjs` | toques reales, Guíame completa, prueba, reto, evidencia; cps con GPU real y CPU ×4 |

### Los módulos del kit

| Módulo | Da | Ids que espera en la página |
|---|---|---|
| `datos.js` | `cargarDatos(url)` y `leerDatos(d, { hechos, formulas, nivel })` → fichas, orden, alias (`otros_nodos`), controles, pasos con `hecho(s)` ya compilado, cuidado, errores y `resumenErrores`, preguntas y retos del nivel, `derivar(s)` (las `derivadas` con fórmula), `faltan` (claves ausentes) y `sinEntender` (condiciones en texto libre) | — |
| `condicion.js` | `compilar(texto)` → función del estado, o `null` si no se entiende | — |
| `resaltado.js` | `crearResaltado({ partes, parteDe, parteEn, camara, lienzo, escena, zonaLibre, titulo, activo, cambio, grosor })` → seleccionar, quitar, colocar (etiqueta con línea), caja; `llenarFicha([nombre, para_que, como, error])` | `etiqueta`, `etiqueta-linea`, `ficha`, `ficha-titulo/sirve/uso/error` |
| `guiame.js` | `crearGuiame({ pasos, sesion, listo, alListo, alCambiarPaso })` → `G` (activa, paso), `evaluar(s)` (marca sola los pasos en orden), `actual(s)` (control a resaltar), `llenarLista()`; un paso con `acciones: [[texto, f]]` muestra botones (p. ej. «limpiar con papel / con el dedo») | `pasos`, `paso-num`, `paso-texto`, `paso-acciones`, `pasos-lista`, `pasos-barra-txt`, `pasos-relleno`, `pasos-pastilla` |
| `prueba.js` | `crearPrueba({ preguntas, reto, sesion, abrirResumen, perfecto, repaso, vibrar })` → abrir, empezarReto, terminarReto(ok), `reto.activo`; el reto lo revisa la página en cada cambio | `prueba`, `prueba-cuerpo`, `prueba-cerrar`, `reto-reloj` |
| `evidencia.js` | `crearSesion(clave, idsDeErrores)` (localStorage, sin datos personales) → pasos, error(id), pregunta, examen, reto; `filasResumen` + `llenarResumen` | `resumen`, `resumen-lista` |
| `perillas.js` | `crearPerilla(contenedor, { id, nombre, aria, continua }, { activo, mover(id, u), tocar? })`: arrastre vertical o en círculo, rueda, teclado (flechas, Enter); `girarPerilla(el, grados, valor, texto)` | un contenedor (p. ej. `consola`) |

También en `kit/` (desde el 7 dic, con OK de Gato):
- `npr.js`: materiales, contorno y realce;
- `sonido.js`: sonar, alternarSonido, vibrar y luzLED;
- `tema.css`: fuente, paleta y estilos A/B. La fuente sigue en `microscopio-demo/fuentes/`;
- `tema.js`;
- `demo.css`: la cáscara (portada, barra, vistas, ficha, Guíame, prueba, resumen, ocular).

`microscopio-demo/npr.js` quedó como reenvío de una línea para `plantilla/biblioteca/direcciones/giro.js`, del carril B.
Se borra cuando B cambie su import.

### Pasos para uno nuevo

1. **Modelo** con el instrumento real de referencia (ficha técnica con medidas) en `fuentes/modelar.py`; exportar con
   gltfpack (`-cc -kn -km -ke`) y copiar el `.glb` a la carpeta de la página.
2. **Datos**: copiar la forma de un JSON del carril C. Las condiciones van en texto con los `id` de `variables` y
   `derivadas`; correr `leerDatos` y dejar `faltan` vacío. Lo que quede en `sinEntender` lo da la página en `hechos`.
3. **Página**: copiar `estereoscopio/index.html` (mismos ids) y su JS como base:
   - modelo → `materialNPR`;
   - mapa nodo → control;
   - zonas de toque para lo chico;
   - gestos en el 3D con la cámara quieta mientras el dedo está en un control;
   - un `estado()` con las variables y lo que calcula la página;
   - cada cuadro: `GUIAME.evaluar(estado())`, revisión de errores (contados una vez por situación) y del reto.
4. **Conocer**: `crearResaltado` + recorrido por `L.orden`; la ficha sale de `L.fichas`.
5. **Pruebas y medidas**: copiar `captura-estereo.mjs` y `medir-estereo.mjs`; medir arranque con `medir-arranque.mjs`.

### Condiciones que entiende el kit (para el carril C)

- `y`, `o`, `no`, paréntesis, `== != < > <= >=`, `+ − * × /`, `abs min max piso limitar`, `verdadero/falso/true/false`.
- `x entre a y b`; `A == B (± t)`; números con unidad (`10 mm`, `± 0.5 mL`, `°C`).
- `… durante N s`: la página debe evaluarla en cada cuadro mientras el paso esté activo.
- Un id que no es variable vale como texto (`placa != cristal`).
- **No entiende** texto libre («platillo limpio», «papel en el bote», «dentro de ± 0.5 °C de t_final», «sin romper»,
  «mientras se vierte»). Dos salidas:
  - volverlo variable (`platillo_limpio`, `papel_en_bote`) y escribirlo con la gramática;
  - o dejarlo como paso que la página marca en `hechos`.
- Hoy, de 73 pasos del carril C, 30 quedan en texto libre (lista con `leerDatos(d).sinEntender`).

