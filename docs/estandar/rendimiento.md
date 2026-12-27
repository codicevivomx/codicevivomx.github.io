# Rendimiento: calidad automática y presupuesto (§16)

Parte de [docs/estandar-instrumentos.md](../estandar-instrumentos.md), que tiene el índice. Mandan las [reglas de Gato](../../CLAUDE.md).

## 16. Rendimiento: calidad automática y presupuesto (regla de Gato, 9 dic)

**En un cel débil se baja lo que se VE, nunca lo que se HACE.**

**Calidad automática** (`kit/calidad.js`). El alumno no tiene selector. La calidad se ajusta sola:

- **Al arrancar:** mira la tarjeta de video (por software o de gama baja: ligera), la memoria (2 GB o menos: ligera;
  4 GB o menos: media), los núcleos y el ahorro de datos.
- **En los primeros cuadros reales y durante la sesión:** si la mediana de 45 cuadros seguidos pasa de 1/24 s, baja un
  nivel; si pasa de 1/12 s, baja directo a ligera. Lo hace sin recargar y nunca vuelve a subir sola.
- **Para forzarla:** `?calidad=ligera|media|alta` en el enlace (pruebas y soporte). Forzada, ya no se mueve.

| Se baja (lo que se ve) | ligera | media | alta |
|---|---|---|---|
| Resolución del lienzo 3D (px por px de CSS) | 1 | 1.5 | 2 |
| Resolución de oculares y lecturas 2D | 1 | 1.5 | 2 |
| Suavizado de bordes (antialias) | no | sí | sí |
| Contorno de piezas chicas (menos de 6 mm) | no | sí | sí |
| Grano pintado y sombras | no | grano | sí |
| Detalle lejano (piezas `cv_detalle`) | hasta 0.6 m | hasta 1.5 m | siempre |
| Texturas (lado máximo) | 512 px | 1024 px | 2048 px |
| Mosaico de fotos: holgura de nivel / cuadros en memoria | 2 / 24 | 1.5 / 80 | 1.25 / 160 |

**Nunca se quita:** perillas y controles, física, sonidos, Guíame, errores con consecuencia y el zoom de las fotos
reales. Cerca del tamaño real de la foto, la holgura vuelve a 1.25 en todas las calidades.

Cómo se conecta una pieza:

- `const Q = crearCalidad({ alCambiar })` antes de crear el renderer (el antialias se decide al crearlo);
- `new THREE.WebGLRenderer({ antialias: Q.p.antialias, … })` y `renderer.setPixelRatio(Q.dpr())`;
- `contornosChicos(escena, Q.p.contornoMin)` después de poner los contornos;
- `Q.dprCampo()` en los lienzos 2D;
- `limitarTexturas(modelo, Q.p.texturas)` al cargar;
- `Q.cuadro(t)` cada vez que de verdad se dibuja.

**Presupuesto** (punto de partida; `medir-arranque.mjs` falla si una pieza se sale):

| Medida | Tope | Cómo se mide |
|---|---|---|
| Arranque (pieza usable) | < 5 s | 3G simulada (1.6 Mb/s, 562 ms de latencia), CPU ×6, GPU por software, caché vacía |
| Cuadros al girar | ≥ 30 por segundo | calidad ligera, GPU por software, CPU ×6, 390 × 844 @3 |
| GLB por instrumento | < 300 KB | suma de los GLB que carga la página (Meshopt) |
| Texturas | ≤ 1024 px de lado | imágenes dentro de los GLB y texturas de la escena |
| Triángulos por cuadro | ≤ 120 000 | `renderer.info.render.triangles`, contornos incluidos (el contorno dibuja la malla otra vez) |
| Llamadas de dibujo por cuadro | ≤ 200 | `renderer.info.render.calls`, contornos incluidos |
| Triángulos por GLB | ≤ 40 000 | antes de los contornos |

**El detalle va en normales y texturas pequeñas, no en geometría.** Un tornillo o un grabado es una textura de
normales de 256–512 px; un canto suave es el bisel del §14, no más segmentos. Una pieza que necesita más triángulos
para verse bien se revisa primero: casi siempre sobran en lo que no se ve.

**Medirlo:**

- `node plantilla/modelos/kit-instrumentos/fuentes/medir-arranque.mjs` (tabla en `docs/rendimiento.md`);
- el Guíame en cada calidad con `CALIDAD=ligera|media|alta` en la suite de cada pieza.
- `CORRIDAS=3` mide cada pieza tres veces y se queda con la mediana; `CASCADA=1` lista cada archivo (cuándo se
  pidió, cuándo llegó y cuánto pesa);
- `node plantilla/modelos/kit-instrumentos/fuentes/revisar-precargas.mjs` avisa de lo que falta de la receta de abajo.

**Arranque rápido (receta, 10 dic).** Con 3G cada archivo cuesta 0.6 s de espera antes de empezar a llegar y solo
caben 6 a la vez. Lo que manda es el orden y cuántos archivos se piden antes de poder tocar.

