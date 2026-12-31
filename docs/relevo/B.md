# Relevo · chat B (31 dic 2026)

Nada corriendo. Todo lo anterior (ramas, copias, decisiones, comandos, errores): `docs/relevo/archivo/B.md`, última parte; busca solo lo que necesites.

## EMPIEZA AQUÍ · Laminilla «Cebolla morada»
**Encargo de Gato (31 dic):** primero el Dibujo a 4×, 10× y 40×, subirlo y enseñarle una imagen **antes de seguir** con Realista y el mapa. Núcleo pálido: granitos y aro tenue, sin relleno gris ni contorno cerrado. La de lugol no se toca. Los textos los escribe E. Las miniaturas de Muestras (según Dibujo, Realista o Foto) serán otro encargo. Solo mi rama, con `[skip ci]`; sin main y sin PR.

**Dónde:** rama `arreglo/que-encontrar` · `6014bebb`, subida y al día con `integracion/comodidad` (`042108eb`). Copia: `C:\Users\Gato\AppData\Local\Temp\claude\s\860815287004\scratchpad\wt-cel` (`node_modules` es un enlace: no borrarlo recursivamente).

**Hecho: el Dibujo. Espera el sí de Gato.** Imagen: `amoxtli-reunion\comodidad\B-morada-dibujo-31dic.webp`
- En `celulas.js`: `crearMorada`, `pintarMorada`, `cuantoMorado`. Mismas semillas (7 y 107). Las vecinas comparten la misma pared, así que las esquinas cambian unos µm frente a la de lugol. Color con la ley de `entrar-celula/datos.js`.
- **No sale en el cajón:** `MUESTRAS.morada` no es enumerable. Su nombre es provisional.
- Núcleo, con la misma cuenta que las 8 células de la foto (ΔE 1.2 a 5.5; luz −3.6 a +3.3): 99 núcleos dibujados, moradas ΔE 1.0 a 5.7 (media 2.1), claras 2.7 a 5.9 (media 4.1); luz −4.6 a +1.9. 2 de 99 pasan de 5.5. La textura es más suave que en la foto (4 a 7 contra 8 a 17).
- A 4× no se dibuja el núcleo: sin teñir no se distingue (criterio mío, sin fuente leída).
- Lugol, mejilla y hoja: 48 de 48 imágenes idénticas antes y después. Lint, tipos, armar:revisar, reglas y encontrar pasan. Peso: +3.9 KB en `armado/`.
- **Sin probar:** dentro del microscopio, en celular, con el dedo, 100× y rendimiento en cel débil.

**Falta, con el sí de Gato**
1. Realista desde `pintarCebollaR`, sin el recorte café del núcleo ni las texturas teñidas a la vista (hoy no hay `pintarR`).
2. `laminillas/morada.js` (planos, señales, guía) y `encontrar.morada` en `comodidad.json` (tres puntos o más); su id en `LAMS` y `esperado` de `captura-demo.mjs`. «Abajo» no puede ser otra capa: es una sola.
3. Hacerla enumerable, con los textos de E.
4. Lo que depende del id y no es mío: nombre y foto en `interfaz.js`, `"cebolla"` en `ojos.js` y `demo.js`, mancha del modelo 3D. Avisar a su dueño; no tocar `demo.js`.
5. Comparar el morado con el de la célula abierta en la misma imagen, Chrome a 360 y 433, peso y reporte.

**Foto de 10× (rosa):** lo medido apunta a dejar el tope como está.

## Para E · datos y fuentes de la morada (los textos son suyos; no se le ha avisado)
- Qué se ve: a 4×, hileras de células, unas moradas y otras casi sin color; a 10×, pared y vacuola de color; a 40×, pared de dos orillas, citoplasma claro junto a la pared, vacuola morada y núcleo pálido con granitos.
- Se observa a 10× y 40× sin paso de tinte; pide rotular pared, citoplasma, vacuola y núcleo: https://www.eduqas.co.uk/media/04fjkbt5/tg05de-1.pdf
- Vacuola con antocianinas, a veces más del 90 % del volumen; el núcleo, cuerpo denso en el citoplasma: https://www.bio.fsu.edu/~outlaw/shared/Plant_Bio_CDs/B--Laboratory/Manual/05--Autotrophy_&_Osmotrophy.doc
- El color está en la vacuola: Collings 2019, doi 10.3390/plants8120596.
- Foto con la que se comparó: Trương Minh Khải, CC BY 4.0 (`entrar-celula/fotos/campo-1600.webp`).
- **Verificar, no decir como dato:** «viva» y «sin teñir» no vienen escritas en las dos prácticas (se deducen); el grosor de 46 µm es supuesto.

## Guiones en `docs/relevo/B-morada/`
- `ver.mjs <salida> <copia>`: dibuja y mide sin Chrome ni turno. `igual.mjs <copia>`: compara contra `_antes.js` (la versión de git; borrarlo después). Piden `npm i @napi-rs/canvas` en una carpeta temporal, con `mide.mjs` al lado.
- `foto.mjs <copia> <png>`: la imagen, en Chrome: `CARRIL=B node .../turno.mjs "foto" "node foto.mjs …"`. La marca debe reconocer el comando.
- Tras `npm run armar`: `git checkout -- plantilla/pagina/armado` antes del commit.

## Pendiente de antes (detalle en el archivo)
- Esperan el sí de Gato para unirse: `arreglo/vivo-noche` (`11a6327f`), `arreglo/estereoscopio-celular` (`9402f77a`), `arreglo/clasifica-mouse` (`a01beeb9`).
- Parches sin revisar en `docs/relevo/B-pendientes/`. Las 12 capturas `piloto-*` están en `amoxtli-reunion\capturas-piloto\`: no se suben ni se borran.
