# Muestras, fotos reales y laminillas (§17.8, §17.9 y «Laminilla nueva»)

Parte de [docs/estandar-instrumentos.md](../estandar-instrumentos.md), que tiene el índice. Mandan las [reglas de Gato](../../CLAUDE.md).

### 17.8 Muestras: una sola copia y el dibujo al nivel de la foto

- **Dueño:** el carril A. Toda muestra que se ve con microscopio o estereoscópico vive en `microscopio-demo/` o en
  `estereoscopio/` (dibujo, foto y crédito). Las demás piezas la toman de ahí; ninguna guarda copia propia.
- **Foto en cada aumento:** real, de 2500 px o más, con licencia libre y crédito a la vista. Donde falta, «Foto real»
  enseña la del aumento más cercano y lo dice («Foto a 40×»); la lista de faltantes está en `creditos.json` (`faltan`).
- **Dibujo contra foto:** se comparan lado a lado a 360 px en cada aumento. Si el dibujo se ve más simple (células
  parejas, sin textura, sin estructuras que la foto sí enseña), se le sube el detalle.
- **El detalle fino va por aumento, no por tamaño de lienzo.** En un cel el ocular mide unos 295 px (calidad ligera):
  un umbral como `s > 1` (px por µm) nunca se cumple ahí y el dibujo se queda plano. Usar el campo (`lim < 520` =
  40×) o un umbral que el cel sí alcance (`s > 0.55`).
- **Rendimiento:** tras subir detalle se mide con `medir-ocular.mjs` (`Q="&calidad=ligera"`, CPU ×4): arriba de 30
  cuadros por segundo moviendo el carro y enfocando. Lo muy denso (glóbulos a 4× y 10×) se pinta con un patrón, no
  con miles de círculos.

### 17.9 La foto real es la muestra, dentro del campo (regla de Gato, 12 dic, ronda 2)

Modelo: la raíz de jitomate y la hormiga. La foto no va aparte: es lo que se ve por el ocular, se recorre con el
carro y se desenfoca con el enfoque. El selector va de Dibujo a Realista a Foto.

- **Microscopio.** La laminilla declara `foto: { fase, porFov: { 4500: {…}, 1800: {…}, 450: {…}, 180: {…} } }` en
  `celulas.js` (una foto por objetivo; a 100× se usa la de 40× si no hay otra). Cada foto es un mosaico
  (`hacer-mosaico.mjs`) con `um` (µm por pixel del original) y `tapiz: true` (se repite en espejo hasta la orilla
  del trozo de muestra, que es la misma del dibujo). El espejo se nota: si la foto llena el campo, declara también
  `tope: [x, y]` (µm que se mueve a cada lado sin que salga; mitad de la foto menos medio campo) y `entrada: [x, y]`
  (dónde se entra, sin manchas enfrente; `sombra` dice qué parte casi negra es relieve de la propia foto, como en el molde del maguey). Si no lo llena, ese objetivo va en `null` y quedan Dibujo y Realista. `npm run revisar:encontrar` sale en rojo si cualquier foto se repite, al entrar o en el tope.
  `demo.js` los aplica al carro y `revisar:encontrar` los comprueba.
- **Escala a la vista.** `um` sale de la barra de la foto (se mide en pixeles) o, si no hay barra, de una
  estructura de tamaño conocido (glóbulo rojo 7.5 µm, núcleo, estoma). `fotos/creditos.json` lleva `um`,
  `um_evidencia` (cómo se midió; «estimada, verificar» si no hubo barra) y `en_el_campo` (en qué objetivos se usa).
  Una foto cuyo campo real no llena el objetivo no va en ese objetivo, aunque su título diga «400×».
- **Licencia:** debe permitir cambios (CC0, CC BY, CC BY-SA): la foto se recorta y se repite. El crédito corto
  («Foto: autor (licencia)») sale bajo el campo; el completo, en la ficha.
- **El botón «Foto real»** se queda solo donde la foto todavía no puede ser el campo (charco, mejilla, yogur).
- **Estereoscópico.** Toda muestra llena el campo: un ejemplar suelto (insecto) va sin fondo sobre la placa
  (`quitar-fondo.mjs` quita solo el negro que toca la orilla; las partes negras del ejemplar se quedan); una
  superficie (hoja, pluma, penca) lleva `repetir: true`. Una muestra nueva solo de foto se declara con
  `pintar: mancha(color, rx, ry)` y `deFoto: true` (`muestras.js`): no se inventa un dibujo.
- **Pila de enfoque.** `FOTOS[id].pila = [{ mosaico, z }]` mezcla los dos planos vecinos al foco
  (`foto-campo.js`). Al 13 dic no hay ninguna pila libre de seres vivos (se buscó en Commons, Zenodo y Figshare):
  las muestras usan `cuerpo` y `baja` (lo alto y lo bajo enfocan aparte).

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

## Qué hay que encontrar (comodidad, regla 9)

Moverse por la muestra tiene que servir para algo. Cada muestra nueva trae su mapa en `comodidad.json` de la pieza, en
`encontrar.<muestra>`; sin él, `npm run revisar:encontrar` falla. Ejemplos: cebolla,
mejilla y hoja, en `microscopio-demo`.

- `puntos`: tres o más, y **solo lo que se ve de verdad** en esa imagen. Cada uno lleva:
  - `id`, `nombre` y `pregunta` (60 letras o menos, con «?»);
  - `vista`: `dibujo` (vale también en Realista) o `foto`. Son imágenes distintas: un punto no se pasa de una a otra;
  - `aumento`: 4, 10, 40 o 100. Si algo se ve con dos aumentos, son dos puntos;
  - `es`: `nucleo`, `pared`, `burbuja`, `celula` (suelta), `estoma`, `poro` u `orilla`. Para algo nuevo se agrega en la prueba cómo se comprueba;
  - `en`: `[x, y]` en µm de la imagen desde su centro, con el carro centrado (x a la derecha, y hacia abajo). Es también
    lo que se mueve el carro para dejarlo al centro;
  - `mide_um`: su tamaño medio (raíz de largo × ancho; en una raya, el grueso). La `orilla` no lo lleva.
- `no_esta`: lo que alguien esperaría ver y no está, con `que`, `vista` y `porque`.
- Si no hay nada que explorar: `"encontrar": { "no_aplica": "la razón" }`.

**Qué comprueba** (`fuentes/comodidad/encontrar.mjs`, sin Chrome): que el carro deje llegar al punto; que en un celular de
360 (campo de 295 px) una mancha mida 8 px o más y una raya 0.6; en la foto, que su color se separe de lo que la rodea
y que en una orilla un lado tenga células y el otro no; en
el dibujo, que la estructura esté ahí. **No comprueba** el contraste del dibujo: ese se mira en una captura. Los límites
son nuestros, no de una norma. El color de las fotos necesita ffmpeg; sin él dice «sin medir», que no es aprobado.
