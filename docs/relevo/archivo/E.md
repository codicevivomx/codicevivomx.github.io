# Relevo · carril E

Carpeta `biblioteca-e`, puerto 8005. Al día: 26 dic 2026.

## Encargo vigente (26 dic, segundo mensaje de Gato): sustituye a los anteriores del día

Las guías están en `Documents/amoxtli-reunion`. Gato aprobó A7 (claro y oscuro); la probeta es escena oscura y su vidrio no cambia. No pedir turno en la PC: el coordinador prueba en la nube.

**Probeta, `piezas/probeta-mide`, `f71ead25`,** con la interfaz 1.2.1 de F (0218b073). **Vista en Chrome** el 26 dic a 360, 433, 1366 y 1920: `probar-probeta-modelo.mjs` y `probar-mide.mjs` completas, con la prueba del lugar en cada foto.
- La página privada de Gato ya la trae. Ahí Regresar vuelve a empezar, porque no hay portada.
- D ya tiene el aviso para unirla una sola vez. La rama trae el cambio del catálogo (074db190) y la piedra más pegada al dedo (975c2d1d), que Gato no ha decidido.
- **Falta:** que Gato la juegue y diga si entra al catálogo; un celular real; oír el sonido del agua.
- Anotado: quien abre directo en «Pon 37» (`?desde=vierte_37`) llega al último paso sin haber metido la pirita ni el oro: los letreros dicen 8 y 2 mL, pero los tubos solo tienen agua.
- Cada paso declara `mira_bien` y `protegidas()` (`dibujo.js`) da su lugar.

**Después de abrir la fábrica, en `kit/cuaderno`:**
1. Con el menú del navegador se imprimen los botones y el recuadro azul, porque las reglas de `cuaderno.css` solo se activan con el botón «Imprimir» (`data-cv-imprime`). Que salga la hoja limpia de las dos formas.
2. Un renglón vacío en la hoja para escribir nombre y grupo a mano. La página no pide ni guarda ese dato.
3. Lo que dice A7 del Cuaderno: Regresar en vez de «Listo», y borrar discreto y preguntando antes. Con la interfaz 1.3.0 de F (`diseno/muestra`, 9a8c5a6c): no entra a ninguna pieza antes de abrir la fábrica.
4. Avisos de `npm run revisar:lectura` (los pasó D, encargo del coordinador): pH 162 y termómetro 85.

pH, termómetro y `escribe.js` ya están en `integracion/ronda-4` (b6c25b66); D ve en la PC el reposo de los dos.
Los seis sonidos calculados los pone A del 4 al 10 de enero; ya se acordaron los diez cambios de la probeta (`docs/propuestas/sonidos-cambios-por-dueno.md`, en `motores/caquiztli-objetos`). Los pone A en su rama y E los revisa antes de que D los una.

## Encargo anterior (25 dic, noche, mensajes de Gato)

1. Que probeta, pH y termómetro respondan sin retraso al dedo y sin nada escondido trabajando. **Hecho y visto en Chrome; Gato no lo ha jugado:** a 433 con el procesador ×4, todo lo medido responde en menos de 100 ms (`kit-instrumentos/fuentes/probar-dedo.mjs`). Guíame completo a 1366: pH 38 de 38, termómetro 33 de 33. Falta un celular real.
   En la probeta van dos commits: la flecha que se queda quieta, y aparte `hilos.js` (la piedra más pegada al dedo). El segundo no se une hasta que Gato lo juegue: cambia el peso que aprobó.
2. **La probeta nueva sustituye a la vieja en el catálogo** (opción 1 de Gato). La vieja se queda como está y no se borra. Se conserva el id «probeta»; cambian ruta, miniatura, descripción
   y datos. Se prepara en `piezas/probeta-modelo`; lo une D. Antes: que rayas y números se lean a 360 y 433, en ligera y con el vidrio vacío.
   - Falta en la nueva: medir un líquido (siete fichas del catálogo la recomiendan, casi todas para eso), Conocer, Ponte a prueba, errores con consecuencia y uso libre. Gato eligió agregar lo del punto 5.
   - La ficha del maestro (`maestros/clase.json`) pide verter y el reto de 37 mL: no va con la nueva tal como está.
   - `probeta.glb` de la carpeta vieja lo usan `plantilla/pagina/elenco.js` y `modelos/separacion/fuentes/armar-paquetes.mjs`: la carpeta se queda.
   - Mientras tanto la vieja no sale en la muestra ni en capturas. Si el 17 de enero no la ha sustituido la nueva, se oscurecen las rayas y los números de la vieja.
