# Relevo · carril E

Carpeta `biblioteca-e`, puerto 8005. 24 dic 2026.

## Encargo vigente: la fábrica (24 dic, orden única de Gato)

Lista, de arriba abajo, sin esperar permiso entre pasos. Detalle en `amoxtli-reunion\`: FABRICA.md (manda), ENCARGO-TARDE.md y JUGABILIDAD.md.

| Paso | Rama | Estado |
|---|---|---|
| 1. Probeta modelo, completa y con los seis motores | `piezas/probeta-modelo` | **En esto.** La práctica completa corrió una vez en Chrome a 433 px (24 dic, 13:55). Lo corregido después está **sin ver** (abajo) |
| 2. Conectar termómetro | `conectar/termometro`, desde la «base lista» de D | Sin empezar. No se cambia su aspecto |
| 3. Conectar pH | `conectar/ph`, igual | Sin empezar |

- **La pieza:** `plantilla/interactivos/probeta-modelo/` (LEER.md dice qué hace cada motor). Prueba, con turno porque abre Chrome:
  `node plantilla/modelos/probeta-modelo/fuentes/probar-probeta-modelo.mjs <carpeta> 360,433,pc,proyector`. Lectura: `revisar-lectura.mjs probeta-modelo`.
- **Prueba corta, sin Chrome ni turno:** `node plantilla/modelos/probeta-modelo/fuentes/probar-numeros.mjs` (niveles, fuerza, el ojo, condiciones). TODO BIEN.
- **Avisar a Gato** cuando se pueda jugar completa, con la rama y cómo se abre. La probeta vieja no se borra.
- **Sin versionar a propósito:** `interactivos/prototipo-probeta/` y `contenido/lectura/prototipo-probeta.json` viven en `prototipos/e-probeta`. No agregarlos.
- **Con otros:** A hará el agua compartida a partir de `probeta-modelo/agua.js`. D avisa cuando `kit/minijuego.js` se pueda usar y cuando esté la «base lista».
- **Otras ramas mías, ya subidas:** `motores/por-que`, `prototipos/e-probeta`. `motores/amatl`, congelada.

### Alto del 24 dic, tarde: nada pesado

Aviso de Gato: el disco está por debajo de 20 GB y su hermano usa la PC. **Ni Chrome, ni Blender, ni pruebas pesadas hasta que Gato avise.** No se baja el
mínimo ni se borran archivos. Gato va a reiniciar la PC: mi prueba ya salió de la fila y no queda nada mío corriendo.

**Prueba que falta, en este orden y con turno, cuando Gato avise:**
1. `GPU=si … probar-probeta-modelo.mjs <carpeta> 433,360,pc` y ver cada cuadro a tamaño completo.
2. Lo mismo con `proyector`.
3. `revisar-lectura.mjs probeta-modelo` en los cuatro tamaños.
4. Una vuelta con «reducir movimiento», otra con teclado y otra con `calidad=ligera`.

**Sin ver en Chrome** (escrito después de la única corrida):
- Mirar desde arriba: el paso ya no se resuelve solo (en node, el ojo se queda en su lugar) y encaja al soltarlo cerca.
- La pirita y el oro con aspecto de metal; el cuarto más oscuro; burbujas más grandes. Es código de la tarjeta gráfica: tampoco se ha compilado.
- El botón del cuaderno que se enciende al guardar, en lugar del letrero.
- La hoja del cuaderno con la liga a un lado y su distancia. Los textos nuevos de la balanza.
- Que el dibujo no se quede vacío al cambiar el tamaño (la barra del navegador que se esconde).
- Todo en 360, PC y proyector. El armado. El sonido no lo ha oído nadie. Cuadros por segundo: sin medir.

**Falta un motor por completar:** `revisar:motores` marca 5 de 6. El agua la dibuja `agua.js`, de la pieza, y no Tlahcuilo; se le pide a A cuando la imagen esté vista.

### Plan de los pasos 2 y 3 (leído el código; no empezado: esperan la «base lista» de D)

No se cambia cómo se ven. `revisar:motores` hoy: termómetro 3 de 6, pH 2 de 6.

| Motor | Termómetro | pH |
|---|---|---|
| Maitl | `tacto.json`: la altura en la pinza (hoy `moverAlto`: tope a mano y clic cada 5 mm) y los ojos (`conectarCampo`). El dedo, los botones y el teclado pasan por el mismo control. El mechero lo trae `quemador.js`, que es de C: preguntarle antes | El gotero y la tira se agarran con la mano: revisar primero los encajes de Maitl 1.7 |
| Ollin | Ya | `quimica.js` calcula en la pieza: ver con D si su química cubre gotas y mezcla |
| Tlahcuilo | `niveles.json` y tres paquetes del modelo. **Pesa:** no antes del aviso de Gato | Igual |
| Tlamatini, Caquiztli | Ya | Ya |
| Amatl | Falta `"coleccion"` en su .json | Igual |

Cuidado con las muescas de Maitl: `"muescas": { "en": [0] }` jala el control desde cualquier distancia, no solo de cerca. En la probeta resolvía sola la
lectura con los ojos. En el termómetro no se pone en los ojos: se encaja al soltar cerca.

Lo de abajo es de encargos anteriores.

Lo mío: `kit/guiame.js` (Tlamatini), `kit/cuaderno.js` y `kit/cuaderno-red.js` (Amatl), `kit/interfaz.css` y `.js`,
`kit/tlamatini.css`, `kit/por-que.js`, `contenido/por-que/`, `contenido/misterios/`, `interactivos/amatl/`, `probar-amatl.mjs`,
`probar-por-que.mjs`, `tlamatini-pieza.mjs`. Historial y pedidos: [../carriles/E.md](../carriles/E.md).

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
