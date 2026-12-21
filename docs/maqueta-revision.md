# Maqueta de Tenochtitlan · revisión antes de congelar (maqueta-final-v3)

**Congelada (20 dic) como `maqueta-final-v3`, en `420856f`**, después de la ronda 3 de A (`docs/revision-maqueta-por-A.md`).
Se arreglaron los dos puntos que la bloqueaban:

- **R1 · el gris dominaba el recinto.**
  - Van en el crema del cuerpo del Templo Mayor: plataforma y alfardas del Templo Mayor, coatepantli, Ehécatl, calmécac,
    juego de pelota, cuauhxicalco, edificios A y B y los 8 adoratorios. El aplanado de cal del Templo Mayor tiene fuente
    (LL2019, p. 209, verificado el 20 dic); el color crema y que lo demás del recinto fuera igual siguen siendo supuesto
    (ninguna fuente abierta lo dice; ver `arquitectura.md`, «Color supuesto»).
  - Los Templos Rojos van en rojo y los postes del tzompantli en madera.
  - Lo único que sigue en gris en el recinto: la gente, las cabezas de serpiente de basalto, el techo y las almenas de las capillas (sin medidas) y los esquemas de las
    etapas y del corte.
- **R2 · los caños se leían como carretera.**
  - Los caños son ahora un cuerpo macizo de argamasa blanca de 3.1 m: dos caños de «dos pasos» y la separación.
  - Arriba van dos canales de 0.7 m de hondo, con paredes hasta 1.6 m («casi un estado», HC1520 p. 152); uno lleva agua.
  - El terraplén va en color tierra, como las calzadas.
- **Dos reglas anti-IA nuevas:** el recinto es de estuco, no de concreto; el acueducto es un muro macizo, no una vía.