3. Las decisiones para Gato van al final del mensaje, bajo «DECISIÓN PARA GATO», con recomendación.
4. **«Escribir con sus palabras» en el molde** (Gato, 25 dic, 21:00). Meta: 6 de enero. Va después del pH, el termómetro y lo nuevo de la probeta. **Escrito, SIN VER EN CHROME:** `motores/escribe` (copia en `node_modules/.wt-escribe`, sobre ronda-4). Prueba: `kit-instrumentos/fuentes/probar-escribe.mjs`, en la nube. Falta que D lo conecte.
   Caja corta; a 360 el teclado no tapa la pregunta; se puede saltar; no se califica; se guarda solo en ese aparato, sin nombre, y no se envía. El porqué sale después, junto a lo que escribió.
   Hasta que escriba o la salte, nada dice la respuesta: ni títulos, ni avisos, ni cuaderno, ni textos para lector de pantalla (`docs/propuestas/practica-con-el-molde.md`, ca470a3a).
   Acordado con D (última palabra, gana sobre cualquier mensaje cruzado): archivo mío `kit/escribe.js` con su css. `abrir({ id, pregunta, porque })` da `{ texto }`, `{ salto: true }` o `{ cerrado: true }`; `cerrar()` no guarda nada. Guarda Amatl.
   De D: la llamada en `kit/pieza/practica.js` (no el de la probeta), `respondio_<id>`, `escrito_<id>` y la revisión de los datos. No se conecta a ninguna pieza: el primer uso es la práctica de G. Al tenerlo, pasarle el commit.
5. **Probeta, aprobado por Gato (25 dic):** «Mide 37 mL» y «Ponte a prueba» con 3 retos, en `piezas/probeta-mide` (copia en `node_modules/.wt-mide`). Gato la juega antes del cambio en el catálogo.
   Solo anotados, no se construyen: Conocer, uso libre y los demás errores con consecuencia.
6. **Guía de diseño, aprobada completa por Gato:** claude/guia-direccion-de-arte.md y claude/guia-diseno-codigo.md. Ya están en `Documents/amoxtli-reunion`.
   Cuando F suba plantilla/interfaz 1.2.0, en la probeta: el ojo, el asa de la liga y las flechas pasan a ser los ayudantes de F; los botones, con nuestro vidrio; y se agrega Regresar. No dibujar ayudantes propios.
   El coordinador corre las pruebas en la nube: no pedir turno en la PC para esto.
7. **Estado al 25 dic, 23:15:** la probeta (sin «Mide 37 mL» ni la piedra) está unida en integracion/ronda-4, f6b77770. «Mide 37 mL», en piezas/probeta-mide, espera a que Gato la juegue; no se une.

### Archivos sin uso (no se borran; D junta la lista para que Gato la apruebe)

En las carpetas de pH, termómetro y probeta-modelo no encontré ninguno, buscando por nombre. Sin versionar, solo en esta PC:
- `plantilla/interactivos/prototipo-probeta/` y `contenido/lectura/prototipo-probeta.json`: copia de trabajo; lo versionado vive en `prototipos/e-probeta`.
- `node_modules/.probeta-gato`, `.probeta-muestra`, `.termometro-gato` y `.depura.mjs`: copias para que Gato probara y un guion suelto.

## Encargo anterior (24 dic, 21:20, mensaje de Gato)

Gato jugó la probeta: **«Queda aprobada con detalles: ya es la base del molde.»** Sus detalles: el pico para servir, la pirita que parezca mineral y no toque el vidrio, y el vaso
borroso del fondo (reconocible o fuera). Después: pasar el agua a Tlahcuilo sin que se vea peor ni más lenta, comparando la misma vista; una muestra para que alguien la pruebe
en su cel; y terminar termómetro y pH. Pidió imágenes, rama y commit. D saca el molde de la probeta: no mover de lugar `practica.js`, `mano.js`, `probeta-modelo.css` ni `hoja.js`.

