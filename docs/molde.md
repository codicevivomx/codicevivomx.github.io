# El molde: hacer una pieza con datos

Una pieza del molde no trae código propio. Trae datos, y `kit/pieza.js` los convierte en una pieza que abre. Un arreglo en el kit llega a todas.
El plan y las fechas están en `docs/propuestas/molde.md`. **La pantalla ya es la de «Ojos y manos»** (28 dic): los botones, los letreros y la frase son de
`kit/ojos-y-manos.js`; quién dice qué, de `kit/pieza/interfaz.js`; el salón y la mesa, de `kit/pieza/interfaz.css`. El `.css` de la pieza nace vacío.

## Crear una

Primero, el contrato de comodidad (`docs/comodidad.md`): qué se mueve y para qué, la frase con su lugar y qué hay que encontrar.
Sin él, o si le falta algo, la pieza no se crea.

```
npm run pieza:nueva -- --hoja comodidad.json
npm run pieza:nueva -- mi-pieza --comodidad comodidad.json --nombre "Mi pieza" --tipo instrumento --impresion detalle
```

Con otro modelo, `--modelo <pieza que ya existe>`: usa el suyo sin copiarlo y esconde lo que el contrato no nombra. Si una parte no está en ese modelo, dice cuáles hay.

**Lo que sale del contrato sin tocar código:** los controles y su recorrido, el tacto, los sonidos, los pasos con su acción y su lugar, la seña, el letrero que dice
qué hace cada control, la mano que le toca, el aviso del tope y el encuadre. **Lo que falta escribir** dice «Escribe…» y está en la lista `ejemplo`: la pregunta, la
predicción, el porqué, la mesa de Ollin, qué se descubre y las fuentes. Mientras siga ahí, `revisar:piezas` no la deja pasar.

Crear una pieza **no cambia nada de las demás**: ni el kit ni sus paquetes. Solo se arma la nueva.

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
| `sonidos` | qué suena al mover, al llegar al tope, al tocar un botón o al pasar algo. `eventos` dice cuál es cada uno, «material · acción»: `{ "perilla.gira": "metal · girar" }` (vocabulario: `kit/caquiztli-nucleo.js`) | Caquiztli |
| `comodidad.json` | qué hace cada control, qué se dice y dónde, qué hay que mirar y qué encontrar. La acción y el lugar de cada paso de la `guia` salen de aquí | todos |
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

**Guardar la hoja.** El paso final lleva `"boton_hace": "guardar"`. El botón dice «Guardando…» y solo pasa a «Guardado» cuando la hoja ya está en el cuaderno.
Si falla o tarda más de 10 s, el título y el texto lo dicen, y el botón queda en «Volver a guardar». La pieza no hace nada: ya viene en `practica.js`. Una prueba espera el
texto «Guardado»; no lo busca al instante de tocar. Se prueba con `probar-guardar-molde.mjs`.

**Lo que puede pasar.** `desvios` son pasos que solo salen si algo pasó; no alargan el camino de los demás. Un paso manda a uno con `"desvia"`
(mientras se hace) o `"al_salir"`: `[{ "si": "abs(cero_mm) > 1", "ve_a": "quita_aluminio" }]`. El desvío termina con `"ve_a"`: otro desvío, un paso que se
repite, o `"regresa"`.

## Llevar, equilibrar y mezclar (27 dic, para «La sal que ya no se ve»)

Ejemplo que abre: `kit/ejemplos/balanza-molde.html`. El dinamómetro aprobado no usa nada de esto; sigue con lo suyo en `propio.js`.

**Llevar algo a su lugar.** Con `conMano(tacto)` y `conLleva()`. Lo tomado se queda en la mano hasta tocar «Soltar».

```json
"mano": { "objetos": { "aluminio": { "nodo": "cilindro_aluminio", "nombre": "el aluminio" } },
          "superficies": [{ "id": "platillo", "nodo": "balanza_platillo", "sube": 0.0032, "radio": 0.06, "pesa": "masa_platillo_g" }] }
{ "id": "lleva", "lleva": { "que": "aluminio", "a": "platillo" }, "se_cumple": "aluminio_en == platillo", "reposo_ms": 900 }
```

- Un aro señala qué se toma; un camino, a dónde va. Ya en la mano, el aro de su lugar se pone verde cuando se puede soltar ahí.
- «Soltar» va abajo: de vidrio mientras se lleva algo y azul cuando está sobre un lugar donde se puede dejar y soltarlo ahí es lo que pide el paso: su `se_cumple` nombra `<objeto>_en` o la variable que pesa, o soltarlo en ese instante lo cumpliría (`mano_lleva == nada`, `en_mano == 0`). Si no, no va azul: con sal en la cucharadita no; ya vacía, sí. Un paso puede decidirlo con `"lleva": { …, "suelta": false }`. Mientras tanto los demás botones van oscuros: es el único azul.
- Lo que queda en el platillo se mueve con él, también con cuadros lentos (Maitl 2.4.0). La página no hace nada.
- Estado nuevo: `mano_lleva` (el objeto o `nada`) y `<objeto>_en` (`mano`, `aire`, `mesa` o la superficie).
- `"toma": ["aluminio"]`: qué se puede tomar en ese paso. Un paso con `lee` u `opciones` lleva `"toma": []`; si no, «Soltar» ocuparía su lugar. El revisor lo dice.

