# Cómoda a la primera: el contrato

Decisión de Gato, 28 dic 2026, después de usar el microscopio: que cualquier práctica se entienda y se use bien a la primera, sin adivinar.
Cada pieza declara lo suyo en `plantilla/interactivos/<pieza>/comodidad.json`; los motores lo leen y una prueba lo comprueba.

## Las diez reglas

| | Regla | Qué comprueba la prueba en pantalla |
|---|---|---|
| 1 | Se sabe qué hacer y dónde | La frase dice el lugar, y la parte se señala antes de 1.5 s |
| 2 | Nadie lo hace por ti | El botón principal no cambia nada del paso, ni con la tecla Tab |
| 3 | Se mueve siempre | En cada paso se arrastra todo lo que se ve; lo que no se mueve tiene que decir por qué |
| 4 | El dedo mueve lo que toca | Al tocar una parte se mueve esa y ninguna otra |
| 5 | Cada mano, su oficio | El letrero dice qué hace el control, no solo su nombre |
| 6 | Si espera, lo dice | Se levanta el dedo a medio camino: no se suelta, y en 2 s algo lo avisa |
| 7 | Nada tapa ni se asoma | Nada cubre el control del paso; al abrir, nada aparece y se va solo |
| 8 | Los ojos descansan | La cámara no se mueve sola y no hay grandes zonas en blanco puro (límite provisional) |
| 9 | Hay algo que encontrar | Arrastrar la imagen la recorre, y hay tres cosas declaradas que descubrir |
| 10 | Lo aprobado sigue ahí | Cada parte que Gato aprobó sigue donde se anotó |

## Usarla

```
npm run revisar:comodidad -- mi-pieza --datos                  sin Chrome: qué falta declarar
CARRIL=<tuyo> node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "revisar-comodidad" "node plantilla/modelos/kit-instrumentos/fuentes/revisar-comodidad.mjs mi-pieza --anchos 433"
```

Dice cuatro cosas distintas: **bien**, **MAL**, **por ver** (se midió y decide una persona) y **sin dato** (no se declara o no se pudo medir).
«Sin dato» no es aprobado, y pasar todo tampoco: eso lo dice Gato. La tabla de todas las piezas está en `docs/comodidad-piezas.md`.
`probar-comodidad.mjs --chrome` prueba la prueba: una pieza de juguete buena pasa, y con cada falla puesta a propósito falla justo esa regla.

### Se equivoca a propósito

`--partes errores`. En cada paso que pide algo: mueve otra parte y toca lo vacío, se detiene a la mitad y suelta, y jala el control más allá de su tope. Falla si el paso ya no se puede hacer, si la práctica brinca a otro, si lo hecho se pierde solo, si el tope no dice su frase o si ahí se atora.
No ve: dos dedos a la vez, girar el celular a medio paso, si la frase ayuda de verdad, ni una pieza que no declara su contrato.

### Lo que ya regresó una vez (R1 a R9)

De `errores-del-microscopio.md`, sección 1. Cada uno tiene una prueba que falla si vuelve, en cualquier pieza con contrato.

| # | Qué regresó | Qué lo cuida | Qué no ve |
|---|---|---|---|
| R1 | El dedo mueve otra cosa | `uso`: en cada paso toca todo lo que se ve y mira qué valor cambió. Regla 4 | dos dedos a la vez |
| R2 | No se puede explorar | `uso`: arrastra la imagen en cada paso de `dedo.imagen.pasos` y en el último. Regla 9 | si lo que se encuentra vale la pena |
| R3 | El tope no tiene salida | `errores`: lleva el control a sus dos topes; lo dice, y de regreso responde. Regla 6 y 3 | si desde ahí se puede terminar el paso: eso es de cada pieza |
| R4 | No se sabe qué tocar ni dónde | datos: la frase dice «dónde»; `uso`: se lee en pantalla; `ayuda`: la seña sale antes de 1.5 s. Regla 1 | si un alumno la entiende |
| R5 | Un botón hace el paso | `uso`, con la tecla Tab y con «Mover con botones» prendido. Regla 2 | |
| R6 | Lo que se lleva atraviesa cosas | `errores`: lo lleva en línea recta y rápido, y mira cada cuadro (`choque.js`). Regla 7 | la mano, y roces de menos de 1.5 mm |
| R7 | Color crema | `revisar:reglas` en los estilos; `carga`: la imagen de portada, límite 5 %; datos: que sea del modelo de hoy. Reglas 7 y 8 | la pintura del modelo 3D y si el tono gusta |
| R8 | Sonidos de otro objeto | datos: si el objeto tiene su grabación y suena otra, falla (`sonidos.mjs`). Regla 10 | cómo se oye. Eso lo dice Gato |
| R9 | Pasa las pruebas y falla en el celular | `errores`: toca otra cosa, se detiene a la mitad y se pasa del tope | un celular de verdad, y lo que a nadie se le ocurrió |

