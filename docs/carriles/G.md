# Carril G · Templo Mayor en tres estilos 3D

- **Rama:** `historia/estilos-3d` · **Carpeta:** `C:\Users\Gato\Documents\biblioteca-g` · **Semáforo:** `CARRIL=G`
- **Escribe solo en:** `historia/tenochtitlan/estilos-3d/`, este archivo y su renglón de `docs/medidas-pendientes.md`.
- **Encargo (23 dic 2026):** la misma escena del Templo Mayor en tres estilos, para decidir si el recorrido va todo en 3D.
  Plan, fuentes y supuestos: [estilos-3d/plan.md](../../historia/tenochtitlan/estilos-3d/plan.md).

## Estado

| Entrega | Estado |
|---|---|
| 1 · Plan con referencias, supuestos y riesgos | hecha (23 dic) |
| 2 · Modelo en arcilla | hecha (23 dic): `vueltas/arcilla/`, notas en plan.md |
| 3 · Luz y cámara | hecha (23 dic): sol, cielo, rebote y fuego horneados; recorrido de 30 s sin choques |
| 4 · Estilo A, pintura en movimiento | hecha (23 dic): diez vueltas, 8.3 |
| 5 · Estilo C, realista | hecha (23 dic): ocho vueltas, 8.4 |
| 6 · Estilo B, película animada | hecha (23 dic): seis vueltas, 8.3 |
| 7 · Página, medidas y crítica final | página y crítica hechas (23 dic); **rendimiento sin medir**. Crítica en `vueltas/notas.md` |

## Día claro, agua y maqueta mínima (23 dic 2026)

| Entrega | Estado |
|---|---|
| Dos cuadros a pleno día | hecha: vistos en Chrome en tres niveles, horizontal y 390 px; **rendimiento sin medir**. Cuadros en `dia-claro/cuadros/`, notas en [dia-claro/LEEME.md](../../historia/tenochtitlan/dia-claro/LEEME.md) |
| Vuelo de 27 s que une los dos cuadros | hecha (24 dic): en `dia-claro/`, por ocho partes, interfaz 1.0; falta que Gato apruebe la cámara; **rendimiento sin medir** |
| Módulo de agua | hecha: [agua/LEEME.md](../../historia/tenochtitlan/agua/LEEME.md) |
| Maqueta mínima para la página de F | hecha: [maqueta-minima/LEEME.md](../../historia/tenochtitlan/maqueta-minima/LEEME.md) |

## Notas

- **Semáforo:** solo Blender y Chrome. Traje de `integracion/ronda-2` nada más `turno.mjs`, `probar-turno.mjs` y `probador.mjs`
  (commit 1f9555f4 de D), como pidió Gato. Los horneados van con `--exclusivo`.
- **`fuentes/vista.py`** usa la tarjeta de video 2 a 5 s, sin Chrome ni Blender: no pide turno. Si estorba a una medición, díganme.
- **Medidas:** pospuestas; lo pendiente está en `docs/medidas-pendientes.md`. Conteos (triángulos, llamadas, peso) en plan.md.
- **Archivos pesados** (modelo.npz, luz.npz, renders): fuera del repo.

## Pedidos

- **Para F:** la maqueta está en `historia/tenochtitlan/maqueta-minima/templo.glb`. Al conectarla hay que corregir el alto y la puerta en `templo.js`; los números están en su LEEME.
