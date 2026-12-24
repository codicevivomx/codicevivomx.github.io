# Separación deluxe · ficha pública y lista de partes

Siete piezas para filtrar y evaporar. La balanza, la probeta y el mechero de la práctica tienen su propio paquete. Solo se
copian forma, medidas, partes y uso; la marca del modelo es **Amoxtli**. Fuentes y citas: `datos.json` de cada pieza.

Medidas en mm. «Dato»: leído en la ficha del fabricante o distribuidor. «Verificar»: visto solo en el resumen del buscador, o
tomado de otra marca. «Estimado»: elegido para el modelo.

## Medidas contra la referencia

| Pieza | Referencia | Medidas | Nivel |
|---|---|---|---|
| Embudo | PYREX 6180-75, 60° | boca 75, tallo 75 × 8 | dato |
| | | alto 133 (la ficha dice 139; con 60°, boca y tallo de la ficha, la geometría da 133) | calculado |
| | | pared 1.8 | estimado |
| Papel filtro | círculo de 12.5 cm (Flinn AP8839) | Ø 125, doblado en cuatro: cono de 60°, 7 debajo del borde | dato |
| Soporte | Genesee 75-220 | base 160 × 230, varilla 600 × 11 | dato |
| | | grosor de la base 12 | estimado |
| Anillo | Fisher y United Scientific | interior 60, barra 7, a 110 de la varilla | **verificar** |
| Pinza del termómetro | sin ficha | dos dedos con punta de hule | estimado |
| Vaso | PYREX 1000-250 | Ø 68 × 90; rayas de 25 a 200 mL, cada 25; doble escala | dato |
| | | qué rayas llevan número y cómo va la segunda escala | estimado |
| Cápsula | Eisco CH0071C, 80 mL | Ø 80 × 30; con pico; sin esmalte en el asiento | dato |
| | | pared 2.5 (de otra marca) | **verificar** |
| Tripié | Eisco CH0645A | lado 120, alto 210 | dato |
| | | patas Ø 8, barra 13 | estimado |
| Tela de alambre | Eisco CH0525A | 125 × 125 con centro cerámico | dato |
| | | centro Ø 75 en el tripié (proporción de otra marca); Ø 80 en el soporte | estimado |
| Agitador | Eisco CH0754 | 200 × 6, puntas redondeadas | dato |
| Pinzas para crisol | Eisco CH0729B | 241 de largo, 83 de ancho cerradas, puntas estriadas de 23, arco de 25 | dato |
| | | abren 102 entre puntas (de la hermana de 8 in, CH0729A) | **verificar** |

Diferencia a propósito: el embudo PYREX 6180 es estriado por dentro; el modelo va liso, porque las estrías no cambian su uso
en la escuela.

## Lista de partes (esqueleto final)

Los mismos nodos, padres y pivotes que los siete `.glb` sueltos de hoy. Cada pieza cuelga de su nodo en su propio origen.

| Pieza | Partes | Se mueve |
|---|---|---|
| `embudo` | `embudo_cuerpo`, `embudo_papel`, `embudo_residuo`, `embudo_liquido`, `embudo_gota` | la pieza completa; el papel se pone y se quita |
| `soporte` | `soporte_base`, `soporte_varilla`, `soporte_anillo`, `soporte_mariposa`, `soporte_tela`, `soporte_pinza`, `soporte_pinza_mariposa` | anillo y pinza suben por la varilla; las mariposas giran |
| `vaso` | `vaso_cuerpo`, `vaso_liquido`, `vaso_arena`, `vaso_sal` | se inclina para verter |
| `capsula` | `capsula_cuerpo`, `capsula_liquido`, `capsula_sal` | la pieza completa |
| `tripie` | `tripie_cuerpo`, `tripie_tela` | la tela se pone y se quita |
| `agitador` | `agitador_varilla` | la pieza completa |
| `pinzas` | `pinzas_brazo_a`, `pinzas_brazo_b` | cada brazo gira en el remache, hasta 37° (`cv_giro_max`) |

Los líquidos vienen completos: la página los corta al nivel, como hoy.

