# Números propios en piezas conectadas a Ollin

Revisión de A, 26 dic 2026, sobre `integracion/ronda-4` (8c9bb6a3). **Corregidos el 27 dic: 4 y 5.** Cada cambio le toca al dueño de la pieza.

Regla: el número con el que Ollin calcula vive en `kit/ollin/datos/` o en los datos de la pieza, con su fuente. No en el código.
`probar-ollin.mjs` avisa mientras falten. Al corregir un archivo, se pasa de `NUMEROS_PROPIOS` a `CONECTADAS` en esa prueba.

| # | Archivo (en `plantilla/interactivos/`) | Número | De dónde debería salir | Dueño |
|---|---|---|---|---|
| 1 | `balanza/mesa.js` | `AREA_CM2 = 55`: superficie del crisol, en cm² (verificar) | `balanza.json`, junto a la masa del crisol, medida en el modelo | C |
| 2 | `separacion/mesa.js` | `VASO`, `DEPOSITO`, `COSAS`: masas, áreas y capacidades de los recipientes (verificar). La cápsula, 51 g, sí tiene fuente: ficha Eisco CH0071C | `separacion.json`, una lista de recipientes con su fuente | C |
| 2 | `separacion/mesa.js` | `TELA_W = 80` W y `TELA_S = 60` s: el calor que guarda la tela al apagar (verificar) | Calculado por Ollin térmico, con la tela como un objeto más; la masa, en `separacion.json` | C; si falta algo en el motor, D |
| 2 | `separacion/mesa.js` | `RESBALA_ML = 10`: desde cuánta agua se va la arena (verificar) | `kit/ollin/datos/calibracion-materia.json` | D el dato, C el uso |
| 2 | `separacion/mesa.js` | `GIRO = 12` rad/s: el agitador a su máxima agitación | El tope que ya usa Ollin materia, leído de ahí | D lo expone, C lo usa |
| 3 | `prensa-jeringas/fuerzas.js` | No trae un dato inventado, trae una cuenta: el aire que se aplasta (Boyle) y la fricción del émbolo. Sus datos ya están en `prensa-jeringas.json` (101.3 kPa con fuente; 5.5 N, verificar) | Un módulo de Ollin que calcule el gas encerrado y la fricción; la pieza solo pasa los datos | D el módulo, C el uso |
| 4 | `sub-celula-vegetal/comun/practica.js` | `PARAM.n = 0.5` y `PARAM.cLlave = 0.05`, copiados en `comun/osmosis.js` | `kit/ollin/datos/osmosis.json` (`cuerpos.cebolla.solutos`) y `laminilla.json` (`liquidos.llave.solutos`). **Hecho el 27 dic:** `PARAM` ya los lee de ahí; mismos valores | B |
| 5 | `sub-paramecio/practica.js` | `PARAM.cCharco = 0.2` y `PARAM.sistole = 0.35` s, copiados en `paramecio.js` | `laminilla.json` (`liquidos.charco.solutos`) y `osmosis.json` (`vacuolas.paramecio.sistole_s`). **Hecho el 27 dic:** `PARAM` ya los lee de ahí; mismos valores | B |
| 6 | `sub-celula-vegetal/comun/ollin-laminilla.js` y su `.json` | Copia vieja del módulo. Sus datos ya difieren de los del kit en las fuentes | `kit/ollin/laminilla.js`. No encontré quién la cargue: se puede archivar **si Gato lo autoriza** | B |
| 7 | `sub-celula-vegetal/comun/ollin-osmosis.js` y su `.json` | Copia vieja del módulo | `kit/ollin/osmosis.js`. Igual que la anterior | B |

## Lo que no cuenta como número propio

- `VECES = 30` (balanza) y el paso de 5 ms (dinamómetro y prensa): cuánto se acelera y qué tan fino se calcula, no física.
- `SOBRE_LA_BOCA` y `LEJOS` (separación), `AFUERA_CM` (prensa): dónde está cada cosa en la mesa.
- `calibracion: {}` (pH, estereoscopio, célula y paramecio): esos módulos traen su propia tabla en `kit/ollin/datos/`.

## Orden que propongo

1. Los dos de B que copiaban datos (4 y 5): hecho el 27 dic, sin cambiar ningún resultado.
2. Balanza y separación: pasar los números a su `.json` sin cambiarlos, y después buscarles fuente.
3. La prensa y la tela, cuando el motor lo calcule.
