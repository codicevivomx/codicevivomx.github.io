# Maqueta de Tenochtitlan · revisión antes de congelar (maqueta-final-v3)

Ronda 2 (18 dic): rendimiento del 3D, variedad en lo medio, color supuesto, relieve y respuesta a la revisión de A.

Para el chat que revisa y para Gato. **No se ha pintado nada ni se ha gastado ningún crédito.** La etiqueta
`maqueta-final-v3` la pone el coordinador cuando Gato apruebe.

Rama `historia/tenochtitlan`. Todo está en `historia/tenochtitlan/`.

## Qué revisar (imágenes)

| Qué | Dónde |
|---|---|
| Las 11 paradas, antes y después | `revision/antes/01-ciudad.webp` … `11-lago.webp` y lo mismo en `revision/despues/` |
| Vista aérea completa | `revision/antes/aerea-completa.webp` y `revision/despues/aerea-completa.webp` |
| Zona de prueba (oriente): vista, detalle cercano y patios | `revision/*/zona-prueba-oriente`, `zona-cerca`, `zona-patios` |
| Comparación con botones | `zona-prueba/comparar.html` |
| Recorrido 3D por mosaicos | `prueba-3d/ciudad.html` (capturas en `revision/3d/`) |

«Antes» es la maqueta del 17 dic (commit `0a9b0e2`); «después» es la actual. Son colores planos para revisar, no
guías para pintar (esas están en `referencias/`).

## Lo que pide el encargo y dónde está

| # | Pide | Estado | Dónde |
|---|---|---|---|
| 1 | Cobertura: 11 paradas, ciudad completa, lago, mosaicos de 500 m con 3 niveles | hecho; lo cercano en nodos de 125 m (ronda 2, cifras abajo) | `prueba-3d/fuentes/mosaicos.py`, `prueba-3d/ciudad/` |
| 2 | Cada construcción con fuente y página; lo supuesto marcado | hecho | `arquitectura.md` y `datos.json → medidas_sin_fuente / partes_sin_fuente` |
| 3a | Variedad: casas, cercados, huecos, patios; semilla fija | hecho (semilla 1519 por barrio, manzana y solar) | `maqueta.py → barrio_detalle` |
| 3b | Más azotea al centro, más paja a la orilla, con proporción y fuente | hecho: 80 % hasta 300 m de un templo mayor → 5 % desde 1 300 m (supuesto con VG1990 y SL1992) | `arquitectura.md` §3 |
| 3c | Chinampas sin fila perfecta; ahuejotes variables | hecho | `arquitectura.md` §9 |
| 3d | Vida en la guía: personas, canoas, ollas, metates, leña | hecho (clases en `guia.png`) | `arquitectura.md` «Vida en los patios» |
| 4 | Cerca de las 11 paradas: muros con grosor, puertas, aleros, escalones | hecho: 2 108 solares a menos de 300 m | `arquitectura.md` «Detalle cercano» |
| 5 | bordes.png en blanco sobre negro | hecho (`7960731`; los 45 guardados se invirtieron) | `maqueta.py → bordes()` |
| 6 | Regenerar el .glb del recorrido; medir caras, peso y fps en la PC | hecho (cifras abajo) | `prueba-3d/ciudad/mosaicos.json`, `revision/3d/medida.json` |
| 7 | Renders antes/después, aérea, lista de vistas con costo, este documento | hecho | aquí |

## Cifras de la maqueta

| | Antes (17 dic) | Después |
|---|---|---|
| Caras de la escena de Blender | 2 198 060 | 6 651 137 |
| Solares con detalle | 604 (zona de prueba) | 20 370 (toda la ciudad) |
| Solares con detalle cercano | — | 2 108 |
| Templos de barrio | — | 39 |
| Tiempo de armado | — | 19 s |

## Recorrido 3D (medido en la PC, ronda 2)

Medido el 18 dic (15:35, después de la ronda 1 de la revisión de A) con `prueba-3d/fuentes/probar-ciudad.mjs`, recorrido completo por las 11 paradas (55 s), en
tres pasadas. Detalle en `revision/3d/medida.json`; capturas en `revision/3d/`.

**Qué cambió desde la ronda 1** (commit `9c4f821`):

- Lo cercano va en nodos de 125 m que se prenden por distancia: 250 m en «alta», 180 en «media» y 110 en «ligera»
  (la versión Lite de `kit/calidad.js`).
- Se quitaron las caras que miran hacia abajo, las vigas de 14 cm y los costados de los surcos.
- Cada archivo de nodos se dibuja con un solo `BatchedMesh` (una llamada).
- Medio y lejos de toda la ciudad van en dos archivos compartidos.
- Carga anticipada de las dos paradas siguientes y meshopt en 2 hilos.
- El relieve se dibuja en una pasada aparte, hasta 160 km. Las luces son más fuertes (D8 de A).

**Peso de los niveles:**