## Pieza nueva

```
npm run pieza:nueva -- --hoja comodidad.json                    la hoja en blanco
npm run pieza:nueva -- mi-pieza --comodidad comodidad.json      la pieza; si falta algo, no se crea y dice qué
```

Para que nazca moviéndose y sonando, cada control lleva también `recorrido` y, si no te sirve el sonido de siempre, `suena` (abajo).
Un ejemplo completo: `plantilla/modelos/kit-instrumentos/plantilla-pieza/comodidad.json`.

## Lo que Gato aprobó

`docs/aprobadas-por-gato.json`. `piezas`: una pieza entera, después de usarla. `partes`: un sonido, una vista, una frase.

```json
"aguja-de-cerca": { "pieza": "dinamometro-molde", "que": "qué es", "fecha": "2026-12-26", "dijo": "sus palabras, tal cual",
  "comprueba": [{ "archivo": "ruta desde la raíz", "dice": ["un trozo de código que solo está si la parte está"] }] }
```

- Solo se anota con sus palabras. Si no las hay, va en `por_confirmar`: se busca y se avisa, pero no cuenta como aprobada.
- Si una parte desaparece, `npm run revisar:piezas` falla, y esa corre sola en GitHub.
- Si Gato pide cambiarla, se cambia el registro en el mismo commit, con lo que dijo.
- La prueba ve que la parte siga en el código. No ve ni oye si quedó igual.

## Una sola lista de reglas

Qué valores se aceptan vive en `kit/contrato.js` y en ningún otro lado. La leen `pieza:nueva` (crea), `revisar:comodidad`, `revisar:frases` y `revisar:piezas` (revisan) y Maitl, la mano y la guía (mueven). Un valor nuevo se agrega ahí.

- `dedo.vacio`: `mitades`, `nada` o `gira_la_vista`. No acepta el nombre de un control. Si las mitades no son los dos tornillos, `dedo.mitades`: `{ "enfocar": { "izquierda": "micro", "derecha": ["carroX", "carroY"] } }`.
- `nombres`: qué parte del modelo es cada palabra de las frases. `vista`: desde dónde se mira cada paso, con su `cuadro` y su `posicion`; en una pieza del molde, `{ "molde": true }`. Son obligatorios; en una pieza nueva los pone la fábrica si faltan.
- Un paso que está en `comodidad.json` y no en la práctica, o al revés, es falla. `de` dice a qué paso de la práctica pertenece un texto.

## Dónde vive
Un solo archivo por pieza: `plantilla/interactivos/<pieza>/comodidad.json`. En el molde, los motores lo leen en `P.comodidad`.

```json
{
  "contrato": 1,
  "controles": {
    "macro": { "nombre": "Tornillo grande", "tecnico": "macrométrico", "tipo": "tornillo_grande", "nodo": "micro_tornillo_macro",
               "sale": [1, 0, 0], "punto": [0.03, 0, 0], "dos_lados": true, "tope": "Hasta aquí sube. Sigue con el chico.",
               "oficio": { "hace": "Acerca la muestra", "mueve": "la platina, mucho", "para": "acercarla al objetivo", "cuando": "primero, mirando de lado" },
               "distingue": { "micro": "El grande acerca; el chico afina." } }
  },
  "dedo": {
    "vacio": { "platina": "mitades" },
    "imagen": { "mueve": ["carroX", "carroY"], "pasos": ["enfocar"] },
    "todavia_no": [ { "control": "laminilla", "pasos": ["platina"], "dice": "Déjala ahí: ya está en la luz." } ],
    "en_la_mano": { "laminilla": "Sigue en tu mano. Llévala a la platina." },
    "parece": [ { "nodo": "micro_foco", "control": "interruptor", "dice": "Se prende con el botón naranja." } ]
  },
  "pasos": [
    { "id": "luz", "tipo": "accion", "accion": "Prende la luz", "donde": "El interruptor, a la derecha de la base.",
      "para": "La luz atraviesa la muestra y llega a tu ojo.", "senala": "interruptor", "usa": ["interruptor"], "mira": ["foco"],
      "lado": { "dice": "derecha", "de": "base" }, "boton": null, "alternativo": "Prender la luz",
      "meta": null }
  ],
  "encontrar": {
    "cebolla": { "puntos": [ { "id": "nucleo-foto-40", "nombre": "El núcleo", "vista": "foto", "aumento": 40, "en": [0, 0], "mide_um": 18, "pregunta": "¿Todas las células tienen uno?" } ],
                 "no_esta": [ { "que": "burbuja de aire", "vista": "foto", "porque": "…" } ] }
  }
}
```
Todas las frases del ejemplo son borrador: la redacción es de E y la última palabra, de Gato.