## Lo que se lee

La doble escala del vaso, «250 mL», «vol. aprox.» y la marca en la base del soporte van en los tres niveles.

## Qué se agregó

- Papel con las marcas de sus dos dobleces, por fuera y por dentro.
- Arena en esquirlas y sal en cubitos, los mismos en los tres niveles. Son un poco más grandes que los reales, para que se lean en el cel.
- Tornillos de mariposa con rosca, cubo y dos alas (hoy son una barra).
- Asiento de la cápsula sin esmalte, como dice la ficha.
- Varilla, patas y brazos de las pinzas en tono parejo; galvanizado, níquel y acero, en lo demás, con las bandas que ya usan la balanza y el mechero.
- Agua casi incolora (`E9F3F6`, opacidad 0.10): con el azul de antes, la arena de abajo se veía gris.
- Tela de alambre de verdad, que se ve a través, en los tres niveles. En alta y deluxe va tejida; en ligera, con alambres rectos.

## Niveles

| Nivel | Triángulos | Peso (`.glb`) | Qué cambia |
|---|---|---|---|
| ligera | 30.0 k | 173 044 B | menos lados al tornear; alambres rectos en la tela; pinzas y pico de la cápsula con menos cortes |
| alta | 61.8 k | 251 564 B | lados de siempre; pinzas y pico de la cápsula con menos cortes |
| deluxe | 78.0 k | 305 904 B | más lados al tornear |

Los tres en 14 bits de posición y 10 de normales, dentro de los topes generales (170, 250 y 600 KB). Ligera y alta van casi
al tope: cualquier detalle nuevo obliga a quitar otro.

Hojas: [deluxe, 18 cuadros](separacion-deluxe-hoja.webp) y los tres niveles lado a lado ([1](separacion-niveles-hoja-1.webp),
[2](separacion-niveles-hoja-2.webp)). Los diez últimos renglones salen del `.glb`: la doble escala, «250 mL», «vol. aprox.» y
«amoxtli» se leen en los tres. A través del agua, la arena se ve café. Ya se ve en la página.

## En la página (23 dic)

| Paquete | Trae | ligera | alta | deluxe |
|---|---|---|---|---|
| `mesa-*.glb` | balanza, probeta, dos vasos, embudo, soporte, agitador | 226 KB, 35.7 k | 287 KB, 52.0 k | 322 KB, 62.1 k |
| `fuego/fuego-*.glb` | mechero, cápsula, tripié, pinzas | 189 KB, 36.2 k | 283 KB, 61.6 k | 343 KB, 80.0 k |

KB y miles de triángulos. Los arma `armar-paquetes.mjs` con los modelos de cada pieza. La probeta es la misma en los tres: todavía no
tiene niveles. Los frascos, la piseta, el papel, el azulejo, el bote y la tarja los dibuja la página, también iguales en los tres.

![Los tres niveles en la página](separacion-pagina-niveles.webp)

### Arranque medido (23 dic, PC sola, mediana de 3)

| Pieza y calidad | Antes | Con niveles | Al girar, antes y después |
|---|---|---|---|
| mechero ligera | 4.66 s | 4.80 s | 42 y 39 cuadros por segundo |
| mechero media | 4.81 s | 4.95 s | 12 y 10 |
| mechero alta | 4.83 s | 4.92 s | 11 y 8 |
| separación ligera | 5.65 s | 5.79 s | 32 y 29 |
| separación media | 5.69 s | 5.69 s | 14 y 13 |
| separación alta | 5.85 s | 5.91 s | 12 y 10 |

«Calidad» es la del kit (nitidez y tinta). Las seis abren con el modelo ligera; alta y deluxe no se midieron. El tope de arranque es 5 s:
separación ya se pasaba antes. En ligera el tope es 30 cuadros por segundo y separación queda en 29. Falta bajar los dos. El giro es más
lento aunque hay menos triángulos (separación ligera pasa de 115 mil a 87 mil); no se buscó la causa. Es Chrome sin tarjeta gráfica, con
la CPU frenada 6 veces: sirve para comparar, no dice lo que verá un cel.
