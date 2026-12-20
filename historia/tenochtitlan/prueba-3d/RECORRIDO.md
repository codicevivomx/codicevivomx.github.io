# El 3D como recorrido principal · reporte (17 dic 2026)

Pedido de Gato: el recorrido deja de cambiar de foto en cada parada. Es **una sola ciudad pintada**, con un solo tono,
y la cámara solo vuela entre paradas. Esto es **solo el reporte**: no se ha pintado ni cambiado nada. La página de fotos
(`pagina/`) se queda intacta como respaldo.

Medidas de esta mañana:
- inventario de `maqueta.blend` (piezas y caras);
- desde cada una de las 11 paradas, 5 184 rayos para ver qué piezas se ven, a qué distancia y cuánto del cuadro;
- fps de `prueba-3d/` a tamaño de cel.

---

## a) Qué cubre hoy y qué falta para las 11 paradas

**La maqueta ya tiene la ciudad completa.** Abarca 158 piezas y **2.14 millones de caras**: el recinto, Tenochtitlan y
Tlatelolco con sus barrios (casas, jacales, bardas, calles, canales, gente), las chinampas del sur y del oriente, las
calzadas de Tlacopan, Iztapalapa y el Tepeyac, los acueductos, el albarradón y un lago de 24 × 21 km.

Lo que **no** sirve tal cual es para llevarla al navegador:
- **Pesa demasiado.** El 80 % de las caras son detalle repetido de barrio: bardas (402 000), surcos de chinampa
  (345 000), puertas, jacales, árboles y gente. A 300 m o más nadie distingue una barda.
- **La prueba 3D cubre solo el recinto.** Es una caja de 567 × 483 m con 8 930 triángulos y está pintada desde 6
  vistas.

Qué ve cada parada (rayos desde su cámara):

| Parada | Dónde está | Distancia media de lo visto | Lo que más ocupa el cuadro | ¿La cubre la prueba de hoy? |
|---|---|---|---|---|
| ciudad | aire, sobre el recinto | 700 m (90 %: hasta 1.8 km) | isla, casas, lago, recinto | parte (centro) |
| recinto | aire, poniente | 300 m | recinto 47 %, lago, casas | sí |
| templo | aire, suroeste | 210 m | recinto, Templo Mayor | sí |
| entrada | a pie, entrada poniente | 14 m | calzada de Tlacopan 35 %, coatepantli, Ehécatl | sí (borde) |
| frente | 33 m, frente al templo | 135 m | Templo Mayor y su escalinata | sí |
| palacio | aire, sur | 220 m | palacio de Moctezuma 42 %, calzada de Iztapalapa | no |
| iztapalapa | 19 m, sur de la isla | 77 m | isla, calzada de Iztapalapa, casas, palacio | no |
| calzada | 1.4 km al poniente | 48 m (lago hasta 8.7 km) | lago 31 %, calzada de Tlacopan, casas | no |
| acueducto | 590 m al poniente | 30 m | isla, calzada, acueducto | no |
| chinampas | 840 m al oriente | 93 m | lago 35 %, chinampas del oriente | no |
| lago | 1.1 km al oriente | 26 m | lago 54 %, cielo 44 % | no |

Resumen: 5 de 11 paradas caen en lo que la prueba ya cubre; las otras 6 están hasta a 1.4 km. Los vuelos entre ellas
cruzan la ciudad completa: de acueducto a chinampas son 1.4 km de poniente a oriente.

### Cómo agregar la ciudad con poco detalle en lo lejano

Se reparte en **mosaicos de 500 × 500 m**, cada uno con tres niveles, y se carga lo que la cámara va a ver en el
siguiente vuelo:

| Nivel | Cuándo | Qué lleva | Presupuesto |
|---|---|---|---|
| **Cerca** (< 300 m de la cámara) | paradas y vuelo bajo | la maqueta como hoy, sin gente ni objetos sueltos (van pintados), caras encimadas y ocultas fuera (lo de la prueba) | ≤ 60 000 triángulos por mosaico |
| **Medio** (300 m a 1.5 km) | vuelos | cada manzana es **una caja** con el techo y las bardas horneados en la textura; las chinampas, un plano con los surcos pintados; los templos, su pirámide sin peldaños | ≤ 4 000 por mosaico |
| **Lejos** (> 1.5 km) | horizonte | el suelo de la isla en un solo plano pintado, con la silueta de los templos grandes; lago, calzadas y albarradón como planos y cintas | ≤ 5 000 en total (antes 1 000; revisión de A, D5) |

- **Iztapalapa, la calzada y el acueducto:** son cintas largas. Cerca de la parada llevan su forma (pretiles, puentes,
  caños); fuera de ella, una cinta texturizada.
