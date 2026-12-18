# Maqueta de Tenochtitlan · revisión antes de congelar (maqueta-final-v3)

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
| 1 | Cobertura: 11 paradas, ciudad completa, lago, mosaicos de 500 m con 3 niveles | hecho; los tres niveles pasan del presupuesto (ver «flojo») | `prueba-3d/fuentes/mosaicos.py`, `prueba-3d/ciudad/` |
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

## Recorrido 3D (medido en la PC)

Medido el 18 dic con `prueba-3d/fuentes/probar-ciudad.mjs`: Chrome con la GPU (RTX 3060 Ti), 1920 × 1080 a 1×,
recorrido completo por las 11 paradas (55 s). Detalle en `revision/3d/medida.json`; capturas en `revision/3d/`.

| Nivel | Mosaicos | Triángulos | Máximo por mosaico | Presupuesto (`RECORRIDO.md`) | Peso (meshopt) |
|---|---|---|---|---|---|
| Cerca (< 300 m de una parada) | 17 | 2 552 560 | 288 376 | ≤ 60 000 por mosaico: **5× arriba** | 7.8 MB (máx. 846 KB) |
| Medio | 133 | 53 857 | 5 336 | ≤ 4 000 por mosaico: **1.3× arriba** | 483 KB |
| Lejos | 133 | 2 632 | 182 | ≤ 1 000 en total: **2.6× arriba** | 233 KB |
| Fondo (lago y orilla) | 1 | 38 | — | — | 2 KB |
| **Total** | 284 archivos | | | | **8.8 MB** (63 MB sin comprimir) |

| Medida en la PC | Resultado | Meta |
|---|---|---|
| fps de media | **145** | 30 en cel |
| fps del 1 % más lento | **26** (tirones al cargar un mosaico cercano) | — |
| Triángulos visibles a la vez (máximo) | 882 962 | ≤ 150 000 |
| Llamadas de dibujo (máximo) | 45 | ≤ 30 |
| Primera carga (hasta ver la parada 1) | 2.2 s, 1.9 MB | — |
| Descargado en todo el recorrido | 10.9 MB | — |

En la PC va sobrado. En un cel no aguantaría lo cercano tal como está (ver «flojo»).

## Vistas a pintar y su costo (Higgsfield 2k = 1.75 créditos)

Regla de Gato: se pinta **una sola vez, al final, encima de la maqueta aprobada**. Como la maqueta cambió, las 11
pintadas de las paradas que ya existen quedan viejas y se vuelven a pintar sobre las guías nuevas.

| # | Vista | Guía (en `referencias/`) | Créditos |
|---|---|---|---|
| 1 | Parada ciudad | `7-aerea-diagonal/` | 1.75 |
| 2 | Parada recinto | `lugares/recinto/` | 1.75 |
| 3 | Parada templo | `lugares/templo/` | 1.75 |
| 4 | Parada entrada | `3-entrada-recinto/` | 1.75 |
| 5 | Parada frente | `4-frente-templo-mayor/` | 1.75 |
| 6 | Parada palacio | `lugares/palacio/` | 1.75 |
| 7 | Parada iztapalapa | `lugares/iztapalapa/` | 1.75 |
| 8 | Parada calzada | `lugares/calzada/` | 1.75 |
| 9 | Parada acueducto | `lugares/acueducto/` | 1.75 |
| 10 | Parada chinampas | `lugares/chinampas/` | 1.75 |
| 11 | Parada lago | `lugares/lago/` | 1.75 |
| 12–16 | Recinto: caras norte y oriente | `nuevas/n1-nororiente-110` … `n5-sur-40` | 8.75 |
| 17 | Ciudad poniente desde lo alto | `nuevas/c6-ciudad-poniente-300/` | 1.75 |
| 18 | Ciudad oriente desde lo alto | `nuevas/c7-ciudad-oriente-300/` | 1.75 |
| 19 | Sur de la isla (palacio y calzada de Iztapalapa) | `nuevas/c8-sur-isla-alto/` | 1.75 |
| 20 | Calzada de Tlacopan a media altura | `nuevas/c9-calzada-tlacopan-60/` | 1.75 |
| 21 | Chinampas del oriente a media altura | `nuevas/c10-chinampas-oriente-70/` | 1.75 |
| 22 | Horizonte: sierra y volcanes (cilindro del fondo) | sin guía: no hay relieve en la maqueta | 1.75 |
| | **Base: 22 vistas** | | **38.5** |
| | Con margen para repetir las que salgan mal (×1.5) | | **≈ 58** |

- Cada guía trae `color.png`, `guia.png`, `mascara.png`, `bordes.png` (blanco sobre negro), `profundidad.png` e
  `info.json` con lo que no se debe inventar.
- Orden sugerido (de `prueba-3d/RECORRIDO.md`): primero la 1 y la 22 para probar la cadena de color y el horizonte;
  luego las paradas y de la 17 a la 21; al final, de la 12 a la 16.
- La zona de prueba (`nuevas/zona-prueba-oriente/`) no cuenta: es una prueba de estilo que se puede saltar.

## Lo que creo que todavía está flojo

**De la maqueta**

1. **Palacios en gris.** El palacio de Moctezuma y los de los nobles salen en gris («sin fuente» de color): falta
   anotar en `arquitectura.md` el color del aplanado y de los techos con su fuente, o marcarlo como supuesto.
2. **Árboles y ahuejotes son cubos grises** en la guía de color. La IA los lee por la clase de `guia.png`, pero en el
   recorrido 3D sin pintar se ven como bloques.
3. **Adoratorio de barrio sin medidas con fuente.** Los 39 templos de barrio usan medidas supuestas (anotadas como
   supuesto). Si el revisor tiene una fuente, conviene cambiarlas antes de congelar.
4. **La proporción azotea/paja es un supuesto** con dos fuentes que la apoyan en lo general (VG1990, SL1992), no
   con una cifra. Está marcada así en `arquitectura.md` §3.
5. **No hay relieve**: sierra y volcanes no existen en la maqueta; el horizonte será un cilindro pintado (vista 22,
   sin guía de bordes).
6. **Fotos de la página vieja.** `pagina/img/` se hizo con la maqueta anterior; no se rehízo porque se va a repintar
   todo al final.

**Del recorrido 3D**

7. **Los tres niveles pasan del presupuesto de `RECORRIDO.md`** (cifras arriba). Lo cercano lleva toda la geometría de
   la maqueta: falta simplificar (fusionar bardas y casas de un solar, quitar caras ocultas) o bajar el radio.
8. **Peso en el repo público:** `prueba-3d/ciudad/` son 8.8 MB en 284 archivos. Se suben para que el chat revisor pueda abrir
   `ciudad.html`; cada vez que se regenere suma otro tanto al historial. Si se prefiere, se pasa a `.gitignore` y se
   regenera con la receta de `prueba-3d/LEEME.md`.
9. **El nivel medio se ve como cajas parejas** (una por manzana): desde la parada «ciudad» (700 m) se pierde la variedad
   de casas y patios. Falta hornear techos y bardas en una textura por mosaico, como pide `RECORRIDO.md`.
10. **Tirones al cargar lo cercano** (1 % más lento: 26 fps): conviene cargarlo durante la parada anterior.
11. **Sin texturas:** el 3D usa solo el color plano por vértice. Las pintadas se proyectan después de aprobar.
12. **No se midió en un cel de verdad**, solo en la PC con tarjeta.
13. **Gente, ollas y canoas no van en el 3D** (son clases de la guía para pintar, no geometría del recorrido).
