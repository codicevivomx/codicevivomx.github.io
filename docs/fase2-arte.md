# Fase 2 · Arte del taller (inicio 27 nov 2026)

> Copiado al repo el 3 dic 2026 desde el proyecto de claude.ai; desde ahora la fuente de verdad es este archivo.
> El método de trabajo vigente (pieza por pieza) está en `docs/metodo-piezas.md`.
>
> Este documento es del taller en 3D de noviembre. Las [reglas de Gato](../CLAUDE.md) ganan: la interfaz no copia el garaje (ni papel, ni café, ni sepia, ni placas, ni
> tornillos), y los objetos llevan su color real.

Base: claude/diseno-taller.md (decisiones, mapa, catálogo, presupuesto; está en el proyecto de claude.ai).
Greybox de referencia: https://claude.ai/artifact/MDDPwMjqWqYdxBvVeyNiv3 · Vista previa de la página real:
https://claude.ai/artifact/3aCjSdn2wi6oKmGnnYJxLB (Gato revisa todo en la app de Claude: sin barra de dirección,
así que las vistas previas llevan los controles visibles, nunca dependen de `?param`).

## Dirección visual (decisiones de Gato, 27-28 nov)
- **Vibra:** garaje mexicano con alma de artesano (*shokunin*), que **no se vea japonés**: desgaste solo donde el
  objeto real lo tiene, orden 5S, espacio que respira (*ma*), luz de tarde; nada de kanji ni «Japón de catálogo». Telas de añil si acaso.
- **Más divertido y vivo, no serio:** lo vivo sale del movimiento y la reacción (*juice*), no solo del color.
- **Escala de juguete:** cuarto de 10 × 5 m y objetos al ~130 %, gorditos y redondeados.
- **Detallar cada cosa del taller** (28 nov): plantas reales, notas a mano, libros con títulos, etc., en paquetes por zona.
- **Cámara por zona (opción A):** panorama, entrada y próximamente isométricos; mesa desde arriba (34°); tablero y
  pizarrón de frente; biblioteca en 3/4; acercamiento de frente al tocar una herramienta.
- El diorama es **portal** a la lámina (la idea de «proyector 3D» sobre la mesa se descartó).
- **Realismo de cada dato:** toda herramienta existe y es la que usaría un profesional (claude/diseno-taller.md §6).
- **Mismo juego de herramientas en el tablero y en el estuche de la lámina:** cronómetro analógico (0.1 s),
  computadora de salto de muñeca (rectangular, velocidad vertical y altitud) y altímetro analógico 0-4 000 m.
- **Estilo (29 nov):** render ilustrado NPR pintado; ver `docs/metodo-piezas.md` y la skill `modelado-ghibli-blender`.
- **En duda, para probar después (28 nov):** todo en el código, **apagado por defecto**, con botón solo en modo
  prueba/vista previa:
  - estilo ilustrado (`cv-taller-estilo`): cel shading suave, sombras frías y luces cálidas, contorno fino;
  - atmósfera estilo Ghibli (`cv-taller-atmos`): cielo pintado con cúmulos, isla de pasto, rayos de sol con manchas
    en el piso, halos y bruma;
  - look película (`cv-taller-pelicula`): tilt-shift, bloom y gradación de color sobre la copia de la pantalla;
  - mundo sin cargar (`cv-taller-glitch`): orilla de pasto en píxeles, vóxeles flotando y falla en el cielo.
    Idea de mecánica: cada experimento completado «compila» un pedazo del barrio.
  - Encargo B (exterior, objetos con historia, hiedra, Griseldo y Chikis en 3D), también en duda.

## Quién hace qué
- **Claude Code + Blender 5.2 (PC de Gato):** modelos, horneado de luz, exportar .glb (modo `-b`; los scripts
  sirven igual con el MCP de Blender). Hace los commits (sin push).
- **claude.ai (Opus):** encargos, página del taller (three.js), láminas, revisión visual; con la carpeta del repo
  conectada en la app de escritorio lee y edita archivos (no hace git).
- **Gato:** aprobar cada lote con capturas, probar en el Edge 50 Ultra, push/PR/merge.