## Quién lee cada dato
| Dato | Lo escribe | Lo lee | Para qué | Regla |
|---|---|---|---|---|
| `controles.*.tipo`, `nodo`, `sale`, `punto`, `dos_lados` | la pieza | mano (C), Maitl (A) | mano, postura y qué parte manda bajo el dedo | 4, 5 |
| `controles.*.dice` | la pieza; palabras de E | interfaz (F) | qué se dice la primera vez que se usa, en 11 palabras. Opcional: sin él se arma «lo que hace para …» con su oficio | 5 |
| `controles.*.recorrido` | la pieza | la fábrica | de cuánto a cuánto se mueve: `{ "min": 0, "max": 5, "unidad": "N", "cada": 0.1, "inicial": 0 }`; `cada` son las muescas. Opcional en una pieza que ya existe | 3 |
| `controles.*.suena` | la pieza | la fábrica | `{ "mueve": "metal · girar", "tope": "metal · golpe" }`. Opcional | 5 |
| `controles.*.nombre`, `oficio.hace` | la pieza; palabras de E | interfaz (F) | el rótulo: qué hace, en 4 palabras | 5 |
| `controles.*.oficio.mueve`, `oficio.para`, `oficio.cuando`; `controles.*.distingue` | la pieza; palabras de E | Tlamatini (E), interfaz (F) | explicarlo la primera vez que se usa | 5 |
| `dedo.vacio`, `dedo.imagen` | la pieza | Maitl (A) | qué hace el dedo en lo vacío y sobre lo que se ve | 3, 4, 9 |
| `dedo.todavia_no` | la pieza; palabras de E | Maitl (A) lo sabe, F lo enseña | si algo espera, decir por qué | 3 |
| `dedo.en_la_mano` | la pieza; palabras de E | Maitl (A) cuenta 2 s, F lo enseña | que nada parezca trabado | 6 |
| `controles.*.tope` | la pieza; palabras de E | Maitl (A) lo sabe, F lo enseña | qué se dice cuando ya no gira más, y hacia dónde seguir | 6 |
| `controles.*.posiciones` | la pieza | interfaz (F), Tlamatini (E) | en una corona, cuál es cada lugar: `[{ "es": "4×", "se_reconoce": "la raya roja" }]` | 5 |
| `dedo.parece` | la pieza; palabras de E | Maitl (A) lo sabe, F lo enseña | qué contesta lo que uno toca por error | 3 |
| `pasos.*.meta` | la pieza | interfaz (F) | qué se acerca y hacia dónde, para enseñar cuánto falta: `{ "que": "la platina", "hacia": "el objetivo" }` | 6 |
| `pasos.*.accion`, `donde`, `para` | la pieza; palabras de E | Tlamatini (E), interfaz (F) | la frase con su lugar | 1 |
| `pasos.*.senala` | la pieza | interfaz (F), Tlamatini (E) | qué se señala al llegar: un control o un letrero de la pantalla | 1 |
| `pasos.*.usa` | la pieza | Tlamatini (E) | qué control se explica la primera vez | 5 |
| `pasos.*.lado` | la pieza | Tlamatini (E) | que «a la derecha» sea cierto | 1 |
| `pasos.*.mira` | la pieza | interfaz (F), cámara (A) | lo que nada debe tapar | 7, 8 |
| `pasos.*.boton`, `alternativo` | la pieza | interfaz (F) | separar seguir de hacer | 2 |
| `pasos.*.manos` | la pieza | mano (C), Maitl (A), interfaz (F) | qué hace cada mano a la vez: `{ "izq": ["micro"], "der": ["carroX", "carroY"], "zurdos": "igual" }`; `zurdos` es `igual` o `espejo` | 5 |
| `segunda` | la pieza | Tlamatini (E), interfaz (F) | una segunda parte que se puede dejar: `{ "opcional": true, "despues_de": "guardado", "invita": "Ver más de cerca", "pasos": ["diez", …] }`. Sus pasos van en `pasos`, con `"parte": 2` | 2 |
| `encontrar` | la pieza (B) | Tlamatini (E), Amatl | qué hay que descubrir | 9 |
| `docs/aprobadas-por-gato.json`, `partes` | D, con palabras de Gato | `revisar:comodidad` y `revisar:piezas` | que no se pierda | 10 |

