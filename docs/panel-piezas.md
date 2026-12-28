# Panel de piezas

Lo escribe `npm run panel:piezas` leyendo el código. **No se edita a mano:** se vuelve a correr.
Dice qué hay en el código. No dice si se ve bien, y «aprobada» solo sale de `docs/aprobadas-por-gato.json`.

18 piezas · sin nada pendiente en esta tabla: 0 · aprobadas por Gato: 2

| Pieza | Motores | Interfaz | Mano | «Soltar» | Regresar | Cuaderno | «¿Por qué?» | Letra en proyector | Metros (ancho × alto × fondo) | Aprobada por Gato |
|---|---|---|---|---|---|---|---|---|---|---|
| `balanza` | 6 de 6 | a medias | se ve | el de Maitl | falta | sí | botón | crece; quedan de 20 px · 3 reglas propias con letra fija de 16 a 22 px · sin lista para medirla | 0.44 × 0.16 × 0.15 | no |
| `clasifica` | 3 de 3 | nueva | no aplica | no aplica | falta | sí | al comparar | crece · 1 regla propia con letra fija de 14 px · sin lista para medirla | sin modelo 3D | no |
| `dinamometro` | 6 de 6 | anterior | no se ve | no lleva nada con Maitl | falta | sí | al comparar | crece · 7 reglas propias con letra fija de 11 a 14 px · sin lista para medirla | 0.44 × 0.61 × 0.23 | no |
| `dinamometro-molde` | 6 de 6 | nueva | no se ve | no lleva nada con Maitl | falta | sí, dice «Guardando…» | al comparar | crece · con lista para medirla | 0.44 × 0.61 × 0.23 | no |
| `entrar-celula` | 5 de 5 | nueva | no se ve | no lleva nada con Maitl | falta | sí | al comparar | crece · sin lista para medirla | 0.51 × 0.37 × 0.64 | sí (2026-12-26) |
| `estereoscopio` | 6 de 6 | a medias | no se ve | no lleva nada con Maitl | falta | sí | al comparar | crece; quedan de 16 y 18 px · sin lista para medirla | 0.16 × 0.26 × 0.22 | no |
| `mechero` | 6 de 6 | a medias | se ve | no lleva nada con Maitl | falta | sí | botón | crece; quedan de 20 px · 2 reglas propias con letra fija de 13 a 16 px · sin lista para medirla | 0.29 × 0.29 × 0.35 | no |
| `microscopio-demo` | 6 de 6 | a medias | no se ve | propio | falta | sí | falta | crece · 2 reglas propias con letra fija de 12 a 13 px · sin lista para medirla | 0.51 × 0.37 × 0.64 | no |
| `ph` | 6 de 6 | a medias | no se ve | no lleva nada con Maitl | falta | sí | al comparar | crece · 6 reglas propias con letra fija de 14 a 16 px · con lista para medirla | 0.15 × 0.11 × 0.08 | no |
| `prensa-jeringas` | 6 de 6 | a medias | no se ve | no lleva nada con Maitl | falta | sí | al comparar | crece · 12 reglas propias con letra fija de 10.5 a 14 px · sin lista para medirla | 0.50 × 0.61 × 0.30 | no |
| `probeta` | 2 de 6 | anterior | no se ve | no lleva nada con Maitl | falta | sí | al comparar | crece · 4 reglas propias con letra fija de 11 a 22 px · con lista para medirla | 0.07 × 0.25 × 0.06 | no |
| `probeta-modelo` | 6 de 6 | nueva | no se ve | no lleva nada con Maitl | sí | sí, dice «Guardando…» | al comparar | crece · 1 regla propia con letra fija de 18 px · con lista para medirla | sin modelo 3D | sí (2026-12-24) |
| `separacion` | 6 de 6 | a medias | se ve | no lleva nada con Maitl | falta | sí | botón | crece; quedan de 20 px · 1 regla propia con letra fija de 18 px · sin lista para medirla | 0.44 × 0.62 × 0.23 | no |
| `sub-celula-vegetal` | 5 de 5 | nueva | no se ve | no lleva nada con Maitl | solo si viene de la unidad | sí | al comparar | crece · sin lista para medirla | sin modelo 3D | no |
| `sub-paramecio` | 5 de 5 | nueva | no se ve | no lleva nada con Maitl | solo si viene de la unidad | sí | al comparar | crece · sin lista para medirla | sin modelo 3D | no |
| `termometro` | 6 de 6 | a medias | no se ve | no lleva nada con Maitl | falta | sí | al comparar | crece · 9 reglas propias con letra fija de 13.5 a 22 px · con lista para medirla | 0.32 × 0.61 × 0.35 | no |
| `unidad-lo-vivo-de-cerca` | 3 de 4 | nueva | no aplica | no aplica | falta | sí | al comparar | crece · sin lista para medirla | sin modelo 3D | no |
| `vacunas` | 3 de 3 | nueva | no aplica | no aplica | falta | sí | al comparar | crece · sin lista para medirla | sin modelo 3D | no |

## Qué le falta a cada una

