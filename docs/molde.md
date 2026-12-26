# El molde: hacer una pieza con datos

Una pieza del molde no trae código propio. Trae datos, y `kit/pieza.js` los convierte en una pieza que abre. Un arreglo en el kit llega a todas.
El plan y las fechas están en `docs/propuestas/molde.md`. **Hoy está la parte de adentro.** La página y el `.css` que escribe son provisionales:
la entrada, la pantalla y el ritmo salen de las dos piezas modelo cuando Gato las apruebe.

## Crear una

```
npm run pieza:nueva -- mi-pieza --nombre "Mi pieza" --tipo instrumento --impresion detalle
```

| Tipo | Motores | Para |
|---|---|---|
| `instrumento` | los seis | algo que se toma con la mano |
| `simulador` | todos menos Maitl | algo que se observa y se cambia con botones |
| `actividad` | Tlamatini, Caquiztli y Amatl | tarjetas, casos y decisiones; no baja el 3D |

Para quitar otro motor: `--sin ollin:"por qué no aplica"`. Sin razón, el comando se niega. La razón queda en `motores.json`.

## Qué se llena, en `<id>.json`

| Clave | Qué es | Motor |
|---|---|---|
| `variables`, `derivadas` | el estado: con qué empieza y qué se calcula de él | |
| `cuerpo` | desde dónde se mira y qué parte del modelo sigue a qué número | Tlahcuilo |
| `gestos` y `tacto.json` | qué toma el dedo, topes y muescas | Maitl |
| `mesa` | qué hay, qué le hace la mano y qué se lee | Ollin |
| `sonidos` | qué suena al mover, al llegar al tope, al tocar un botón o al pasar algo | Caquiztli |
| `guia`, `tlamatini` | pasos, misterio, predicción y su porqué | Tlamatini |
| `instrumentos` | con `un_paso`: cómo se llama, qué mide y cómo se usa lo que el paso pide (abajo) | Tlamatini, Maitl |
| `coleccion` | qué se descubre y cuándo | Amatl |
| `momentos` | lo que pasa y con qué fuerza: cómo suena y cómo vibra (abajo) | Ollin, Maitl, Caquiztli |
| `minijuegos` | juegos de una sola idea que se abren desde un paso (abajo) | Tlamatini |
| `lecturas`, `acciones` | textos que cambian y lo que hace cada botón | |
| `impresion`, `receta` | nivel de la regla 13; gancho, sorpresa y vida real | |
| `recorrido` | cómo se hace la práctica, en 6 acciones o menos: con esto la prueba la completa sola | |
| `fuentes` | de dónde sale cada dato | |
| `ejemplo` | qué partes siguen siendo de muestra; se quitan al cambiarlas | |

En los textos, `{lectura_N:2}` escribe ese número con dos decimales. Las condiciones se escriben como en Guíame: `lectura_N > 0 y quieto`.
Con más detalle, cada conector (`kit/pieza/<motor>.js`) explica sus datos en su encabezado.

## Práctica paso a paso (`"practica": "un_paso"`)

Es la de la probeta: un paso a la vez, arriba y en grande. En prueba, solo en la copia del dinamómetro (`dinamometro-molde`), que sirve de ejemplo.
En el `.js`: `conPractica()`, `conMarca()` si hay predicción sobre la escala y `conLectura()` si se lee.

**Leer la escala.** El alumno pone el número en una cinta que gira con el dedo; nunca se le dice antes.

```json
{ "id": "lee_aluminio", "titulo": "¿Cuánto marca?", "texto": "Busca el disco rojo.", "vista": "cerca", "boton": "Eso marca",
  "lee": { "control": "leo_N", "valor": "marca_N", "division": 0.1, "unidad": "N", "que": "el disco rojo", "guarda": "peso_aluminio", "vista_lejos": "escala" } }
```

- `control`: una variable con `min`, `max` y `nombre`, y en `tacto.json` un control `desliza` con muescas del tamaño de la división.
- `division`: la rayita más chica. Vale la más cercana; si la aguja quedó entre dos, valen las dos.
- `guarda`: con ese nombre se usa SU lectura en textos, predicciones, colección y cuaderno.
- Si no coincide, su marca aparece en la escala junto a lo que de verdad marca. Desde la segunda vez, la marca se mueve con la cinta.
- `propio.js` dice dónde está la escala: `enEscala(control, valor)` → `{ izq, der }`. Sirve vertical u horizontal.

**La cámara se acerca a leer.** Una vista puede seguir a un número: `"sigue": { "con": "marca_N", "metros": [0, -0.02, 0] }`. Además, en todas las
vistas el alumno se acerca con dos dedos, con la rueda o con dos toques.

