# Relevo · chat B (31 dic 2026)

Nada corriendo. Todo lo anterior (ramas, copias, decisiones, comandos, errores): `docs/relevo/archivo/B.md`, última parte; busca solo lo que necesites.

## EMPIEZA AQUÍ · El espejo de las fotos (31 dic)
**Gato aprobó hoja y maguey a 40×,** con el molde gris en maguey; E escribe que es un molde sin color. El resto está en `arreglo/que-encontrar` · `5fb04413`, subido, y falta que Gato lo vea: `amoxtli-reunion\comodidad\B-fotos-en-su-tope.webp`. Tabla, notas para A y E: `docs/relevo/B-espejo-fotos.md`.
- **Hecho:** sangre a 40× y 100× y maguey a 10×, con entrada y tope. Sangre y hoja a 4× y 10×, y maguey a 4×: sin foto, quedan Dibujo y Realista. Diatomeas: tope en la orilla de la foto a 40× y también a 100× (no estaba en el encargo; pasaba lo mismo).
- **Comprobado** en el microscopio a 433, arrastrando con mouse a dos esquinas: 15 vistas llegan a su tope; en las de mosaico, 0 pixeles cambian con y sin copias.
- **Prueba nueva:** `revisarRepetidas` en `encontrar.mjs`, para toda laminilla de `MUESTRAS`. Con los datos de antes sale en rojo en las 8 fotos que se repetían.
- **Miniaturas:** la de sangre enseñaba espejo arriba y abajo (4 µm); se rehízo y cambió de foto: falta el sí de Gato. La de maguey se corrió 1 µm.
- **Falta, de A (`demo.js`):** el aviso de en qué aumento hay foto al girar el objetivo, y que el botón deje de decir «Foto» cuando se ve Realista. Sin avisarle.
- **A la vista:** hoja a 40× tiene zonas borrosas en la foto original; diatomeas a 100× entra casi en vacío.
- **Sin uso en el ocular:** mosaicos `sangre-4x` y `sangre-100x`; no se borran (salen en «Foto real» y en créditos).
- **Sin probar:** 360, PC, proyector, con el dedo, cel de verdad y `captura-demo.mjs` (le cambié la lista de fotos en el campo).
- **Guiones:** `docs/relevo/B-espejo-topes.mjs <copia> <salida>` (con turno; `TAREAS=sangre:2,…`) y `B-espejo-arma.mjs <capturas> <salida.webp>`.

## Miniaturas de Muestras
**Aprobadas por Gato (31 dic)** (sangre en Foto cambió después: ver arriba), también que mejilla, charco y yogur usen Realista en Foto. Falta que F las conecte (sin avisarle). Están en `microscopio-demo/miniaturas/`, con `LEEME.md` para F; se rehacen con `hacer-miniaturas.mjs`. Sin probar dentro del menú.

## Laminilla «Cebolla morada»
**Gato aprobó el Dibujo y Realista (31 dic).** Para cuando se conecte: el nucléolo de la célula abierta se aclara, pero no se quita.

**Encargo de Gato (31 dic):** aprobó el Dibujo con tres ajustes (aro que se desvanece, zonas suaves sin cambiar el promedio, varios núcleos junto a la pared; no oscurecer el núcleo) y pidió seguir con Realista y el mapa. Sigue fuera del cajón hasta tener textos y mapa. La de lugol no se toca.

**Dónde:** rama `arreglo/que-encontrar` · `befddf52`, subida. Copia: `C:\Users\Gato\AppData\Local\Temp\claude\s\860815287004\scratchpad\wt-cel` (`node_modules` es un enlace: no borrarlo recursivamente).

