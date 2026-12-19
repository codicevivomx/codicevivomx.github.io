# Revisión de la maqueta de Tenochtitlan · por A (18 dic 2026)

Revisión independiente antes de congelar `maqueta-final-v3`. Revisé la rama `historia/tenochtitlan` en `54f64ae`:

- **Qué leí:** `docs/maqueta-revision.md`, `historia/tenochtitlan/arquitectura.md`, `datos.json` (fuentes, medidas sin
  fuente, `anti_ia`, `no_inventar` y `comprobaciones`), `prueba-3d/` (`RECORRIDO.md`, `LEEME.md`, `ciudad.js`,
  `fuentes/mosaicos.py`).
- **Qué miré:** las imágenes de `revision/despues/` y `revision/3d/`.
- **Qué medí:** el 3D por mosaicos, regenerado con la receta del LEEME en una copia aparte, fuera de la carpeta de B y
  sin subirlo.

No toqué ningún archivo de B.

**Gravedad:**

- **Alta:** se ve mal o enseña algo falso; arreglar antes de congelar.
- **Media:** conviene arreglarlo antes de pintar.
- **Baja:** se puede dejar anotado.

Donde digo «verificar», es algo que yo no pude comprobar con la fuente en la mano.

## A. Errores históricos y de proporción

| # | Problema | Gravedad | Cómo arreglarlo |
|---|---|---|---|
| A1 | **Sin cerros ni volcanes, y la vista aérea lo prohíbe.** `camaras[1-aerea-oeste].no_inventar` dice «Montañas o volcanes al fondo: solo lago y cielo». Desde la isla se veían la sierra de Guadalupe (norte), el cerro de Chapultepec (poniente), el Ajusco (sur) y el Popocatépetl y el Iztaccíhuatl (suroriente). Una cuenca rodeada de montañas pintada como un mar abierto enseña algo falso. Además choca con la vista 22 (cilindro del horizonte): las pintadas sin montañas y el 3D con montañas no van a casar. | Alta | Quitar esa regla y poner la contraria: «al fondo, sierra baja y lejana; volcanes nevados solo al suroriente». Dar el rumbo de cada cumbre en `info.json` (se saca de OSM, como Popotla). Pintar primero la 22 y usarla de referencia del horizonte en todas. |
| A2 | **Falta el cerro de Chapultepec**, y la parada «acueducto» lo necesita. El acueducto «nace al pie de una colina» (`orilla`, GL1978 p. 19-20), pero la maqueta no tiene relieve: el caño sale de tierra plana. Pasa lo mismo con el Tepeyac (donde termina su calzada) y con el cerro de la Estrella, detrás de Iztapalapa. | Alta (parada acueducto) · Media (las otras) | Un cono bajo y simple para cada cerro cercano (alturas de hoy en INEGI u OSM, marcadas como supuesto), en gris, con su clase en `guia.png`. Así la IA no lo inventa ni lo omite. |
| A3 | **El recinto mide distinto de su propia fuente.** `comprobaciones.recinto_lados_m` = 432.5, 335, 435.5 y 395.3 m. LLA2011 (p. 66) da tramos de «unos 460 m» norte-sur y «cerca de 430» este-oeste, y GL1978 y BR2025 hablan de unos 500 m por lado. El lado de 335 m queda 25 % corto. | Media | Revisar qué esquina del polígono `recinto_sagrado` quedó metida (probablemente la del lado sur, por la Catedral). Si es decisión, anotarla en `medidas_sin_fuente` con el porqué. |
| A4 | **La calzada de Tlacopan mide el doble que su fuente.** `comprobaciones.calzada_tlacopan_m` = 4 803 m; la fuente que cita el mismo elemento dice «media legua, o sea de dos mil cien a dos mil quinientos metros» (GL1978, p. 21). Popotla queda donde está (OSM), así que la discrepancia es real. | Media | Anotar en `arquitectura.md` §10 que la recta de la puerta a Popotla mide 4.8 km y que la «media legua» de Gurría se refiere al tramo sobre el agua (o que está mal). Verificar con Cortés o con CF1997 antes de congelar. |
| A5 | **Una retícula pareja en toda la isla.** Las manzanas son iguales de orilla a orilla. Las fuentes describen el centro ordenado, pero hacia las orillas el trazo seguía las chinampas y los canales (Calnek, «Settlement pattern and chinampa agriculture at Tenochtitlan», *American Antiquity* 37(1), 1972). Desde lo alto (paradas ciudad y palacio) se ve como una ciudad moderna en cuadrícula. | Media | En la franja de más de 800 m del Templo Mayor, deformar la retícula con la misma semilla: manzanas largas y angostas, con el lado mayor siguiendo el canal y giros de ±5–10°. Supuesto, apoyado en Calnek 1972. |
| A6 | **Faltan chinampas al poniente y al norte.** Solo están `barrio_chinampas_sur` y `barrio_chinampas_oriente`; la orilla poniente (Moyotlan, Cuepopan) y la de Tlatelolco van directo al lago (vista aérea). Calnek 1972 pone chinampas dentro y alrededor de los barrios de toda la isla, no solo al sur y al oriente. | Media | Agregar una franja de chinampas en la orilla poniente y norte, aunque sea angosta, o anotar por qué no van (con fuente). |
| A7 | **Muy poca azotea lejos del centro.** El supuesto de §3 baja hasta 5 % de azoteas a 1 300 m. En la tercera carta, Cortés cuenta la guerra casa por casa: los mexicas peleaban desde las azoteas en toda la ciudad, y los españoles tuvieron que derribarlas para avanzar. Eso pide azoteas en los barrios, no solo junto a los templos. | Media | Subir el piso del supuesto a 20–30 % en los barrios de casas (los jacales casi puros, solo en la zona de chinampas) y citar la tercera carta (HC1520), con página. |
| A8 | **Un recinto casi vacío.** La maqueta lleva unos 15 edificios en el recinto. Sahagún (libro II, apéndice) enumera 78 construcciones del Templo Mayor y su patio. Desde las paradas recinto y templo, la mitad del cuadro es plaza lisa, y la IA va a llenarla a su modo o la dejará como un estacionamiento. | Media | Agregar, en gris y como supuesto, los que tienen lugar conocido o probable (templo de Tezcatlipoca, de Cihuacóatl, el Coateocalli, otros adoratorios menores) y anotar en `no_inventar` qué parte de la plaza va vacía. |
| A9 | **39 templos de barrio, uno por celda de 450 m.** El número sale de la celda, no de la ciudad. Caso (1956, «Los barrios antiguos de Tenochtitlan y Tlatelolco») ubica los barrios con nombre; cada calpulli tenía su templo. | Baja | Si da tiempo, ubicar los templos por los barrios de Caso. Si no, dejar el número y decir en `arquitectura.md` §6 que es de la celda. |
| A10 | **Ancho de la calzada de Iztapalapa.** CF1997 da unos 20 m (arqueología). Cortés escribe en la segunda carta que la calzada era «tan ancha como dos lanzas jinetas», mucho menos (verificar la cita y la página). | Baja | Anotar la discrepancia en §10. Si el tramo de la parada es el de la entrada, dejar CF1997. |
| A11 | **Temazcal en 20 % de los solares** y altar en 30 %. Son supuestos altos: con 20 370 solares salen unos 4 000 temazcales. | Baja | Bajar a 5–10 % o atarlo a la casa grande del solar. Que siga marcado como supuesto. |
| A12 | **Lo que sí está bien** (para no tocarlo): Tláloc al norte en azul y Huitzilopochtli al sur en rojo; doble escalinata al poniente; retícula orientada con el Templo Mayor (SP2000); coatepantli como plataforma (LLA2011); la calzada de Iztapalapa que se parte en Xoloc; los dos caños del acueducto (Cortés); el albarradón. Están bien ubicados y con fuente. | — | — |