| Nivel | Archivos | Triángulos | Máximo por archivo | Peso (meshopt) |
|---|---|---|---|---|
| Cerca (nodos de 125 m) | 17 | 2 074 501 (antes 2 552 560) | 220 130 | 7.3 MB (máx. 749 KB) |
| Medio (un techo por solar) | 1 compartido | 93 607 (antes 53 857) | 5 958 por mosaico | 429 KB |
| Lejos | 1 compartido | 2 642 | — | 81 KB |
| Relieve (sierra y volcanes) | 1 | 21 198 | — | 57 KB |
| Fondo (lago y orilla) | 1 | 38 | — | 2 KB |
| **Total que usa la página** | **21** | | | **8.1 MB** |

**Medidas:**

| Medida | PC «alta» (1920 × 1080) | Tamaño de cel, Lite, con tarjeta | Cel Lite **sin tarjeta** (SwiftShader) | Meta |
|---|---|---|---|---|
| fps de media | 180 (tope del navegador) | 179 | **35** (31-34 en otras corridas) | 30 en cel · 20 sin tarjeta |
| fps del 1 % más lento | 139 | 137 | 21 (17-20) | — |
| Cuadros de más de 50 ms | 0 | 2 | 14 (12-52) | — |
| Triángulos visibles (máximo) | 169 114 | 114 639 | 114 427 | ≤ 150 000 |
| Llamadas de dibujo (máximo) | 16 | 14 | 14 | ≤ 30 |
| Primera carga | 0.78 s | 1.12 s | 0.89 s | — |
| Descargado en todo el recorrido | 9.2 MB | 8.4 MB | 8.4 MB | — |

Antes: 882 962 triángulos visibles, 45 llamadas, 145 fps de media y 26 en el 1 % más lento. A midió 9 fps sin tarjeta
con la versión anterior; ahora son 31 a 35.

## Vistas a pintar y su costo (Higgsfield 2k = 1.75 créditos)

Regla de Gato: se pinta **una sola vez, al final, encima de la maqueta aprobada**. Las 11 pintadas de las paradas
que ya existen quedan viejas y se vuelven a pintar sobre las guías nuevas.

| # | Vista | Guía (en `referencias/`) | Créditos |
|---|---|---|---|
| 1–11 | Las 11 paradas (ciudad, recinto, templo, entrada, frente, palacio, iztapalapa, calzada, acueducto, chinampas, lago) | `7-aerea-diagonal/`, `3-entrada-recinto/`, `4-frente-templo-mayor/` y `lugares/<parada>/` | 19.25 |
| 12–16 | Recinto: caras norte y oriente | `nuevas/n1-nororiente-110` … `n5-sur-40` | 8.75 |
| 17–21 | Ciudad poniente y oriente, sur de la isla, calzada de Tlacopan, chinampas del oriente | `nuevas/c6` … `c10` | 8.75 |
| 22–25 | **Horizonte** en cuatro rumbos (noreste, sureste, suroeste, noroeste), desde 150 m sobre el Templo Mayor | `nuevas/h1-horizonte-noreste` … `h4-horizonte-noroeste` | 7 |
| | **Base: 25 vistas** | | **43.75** |
| | Con margen para repetir las que salgan mal (×1.5) | | **≈ 66** |

- Cada guía trae `color.png`, `guia.png`, `mascara.png`, `bordes.png` (blanco sobre negro), `profundidad.png` e
  `info.json` con lo que no se debe inventar.
- El horizonte ya tiene guía: la sierra y los volcanes salen del modelo de elevación (clase «relieve»). La franja
  de montaña ocupa poco alto del cuadro (≈ 5 %). Si se quiere más resolución en ella, se pueden hacer 8 vistas más
  angostas en lugar de 4 (+7 créditos).
- Orden sugerido: primero la 1 y la h2 (volcanes) para probar la cadena de color y el horizonte; luego las paradas y
  de la 17 a la 25; al final, de la 12 a la 16.

## Respuesta a la revisión de A (`docs/revision-maqueta-por-A.md`)