**Una parte, de cerca.** Para lo que se mueve tan poco que de lejos no se ve (una aguja, la curva del agua, un hilo de termómetro), `cuerpo.detalles` enseña
en un círculo el modelo de verdad, con una segunda cámara y el mismo lienzo (`kit/pieza/detalle.js`):

```json
"detalles": { "aguja": { "mira": [0.1255, 0.108, -0.2422], "desde": [0.205, 0.108, -0.2247], "radio": 0.0104, "solo": "balanza" } }
```

`radio` es cuánto se ve alrededor de ese punto, en metros. La cámara va a la altura de lo que se lee: así no engaña la perspectiva. `propio.js` dice en qué lugar de la
pantalla va (`TL().detalle("aguja", () => ({ x, y, r }))`) y dibuja el borde y los textos. Si `real` es falso, la pieza pone su dibujo: nunca queda un círculo vacío.

**Lo que puede pasar.** `desvios` son pasos que solo salen si algo pasó; no alargan el camino de los demás. Un paso manda a uno con `"desvia"`
(mientras se hace) o `"al_salir"`: `[{ "si": "abs(cero_mm) > 1", "ve_a": "quita_aluminio" }]`. El desvío termina con `"ve_a"`: otro desvío, un paso que se
repite, o `"regresa"`.

## Un solo momento

Cuando algo pasa (la piedra toca el agua, topa con el fondo), se avisa **una vez**: qué, dónde, con qué fuerza y cuándo. Todos los motores lo reciben en
el mismo cuadro y responden con esa fuerza. Suave: olas chicas y sonido bajo. Fuerte: salpicadura y golpe. Nadie usa un efecto fijo.

```json
"momentos": {
  "entra_al_agua": { "suena": "solido.entra", "vibra": 14, "fuerte": 40 },
  "toca_el_fondo": { "suena": "solido.fondo", "vibra": 20, "fuerte": 40 }
}
```

- La clave es el evento de Ollin. `fuerte` dice qué dato de ese evento ya es fuerza 1; aquí, 40 cm/s. Si siempre es igual, `"fuerza": 0.5`.
- `suena` está en `kit/sonidos/eventos.js`. `vibra` son milisegundos con fuerza 1.
- Lo que se ve (olas, gotas) lo dibuja la pieza en `propio.js`: `momento({ que, donde, fuerza, cuando }) { … }`.
- Un paso de la guía puede responder: `"al_entra_al_agua": { "variable": valor }`.
- Lo que cuelga de un hilo (Maitl, control `cuelga`) avisa solo: `entra_agua`, `hundido`, `sale_agua`, `topa`, `fondo` y `tensa`, ya con su fuerza; no llevan `fuerte`. Si Ollin también avisa ese hecho, se declara uno de los dos.
- Si lo sabe la pieza y no Ollin: `P.momento({ que, donde, fuerza })`.

## Minijuegos

Uno explica **una** idea en 20 a 60 segundos y devuelve al alumno a donde estaba. Qué se escribe y qué entrega: `docs/minijuegos.md`.
En la página van `kit/minijuego.css`, un lugar `data-minijuego` junto al texto del paso y otro `data-minijuegos` dentro de «¿Por qué?».
En el `.js`: `conMinijuegos({ "mi-juego": () => import("./mini/mi-juego.js") })`, al final de `motores`.

`P.pausar()` y `P.seguir()` detienen la pieza y la siguen igual, número por número. Sirven también fuera de los minijuegos.

**Si algo no cabe en datos,** va en `propio.js`, un conector más. Si dos piezas necesitan lo mismo, sube al kit.

## Cómo se revisa

- `npm run revisar:piezas`, sin abrir Chrome. Falla si falta un motor sin razón, si una condición o un botón no se entienden, si no hay nada
  que mover, si falta un porqué, si un dato no tiene fuente o si queda ejemplo.
- `probar-<id>.mjs`, en Chrome y con turno. Es la misma prueba para todas (`molde-pruebas.mjs`) y sale de los datos: lectura en 360, 433, PC y
  proyector, la mano en los tres niveles de dibujo, y la práctica completa. GitHub la corre sola; no hay que anotarla.
- `npm run revisar:lectura -- <id>`, con turno. Mide en la imagen final si se lee cada texto, número y raya, en los cuatro tamaños. Cada pieza nace
  con `contenido/lectura/<id>.json`; si el modelo trae números, rayas o letreros, ahí se declaran (cómo: `contenido/lectura/LEER.md`). La hizo E.
  Sin tarjeta gráfica, el 3D sale «sin confirmar».
- `probar-momento.mjs`, sin Chrome: la misma piedra, suave y fuerte; y la pausa.
- `probar-molde.mjs` prueba el molde: crea una pieza de cada tipo fuera del repo y corre la prueba de cada una. `LECTURA=si` agrega la de lectura.

**Lo que no revisa nadie más que una persona:** si la pieza da ganas de abrirla (regla 1). Una pieza en verde puede ser aburrida.