1. **La portada y el modelo, primero.** En el `<head>`, justo después del `viewport` y antes de las hojas de estilo:

   ```html
   <link rel="preload" as="image" href="portada.webp" fetchpriority="high">
   <link rel="preload" as="fetch" href="mi-pieza.glb" crossorigin>
   <link rel="preload" as="fetch" href="mi-pieza.json" crossorigin>
   ```

   El `crossorigin` es obligatorio: sin él, el `fetch()` (o el `GLTFLoader`) de la página no reutiliza la precarga y
   el modelo baja dos veces. Sin estas líneas la portada llega detrás de todo el código (5.4 s en el microscopio; con
   ellas, 1.7 s) y el modelo no se pide hasta que llegó el último módulo.
2. **«Empezar» nunca se pierde y la pantalla nunca queda vacía** (`kit/arranque.js`, ya lo heredan todas). Si el
   alumno toca «Empezar» antes de que llegue el código, el kit enseña de inmediato la pantalla del instrumento (título
   y controles), deja la imagen de la portada en el lugar del 3D y entrega el toque al código en cuanto llega. La
   imagen se quita sola cuando `#cargando` se oculta. Solo pide los ids de siempre: `#portada` (con su `<img>`),
   `#empezar`, `#escena`, `#lienzo` y `#cargando`.
3. **Solo se precarga lo que se importa.** Un `modulepreload` de un módulo que la página ya no usa es un viaje de más
   (`revisar-precargas.mjs` los lista como «sobran»).
4. **Lo que no hace falta para el primer toque, después.** Lo que se usa una vez el instrumento ya está en pantalla
   (bienvenida, créditos, fotos, mosaicos, texturas de la muestra) se pide con `import()` o `fetch()` después del
   aviso `<pieza>-listo`, no con `import` estático. Ejemplo (microscopio y estereoscópico):

   ```js
   const bienvenida = (o) => import("../kit/bienvenida.js").then((m) => m.bienvenida(o)).catch((err) => reportar(err, "bienvenida"));
   ```

5. **El código, en un paquete: `npm run armar`.** Una página que carga sus módulos uno por uno pide 20 o más
   archivos de código (three son dos, más los del kit y los suyos); armada, pide uno (más las partes que comparte con
   lo diferido) y minificado. El código fuente no cambia ni se mueve, y la página lo carga tal cual con `?fuente`.
   Para armar una pieza:

   - en su `index.html`, quita la lista de `<link rel="modulepreload">` y el `<script type="module" src="…">`, y pon
     en el `<head>`, después del `importmap` (que se queda: lo usan el armado y `?fuente`):

     ```html
     <!-- armado:inicio entrada="mi-pieza.js" -->
     <!-- armado:fin -->
     ```

   - corre `npm run armar` en la raíz (la primera vez, `npm install`): escribe `mi-pieza/armado/` y llena el
     bloque con las precargas y el cargador. Lo armado **se sube al repo**;
   - cada `import()` dinámico sale como archivo aparte que se pide hasta que hace falta (punto 4);
   - `import.meta.url` sigue apuntando a la carpeta del archivo fuente (los sonidos del kit no cambian de lugar);
   - las suites, `medir-arranque.mjs`, `revisar-precargas.mjs` y `empaquetar-usb.mjs` se detienen si el armado
     quedó viejo. **Cuándo hay que volver a armar: `docs/lecciones.md`, 12.**

**Menos llamadas de dibujo: `juntar()` (10 dic).** Cada malla es una llamada y su contorno otra. `juntar(raiz, {
cuerpoDe, sinJuntar })` de `kit/npr.js` funde en una sola malla las piezas opacas (toon, metal, coral) de cada
cuerpo rígido, con el color, la sombra y los ajustes de cada una en sus vértices; en otra, sus contornos (color y
grosor por vértice); y en una tercera, los grabados planos.

- **Cuándo:** una vez, con el modelo ya armado (`materialNPR` y `contorno()` puestos) y antes de
  `contornosChicos()`.
- **`cuerpoDe(malla)`:** regresa el nodo más cercano que se mueve como una sola cosa o que tiene ficha propia en
  «Conocer» (la perilla, el revólver, la base). Nada entre la malla y su cuerpo puede moverse ni ocultarse solo.
- **`sinJuntar(malla)`:** `true` para las piezas cuyo material cambia en vivo (color, opacidad) o que se ocultan
  solas. Vidrio, líquido, llama, luz, LED y lo marcado `_detalle` nunca se juntan.
- **Lo que sigue igual:** las mallas originales se quedan en su lugar con un material que no se dibuja. Sirven para
  tocar (raycast), medir cajas y colgar el realce de la guía y de «Conocer». `kit/resaltado.js` y
  `contornosChicos()` ya entienden las juntas.
- **Para comparar:** `?juntar=0` en el enlace lo apaga.