## En el repo (rama `taller/lote-2-8`, con push al 3 dic; incluye 2.1-2.10c)
- `plantilla/modelos/taller/fuentes/`: escala.py (medidas y posiciones de todo, con la zona de cada mueble), piso,
  mesa, lampara-colgante, diorama, cascaron, cerchas, porton, banco, tablero-sombras, herramientas, herramientas-heroe,
  muro, anaquel, pizarron, macetas (dos niveles de detalle), llantas, lonas, tapanco-estantes, mesa-detalle,
  detalle-zonas (paquetes de cerca), entorno, rincon (arma, hornea, exporta y escribe zonas.json), comun (PALETA),
  comprimir.sh, captura.sh, captura-cdp.mjs, **a-ktx2.sh**. `.blend` en `Documents\codice-blender\taller\`.
  `__pycache__/` y `*.ktx2` ignorados (en ramas que salen de main todavía aparecen como sin seguimiento: no agregarlos).
- Salidas: garaje-cascaron, cerchas, porton, rincon-mesa, mesa-detalle, diorama-caida-libre, mobiliario
  (`Mobiliario_<zona>` × 5 + `planta_1…3`), lonas (`Lona_robotica`, `Lona_quimica`, `Manta_historia`),
  herramientas-tablero, herramientas-heroe, detalle-entrada/herramientas/pizarron/biblioteca/proximamente .glb;
  atlas `*-luz.webp`; entorno.webp; detalle-madera/concreto/metal.webp; paleta.png (colores nuevos AL FINAL);
  **zonas.json** (puntos clave + bloque `paquetes`: archivo, luz, malla de lejos, lonas y plantas que reemplaza).
- Objetos animables (pivote = origen del nodo): `lampara_colgante`, `planta_1…3` (de lejos y en los paquetes),
  `helice` (diorama), `cronometro_aguja`, `altimetro_aguja`.
- Página `taller/`: commits 5950096, 6f6da93, 879cdb8, f372b90, 46a8899 (paquetes por zona + pruebas de estilo),
  730a4fc (render ilustrado NPR, prueba).
- Addons de three r187 en `assets/js/vendor/three-r187/addons/`: meshopt_decoder, KTX2Loader + libs/basis +
  WorkerPool, ktx-parse, zstddec, math/ColorSpaces (LEEME.md). KTX-Software 4.4.2 instalado en la PC de Gato.

## Lámina «El salto»
- Publicada en main con el estuche nuevo. Historia: rama `lamina/caida-libre-estuche`.
- 05cfefb cronómetro con marcas de 0.1 s (300 marcas). c092c55 renders: `inst-compu.webp` (la computadora del
  tablero; LCD vacía de x 34-126, y 58-128, botones en y 146) y estuches nuevos (hueco rectangular de la computadora,
  disco con elástico del altímetro analógico; tapa sin hueco). e1f7a9b pantalla de la computadora (m/s enteros,
  barra 0-80 m/s, altitud, FF) y altímetro analógico en su hueco; fuera velocímetro y altímetro digital
  (`inst-velo.webp` e `inst-alti.webp` siguen en el repo). JSON: `computadoraMax: 80`, textos `computadora` y
  `altimetroNota`.

## Tubería técnica (pipeline)
1. **Escala:** 1 u = 1 m. Garaje 10 × 5 m (x −5…5, z −2.5…2.5); muros 3.0, tirante 2.8, cumbrera 3.4; tapanco a 1.6.
2. **Scripts reproducibles** con el formato de avioneta.py; todas las medidas salen de `escala.py`.
3. **Estilo:** colores vivos sin neón; biseles de 3-5 cm en muebles; textura ligera procedural horneada.
4. **Luz horneada:** Cycles como interior; portón abierto (paneles ocultos solo al hornear), ventanas altas, foco
   cálido, rebote. Las gemelas (LOD), la zona del paquete y las lonas salen del render mientras se hornea lo demás.
5. **Fusión de mallas estáticas** por zona; lo que se mueve va suelto.
6. **Cargar en una página:** lightmap `.webp` aparte, `intensidad_luz` en los extras, gltfpack `-kv`. ⚠ Copiar al
   lightmap la corrección `KHR_texture_transform` de la paleta.
7. **LOD por zona:** versión de cerca en el MISMO origen que la de lejos, con la misma luz; lo que existe de cerca y
   cambia la silueta (cajonera, marco, banquito) va también de lejos para que el cambio no salte. Detalles finos sin
   costo de geometría (agujeros del tablero) se dibujan en el horneado.
8. **Contra la plastilina:** texturas de detalle triplanares; objetos héroe con mapa de entorno.
9. **KTX2 (en pausa):** `a-ktx2.sh` convierte las luces a UASTC + zstd + mipmaps (sRGB, orientación «rd») y las de
   detalle/entorno a ETC1S. Memoria de video 184 → 46 MB, pero la descarga sube ~12 veces (garaje al abrir
   630 KB → 7.7 MB). Se activa si la memoria pasa de ~250 MB o hay recargas en celulares (tabla en
   docs/registro-tokens.md). Si se activa, la página carga `.ktx2` con respaldo `.webp`.

## Presupuestos
| Presupuesto | Límite | Hoy |
|---|---|---|
| Primera descarga (datos móviles) | < 3-5 MB | ≈ 1.7 MB (paquetes de cerca solo al acercarse) |
| Memoria de video | unos cientos de MB en gama media | pico ≈ 100 MB con webp (cada zona se libera al salir) |
| Garaje base por cuadro | ≤ 32 draw calls, < 50 k tri | 31 / 29 k (las pruebas de estilo prendidas suman ~12 dc) |
| Paquete por zona | ≤ 4 dc, < 25 k tri, lightmap ≤ 300 KB | Entrada 4 dc / 24.7 k / 278 KB; Exterior 3 / 6.3 k / 115 KB |
| Mesa de detalle / herramientas héroe | ≤ 3 dc / ≤ 8 dc; héroe 5-10 k tri c/u | 3 / 8 |
Prueba en el Edge 50 Ultra (27 nov, vista previa del lote 2.4): 120 fps a 2×.

## Lotes
| # | Lote | Estado |
|---|---|---|
| 2.1-2.3 | Look dev, cascarón, mobiliario y próximamente | ✔ |
| 2.4 | Página del taller | ✔ 5950096 |
| 2.5 | Mesa de detalle + vibra artesana; cámara por zona | ✔ 9d28d08 + 6f6da93 |
| 2.6 | Objetos héroe, entorno, texturas de detalle; estilo ilustrado opcional; brinco, rebote y polvo | ✔ d403c84 + 879cdb8 |
| 2.7 | Escala de juguete + objetos animables + zonas.json; página lee zonas.json y anima | ✔ 61c0406 + f372b90 |
| 2.8 | Pasada de detalle: mobiliario y lonas por zona, 5 paquetes de cerca, plantas reales; página con paquetes por zona | ✔ 343c21f (+ ab12753) + 46a8899 |
| 2.9 | KTX2 (memoria de video) | ✔ herramienta lista, en pausa · dd38b6c |
| — | Lámina «El salto»: estuche con el juego del tablero | ✔ 05cfefb + c092c55 + e1f7a9b |
| 2.10c | NPR, bugambilia, hiedra, herramientas engordadas, sol de tarde con portón abierto | ✔ 730a4fc + d3428ed + 9e00c13 (push 3 dic) |
| — | Desde aquí: pieza por pieza (docs/metodo-piezas.md) | En curso |
| 2.11 | Skill «lámina taller» | — |
PR y merge los hace Gato.

## Página del taller (taller/taller.js) — cómo funciona
- Portada con `garaje.webp`; el 3D carga solo al tocar «Entrar» (regla del CLAUDE.md).
- Lee `zonas.json` (encuadres, etiquetas, toques, polvo, paquetes); si falla, usa valores por defecto.
- Intro del portón la primera vez; zonas con botones + deslizar con snap; etiquetas en el panorama; cerchas todo o
  nada; llegada a cada zona con rebote suave del zoom.
- Vida en reposo: lámpara que se mece (sube en la mesa y se recoge frente al tablero, con suavizado por tiempo),
  plantas con brisa, hélice del diorama, aguja del cronómetro a 30 s por vuelta, aguja del altímetro que tiembla,
  polvo en el haz del portón.
- LOD: mesa de detalle (Mesa), herramientas héroe (Herramientas) y **paquetes por zona** de `zonas.json.paquetes`:
  al entrar a una zona se descarga su paquete, se ocultan su malla de lejos, sus lonas y sus plantas, y al salir se
  regresa la versión de lejos y se libera la memoria.
- Herramientas → acercamiento de frente + brinquito + ficha con datos reales. Lonas (de lejos o de cerca, por
  nombre) → «próximamente».
- Diorama (en Mesa) → zambullida → `plantilla/interactivos/caida-libre/taller/?desde=taller`; al volver, reversa y sello.
- Sonido silenciado al inicio; modo ligero; escala de resolución dinámica (`cv-taller-res`). `?prueba` / `#prueba`.
- Pruebas de estilo (apagadas; botones en modo prueba): Estilo, Atmósfera, Película, Sin cargar, Ilustrado (NPR,
  se prende con «Ghibli»). El cielo se pinta en una textura chica cada pocos cuadros; «Película» copia la pantalla y
  aplica tilt-shift, bloom y color; el modo ligero apaga Película.
