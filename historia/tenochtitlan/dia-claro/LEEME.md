# Día claro

Un vuelo de 27 segundos por Tenochtitlan a pleno día, dibujado por el navegador con 3D real y en una sola toma: del lago, junto a una canoa, a un canal, a la ciudad vista desde arriba, a la plaza y al pie del Templo Mayor, junto a la serpiente azul. Los dos cuadros aprobados son el primer instante y el último.

- **Luz:** 18 de noviembre de 1519, 14:30 hora solar. Sol a 225.91° de azimut y 36.76° de alto (`../estilos-3d/fuentes/sol.mjs`).
- **Página:** `index.html`. `?s=12` abre en ese segundo; `&nivel=ligera`, `alta` o `deluxe`; `&sin3d` enseña las imágenes fijas; `&proyector` agranda la interfaz; `&medir` enseña los cuadros por segundo.
- **Agua:** `../agua/`, con su propio LEEME. En el lago usa los datos del lago; al entrar al canal pasa poco a poco a los del canal de barrio.
- **Interfaz:** 1.0, de `../../../plantilla/interfaz/` (commit 9fef2aab, sin cambios).

## Qué se puede hacer

Volar, pausar, volar hacia atrás, ir a cualquier segundo con la barra y mirar alrededor (55° a cada lado, 18° arriba, 12° abajo) con el dedo, el ratón o las flechas. Con «reducir movimiento» no vuela: hay seis vistas fijas y el agua no se mueve. Sin 3D, esas mismas seis vistas son imágenes.

## Cómo funciona

- **Una sola ciudad, por partes.** El camino está dividido en ocho partes (`datos/vuelo-0…7.bin`). El vuelo empieza con la primera; las demás llegan mientras avanza. Si la conexión no alcanza, la cámara frena suave y espera: nunca se corta.
- **Solo lo que la cámara ve.** `visto.py` recorre el vuelo en la tarjeta y cuenta cuántos píxeles ocupa cada triángulo en cada segundo, de frente, volteando, en el reflejo y como sombra. Lo que nunca se ve no se descarga, y en cada segundo solo se dibuja lo de ese segundo.
- **Sombra horneada (`horno.js`, `sombras/horno.frag`).** La sombra del sol sobre lo que no se mueve se calcula una vez, por losas pegadas al suelo, con los triángulos que le sobran a cada cuadro. Los trucos se prenden y apagan en `LLAVES`, al principio de `dibuja.js`; qué hace y cuánto ahorra cada uno está en `docs/bitacora-rendimiento-dia-claro.md`.
- **Sombras de a poco.** Cuatro zonas alrededor de lo que se mira. Cada una se rehace en un espacio libre y se cambia cuando está completa.
- **Quieto y en movimiento.** Volando se dibuja a la medida de la pantalla. Al detenerse, una vez con todo el detalle, y desde ahí solo se mueven el agua, el fuego y el humo.
- **La luz indirecta** se calcula en la tarjeta, por vértice: cuánto cielo se ve desde 128 rumbos y cuánta luz rebota. No se horneó en Blender.

## Rehacer

Con el Python de Blender, desde `fuentes/`; `<obra>` es una carpeta temporal fuera del repo.

```
python ../../estilos-3d/fuentes/esculturas.py <obra>   las cabezas finas y ondulante.npz
python tallas.py <obra>                          las tallas ligeras de las serpientes; pide GLTFPACK (gltfpack 1.3.0)
python ruta.py                                   la cámara: ruta.json
python choques.py <obra>                         nada a menos de 0.8 m de la cámara (1 min)
python vuelo.py <obra> lago|recinto              el lago y el templo
python ciudad.py <obra> traza0…3|orilla|centro|oriente0…1
V="uv run --no-project --with moderngl --with numpy --with pillow python -X utf8"
$V arcilla.py <obra> …                           el recorrido sin texturas
$V visto.py <obra>                               qué se ve en cada segundo
$V volar.py <obra> <carpeta> 0,12,27.2 [ancho alto] [@ss=1 @gira=30]     cuadros sin navegador
$V empaca_vuelo.py <obra>                        datos/ (30 s)
node prueba-abre.mjs                             lo empacado es igual a lo armado
node prueba-sombras.mjs                          compila los sombreadores, sin Chrome
node prueba-dibujo.mjs [0 a 3]                   vuela con una tarjeta fingida: topes, saltos, sin red, cambio de nivel
node captura.mjs <carpeta> prueba:390:844 …      en Chrome: pide turno
$V fijas.py <carpeta>                            img/ y cuadros/, con las fotos de Chrome
```

**Todo esto es pesado, menos `prueba-abre.mjs`:** va con turno del semáforo y dentro de `pesado.py`, un paso a la vez. No arranca sin turno y se detiene solo antes de 6 GB de memoria o de bajar a 20 GB de disco. Se comprueba con `python probar-pesado.py`. Para Chrome, `pesado.py --chrome node captura.mjs …`: arranca con más de 20.5 GB de disco y 4 GB de memoria libre, y se detiene en 20.2.

```
CARRIL=G node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs <marca> "python historia/tenochtitlan/dia-claro/fuentes/pesado.py <programa> …"
```

`visto.py` se corre después de cambiar geometría o cámara, y antes de `empaca_vuelo.py`.

## Topes