| # | Qué marcó A | Estado | Dónde |
|---|---|---|---|
| A1 / C1 | Sin cerros ni volcanes; la aérea los prohibía | **hecho**: relieve de INEGI 2016 y SRTM (Terrain Tiles, 250 m); regla nueva «montañas solo las de la guía»; guías h1–h4 | `fuentes/relieve.mjs`, `relieve/relieve.json`, `arquitectura.md` «Relieve del horizonte» (`1437eb1`) |
| A2 | Chapultepec, Tepeyac, cerro de la Estrella | **hecho**: Tepeyac (≈ 180 m sobre el lago) y Estrella (≈ 185 m) salen en el relieve; Chapultepec no (≈ 30 m, pegado a las lomas): domo supuesto de 520 × 45 m al pie del acueducto, clase «relieve». Desde la parada acueducto no se ve: la cámara mira al sureste, hacia la ciudad | `arquitectura.md` §11 (`916815e`) |
| A3 | Lado del recinto de 335 m | anotado: el lado de 335 m sale del trazo por calles y ya estaba en `medidas_sin_fuente` del recinto, con la cifra de LLA2011 (460 × 430 m). No se cambió | `datos.json → recinto_sagrado` |
| A4 | Calzada de Tlacopan 4.8 km contra «media legua» | anotado como duda: la media legua sería el tramo sobre el agua; sin verificar con Cortés ni CF1997 | `arquitectura.md` §10 (`916815e`) |
| A5 | Retícula pareja en toda la isla | pendiente | — |
| A6 | Chinampas al poniente y al norte | pendiente | — |
| A7 | Azotea al 5 % lejos del centro | **hecho**: piso de 25 % con la tercera carta (HC1522, p. 338 y 341: pelean desde las azoteas en las calles) | `arquitectura.md` §3 (`916815e`) |
| A8 | Recinto casi vacío | pendiente | — |
| A9 | 39 templos por celda | anotado: el número sale de la celda; ubicarlos por Caso 1956, pendiente | `arquitectura.md` §6 (`916815e`) |
| A10 | Ancho de la calzada de Iztapalapa | anotado como duda (la cita de Cortés no está verificada); se deja CF1997 | `arquitectura.md` §10 (`916815e`) |
| A11 | Temazcal en 20 % de los solares | **hecho**: temazcal 8 %, altar 15 % | `arquitectura.md` §2 y §9 (`916815e`) |
| B1 / B2 | Ahuejotes y árboles en gris | **hecho**: verde de copa como supuesto; regla «las cajas verdes altas son árboles» | `maqueta.py → COLOR_SUPUESTO`, `arquitectura.md` «Color supuesto» (`f770557`, `1437eb1`) |
| B3 | Calles grises | **hecho**: tierra apisonada como supuesto; «nada de pavimento» en la regla común | `1437eb1` |
| B4 | Caños del acueducto como carretera | **hecho**: caños en blanco de cal (supuesto) y regla anti-IA «no son un camino» | `916815e` |
| B5 | Palacios y casas de nobles en gris | **hecho**: muros encalados (SL1992 p. 27 para el centro; supuesto en palacios) | `f770557` |
| B6 | Ciudad color barro | pendiente | — |
| B7 | Tejas, chimeneas, balcones | **hecho** en la regla común | `1437eb1` |
| B8 | Escalinatas del Templo Mayor en gris | **hecho**: escalinatas del color del templo (supuesto) y regla anti-IA | `916815e` |
| C4 | Pueblos de la orilla | pendiente | — |
| D1 | Doble cara | pendiente: hay planos (agua, patios) que se verían huecos por abajo; falta revisarlos | — |
| D2 | Lo cerca con el mosaico entero | **hecho**: nodos de 125 m con radio por calidad | `9c4f821` |
| D3 | Decodificar en el hilo principal | **hecho**: 2 hilos y carga anticipada | `9c4f821` |
| D4 | Lambert | se deja hasta que haya pintura (como propone A) | — |
| D5 | Presupuesto de lejos | **hecho**: ≤ 5 000 | `RECORRIDO.md` (`916815e`) |
| D6 | Sacar `ciudad/` del índice | **no se hizo**: el encargo dice «lo ya subido se queda» y «sin borrar». Hoy está en `.gitignore` y con `skip-worktree`. Lo decide Gato | `6b0ab32` |
| D7 | Medir en un cel de verdad | pendiente: lo hace Gato con `ciudad.html?medir` | — |
| D8 | 3D muy oscuro | **hecho**: cielo 1.9, sol 1.3 | `9c4f821` |

## Lo que creo que todavía está flojo

**De la maqueta**

1. **Adoratorio de barrio sin medidas con fuente.** Los 39 templos de barrio usan medidas supuestas, anotadas como
   supuesto.
2. **La proporción azotea/paja es un supuesto** con dos fuentes que la apoyan en lo general (VG1990, SL1992), no con
   una cifra (y A pide subir el piso, A7).
3. **El color de palacios, árboles y calles es supuesto**, anotado en `arquitectura.md` «Color supuesto»; la guía los
   sigue marcando como forma sin fuente.
4. **El relieve es de hoy** (INEGI 2016, rejilla de 250 m): las sierras no cambian en 500 años, pero el nivel del
   lago (2 240 m) es un supuesto y las orillas bajas pueden no coincidir con las de 1519.
5. **Fotos de la página vieja.** `pagina/img/` se hizo con la maqueta anterior; se repinta todo al final.

**Del recorrido 3D**

6. **Sin tarjeta, el 1 % más lento baja a 17–21 fps** y hay tirones al prender nodos (12 a 52 por recorrido, según la
   corrida). Con tarjeta, aun en tamaño de cel, va al tope.
7. **No se midió en un cel de verdad** (D7).
8. **Lo cercano sigue pesando 7.4 MB** de los 8.0 MB: se descarga por partes (solo las paradas que vienen), pero un
   recorrido completo baja todo.
9. **Sin texturas:** el 3D usa solo el color plano por vértice. Las pintadas se proyectan después de aprobar.
10. **Gente, ollas y canoas no van en el 3D** (son clases de la guía para pintar).
11. **En la carpeta local `prueba-3d/ciudad/` quedan 266 archivos de una armada anterior** (un medio y un lejos por
    mosaico) que la página ya no usa. No se borraron (regla «sin borrar»); no se suben porque la carpeta está en
    `.gitignore`.