**Equilibrar la balanza.** Con `conBalanza()`. En el paso o en la presentación: `"pesitas": true`, las tres; `"pesitas": ["jinete_10"]`, solo la fina: las otras no se
mueven aunque las jalen. Trae el aro en la que toca, sus números en grande, el teclado y la aguja de cerca (`"aguja": true` la enseña sin pesitas que mover).

```json
"balanza": { "bien": 0.05, "escala": ["leo_g", "marca_masa"], "vista": "fina" }
```

- Es opcional. `bien`: a cuántos gramos el aro se quita y el círculo se pone verde (0.25 con todas, 0.05 con solo la fina).
- `escala`: lo que se lee o se marca en la regla de la pesita fina, y `vista`, dónde se ve. Lo que lee `lee` se agrega solo. Ya no hace falta `enEscala` en `propio.js`.
- Pide `desequilibrio_g` y `aguja_grados` en `mesa.lee`, y cada pesita en `variables`, `tacto.json` y `cuerpo.mueve`.

**Un botón que espera.** `"boton": "Ya la vi", "boton_si": "aguja_quieta"`: sale cuando eso ya pasó y se queda. Mientras, su lugar está apartado y nada brinca.
La aguja tarda un poco en empezar a moverse; con `"aguja_quieta durante 1 s"` el botón no sale antes de tiempo.

**Una balanza que pesa lo que hay en el vaso.** Ollin lleva la cuenta de lo que hay, se vea o no, y la balanza la usa:

```json
"mesa": {
  "cosas": [{ "id": "vaso", "tipo": "objeto", "con": { }, "trae": { "agua_g": 50 } }, { "id": "pesas", "tipo": "balanza", "con": {} }],
  "calibra": { "termico.disolver": { "quieta_1_s": 0.0009, "revuelta_1_s": 0.1 }, "termico.k_e_kg_s_m2_Pa": 4e-9 },
  "mano": [{ "cosa": "pesas", "pon": { "carga_g": "masa_vaso_g + 12.6", "pesas_g": "jinete_500 + jinete_100 + jinete_10" } }],
  "lee": { "masa_vaso_g": "vaso.masa_g", "sal_a_la_vista_g": "vaso.solido_g.sal", "desequilibrio_g": "pesas.desequilibrio_g", "aguja_grados": "pesas.angulo_grados", "aguja_quieta": "pesas.quieto" }
}
```

- `vaso.masa_g` es el vaso con todo lo que trae; `trae`, con qué empieza y a qué regresa con «Otra vez».
- `calibra` cambia números solo en esa pieza. `termico.disolver` es opcional: sin él, disolver es la misma cuenta de siempre.
- En el `.js`, la aguja con su propio reloj: `conOllin({ modulos: [termico, materia], calibracion: { ...CALOR, ...MATERIA }, aparte: { modulos: [mecanica], calibracion: MECANICA, dtMs: 5 } })`.
  Así `P.motores.Ollin.M.adelantar(3600, 15)` acelera el agua y no la aguja.
- Lo que hace la mano se pide a ese mundo: `M.pasar`, `M.revolver`, `M.agitar`.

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
- `suena` está en `sonidos.eventos` de la pieza, o en `kit/sonidos/eventos.js`. `vibra` son milisegundos con fuerza 1.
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
  Desde el 31 dic también prende «Letra grande» a 360 y 433: frases, letreros y botones tienen que crecer, y nada se encima (`letra-grande.mjs`).
  En una pieza que no nació del molde: `probar-letra-grande.mjs <id>`, con turno.
- `npm run revisar:lectura -- <id>`, con turno. Mide en la imagen final si se lee cada texto, número y raya, en los cuatro tamaños. Cada pieza nace
  con `contenido/lectura/<id>.json`; si el modelo trae números, rayas o letreros, ahí se declaran (cómo: `contenido/lectura/LEER.md`). La hizo E.
  Sin tarjeta gráfica, el 3D sale «sin confirmar».
- `probar-momento.mjs`, sin Chrome: la misma piedra, suave y fuerte; y la pausa.
- `probar-sal-balanza.mjs`, sin Chrome: la balanza pesa el vaso, la sal quieta y revuelta, y lo que revisa el molde. `probar-balanza-molde.mjs`, en Chrome
  y con turno: llevar, equilibrar, leer y el botón que espera, en el ejemplo.
- `probar-molde.mjs` prueba el molde: crea una pieza de cada tipo fuera del repo y corre la prueba de cada una. `LECTURA=si` agrega la de lectura.

**Lo que no revisa nadie más que una persona:** si la pieza da ganas de abrirla (regla 1). Una pieza en verde puede ser aburrida.

## Lo que todavía no hace

- Lo que se toma y se lleva (`se_lleva`) no nace solo: el comando dice qué falta conectar a mano.
- La interfaz nueva no presenta el instrumento (`instrumentos`) ni abre minijuegos: eso sigue con `un_paso` y su página de antes.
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
