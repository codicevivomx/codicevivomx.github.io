# Microscopio deluxe · medidas contra la referencia

Referencia de forma y medidas: un monocular educativo vendido en México (ficha técnica pública,
modelo VE-M5). Solo forma, medidas y partes; el modelo lleva la marca Amoxtli, nunca la de la
referencia.

Medidas del modelo leídas de `plantilla/modelos/microscopio/microscopio-deluxe.glb` (mm).

| Parte | Referencia | Modelo | Qué pasa |
|---|---|---|---|
| Alto total | 350 | 338 (base −3.5 → ocular 334.6) | Se queda (−3 %) |
| Ancho de la base | 147 | 132.5 | Se queda (−10 %) |
| Fondo total | 224 | ≈210 (ocular → brazo) | Se queda (−6 %) |
| Cabeza monocular | inclinada 45°, gira 360° | 45° (eje del ocular 0, −0.707, 0.707) | Igual; el giro no se anima |
| Ocular | WF 10×/18 mm | 10× grabado | Igual |
| Revólver | cuádruple con tope | cuádruple, 4 posiciones con tope en la página | Igual |
| Objetivos | 4×, 10×, 40×, 100× aceite; 40× y 100× retráctiles | los cuatro, con anillo de color, moleteado y grabado; lente frontal como disco centrado de su radio real; 40× y 100× con punta retráctil (nodo propio, aristas duras) y resorte | Cambia: se agrega la punta retráctil |
| Platina | doble placa 130 × 130, X-Y coaxial, vernier, escala mm, pinzas | 130 × 141.8 con escalas en mm (X en la barra del carro, Y en el riel), vernier X grabado en la platina y vernier Y en una lengüeta del carro, pegado a las rayas de la escala y con los números libres al lado (10 divisiones en 9 mm, lectura 0.1 mm), pinzas y tope de altura | Cambia: se agrega el vernier; el tamaño se queda (el fondo extra lo da el carro) |
| Condensador | Abbe A.N. 1.25 con tornillo elevador | Ø33.6, cuerpo con anillos y lente arriba; tornillo elevador moleteado como nodo propio (`micro_condensador_tornillo`, gira en su eje; recorrido 15 mm hacia abajo en `cv_recorrido_*`) | Cambia: antes era un bloque liso |
| Diafragma | iris con portafiltros | iris de 8 laminillas (morph «cerrado») y palanquita; portafiltros con filtro azul que abre hacia atrás en su perno (`micro_portafiltros`, +1.6 rad) | Cambia: antes era un dibujo plano |
| Enfoque | coaxial macro/micro con ajuste de tensión | macro Ø45 y micro Ø26 coaxiales, moleteados; anillo de tensión moleteado a la izquierda (`cv_tension` en el macro: 0 suelto, 1 duro) | Igual |
| Iluminación | LED de intensidad variable | foco LED bajo lente de vidrio con anillo portafiltros | Cambia: antes era un disco plano |
| Laminilla | (accesorio: 5 preparaciones) | 75 × 25 × 1, cubreobjetos 22 × 22, extremo esmerilado con etiqueta a lápiz («Cebolla · lugol» o «Mejilla · azul de metileno», se ve solo la de la práctica), agua bajo el cubreobjetos casi invisible; empieza guardada en una caja de 5 en la mesa | Cambia: antes era una placa gris |
| Aceite de inmersión | (accesorio) | frasco gotero de 30 mL ámbar; tapa de rosca y gotero (goma y pipeta de vidrio hueca con aceite en la punta) como nodos propios para desenroscar y sacar; un solo brillo | Nuevo |
| Papel seda | (accesorio de limpieza) | librito de 100 × 60 mm en la mesa | Nuevo |
| Funda | funda de plástico contra el polvo | bolsa lechosa con pliegues; quitada, un bulto de plástico doblado en la mesa (orilla blanda, grosor disparejo, lomo de un doblez) | Nuevo (decisión de Gato) |
| Pila y cable | 3 AA y enrolla-cable atrás | cable atrás, apoyado en la mesa, que acaba en una clavija de dos patas | Se queda sin pilas |

## Lo que se queda distinto a propósito

- **Proporciones generales (alto, ancho, fondo, platina):** la diferencia es de 3 a 10 %. Cambiarlas
  movería los pivotes de los 26 nodos `micro_*` (perillas en x ±0.0645 / 0.0672, platina, revólver)
  de los que dependen las zonas de tacto, la cámara y las capturas aprobadas. No se nota a la vista.
- **Giro de 360° de la cabeza y pilas:** el guion no los usa.
- **Marca:** Amoxtli en el frente de la base; nada de la referencia.
- **Números de la escala Y:** la ficha solo pide «vernier, escala mm»; no dice hacia dónde se leen. En el modelo se
  leen a lo largo del riel (de 50 atrás a 20 al frente), como venían del modelo de detalle.
- **Tornillos de la cabeza:** en la orilla de atrás, uno arriba del otro (a la misma altura se leían como ojos).

## Nodos nuevos (además de los 26 `micro_*`, que no cambian)

