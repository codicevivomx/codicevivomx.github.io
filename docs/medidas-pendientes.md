# Medidas de rendimiento pendientes

Las mediciones (cuadros por segundo, arranque, procesador frenado) están pospuestas durante la construcción. Cada
carril anota aquí su pieza al cerrar una etapa; D corre una sola ronda con todas, con la PC libre: primero ligera,
después alta y deluxe. **Nada de esta lista está medido: no se da por bueno.**

| Carril · rama | Página | Nivel | Qué medir | Tope |
|---|---|---|---|---|
| F · `diseno/pagina` | `plantilla/pagina/` (inicio, viaje y salón), 390×844: `MEDIR=1 node plantilla/pagina/pruebas/probar-pagina.mjs <carpeta>` y `MEDIR=1 … probar-salon.mjs <carpeta>` | ligera; después alta (la página no tiene deluxe) | Cuadros por segundo en la entrada, en reposo, durante el viaje y en el salón; el cuadro más largo del viaje, que es cuando se arma el salón | 30 cuadros por segundo o más |
| F · `diseno/pagina` | la misma, con `GPU=0 SOLO=fluidez` en `probar-salon.mjs` | ligera, dibujo por software | Lo mismo. **Es la que más probablemente no pase**: con la PC ocupada dio 11 en el viaje y 17 en el salón. Las cuentas son 8 de 55 ms, así que lo caro es dibujar: 110,000 triángulos, el contorno de tinta y el lienzo a toda la pantalla | 30 cuadros por segundo o más |

## Cuentas sin turno (23 dic, rama `diseno/pagina`)

| | Inicio, con mantas | Inicio, destapado | Salón, con mantas | Peor punto del viaje | Tope |
|---|---|---|---|---|---|
| Triángulos | 104,933 | 116,131 | 113,263 | 116,131 | 120,000 |
| Llamadas de dibujo | 82 | 91 | 115 | 120 | 200 |

- **Descarga:** inicio, 828 KB (modelos 564, código comprimido 207, fuente 48). El salón se baja aparte, solo si se pide: 367 KB de modelos y
  17 KB de código comprimido. No hay un tope de descarga fijado para esta página.
- **Texturas:** 3 en memoria en el inicio y 8 en el salón. Las dos que están en materiales miden 64×64; las demás las crea three por dentro y no se
  midió su tamaño. La cara de los alumnos no usa ninguna. No hay un tope fijado.
- Triángulos, llamadas y texturas: de `probar-pagina` y `probar-salon` del 23 dic.