| Tope | Ligera | Alta | Deluxe |
|---|---|---|---|
| 150,000 triángulos, volando de frente | 113,595 | 123,631 | 133,679 |
| 150,000 triángulos, volteando a cualquier lado | 97,350 (solo Chrome, 390×844) | 143,930 | 148,228 |
| 200 llamadas de dibujo | 21 | 26 | 26 |
| 7.5 millones de bytes en total | 7.26 | 7.31 | 7.31 |

Medido el 24 de diciembre de 2026. Los triángulos son el máximo entre Chrome y la prueba con tarjeta fingida en cuatro pantallas; las sombras se cuentan aparte de la escena y del reflejo, pero en la misma suma. El peso es lo que baja la página completa como la sirve GitHub Pages. El primer cuadro aparece con 2.9 millones de bytes. **Rendimiento sin medir** (`docs/medidas-pendientes.md`).

## Vueltas

**Dos cuadros quietos (encargo anterior).** Lago; en cada vuelta, el defecto más grave: 1) nubes con trama y volcán roto; 2) sierra al revés; 3) hojas gigantes y reflejo borroso; 4) rizo junto a la orilla y canoa a contraluz; 5) cielo opaco y tules encendidos; 6) nubes grises; 7) humo del volcán como embudo; 8) en celular, el templo diminuto; 9) ahuejotes como recortes, con hojas grandes; 10) ya en Chrome, el agua lejana con cuadrícula en pantalla de celular.

Pie del templo: 1) serpiente sin pintura; 2) cielo muy oscuro y brasero sin fuego; 3) llama de papel, y el brasero justo detrás de la cabeza; 4) serpiente chica y cortada; 5) manchas repetidas en las franjas rojas; 6) pintura de la serpiente como salpicadura y, en celular, demasiado cielo vacío; 7) ya en Chrome, los botones tapaban la serpiente, y una rendija de cielo entre las gradas y la plataforma.

**El vuelo.** El defecto más grave de cada vuelta: 1) la ciudad, una fila de cajas; 2) hojas planas de cerca; 3) canal sin fondo; 4) la escalinata con huecos al acercarse; 5) luz que se colaba bajo la alfarda; 6) sombras azul de pintura sobre lo blanco; 7) pasto como camuflaje; 8) árboles pelones; 9) el muro de la orilla, con la textura estirada; 10) los árboles del primer cuadro, deshechos en puntitos (ahora llevan un cuerpo sólido, solo de lejos); 11) la boca del canal, negra; 12) en celular no se pasaba sobre ningún tul.

**Lecciones.**
- El visor local dibuja al doble y esconde defectos. Para ver lo mismo que un celular en Alta: `@ss=1 @muestras=7 @ani=4`.
- Quitar triángulos «de menos de dos píxeles» abre agujeros en lo que está hecho de piezas chicas (escalinata, copas de los árboles). Ahí se dejan todos, o se pone algo sólido detrás.
- La sombra necesita lo mismo: si falta un peldaño en el mapa, el sol se cuela.

## Fuentes

| Qué | De dónde |
|---|---|
| Base de 83.6 × 78 m, 45 m de alto, cuatro cuerpos | López Luján 2019, p. 206 |
| Capilla norte azul, capilla sur roja | López Luján 2019, p. 220 |
| Cal blanca en muros, pisos y escalinatas | López Luján, Torres y Montúfar 2003, p. 155 |
| Colores de la cabeza de serpiente | INAH, boletín 681 (2023) |
| Relieve de la sierra y los volcanes | INEGI y SRTM |
| Nieve y humo del Popocatépetl | Cortés, segunda carta |
| Solares cercados de 100 a 500 m² con casas hacia el patio | Valero de García Lascurain 1990; Smith y otros 1999 |
| Azoteas hacia el centro, zacate hacia las orillas | Valero 1990, p. 22 del PDF; Lombardo 1992, p. 27 |
| Calles mitad tierra y mitad agua, puentes de vigas | Cortés, segunda carta, p. 143 |
| Canales de 0.4 a 2.2 m | Carballal y Flores 1997 |
| Embarcadero de 4.8 × 3.1 m con gradas | INAH, boletín 170 (2024) |
| Escalinata de basalto con lechada de cal | López Luján, Torres y Montúfar 2003, nota 45 |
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
| El canal de entrada: 6 m de ancho, lugar, curvas y puente | Hubo canales de hasta 8 m en Tlatelolco y puentes de vigas (Cortés) | Medio en el tipo, bajo en el lugar |
| Canales de barrio de 1.6 m y traza de 17 m, algo torcida hacia la orilla | Lo excavado va de 0.4 a 2.2 m; los solares, de 100 a 500 m² | Medio |
| Cuánto zacate y cuánta azotea: 52 % azoteas en la orilla, 85 % cerca del centro | Las fuentes solo dicen «más azoteas hacia el centro» | Bajo |
| Altos de las casas, cuartos altos, muelles, tulares, pasto y canoas vacías | Cortés habla de «casas altas y bajas»; hay un embarcadero excavado | Bajo |
| Zarzo de varas en las orillas | Se conocen estacados; el tejido es una elección | Bajo |
| Dirección del viento que lleva el humo del volcán | No hay dato | Bajo |
| Tendidos del piso del recinto a lo lejos y desgaste de la escalinata | La escalinata era de basalto con lechada; cuánto se había ido, no se sabe | Bajo |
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