## B. Lo que la IA puede malinterpretar al pintar

| # | Problema | Gravedad | Cómo arreglarlo |
|---|---|---|---|
| B1 | **Los ahuejotes son cubos grises apilados**, de 5.5 a 11 m, más altos que las casas (parada chinampas, `10-chinampas.webp`). En `color.png` el gris quiere decir «sin fuente», y la regla común le pide pintarlo «sobrio, sin relieves»: va a salir un bosque de pilares o chimeneas de piedra. | Alta | Color propio para árbol (verde) en `color.png` y la forma de un ahuejote (alto y angosto, como un ciprés) aunque sea en caja. En `no_inventar` de chinampas: «los pilares grises son ahuejotes (sauces altos y delgados)». |
| B2 | **Los árboles de los patios son cubos grises** (parada zona-cerca y patios). Mismo riesgo: bloques de piedra en cada patio. Ya está en la lista de B (flojo 2) como problema del 3D, pero también afecta la pintura. | Alta | Lo mismo que B1: color de árbol y una copa redonda. |
| B3 | **Calles grises.** Las calles van en gris (no tienen fuente de color) junto al canal azul. Un gris parejo y recto se pinta como asfalto o como banqueta de concreto. | Media | Color de tierra apisonada (el del patio) y en `anti_ia.comun`: «calles de tierra; nada de pavimento, banquetas ni guarniciones». |
| B4 | **Los caños del acueducto se leen como una carretera.** En las paradas acueducto y calzada, los caños son una franja gris ancha con una raya azul: parece un camino con camellón. | Media | Dar volumen a los caños (alto «casi como un estado», ≈ 1.6 m, ya anotado) y color de argamasa. En `no_inventar` del acueducto: «es un caño de agua de argamasa, no un camino». |
| B5 | **Palacios y casas de nobles en gris** (ya lo dice B, flojo 1). Desde las paradas palacio y ciudad son la mancha más grande del cuadro: se pintarán como concreto. | Media | Ponerles aplanado de cal blanco como supuesto. El propio catálogo (§3) ya dice «muros de piedra y adobe encalados» para las casas de azotea; si se quiere una cita de los palacios, buscarla en Cortés o Bernal Díaz con página. |
| B6 | **Una ciudad color barro.** En la vista aérea todo es café y paja. El catálogo mismo (§3) pone los muros del centro encalados. Si la guía sale beige, la pintada sale como un pueblo de adobe. | Media | Azoteas y muros encalados en blanco roto en `color.png` (solo donde hay azotea), y dejar el adobe para los jacales. |
| B7 | **La regla «nada europeo»** no menciona tejas rojas ni chimeneas, que son lo primero que una IA pone en un techo plano o de dos aguas. | Baja | Agregar a `anti_ia.comun`: «sin tejas, chimeneas, ventanas con vidrio ni balcones». |
| B8 | **Escalinatas y plataforma del Templo Mayor en gris.** Se pueden pintar como piedra gris oscura; iban estucadas. | Baja | Mismo color que el cuerpo del templo, o una nota en `no_inventar` de las paradas templo y frente. |

