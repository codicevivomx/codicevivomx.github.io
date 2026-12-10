# Rendimiento de las 8 piezas

Presupuesto y calidad automática: `docs/estandar-instrumentos.md` §16. Regla de Gato: **en un cel débil se baja lo que
se ve, nunca lo que se hace.**

**Cómo se mide:**

```
node plantilla/modelos/kit-instrumentos/fuentes/medir-arranque.mjs              # las 8 piezas, las tres calidades
ESCRIBIR=1 node plantilla/modelos/kit-instrumentos/fuentes/medir-arranque.mjs   # y actualiza la tabla de abajo
node plantilla/modelos/kit-instrumentos/fuentes/medir-arranque.mjs microscopio estereoscopio   # solo esas
```

- **Entorno:** Chrome sin ventana, GPU por software (SwiftShader), CPU ×6 y cel de 390 × 844 @3.
- **Arranque:** de abrir la página a que la pieza avisa que está lista. Con caché vacía, 3G simulada (1.6 Mb/s, 562 ms
  de latencia) y gzip como GitHub Pages; toca «Empezar» en cuanto aparece.
- **Cuadros por segundo:** 3 s girando el 3D con el dedo; se cuentan los cuadros del 3D dibujados de verdad.
- **Llamadas, triángulos y textura más grande:** del lienzo 3D, en el peor cuadro del giro, con los contornos incluidos.
- **Si se sale:** la suite sale con código 1 cuando una pieza rompe el presupuesto.
- **Calidad real:** entre paréntesis, si la calidad automática bajó de nivel durante la medida.
- **Guíame:** se prueba en cada calidad con la suite de cada pieza y `CALIDAD=ligera|media|alta`.

**Qué no dice esta tabla:** la GPU por software es mucho más lenta que la de un cel real para el 3D, pero no simula
memoria ni temperatura. El dato que decide es el de un cel real (lección 4). Mientras no se mida en uno, se dice.

Las piezas de C todavía no usan `kit/calidad.js`: en ellas las tres calidades miden lo mismo (pedido en
`docs/carriles/A.md`).

<!-- tabla de medir-arranque.mjs -->
Medido el 9 dic 2026 a las 23:25 · CPU ×6 · GPU por software · 390 × 844 @3 · 3G simulada

| Pieza | Carril | Calidad | Arranque | KB bajados | GLB KB | Cuadros/s al girar | Llamadas | Triángulos | Textura px | Presupuesto |
|---|---|---|---|---|---|---|---|---|---|---|
| microscopio | A | ligera | 7.0 s | 612 | 162 | 10 | 115 | 67,303 | 1 | **arranque 7015 ms, 10 cps al girar** |
| microscopio | A | media | 7.2 s | 612 | 162 | 3 | 115 | 67,303 | 1 | **arranque 7218 ms** |
| microscopio | A | alta | 7.3 s | 612 | 162 | 2 | 115 | 67,303 | 1 | **arranque 7301 ms** |
| estereoscopio | A | ligera | 7.5 s | 552 | 131 | 7 | 101 | 49,790 | 256 | **arranque 7525 ms, 7 cps al girar** |
| estereoscopio | A | media | 6.9 s | 552 | 131 | 4 | 101 | 49,790 | 256 | **arranque 6895 ms** |
| estereoscopio | A | alta | 7.7 s | 552 | 131 | 5 | 101 | 49,790 | 256 | **arranque 7699 ms** |
| balanza | C | ligera | 5.9 s | 492 | 55 | 8 | 68 | 23,666 | 1 | **arranque 5941 ms, 8 cps al girar** |
| balanza | C | media | 5.9 s | 492 | 55 | 9 | 68 | 23,666 | 1 | **arranque 5941 ms** |
| balanza | C | alta | 5.9 s | 492 | 55 | 6 | 68 | 23,666 | 1 | **arranque 5944 ms** |
| termometro | C | ligera | 6.5 s | 592 | 173 | 8 | 64 | 43,234 | 1 | **arranque 6537 ms, 8 cps al girar** |
| termometro | C | media | 7.0 s | 592 | 173 | 7 | 64 | 43,234 | 1 | **arranque 6984 ms** |
| termometro | C | alta | 6.5 s | 592 | 173 | 7 | 64 | 43,234 | 1 | **arranque 6467 ms** |
| probeta | C | ligera | 6.7 s | 612 | 72 | 9 | 27 | 14,274 | 1 | **arranque 6713 ms, 9 cps al girar** |
| probeta | C | media | 6.2 s | 612 | 72 | 8 | 27 | 14,274 | 1 | **arranque 6180 ms** |
| probeta | C | alta | 6.3 s | 612 | 72 | 9 | 27 | 14,274 | 1 | **arranque 6271 ms** |
| ph | C | ligera | 6.6 s | 482 | 43 | 4 | 99 | 48,043 | 256 | **arranque 6572 ms, 4 cps al girar** |
| ph | C | media | 7.5 s | 482 | 43 | 4 | 99 | 48,043 | 256 | **arranque 7462 ms** |
| ph | C | alta | 7.0 s | 482 | 43 | 4 | 99 | 48,043 | 256 | **arranque 7001 ms** |
| dinamometro | C | ligera | 6.6 s | 552 | 133 | 5 | 92 | 40,959 | 1 | **arranque 6588 ms, 5 cps al girar** |
| dinamometro | C | media | 6.4 s | 552 | 133 | 6 | 92 | 40,959 | 1 | **arranque 6389 ms** |
| dinamometro | C | alta | 6.8 s | 552 | 133 | 6 | 92 | 40,959 | 1 | **arranque 6802 ms** |
| clasifica | C | ligera | 3.9 s | 174 | 0 | — | — | — | — | ok |
| clasifica | C | media | 4.3 s | 221 | 0 | — | — | — | — | ok |
| clasifica | C | alta | 4.1 s | 263 | 0 | — | — | — | — | ok |
<!-- fin de la tabla -->

