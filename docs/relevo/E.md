# Relevo · carril E

26 dic 2026, al cerrar. Carpeta `biblioteca-e`, puerto 8005. Lo viejo está en [archivo/E.md](archivo/E.md).

## Qué hago ahora

**La fábrica abre el 31 de diciembre (margen, 3 de enero).** Desde el 4 de enero la probeta la trabaja A. El cuaderno, todavía no.

**Turno de noche del 27 dic, terminado.** Sus dos ramas ya están en ronda-4 (`2f6bda97`). Lo anterior (lectura, atajo, hoja, letra, pruebas, «Guardando…») ya está en ronda-4 (`0bfa04f5`).

| Rama | Commit | Carpeta | Estado |
|---|---|---|---|
| `interfaz/caja-comun` | `3a44b22b` | `.wt-caja` | Interfaz 1.3.1 en las ocho piezas del kit. Ya en ronda-4. No la probé a 433: D encontró y corrigió ahí «Controles alternativos» partido |
| `arreglo/medir-noche` | `15365000` | `.wt-guardando` | Probeta: al guardar, los textos y tiempos del molde. Jugada completa a 360 y 1920 |
| `arreglo/reunion-e` | `aed0e947` | `.wt-guardando` | Probeta: la portada y la pestaña dicen «Amoxtli». Desde ronda-4, sin unir y SIN VER EN CHROME |

**Comodidad (28 dic, vigente):** reglas 1 y 2, en Tlamatini. Rama `arreglo/comodidad-e`, commit `22df714a`, carpeta `.wt-comodidad`; ya trae `motores/ver-por-dentro`. Formato y ritmo en `kit/frases.js`; prueba, `npm run revisar:frases`. Los 27 textos están aprobados y viven en `microscopio-demo/comodidad.json`; las respuestas también (`docs/propuestas/comodidad-respuestas.md`). Las respuestas 7 a 10 ya están revisadas contra las fotos nuevas de B. **Pausa (Gato):** `comodidad.json` no se toca hasta que D cierre la segunda unión, salvo error grave (se le avisa a D). Cuando A conecte: leer todas las frases en pantalla, a 360 y 433. Los conecta A. Al conectarlo, sube Tlamatini a 1.4.0 con su fila y rearma.

### Dónde me detuve (28 dic, 17:30)

Todo está subido; no quedó nada a medias en la PC.

- **Hecho:** frases, topes en una sola versión, aviso corto a 360 y respuestas 7 a 10 con las fotos nuevas de B (`22df714a`). Gato aprobó la pregunta 9 con «ovalado» y los avisos `foto_10x` y `foto_40x`. Pasan mi prueba, `revisar:encontrar`, `lint`, `armar:revisar` y las revisiones de D y C. `tipos` pasó en `102b307a`; no se repitió después de unir lo de B.
- **Falta:** ver las frases en pantalla (ninguna de las nuevas se ha visto); que D avise que cerró la segunda unión (`integracion/comodidad`, `b6751464`, ya trae `22df714a`) y que A conecte `leeTope`, `no_alcanza`, `accion_hacia` y los dos avisos; Tlamatini 1.4.0. Seis muestras siguen sin mapa.
- **Siguiente paso:** esperar el commit de A con las frases conectadas. Con él, leer todas en pantalla a 360 y 433. Hasta entonces, `comodidad.json` no se toca, salvo error grave.
- **Notas para D y A:** `amoxtli-reunion/comodidad/E.md`, «Quinta entrega».

**Textos del microscopio (28 dic):** revisados con fuentes en `docs/revision-textos-microscopio.md`, rama `arreglo/reunion-e`, commit `135168fc`. Nada se cambia hasta que Gato diga qué números aprueba; lo aplica A.

**Reunión del 28 dic:** mi archivo es `amoxtli-reunion/reunion-28dic/E.md`. Desde ahora, 433 px va en todas mis pruebas.

### La caja común