| Qué | Rama | Estado |
|---|---|---|
| Probeta | `piezas/probeta-modelo` (`ec25bac7`) | **6 de 6. Aprobada con detalles; los tres corregidos y vistos en Chrome** a 433, 360 y PC. A revisó el agua, quieta y en movimiento, y la tiene en su rama. Falta que Gato vea los detalles |
| Termómetro | `conectar/termometro` (`60726224`) | **6 de 6.** Visto en celular, PC y proyector el 25 dic. Todos los textos se leen a 360, 433 y PC (`revisar-lectura.mjs termometro`). Gato no lo ha visto |
| pH | `conectar/ph` (pieza: `f5f09729`) | **6 de 6.** Visto en celular, PC y proyector el 25 dic. Todos los textos se leen a 360, 433 y PC (`revisar-lectura.mjs ph`). Gato no lo ha visto |
| Avisos del kit | `motores/avisos-pieza` (`5ac27297`) | Ya en `integracion/ronda-4` (5dcbfe3e). El aviso se quita si queda sobre la pieza señalada |

Termómetro y pH ya están en `integracion/ronda-4` (623fec26), sin lo repetido de los dos CSS. Lo del 25 dic por la tarde va junto en `conectar/ph` (y `conectar/termometro` apunta al mismo commit): falta que D lo una.
**Guíame completo en PC, con la cámara nueva del kit:** `SOLO=guia-pc` en `captura-ph.mjs` y `captura-termometro.mjs` (ratón, 1366 × 768). Las dos pasan. En las fotos salieron, y se corrigieron: el texto del paso 7 del pH fuera de la pantalla; nombres sobre la tira (el 2.º y el 4.º frasco lo llevan arriba); un nombre bajo la flecha se esconde (`kit/rotulos-auto.js`); y «Ver todo» parecía elegido siempre (`kit/tema.css`). Estos dos cambios del kit tocan a todas las piezas y solo se vieron en pH y termómetro.

**Lo que enseñaron las fotos (25 dic), con las pruebas en verde:**
- El vidrio de Tlahcuilo tiñe lo de atrás. Sobre el lienzo transparente no se ve: el ámbar del pH y el tubo del termómetro usan `materialNPR` de tipo vidrio.
- Al cambiar los nombres de los nodos, «Conocer» dejó de encontrar el frasco. La prueba del pH ya revisa las ocho piezas (`elegida()`).
- El gris `--tinta-3` de `kit/tema.css` da 3.3 a 1 en letra chica. En estas dos piezas apunta a `--tinta-2`. D lleva al kit esto, los tamaños de PC y proyector, el fondo del título y de la ayuda, y que un aviso no tape el título; lo repetido ya se quitó de los dos CSS.
- La cámara del pH tardaba 9.3 s en regresar del vaso; ahora 2.7 s. La prueba lo mide.
- Antes de decir «todo pasó», correr TODOS los grupos con el último commit: el 25 dic dije eso del pH sin haber corrido cuatro.
- **Pendiente:** en proyector la letra va de 16 a 22 px y `contenido/lectura/LEER.md` propone 24. Falta verlo en un salón.

**El agua en Tlahcuilo:** `kit/agua-recipiente.js` (dueño: A), sin three. La pieza pone sus figuras (`figuras.js`) y sus niveles (`niveles.json`). D aprobó que el tablero lo cuente
como segunda puerta de Tlahcuilo. La fila de `tlahcuilo-cambios.md` y la versión las pone A al unir.
**Termómetro y pH en Tlahcuilo, sin Blender:** `armar-paquetes.mjs` de cada uno junta modelos ya hechos con `kit-instrumentos/fuentes/juntar-modelos.mjs` (el empacador de C, pasado al kit).
En esas dos páginas los .glb sueltos ya no se piden, pero siguen ahí: no se borran sin permiso de Gato.
**Dónde trabajo:** la probeta y el termómetro están abiertos en `node_modules/.wt-probeta` y `.wt-termometro` (copias de trabajo de git, dentro de esta carpeta); el pH, en la carpeta.
**Muestra para el cel:** `node_modules/.probeta-muestra` (la arma un guion temporal; son los mismos archivos de la rama con la página en la raíz).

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

**Al armar:** `node plantilla/modelos/kit-instrumentos/fuentes/armar.mjs probeta-modelo`. Sin el nombre rehace también los armados de otros, que en esta rama vienen atrasados.

