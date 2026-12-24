# Medidas pendientes

Lo que falta medir con la PC libre, en una sola ronda, al quedar todo integrado: primero ligera; alta y deluxe después. Estar aquí
significa **rendimiento sin medir**: no se da por bueno.

| Página | Nivel | Qué medir | Tope |
|---|---|---|---|
| `plantilla/interactivos/separacion/` | ligera | cuadros al girar otra vez, con la PC libre: medidos el 23 dic, quedaron justos (mediana 30, de 23 a 35) | 30 cps o más |
| `plantilla/interactivos/separacion/` | alta y deluxe | cuadros al girar y tiempo en prepararse, con tarjeta gráfica (solo hay una corrida sin ella) | sin tope fijado |
| `plantilla/interactivos/mechero/` | ligera | abrir y girar: cambió su código armado; sus controles pasaron a Maitl y el tipo de flama, a Ollin | menos de 5 s · 30 cps o más |
| `plantilla/interactivos/mechero/` | deluxe | cuadros al girar: cambió su pasada de tinta | sin tope fijado |
| `plantilla/interactivos/termometro/` | ligera | abrir y girar: cambió su código armado (`quemador.js`) | menos de 5 s · 30 cps o más |

Paso 3 del mechero (controles en Maitl, 23 dic): no agrega triángulos, llamadas ni modelos. El código pesa 7 KB más, comprimido, en el
mechero y en separación; en separación esa parte baja después de abrir.

Paso 4 (gas suelto con Ollin, 23 dic): tampoco agrega triángulos, llamadas ni modelos. El código pesa 0.4 KB más, comprimido, en
mechero, separación y termómetro.

## Revisado sin turno (23 dic)

| Separación, ligera | Hoy | Tope |
|---|---|---|
| Triángulos por cuadro, con contornos | 48 492 | 120 000 |
| Llamadas de dibujo | 107 | 200 |
| Modelo de la mesa · del fuego | 176 KB · 128 KB (comprimidos, 82 y 66) | 300 KB cada uno |
| Textura más grande | 256 px | 1024 px |

En alta la mesa pesa 287 KB y el fuego 283 (tope 400); en deluxe, 322 y 343 (tope 600). En triángulos del modelo también caben.
