# Relevo · carril E

Rama `motores/por-que` (carpeta `biblioteca-e`, puerto 8005). `motores/amatl` queda congelada. 24 dic 2026.
Lo mío: `kit/guiame.js` (Tlamatini), `kit/cuaderno.js` y `kit/cuaderno-red.js` (Amatl), `kit/interfaz.css` y `.js`,
`kit/tlamatini.css`, `kit/por-que.js`, `contenido/por-que/`, `contenido/misterios/`, `interactivos/amatl/`, `probar-amatl.mjs`,
`probar-por-que.mjs`, `tlamatini-pieza.mjs`. Historial y pedidos: [../carriles/E.md](../carriles/E.md).

## Encargo de la mañana del 24 dic (reunión)

Encargo: `C:\Users\Gato\Documents\amoxtli-reunion\ENCARGO.md`. Todo se sube con `[skip ci]`; nada de esto se probó en GitHub.

| Paso | Estado | Lo que sigue |
|---|---|---|
| 1a. Prueba de lectura | **Hecha y demostrada.** Rechaza la probeta de hoy (1.03 a 1) y lo cortado por la orilla; aprueba el caso bueno en los cuatro tamaños. Con y sin tarjeta gráfica da lo mismo en la probeta. D ya la tiene para el molde | — |
| 1b. Revisión de atractivo | **Hecha:** `docs/revision-atractivo.md` | — |
| 2. Propuestas | **Hechas:** `docs/propuestas/` probeta, ph, peso-y-masa y termometro-rediseno | — |
| 3. Prototipo de la probeta | **Hecho:** cinco vueltas; sus textos y números se leen en los cuatro tamaños. Falta que Gato lo use | `plantilla/interactivos/prototipo-probeta/`, rama `prototipos/e-probeta` (se guarda con un índice aparte, sin cambiar de rama la carpeta) |
| 4. Reunión | **Hecha:** `amoxtli-reunion/E.md`. El resumen lo escribió B | — |

**Siguiente paso:** esperar a Gato. Decide: si sigue la probeta nueva, el nivel de peso y masa, una sola prensa, el nivel de la unidad, los tamaños mínimos de letra y si se quitan las tarjetas de bienvenida.

GitHub: la corrida de `a1bb5ace` se canceló al subir `bdb0dcde` (1169 bien y 0 mal en lo que alcanzó). La de `bdb0dcde` seguía corriendo a las 04:20; ya no se consulta.

## Alto (24 dic): Gato no aprobó las cuatro piezas conectadas

Probó pH, probeta, peso y masa (dinamómetro) y termómetro. Sus razones: **faltan motores, hay números que no se leen y aburren.**

- E no conecta más piezas ni pule estas. Espera el nuevo encargo.
- El trabajo en Tlamatini y Amatl se conserva.
- Las pruebas de abajo dicen que funcionan; no dicen que estén aprobadas.

## Encargo del 23 dic (tercero)

| Punto | Estado |
|---|---|
| 1. Aviso de gas | Hecho en «¿Por qué?», en los datos del termómetro y en la ficha del maestro. En la pieza del mechero lo cambia C |
| 2. Interfaz 1.0 | Hecho en cuaderno, misterio, predicción y «¿Por qué?». Capturas: [../interfaz-e/](../interfaz-e/) |
| 3. Cambios a los misterios | Hechos los ocho |
| 4. Conectar | pH, probeta, dinamómetro y termómetro: conectados, **no aprobados**. Mechero, separación, balanza y estereoscopio: datos listos, los conecta C |
| 5. «El canal» (B) | Hecho: respuesta «no se sabe» y hoja para dibujar una red |

## Cómo quedó

- **Una sola fuente:** los misterios se editan en `contenido/misterios/misterios.json`; `revisar.mjs --piezas` los copia a cada pieza.
- **Hervor:** sale de Ollin y del lugar elegido en Ajustes. Sin elegir, 92.6 °C (Ciudad de México), igual que el mechero. En la playa, «cerca de 100».
- **Toda página con Tlamatini enlaza `kit/tlamatini.css`.** Sin él, el misterio sale con el estilo viejo.
- **La unidad de B no necesita cambios:** lo nuevo es opcional.
- **Termómetro:** mientras se lee una predicción o su comparación, el reloj ya no corre acelerado. Antes el vaso se secaba y se estrellaba.
- **Avisos en cel:** al predecir o comparar, el aviso se quita de encima de la tarjeta (`kit/paneles.js`).
- **Termómetro a 360 px:** en «Guardarlo» la tarjeta tapaba el termómetro. Venía de antes; ya queda libre.

## Pedidos a otros carriles

Completos, con el JSON para pegar, en [../carriles/E.md](../carriles/E.md), «23 dic (noche, tercer encargo)».

- **C (antes de empezar, confirmar con Gato):** conectar cuatro piezas, con pasos nuevos de Guíame en balanza (`practicas.monedas`) y estereoscopio (`luz_abajo`, `apaga_abajo`); cambiar el aviso de gas del mechero.
- **F:** cinco piezas de la interfaz que faltan para el kit.
- **B:** cómo usar lo de «El canal»; al unir, que se quede con sus `index.html` de clasifica y vacunas; su ficha de la balanza trae mal
  el número de preguntas (viene así desde `main`).
- **A:** el empaquetador USB no copia `plantilla/interfaz/`; el botón «Ajustes» sale café; toqué tres archivos suyos.
- **D:** anoté el termómetro en `probar-ollin.mjs`.

## Cómo se prueba

```
node contenido/por-que/revisar.mjs
node contenido/misterios/revisar.mjs      # 8 misterios; falla si una pieza no tiene la copia al día
CARRIL=E PUERTO=8005 node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "captura-ph" "SOLO=arranque,tlamatini,guia node plantilla/modelos/tiras-ph/fuentes/captura-ph.mjs"
```

Una ficha a la vez por chat: si formas otra, sale sin correr.

## Resultados

| Prueba | Dónde | Resultado |
|---|---|---|
| Amatl y Tlamatini | PC, 24 dic | Todo bien |
| pH, probeta y dinamómetro (misterio y Guíame) | PC, 24 dic | Todo bien |
| Termómetro | PC, 24 dic | Todo bien: Guíame completo a 360, 390 y 412 px con el último cambio (47 de 47); misterio y física, en la corrida anterior |
| «¿Por qué?» completo | GitHub, `4eb2d88e` | 98 de 99. La falla (el botón del gas tocaba «Prepárate» a 360 px) ya está corregida y el mechero pasó 14 de 14 en la PC |
| Unidad y célula de B con mi kit | PC, 24 dic | Todo bien |
| Fichas del maestro | PC, 24 dic | 1 falla de antes: el número de preguntas de la balanza. Cada ficha cabe en una hoja carta |
| `probar-interfaz` (de F) | GitHub, `4eb2d88e` | 4 fallas en sus pantallas. Cambian entre corridas; no toqué ese archivo |


## Sin comprobar

Celular real, Safari, Firefox y lector de pantalla. El último commit, en GitHub: revisar su corrida. Rendimiento sin medir ([../medidas-pendientes.md](../medidas-pendientes.md)).

## Lo que sigue

1. Esperar el nuevo encargo de Gato.
2. Mechero, separación, balanza y estereoscopio: sin conectar hasta que Gato lo diga.
3. `diseno/pagina` avanzó después de `9fef2aab`, que es la versión unida aquí. Al traer la nueva choca `probar-salon.mjs`, de F.
4. En el termómetro, con Guíame abierto, «Controles alternativos» tapa parte de «Conocer» y «Ponte a prueba» en el cel. Viene de antes; no lo toqué.