| Nodo | Hijo de | Para qué |
|---|---|---|
| `micro_objetivo_40x_punta`, `micro_objetivo_100x_punta` | su objetivo | la punta se hunde 1.5 mm en +Y local al tocar la laminilla |
| `micro_objetivo_40x_resorte`, `micro_objetivo_100x_resorte` | su objetivo | se aplasta escalando su Y local |
| `micro_iris` | `micro_condensador` | morph «cerrado» (0 abierto, 1 cerrado) |
| `micro_portafiltros` | `micro_condensador` | abre girando en Y local (+1.6 rad) |
| `micro_condensador_tornillo` | `micro_condensador` | gira en su Y local; `cv_recorrido_alto` 0, `cv_recorrido_bajo` −0.015 m, `cv_avance_por_vuelta` 0.0025 m |
| `micro_aceite` | `microscopio` | el frasco en la mesa, adelante a la izquierda |
| `micro_aceite_tapa`, `micro_aceite_gotero` | `micro_aceite` | origen en el eje: la tapa se desenrosca (giro en Y y sube) y el gotero sale hacia arriba |
| `micro_caja_laminillas` | `microscopio` | estuche de 5 en la mesa, de donde sale la laminilla. Al empezar la laminilla está guardada en la ranura de en medio (malla `caja_laminilla_guardada`, nombrada en `cv_guardada`); cuando sale, esa malla se esconde y aparece `micro_laminilla` en la platina |
| `micro_laminilla_vidrio`, `_esmerilado`, `_agua`, `_lapiz`, `_cebolla`, `_mejilla`, `_mejilla_puntos` | `micro_laminilla` | capas de la laminilla, cada una con su malla en z = 0 y la altura en el nodo (ver «Capas delgadas»); no se tocan solas, se mueven con la laminilla |
| `micro_papel_seda` | `microscopio` | librito para limpiar el 100× al terminar |
| `micro_funda` | `microscopio` | funda puesta al empezar y doblada en la mesa al quitarla (`funda_puesta`, `funda_doblada`) |

La clavija del cable es una malla más de `micro_base` (no es nodo: no se mueve).

El frasco, la caja, el papel y la funda doblada están puestos donde no tapan nada del microscopio en frente, lado ni 3/4
(buscado proyectando las tres vistas).

## Niveles (ligera, alta, deluxe)

Los tres salen de `armar-deluxe.py` con el mismo esqueleto (`NIVEL=…`, `exportar-niveles.sh`; `npm run revisar:niveles`
los compara). Las medidas de esta ficha valen para los tres: cambian los lados del torneado, el moleteado y las letras
en relieve, no la forma.

| Nivel | Triángulos | Tamaño | Qué le falta respecto al deluxe |
|---|---|---|---|
| ligera | 25.0 k | 194 372 B | relieve del moleteado (queda su material, `*_moleteado`) y letras de adorno (índice y mL del aceite, «para lentes · 50 hojas»); torneado a ⅓; mallas grandes simplificadas (no la laminilla, el carro, el cromo ni el revólver). Sí lleva las letras de uso: aumento, apertura, 160/0.17 y Oil de los objetivos, «10×» y WF10×/18 del ocular, «Amoxtli», la etiqueta a lápiz, «ACEITE DE INMERSIÓN» y «PAPEL SEDA» |
| alta | 49.5 k | 285 124 B | relieve del moleteado (queda su material); torneado a 0.42 |
| deluxe | 135.8 k | 543 612 B | — |

Hoja de los tres lado a lado: `microscopio-niveles-hoja-1.webp` y `-2.webp`; sus dos últimas filas (cebolla y vernier X)
están dibujadas desde los `.glb` comprimidos, no desde el `.blend`. Desde el 22 dic son todos los cuadros con texto o
escala: frente (marca), los cuatro objetivos, ocular, etiqueta, vernier X y Y, y la cebolla.

## De 12 a 14 bits en ligera y alta (21 dic)

En las filas `.glb` de la hoja los cuatro objetivos salían con el cromo roto. Probado en el 10× de alta, un cambio a la vez:

| Lo que se veía | Causa | Prueba |
|---|---|---|
| Cromo hecho pedazos | `importar-glb.py`: soldaba vértices y las normales de Blender, codificadas según las caras vecinas, salían otras. No estaba en el paquete | el mismo `.glb` sin soldar sale limpio |
| Astillas en el cono, «150/0.17», rayas disparejas del vernier | posiciones a 12 bits | siguen con normales de 6, 8 y 10; con 13 aún hay rayas disparejas; con 14 desaparecen |
| Bandas chuecas en los cilindros | normales a 6 bits | con 8 se enderezan; 10 se ve igual que 8 |
| Laminilla sin su reflejo | la escala de cuantización cambiaba las coordenadas del objeto en la hoja | el importador la pasa a la malla |
| Orilla del revólver en zigzag (ligera) | al reducir la malla se torcían las caras del moleteado | sin reducir el revólver ya no sale; +2.4 KB |
| Marco verde sobre la etiqueta «Cebolla lugol» en deluxe `.glb` | la franja del canto iba 3 µm arriba del vidrio en la misma malla y al cuantizar subía 33 µm, encima del esmerilado (en ligera y alta redondeaba igual por suerte) | franja al ras del vidrio: desaparece; ligera y alta quedan byte a byte iguales |
| Orilla verde en la etiqueta «Cebolla lugol», solo en las filas del `.blend` | dibujo de la hoja con capas a 5 µm; no está en el paquete | con 7 µm más, solo en la hoja, desaparece |

