# Qué debe leerse en cada pieza

Un archivo por pieza: `<pieza>.json`. La prueba mide en la imagen final, a 360, 433, PC y proyector, y no toca la pieza:

```
node plantilla/modelos/kit-instrumentos/fuentes/revisar-lectura.mjs probeta
```

Los textos de la página y de los dibujos planos se revisan solos en cada vista. Aquí se declaran las vistas y lo que está grabado en el modelo 3D.

| Campo | Qué es |
|---|---|
| `vistas` | Una por renglón. `toca`: lo que se toca para llegar (un selector o una lista). `haz`: una instrucción de la página, si no basta con tocar. `espera`: ms, si tarda más de 2500 |
| `debe` | Lo del modelo que ahí debe leerse |
| `que` | Su nombre, como lo diría un alumno |
| `tipo` | `texto` (contraste 4.5 a 1) o `rayas` (3 a 1, su grueso y su separación) |
| `nodo` | El nombre del objeto en el modelo. `material`, si comparte objeto con otra marca |
| `alto_mm`, `entre_mm` | Alto de cada cifra o raya, y entre qué alturas está, en milímetros del modelo. Separan los números de las rayas |
| `textos` | Lo que dice cada uno, de abajo hacia arriba. Solo sirve para nombrarlos en el aviso |
| `cuantos` | Cuántos deben leerse completos en esa vista. Todo lo demás que se vea también se revisa |

Si la pieza no abre como las demás: `ruta`, `parametros` (por omisión `captura=1`), `entrar` (lo que se toca al abrir) y `listo` (la condición de que ya cargó).

## Tamaños mínimos (propuesta)

| | Letra | Cifra en el modelo | Raya | De una raya a otra |
|---|---|---|---|---|
| 360 y 433 | 12 px | 8.8 px | 1 px | 4 px |
| PC | 14 px | 10.2 px | 1 px | 4 px |
| Proyector | 24 px | 17.5 px | 2 px | 6 px |

## Lo que no mide

- Las rayas de los dibujos planos (SVG o canvas 2D); sus textos, sí. Se revisan a ojo.
- Un texto de canvas 2D que se sale de la pantalla: se ignora, no falla.
- Los dibujos `.svg`, `.png` y `.jpg`, mientras esta rama no tenga el `probador.mjs` nuevo de D (`d9c2d996`).
- Letreros del modelo que son una imagen pegada, no un grabado.
- Sin tarjeta gráfica (GitHub), el 3D sale **sin confirmar**, nunca aprobado. `--comparar` dice qué cambia.
- Que algo se lea no dice si gusta ni si se entiende.

## Lo que no mide

- **Rayas dibujadas en SVG o en canvas 2D.** Solo mide las rayas de un modelo 3D declaradas en su archivo; las otras se revisan a ojo.
- **Dibujos `.svg`, `.png` y `.jpg`**, mientras esta rama no tenga el `probador.mjs` nuevo de D (`d9c2d996`).
- **Un texto de canvas 2D que se sale de la pantalla:** se ignora, no falla.