- Vive en `kit/caja.css`. Cada `index.html` la enlaza junto con `interfaz/luz.css` y dice su color. Para deshacerla en una pieza: quitar esos dos enlaces (y el `ax` del body si no lo tenía).
- Se revisa con `captura-caja.mjs` (fotos, lugar y luz). Lo que marca y está bien sale como «nota», con su razón.
- **Pasó con la hoja final:** lugar y luz de las ocho a 360, 1366 y 1920; `revisar-lectura` del pH. Guíame completo a 360: balanza (también a 390), pH, termómetro, mechero y prensa.
- **Pasó antes de los últimos ajustes de celular:** `probar-lectura-kit` en las ocho a 360, 1366 y 1920; Guíame de separación y estereoscopio a 360 y del microscopio; pH y termómetro completos a 1920.
- **Una medida sin confirmar:** `revisar-lectura termometro` a 360 en «guíame»: la imagen se movía al medir. Los 18 textos sí se leen.
- **Trampa:** si la tarjeta de Guíame crece, la cámara se aleja. Con 13 px de más, la balanza ya no se podía guardar.

Decidí yo y se puede deshacer:
1. El mechero no está en la tabla de colores de F: le puse el azul neutro.
2. Todos los avisos llevan la «i» de tinta. El kit usa el mismo aviso para «Guardado» y para «Así no se puede»; el triángulo naranja pide que el motor diga cuál es cuál.
3. En celular, «Controles alternativos» se esconde mientras hay un aviso y respuestas en la tarjeta: sin eso, el aviso tapaba las respuestas.

Visto y no tocado: la portada del mechero dice «Códice Vivo · demo» (regla 9, es de C); letra chica en proyector propia de mechero, separación, prensa, estereoscopio y microscopio; el aviso del microscopio a 360 sale angosto y en cinco renglones; el panel blanco vacío en PC espera al acomodo nuevo.

- **Letra chica que falta en proyector:** la de cada pieza (mechero, separación, balanza, estereoscopio, prensa, dinamómetro). Después de abrir y con su dueño.
- **Carta 3D del pH a blanco frío:** aprobada, cuando Blender deje de estar en pausa (`tiras-ph.py`, `carta_carton`).

## Ramas y carpetas (todo subido)

| Rama | Commit | Carpeta | Estado |
|---|---|---|---|
| `piezas/probeta-mide` | `f71ead25` | `node_modules/.wt-mide` | Ya en ronda-4 (`6cddc3f6`). Lo nuevo va en rama desde ronda-4 |
| `conectar/ph` | este relevo | la principal | El pH ya está en ronda-4 (`75441e86`) |
| `conectar/termometro` | `c54ae605` | `.wt-termometro` | Ya en ronda-4 (`cffff2b3`) |
| `motores/escribe` | `eec95bdb` | `.wt-escribe` | Ya en ronda-4 (`b6c25b66`); ninguna pieza la usa |
| `piezas/probeta-modelo` | `fa8124a3` | `.wt-probeta` | Terminada; la reemplaza `probeta-mide` |
| `motores/avisos-pieza` | `5ac27297` | `.wt-amatl` | Ya en ronda-4 |

`motores/por-que`, `motores/amatl` y `prototipos/e-probeta` están guardadas, sin trabajo pendiente.

## Terminado y a medias

- **Probeta nueva.** Gato dijo que sí el 26 dic: sustituye a la vieja en el catálogo, y la piedra se queda pegada al dedo. D ya la unió (`6cddc3f6`) y dice que pasa a 360 y 433. Siguiente paso: ninguno; falta verla ya unida en PC, proyector y celular real.
- **Atajo del maestro a «Pon 37»:** corregido y unido; la hoja del cuaderno, en `arreglo/probeta-hoja`.
- **pH y termómetro:** el código está unido. Gato no los ha jugado. Los avisos de lectura, arriba.
- **Del 4 al 10 de enero, sonidos.** A pone los seis calculados en su rama. Yo reviso los diez cambios de la probeta antes de que D los una: `docs/propuestas/sonidos-cambios-por-dueno.md`, en `motores/caquiztli-objetos`.
- **Después de abrir la fábrica, cuaderno** (`kit/cuaderno.js` y `.css`):
  1. Con el menú del navegador se imprimen los botones y el recuadro azul: las reglas de la hoja solo se activan con `data-cv-imprime`. Debe salir limpia de las dos formas.
  2. Un renglón vacío para escribir nombre y grupo a mano. La página no pide ni guarda ese dato.
  3. A7: Regresar en vez de «Listo»; borrar, discreto y preguntando antes. Con la interfaz 1.3.0 de F (`diseno/muestra`).