Queda una diferencia: alguna cara suelta de la orilla moleteada del revólver cambia de gris a blanco entre `.blend` y
`.glb`. Es plana y su reflejo cae justo en el límite de dos bandas; con 15 y 16 bits (+6 a 18 KB) también cambia.
La página la pinta igual (saca la normal de la posición), y cambia sola al mover la cámara.

Ligera y alta van ya en 14 y 8 bits, como el deluxe. Topes del coordinador, solo para el microscopio: 190 KB en ligera y
280 KB en alta. Alta se pasaba (287 KB) y el torneado baja de 0.47 a 0.42; lado a lado no se distingue. La balanza ya
iba en 14 y 8: en sus paquetes no había nada que arreglar.

## Capas delgadas y cuantización (22 dic)

(Medido con 12 bits en ligera y alta; desde el 21 dic, segunda entrega, los tres niveles tienen el paso del deluxe.)

gltfpack cuantiza las posiciones en una sola cuadrícula para toda la escena (0.53 m de alto con cable y funda). Paso
real (escala del nodo de cada malla en el `.glb`):

| Nivel | Bits de posición | Paso |
|---|---|---|
| ligera | 12 | 0.130 mm |
| alta | 12 | 0.130 mm |
| deluxe | 14 | 0.033 mm |

Vidrio (1.2 mm), esmerilado (1.205), agua (1.19), muestras (1.2035–1.2075) y lápiz (1.207) estaban a 2–15 µm: menos de
un paso en los tres niveles, y en el `.glb` las nueve caras quedaban en el mismo plano (medido: todas a 1223.7 µm en
ligera). Arreglo: cada capa en su nodo hijo de `micro_laminilla` con la malla en su z = 0 local; todas redondean igual y
la altura va en la traslación del nodo, que no se cuantiza. Medido en los tres `.glb`: vidrio, +5 µm esmerilado,
+10 agua, +15 lápiz, +20 muestras, +30 puntos de la mejilla, exactos (solo se corre todo junto hasta 54 µm). Las rayas
de los vernier (X a 0.03 mm de la placa, Y a 0.01 de su lengüeta) suben 1.25 pasos según el nivel (0.163 mm en ligera y
alta, 0.041 en deluxe): dos alturas a un paso o más nunca caen en el mismo escalón. Desde arriba no se nota.

## Cebolla tostada en vez de ámbar: causa (22 dic)

No era la luz de la laminilla. Prueba: el mismo cuadro con el script de la hoja de ae85ac2 (LED liso) y con el de hoy
(luz suave), sobre el mismo `.blend`: los dos tostados. Con el `.blend` de ae85ac2, ámbar; con el de hoy sin la capa
de agua, ámbar otra vez. Causa: el agua bajo el cubreobjetos (21 dic) iba en la misma malla que la muestra; Eevee (y
three.js) dibujan una malla por materiales en orden, sin ordenar por profundidad, y el agua, material 8, se pintaba
después de la cebolla, material 3: la deslavaba aunque estuviera 15 µm abajo. Con cada capa en su nodo se dibujan de
abajo arriba: el lugol vuelve al ámbar (yodo-almidón) en la vista de mesa, con el agua puesta.

## Letras de uso, pintura sobre superficie y mesa (22 dic, revisión del 21 dic)

- **Ligera pierde lo que se ve, nunca lo que se hace:** las letras de uso van en los tres niveles (aumento, apertura,
  160/0.17 y Oil de los objetivos; «10×» y WF10×/18 del ocular; «Amoxtli»; etiqueta a lápiz). En ligera, sus curvas
  van en un tramo para caber en 170 KB. Se probaron como geometría y no como textura: la página pinta los materiales
  desde `cv_hex` y no lee mapas.
- **Toda pintura sobre una superficie de su misma malla** (`grabado*`: letras, escalas, rayas, marca) queda al menos a
  1.8 pasos de cuantización (0.24 mm en ligera y alta, 0.06 mm en deluxe; `alzar_grabados()` en el armador). Estaban a
  0.02–0.17 mm y en alta y ligera se hundían. Los vernier usan la misma separación.
- **La mesa está en z −3.5 mm**, donde se apoyan las patas de hule, el cable y la clavija. El frasco, la caja, el papel y
  la funda doblada estaban en z 0 (3.5 mm en el aire); ahora están en la mesa. En la hoja, las vistas completas
  llevan la mesa del color del papel: se ven las sombras de contacto (sin ella, la clavija se leía flotando).