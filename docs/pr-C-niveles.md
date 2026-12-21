# C · microscopio ligera y alta · 22 dic 2026

Rama `piezas/microscopio-niveles` → `main`. La abre y la fusiona Gato. Sale de `piezas/deluxe-completo` (PR 1, con
main mezclado); cuando el PR 1 esté en main, aquí solo quedan los commits de este PR.

## Qué trae

**1. Arreglos de la revisión del coordinador (hoja del 21 dic):**

- **a. Cable:** apoyado en la mesa, acaba en una clavija de dos patas (antes terminaba en el aire).
- **b. Estado inicial:** con la funda puesta, la laminilla está guardada en su caja (ranura llena), no en la platina.
- **c. Funda doblada:** tres capas delgadas de plástico lechoso, de orilla blanda e irregular, con arrugas. Se movió
  a (270, −110) mm: de lado ya no queda bajo la base.
- **d. Frasco:** un solo brillo (arista dura en el hombro). La pipeta es de vidrio hueco, casi transparente, con
  aceite en la punta.
- **e. Vernier Y:** sus rayas tocan las de la escala y el «40» queda libre al lado (antes la placa iba encima de la
  orilla de los números). La ficha VE-M5 solo pide «vernier, escala mm»; no dice hacia dónde se leen los números. En
  el modelo se leen a lo largo del riel, de 50 atrás a 20 al frente.
- **f. Agua bajo el cubreobjetos:** llena el cuadro de 22 mm y casi no se ve. El círculo blanco era la lente del
  condensador vista por el agujero de la platina: en la hoja ahora se ilumina del centro hacia afuera, sin orilla dura.
- **g. Tornillos:** los dos de cada lado de la cabeza pasan a la orilla de atrás, uno arriba del otro (ya no parecen
  ojos). La ranura de los 6 tornillos del brazo se achicó para que no se salga de la cabeza.

**2. Ligera y alta del mismo esqueleto:** `armar-deluxe.py` con `NIVEL=ligera|alta|deluxe` (`exportar-niveles.sh`
saca los tres). Tienen los mismos 46 nodos `micro*` con el mismo padre, pivote y extras `cv_*`, incluidos los nuevos
(puntas, resortes, iris, portafiltros, tornillo del condensador, aceite con tapa y gotero, caja, papel, funda) y las
7 capas de la laminilla. La prueba `npm run revisar:niveles` compara los tres (nodos y extras de los materiales) y
truena si difieren o si uno se pasa de su presupuesto.

| Nivel | Triángulos | Tamaño | Tope (tlahcuilo §3) |
|---|---|---|---|
| ligera | 26.5 k | 168 096 B | 170 KB / 60 k |
| alta | 53.3 k | 248 436 B | 250 KB / 120 k |
| deluxe | 135.8 k | 544 548 B | 600 KB / 250 k |

Diferencias entre niveles: alta y ligera tornean con menos lados (½ y ⅓) y no llevan el moleteado en relieve. Ligera
tampoco lleva letras en relieve (salvo la etiqueta de la laminilla) y simplifica sus mallas grandes (Decimate 0.4). No
se simplifican el cromo de los objetivos, las letras y rayas grabadas, la laminilla, el carro ni el iris. Ligera y alta van con
`-vp 12 -vn 6` en gltfpack.

**2b. Capas a micras y cuantización (22 dic):** gltfpack cuantiza con una sola cuadrícula para toda la escena: paso
de 0.130 mm en ligera y alta (12 bits) y 0.033 mm en deluxe (14). Vidrio, esmerilado, agua, muestras y lápiz de la
laminilla (a 2–15 µm) quedaban en un solo plano en los tres `.glb`. Ahora cada capa va en su nodo
(`micro_laminilla_vidrio`, `_esmerilado`, `_agua`, `_lapiz`, `_cebolla`, `_mejilla`, `_mejilla_puntos`) con la malla
en z = 0: medido en los `.glb`, quedan a +5, +10, +15, +20 y +30 µm del vidrio, exactos. Las rayas de los vernier
suben 1.25 pasos sobre su superficie (0.163 mm en ligera y alta, 0.041 en deluxe).

