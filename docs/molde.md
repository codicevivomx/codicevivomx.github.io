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
| `lecturas`, `acciones` | textos que cambian y lo que hace cada botón | |
| `impresion`, `receta` | nivel de la regla 13; gancho, sorpresa y vida real | |
| `recorrido` | cómo se hace la práctica, en 6 acciones o menos: con esto la prueba la completa sola | |
| `fuentes` | de dónde sale cada dato | |
| `ejemplo` | qué partes siguen siendo de muestra; se quitan al cambiarlas | |

En los textos, `{lectura_N:2}` escribe ese número con dos decimales. Las condiciones se escriben como en Guíame: `lectura_N > 0 y quieto`.
Con más detalle, cada conector (`kit/pieza/<motor>.js`) explica sus datos en su encabezado.

**Si algo no cabe en datos,** va en `propio.js`, un conector más. Si dos piezas necesitan lo mismo, sube al kit.

## Cómo se revisa

- `npm run revisar:piezas`, sin abrir Chrome. Falla si falta un motor sin razón, si una condición o un botón no se entienden, si no hay nada
  que mover, si falta un porqué, si un dato no tiene fuente o si queda ejemplo.
- `probar-<id>.mjs`, en Chrome y con turno. Es la misma prueba para todas (`molde-pruebas.mjs`) y sale de los datos: lectura en 360, 433, PC y
  proyector, la mano en los tres niveles de dibujo, y la práctica completa. GitHub la corre sola; no hay que anotarla.
- `npm run revisar:lectura -- <id>`, con turno. Mide en la imagen final si se lee cada texto, número y raya, en los cuatro tamaños. Cada pieza nace
  con `contenido/lectura/<id>.json`; si el modelo trae números, rayas o letreros, ahí se declaran (cómo: `contenido/lectura/LEER.md`). La hizo E.
  Sin tarjeta gráfica, el 3D sale «sin confirmar».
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

- La evidencia de errores y «Ponte a prueba» no están conectados.
- La brasa, la flama y el tlacuache (regla 14) no están: esperan a que Gato apruebe cómo se ven.