## Qué probé y qué NO he visto

- Probeta `f71ead25`: `probar-probeta-modelo.mjs` y `probar-mide.mjs` en verde a 360, 433, 1366 y 1920, en Chrome de esta PC. Miré una selección de fotos.
- pH y termómetro: Guíame completo a 1366 y respuesta al dedo bajo 100 ms (25 dic). D midió 0 dibujos en reposo.
- **Sin ver:** celular real, Safari, el sonido del agua, la probeta ya unida en ronda-4 (la vio D) y `escribe.js` en Chrome por mí.

## Decisiones vigentes de Gato

- Solo mi rama, `[skip ci]`, sin main, sin forzar, sin PR. Nadie une sin su sí.
- No pedir turno en la PC: el coordinador prueba en la nube. Si Gato pide correr algo, dejar pasar a D, C y G.
- La probeta vieja no se borra ni sale en la muestra. Los archivos sin uso se anotan; no se borran.
- La interfaz 1.3.0 no entra a ninguna pieza antes de abrir la fábrica. La probeta es escena oscura: su vidrio no cambia.
- En la probeta, solo arreglos. Conocer, uso libre y más errores con consecuencia: anotados, no se construyen.
- En pausa hasta el 26 de febrero: personajes, laboratorios oscuros, la casa, idea nueva del mechero. Blender, en pausa.
- Menos de 20 GB libres: parar, subir y avisar. No cerrar programas ajenos. Chrome siempre en silencio.
- Acordado con A: no cambiar `crearAguaRecipiente`, `crearOla` ni `listoPara` (`kit/agua-recipiente.js`) sin avisarle.

## Archivos sin uso (solo en esta PC, sin borrar)

En `node_modules/`: `.probeta-gato`, `.probeta-muestra`, `.termometro-gato`, `.depura.mjs` y `.prototipo-probeta-copia` (igual a `prototipos/e-probeta`; la moví ahí para dejar limpio git).
Sí se usan: `.probeta-muestra-2` (la página privada de Gato) y `.guiones-e` (mis guiones; su LEER.md dice cómo).

## Errores que costaron tiempo

- Decir «todo pasó» sin correr todos los grupos con el último commit.
- Pruebas en verde con fotos malas: hay que mirar las fotos.
- `armar.mjs` sin nombre rehace armados ajenos. Siempre con el nombre de la pieza.
- Un botón que crece empuja a su vecino: crece solo el ícono.
- Volver a unir pH o termómetro puede no traer sus archivos: D los copió. Comparar archivos, no historia.
- Fallas ajenas en `.wt-mide`: un error de tipos en `kit/ollin/donde.js` y 12 piezas con armado viejo.

## Comandos

```
node plantilla/modelos/kit-instrumentos/fuentes/armar.mjs probeta-modelo
npm run lint && npm run tipos && npm run armar:revisar && npm run revisar:reglas
node plantilla/modelos/probeta-modelo/fuentes/probar-numeros.mjs      # sin Chrome ni turno
node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs --estado
```

Con Chrome y turno, en `plantilla/modelos/probeta-modelo/fuentes/`: `probar-probeta-modelo.mjs <carpeta> 360,433,pc,proyector` y `probar-mide.mjs`.

## Leer primero

1. `CLAUDE.md`
2. `plantilla/interactivos/probeta-modelo/LEER.md` (en `.wt-mide`)
3. `plantilla/interactivos/kit/cuaderno.js`
4. `docs/propuestas/sonidos-cambios-por-dueno.md` (en `motores/caquiztli-objetos`)
5. `Documents/amoxtli-reunion/guia-direccion-de-arte.md` (A1 a A7)
