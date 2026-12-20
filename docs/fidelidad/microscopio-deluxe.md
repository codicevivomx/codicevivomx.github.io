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
| Objetivos | 4×, 10×, 40×, 100× aceite; 40× y 100× retráctiles | los cuatro, con anillo de color, moleteado y grabado; 40× y 100× con punta retráctil y resorte | Cambia: se agrega la punta retráctil |
| Platina | doble placa 130 × 130, X-Y coaxial, vernier, escala mm, pinzas | 130 × 141.8 con escala y pinzas | Se queda (el fondo extra lo da el carro) |
| Condensador | Abbe A.N. 1.25 con tornillo elevador | Ø33.6, cuerpo con anillos, lente arriba y tornillo elevador | Cambia: antes era un bloque liso |
| Diafragma | iris con portafiltros | iris con laminillas que se cierran y palanquita | Cambia: antes era un dibujo plano |
| Enfoque | coaxial macro/micro con ajuste de tensión | macro Ø45 y micro Ø26 coaxiales, moleteados | Igual; la tensión no se modela |
| Iluminación | LED de intensidad variable | foco LED bajo lente de vidrio con anillo portafiltros | Cambia: antes era un disco plano |
| Laminilla | (accesorio: 5 preparaciones) | 75 × 25 × 1, cubreobjetos 22 × 22, extremo esmerilado, muestra teñida | Cambia: antes era una placa gris |
| Pila y cable | 3 AA y enrolla-cable atrás | cable atrás | Se queda sin pilas |

## Lo que se queda distinto a propósito

- **Proporciones generales (alto, ancho, fondo, platina):** la diferencia es de 3 a 10 %. Cambiarlas
  movería los pivotes de los 26 nodos `micro_*` (perillas en x ±0.0645 / 0.0672, platina, revólver)
  de los que dependen las zonas de tacto, la cámara y las capturas aprobadas. No se nota a la vista.
- **Giro de 360° de la cabeza, ajuste de tensión y pilas:** el guion no los usa.
- **Marca:** Amoxtli en el frente de la base; nada de la referencia.
