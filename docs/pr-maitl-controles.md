# PR de A · `motores/maitl-2` → `main` (Maitl etapa 2: controles)

Para Gato. **El PR no está abierto**: lo abre el coordinador. Título: «A · maitl controles · 23 dic 2026».
Sale de main `5810644` y ya trae main hasta `78e33e6` (Tlahcuilo 2 y carga), con merge `ef14ae6`. Diseño y estado: `docs/maitl-tacto.md` §3d y §4 («Cómo quedó la etapa 2»).

## Qué trae

| Commit | Qué es |
|---|---|
| `fcabb10` | Núcleo `kit/maitl-controles.js`: fricción por dato, muescas, topes, forzado, seguro y rosca; valores de prueba en la tabla de tacto; `probar-maitl-controles.mjs` (node) |
| `8b4ebae` | Topes que cambian con el estado de la pieza, hoja de tacto de 5 minutos y aviso a C sobre `manos.js` |
| `04cfabd` | Microscopio: siete controles pasan a Maitl; sale la inercia propia de la página |
| `4c9d96e` | Armados |
| `606b0a5` | Mono con intención (solo controles), gancho `__demo.maitl()` y guía de migración para C |
| `5bf250f` | Vibración según el catálogo (tope 18 ms, muesca 6 ms, máximo 8 pulsos por segundo) |
| `ad16e4e` | `docs/maitl-tacto.md`: cómo quedó la etapa 2 |
| el último | El tope del carro es la orilla de la muestra, puntería del mono con intención en perillas coaxiales, documentos |

## Cómo probarlo (en el cel)

Sigue `docs/maitl-controles-hoja.md`: 11 renglones, 5 minutos. Lo que vas a notar distinto en el microscopio:

- El revólver hace clic por cada objetivo mientras lo arrastras (antes, solo al soltar).
- El carro, el diafragma y la intensidad vibran al llegar a su tope (antes no). El tope del carro es la orilla de la
  muestra, no el recorrido de la platina.
- Forzar el macrométrico cuenta un error por cada llegada al tope (antes, uno cada 2.5 s mientras seguías empujando).
- La vibración de tope pasa de 10 a 18 ms.

## Lo que hay que saber antes de fusionar

- **Los números de fricción y muescas son de prueba** (`kit/datos/materiales-tacto.json`, bloque «controles») hasta
  que Gato firme la hoja de tacto.
- **`crearGiro` no se tocó.** Balanza, mechero y separación siguen con él; C las migra con la guía de
  `docs/carriles/C.md`.
- **La pinza y la laminilla siguen en la página**: entran con los agarres (etapa 4).
- No se hizo: unir los controles fijos del núcleo con los declarados; `?tacto=1` no dibuja los controles.
- No se tocaron `kit/ollin/`, `kit/cuaderno.js`, `kit/guiame.js`, `kit/ajustes.js` ni las piezas de C.

## Pruebas (22 dic)

- En node: `probar-maitl-controles.mjs` y `probar-maitl-nucleo.mjs` TODO BIEN. `lint`, `tipos`, `armar:revisar` y
  `revisar:duenos` en verde.
- En Chrome, por el semáforo: mono con intención TODO BIEN; suite del microscopio en ligera, 321 ok y 0 fallas;
  `probar-maitl` y `probar-maitl-gestos` TODO BIEN.
- **Mono al azar del microscopio: 1 falla**, un cuadro de 3.6 s dentro del ocular (evento 2390). Es la «trabada» ya
  conocida (`docs/tlahcuilo.md` §11) y sale sin tarjeta de video. Con tarjeta (`GPU=1`, con el `probar-mono.mjs` de la
  rama de Tlahcuilo, que es el que trae esa opción) la misma corrida de esta rama dio TODO BIEN: 3 163 eventos.
- **Después de traer main (22 dic, tarde)**, todo otra vez sobre el merge: en node, `probar-maitl-controles` y
  `probar-maitl-nucleo`, `lint`, `tipos`, `armar:revisar` (11 al día), `revisar:manifiesto`, `revisar:niveles` y
  `revisar:duenos` en verde. En Chrome: mono con intención, `probar-maitl`, `probar-maitl-gestos` y `probar-tlahcuilo`
  (0 avisos) TODO BIEN; mono al azar del microscopio con tarjeta de video, 3 067 eventos, TODO BIEN; suite del
  microscopio en ligera, 118 + 90 + 106 + 7 = 321 ok y 0 fallas.
- **Después de traer main otra vez (23 dic, `480c941a`: fichas, torreta del estereoscopio y sub-simuladores)**: solo
  chocó `docs/carriles/C.md` y conserva las dos partes; armados rehechos. Lo que main trajo no toca el microscopio ni
  los archivos de Maitl, así que se corrió solo lo afectado: en node, `probar-maitl-controles`, `probar-maitl-nucleo`,
  `lint`, `tipos` y `revisar:duenos` en verde; en Chrome, `probar-maitl`, `probar-maitl-gestos` y
  `probar-maitl-intencion` TODO BIEN, y los grupos de revólver y controles alternativos de la suite en ligera, 19 ok y
  0 fallas. `revisar-condiciones` da 4 fallas (clasifica, mechero, peso-y-masa…) que salen idénticas en main: no son
  de esta rama.
- **No se corrió**: la suite en alta y deluxe, ni el mono de las demás piezas (no cambian en esta rama). Nadie lo ha
  sentido en un cel: falta la hoja de tacto de Gato.