### Termómetro · `conectar/termometro` (con la base de D hasta `8e044616`)

6 de 6 en el tablero.

| Motor | Qué hace aquí |
|---|---|
| Maitl | La altura en la pinza y los ojos (`tacto.json`); la llave y el collarín, con `mechero/mandos.js` de C, sin editarlo |
| Ollin | La flama, a cuánto hierve en cada lugar y toda el agua del vaso: calentar, enfriar, hervir, evaporar y fundir el hielo (`agua.js`) |
| Tlahcuilo | Tres paquetes (`mesa-ligera`, `-alta` y `-deluxe.glb`), con `armar-paquetes.mjs` |
| Caquiztli, Tlamatini | Como estaban |
| Amatl | Tres descubrimientos; uno es la curva del alumno (`hoja.js`) |

- **Pruebas:** `node plantilla/modelos/termometro/fuentes/probar-agua.mjs` (sin Chrome) y `captura-termometro.mjs` con turno y `SOLO=`; lo nuevo va en `motores` y `fisica`.
- **Todavía de la página, no de Ollin:** cuánto tarda la columna y los 6 °C de más si el bulbo toca el vidrio. Son ilustrativos.
- **Por verificar:** masa y áreas del vaso (salen de su geometría) y cuánto calor pasa del agua al hielo (calibración de D). No se le enseñan al alumno.
- **Cambió en la práctica:** hierve a los 5 min y medio (antes 8); con hielo y flama ya no se clava en 0 °C; moverlo revuelve el agua; para cambiar el vaso hay que cerrar el gas.

### pH · `conectar/ph` (desde `integracion/ronda-4`)

6 de 6 en el tablero.

| Motor | Qué hace aquí |
|---|---|
| Maitl | La punta del gotero (baja con el dedo; solo ensucia si de verdad toca) y la tira sobre la carta, con un clic por campo (`tacto.json`). Llevar el gotero y la tira sigue siendo arrastre de la página: la mano de Maitl pide «Soltar» y cambiaría la práctica |
| Ollin | Conectado: `mezclas.js` lleva las sustancias a la mesa de `kit/ollin/acidez.js`; `quimica.js` queda para comparar en `probar-ollin-acidez.mjs` |
| Tlahcuilo | Tres niveles, con burbujas y rótulos de la página |
| Caquiztli, Tlamatini | Como estaban |
| Amatl | Tres descubrimientos: las burbujas, el vinagre neutro y la escala en orden (`hoja.js`) |

- **Del kit, los arregla D; no tocarlos aquí:** la imagen atrasada al acercarse, `#pista` y «Soltar» sobre «¿Por qué…?». Esperar su commit.
- **La acidez:** el aviso de que vinagre, limón y jabón son un ajuste ya sale en la tabla. Por revisar: `ph.json` anota unas 37 gotas de bicarbonato para que la tira marque 7, y con Ollin el pH llega a 7 a las 42. Es una nota interna, no la ve el alumno.

Lo de abajo es de encargos anteriores.

Lo mío: `kit/guiame.js` (Tlamatini), `kit/cuaderno.js` y `kit/cuaderno-red.js` (Amatl), `kit/interfaz.css` y `.js`,
`kit/tlamatini.css`, `kit/por-que.js`, `contenido/por-que/`, `contenido/misterios/`, `interactivos/amatl/`, `probar-amatl.mjs`,
`probar-por-que.mjs`, `tlamatini-pieza.mjs`. Historial y pedidos: [../carriles/E.md](../../carriles/E.md).

## Alto (24 dic): Gato no aprobó las cuatro piezas conectadas

Probó pH, probeta, peso y masa (dinamómetro) y termómetro. Sus razones: **faltan motores, hay números que no se leen y aburren.**

- E no conecta más piezas ni pule estas. Espera el nuevo encargo.
- El trabajo en Tlamatini y Amatl se conserva.
- Las pruebas de abajo dicen que funcionan; no dicen que estén aprobadas.

## Encargo del 23 dic (tercero)

| Punto | Estado |
|---|---|
| 1. Aviso de gas | Hecho en «¿Por qué?», en los datos del termómetro y en la ficha del maestro. En la pieza del mechero lo cambia C |
| 2. Interfaz 1.0 | Hecho en cuaderno, misterio, predicción y «¿Por qué?». Capturas: [../interfaz-e/](../../interfaz-e/) |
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

