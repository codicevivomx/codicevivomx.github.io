# Relevo de G · 31 dic 2026

Me detuve porque Gato lo pidió. No quedó nada mío en la fila de Chrome ni corriendo.
Nada de esto está aprobado por Gato. Soy una IA: jugué con toques y capturas, no soy un alumno.

## Encargo vigente
- «La sal que ya no se ve» sale el 6 de enero con la interfaz de antes, en `piezas/la-sal`. Pasa a la nueva cuando D haga F21, después de cerrar el microscopio. No se parcha nada en la pieza.
- Orden de las impresiones: «¿Quién jala más?», la mejilla en el microscopio y La sal al final, cuando exista F21.
- En cada una se anota: errores que regresaron, errores nuevos, líneas propias y vueltas.

## Hecho
**La sal (`piezas/la-sal`)**
- S7, S11, S4 y S8 corregidos, y vistos en Chrome a 433. S4: la lectura pasó de tres a dos renglones. S8: solté el agitador antes de tiempo, lo dijo, lo volví a tomar y terminé el paso (captura `s10`). Esa partida llega hasta «¿Dónde quedó la aguja?»; no revisé la consola.
- S6 está escrito en `comodidad.json`, pero la pieza todavía no lo lee: lo hará con el molde nuevo.
- `jugar-la-sal.mjs` ahora suelta el agitador antes de tiempo. **Ese cambio no se ha corrido.**

**Las impresiones (`pruebas/alumno-nuevo`, carpeta `plantilla/modelos/alumno-nuevo/`)**
- «¿Quién jala más?»: 7 vueltas y 0 líneas propias. Jugada completa a 433 con `10c4cbeb`. La revisión de comodidad en pantalla no dio ninguna regla «MAL», aunque su título dice «FALLA» (F22).
- La mejilla: 1 vuelta, solo datos (`mejilla/mejilla.json`, y `encima.mjs` para encimarla). No agrega faltas al contrato. Sin jugar.
- La sal impresa: 5 intentos sin Chrome. Detenida por F21.
- La tabla y las capturas están en `vuelta-1/G.md`.

## Falta
1. La sal a 360: jugar los dos textos nuevos.
2. «¿Quién jala más?» a 360 y 433, equivocándome, y su prueba `probar-quien-jala-mas.mjs`. Ya se puede: D dio su commit definitivo, `5126c818` en `integracion/comodidad`. No he empezado con él.
3. La mejilla: jugarla hasta 4×. Para 10× y 40× falta que A suba la segunda parte. Gato debe ver los textos en capturas; A no los une sin su sí.
4. Tercera vuelta del microscopio, sin leer su código, cuando A dé su commit.
5. S12 y S14 (el agitador gira alrededor de la mano, y no sigue el sentido): esperan el dato de Maitl.

## De quién es lo que espero
| Qué | Dueño |
|---|---|
| F5, el gancho se queda atrás del dedo: comprobarlo en `5126c818` | D |
| F20, avisar si la pieza nace sin nombre: comprobarlo en `5126c818` | D |
| F21, cinco herramientas de la interfaz de antes que la nueva no conoce | D, después del microscopio |
| F22, la revisión dice «FALLA» sin ninguna regla «MAL»: D dice que viene corregido en `5126c818`, sin ver en Chrome | D |
| F16, recipiente con agua en el molde | Decisión de Gato, la lleva D |
| F18, postura para lo que se toma por arriba | C |
| Segunda parte del microscopio y S12 | A |
| Rótulo «Estira / gancho», y la lectura que desaparece en «¡Así fue!» | F, anotado por D |

## Siguiente paso
Jugar La sal a 360, con turno. Desde `D:\respaldo-amoxtli-G\la-sal`:

`CARRIL=G node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "jugar-la-sal" "node plantilla/modelos/la-sal/fuentes/jugar-la-sal.mjs <carpeta> 360"`

Mirar las fotos `lee_sal` y `revuelve-solto-antes`. Después, con `5126c818`: copia nueva, agregar «nombre» al contrato, imprimir «¿Quién jala más?» y jugarla a 360 y 433.

## No comprobado
El sonido, un celular real, Safari y los tiempos de una persona. La sal con sus textos nuevos, en ningún tamaño que no sea 433.

## Si se limpian mis copias
- Todo lo necesario está en `piezas/la-sal` y `pruebas/alumno-nuevo`. Las copias `fabrica*` y `micro-a` solo tienen impresiones y armados que se vuelven a generar.
- En `plantilla/modelos/alumno-nuevo/taller/` están los guiones con que juego las piezas y una prueba vieja de rayas (24 dic) que solo existía en la copia `prueba-rayas`, como parches.
- Las capturas crudas de `D:\respaldo-amoxtli-G\taller` no están en el repositorio.
- El único `git stash` es de A (`motores/ver-por-dentro`, «preguntas y segundo botón»). No es mío: no borrarlo sin A.
