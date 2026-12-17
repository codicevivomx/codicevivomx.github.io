# Inventario de limpieza del repo (17 dic, carril B)

**Nada se borró ni se movió.** Esto es solo el mapa para que Gato decida. Medido sobre la rama `historia/tenochtitlan`, que
contiene todo `main`. Para saber quién usa qué, se buscaron rutas en `href`, `src`, `import` y en los scripts; `docs/` y los
`.md` no cuentan como uso.

## Propuesta en una línea

1. Gato aprueba la lista **«Se puede archivar»**.
2. Se pone la etiqueta **`archivo-codice-vivo`** en el commit de `main` de ese momento (`git tag -a archivo-codice-vivo -m "Códice Vivo: láminas de física, retos y videos antes de la biblioteca"`), y se sube la etiqueta.
3. Solo después, y en otro paso que Gato apruebe, se quita lo archivado de `main`. Con la etiqueta todo se recupera:
   `git checkout archivo-codice-vivo -- <ruta>`.

Antes del paso 3 hay que soltar los **amarres** de la última sección; si no, se rompen el taller y el sitio.

## 1 · Viejo de Códice Vivo (oct–nov): láminas de física, retos y videos

| Qué | Archivos | Última vez | Quién lo usa hoy | Propuesta |
|---|---|---|---|---|
| `plantilla/interactivos/<14 temas de física>/` (`plus/`, `v2/`, `premium/`, `premium-hero/`): caída libre, calor, cantidad de movimiento, energía, gravitación, Ohm, Newton 1–3, ondas, prensa hidráulica, Arquímedes, reflexión, refracción, tiro parabólico | ~60 | 31 oct – 28 nov | `libros/fisica-unam/` los enlaza todos; `index.html`, solo 3 (energía, reflexión, tiro) | Archivar junto con el libro, **menos** `caida-libre/taller/toon.js` (ver amarres) |
| `contenido/fisica/` (`.md`, `-interactivo.json`, `img/*.svg`) | 45 | 15–28 nov | `index.html` y `biblioteca/index.html` muestran los SVG de `img/`; las láminas leen los `.json` | Archivar los `.md` y `.json`; los SVG de `img/` se quedan mientras la portada los muestre |
| `plantilla/figuras/` (generadores `*-2_5d.mjs`, Anatomy de la prensa) | 19 | 17 nov | nadie los importa; escriben los SVG de `contenido/fisica/img/` | Archivar |
| `plantilla/laminas2/` (cuaderno, predicción, práctica) | 10 | 17 nov | `tiro-parabolico/v2/` y `caida-libre/taller/` | Archivar con las láminas |
| `retos/` (catapulta, esquiador, motor, reproductor) | 15 | 16–17 nov | lo enlaza `libros/fisica-unam/` | Archivar |
| `plantilla/videos/` (3 proyectos HyperFrames: prensa, catapulta, esquiador) | 106 | 24 oct – 16 nov | los retos | Archivar |
| `assets/video/*.mp4` | 4 (**17 MB**, lo más pesado del repo) | 16 nov | los retos. Están en git por la excepción `!assets/video/*.mp4` del `.gitignore`, aunque CLAUDE.md dice «MP4 fuera del repo» | Archivar y quitar la excepción |
| `taller/` (página del garaje en la raíz) | 4 | 29 nov | nadie la enlaza; ella importa `caida-libre/taller/` y `modelos/taller/toon-paleta.js` | Archivar (la sustituye el taller de `plantilla/modelos/taller/`) |
| `videos/` (raíz) | 1 (vacío) | 24 oct | nadie | Archivar |
| `libros/fisica-unam/` | 1 | 16 nov | `index.html` y `biblioteca/` | Se va junto con las láminas, **si** Gato ya no lo publica |

### Documentos viejos

| Qué | Última vez | Ojo |
|---|---|---|
| `docs/plan.md`, `docs/metodologia.md`, `docs/pendientes-fase2.md` | 24 oct | casi vacíos; **CLAUDE.md los nombra** |
| `docs/temas.md` (72 KB) | 6 dic | **CLAUDE.md** pide leerlo al empezar; marca piezas de las láminas |
| `docs/registro-tokens.md` | 28 nov | **CLAUDE.md** lo nombra; sin entradas de diciembre |
| `docs/estilo-codice.md`, `docs/estilo-premium.md`, `docs/diseno-retos.md`, `docs/diseno-laminas-2.md` | 24 oct – 17 nov | describen las láminas y los retos |
| `docs/propuestas/` (26) | 7 dic | propuestas ya decididas; conviene leerlas antes |

Si se archivan, **CLAUDE.md** se tiene que actualizar en el mismo commit: la tabla «Convenciones de carpetas (modelo: prensa-hidraulica)» y las rutas de `docs/` que pide leer. Esa decisión es de Gato.