**Hecho.** Imágenes en `amoxtli-reunion\comodidad\`: `B-morada-dibujo-y-realista.webp`, `B-morada-dibujo-y-abierta.webp`, `B-morada-microscopio-433.webp`.
- `celulas.js` (Dibujo, Realista, plano de arriba), `laminillas/morada.js`, `encontrar.morada` en `comodidad.json` (cinco puntos) y sus casos en `esperado` de `captura-demo.mjs`.
- Núcleos contra la foto (ΔE 1.2 a 5.5): Dibujo, moradas 0.9 a 5.0 (media 2.1) y claras 2.4 a 5.8 (media 4.1); Realista, antes del desenfoque del campo, 0.6 a 5.9. En cada vista, 3 de 146 pasan de 5.5. «Alrededor» se mide solo dentro de la vacuola.
- 2,176 núcleos: el que menos, a 5.5 µm de la línea de la célula; ninguno toca la pared.
- Promedio de la vacuola contra la fórmula: ΔE medio 0.5, máximo 1.6. Tono: Dibujo 287°, célula abierta 288°.
- Lugol, mejilla y hoja: 48 de 48 idénticas a `b6751464`. Lint, tipos, armar:revisar, reglas y encontrar pasan. Señalar, visto a 433 en Realista: 4×, 10× y 40× (dos planos). `armado/`: 11.2 KB más que antes de empezar la morada.

**Falta**
1. Textos de E (los de ahora son provisionales). Después, pasar `morada` a `MUESTRAS` y a `LAMS`.
2. Lo que depende del id y no es mío: nombre y foto en `interfaz.js`, `"cebolla"` en `ojos.js` y `demo.js`, `AUMENTOS` en `encontrada.js`, mancha de la laminilla 3D. Avisar a su dueño; no tocar `demo.js`.
3. Al conectar la célula abierta: aclarar su nucléolo, sin quitarlo (decidido por Gato).
4. **Sin probar:** 360 (el botón «Cebolla morada» ya va justo a 433), PC, proyector, 100×, con el dedo, cel de verdad, rendimiento, `revisar:comodidad` completo (pide turno) y el grupo `laminillas` de `captura-demo.mjs`.

**Foto de 10× (rosa):** lo medido apunta a dejar el tope como está.

## Para E · datos y fuentes de la morada (no se le ha avisado)
- Por escribir: `nombre`, `corto`, `tincion` y `ve` en `celulas.js`; todo `laminillas/morada.js`; preguntas y respuestas de `encontrar.morada`. Revisar si «el pigmento está disuelto en el agua de la vacuola» y «una piel de una sola capa» están en las fuentes: los escribí yo.
- Qué se ve: a 4×, hileras de células, unas moradas y otras casi sin color; a 10×, pared y vacuola de color; a 40×, pared de dos orillas, citoplasma claro junto a la pared, vacuola morada y núcleo pálido con granitos.
- Se observa a 10× y 40× sin paso de tinte; pide rotular pared, citoplasma, vacuola y núcleo: https://www.eduqas.co.uk/media/04fjkbt5/tg05de-1.pdf
- Vacuola con antocianinas, a veces más del 90 % del volumen; el núcleo, cuerpo denso en el citoplasma: https://www.bio.fsu.edu/~outlaw/shared/Plant_Bio_CDs/B--Laboratory/Manual/05--Autotrophy_&_Osmotrophy.doc
- El color está en la vacuola: Collings 2019, doi 10.3390/plants8120596.
- Foto con la que se comparó: Trương Minh Khải, CC BY 4.0 (`entrar-celula/fotos/campo-1600.webp`).
- **Verificar, no decir como dato:** «viva» y «sin teñir» no vienen escritas en las dos prácticas (se deducen); el grosor de 46 µm es supuesto.

## Guiones en `docs/relevo/B-morada/`
- `ver2.mjs <salida> <copia> dibujo|realista`: dibuja y mide sin Chrome ni turno. `igual.mjs <copia>`: compara contra `_antes.js` (la versión de git; borrarlo después). Piden `npm i @napi-rs/canvas` en una carpeta temporal, con `mide.mjs` al lado.
- `foto2.mjs <copia> <salida>`: microscopio a 433 y célula abierta, en Chrome: `CARRIL=B node .../turno.mjs "foto2" "node foto2.mjs …"`, en segundo plano (la fila tarda). `arma.py` junta las imágenes. A mano: `microscopio-demo/index.html?muestra=morada`.
- Tras `npm run armar`: `git checkout -- plantilla/pagina/armado` antes del commit.

## Pendiente de antes (detalle en el archivo)
- Esperan el sí de Gato para unirse: `arreglo/vivo-noche` (`11a6327f`), `arreglo/estereoscopio-celular` (`9402f77a`), `arreglo/clasifica-mouse` (`a01beeb9`).
- Parches sin revisar en `docs/relevo/B-pendientes/`. Las 12 capturas `piloto-*` están en `amoxtli-reunion\capturas-piloto\`: no se suben ni se borran.