## C. Huecos de cobertura

| # | Hueco | Gravedad | Cómo arreglarlo |
|---|---|---|---|
| C1 | **Relieve: cerros cercanos y horizonte** (A1, A2). | Alta | Ver A1 y A2. |
| C2 | **Orilla poniente y norte sin chinampas** (A6). | Media | Ver A6. |
| C3 | **El recinto, con lo mínimo** (A8). | Media | Ver A8. |
| C4 | **El pueblo de Iztapalapa y Coyoacán no existen**: la calzada termina en tierra lisa. Desde la parada calzada (lago hasta 8.7 km) y en los vuelos hacia el sur se ve una orilla vacía. | Baja | Una mancha de casas baja en cada pueblo de la orilla (Iztapalapa, Coyoacán, Tlacopan, Tepeyac), en el nivel «lejos». |
| C5 | **Las vistas de las paradas que ya están pintadas quedan viejas** (B lo dice). | — | Nada que agregar: se pintan al final, como dice B. |

## D. Rendimiento del 3D por mosaicos (A es dueño)

(Medición propia abajo, en D.2.)

### D.1 Lo que se ve en el código

| # | Problema | Gravedad | Cómo arreglarlo |
|---|---|---|---|
| D1 | **Material de doble cara** (`side: THREE.DoubleSide` en `ciudad.js`). Toda la ciudad son cajas cerradas: dibujar también las caras de atrás dobla el trabajo de rasterizar sin que se vea nada. | Alta | `THREE.FrontSide` y, en `mosaicos.py`, dejar todas las caras con la normal hacia afuera (Blender: recalcular normales antes de exportar). Medido abajo. |
| D2 | **Lo «cerca» lleva el mosaico entero de 500 m.** Un mosaico es «cerca» si toca los 300 m de una parada, pero lleva toda su geometría (hasta 288 000 triángulos) aunque la mayor parte quede a 400–700 m. A 1080 px de alto con lente de 50°, un muro de 0.4 m a 150 m ocupa ≈ 3 px y a 300 m ≈ 1.5 px: el detalle cercano no se distingue más allá de unos 150 m. | Alta | Cortar lo cercano en sub-mosaicos de 125 m y cargar solo los que caen a menos de 150 m de la cámara de la parada. El resto del mosaico, en «medio». |
| D3 | **Decodificar en el hilo principal.** `MeshoptDecoder` se usa sin `useWorkers`, y el armado de cada mosaico grande ocurre en el mismo hilo que dibuja. Es la causa probable de los tirones que midió B (1 % más lento: 26 fps), aunque yo no los reproduje (D.2). | Media | `MeshoptDecoder.useWorkers(2)`. Cargar los mosaicos de la parada siguiente durante la parada actual (ya está en `RECORRIDO.md` §d.5, falta en `ciudad.js`). Subir a la GPU de a uno por cuadro. |
| D4 | **Lambert con sombreado plano por fragmento.** Cuando lleve la pintura horneada, la luz sobra (`RECORRIDO.md` §d.4 ya lo dice). | Baja (hoy) | Al pasar a textura: `MeshBasicMaterial`. Hoy se puede dejar. |
| D5 | **El presupuesto de «lejos» (≤ 1 000 en total) es irreal y no importa**: 2 632 triángulos no cuestan nada. | Baja | Cambiar el presupuesto a ≤ 5 000 y no gastar tiempo ahí. Lo que importa es D1 y D2. |
| D6 | **Peso en el repo público.** Los 285 archivos de `ciudad/` (8.8 MB) siguen en el historial del commit `f623b17` y en cada copia se ocultan con `skip-worktree`. Es frágil: un `git add -A` en otra copia los vuelve a subir, y `.gitignore` no saca lo que ya está rastreado. | Media | Que B (o Gato) los saque del índice con `git rm -r --cached historia/tenochtitlan/prueba-3d/ciudad` y deje solo la receta. El historial ya los trae; se queda así. |
| D7 | **No hay medida en cel.** | Alta | Medir en el cel de Gato (`ciudad.html?medir` servido en la red de la casa), después de D1–D3. |

