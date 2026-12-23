# Estereoscopio · ficha pública y lista de partes

Estereoscopio binocular escolar de 20× y 40×. Referencia de forma, medidas y partes: Velab VE-S1. La marca del modelo es
**Amoxtli**. Hoy hay **ligera** y **alta**; el esqueleto es el definitivo y `estereoscopio.py` ya arma con él el deluxe.

Fuentes (leídas el 22 dic 2026):

- **F1** · [ficha técnica Velab VE-S1](https://cdn.shopify.com/s/files/1/1078/9944/files/VE-S1_MX_1.pdf)
- **F2** · [ficha VelaQuin VE-S1](https://cdn.shopify.com/s/files/1/1183/7304/files/VE-S1-Velaquin.pdf)
- **F3** · [estereoscopio 20/40× de Home Science Tools](https://www.homesciencetools.com/product/hst-stereo-microscope-dual-power-20-40x/), otra marca

Medidas en mm. «Dato»: leído en F1 o F2. «Verificar»: tomado de otra marca o sin fuente. «Estimado»: elegido para el modelo.

## Medidas contra la referencia

| Parte | Referencia | Modelo | Nivel |
|---|---|---|---|
| Tamaño | base 160 × altura 270 × profundidad 200 (F1, F2) | base 160 × 200; 264 de alto. Las gomas de los oculares salen 20 al frente | dato |
| Cabeza | binocular a 45° | 45° | dato |
| Entre ojos | 55 a 75 | 55 en reposo; cada tubo gira 8.5° para llegar a 75 | dato |
| Oculares | WF 10×/20 con prisionero y goma protectora; dioptría en uno | igual; la dioptría, en el izquierdo | dato |
| Dioptría | ± 5 (F3) | escala de cinco rayas | **verificar** |
| Objetivos | 2× y 4× seleccionables, con anillo antiderrapante y tapa | torreta cónica negra con dos pares de lentes | dato |
| Giro de la torreta | la ficha no lo dice | 90°, igual en la página y en los tres niveles: los pares están a 90° y la etiqueta coincide con el par que queda sobre la muestra | **verificar** |
| Platina | dos placas de Ø 60: cristal opaco, y blanca por un lado y negra por el otro; par de pinzas | dos placas de Ø 60 × 2.6 | dato; grosor estimado |
| Enfoque | macrométrico antiderrapante | dos perillas de Ø 36 con cremallera | dato; Ø estimado |
| Altura por vuelta | la ficha no lo dice | 18 | **verificar** |
| Distancia de trabajo | la ficha no lo dice; 55 en F3 | 55.4 | **verificar** |
| Luz | LED de arriba y de abajo, con interruptores separados | igual; la de abajo, en un pozo bajo la platina. Blanco neutro: la ficha dice LED, no el tono | dato; color **verificar** |
| Corriente | 3 pilas AA y adaptador | tapa de pilas y entrada del adaptador, atrás | dato; lugar estimado |
| Columna | la ficha no da medidas | Ø 22, 264 de alto | estimado |

### Lo que se queda distinto a propósito

La página y sus textos dependen de estos puntos. Cambiarlos es decisión de Gato, junto con A.

- **Columna redonda.** El VE-S1 tiene un brazo fijo de fundición. El de la página lleva columna cromada y un bloque que sube por
  ella, y así lo explica en «Conocer».
- **Interruptores al frente.** En el VE-S1 van arriba de la base, junto al brazo.
- **Luz de arriba al frente.** En el VE-S1 va atrás de la torreta. Aquí chocaría con el bloque de enfoque al subir la cabeza.
- **Tubos que giran sobre un eje vertical.** Es el giro que calcula la página.

## Lista de partes (esqueleto final)

Los 20 nodos de `estereoscopio.glb` (el de la página), con el mismo padre, pivote y giro. Los nuevos llevan ★.

| Nodo (`estereo_…`) | Cuelga de | Se mueve |
|---|---|---|
| `base` | la raíz | no |
| `platina` | `base` | se levanta y se voltea; abajo es negra |
| `luz_abajo` | `base` | no; prende |
| `pinza_izq`, `pinza_der` | `base` | giran en su poste |
| `interruptor_arriba`, `interruptor_abajo` | `base` | entran 1.2 mm |
| `columna` | `base` | no |
| `soporte` | `columna` | sube por la columna al aflojar su tornillo |
| `tornillo_columna` ★ | `soporte` | gira; aprieta el bloque, por atrás |
| `perilla_izq`, `perilla_der` | `soporte` | giran; `cv_avance_por_vuelta` 0.018 m |
| `cabezal` | `soporte` | sube 24.6 y baja 25.4 mm (`cv_recorrido_alto`, `cv_recorrido_bajo`) |
| `tornillo_cabezal` ★ | `cabezal` | gira; aprieta la cabeza en el anillo |
| `luz_arriba` | `cabezal` | no; prende |
| `cabeza` | `cabezal` | no |
| `selector` | `cabeza` | gira +90° de 2× a 4× (`cv_giro_4x`) |
| `tubo_izq`, `tubo_der` | `cabeza` | giran 8.5° (`cv_giro_max`) |
| `prisionero_izq`, `prisionero_der` ★ | su tubo | giran; detienen el ocular |
| `ocular_izq`, `ocular_der` | su tubo | se sacan |
| `copa_izq`, `copa_der` ★ | su ocular | goma; se dobla para usar lentes |
| `anillo_dioptrias` | `ocular_izq` | gira ± 150° (`cv_giro_max`) |
| `placa_cristal` ★ | la raíz | en la mesa; se cambia por la platina |
| `tapa_objetivos` ★ | la raíz | en la mesa; cubre la torreta al guardar |
| `funda` ★ | la raíz | `funda_puesta` o `funda_doblada` (`cv_puesta`, `cv_quitada`), como en el microscopio |

Los nodos nuevos que giran traen su eje en +Y local. No se modelaron la llave de ajuste, el adaptador ni el kit de limpieza.

## Lo que se lee

«WF10X/20», «2X», «4X», «20X · 40X», «LUZ ARRIBA», «LUZ ABAJO», los signos de la dioptría, «I» y «O» de las teclas y
«amoxtli» van en los dos niveles.

## Niveles

| Nivel | Triángulos | Peso (`.glb`) | Qué cambia |
|---|---|---|---|
| ligera | 23 768 | 173 988 B | la mitad de lados al tornear (nunca menos de 16; los tornillos, 10) y esquinas con menos cortes. De muy cerca se notan los lados de algunos aros |
| alta | 37 456 | 234 772 B | lados de siempre |
| deluxe | — | — | por hacer |

Posiciones en 14 bits y normales en 8, como el microscopio, con el que comparte materiales. Los letreros y las costillas
antiderrapantes son iguales en ligera y alta. La ligera queda a 92 bytes del límite (170 KB): cualquier detalle nuevo obliga a quitar otro.

Hojas: [alta, 19 cuadros](estereoscopio-alta-hoja.webp) y los dos niveles lado a lado ([1](estereoscopio-niveles-hoja-1.webp),
[2](estereoscopio-niveles-hoja-2.webp)). Los diez últimos renglones salen del `.glb`.