- `balanza`: terminar el cambio a la interfaz nueva · botón Regresar que salga de la pieza · subir a 24 px la letra de 20 px en proyector · letra fija sin regla de proyector: `.b-paso span` 16 px, `.b-paso button` 22 px, `.b-campo-num` 22 px · decir qué debe leerse (contenido/lectura).
- `clasifica`: botón Regresar que salga de la pieza · letra fija sin regla de proyector: `.arbol-nombre` 14 px · decir qué debe leerse (contenido/lectura).
- `dinamometro`: interfaz nueva · botón Regresar que salga de la pieza · letra fija sin regla de proyector: `.rotulo` 11 px, `.tabla-grafica text` 11 px, `.rotulo.escala` 12 px y 4 más · decir qué debe leerse (contenido/lectura).
- `dinamometro-molde`: botón Regresar que salga de la pieza.
- `entrar-celula`: botón Regresar que salga de la pieza · decir qué debe leerse (contenido/lectura).
- `estereoscopio`: terminar el cambio a la interfaz nueva · botón Regresar que salga de la pieza · subir a 24 px la letra de 16 y 18 px en proyector · decir qué debe leerse (contenido/lectura).
- `mechero`: terminar el cambio a la interfaz nueva · botón Regresar que salga de la pieza · subir a 24 px la letra de 20 px en proyector · letra fija sin regla de proyector: `.escena .aviso` 13 px, `.m-altura button` 16 px · decir qué debe leerse (contenido/lectura).
- `microscopio-demo`: terminar el cambio a la interfaz nueva · botón Regresar que salga de la pieza · «¿Por qué?» · letra fija sin regla de proyector: `.nivel-estado` 12 px, `.nivel-sel button` 13 px · decir qué debe leerse (contenido/lectura).
- `ph`: terminar el cambio a la interfaz nueva · botón Regresar que salga de la pieza · letra fija sin regla de proyector: `.escena .ficha::before` 14 px, `.escena .ficha .ficha-lineas dt` 14 px, `.rotulo` 14.5 px y 3 más.
- `prensa-jeringas`: terminar el cambio a la interfaz nueva · botón Regresar que salga de la pieza · letra fija sin regla de proyector: `.aparatos .boton small` 10.5 px, `.rotulo` 11 px, `.aparatos .boton` 11.5 px y 9 más · decir qué debe leerse (contenido/lectura).
- `probeta`: conectar Maitl, Ollin, Tlahcuilo, Amatl · interfaz nueva · botón Regresar que salga de la pieza · letra fija sin regla de proyector: `.b-paso small` 11 px, `.b-paso span` 15 px, `.b-paso button` 22 px y 1 más.
- `probeta-modelo`: letra fija sin regla de proyector: `#sin3d` 18 px.
- `separacion`: terminar el cambio a la interfaz nueva · botón Regresar que salga de la pieza · subir a 24 px la letra de 20 px en proyector · letra fija sin regla de proyector: `.m-pesa button` 18 px · decir qué debe leerse (contenido/lectura).
- `sub-celula-vegetal`: decir qué debe leerse (contenido/lectura).
- `sub-paramecio`: decir qué debe leerse (contenido/lectura).
- `termometro`: terminar el cambio a la interfaz nueva · botón Regresar que salga de la pieza · letra fija sin regla de proyector: `.t-lectura .o-btn` 13.5 px, `.escena .ficha::before` 14 px, `.escena .ficha .ficha-lineas dt` 14 px y 6 más.
- `unidad-lo-vivo-de-cerca`: conectar Ollin · botón Regresar que salga de la pieza · decir qué debe leerse (contenido/lectura).
- `vacunas`: botón Regresar que salga de la pieza · decir qué debe leerse (contenido/lectura).

## Cómo se lee

- **Motores:** conectados, de los que le aplican. El detalle lo da `npm run revisar:motores`.
- **Interfaz:** «nueva» es la de `plantilla/interfaz/`; «anterior», la de `kit/demo.css`; «a medias», las dos a la vez.
- **Mano:** si se dibuja una mano. No dice si es la azul de personaje.
- **«Soltar»:** «de vidrio y azul» es el del molde (`kit/pieza/mano.js`); «el de Maitl» y «propio» son anteriores. «No lleva nada con Maitl»: no usa esa mano; si la pieza carga objetos por su cuenta, esta tabla no lo ve.
- **Regresar:** una liga que sale de la pieza. Los botones que regresan un paso no cuentan.
- **Letra en proyector:** «crece» quiere decir que hay regla desde 1600 px. Si de verdad se lee lo mide `npm run revisar:lectura` en Chrome, y para eso la pieza necesita su lista en `contenido/lectura/`. «Letra fija»: reglas de la pieza con letra de menos de 24 px que el proyector no agranda; puede haber alguna que en proyector no se muestre.
- **Metros:** la caja del modelo que abre en calidad alta, con todo lo que trae ese archivo. Si mide menos de 2 cm o más de 2 m, dice «revisar».
- **No están aquí:** `ajustes`, `amatl`, `maitl`, `ollin`, `por-que`, `prensa-hidraulica`, `principio-de-arquimedes`, `sala-sonidos`, `tlahcuilo`. Son láminas anteriores y páginas de prueba de los motores.