- **El lago:** un plano grande con textura pintada que se repite, más una franja de orilla. Sobre él, las canoas lejanas
  van como recortes planos que siempre miran a la cámara.
- **El fondo:** los volcanes y la sierra no están en la maqueta (no hay relieve). Van como un **cilindro pintado**
  alrededor, lo que pide una pintura nueva (lista, abajo).
- Se generaría con un `fuentes/mosaicos.py` en Blender, el mismo camino que `hornear.py`: recortar, simplificar por
  nivel, proyectar y hornear, y `armar.mjs` por mosaico.

## b) Una sola paleta: la aérea manda

1. **Pintura maestra: `aerea`.** Es la que más ciudad ve: el 90 % de lo que ve está a menos de 1.8 km.
2. **Igualar antes de hornear, en el espacio de la textura.** Cada pintada se proyecta primero sobre el atlas, igual que
   hoy. Donde coincide con la maestra (los mismos puntos de textura pintados por las dos), se ajusta una **tabla de
   color 3D (LUT de 17 × 17 × 17) en Lab**, por mínimos cuadrados, de esa pintada hacia la aérea. Luego se aplica la tabla
   a toda la pintada.
   - Un simple ajuste de media y varianza por canal en Lab es el plan B, si la tabla exagera en zonas con pocos puntos.
3. **Las que no tocan a la aérea** (calzada, lago, chinampas, acueducto) se igualan **en cadena**: contra la vecina ya
   igualada con la que más se encime. Para eso conviene que cada vista nueva se encime al menos 15 % con una ya
   igualada. La lista de abajo está pensada así.
4. **Uniones:** hoy se mezclan las dos mejores vistas cuando pesan parecido. Se agrega una **mezcla por bandas**
   (pirámide de Laplace en el atlas): el color se funde en una franja ancha y el detalle en una angosta. Así no queda
   una costura de tono ni el detalle se ve lavado.
5. **Lo que el color no arregla: las sombras.** Cada pintada trae su sol. Para las nuevas, el mismo texto en todas:
   «sol de mediodía, alto, sombras cortas hacia el norte». Para las 11 que ya hay, primero se prueba la tabla de color.
   Si las sombras cruzadas se notan al volar, se vuelven a pintar con la maestra como referencia (opción D, abajo).
6. **Revisión automática:** después de hornear, medir la diferencia de color (ΔE en Lab) a ambos lados de cada unión.
   Meta: ΔE medio < 4. La prueba falla si una unión pasa de 8.

## c) El recorrido

- **11 paradas = 11 cámaras en la misma escena.** Son las de `datos.json → viaje` (posición, mira y lente), sin
  cambios. Llegar a una parada en 3D se ve como su pintada de hoy, porque la pintada se proyectó desde esa misma cámara.
- **Vuelos suaves, sin cortes:**
  - curva Catmull-Rom entre cámaras, con un arco de altura proporcional a la distancia (de calzada a acueducto, 840 m,
    sube a unos 150 m);
  - lente y mira interpoladas;
  - duración de 2.5 s + 1 s por cada 300 m, con aceleración y frenado suaves;
  - el recorrido de hoy de la prueba ya usa Catmull-Rom.
- **Etiquetas pegadas a los edificios:**
  - salen de los puntos 3D que ya tiene `datos.json`;
  - se dibujan como texto HTML que sigue al punto cada cuadro;
  - se esconden con un fundido cuando algo las tapa (un rayo contra la malla de nivel medio, cada 100 ms, no cada
    cuadro);
  - solo se muestran las de la parada actual, y en el vuelo se apagan.
- **Reducir movimiento:** sin vuelo; fundido de 400 ms entre paradas. **Modo clase:** las paradas son los pasos (flechas,
  Av Pág, etc.), igual que hoy.
- **Libre:** en cada parada se puede girar un poco alrededor (±25°) y volver. No es órbita libre: lo que no está pintado
  no se enseña.
- **Sin WebGL o con un aparato muy débil:** se queda la página de fotos (respaldo). Se decide al cargar, con
  `kit/calidad.js`.

## d) Rendimiento

| Medida (17 dic, 11:00; recinto de la prueba: 8 930 triángulos, dos texturas de 4096) | fps de media | 1 % más lento |
|---|---|---|
| PC con tarjeta (RTX 3060 Ti), 1920 × 1080 | 180 | 175 |
| PC con tarjeta, pantalla de cel 390 × 844 a 2×, CPU frenada ×4 | 164 | — |
| **Sin tarjeta** (SwiftShader, todo en CPU), cel a 2× y CPU ×4 | **5** | 0.6 |
| Sin tarjeta, cel a 1× | 15 | 9 |

