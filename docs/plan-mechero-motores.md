# Plan · pasar el mechero a los motores · C · 22 dic 2026

**Pasos 1 y 2 hechos** en `piezas/mechero-niveles` (22 dic) y **paso 3** en `piezas/quimica-completa` (23 dic). Del 4 está
hecha la mitad; el resto es plan.
Es la primera receta; las demás piezas de C la copian. No hace falta esperar a
`motores/ollin-3`: el módulo térmico que se usa aquí (1.4.0) ya está en `main`.

## Qué hay hoy

| Motor | En el mechero hoy |
|---|---|
| Tlahcuilo | ligera, alta y deluxe con selector (paso 2) |
| Maitl | la llave, el collarín y la altura del alambre, en `mechero/mandos.js`. Lo usa también separación (paso 3) |
| Ollin | una mesa térmica en `quemador.js`, solo para el sonido. La flama y las temperaturas que se ven salen de cuentas propias |

`quemador.js` también lo usan separación y termómetro (la flama completa) y balanza (solo los °C que queman).

## Pasos

Un commit por paso, cada uno con su suite en verde. El orden va de lo que menos cambia a lo que más.

1. **Foto de partida.** Suite del mechero, separación y termómetro; medidas de arranque y capturas. Es la vara para todo
   lo demás.
2. **Tlahcuilo, tres niveles.** Copiar los tres `.glb`, escribir `niveles.json` (`revisar-manifiesto.mjs --escribir`),
   crear el pintor como en el microscopio y agregar el selector. Cápsula, pinzas y tubo se quedan con un solo archivo.
3. **Maitl, controles.** `tacto.json` con llave (0 a 90°, topes duros), collarín (0 a 90°, topes duros) y altura del
   alambre (desliza). Agregar el mechero a `probar-maitl-intencion.mjs`. El cerillo, las pinzas, el tubo y la manguera
   esperan a los agarres (etapa 4).
4. **Ollin, la flama.** Una sola regla: el tipo de flama, el gas suelto, la llamarada y el apagado se leen de
   `M.ver("mechero")` y `M.cuando(…)`. Se hace en `quemador.js`, así que llega a separación y termómetro a la vez.
5. **Ollin, el agua del tubo.** Tubo de borosilicato con su agua: calentar, hervir y enfriar salen de la mesa. Hierve a
   92.6 °C en la CDMX, no a 100.
6. **Ollin, metal y porcelana.** Primero el alambre (el nicromo ya tiene dato). Pinzas y cápsula, solo cuando sus
   materiales lo tengan (ver riesgos).
7. **Cierre.** Mono, las tres suites, medida en el cel de Gato y la receta escrita con lo que cambió en el camino.

## Receta del paso 2 (lo que sirvió, para separación, balanza y estereoscopio)

1. Copiar los tres `.glb` a la página y comprobar que sus nodos tienen el mismo padre, pivote y giro que el modelo de antes.
2. `niveles.json` con `revisar-manifiesto.mjs --escribir`; la página lee de ahí los nombres de archivo.
3. `crearPintor`: la página trabaja con `TLA.nodos`, que existen desde el arranque. Lo que depende de las mallas (qué se toca, los realces)
   va en `alVestir` y se cambia en `alCambiar`.
4. Lo que la página cuelga de un nodo (zonas de toque, madera quemada) va en `sinJuntar` y en su propia lista, `propios`.
5. Lo que deforma mallas (la manguera bajo el dedo) se endereza al cambiar de nivel e ignora las mallas de los otros.
6. En deluxe la tinta es de pantalla: los contornos propios de la página se esconden (`tintaPropia`).
7. Prueba `SOLO=niveles`: las mismas interacciones con el dedo en los tres, y la misma pieza bajo el dedo.

Lo que se agregó en separación (23 dic), para mesas con varios instrumentos:

8. Un paquete por etapa y nivel, no uno por instrumento: `mesa-*.glb` (arranque) y `fuego/fuego-*.glb` (después). Los junta
   `armar-paquetes.mjs` desde los modelos de cada pieza, sin remodelar; la suite avisa si quedaron viejos.
9. Un `crearPintor` por paquete. El primero dibuja y decide el nivel; los demás lo siguen (`seguirMesa`). Los materiales de cada paquete
   llevan otro nombre: el kit los guarda por nombre y, si se repiten, comparten la transición.
10. El agua es una sola para los tres niveles (la malla de ligera): así ni el volumen ni el nivel dependen de la calidad.
11. En deluxe, lo tejido y los granos van en `calca` (sin tinta): si no, quedan en una mancha café.

Lo que se agregó al hacerla más rápida (23 dic; causa y medidas en `docs/fidelidad/separacion-rapida.md`):

12. Orden de la red: portada y datos, luego el código, y el modelo cuando ya bajó el código de la página. Así baja mientras el código se prepara.
13. Lo que se usa después se pide después: el código del mechero va con `import()` en la segunda etapa, y esa etapa se arma con el dedo
    levantado, para no detener el giro.