Caquiztli y Ollin no leen nada nuevo.

## Reglas de los datos
1. **Un control que se mueve en la vida real se mueve siempre.** Lo que no esté en `todavia_no` debe responder en todos los pasos.
2. `tipo` del control: `tornillo_grande`, `tornillo_chico`, `perilla`, `palanca`, `boton`, `corona`, `se_lleva`, `desliza` o `pantalla` (una tarjeta o un botón de la práctica; lleva `elemento` en lugar de `nodo`). La mano no se escribe: la decide el kit. Dos parecidos llevan `distingue`; los dos tornillos cuentan como parecidos.
3. `tipo` del paso: `pregunta`, `accion` o `logro`. En una acción son obligatorios `accion`, `donde`, `para`, `senala`, `usa`, `mira` y `boton`; `accion` y `donde` suman 11 palabras o menos.
4. `boton` es `null` o `{ "dice": "Empezar", "hace": "empieza" }`. `hace` solo puede ser `empieza`, `confirma` o `sigue`. Lo que hace la acción va en `alternativo`, que nunca sale en el botón principal.
5. Una pieza sin nada que explorar lo dice: `"encontrar": { "no_aplica": "la razón" }`. Igual con `dedo.imagen`. Sin razón, falla.
6. Todo control que se nombre en `dedo` o en `pasos` tiene que estar en `controles`.
7. `tope` es obligatorio en tornillos, perillas y palancas; si de verdad no tiene, `{ "no_aplica": "la razón" }`. `posiciones` es obligatorio en una corona. `sale`, hacia dónde sale el control, es obligatorio en todo lo que se toma con la mano: sin eso no sabe por dónde tomarlo. `parece` y `meta` son opcionales.
8. Cada frase se escribe una sola vez. En el molde, los pasos de la guía toman de aquí su acción y su lugar.

## Cómo se agrega una revisión
- **Datos, sin Chrome:** un archivo en `plantilla/modelos/kit-instrumentos/fuentes/comodidad/<tema>.mjs` con `export function revisar({ id, dir, C }) { return [{ regla: 5, dice: "…" }]; }`. `C` es el `comodidad.json` ya leído. Vacío quiere decir bien; `sinDato: true` en un renglón quiere decir que no se pudo comprobar. Puede ser una promesa. `revisar:comodidad` los llama a todos.
- **La imagen de espera** (`comodidad/portada.mjs`, regla 7): tiene que ser del modelo que se va a usar. Se toma con `hacer-portada.mjs`; si el modelo cambia después, falla.
- **En pantalla:** la página presta `window.__comodidad`. En `comodidad/en-pagina.js` ya hay un lector para el microscopio de hoy, otro para el molde y otro para las piezas que nacen con la interfaz nueva, así que nadie espera por esto; si su pieza presta el suyo, manda ese.

| Función | Regresa |
|---|---|
| `pasos()`, `acciones()`, `paso()`, `frase()` | todos los pasos, los que piden algo, en cuál va y qué dice |
| `irA(id)` | pone la práctica en ese paso, con lo anterior ya hecho |
| `controles()` | `{ id: { x, y, ve } }`: dónde está en la pantalla y si se ve |
| `estado()`, `valores`, `mueveImagen` | cuánto vale todo, qué valores son de cada control y cuáles mueve la imagen |
| `lleva()`, `tomar()` | qué trae en la mano; dónde se toma algo para probarlo |
| `imagen()`, `camara()`, `quieta()` | la caja de lo que se explora; a dónde mira; si ya llegó |
| `senal()`, `rotulos()`, `principal()` | si algo señala la parte; qué dicen los letreros; el botón azul |