- **No se midió en un cel de verdad.** SwiftShader es el peor caso, no un cel: cualquier cel con GPU queda en medio.
- Para medirlo: abrir `prueba-3d/?medir` en el cel de Gato (con la PC sirviendo la carpeta en la red de la casa). La
  página da los fps en pantalla a los 20 s.
- **Lo que más pesa en un cel no son los triángulos, son las texturas.** Dos de 4096 × 4096 sin comprimir ocupan unos
  170 MB de memoria de video, con sus mipmaps. Un cel de gama media puede cerrar la pestaña.

**Plan para 30 fps en un cel normal** (gama media, tipo Adreno 610 o Mali-G52):
1. Texturas en **KTX2 (Basis)**, de 2048 por mosaico: cuatro a seis veces menos memoria, y se quedan comprimidas en la
   GPU.
2. Resolución del lienzo topada a 1.5× (1× en «ligera»), con `kit/calidad.js`, que baja solo si caen los cuadros.
3. Visibles a la vez: como máximo 150 000 triángulos y 30 llamadas de dibujo (un material por mosaico y nivel).
4. Sin sombras ni luces en tiempo real: todo viene horneado en la pintura. Un sombreador sin luz, como hoy.
5. Cargar los mosaicos del siguiente vuelo durante la parada actual, y soltar los que quedan lejos.
6. Prueba: la suite mide en PC con la GPU y con SwiftShader a 1×. Meta con SwiftShader a 1×: 20 fps o más, porque si
   aguanta eso, un cel con GPU pasa de 30.

**Modo proyector:** 1920 × 1080 a 1×, nivel «alta», etiquetas y textos con la escala del modo clase. En la PC del salón,
aun sin tarjeta dedicada, la meta es 30 fps. Hay que medirlo en una laptop con gráficos integrados antes de prometerlo.

## e) Vistas a pintar y su costo (Higgsfield, 2k = 1.75 créditos)

**No se pinta nada sin la aprobación de Gato.** Cada vista lleva su render de maqueta (color, guía, bordes, máscara y
profundidad), como las de hoy. Las del recinto ya están en `referencias/nuevas/`; las demás se renderizan en 20 s con
`maqueta.py --extra`.

| # | Vista | Para qué | Créditos |
|---|---|---|---|
| 1–5 | Recinto: `n1-nororiente-110`, `n2-norte-110`, `n3-suroriente-110`, `n4-norponiente-110`, `n5-sur-40` (ya listas para pintar) | caras norte y oriente del recinto: el sin pintar baja de 11.8 % a 5.3 % | 8.75 |
| 6 | Ciudad poniente desde lo alto (≈ 300 m, mirando al poniente desde el recinto) | vuelos hacia calzada y acueducto | 1.75 |
| 7 | Ciudad oriente desde lo alto (≈ 300 m, mirando al oriente) | vuelo de acueducto a chinampas, hacia el lago | 1.75 |
| 8 | Sur de la isla desde lo alto (palacio y calzada de Iztapalapa) | vuelos palacio → Iztapalapa → calzada | 1.75 |
| 9 | Calzada de Tlacopan a media altura, de la isla hacia el poniente | se encima con la parada «calzada» y con la 6 (cadena de color) | 1.75 |
| 10 | Chinampas del oriente a media altura, hacia el lago | se encima con «chinampas» y «lago» (cadena de color) | 1.75 |
| 11 | Horizonte: sierra y volcanes alrededor del lago (panorama para el cilindro del fondo) | fondo de todos los vuelos | 1.75 |
| | **Base: 11 vistas** | | **19.25** |
| | Margen para repetir las que salgan mal (×1.5) | | ≈ 29 |
| D | (Opcional) Volver a pintar las 11 paradas de hoy con la aérea como referencia de estilo | solo si la tabla de color no basta (sombras cruzadas) | 19.25 |

- **Orden sugerido:** primero la 1 y la 11, y se prueban la cadena de color y el horizonte. Luego 6 a 10. Al final, de
  la 2 a la 5.
- **Antes de gastar en la D:** se prueba la tabla de color con las 11 pintadas que ya hay. No cuesta créditos.

## Orden de trabajo (si Gato aprueba)

1. **Sin créditos:**
   - mosaicos y niveles con la maqueta gris;
   - la tabla de color sobre las pintadas de hoy;
   - vuelos y etiquetas 3D;
   - medida en el cel de Gato.

   Así se ve si el recorrido funciona antes de pintar.
2. Pintar la 1 y la 11, hornear y revisar uniones (ΔE).
3. Pintar de la 6 a la 10, y luego de la 2 a la 5.
4. La página 3D sustituye a la de fotos solo cuando pase la suite. La de fotos queda como respaldo y para aparatos sin
   WebGL.