14. Ningún cuadro antes de que la mesa esté lista. Un cuadro a medias compila materiales y deja ocupada la tarjeta gráfica.
15. Las piezas de la página que no cambian por dentro se juntan con `juntar()` del kit. En deluxe también se esconde su contorno junto.
16. En ligera, en una mesa con muchas piezas, cada una lleva menos triángulos que en su propia página. El agua se copia entera (de su forma
    sale el volumen) y las orillas se dejan fijas (`-slb`): si no, las cifras del vaso y «GAS LP» se deforman.

## Receta del paso 3 (controles en Maitl)

1. `tacto.json` declara cada control: topes, fricción y muescas. Un dato que solo vive ahí no se repite en la página (la altura máxima del
   alambre ya sale de ese archivo).
2. Si dos páginas usan los mismos controles, van en un módulo (`mandos.js`), no copiados. Separación lo pide junto con el mechero, después
   de abrir.
3. `crearGiro` se queda solo para medir cuánto giró el dedo, porque ya filtra los brincos junto al eje. Los topes y la vibración son de Maitl.
4. Si la página redondea su valor (el alambre va en mm enteros), no se vuelve a tomar en cada movimiento: un arrastre despacio se trabaría.
5. Pruebas: `probar-mandos.mjs` (node) y `PIEZA=mechero node probar-maitl-intencion.mjs` (Chrome).

Cambia al tacto: una sola vibración al llegar a un tope (la llave vibraba dos veces), el control cede 2° y regresa, y ya no hay un
pulso cada 15° de giro, porque una llave y un collarín reales no tienen muescas. Termómetro sigue con su arrastre de siempre.

## Paso 4: la flama y el gas salen de Ollin

**Hecho.** El tipo de flama y el apagado de la que sopla. Se quitaron la regla propia y el reloj de 2.5 s. Los cortes de Ollin son los
mismos: en 966 combinaciones de llave y collarín las dos reglas dieron el mismo tipo, y la que sopla se apaga a los 2.5 s en las dos.
Cambia un detalle: entre amarilla y azul, Ollin espera medio grado más de collarín para regresar, y así el color no parpadea en el límite.

**El gas suelto (decidido el 23 dic).** Se junta según cuánto se abrió la llave. Reglas:

- Cualquier gas sin flama es un error, también con la llave a 20°. Avisa en cuanto sale y el Guíame no avanza, aunque la flama prenda
  después, hasta cerrar y ventilar (`conGas`, en `mechero/valores.js`, para mechero, separación y termómetro).