## 2 · Vigente: no tocar

- **Laboratorio:** `plantilla/interactivos/kit/`, las piezas (balanza, mechero, microscopio-demo, estereoscopio, probeta, termómetro, pH, separación, vacunas, clasifica, dinamómetro, prensa-jeringas, sala-sonidos, sonidos-piezas, ajustes), `plantilla/modelos/` y `plantilla/datos-instrumentos/`.
- **Biblioteca:** `biblioteca/` y `plantilla/biblioteca/`.
- **Historia:** `historia/`.
- **Sitio:** `index.html`, `terminos/`, `aviso-de-privacidad/`, `assets/css/sitio.css`, `assets/js/sitio.js`, `assets/js/paisaje.js` y `assets/logo/`.
- **Compartido por todo:** `assets/fuentes/` (Hanken, Unbounded, Fraunces; las usan historia, el boceto de hoja y Ajustes) y `assets/js/vendor/three-r187/` (el 3D de historia).
- **Taller de herramientas:** `.github/workflows/revisar.yml`, `package.json` (armar, revisar:duenos) y `turno.mjs`.
- `plantilla/codice/` (codice.css y fuentes): CLAUDE.md lo protege, y la portada, la biblioteca, el libro, los retos y los términos cargan `codice/fuentes/eb-garamond.woff2`. Se queda.
- `plantilla/interactivos/encuadre-piezas/`: es una sonda temporal (excepción C2 de `revisar-duenos.mjs`). Se quita cuando C use `CAM.verTodo`, no en esta limpieza.

## 3 · Vigente pero pesado (lo que más llena el repo)

| Qué | Tamaño | Idea, sin urgencia |
|---|---|---|
| `docs/historia/` (128 archivos) | 15 MB | Las capturas de los reportes podrían ir a una carpeta fuera del repo o a un release. |
| `docs/pulido/`, `docs/carriles/`, `docs/rendimiento/`, `docs/fidelidad/` | 4.6 MB juntas | Igual: dejar los `.md` y sacar las capturas viejas. |
| `plantilla/biblioteca/capturas/` | varios de 1–3 MB | Capturas de revisión. Si no las sirve la página, no tienen que estar en el repo público. |
| `historia/tenochtitlan/referencias/` | `planta.png` 3 MB y dos `color.png` de 2 MB (vista 7 y `recorrido-d-…/inicio/`, del mismo tamaño pero distintos) | Son referencias de pintura: se quedan mientras se pinte el 3D. |
| `plantilla/modelos/taller/*.png` | 6 de 1.1–1.4 MB | Son referencias de pintura; las `.webp` ya se sirven. |

## 4 · Amarres: lo vigente que depende de lo viejo

Hay que soltarlos antes de quitar nada:

1. **`plantilla/modelos/taller/toon-paleta.js` importa `plantilla/interactivos/caida-libre/taller/toon.js`** (`TRAMA`, `agregarContorno`), y `plantilla/modelos/taller/ver.html` y `fuentes/diorama.py` también lo citan. Si se archiva `caida-libre/`, se rompe el diorama del taller. Antes hay que pasar `toon.js` a `plantilla/modelos/taller/` y cambiar el import.
2. **`index.html` y `biblioteca/index.html` muestran `contenido/fisica/img/*.svg`** (6 figuras en la portada y 1 en la biblioteca). Antes hay que cambiar esas tarjetas o copiar las figuras a `assets/img/`.
3. **`index.html` enlaza 3 láminas `plus/` y `libros/fisica-unam/`**, y `biblioteca/index.html` enlaza el libro. Hay que quitar esos enlaces en el mismo commit.
4. **`assets/` está mezclado:** solo son viejos `assets/video/` y `assets/img/tarjetas/` (`libro-fisica-unam.webp` y `prensa-hidraulica.svg`). Las fuentes, el vendor de three, el CSS, el JS del sitio y el logo se quedan.
5. **CLAUDE.md** nombra `docs/temas.md`, `plan.md`, `metodologia.md`, `registro-tokens.md` y `estilo-codice.md`, y toma la prensa hidráulica como modelo de carpetas.
6. **La integración continua no depende de las láminas:** `revisar-duenos.mjs` las deja fuera. Aun así, después de mover algo hay que correr `npm run armar:revisar` y `npm run revisar:duenos`, y abrir la portada, la biblioteca y el taller.

## Lo que falta decidir (Gato)

- ¿El libro de física y sus láminas siguen en el sitio público? Si sí, el grupo 1 se queda y solo se archivan `plantilla/figuras/`, `taller/` (raíz), `videos/` y los docs viejos.
- ¿Los MP4 de los retos salen del repo, sí o no? Son 17 MB.
- ¿Las capturas de `docs/` se mueven fuera del repo?