Completos, con el JSON para pegar, en [../carriles/E.md](../../carriles/E.md), «23 dic (noche, tercer encargo)».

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

Celular real, Safari, Firefox y lector de pantalla. El último commit, en GitHub: revisar su corrida. Rendimiento sin medir ([../medidas-pendientes.md](../../medidas-pendientes.md)).

## Lo que sigue

1. Esperar el nuevo encargo de Gato.
2. Mechero, separación, balanza y estereoscopio: sin conectar hasta que Gato lo diga.
3. `diseno/pagina` avanzó después de `9fef2aab`, que es la versión unida aquí. Al traer la nueva choca `probar-salon.mjs`, de F.
4. «Controles alternativos» del termómetro: corregido en cel y en PC; lo vigila el grupo `extras`.


---

# Relevo del 26 al 28 dic (movido aquí el 31 dic)


26 dic 2026, al cerrar. Carpeta `biblioteca-e`, puerto 8005. Lo viejo está en [archivo/E.md](archivo/E.md).

## Qué hago ahora

**La fábrica abre el 31 de diciembre (margen, 3 de enero).** Desde el 4 de enero la probeta la trabaja A. El cuaderno, todavía no.

**Turno de noche del 27 dic, terminado.** Sus dos ramas ya están en ronda-4 (`2f6bda97`). Lo anterior (lectura, atajo, hoja, letra, pruebas, «Guardando…») ya está en ronda-4 (`0bfa04f5`).

| Rama | Commit | Carpeta | Estado |
|---|---|---|---|
| `interfaz/caja-comun` | `3a44b22b` | `.wt-caja` | Interfaz 1.3.1 en las ocho piezas del kit. Ya en ronda-4. No la probé a 433: D encontró y corrigió ahí «Controles alternativos» partido |
| `arreglo/medir-noche` | `15365000` | `.wt-guardando` | Probeta: al guardar, los textos y tiempos del molde. Jugada completa a 360 y 1920 |
| `arreglo/reunion-e` | `aed0e947` | `.wt-guardando` | Probeta: la portada y la pestaña dicen «Amoxtli». Desde ronda-4, sin unir y SIN VER EN CHROME |

**Comodidad (28 dic, vigente):** reglas 1 y 2, en Tlamatini. Rama `arreglo/comodidad-e`, commit `22df714a`, carpeta `.wt-comodidad`; ya trae `motores/ver-por-dentro`. Formato y ritmo en `kit/frases.js`; prueba, `npm run revisar:frases`. Los 27 textos están aprobados y viven en `microscopio-demo/comodidad.json`; las respuestas también (`docs/propuestas/comodidad-respuestas.md`). Las respuestas 7 a 10 ya están revisadas contra las fotos nuevas de B. Cuando A conecte: leer todas las frases en pantalla, a 360 y 433. Los conecta A. Al conectarlo, sube Tlamatini a 1.4.0 con su fila y rearma.

### Dónde me detuve (28 dic, 17:30)

Todo está subido; no quedó nada a medias en la PC.

- **Hecho:** frases, topes en una sola versión, aviso corto a 360 y respuestas 7 a 10 con las fotos nuevas de B (`22df714a`). Gato aprobó la pregunta 9 con «ovalado» y los avisos `foto_10x` y `foto_40x`. Pasan mi prueba, `revisar:encontrar`, `lint`, `armar:revisar` y las revisiones de D y C. `tipos` pasó en `102b307a`; no se repitió después de unir lo de B.
- **Falta:** ver las frases en pantalla (ninguna de las nuevas se ha visto); D ya cerró la segunda unión (`integracion/comodidad`, `5126c818`): para editar `comodidad.json`, partir de ahí y avisar a A. Falta confirmar en la rama de A (`de7e36fd`) que estén conectados `leeTope`, `no_alcanza`, `accion_hacia` y los dos avisos; Tlamatini 1.4.0. Seis muestras siguen sin mapa.
- **Siguiente paso:** esperar el commit de A con las frases conectadas. Con él, leer todas en pantalla a 360 y 433. La pausa de `comodidad.json` ya terminó.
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