- La apertura solo cambia cuánto se junta, cuánto tarda en irse y qué tan grande es la llamarada.
- Se da por ventilado con la llave cerrada y menos del 10 % del límite inferior de inflamabilidad, el umbral de «atmósfera peligrosa» de
  OSHA ([29 CFR 1910.146](https://www.law.cornell.edu/cfr/text/29/1910.146)). Hasta entonces no hay otro cerillo.
- Si el cerillo llega a la boca con la llave ya cerrada y todavía hay mezcla, también hay llamarada.
- **Por arriba del límite superior (9.5 %) sigue la regla de antes** (más de 3 s de gas), porque Ollin ahí no emite «llamarada» (pedido 12
  a D). Con la calibración de hoy no se llega: al tope se junta 6.2 %.

Los tiempos salen de números de **calibración** (gasto, volumen y ventilación). No se muestran al alumno ni son dato real. Node:

| Llave abierta y sin flama | Antes | Con Ollin (calibración) |
|---|---|---|
| Llamarada, llave al tope | desde 3 s | desde 1.7 s |
| Llamarada, llave a 40° | desde 3 s | desde 7.9 s |
| Llamarada, llave a 20° | desde 3 s | no se junta bastante; el error es el mismo |
| Ventilar después de 12 s, a 20°, 40° y tope | depende del tiempo | 6, 10 y 13 s |

Pruebas: `probar-gas.mjs` (node: 20°, 40° y tope; pronto, tarde y muy tarde; cerrar, ventilar y volver) y `SOLO=errores` en Chrome.

**El cerillo** arde 18 s en las tres piezas (`VIDA_CERILLO`). Es calibración: la norma de cerillos de EE. UU. (16 CFR 1202) no fija un
tiempo y lo demás que hay son páginas generales que dicen de 10 a 15 s. La tarjeta solo dice «unos segundos».

**Decidido el 22 dic:** el aire que tiembla va en ligera y alta; en deluxe queda apagado, pendiente de A.

## Paso 5: el agua del tubo sale de Ollin

**Hecho.** `mechero/tubo.js` declara un tubo de borosilicato con 8 mL de agua. Calentar, hervir, evaporar y enfriar salen de la mesa de
Ollin, la misma del gas y la flama. Se borró la cuenta propia y sus números fijos: 7 °C por segundo, el tope de 100, el 98 y los umbrales
de burbujas, vaho y vapor, que ahora dependen del punto de ebullición.

- **El hervor sale del lugar** (Ajustes: ciudad o altitud; por omisión, Ciudad de México). No hay un número escrito en la pieza.
- **Una sola cuenta.** El brinco del agua saca agua y calor de la mesa. Va a un objeto «salpicadura» hasta que Ollin tenga una acción para
  derramar (pedido 13 a D).
- **El dedo y la mano miran el vidrio**, no el agua.
- **Tiempo real.** Si la espera pasa de 30 s sale «Adelantar el tiempo», con su reloj. Los peligros siguen contando y lo detienen.
  Se quitó el enfriado 12 veces más rápido que estaba escondido en «enfriar» y «c_enfriar».

| | Antes | Ciudad de México | Veracruz |
|---|---|---|---|
| Temperatura del hervor | 98 a 100 °C, fija | 92.6 °C | 100.0 °C |
| Hierve, llave a la mitad | ≈ 12 s | 35.5 s | 38.7 s |
| Hierve, llave al tope | ≈ 12 s | 20.8 s | sin tabla |
| Se seca, llave al tope | nunca | 111 s | 113 s |
| El vidrio baja a 44 °C | ≈ 60 s de constante | 386 s | 416 s |
| El tubo del mechero se enfría | 10 s (a escondidas, 12×) | 120 s, o 4 s adelantando | igual |

**Con cuenta propia todavía** (paso 6, faltan datos de material): el tubo de latón del mechero, la cápsula y las pinzas. La masa y las
áreas del tubo de ensayo son cuentas de su geometría: «verificar». El paso «c_azul» todavía avanza por segundos en la flama.

Pruebas: `probar-tubo.mjs` (node, dos lugares) y `SOLO=tubo,fisica,manos` en Chrome.

## Qué código propio se borra

| Archivo | Se borra | Lo sustituye | Paso |
|---|---|---|---|
| `mechero.js` | carga del `.glb`, materiales, contornos y resolución del lienzo | Tlahcuilo | 2 |
| `mechero.js` | `GIROS`; las vibraciones de tope de la llave (hoy vibra doble) | Maitl | 3 |
| `quemador.js` | `tipo()`, los contadores de gas suelto, el reloj de 2.5 s de la flama que sopla | Ollin | 4 |
| `practicas.js` | las cuentas de `tubo_c` y el hervor a 98 °C | Ollin | 5 |
| `mechero.js` | `pasoSonda` y el calentamiento de `temperaturaZona` | Ollin | 6 |
| `practicas.js` | las cuentas de `capsula_c` y `pinzas_c` | Ollin | 6 |

**Se queda en la pieza:** el dibujo de la flama (`flama.js`), humo, vapor y metal al rojo (`fisica.js`), el cerillo, el
hollín y el brinco del agua (Ollin no los simula todavía), los textos y las prácticas.

## Riesgos

| Riesgo | Qué hacer |
|---|---|
| **Faltan datos de materiales.** Ollin no arma porcelana ni acero inoxidable (cápsula y pinzas): su calor específico está vacío, «sin fuente abierta» | paso 6 aparte. C busca las fuentes y D las agrega; mientras, esas dos cuentas se quedan |
| **Dos dueños de la pantalla.** El aire que tiembla (`crearTemblor`) reemplaza el dibujo del cuadro, y la tinta de deluxe también | que Tlahcuilo reciba el temblor como una pasada más. Lo decide A antes del paso 2; si no, deluxe sale sin temblor |
| **Tres piezas comparten `quemador.js`** | los pasos 4 y 5 no se cierran sin las suites de separación y termómetro |
| **Cambian los tiempos.** Hoy el agua del tubo hierve en ≈ 12 s, más rápido que en la realidad, y Guíame cuenta con eso (también con el tubo caliente a los 20 s y el olor a gas a los 10 s). Ollin da los suyos | medirlos en el paso 1 y presentar la tabla a Gato: o el alumno espera, o la mesa se adelanta sola (`M.adelantar`) |
| **Los números de Ollin y Maitl son de prueba** | Gato aprueba el tacto y la flama en el cel, no solo la suite |
| **Peso.** El alumno baja primero ligera (128 KB; hoy, 146 KB) y luego alta (163 KB) | medir el arranque en el paso 2 |

## Qué necesito que decidan

1. **A:** cómo entra el aire que tiembla en el dibujo de Tlahcuilo.
2. **Gato:** si el gas suelto se junta según cuánto se abrió la llave (tabla del paso 4) o sigue contando segundos.
3. **Gato:** si el agua del tubo espera su tiempo real o se adelanta, y si está bien que hierva a 92.6 °C (CDMX).
4. **D:** si acepta los datos de porcelana y acero inoxidable cuando C los traiga con fuente.
