# Medidas de rendimiento pendientes

Las mediciones (cuadros por segundo, arranque, procesador frenado) están pospuestas durante la construcción. Cada
carril anota aquí su pieza al cerrar una etapa; D corre una sola ronda con todas, con la PC libre: primero ligera,
después alta y deluxe. **Nada de esta lista está medido: no se da por bueno.**

| Carril · rama | Página | Nivel | Qué medir | Tope |
|---|---|---|---|---|
| F · `diseno/pagina` | `plantilla/pagina/` (inicio, viaje y salón), 390×844: `MEDIR=1 node plantilla/pagina/pruebas/probar-pagina.mjs <carpeta>` y `MEDIR=1 … probar-salon.mjs <carpeta>` | ligera; después alta (la página no tiene deluxe) | Cuadros por segundo en la entrada, en reposo, durante el viaje y en el salón; el cuadro más largo del viaje, que es cuando se arma el salón | 30 cuadros por segundo o más |
| F · `diseno/pagina` | la misma, con `GPU=0 SOLO=fluidez` en `probar-salon.mjs` | ligera, dibujo por software | Lo mismo. **Es la que más probablemente no pase**: con la PC ocupada dio 11 en el viaje y 17 en el salón. Las cuentas son 8 de 55 ms, así que lo caro es dibujar: 119,000 triángulos, el contorno de tinta y el lienzo a toda la pantalla | 30 cuadros por segundo o más |
| F · `diseno/pagina` | `plantilla/interfaz/` (muestrario), direcciones A y B sobre el microscopio en uso, 390×844 | ligera | Cuadros por segundo con vidrio y sin él (`data-nitido`). A desenfoca 41 % de la pantalla y B 6 % | 30 cuadros por segundo o más |

## Cuentas sin turno (23 dic, rama `diseno/pagina`, con maqueta y salón vivo)

| Celular, 390×844 | Inicio, con mantas | Inicio, destapado | Salón, con mantas | Salón, al atardecer | Peor punto del viaje, destapado | Tope |
|---|---|---|---|---|---|---|
| Triángulos | 105,254 | 116,452 | 119,469 | 119,909 | 119,162 | 120,000 |
| Llamadas de dibujo | 86 | 95 | 144 | sin contar | 147 | 200 |

- **Queda menos de 1 % de margen en el salón.** Cualquier objeto nuevo obliga a quitar otro o a aligerar a los alumnos.
- **Descarga:** inicio, 843 KB (modelos 564, código comprimido 214, fuente 48). El salón se baja aparte, solo si se pide: 369 KB de modelos y
  192 KB de código que ya viene, en parte, con el inicio. No hay un tope de descarga fijado para esta página.
- **Texturas:** 3 en memoria en el inicio y 9 en el salón. No hay un tope fijado.
- De `probar-pagina` y `probar-salon` del 23 dic; «destapado» y «atardecer», de capturas sueltas del mismo día.
