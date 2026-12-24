# PR de la ronda 3 · `integracion/ronda-3` → `main` (lo abre Gato)

**Título:** Ronda 3 · la unidad estrena los motores, página de Amoxtli nueva y revisiones completas en GitHub

**Descripción** (de aquí para abajo se copia tal cual):

## Qué entra

- **Unidad «Lo vivo de cerca», segunda vuelta (B).** Usa el microscopio de verdad en el paso 2, y tiene misterio, predicción,
  cuaderno y sonido con los motores. También los estrenan la célula vegetal, Clasifica y Vacunas.
- **Página de Amoxtli (F).** Tres entradas, maqueta del Templo Mayor, viaje de una toma y salón.
- **Microscopio (A).** Retos sin reloj, recordar el paso y páginas que se desplazan.
- **«¿Por qué?» (E)** y **química y separación rápida (C).**
- **Motores (D).** `docs/motores.md` dice qué tiene listo cada uno. `npm run revisar:motores` enseña qué motores usa cada pieza y ya
  lee la célula final, no el prototipo. `npm run pieza:nueva` arma una pieza mínima con los seis.
- **Pruebas en GitHub (D).** Se registran las de la unidad, la célula, el paramecio, el microscopio y la página. Con un PR abierto a
  main, las pruebas largas corren una sola vez, no dos.
- `npm run armar:revisar` ya cubre también la página de Amoxtli.

## Qué probar en el celular

1. `plantilla/pagina/`: esperar la entrada, tocar una manta, bajar al salón y volver.
2. `plantilla/interactivos/unidad-lo-vivo-de-cerca/?nuevo`: leer el misterio, enfocar, guardar en el paso 7 y abrir el cuaderno.
3. `plantilla/interactivos/sub-celula-vegetal/c/`: predecir, poner sal, comparar y guardar.
4. Ajustes → volumen en 0: no debe sonar nada.

## Riesgos

- Rendimiento **sin medir**. Lo pendiente está en `docs/medidas-pendientes.md`.
- Sin probar en un celular de verdad ni con el oído.
- Ninguna pieza usa todavía los seis motores; la célula usa tres.

## No entra (va en la ronda 4)

Lo nuevo de A (`motores/microscopio-seis`), de C (`piezas/quimica-completa`) y de B, que seguía en trabajo, y el panel de motores
(`motores/panel`).
