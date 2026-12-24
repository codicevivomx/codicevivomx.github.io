# Medidas de rendimiento pendientes

Las mediciones (cuadros por segundo, arranque, procesador frenado) están pospuestas durante la construcción. Cada
carril anota aquí su pieza al cerrar una etapa; D corre una sola ronda con todas, con la PC libre: primero ligera,
después alta y deluxe. **Nada de esta lista está medido: no se da por bueno.**

| Carril · rama | Página | Nivel | Qué medir | Tope |
|---|---|---|---|---|
| F · `diseno/pagina` | `plantilla/pagina/` (inicio, viaje y salón), 390×844: `MEDIR=1 node plantilla/pagina/pruebas/probar-pagina.mjs <carpeta>` y `MEDIR=1 … probar-salon.mjs <carpeta>` | ligera; después alta (la página no tiene deluxe) | Cuadros por segundo en la entrada, en reposo, durante el viaje y en el salón; el cuadro más largo del viaje, que es cuando se arma el salón | 30 cuadros por segundo o más |
| F · `diseno/pagina` | la misma, con `GPU=0 SOLO=fluidez` en `probar-salon.mjs` | ligera, dibujo por software | Lo mismo. **Es la que más probablemente no pase**: con la PC ocupada dio 11 en el viaje y 17 en el salón. Las cuentas son 8 de 55 ms, así que lo caro es dibujar: 119,000 triángulos, el contorno de tinta y el lienzo a toda la pantalla | 30 cuadros por segundo o más |
| F · `diseno/pagina` | `plantilla/interfaz/` (muestrario), direcciones A y B sobre el microscopio en uso, 390×844 | ligera | Cuadros por segundo con vidrio y sin él (`data-nitido`). A desenfoca 41 % de la pantalla y B 6 % | 30 cuadros por segundo o más |

## Cuentas sin turno (23 dic, rama `diseno/pagina`, con ventana y luz horneadas)

| Celular, 390×844 | Inicio, con mantas | Salón, con mantas | Peor punto del viaje, destapado | Con la maqueta de G al tope | Tope |
|---|---|---|---|---|---|
| Triángulos | 105,254 | 117,357 | 117,050 | 119,217 | 120,000 |
| Llamadas de dibujo | 86 | 143 | 146 | sin contar | 200 |

- **Con la maqueta de G al tope queda menos de 1 % de margen en el salón.** Cualquier objeto nuevo obliga a quitar otro. La cifra de G es una suma: 117,357 más los 1,860 que le faltan a la maqueta provisional para llegar a 3,000.
- **Descarga:** inicio, 868 KB (modelos 564, código comprimido 215, fuente 48). El salón se baja aparte, solo si se pide: 369 KB de modelos, 178 KB de luz y ventana (tope 600) y 191 KB de código que ya viene, en parte, con el inicio.
- **Texturas:** 3 en memoria en el inicio y 14 en el salón. No hay un tope fijado. La más grande, la pared, mide 2048×964.
- De `probar-pagina` y `probar-salon` del 23 dic. **Rendimiento sin medir** con la luz nueva: los 119 cuadros por segundo del celular de Gato son de la versión anterior.