**2c. Ligera sin los extras del deluxe:** con Decimate, el exportador tomaba los materiales de una copia evaluada que
no veía los extras cambiados por `armar-deluxe.py`: el `.glb` ligera salía con el LED crema (FFE9B0), el metal sin
bandas y sin grano. Arreglado, y `revisar:niveles` ya compara los extras de los materiales (con el `.glb` viejo
truena en 5). El carro ya no se simplifica en ligera: el bisel de la barra se doblaba sobre la escala X.

**3. Hoja de niveles:** `docs/fidelidad/microscopio-niveles-hoja-1.webp` y `-2.webp`. Son los 26 cuadros con ligera,
alta y deluxe lado a lado, a 720 px cada uno, en dos hojas porque una sola pasaría el límite del webp. Las dos últimas filas («Laminilla ·
cebolla» y «Vernier X») están dibujadas desde los `.glb` comprimidos de cada nivel (`importar-glb.py`), no desde el
`.blend`. La hoja deluxe
(`microscopio-deluxe-hoja.webp`) también quedó al día.

**4. Docs:** la ficha de fidelidad, la nota para A en `docs/carriles/C.md` y el aviso del manifiesto en
`docs/carriles/A.md`.

Los colores del cuerpo no cambian: los decide la hoja de look-dev de B.

## Hoja deluxe contra la del 21 dic, cuadro por cuadro

- **Frente, lado y 3/4:** cambian por la clavija, la funda doblada en su lugar nuevo y los tornillos de la cabeza.
- **Perillas del carro:** la ranura del tornillo ya no se sale.
- **Revólver, macro y micro, y etiqueta:** cambian poco. Al fondo se ven los tornillos del brazo movidos o con la
  ranura chica; en la etiqueta, el agua.
- **Aceite y frasco abierto:** un solo brillo; la pipeta se ve de vidrio con aceite.
- **Vernier Y:** la placa del vernier se movió junto a la escala.
- **Funda puesta:** la laminilla está en la caja y no en la platina; el rótulo es más corto.
- **Funda doblada:** el cuadro es nuevo.
- **Las dos laminillas:** llevan agua bajo el cubreobjetos y la luz suave; la cebolla, ámbar.

**Causa de la cebolla tostada (22 dic):** no era la luz. El agua iba en la misma malla que la muestra, y Eevee y
three.js pintan una malla material por material, sin ordenar por profundidad: el agua (material 8) se pintaba después
de la cebolla (material 3) y la deslavaba. Probado: hoja de ae85ac2 y de hoy sobre el mismo `.blend`, las dos tostadas;
`.blend` sin la capa de agua, ámbar. Con cada capa en su nodo se dibujan de abajo arriba y el lugol vuelve al ámbar.

El resto de los cuadros no cambia.

## Qué revisar (≈ 5 min, sin celular)

1. Hojas de niveles, fila por fila: ligera debe verse más simple, pero sin piezas rotas. Lo que más pierde ligera son
   el moleteado, las letras de los objetivos y el papel, y lo facetado de las perillas.
2. Cuadros «Funda puesta», «Funda doblada», «Vernier Y» y las dos laminillas en la columna deluxe.

## Lo que no se probó

- La página todavía no carga ligera ni alta: entran con el manifiesto de Tlahcuilo (A).
- Otros grabados del modelo de detalle (escalas, letras de los objetivos) están a centésimas de su superficie, en la
  misma malla; en la hoja desde `.glb` solo se revisaron la cebolla y el vernier X.
- Si la página junta las mallas de la laminilla en una (`juntar` de `demo.js`), se pierde el orden por nodo y el agua
  puede volver a pintarse encima de la muestra.
