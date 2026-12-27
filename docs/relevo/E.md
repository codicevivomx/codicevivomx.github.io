# Relevo · carril E

26 dic 2026, al cerrar. Carpeta `biblioteca-e`, puerto 8005. Lo viejo está en [archivo/E.md](archivo/E.md).

## Qué hago ahora

**La fábrica abre el 31 de diciembre (margen, 3 de enero).** Desde el 4 de enero la probeta la trabaja A. El cuaderno, todavía no.

Los tres arreglos del 26 dic (lectura, atajo, prueba de «¿Por qué?») pasaron en la nube y ya están en ronda-4 (`8c9bb6a3`). Encargo del 27 dic, dos ramas desde ahí, subidas y **sin ver en Chrome**; las prueba el coordinador en la nube:

| Rama | Commit | Carpeta | Comando |
|---|---|---|---|
| `arreglo/letra-proyector` | `3f7218d1` | `.wt-letra` | `TAMANOS=1920 node plantilla/modelos/kit-instrumentos/fuentes/probar-lectura-kit.mjs <carpeta de capturas>` y `node plantilla/modelos/kit-instrumentos/fuentes/revisar-lectura.mjs ph termometro` |
| `arreglo/probeta-hoja` | `56077145` | `.wt-hoja` | `node plantilla/modelos/probeta-modelo/fuentes/probar-mide.mjs 360,740,1,calidad=ligera` (la hoja sale en `23-cuaderno.png`). Sin Chrome: `probar-numeros.mjs`, en verde |

- **Letra del kit en proyector:** todo el bloque de 1600 px de `kit/demo.css` mide 24 px (Gato: 24, no 25). `revisar-lectura` perdona 0.2 px. `probar-lectura-kit` revisa a 1920, en las diez piezas, que nada se encime, se corte ni se salga del panel.
- **Sigue con letra chica en proyector, sin tocar:** lo que ese bloque no menciona (portada, «Ponte a prueba», Resumen, Material y la nota roja de la lectura) y lo que pone la hoja de cada pieza: mechero, separación y balanza (20 px), estereoscopio (16 a 18), prensa, dinamómetro y probeta vieja (11 a 14). Lo decide Gato.
- **Hoja de la probeta por el atajo:** dice «No se midió en esta visita», sin números ni predicciones que nadie hizo.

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