### D.2 Medición propia

Regeneré el 3D con la receta del LEEME (`maqueta.py` → `mosaicos.py` → `armar-mosaicos.mjs`) en una copia de la rama
en `54f64ae`, fuera del repo, y lo medí con una copia de `probar-ciudad.mjs`. La única diferencia de esa copia es que
acepta las variantes por la dirección: `?frente` (caras de un solo lado) y `?obreros` (meshopt en 2 hilos). No se subió nada.

**La regeneración da lo mismo que B:**

- 284 archivos.
- 2 552 560 triángulos «cerca» (máximo 288 376 en un mosaico).
- 53 857 triángulos «medio» y 2 632 «lejos».
- 8.8 MB comprimido.

**Lo «cerca», por distancia 3D a la cámara de la parada más próxima** (conté cada triángulo de los 17 mosaicos):

| Distancia | Triángulos | Parte |
|---|---|---|
| < 150 m | 278 601 | 11 % |
| 150–300 m | 967 326 | 38 % |
| > 300 m | 1 306 633 | **51 %** |

El mosaico más grande (`m_-2_-1`, 281 211 triángulos) no tiene **ni uno** a menos de 150 m de una cámara. Esto respalda
D2: con sub-mosaicos de 125 m y radio de 150 m, lo cercano baja a unos 280 000 triángulos en toda la ciudad, y por
parada a una fracción de eso.

**Recorrido completo, 11 paradas (18 dic, 13:20–13:28):**

| Dónde | Variante | fps media | 1 % más lento | Triángulos visibles (máx.) | Llamadas (máx.) |
|---|---|---|---|---|---|
| PC con tarjeta, 1920 × 1080 | actual | 180 | 175 | 882 962 | 45 |
| | un solo lado | 180 | 175 | 882 962 | 45 |
| | un solo lado + 2 hilos | 180 | 175 | 882 962 | 45 |
| Tamaño de cel (390 × 844 a 2×, CPU ×4) con tarjeta | actual | 179 | 175 | 886 797 | 55 |
| | un solo lado + 2 hilos | 180 | 175 | 886 797 | 55 |
| **Sin tarjeta** (SwiftShader), cel a 1×, CPU ×4 | actual | **9** | 4 | 885 705 | 55 |
| | un solo lado + 2 hilos | **11** | 5 | 887 909 | 55 |

**Qué dicen las mediciones:**

- **En PC, 180 fps es un tope.** El navegador sin ventana no da más, así que ahí no se ve ninguna diferencia. Tampoco
  aparecieron los tirones de B (26 fps en el 1 % más lento, 145 de media). No sé por qué: la página y el servidor son
  los mismos. Habría que repetir la medida de B antes de tomar esos tirones como problema.
- **Sin tarjeta, que es el peor caso, se notan dos cosas:**
  - Un solo lado y 2 hilos dan **+22 %** (9 → 11 fps), sin cambiar nada de la imagen. Las capturas de la parada
    entrada salen idénticas: no aparece ningún hueco.
  - Ni así se llega a la meta de `RECORRIDO.md` (20 fps sin tarjeta a 1×): el problema son los 880 000 triángulos
    visibles, que caen 6 veces arriba del tope de 150 000. **Lo que falta es D2, no D1.**
- **Llamadas de dibujo:** 55 en tamaño de cel (meta ≤ 30). Al bajar el radio de lo cercano también bajan.

**Orden que propongo** (de más a menos efecto por trabajo):

1. D2: sub-mosaicos de 125 m y radio de 150 m.
2. D1: un solo lado; es un cambio de una línea, una vez revisadas las normales.
3. D3: hilos y precarga.
4. Medir en el cel de Gato.

| # | Además | Gravedad | Cómo arreglarlo |
|---|---|---|---|
| D8 | **El 3D sin pintar se ve muy oscuro** (casi negro en la parada entrada): luces débiles para el material Lambert en three r187. Confunde al revisar las formas a ojo; no afecta lo pintado. | Baja | Subir la luz del cielo a ≈ 2 o usar `MeshBasicMaterial` con el color tal cual mientras no haya pintura. |
