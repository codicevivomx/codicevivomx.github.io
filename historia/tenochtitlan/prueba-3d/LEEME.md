# Prueba de concepto · el recinto sagrado en 3D con las vistas pintadas

> **19 dic (decisión de Gato):** esta prueba vieja (`index.html`, `prueba-3d.js`, `recinto.glb`, `edificios.webp`, `suelo.webp`, `*-falta.png`) ya no va en el repo: la reemplazó `ciudad.html` (recorrido por mosaicos, más abajo). Se rehace con `fuentes/preparar.mjs` → `hornear.py` → `armar.mjs`; respaldo en `Descargas\amoxtli-docs\respaldo-referencias\otros\`.

**No es parte de la muestra.** Sirve para decidir si vale la pena un recorrido 3D en vivo hecho con las imágenes
pintadas proyectadas sobre la maqueta. Se abre con `index.html` (necesita servidor, como la página de historia).

## Qué es

La maqueta del recinto sagrado y su orilla (una caja de 567 × 483 m alrededor de la plataforma del recinto), sin
personas ni objetos sueltos, con la pintura de seis vistas proyectada desde la cámara de cada una:
`lugar-recinto`, `lugar-templo`, `templo` (frente), `aerea`, `zocalo-1519` y el primer cuadro del vuelo pintado
(la entrada poniente). El último cuadro del vuelo tiene la misma cámara que `templo`, así que no agrega superficie
y se dejó fuera.

En cada punto de la superficie gana la vista que lo ve más de frente y más de cerca, sin nada delante (según la
profundidad de la maqueta). Donde las dos mejores pesan casi lo mismo se mezclan, para difuminar la unión. Las orillas
de cada vista pesan menos, porque ahí la pintada no coincide al punto con la maqueta.

| Archivo | Qué es |
|---|---|
| `index.html`, `prueba-3d.js`, `prueba-3d.css` | La página: órbita libre, recorrido por las seis cámaras, «ver desde» cada vista, marcar en rojo lo sin pintar y cuadros por segundo. Usa three r187 del repo (`assets/js/vendor/three-r187/`). |
| `recinto.glb` | La malla (8 930 triángulos, sin caras encimadas), comprimida con meshopt (gltfpack 1.3.0, con `-kv -vtf`: coordenadas de textura conservadas y en flotante; ver «El defecto del Templo Mayor»): 89 KB. Tres materiales: `suelo`, `edificios` y `oculto` (caras que nadie ve, color liso). |
| `suelo.webp`, `edificios.webp` | Las texturas horneadas, de 4096 × 4096: el suelo y los techos grandes (650 KB) y lo demás (677 KB). Van aparte para que el templo no pierda detalle frente a la plaza. |
| `*-falta.png` | Dónde no pintó ninguna vista (para «Marcar lo sin pintar»). |
| `reporte.json` | La medida de lo sin pintar y las cámaras sugeridas (abajo). |
| `vistas.json` | Las cámaras proyectadas. |
| `vistas-nuevas.json` | Las cinco cámaras que convendría pintar (abajo). |
| `fuentes/preparar.mjs` → `fuentes/hornear.py` → `fuentes/armar.mjs` | Cómo se hace (abajo). |
| `fuentes/probar-3d.mjs` | Mide los cuadros por segundo con la GPU de la máquina. |

## Cómo se hace

Las pintadas originales (2688 × 1520) no están en el repo: viven en `Descargas\amoxtli-docs`.

```sh
T=<carpeta de trabajo fuera del repo>
node historia/tenochtitlan/prueba-3d/fuentes/preparar.mjs "$T"            # pintadas y profundidades en crudo, vistas.json
# Blender, con el semáforo (unos 3 min; no hace render, solo cuentas y rayos):
blender -b historia/tenochtitlan/maqueta.blend -P historia/tenochtitlan/prueba-3d/fuentes/hornear.py -- "$T"
node historia/tenochtitlan/prueba-3d/fuentes/armar.mjs "$T"               # WebP, meshopt y los JSON a esta carpeta
```

`TEXTURA=2048` antes de `preparar.mjs` hace texturas de 2048 (cuatro veces menos peso, la mitad de detalle).

## Resultado (17 dic 2026, segunda horneada: 10:00 a 10:30)

**Sin pintar: 11.8 % de la superficie que se puede ver desde fuera** (44 300 de 374 200 m²). «Se puede ver desde fuera»
quiere decir que desde ese punto sale al cielo al menos uno de 12 rayos; se midió con 150 000 puntos repartidos por área.
(La primera horneada, a las 02:00, dio 11.4 %: la diferencia es la superficie duplicada que ya no se cuenta, abajo.)

El promedio esconde lo importante: casi todo lo visible es plaza y techos, y eso está pintado. Las paredes, no:

| Lado al que mira la cara | Visible | Sin pintar |
|---|---|---|
| arriba (plaza, techos, plataformas) | 311 200 m² | 4.0 % |
| poniente | 14 600 m² | 6.2 % |
| sur | 17 300 m² | 2.5 % |
| **norte** | 16 200 m² | **97.4 %** |
| **oriente** | 14 900 m² | **99.7 %** |

Las seis vistas miran desde el poniente y el sur: los costados norte y oriente de todo (el Templo Mayor incluido, 50 %
sin pintar) no los ve ninguna. Además, el 16 % de lo pintado lo ve una sola vista, así que no hay con qué difuminar.

**Las cinco vistas que convendría pintar** están en `vistas-nuevas.json` (cámara, qué cubre y qué no inventar) y la
maqueta desde cada una, lista para pintar encima, en `referencias/nuevas/<id>/` (color, guía, bordes, máscara y
profundidad, como las otras vistas; `maqueta.py -- --solo=ninguna --sin-guardar --extra=prueba-3d/vistas-nuevas.json`).
Elegidas de una en una entre 48 cámaras de prueba, cada una sobre lo que dejan las anteriores; todas con lente de 28 mm y
mirando al centro del recinto (−46.5, −4.5, 8):

| # | id | Desde | Cubre de lo sin pintar |
|---|---|---|---|
| 1 | `n1-nororiente-110` | nororiente, 110 m de alto (282.6, 185.5) | **41 %** |
| 2 | `n2-norte-110` | norte, 110 m (−46.5, 375.5) | 6 % |
| 3 | `n3-suroriente-110` | suroriente, 110 m (282.6, −194.5) | 4 % |
| 4 | `n4-norponiente-110` | norponiente, 110 m (−236.5, 324.6) | 2 % |
| 5 | `n5-sur-40` | sur, 40 m (−46.5, −334.5) | 2 % |

Con esas cinco quedaría sin pintar el 5.3 % de lo visible. El resto son rincones entre muros y patios. Si solo se pinta
una, que sea la 1.

**Cuadros por segundo (PC, 17 dic, 10:30):** 180 de media y 175 en el 1 % más lento, a 1920 × 1080, en 20 s de
recorrido (peor cuadro: 11 ms). Chrome con la GPU de la máquina (NVIDIA RTX 3060 Ti, Direct3D 11), sin ventana, así que
no está atado a los 60 Hz de una pantalla. Carga en 1 s desde disco; baja 2.5 MB con three.js. 8 930 triángulos y 4
llamadas de dibujo: el peso está en las texturas, no en la malla. En un cel o en una laptop sin tarjeta de video no se
midió.

## El defecto del Templo Mayor (resuelto el 17 dic)

En la primera horneada, el templo visto desde la cámara de su propia pintada salía beige, con las escalinatas rayadas y
sin el azul ni el rojo de las capillas. Eran tres cosas, de mayor a menor:

1. **Las coordenadas de textura se leían corridas.** `gltfpack -vt 14` las guarda como enteros y deja la escala para
   volver a 0–1 en `KHR_texture_transform` de la textura del material; estos materiales no traen textura (la página
   pone las suyas), así que la escala se perdía y cada punto leía otro lugar del atlas. En la plaza, grande y pareja, no
   se notaba; en las capillas, chicas y de color, sí. Arreglo: `-vtf` (coordenadas en flotante) en `armar.mjs`; el
   modelo pesa 89 KB igual. Se comprobó rastreando rayos desde la cámara: la proyección ya daba el azul y el rojo
   correctos; el error estaba después.
2. **Caras encimadas.** La maqueta pinta las capillas con cáscaras de color a unos centímetros de la pieza (`*_color`,
   `*_franjas`) y la escalinata se enciman en parte con las alfardas: al dibujar se pelean (rayas) y gastaban atlas dos
   veces. `hornear.py` ahora quita la cara que coincide (centro y tres puntos a menos de 12 cm, paralela) con una de una
   pieza anterior, dejando las cáscaras al final: 1 907 caras, 203 000 m² (también en Ehécatl, el calmécac, el tzompantli
   y la isla bajo la plaza).
3. **Atlas gastado en lo que nadie ve.** Las caras desde las que no sale ningún rayo al cielo (3 372; 598 000 m²: fondos,
   contactos, interiores) van a un tercer material de color liso, `oculto`. El atlas de edificios pasó de 0.35 a
   **0.155 m por punto** y lo pintado de 13 % a **65 %** de sus puntos.

Lo que sigue sin remedio desde estas seis vistas: la mitad baja de las capillas queda detrás del borde de la plataforma
de arriba desde todas (de 13 a 46 m delante), y la espalda del templo no la ve ninguna (vista nueva 1).

## Lo que se nota al verla (capturas `docs/historia/capturas/prueba-3d-*.webp`)

- Desde las cámaras de las pintadas se ve casi igual que la pintada: plaza, plataformas, el Templo Mayor con sus
  capillas, Ehécatl y el Coatepantli.
- La gente de las pintadas queda pintada en el suelo, como manchas planas: las figuras de la maqueta no se proyectan
  (en cada pintada están en otro lugar). Se nota al girar.
- Donde una pintada inventó algo que la maqueta no tiene (o al revés), la pintura cae sobre otra forma y se ve corrida.
  Pasa sobre todo en las orillas de los edificios vistos de lado.
- Lo que nadie pintó toma el color de lo pintado más cercano, y donde no hay nada cerca, un tono medio apagado.
  «Marcar lo sin pintar» lo pone en rojo.

## La ciudad completa en mosaicos (`ciudad.html`, 18 dic)

Toda la maqueta (isla, calzadas, acueducto, chinampas, Iztapalapa y lago) partida en **mosaicos de 500 × 500 m** con
los tres niveles de `RECORRIDO.md`, **en color plano por vértice, sin pintar** (los colores de `color.png`). Sirve
para probar los vuelos entre las 11 paradas antes de gastar créditos.

| Archivo | Qué es |
|---|---|
| `ciudad.html`, `ciudad.js` | La página: las 11 paradas como botones, «Recorrido» (vuela por todas: arco de altura, 2.5 s + 1 s por cada 300 m). Nivel por mosaico según la distancia a la cámara; lo cercano, nodo por nodo (125 m) hasta 250 m en calidad «alta», 180 en «media» y 110 en «ligera» (la versión Lite; `kit/calidad.js` la escoge sola o con `?calidad=`). Carga anticipada: al llegar a una parada pide lo cercano de las dos siguientes. El relieve va en una pasada aparte (hasta 160 km, sin niebla). `?medir` deja los fps en `data-fps`. Material de una sola cara (revisión de A, D1). |
| `ciudad/` | **No se sube** (en `.gitignore` desde el 18 dic; la versión del commit `f623b17` queda solo en el historial): se regenera con la receta de abajo. 284 `.glb` (meshopt, gltfpack 1.3.0 `-cc -vp 14`) y `mosaicos.json` (triángulos y KB por mosaico y nivel). |
| `fuentes/mosaicos.py` | Corta la maqueta en Blender: **cerca** (solo mosaicos a menos de 300 m de una parada, en nodos de 125 m) con la geometría completa sin gente ni objetos sueltos, sin caras hacia abajo, sin las vigas bajo las azoteas y con los surcos solo por arriba; **medio**, una caja por manzana con el piso de los patios arriba y un techo por solar (altura, tamaño, giro y tono propios; paja o azotea según la distancia al centro), una tira verde por chinampa, templos y calzadas, con la misma retícula deformada que la maqueta (`deformar_xy`); los pueblos de la orilla van en medio y lejos; **lejos**, la isla y las chinampas como planos y las calzadas como cintas; `fondo.glb`, lago y orilla; `relieve.glb`, sierras y volcanes en rejilla de 1 km (de `../relieve/`, INEGI y SRTM). |
| `fuentes/armar-mosaicos.mjs` | Comprime cada mosaico y suma los pesos. |
| `fuentes/probar-ciudad.mjs` | Mide fps con la GPU (1920 × 1080) durante el recorrido y guarda capturas en `../revision/3d/`. |
| `vistas-ciudad.json` | Las cinco cámaras nuevas sobre la ciudad (c6 a c10); sus guías están en `../referencias/nuevas/`. |

```sh
T=<carpeta de trabajo fuera del repo>
# Blender, con el semáforo (unos 20 s):
blender -b historia/tenochtitlan/maqueta.blend -P historia/tenochtitlan/prueba-3d/fuentes/mosaicos.py -- "$T"
node historia/tenochtitlan/prueba-3d/fuentes/armar-mosaicos.mjs "$T"     # unos 10 s (gltfpack de la caché de npx, 6 a la vez)
# con el semáforo (PC alta, cel Lite con GPU y cel Lite sin tarjeta; PASADAS=pc,cel para escoger):
node historia/tenochtitlan/prueba-3d/fuentes/probar-ciudad.mjs
```

Las cifras medidas y lo que falta están en `docs/maqueta-revision.md`.

Los 285 archivos que se subieron en `f623b17` se sacaron del índice el 19 dic (`git rm --cached`, decisión de Gato): siguen en el historial, pero ya no se rastrean.
