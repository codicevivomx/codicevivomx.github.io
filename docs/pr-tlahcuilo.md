# PR de A · `motores/tlahcuilo` → `main` (Tlahcuilo etapa 1)

Para Gato. **El PR no está abierto**: lo abres tú. Título: «A · tlahcuilo etapa 1 · 27 dic 2026».
Ya trae mezclado `origin/main` `28a8680` (#86 y #87 de C). Estado, medidas y pruebas completas: `docs/tlahcuilo.md` §11.

## Qué trae

| Commit | Qué es |
|---|---|
| `c6314fe` | `kit/tlahcuilo.js` (el motor) y `kit/npr.js` leyendo los extras `cv_*` del deluxe |
| `1ce190a` | `microscopio-demo/niveles.json` (manifiesto) y su revisor |
| `cc59c28` | Estreno en `microscopio-demo` con selector Auto · Ligera · Alta; arreglo de los anillos rojos en reposo |
| `dc9b81b` | Armados de todas las piezas (cambió `kit/npr.js`) |
| `b9556ad` | `probar-tlahcuilo.mjs`, el mono cambia de nivel, `captura-demo.mjs` (`calidad=` antes del `#`, `GPU=1`) |
| `ceb56a3` | Hoja comparativa y medidor |
| `cc23951`, `f7625b1` | Documentos (primera versión) |
| `ba43ecb` | Mezcla de main: el manifiesto pasa a los paquetes de C (46 nodos), el revisor de A queda como `revisar-manifiesto.mjs`, se quita el frasco de respaldo y se guardan funda, caja y papel seda |
| `25e91eb` | La hoja comparativa sigue los 26 cuadros de la hoja de Blender |
| el último | Documentos al día con la mezcla |

## Cómo probarlo

1. Abre `plantilla/interactivos/microscopio-demo/` con el servidor de siempre. Carga en ligera y sube sola a alta.
2. En la barra, segundo renglón: **Auto · Ligera · Alta**. Cambia de nivel a media práctica: el paso, la laminilla y el
   enfoque no cambian.
3. La tinta: `export const TINTA = "#3A2716"` en `plantilla/interactivos/kit/tlahcuilo.js`. Tras cambiarla, `npm run armar`.
4. Hoja comparativa (26 cuadros, Blender · ligera · alta, a tamaño completo):
   `C:\Users\Gato\Downloads\amoxtli-docs\tlahcuilo-etapa1-hoja\index.html`. La hoja resumen de la etapa 1 salió del repo en la
   etapa 2: la reemplaza `docs/fidelidad/tlahcuilo-hoja/`.

## Lo que hay que saber antes de fusionar

- **Las condiciones 2 y 3 del coordinador quedaron cerradas con los paquetes de C**: no falta ningún nodo (eran 7, no 6)
  y alta cabe en su tope. Hoy cualquiera de las dos cosas hace fallar las pruebas.
- **Funda, caja de laminillas y papel seda no se ven en la página**: están guardados hasta tener interacción (una línea
  en `demo.js`). Decisión de A; la funda puesta tapaba el microscopio.
- **La página todavía no se ve como la hoja de Blender**: no hay moleteado en ligera ni en alta (los paquetes de C no
  traen ese material), lo de la mesa sale sin tinta, alta solo tiene tinta de silueta y faltan el tinte del vidrio y la
  luz. Lista completa en `docs/tlahcuilo.md` §11.
- **Cuadro trabado en el ocular, sin causa encontrada**: con el modelo anterior el mono del microscopio lo marcó en 3
  de 3 corridas (3.4 a 4.5 s). Con los paquetes de C pasó, en 1 corrida. El mono de vacunas (C) sí marcó uno de 4.0 s
  dentro del iframe del microscopio; en main ya fallaba (2.4 s).
- **La suite en alta se corre con tarjeta de video** (`CALIDAD=alta GPU=1`): 1 falla que se repite, del campo del
  ocular («planos diatomeas 10×»), y 1 falla de 2 corridas en «tocar el tubo» (la prueba elige un punto en el borde).
- **No se midió en un cel real**: los fps son de la PC con la CPU frenada ×6 y están topados por su pantalla.
- En 4G lenta ligera queda lista a los 8.8 s; la meta de 3.5 s del diseño sigue abierta.
- No se tocaron las piezas de C ni los paneles y colores del kit. El selector vive en la página del microscopio.

## Medidas

| | Ligera | Alta |
|---|---|---|
| KB / triángulos | 164 / 26 517 | 243 / 53 329 |
| Llamadas de dibujo | 32 | 36 |
| fps girando, CPU ×6 (360, 390, 412, PC) | 169, 180, 180, 177 | 163, 180, 179, 179 |
| Peor cuadro al entrar alta | — | 16.6 ms |
| Carga en 4G lenta | lista a los 8.8–8.9 s | entra a los 10.7–10.9 s |
