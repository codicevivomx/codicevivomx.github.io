# Día claro

Dos cuadros de Tenochtitlan a pleno día, dibujados por el navegador con 3D real: uno desde el lago y otro junto a la serpiente azul. La cámara no se mueve; el agua, el fuego y el humo sí. No es la ciudad completa.

- **Luz:** 18 de noviembre de 1519, 14:30 hora solar. Sol a 225.91° de azimut y 36.76° de alto (`../estilos-3d/fuentes/sol.mjs`).
- **Página:** `index.html`. `?cuadro=lago` y `?cuadro=pie` abren cada uno; `&nivel=ligera`, `alta` o `deluxe`; `&medir` enseña los cuadros por segundo.
- **Agua:** `../agua/`, con su propio LEEME.

## Cómo se dibuja

Como la cámara está quieta, las sombras, el espejo y la escena se dibujan una sola vez y se guardan. En cada cuadro solo se rehace lo que se mueve: olas, agua, fuego, humo y el ajuste final.

La luz indirecta **no se horneó en Blender**: se calcula en la tarjeta, por vértice, midiendo cuánto cielo se ve desde 160 rumbos y cuánta luz rebota del piso y los muros. El sol y sus sombras se calculan al abrir.

## Rehacer

Con el Python de Blender, desde `fuentes/`; `<obra>` es una carpeta temporal fuera del repo.

```
python lago.py <obra>        geometría del lago (con «sol», el encuadre de prueba)
python pie.py <obra>         geometría del pie del templo
python canal.py <obra>       prueba del agua en un canal
uv run --no-project --with moderngl --with numpy --with pillow python -X utf8 vista.py <obra> <escena> <salida.png> [ancho alto]
uv run --no-project --with moderngl --with numpy --with pillow python -X utf8 empaca.py <obra> [lago pie]
node prueba-sombras.mjs      compila los sombreadores como los junta la página, sin Chrome
node prueba-dibujo.mjs       corre la página con una tarjeta fingida: errores, datos que faltan, llamadas
node captura.mjs <carpeta> lago:1280:720:alta pie:390:844:alta:2     (abre Chrome: pide turno)
```

`empaca.py` deja en `datos/` lo que descarga la página. Hay que volver a correrlo si cambian la geometría, las nubes, la luz o el encuadre.

## Topes

| | Lago | Pie | Tope |
|---|---|---|---|
| Triángulos | 115,996 | 74,080 | 150,000 |
| Llamadas al armar la vista | 71 | 45 | 200 |
| Llamadas por cuadro | 11 | 8 | 200 |
| Descarga completa | 2.7 MB | 2.4 MB | 8 MB |
| Blancos quemados | 0.00 % | 0.00 % | nunca |

Contado en Chrome el 23 de diciembre, igual en 1280×720 y en 390×844. Rendimiento sin medir, y sin probar en un celular real.

Los cuadros finales, tal como los dibuja Chrome, están en `cuadros/`: horizontal en Deluxe y celular en Alta.

## Los dos encuadres del lago

![Arriba, el elegido; abajo, con el brillo del sol](vueltas/lago-dos-encuadres.webp)

- **Elegido (arriba), desde el norponiente.** El sol queda a 101° del centro: pega de frente en la ciudad, que se ve blanca, y el agua refleja cielo azul. Se ven los dos volcanes. No hay brillo de sol en el agua.
- **Con sol (abajo), desde el nororiente.** El brillo cae donde debe, pero hay que mirar contra el sol: la ciudad queda en sombra, el templo da la espalda, el agua cercana se ve verde y se pierden los volcanes. Necesita además viento de 3 m/s; con brisa el brillo casi no se ve.

## Vueltas

**Lago.** Cada vuelta, el defecto más grave: 1) nubes con trama y volcán roto; 2) sierra al revés; 3) hojas gigantes y reflejo borroso; 4) rizo junto a la orilla y canoa a contraluz; 5) cielo opaco y tules encendidos; 6) nubes grises; 7) humo del volcán como embudo; 8) en celular, el templo diminuto; 9) ahuejotes como recortes, con hojas grandes; 10) ya en Chrome, el agua lejana con cuadrícula en pantalla de celular.

**Pie del templo.** 1) serpiente sin pintura; 2) cielo muy oscuro y brasero sin fuego; 3) llama de papel, y el brasero justo detrás de la cabeza; 4) serpiente chica y cortada; 5) manchas repetidas en las franjas rojas; 6) pintura de la serpiente como salpicadura y, en celular, demasiado cielo vacío; 7) ya en Chrome, los botones tapaban la serpiente, y una rendija de cielo entre las gradas y la plataforma.

**Lección.** El visor local dibuja al doble y con más muestras, y por eso escondía la cuadrícula del agua. Para ver lo mismo que un celular en Alta: `vista.py <obra> lago salida.png 780 1688 @ss=1 @muestras=7`.

## Fuentes

| Qué | De dónde |
|---|---|
| Base de 83.6 × 78 m, 45 m de alto, cuatro cuerpos | López Luján 2019, p. 206 |
| Capilla norte azul, capilla sur roja | López Luján 2019, p. 220 |
| Cal blanca en muros, pisos y escalinatas | López Luján, Torres y Montúfar 2003, p. 155 |
| Colores de la cabeza de serpiente | INAH, boletín 681 (2023) |
| Relieve de la sierra y los volcanes | INEGI y SRTM |
| Nieve y humo del Popocatépetl | Cortés, segunda carta |
| Canoa de 5.20 × 0.59 × 0.36 m | Museo Nacional de Antropología |
| Luz y agua | `../agua/LEEME.md` |

## Supuestos

| Qué | Por qué así | Qué tan seguro |
|---|---|---|
| Franjas rojas de cada cuerpo | Lo más cercano es la Casa de las Águilas, y es por dentro | Bajo |
| Reparto de los colores en las cabezas | Se conocen los colores, no todo su lugar | Medio |
| Braseros: tamaño, sitio exacto y que ardieran a esa hora | Se sabe que flanqueaban las cabezas | Medio |
| Hondo, viento, lodo y materia disuelta del lago | No hay medidas de 1519 junto a la isla | Bajo |
| Casas, huertos, templos de barrio y árboles: forma y lugar | Cortés habla de casas altas y bajas y de templos por los barrios | Medio en el tipo, bajo en el lugar |
| Ahuejotes de 6 a 13 m | Altura común de la especie | Medio |
| Nubes de ese día | Comunes en temporada seca | Bajo |
| Desgaste de la cal | Se reencalaba seguido; el desgaste es una elección | Bajo |

## Vistas ya aprobadas que cambian con los 45 m

Se hicieron cuando el templo medía casi 60 m con sus capillas. No se rehicieron; hoy lo muestran más alto de lo debido:

- En `../pagina/img/`, de maqueta y pintadas: `aerea`, `entrada`, `templo`, `corte`, `zocalo-1519`, `etapa-1` a `etapa-8`, `lugar-calzada`, `lugar-iztapalapa`, `lugar-recinto` y `lugar-templo`.
- En `../pagina/vuelos/`, los que pasan por esas paradas.
- El recorrido de `../prueba-3d/`, que usa la misma maqueta.
- No cambian `lugar-acueducto`, `lugar-chinampas`, `lugar-lago` ni `lugar-palacio`: ahí no sale el templo. Tampoco los tres estilos de `../estilos-3d/`, que ya nacieron con 45 m.

`../maqueta.py` ya tiene la medida nueva, pero no se ha corrido en Blender.
