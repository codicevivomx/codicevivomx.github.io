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

- La cámara es fija: sin girar ni acercar.
- El comando solo conecta el módulo de fuerzas de Ollin. Para otro, cambia en el `.js` de la pieza lo que va en `conOllin`:

| Tema | `modulos` | `calibracion` |
|---|---|---|
| Fuerzas, balanza, prensa | `[mecanica]` | `calibracion-mecanica.json` |
| Calor, hervor, gas | `[termico]` | `calibracion.json` |
| Mezclas y pH | `[termico, materia]` | `{ ...calibracion.json, ...calibracion-materia.json }` |
| Lentes y enfoque | `[optica]` | `{}` |
| Agua que sube al meter algo | `[fluidos]`, con `dtMs: 5` | no lleva |
| Agua que entra o sale de una célula | `[osmosis]` | no lleva |
| Gotas y papel bajo el cubreobjetos | `[laminilla]`, antes de `osmosis`; sin conectar hasta que Gato decida lo de una gota | no lleva |

- La evidencia de errores y «Ponte a prueba» no están conectados.
- La predicción que se queda en la escala y su distancia al resultado: sale de la probeta cuando Gato la apruebe.
