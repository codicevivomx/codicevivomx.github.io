# Relevo · carril E

Rama `motores/por-que` (carpeta `biblioteca-e`, puerto 8005). `motores/amatl` queda congelada. 23 dic 2026.
Lo mío: `kit/guiame.js` (Tlamatini), `kit/cuaderno.js` (Amatl), `contenido/por-que/`, `contenido/misterios/`,
`interactivos/amatl/`, `probar-amatl.mjs`, `probar-por-que.mjs`. Historial largo: [../carriles/E.md](../carriles/E.md).

## Encargo del 23 dic (noche)

| Punto | Estado |
|---|---|
| 1. Trece cambios de «sale» | Hecho. Los textos no cambiaron |
| 2. Aviso de gas: «avisa y sal» | **Detenido: decide Gato** (abajo) |
| 3. Amatl: página «Clasificación» | Hecho en Amatl 1.2.0. Falta una palabra de B en Clasifica |
| 4. Tlamatini: predicción que se repite | Hecho en Tlamatini 1.2.0. Vacunas todavía no la usa |
| 5. Misterios de ocho piezas | Borradores para aprobar: [../../contenido/misterios/LEER.md](../../contenido/misterios/LEER.md) |

**Nada de esto está conectado a una pieza.** La unidad de B sigue igual: todo lo nuevo es opcional.

## Punto 2: lo que dicen las fuentes del gas

Ninguna contradice «no enciendas nada, no toques apagadores, avisa». En dos cosas sí dicen algo distinto a la orden:

| Fuente | Abrir puertas y ventanas | Salir |
|---|---|---|
| UABC, manual de química | Sí | No lo menciona |
| Alcaldía Coyoacán | Sí | No lo menciona |
| Repsol | Sí, antes de cerrar la llave | Solo si el olor es muy fuerte |
| UNAM (ICAyCC) | Si es pertinente | Si la fuga es grande o de cilindro; pone la llave primero |

- La orden quitaría «abre ventanas», que hoy sí dice la pieza, y saldría siempre.
- Propuesta: «No enciendas nada ni toques apagadores. Si puedes sin riesgo, cierra la llave y abre las ventanas. Avisa a tu
  maestro y sal.» Salir siempre es más prudente que las fuentes, no contrario.
- Al decidir, el aviso se cambia en `mechero/quemador.js` (dos lugares), `datos-instrumentos/mechero.json` (tres) y
  `huele_a_gas` en `contenido/por-que/mechero.json`. Las piezas son de C.

## Pedidos a otros carriles

- **B, Clasifica** (ya conectada en `integracion/ronda-3`): al guardar, cambiar `tipo: "dibujo"` por `tipo: "clasificacion"`.
- **B, Vacunas:** `T.repetir("brote", { en })` sustituye sus tres botones y `predTla`. Ejemplo en
  [../receta-conectar-pieza.md](../receta-conectar-pieza.md) §4.
- **C:** el aviso de gas, cuando Gato decida.
- **C y D, al aprobar los misterios:** copiar `misterio` y `predicciones` a `"tlamatini"` del .json de la pieza. Balanza y
  estereoscopio necesitan pasos nuevos (están en `pasos_nuevos` y `nota`).
- **Dueño de separación:** a 1366 px, «Controles alternativos» tapa el botón «Resumen» (se ve en mis capturas; no lo toqué).
- **A:** toqué §4 de `docs/receta-conectar-pieza.md`, que es suya.

## Dos cosas que conviene saber

- **Separación:** la pieza recupera de 98.6 a 99.7 % de la sal, y una vez dio 100.1 %. Por eso no hay predicción de
  «¿cuánta recuperarás?», y el texto 41 de «¿Por qué?» (`cuanto_recuperaste`) puede salir cuando casi no faltó nada.
- **Estereoscopio:** ningún proceso de la SEP en su contenido (bio-8) pide ver animales completos. Ver
  [../siguientes-piezas.md](../siguientes-piezas.md) §4.

## Cómo se prueba

```
node contenido/por-que/revisar.mjs        # 41 textos; falla si uno que cuenta un error sale al hacer bien un paso
node contenido/misterios/revisar.mjs      # 8 misterios; con --pagina rehace LEER.md
CARRIL=E PUERTO=8005 node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "probar-amatl" "node plantilla/modelos/kit-instrumentos/fuentes/probar-amatl.mjs"
```

Igual con `probar-por-que.mjs` (`SOLO=separacion` hace una pieza; `REAL=no` se salta las piezas reales).

Resultados del 23 dic, todo bien, con las capturas vistas:

| Suite | Revisiones |
|---|---|
| `probar-amatl` a 360, 390, 412 y 1366 | 192 |
| `probar-por-que` con piezas de mentira | 52 |
| `probar-por-que` en separación, la pieza real | 13 |
| `probar-motores` de la unidad de B, sin cambiarle nada | todo bien |
| `lint`, `tipos`, `armar:revisar`, `revisar:duenos`, `revisar:motores`, `revisar:sonido` | todo bien |

**GitHub, corrida 336 (`05b170e7`):** en rojo por una sola falla, en `separacion-2`; «¿Por qué?» completo y lo demás, bien.

- La falla: «vaciar_sal: llevarlo al vaso y ladearlo despacio lo vacía», dos veces seguidas en la misma corrida.
- No viene de este cambio: la página carga `armado/separacion.js`, idéntico al de la corrida 325, donde pasó. También falló en la
  332 (`unidades/lo-vivo-motores`, sin Tlamatini 1.2.0). Pasó en la 317, 325, 329 (`main`), 330 y 333.
- Causa sin encontrar. No la agregué a `fallas-conocidas.json`: le toca a su dueño.

## Sin comprobar

Celular real, Safari, Firefox, lector de pantalla y letra grande. Rendimiento sin medir
([../medidas-pendientes.md](../medidas-pendientes.md)).

## Lo que sigue

1. Gato: punto 2 y aprobar los misterios. 2. Corregir lo que pida. 3. Conectar: lo hace el dueño de cada pieza.
