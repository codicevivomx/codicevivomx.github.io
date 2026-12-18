# Revisión de la maqueta: antes y después

Imágenes en color plano (los colores de `color.png`; gris = sin fuente) para revisar la maqueta antes de pintar. Son de 1280 × 720 y no son guías para pintar: esas están en `../referencias/`.

| Carpeta | Qué es |
|---|---|
| `antes/` | La maqueta del 17 dic (commit `0a9b0e2`), antes de la pasada de realismo y de aplicar el detalle a toda la ciudad |
| `despues/` | La maqueta actual |

Cada carpeta trae:

- `01-ciudad` a `11-lago`: las 11 paradas del viaje (`datos.json → viaje`), con la cámara de cada una;
- `aerea-completa`: la isla completa, desde el sur a 2.6 km de alto;
- `zona-prueba-oriente`: la vista de la zona de prueba;
- `zona-cerca`: dentro de la zona, a 200 m de la parada «chinampas» (lleva el detalle cercano);
- `zona-patios`: patios desde arriba, lejos de las paradas (forma simple).

En `antes/`, `zona-cerca` y `zona-patios` salen de la versión anterior de `maqueta.py` con `--extra`, porque esas cámaras se agregaron después.

## Cómo se regenera

Desde `historia/tenochtitlan/`, con el semáforo (`turno.mjs`):

```
blender -b -P maqueta.py -- --solo=ninguna --sin-guardar --revision=revision/despues
```
