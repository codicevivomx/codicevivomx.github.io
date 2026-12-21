# PR de A · `motores/tlahcuilo` → `main` (Tlahcuilo etapa 1)

Para Gato. **El PR no está abierto**: lo abres tú. Título: «A · tlahcuilo etapa 1 · 27 dic 2026».
Sale de `origin/main` `a22577a`. Estado, medidas y pruebas completas: `docs/tlahcuilo.md` §11.

## Qué trae

| Commit | Qué es |
|---|---|
| `c6314fe` | `kit/tlahcuilo.js` (el motor) y `kit/npr.js` leyendo los extras `cv_*` del deluxe |
| `1ce190a` | `microscopio-demo/niveles.json` (manifiesto), `revisar-niveles.mjs`, copia de `microscopio-deluxe.glb` en la pieza |
| `cc59c28` | Estreno en `microscopio-demo` con selector Auto · Ligera · Alta; arreglo de los anillos rojos en reposo |
| `dc9b81b` | Armados de todas las piezas (cambió `kit/npr.js`) |
| `b9556ad` | `probar-tlahcuilo.mjs`, el mono cambia de nivel, `captura-demo.mjs` (`calidad=` antes del `#`, `GPU=1`) |
| `ceb56a3` | Hoja comparativa y medidor |
| `cc23951` | Documentos |

## Cómo probarlo

1. Abre `plantilla/interactivos/microscopio-demo/` con el servidor de siempre. Carga en ligera y sube sola a alta.
2. En la barra, segundo renglón: **Auto · Ligera · Alta**. Cambia de nivel a media práctica: el paso, la laminilla y el
   enfoque no cambian.
3. La tinta: `export const TINTA = "#3A2716"` en `plantilla/interactivos/kit/tlahcuilo.js`. Tras cambiarla, `npm run armar`.
4. Hoja comparativa (18 ángulos, Blender · ligera · alta, a tamaño completo):
   `C:\Users\Gato\Downloads\amoxtli-docs\tlahcuilo-etapa1-hoja\index.html`. Resumen en el repo:
   `docs/fidelidad/tlahcuilo-etapa1-hoja.webp`.

## Lo que hay que saber antes de fusionar

- **Ligera usa `microscopio-detalle.glb` y le faltan 7 nodos del deluxe** (no 6); alta usa el deluxe completo y pasa
  sus topes (123 411 triángulos contra 120 000; 481 KB contra 250). Las dos cosas se cierran con los paquetes de C y
  hoy son avisos, no fallas.
- **El mono del microscopio marcó un cuadro de 3.4 a 4.5 s en el ocular en 3 de 3 corridas de la rama y en main no**.
  No se encontró la causa ni se pudo repetir con acciones guiadas (`docs/tlahcuilo.md` §11, «El mono»). Queda abierto.
- **La suite en alta solo pasa con tarjeta de video** (`CALIDAD=alta GPU=1`: 1 falla, del campo del ocular). Sin
  tarjeta falla 6 pruebas de la tanda 2 por esperas fijas.
- **No se midió en un cel real**: los fps son de la PC con la CPU frenada ×6 y están topados por su pantalla.
- En 4G lenta ligera queda lista a los 8 s; la meta de 3.5 s del diseño sigue abierta.
- No se tocaron las piezas de C ni los paneles y colores del kit. El selector vive en la página del microscopio.

## Medidas

| | Ligera | Alta |
|---|---|---|
| KB / triángulos | 162 / 30 399 | 481 / 123 411 |
| Llamadas de dibujo | 31 | 37 |
| fps girando, CPU ×6 (360, 390, 412, PC) | 176, 180, 179, 180 | 169, 178, 179, 180 |
| Peor cuadro al entrar alta | — | 16.7 ms |
| Carga en 4G lenta | lista a los 7.9–8.0 s | entra a los 11.2–11.3 s |