## Lo que todavía no hace

- Girar la mesa. Acercarse sí se puede, con `un_paso`.
- Con `un_paso`, los extras opcionales: tabla, resumen y «Ponte a prueba».
- El comando solo conecta el módulo de fuerzas de Ollin. Para otro, cambia en el `.js` de la pieza lo que va en `conOllin`:

| Tema | `modulos` | `calibracion` |
|---|---|---|
| Fuerzas, balanza, prensa | `[mecanica]` | `calibracion-mecanica.json` |
| Calor, hervor, gas | `[termico]` | `calibracion.json` |
| Mezclas y pH | `[termico, materia]` | `{ ...calibracion.json, ...calibracion-materia.json }` |
| Lentes y enfoque | `[optica]` | `{}` |
| Agua que sube al meter algo | `[fluidos]`, con `dtMs: 5` | no lleva |
| Agua que entra o sale de una célula | `[osmosis]` | no lleva |
| Gotas y papel bajo el cubreobjetos | `[laminilla]`, antes de `osmosis` | no lleva |

- La evidencia de errores y «Ponte a prueba» no están conectados.
- La predicción que se queda en la escala y su distancia al resultado: sale de la probeta cuando Gato la apruebe.

## Presentar el instrumento

**La regla: ninguna práctica pide usar un instrumento sin haberlo presentado.** Salió de la primera prueba con una persona de fuera (25 dic): los gráficos le
gustaron, pero no supo cómo se llamaba el instrumento ni cómo se usaba, porque la pieza empezaba dando instrucciones.

Instrumento es con lo que se mide, se mira o se prueba. Un vaso o una cucharadita no se presentan: basta decir su nombre en el paso.

1. **Una frase:** cómo se llama y qué mide.
2. **Un gesto libre,** sin respuesta correcta. Si se pasa, topa; nada se daña.
3. **El nombre de cada parte** sale al moverla o tocarla, uno a la vez y junto a ella. Nunca todos juntos. Se queda lo que toma leer el nombre y su frase (375 ms por palabra), contado desde que se ve en pantalla: en un celular lento sale más tarde, pero sale.
4. **Después, la pregunta.** El segundo instrumento se presenta igual, más corto, justo antes de usarlo.

Límites: dos renglones por pantalla, unos 15 segundos, se puede saltar y no se repite a quien ya lo hizo. No adelanta la respuesta de la práctica.

Se escribe en los datos y va con `conPresenta()` junto a `conPractica()`:

```json
"guia": [{ "id": "pregunta", "usa": "dinamometro" }],
"instrumentos": [{ "id": "dinamometro", "titulo": "Este es un dinamómetro", "texto": "Mide con qué fuerza lo jalas.", "vista": "conoce_dinamometro",
  "gesto": { "palabra": "Jala", "en": [-0.1, 0.219, 0], "sigue": { "con": "disco_N", "metros": [0, -0.02, 0] }, "hacia": [0, -1, 0],
             "mueve": "jalon_N", "max": 6, "hecho": "jalon_N > 1.2", "topa": { "si": "disco_topa > 0.5", "momento": "topa", "dice": "¡Topó! Hasta aquí mide." } },
  "partes": [{ "nombre": "Gancho", "hace": "De aquí se jala o se cuelga.", "sale": "jalon_N > 0.05", "en": [-0.092, 0.219, 0], "sigue": { "con": "disco_N", "metros": [0, -0.02, 0] } }] }]
```

- **`usa`** va en cada paso que pide hacer algo. La presentación entra sola antes del primero que lo usa; no se pone en la guía.
- **`mueve`** es el número que cambia el dedo. Al soltar regresa a su lugar. Si la pieza ya sabe mover esa parte (las pesitas), se deja sin `mueve` y solo se señala.
- **Las partes:** `en` es un punto del modelo, dos si es algo largo, o `nodo` con su nombre en el modelo. `lado` dice dónde va el nombre (`der`, `izq` o `arriba`) y `lejos` a cuántos px: se eligen para que ni el nombre ni su raya tapen números u otra parte.
- **`gesto.en`** es el centro de lo que se toma: ahí se pone el dedo.
- Al salir, todo regresa a como estaba. La práctica empieza igual, con o sin presentación.
- Quien la hizo no la vuelve a ver en ese aparato, ni en otra pieza que use el mismo `id`. Quien la saltó la verá en su siguiente visita. «Terminar clase» lo borra.
- El botón **«Conocer»** la enseña otra vez y regresa al mismo paso, sin mover nada. Se esconde mientras se lee la escala.
- Para pruebas: `?conoce=0` no la enseña y `?conoce=1` la enseña siempre.

`npm run revisar:piezas` falla si una pieza `instrumento` no presenta con qué se mide, si un paso pide hacer algo y no dice con qué, o si un texto no cabe.