**Antes y después:** `Descargas\amoxtli-docs\maqueta-v3-antes-despues\` (recinto, entrada, acueducto, calzada y entrada
del 3D).

**Medidas:**

- Maqueta: 6 748 148 caras; el render completo, sin errores, tarda 1 038 s.
- 3D: 8.6 MB.

| | PC | Cel Lite | Sin tarjeta |
|---|---|---|---|
| fps de media | 180 | 179 | 33 |
| fps del 1 % más lento | 175 | 175 | 16 |
| Triángulos visibles (máximo) | 169 k | 114 k | 118 k |

**Qué salió del repo:** `revision/` (`c08e1d9`) y las `referencias/`, que ya estaban fuera. Las imágenes que esta página
cita en `revision/` y `referencias/` están en el disco de B y en `Descargas\amoxtli-docs\respaldo-referencias\`; las
referencias de la v3, en su carpeta `maqueta-final-v3`.

**Quedan bajas, sin hacer (no bloquean):**

- R3: los templos de barrio en retícula. Esperan a Caso (1956).
- R4: desglosar `calzada_tlacopan_m`.
- R6: la pasada «sin tarjeta» con la CPU ×4. A ya la midió: 35 fps de media y 20 en el 1 % más lento.
- Los templos con nombre del recinto siguen pendientes hasta encontrar fuente abierta.

**No se ha pintado nada ni se ha gastado ningún crédito.**

Lo de abajo es la ronda 3 (19 dic), tal como la revisó A.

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
| Caras de la escena de Blender | 2 198 060 | 6 748 172 |
| Solares con detalle | 604 (zona de prueba) | 20 370 (toda la ciudad) |
| Solares con detalle cercano | — | 2 108 |
| Templos de barrio | — | 39 |
| Adoratorios menores del recinto | — | 8 (gris) |
| Pueblos de la orilla | — | 4 × 55 casas (gris) |
| Tiempo de armado | — | 19 s |

## Recorrido 3D (medido en la PC, ronda 3)

Medido el 19 dic (01:58) con `prueba-3d/fuentes/probar-ciudad.mjs`, recorrido completo por las 11 paradas (55 s), en
tres pasadas. Detalle en `revision/3d/medida.json`; capturas en `revision/3d/`.

**Qué cambió:**

- Ronda 2 (`9c4f821`): lo cercano va en nodos de 125 m que se prenden por distancia (250 m en «alta», 180 en «media»,
  110 en «ligera», la versión Lite). Se quitaron las caras hacia abajo, las vigas de 14 cm y los costados de los surcos.
  Además: un `BatchedMesh` por archivo, medio y lejos compartidos, carga anticipada de las dos paradas siguientes,
  meshopt en 2 hilos, relieve en una pasada aparte y luces más fuertes.
- Ronda 3 (`44fdc47`): material de una sola cara (D1), sin huecos en las capturas. El nivel medio usa la misma retícula
  deformada que la maqueta, y los pueblos de la orilla van en medio y lejos.

**Peso de los niveles:**

| Nivel | Archivos | Triángulos | Máximo por archivo | Peso (meshopt) |
|---|---|---|---|---|
| Cerca (nodos de 125 m) | 17 | 2 071 016 (ronda 1: 2 552 560) | 219 346 | 7.3 MB (máx. 749 KB) |
| Medio (un techo por solar) | compartido + los de las paradas | 95 065 | 5 958 por mosaico | 0.9 MB |
| Lejos (con los pueblos) | 1 compartido | 4 883 (tope 5 000) | — | 97 KB |
| Relieve (sierra y volcanes) | 1 | 21 198 | — | 57 KB |
| Fondo (lago y orilla) | 1 | 38 | — | 2 KB |
| **Total que usa la página** | **38** | | | **8.6 MB** |

**Medidas:**

| Medida | PC «alta» (1920 × 1080) | Tamaño de cel, Lite, con tarjeta | Cel Lite **sin tarjeta** (SwiftShader) | Meta |
|---|---|---|---|---|
| fps de media | 180 (tope del navegador) | 179 | **38** | 30 en cel · 20 sin tarjeta |
| fps del 1 % más lento | 175 | 175 | 23 | — |
| Cuadros de más de 50 ms | 0 | 2 | 9 | — |
| Triángulos visibles (máximo) | 168 953 | 114 605 | 103 049 | ≤ 150 000 |
| Llamadas de dibujo (máximo) | 16 | 14 | 14 | ≤ 30 |
| Primera carga | 0.68 s | 1.19 s | 0.63 s | — |
| Descargado en todo el recorrido | 9.2 MB | 8.5 MB | 8.5 MB | — |

Ronda 1: 882 962 triángulos visibles, 45 llamadas, 145 fps de media y 26 en el 1 % más lento. A midió 9 fps sin tarjeta.

**Para medir en el cel (D7):** `C:\Users\Gato\Downloads\amoxtli-docs\ciudad-3d.zip` (4.4 MB, 57 archivos) trae
`ciudad.html` con todo lo que carga, en las mismas rutas que en el repo: three r187, el kit de calidad, la fuente,
`datos.json` y los 38 `.glb` en uso. Su `index.html` abre `ciudad.html?medir`, que deja los fps en `data-fps` del
`<body>`. Necesita servirse por http (no abre como archivo suelto).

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
| A3 | Lado del recinto de 335 m | **se queda, con fuente**: las esquinas salen de las calles que BR2025 (p. 10) da como límites; correrlo al sur hasta los 460 m de LLA2011 lo metería en el palacio de Moctezuma (Palacio Nacional). Los 500 m de BR2025 y GL1978 son redondeo | `arquitectura.md` §5 (`91966a8`) |
| A4 | Calzada de Tlacopan 4.8 km contra «media legua» | **corregido**: Popotla se queda (OSM) y la media legua de GL1978 se toma como el tramo sobre el agua. La orilla poniente se movió a 2.3 km de la isla sobre la calzada: 1.2 km van sobre la isla, 2.3 sobre el agua y 1.3 en tierra firme (supuesto) | `arquitectura.md` §10 (`91966a8`) |
| A5 | Retícula pareja en toda la isla | **hecho**: desde 800 m del templo mayor más cercano, calles, canales, manzanas y chinampas se tuercen hasta ±14 m (unos 8°); junto a las calzadas no se mueven. Supuesto; Calnek 1972 lo cita A, sin verificar aquí | `arquitectura.md` «Retícula deformada» (`91966a8`) |
| A6 | Chinampas al poniente y al norte | **hecho**: franjas de 300 m en la orilla poniente de Tenochtitlan y en la norte de Tlatelolco | `arquitectura.md` §9 (`91966a8`) |
| A7 | Azotea al 5 % lejos del centro | **hecho**: piso de 25 % con la tercera carta (HC1522, p. 338 y 341: pelean desde las azoteas en las calles) | `arquitectura.md` §3 (`916815e`) |
| A8 | Recinto casi vacío | **hecho en parte**: 8 adoratorios menores en gris donde la plaza queda libre (HC1520, p. 148: «bien cuarenta torres») y una regla anti-IA para la plaza vacía. Los templos con nombre (Tezcatlipoca, Coateocalli, Cihuacóatl) siguen pendientes: no se encontró en línea una fuente abierta con su lugar | `arquitectura.md` §5 (`91966a8`) |
| A9 | 39 templos por celda | anotado: el número sale de la celda; ubicarlos por Caso 1956, pendiente | `arquitectura.md` §6 (`916815e`) |
| A10 | Ancho de la calzada de Iztapalapa | anotado como duda (la cita de Cortés no está verificada); se deja CF1997 | `arquitectura.md` §10 (`916815e`) |
| A11 | Temazcal en 20 % de los solares | **hecho**: temazcal 8 %, altar 15 % | `arquitectura.md` §2 y §9 (`916815e`) |
| B1 / B2 | Ahuejotes y árboles en gris | **hecho**: verde de copa como supuesto; regla «las cajas verdes altas son árboles» | `maqueta.py → COLOR_SUPUESTO`, `arquitectura.md` «Color supuesto» (`f770557`, `1437eb1`) |
| B3 | Calles grises | **hecho**: tierra apisonada como supuesto; «nada de pavimento» en la regla común | `1437eb1` |
| B4 | Caños del acueducto como carretera | **hecho**: caños en blanco de cal (supuesto) y regla anti-IA «no son un camino» | `916815e` |
| B5 | Palacios y casas de nobles en gris | **hecho**: muros encalados (SL1992 p. 27 para el centro; supuesto en palacios) | `f770557` |
| B6 | Ciudad color barro | **hecho**: los muros de las casas de azotea van encalados en toda la ciudad (supuesto con SL1992 p. 27); los jacales siguen en adobe | «Color supuesto» (`91966a8`) |
| B7 | Tejas, chimeneas, balcones | **hecho** en la regla común | `1437eb1` |
| B8 | Escalinatas del Templo Mayor en gris | **hecho**: escalinatas del color del templo (supuesto) y regla anti-IA | `916815e` |
| C4 | Pueblos de la orilla | **hecho**: Iztapalapa, Tlacopan, Tepeyacac y Coyoacán, 55 casas grises cada uno en tierra firme; en el 3D, en medio y lejos. Coyoacán sin cita verificada | `arquitectura.md` «Pueblos de la orilla» (`91966a8`, `44fdc47`) |
| D1 | Doble cara | **hecho**: una sola cara; sin huecos en las capturas (las caras hacia abajo ya se quitaban) | `44fdc47` |
| D2 | Lo cerca con el mosaico entero | **hecho**: nodos de 125 m con radio por calidad | `9c4f821` |
| D3 | Decodificar en el hilo principal | **hecho**: 2 hilos y carga anticipada | `9c4f821` |
| D4 | Lambert | se deja hasta que haya pintura (como propone A) | — |
| D5 | Presupuesto de lejos | **hecho**: ≤ 5 000 | `RECORRIDO.md` (`916815e`) |
| D6 | Sacar `ciudad/` del índice | **hecho** (decisión de Gato): `git rm --cached`; siguen en el disco y en el historial, sin `skip-worktree` | `82a4815` |
| D7 | Medir en un cel de verdad | **listo para medir**: ZIP en `Downloads\amoxtli-docs\ciudad-3d.zip` (ver arriba); la medida la hace Gato | — |
| D8 | 3D muy oscuro | **hecho**: cielo 1.9, sol 1.3 | `9c4f821` |

## Lo que creo que todavía está flojo

**De la maqueta**

1. **Adoratorio de barrio sin medidas con fuente.** Los 39 templos de barrio usan medidas supuestas, y su número sale
   de la celda de 450 m (A9). Ubicarlos por los barrios de Caso (1956) sigue pendiente.
2. **Templos con nombre del recinto** (Tezcatlipoca, Coateocalli, Cihuacóatl): sin fuente abierta con su lugar. Los 8
   adoratorios menores son supuestos.
3. **Supuestos apoyados en una cita de A que no se verificó aquí:** la deformación de la retícula y las chinampas del
   poniente y del norte (Calnek 1972), y Coyoacán.
4. **La proporción azotea/paja es un supuesto**; el piso de 25 % se apoya en la tercera carta de Cortés (A7).
5. **Color supuesto** de palacios, casas de azotea, árboles, calles, caños y escalinatas, anotado en `arquitectura.md`.
6. **El relieve es de hoy** (INEGI 2016, rejilla de 250 m); el nivel del lago (2 240 m) y la orilla poniente movida
   (A4) son supuestos.
7. **La deformación tuerce un poco las casas** (hasta 1 o 2 m en una casa de 8 m) y mueve la orilla de la isla hasta
   14 m respecto a la de `datos.json`; en el nivel medio del 3D la isla sigue sin deformar (no se nota a más de 1 km).
8. **Fotos de la página vieja.** `pagina/img/` se hizo con la maqueta anterior; se repinta todo al final.

**Del recorrido 3D**

9. **Sin tarjeta, el 1 % más lento queda en 17–23 fps** y hay tirones al prender nodos (9 a 52 por recorrido, según la
   corrida). Con tarjeta, aun en tamaño de cel, va al tope.
10. **No se midió en un cel de verdad** (D7: el ZIP está listo).
11. **Lo cercano pesa 7.3 MB** de los 8.6 MB: se descarga por partes, pero un recorrido completo baja todo.
12. **Sin texturas:** solo color plano por vértice. Las pintadas se proyectan después de aprobar.
13. **Gente, ollas y canoas no van en el 3D** (son clases de la guía para pintar).
14. **En la carpeta local `prueba-3d/ciudad/` quedan unos 270 archivos de armadas anteriores** que la página ya no usa;
    no se borraron y no se suben.