## Por qué nadie llega (análisis del 9 dic)

**Arranque (~7 s con 3G).** En el microscopio bajan ~610 KB en ~35 pedidos. Lo que más pesa, ya con gzip:

| Archivo | KB con gzip |
|---|---|
| three.core.js + three.module.min.js | 104 + 88 |
| microscopio-detalle.glb | 162 |
| demo.js | 38 |
| GLTFLoader.js | 26 |
| celulas.js | 21 |
| meshopt_decoder | 8 |

Con 1.6 Mb/s, 600 KB son ~3 s de pura bajada; el resto es latencia (562 ms por cada ronda de pedidos encadenados).
Ya se agregaron precargas (`modulepreload`) a las páginas de A para que los módulos bajen en paralelo
(`revisar-precargas.mjs` dice cuáles faltan). Para bajar de 5 s falta, en este orden:

1. Mostrar la portada (imagen fija) y los controles mientras baja el 3D, y contar «listo» cuando ya se puede tocar.
2. Bajar el GLB después del JS de la página y no en serie con él (precarga del GLB con `fetch` temprano).
3. Un solo archivo de three (core + módulo) recortado a lo que se usa: ahorra ~80 KB y un pedido.

**Cuadros al girar (2–10 por segundo con CPU ×6).** El perfil muestra que el costo es JavaScript por cuadro más
llamadas de dibujo, no los triángulos: sin freno de CPU el estereoscópico da ~29 cps con la misma GPU por software. Con
CPU ×6, cada llamada de dibujo cuesta seis veces más. Lo que más ayuda: **juntar las mallas fijas que comparten material
en una sola** (100+ llamadas → ~30). Queda como pendiente de A para el microscopio y el estereoscópico, y como pedido a C.

**Variación entre corridas.** Los cuadros por segundo cambian mucho si hay otra suite corriendo en la PC (el
microscopio dio 22 cps y el estereoscópico 18 en una corrida tranquila, 10 y 7 en otra). Medir solo con la PC libre.

## Guíame en cada calidad (9 dic, 23:29–23:52, PC libre)

| Pieza | ligera | media | alta |
|---|---|---|---|
| microscopio (`SOLO=blindaje captura-demo.mjs`: 12 pasos de Guíame + 9 laminillas) | ok | ok | ok |
| estereoscopio (`captura-estereo.mjs` completa) | 50 ok, 0 fallas | 50 ok, 0 fallas | 50 ok, 0 fallas |

Las piezas de C se prueban así cuando usen `kit/calidad.js` (pedido en `docs/carriles/A.md`).
