# Mechero deluxe · medidas contra la referencia

Referencia de forma y medidas: el mechero Humboldt H-5835 (tubo recto, solo regulador de aire, gas LP; fuentes F0 y F0b
de `plantilla/modelos/mechero/datos.json`). Solo forma, medidas, partes y uso; la marca del modelo es **Amoxtli**.

Medidas en mm. «Dato»: leído en la ficha del fabricante. «Fragmento»: visto en el resumen del buscador, sin poder abrir la
página. «Estimado»: elegido para el modelo.

| Parte | Referencia | Modelo | Qué pasa |
|---|---|---|---|
| Alto total | 137 (dato F0) | 137 | Igual |
| Tubo | aluminio, Ø 11 exterior (dato F0) | Ø 11, gris aluminio | Igual. El de la página mide 12.5 |
| Interior del tubo | sin publicar | Ø 9 | Estimado |
| Base | zinc fundido niquelado (dato F0); Ø sin publicar | niquelada, **Ø 85 · verificar** | Del equivalente Eisco CH0088ELP: gas LP, regulador giratorio, tubo de 11 y alto de 140 (fragmento). El Labotronics LB-13BN, un poco mayor (alto de 165, tubo de 13), da 87 (leído). La página usa 90 |
| Entrada de gas | oliva estriada de 5/16" = 7.9 (dato F0) | Ø 7.9, 4 estrías | Igual |
| Regulador de aire | collarín giratorio | manga de 20 con dos ventanas; gira 90° | Medidas estimadas (G1: «unos 2 cm», aberturas opuestas) |
| Orificios de aire del tubo | dos o más, opuestos | dos ventanas reales; por ellas se ve la esprea | Igual. En la página están pintados |
| Esprea | boquilla con orificio de 1/64" (G1) | latón, orificio Ø 1 | Más grande que el real (0.4) para que se vea |
| Válvula de aguja | no lleva | no lleva | Igual: el gas se abre en la llave de la mesa |
| Marca | la del fabricante | «amoxtli» en el domo | Cambia: marca propia |

**Pendiente:** el Ø 85 de la base queda en **«verificar»**: solo se vio en el resumen del buscador; el sitio de Eisco rechazó la lectura tres veces (429). Se
confirma abriendo a mano <https://www.eiscolabs.com/products/ch0088elp>.

## En la mesa

La manguera de látex con sus dos abrazaderas, la llave del gas y la caja de cerillos con un cerillo, como en la página.
La grieta de la manguera es un nodo aparte (`mechero_manguera_grieta`): se muestra solo en ese caso.

## Lo que se lee

«GAS LP» en la base y «CERILLOS» en la caja son de uso y van en los tres niveles. «GAS LP» y la marca van envueltos en el
cono del domo: planos, sus puntas quedaban 0.3 mm en el aire.

## Lo que se mueve

Mismos 14 nodos `mechero_*` y mismos pivotes que `mechero.glb`, que no cambia (exportado antes y después: idéntico).
Extras nuevos: `cv_giro_max` (π/2) en `mechero_collarin` y en `mechero_llave_palanca`.

| Pieza | 0° (así va en el `.glb`) | 90° |
|---|---|---|
| Collarín | aire cerrado: flama amarilla | ventanas alineadas: flama azul |
| Palanca | cruzada: gas cerrado | en línea con la salida: abierto |

## Colores

| Parte | Material | Color |
|---|---|---|
| Base, llave de la mesa | `zinc_niquelado` | `D6D2C8`, metal en bandas neutras |
| Oliva, abrazaderas | `acero_neutro` | `9B9B98`, bandas del acero |
| Tubo | `aluminio_tubo` | `CBCCCA`, tono pintado parejo |
| Collarín y sus dos anillos | `collarin_niquelado`, `collarin_moleteado` | `B9B8B3`, tono pintado parejo |
| Flamas | `flama_*` | color parejo con `cv_opacidad` |

Tubo y collarín no llevan bandas: las bandas salen de la altura del reflejo, que en un cilindro vertical es la misma en
toda la pieza, y quedaban de un solo gris.

## Niveles

| Nivel | Triángulos | Peso (`.glb`) | Qué cambia |
|---|---|---|---|
| ligera | 24.1 k | 128 272 B | menos lados al tornear |
| alta | 33.5 k | 163 284 B | lados de siempre |
| deluxe | 43.1 k | 195 204 B | más lados al tornear |

Los tres en 14 bits de posición y 10 de normales (con 8, los bordes de las bandas del níquel salían escalonados), dentro de los topes generales (170, 250 y 600 KB).

Hojas: [deluxe, 18 cuadros](mechero-deluxe-hoja.webp) y los tres niveles lado a lado ([1](mechero-niveles-hoja-1.webp),
[2](mechero-niveles-hoja-2.webp)). Los diez últimos renglones salen del `.glb`: a simple vista son iguales a los del
`.blend`, y «GAS LP», «amoxtli» y «CERILLOS» se leen en los tres. Falta verlo en la página.
