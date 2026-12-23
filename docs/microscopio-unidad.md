# El microscopio dentro de una unidad (enlace y avisos)

Pedido de B para la unidad «Lo vivo de cerca» (`docs/carriles/B.md`, 22 dic). Rama `motores/microscopio-unidad`
(sale de `motores/maitl-2`). Todo va por el enlace: sin parámetros, el microscopio es el de siempre.

## Parámetros

| Enlace | Qué hace |
|---|---|
| `?muestra=<id>` | Arranca con esa laminilla puesta (`cebolla`, `mejilla`, `charco`, `yogur`… los ids de `celulas.js`). `?m=` sigue siendo solo de las capturas |
| `?incognita=1` | Modo «sin nombre»: la página no dice qué muestra es. Ver abajo |
| `?guia=enfocar` | Guíame corto de 6 pasos, que se abre solo: prender la luz, 4×, subir la platina, enfocar, 10× y afinar. Sin el diafragma ni el cuidado del final |

Se combinan: `microscopio-demo/index.html?incognita=1&muestra=mejilla&guia=enfocar`.

## Qué quita el modo «sin nombre»

- El botón de la laminilla dice «Laminilla: sin etiqueta» y no abre el cajón (ahí está el nombre de las nueve).
- La pista, al enfocar, dice «¡Enfocado! Observa con calma lo que hay en la laminilla.» en vez del nombre y lo que se ve.
- En el modelo 3D la laminilla no trae lo escrito a lápiz en su esmerilado. El color de la muestra sí se ve (es lo que
  el alumno tendría en la mano).
- No salen «Señalar» (nombra las partes), «Ponte a prueba» (sus preguntas nombran la muestra) ni «Foto real» (su pie y
  su crédito largo la nombran).
- **Se queda** el crédito corto bajo el campo (autor y licencia, con enlace): la licencia lo pide. El enlace lleva a la
  página de la foto, que sí dice qué es. Si la unidad no quiere ese riesgo, que use una muestra dibujada o muestre el
  crédito completo al terminar la misión.
- Los avisos de abajo sí llevan el id de la muestra: son para la página que abre el microscopio, no para el alumno.

## Avisos (eventos en `document`)

| Evento | `detail` | Cuándo |
|---|---|---|
| `muestra-enfocada` | `{ muestra, aumento }` | Por el ocular, la imagen lleva 600 ms nítida y con luz suficiente (los mismos límites de la pista). Vale para cualquier laminilla, haya o no una célula al centro |
| `muestra-enfocada` | `null` | Dejó de estarlo: se desenfocó, cambió de objetivo, apagó la luz o salió del ocular |
| `guia-terminada` | `{ guia: "enfocar" \| "completa" }` | Se cumplió el último paso de Guíame |
| `celula-encontrada` | (de C, sin cambios) | Una célula centrada y enfocada: cebolla 40×, yogur y charco |

Desde una página que lo abre en un marco del mismo sitio:
`marco.contentDocument.addEventListener("muestra-enfocada", (e) => { if (e.detail) … })`.

## Prueba

`plantilla/modelos/microscopio/fuentes/probar-enlace-unidad.mjs` (Chrome, por el semáforo): en incógnita ningún texto a
la vista ni `aria-label` contiene el nombre, el nombre corto o la tinción de ninguna laminilla, en la vista normal y
enfocada por el ocular; la etiqueta a lápiz no se ve en 3D; la guía corta tiene 6 pasos y se abre sola; salen los dos
avisos; sin parámetros todo sigue igual (12 pasos, nombre a la vista).

Corrida del 23 dic: TODO BIEN (20 revisiones). La primera corrida encontró que la lista de pasos seguía con los doce
del HTML y la guía tronaba al evaluar; arreglado. La suite del microscopio en ligera (tandas 1 a 4) sobre esta rama: 321 ok, 0 fallas; alta y deluxe no se corrieron aquí (ver el
reporte de la noche). Sin ver en un cel real ni dentro de la página de la unidad.

## Decisiones tomadas sin preguntar (modo noche, 23 dic)

1. La guía corta lleva 6 pasos y no los 4 que pidió B (luz, 4×, enfocar, 10×): sin «subir la platina» no se puede
   enfocar y sin «afinar a 10×» el último paso deja la imagen borrosa.
2. Textos nuevos a la vista: «Laminilla: sin etiqueta», «Sin etiqueta», «¡Enfocado! Observa con calma lo que hay en la
   laminilla.», «Enfocaste la muestra a 4× y a 10×.» B o Gato pueden cambiarlos.
3. En incógnita no se puede cambiar de laminilla (la unidad la fija con `?muestra=`).
4. El selector «Laminilla: sin etiqueta» conserva su flechita aunque no abre nada.
5. El modelo 3D solo trae cebolla y mejilla: con otra muestra la laminilla 3D se ve como la de cebolla (ya era así).
