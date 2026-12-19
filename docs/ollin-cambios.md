# Ollin · registro de cambios (docs/motor.md §13)

Una fila por cambio que mueve la huella de regresión de `probar-ollin.mjs` o la interfaz. Lo más nuevo arriba.

| Fecha | Versión | Cambio | Huella de la práctica de 8000 pasos |
|---|---|---|---|
| 19 dic 2026 | térmico 1.3.0 · calibración de prueba | Llamarada: al prender (`M.flama(…, { encendida: true })`), si el gas suelto ocupa entre 2.1 % y 9.5 % del aire junto a la boca (`flama.llamarada`: límites del propano y `volumen_L` = 1, supuesto «verificar»; densidad del gas por gas ideal con la presión y la temperatura del ambiente), sale el evento `llamarada` (dato: la fracción) y ese gas se quema. La vista del quemador suma `gas_fraccion` y `gas_inflamable`. No hay casillas nuevas y la práctica de referencia prende sin gas suelto: la huella no cambia | `8d4d99ae92d2c877` |
| 18 dic 2026 | térmico 1.2.0 · calibración de prueba | Gas del mechero: `gas_g_s` = `gasto_max_g_s` × llave / 90 y `gas_suelto_g` (lo que no arde se junta junto a la boca y se dispersa con `gas_ventila_s`); en la vista también `gas_sale` 0–1. Valores de calibración «verificar» (T8). La huella cambia porque el estado tiene dos casillas más (`gas_g_s`, `gas_suelto_g`); la práctica da lo mismo bit a bit (16 puntos contra la versión anterior; no tiene mechero) | `8d4d99ae92d2c877` |
| 16 dic 2026 | térmico 1.1.0 · datos 1.1.0 | Alambre delgado (τ calentar y τ enfriar de la tabla «alambres»), bandera `alambre_rojo` a 800 °C y aviso `ebullicion_violenta` (docs/referencias/calor.md §2 y §5). La huella cambia porque el estado tiene tres casillas más (`cerca_azul`, `rojo`, `riesgo_violenta`); las temperaturas de la práctica son idénticas bit a bit (comparadas en 16 puntos contra la versión anterior) | `661b72ae147a3b37` |
| 16 dic 2026 | térmico 1.0.0 (antes de publicarse a piezas) | Peligro: campo nuevo `mano_causa` (qué calienta la mano) y un evento por cada cambio de nivel. La huella cambia porque el estado tiene una casilla más; las temperaturas no cambian | `abf6b92eaafb2997` |
| 16 dic 2026 | — | La huella se toma en el paso 8000 exacto (antes se tomaba un paso después). Misma física | `f6ed0c4e6f7330b7` |
| 16 dic 2026 | núcleo 1.0.0 · térmico 1.0.0 · datos 1.0.0 · API 1.0 · interfaz 1 | Primera versión (fase 1) | `843c1b3511c707a8` |
