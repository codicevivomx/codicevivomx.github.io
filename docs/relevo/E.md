# Relevo · carril E

Carpeta `biblioteca-e`, puerto 8005. 24 dic 2026.

## Encargo vigente: la fábrica (24 dic, orden única de Gato)

Lista, de arriba abajo, sin esperar permiso entre pasos. Detalle en `amoxtli-reunion\`: FABRICA.md (manda), ENCARGO-TARDE.md y JUGABILIDAD.md.

| Paso | Rama | Estado |
|---|---|---|
| 1. Probeta modelo, completa y con los seis motores | `piezas/probeta-modelo` | **Lista para que Gato la pruebe** (24 dic, 18:05). No aprobada |
| 2. Conectar termómetro | `conectar/termometro` | **En esto.** 5 de 6; sin ver en Chrome (abajo) |
| 3. Conectar pH | `conectar/ph`, igual | Sin empezar |

- **La pieza:** `plantilla/interactivos/probeta-modelo/` (LEER.md dice qué hace cada motor). Prueba, con turno porque abre Chrome:
  `node plantilla/modelos/probeta-modelo/fuentes/probar-probeta-modelo.mjs <carpeta> 360,433,pc,proyector`. Lectura: `revisar-lectura.mjs probeta-modelo`.
- **Prueba corta, sin Chrome ni turno:** `node plantilla/modelos/probeta-modelo/fuentes/probar-numeros.mjs` (niveles, fuerza, el ojo, condiciones). TODO BIEN.
- **Avisar a Gato** cuando se pueda jugar completa, con la rama y cómo se abre. La probeta vieja no se borra.
- **Sin versionar a propósito:** `interactivos/prototipo-probeta/` y `contenido/lectura/prototipo-probeta.json` viven en `prototipos/e-probeta`. No agregarlos.
- **Con otros:** A hará el agua compartida a partir de `probeta-modelo/agua.js`. D avisa cuando `kit/minijuego.js` se pueda usar y cuando esté la «base lista».
- **Otras ramas mías, ya subidas:** `motores/por-que`, `prototipos/e-probeta`. `motores/amatl`, congelada.

### Pruebas en Chrome (24 dic, tarde; Gato levantó el alto)

Turnos: una prueba pesada a la vez. Blender sigue en pausa. Si C: baja de 20 GB, detenerse y avisar.

**Primera corrida (16:02, 433, 360 y PC, con tarjeta):** la práctica llega al final en los tres. Lo que salió mal y ya está cambiado en el código:

| Falla vista | Cambio |
|---|---|
| La primera vez tardaba más de 2 min en verse el agua: Windows copia cada función en cada llamada | `agua.js` reescrito: compila en unos 4 s sin congelar la página, con el aviso «Preparando el agua» |
| La pirita parecía madera | Reflejo de metal y rayas finas. Visto suelto, no en la práctica |
| A 360, tocar en 56 dejaba la liga en 52 | La liga se pone donde se toca. Tocar su número sin moverla ya no cuenta como predicción |
| A 360, las fichas «40 g» se encimaban | Texto más corto y se separan lo justo |
| El botón y las fichas tapaban la piedra y el tornillo por abajo | El hilo baja solo hasta poco después de cubrir el objeto |
| En PC, «Mi cuaderno» quedaba sobre el segundo tubo | La probeta se recorre a la izquierda |
| Desde arriba, la liga tenía las puntas quebradas | Se dibuja por ángulo |
| El dibujo no descansaba por las burbujas pegadas | Ya no cuentan; la luz se aquieta sin brincar |

**Segunda corrida (17:04, commit `d06298b9`):** todo lo de la tabla visto en captura y bien. Pasan los cuatro tamaños, el teclado, `calidad=ligera` y la
lectura completa. Desde cero, el agua se ve a los 5 s. Falló una cosa: con «reducir movimiento» el dibujo no descansaba.

**Tercera corrida (17:54, commit `d8d303f7`, ya con la base lista de D):** 433, PC y proyector pasan y se vieron en captura; «reducir movimiento» también. La piedra
entrando rápido se grabó en vivo: sube el agua junto con ella y nada salta. Las gotas que salpican van en el SVG y no salen en esa grabación.

**Cuarta corrida (18:39, commit `79759a77`, ya en silencio):** sin tarjeta gráfica la práctica llega al final, a 9 cuadros por segundo (antes 5 y se atoraba); el agua se
ve más suave y los números, nítidos. Con tarjeta pasa todo menos la apertura: 16 s. Había un juego usando la tarjeta y el procesador; con la PC libre fueron 5 s tres
veces, con el mismo `agua.js`. Repetir con la PC libre. En una PC lenta puede tardar más de 5 s: sale «Preparando el agua».

**La medición de «la calma»** se corrigió en la prueba (preguntaba tarde en equipos lentos); falta correrla.

**Copia para que Gato la abra aunque la carpeta esté en otra rama:** `npx serve -l 8105 node_modules/.probeta-gato` y `/plantilla/interactivos/probeta-modelo/`. Es una
copia del commit de abajo, fuera de git; al corregir la pieza hay que rehacerla.

**Nadie lo ha comprobado:** el sonido, un celular de verdad, y un equipo con tarjeta gráfica modesta.

**Falta un motor por completar:** `revisar:motores` marca 5 de 6. El agua la dibuja `agua.js`, de la pieza, y no Tlahcuilo. A trabaja en el agua compartida y ya sabe lo de la compilación.

**Al armar:** `node plantilla/modelos/kit-instrumentos/fuentes/armar.mjs probeta-modelo`. Sin el nombre rehace también los armados de otros, que en esta rama vienen atrasados.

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

### Termómetro · `conectar/termometro` (desde la base lista de D)

5 de 6 en el tablero (24 dic, `582c54d6`). **Sin ver en Chrome:** la prueba está formada (`SOLO=motores,toques,lectura,errores,extras captura-termometro.mjs`). Después
faltan `guia`, `tlamatini`, `fisica`, `conocer`, `prueba` y `arranque`, en dos turnos: completa pasa de 15 minutos.

| Motor | Qué hace aquí |
|---|---|
| Maitl | La altura en la pinza y los ojos (`tacto.json`); la llave y el collarín, con `mechero/mandos.js` de C, sin editarlo |
| Ollin | La flama y a cuánto hierve en cada lugar. **Falta:** calentar, enfriar, evaporar y el hielo (hoy, `pasoAgua` en la página) |
| Tlahcuilo | **Falta.** Pide tres paquetes del modelo y cambia el aspecto: espera a que Gato apruebe la probeta |
| Caquiztli, Tlamatini | Como estaban |
| Amatl | Tres descubrimientos; uno es la curva del alumno (`hoja.js`) |

También: «Controles alternativos» ya no se encima con el letrero de dos renglones (lo vio D a 412 px), y la pieza dice Amoxtli.

**Pasar el agua a Ollin, cuando D avise que el hielo (térmico 1.7.0) está en `integracion/ronda-4`; no antes.** Va todo el vaso en la mesa de la flama, con el gancho
`mesa(OL)` de `quemador.js`, como `mechero/tubo.js`. Lo que dio D:
- `M.poner("vaso", { agua_g, hielo_g, temperatura_C })`, `trozo_hielo_cm` en el recipiente (1 = picado), `M.derramar("vaso", { masa_g, hielo_g })`; se lee `hielo_g`,
  `temperatura_liquido_C`, `nivel_mL`; evento `se_funde`.
- Con flama, el agua no se queda exacta en 0 °C: picado y agitando llega a 3.2 °C; en cubos de 2 cm, 14 °C a los 2 min. Usar hielo picado y que el alumno agite. El texto
  debe decir «casi no sube». Cambian los textos y la prueba que hoy piden 0 °C exactos.
- Cuánto calor pasa del agua al hielo es calibración de D, «verificar»: no se enseña como dato. Los 334 kJ/kg sí tienen fuente.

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
