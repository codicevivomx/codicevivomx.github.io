# Validación de Ollin (docs/motor.md §14)

Versiones: núcleo 1.0.0 · térmico 1.0.0 · datos 1.0.0 (2026-12-16) · calibración «prueba-1». Fecha: 16 dic.
Se regenera corriendo `node plantilla/modelos/kit-instrumentos/fuentes/probar-ollin.mjs`.

**Contra cuentas a mano y valores de tabla** (la suite las corre siempre)

| Caso | Referencia | Margen | Ollin | |
|---|---|---|---|---|
| 10 g de agua de 20 a 100 °C con 250 W | 13.4 s | un paso + 0.1 % | 13.40 s | pasa |
| Hervir esos 10 g hasta secar | 90.2 s; a la mitad, 5.00 g | un paso + 0.1 % | 90.25 s; 5.002 g | pasa |
| Lo mismo con un tubo de vidrio de 20 g | 18.8 s | 0.15 s | 18.75 s | pasa |
| 50 g de agua + 10 g de sal: primer cristal | con 27.8 g de agua | 0.1 g | 27.78 g | pasa |
| … con 15.0 g de agua | 4.60 g de cristales | 0.01 g | 4.601 g | pasa |
| … seca | 10.00 g de sal | 1 × 10⁻⁹ g | 10.000000000 g | pasa |
| … rompe a hervir | 103.3 °C | 0.2 °C | 103.29 °C | pasa |
| 10 g de etanol: calentar y evaporar | 5.7 s y 34.2 s | 0.06 y 0.1 s | 5.75 y 34.15 s | pasa |
| Enfriamiento de Newton, τ = 240 s | 49.4 °C a los 240 s; 40 °C a los 332.7 s | 0.005 °C; 0.15 s | 49.4334 °C; 332.75 s | pasa |
| Ebullición a 1.01325 bar y a 0.78 bar | 100.0 y 92.8 °C | 0.01 y 0.02 °C | 100.00 y 92.83 °C | pasa |
| Mezclar 100 g a 80 °C con 100 g a 20 °C | 50.0 °C | 1 × 10⁻⁹ | 50.000000 °C | pasa |
| Radiación a 100 °C, aire a 22 °C, emisividad 0.9 | 602 W/m² | 1 | 602.1 | pasa |
| Evaporar a 25 °C | 2418 kJ/kg | 1 | 2418.4 | pasa |

**Límite conocido que la tabla no cubre:** la salmuera saturada hierve a 107.7 ± 0.1 °C a 0.98 atm (Rard, [R] de
motor.md §1.4). Ollin, con la cuenta ideal, llega a 105.7 °C a 1 atm: **2 °C abajo**. Está declarado en los límites
del módulo; no se ensancha el margen.

**Contra experimentos** (V6 a V14 de motor.md §14): **sin validar**. Faltan las mediciones T0 a T9 en la escuela.
Hasta entonces ninguna pieza puede decir «como en la vida real» de un fenómeno térmico: la calibración es de prueba.

**Contra el fichero de referencias de calor** (`docs/referencias/calor.md`): pendiente; el fichero no ha llegado al repo.
