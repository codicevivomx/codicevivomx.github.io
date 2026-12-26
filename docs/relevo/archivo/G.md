> **Archivo. No se lee al empezar.** Historia del carril G hasta el 26 dic 2026, completa. Lo vigente está en `docs/relevo/G.md`; si se contradicen, gana aquella.

# Relevo · carril G · Templo Mayor, «Día claro» (23 dic 2026)

**Quién soy:** chat G. **Carpeta:** `C:\Users\Gato\Documents\biblioteca-g` (la sesión abre en `biblioteca-infografias`, de otro carril: no tocarla; usar rutas absolutas). **Rama:** `historia/estilos-3d`.
**Commits:** todo en origin hasta el commit de esta hoja (ver `git log origin/historia/estilos-3d`). **Puerto:** `captura.mjs` abre servidor en puerto libre y Chrome en 9347.

## Regla de Gato sobre lo pesado (24 dic; tal cual)
> 3. Desde ahora, un solo proceso pesado a la vez, por partes, con tope de 6 GB de memoria y revisando que queden más de 20 GB de disco. Si se acerca al tope, se detiene solo.
> 4. Todo lo pesado va con turno del semáforo, aunque no abra Chrome ni Blender.

- **Cómo se cumple:** `T/dia-claro/fuentes/pesado.py` envuelve cada paso y, dentro de un turno, corta solo. `python probar-pesado.py` lo comprueba sin gastar memoria (12 s, sin turno).
- **Pesado aquí** es todo lo que usa la tarjeta de video, abre Chrome o Blender, o arma geometría: `ciudad.py`, `vuelo.py`, `choques.py`, `visto.py`, `volar.py`, `arcilla.py`, `empaca_vuelo.py`, `captura.mjs` y los videos. Uno tras otro, nunca en paralelo. Medidas como ligeras (menos de 10 s y 0.3 GB), pero en la vuelta van igual dentro del turno: `prueba-dibujo.mjs` y `prueba-sombras.mjs`. Ligero: editar, `node --check`, `ruta.py`, `prueba-abre.mjs` y `agua/prueba.mjs`.
- **Por qué:** el 24 dic, de 00:18 a 00:26, un video con `volar.py` guardó en memoria lo de cada cuadro. Dos copias llegaron a 22 GB cada una, llenaron memoria y disco y afectaron a D y a la fila de todos.

## Lo de hoy (Gato, 26 dic, ~00:40; tal cual, sin el nombre de una persona). Manda sobre lo de abajo
> G · Opus. SÍ: Gato aprueba la flecha de lado también en la prensa, pasos 29, 32 y 34. D ya puede unir 6b7df9b1. En la nube, 29 y 32 pasaron a 360.
> 1. Dinamómetro: termina la repetición a 390 y 1366 con el cilindro colgado, sube y pásale el commit a D. Manda antes y después.
> 2. Prensa, detalle chico a 360: «Controles alternativos» tapa parte de la escala derecha en 29 y 32. Muévelo a donde no tape nada que se lee.
> 3. Presentación del instrumento: cómo se llama, qué mide y un gesto libre, antes de «arrastra el aluminio». Velo en Chrome y manda la imagen. D la une cuando Gato diga que sí.
> 4. «La sal que ya no se ve»: meta 6 ene. Ve preparando los datos y el texto. La sal la hace C en kit/sal.js para el 3 ene: acuerda con él cómo la usas y no hagas otra.
>
> «100 g» lo une D. La lupa crema se va con el blanco frío de A. Solo tus ramas, con [skip ci].

| Qué | Rama y carpeta (en `D:\respaldo-amoxtli-G\`) | Commit | Estado |
|---|---|---|---|
| Flecha de lado, dinamómetro | `arreglo/dinamometro-flecha` · `flecha` | `c3457798` | D ya la unió (`469a23fb`). Vista a 360, 390 y 1366, en ligera |
| Flecha de lado, prensa | `arreglo/prensa-leer-360` · `prensa-360` | `6b7df9b1` | D ya la unió (`c10972d7`). Vista a 360 y 433 en 29 y 32; el 34 lo prueba D |
| «Controles alternativos» | la misma | `986d1f6b` | D ya lo unió (`9dbf83ca`) y vio también el 34 a 360. Visto a 360 y 433 en 29 y 32, 12 de 12. Sin ver: el botón abierto |
| Números del dinamómetro en celular (lo avisó D) | `arreglo/dinamometro-flecha` · `flecha` | `671fa14a` | Aprobado por Gato (26 dic) y unido por D (`195b207c`) |
| Presentación | `prueba/molde-presentacion` · `presenta` | `daca0e5a`, subido | Aprobada por Gato (26 dic). A 360 solo salía el último nombre, en la nube y en la PC: el tiempo contaba antes de verse. Ahora cuenta desde que se ve, y un jalón rápido no se pierde. Práctica completa en Chrome a 360, 433, 1366 y 1920: todo bien; a 360 sin tarjeta gráfica (unos 8 cuadros por segundo) también salen los seis nombres. D ya la unió (`892580b6`). Falta que Gato la juegue |
| Después de la fábrica (Gato, 26 dic) | sin empezar | — | Los gramos cortados del lado derecho del dinamómetro a 360 |

- **Sin ver en ninguna:** celular real, movimiento y sonido.
- **Con C, acordado:** una sola sal, la de su `kit/sal.js`, que se lleva mi `granos.js`. Los nombres de sus funciones están en `docs/propuestas/practica-con-el-molde.md`. Ya funciona en node: rama `conectar/sal`, `8115bc71`. Con mis manos y Ollin da todo bien, también en la cucharadita (`probar-juntas.mjs`). No le falta nada para mí. Sin ver en Chrome.

## La fábrica, mucho antes (Gato, 25 dic, ~22:00; tal cual). Manda sobre las fechas de abajo
> Para todos. Gato quiere la fábrica mucho antes. Metas: abierta el 31 dic (margen al 3 ene) y probada el 6 ene. Esto cambia el orden de la fila de Chrome, no la calidad.
> 1. Hasta que abra la fábrica, D pasa primero: si D está en la cola, los demás le ceden el siguiente turno. Quien ya está corriendo termina.
> 2. Después de D: lo que D necesite para unir (C balanza, E probeta, B estereoscopio). Luego G con «La sal». Al final, lo demás.
> 3. Los turnos son cortos: menos de 10 minutos y una sola cosa. Lo que se pueda revisar sin Chrome se revisa antes de formarse.
> 4. Si algo falla, no repitas toda la prueba: corre solo el paso que falló.
> 5. Nadie agrega nada nuevo a esas cinco piezas. Solo arreglos.
>
> G: avanza con todo lo que no dependa de D.

## Una sola sal para la balanza y «La sal» (25 dic, ~22:50; lo pasó C de parte de Gato)
- **C escribe el archivo común** (propuesto: `kit/sal.js`, si D está de acuerdo): la forma del montoncito, con orilla irregular, el dibujo de los granos, su sombra y los tres niveles.
- **G se queda con `granos.js`:** levantarse, girar con el agua, adelgazar y caer. Su cono perfecto se cambia por la forma de C.
- **Acordado:** x, y, z, lado en metros; grano de 0.9 mm; por gramo, 62 en ligera, 150 en alta y 250 en deluxe (topes 500, 1200 y 2000). 2000 está sin medir.
- C empieza cuando la balanza esté unida. Meta que dio C: 3 de enero.

## Presentar el instrumento (Gato, 25 dic, ~21:20; tal cual). En curso
> G: primera prueba con una persona de fuera (25 dic). Jugó la copia del dinamómetro hecha con el molde y dijo que los gráficos son buenos y que está bueno, pero que falta saber cómo se llama el instrumento y cómo se usa, porque empieza dando instrucciones. Gato quiere corregirlo.
> Diseña la presentación del instrumento para el molde, con el dinamómetro como ejemplo:
> 1. Una frase: cómo se llama y qué mide.
> 2. Un gesto libre: el alumno jala el gancho, el resorte se estira y el disco baja en la escala. Sin respuesta correcta. Si jala de más, topa, pero no se daña.
> 3. Los nombres de gancho, resorte, disco y escala salen al tocarlos o moverlos, no todos juntos.
> 4. Después viene la pregunta de los cilindros, como hoy.
> 5. Lo mismo, más corto, antes de usar la balanza.
> Límites: máximo 2 renglones por pantalla, unos 15 segundos, se puede saltar y no se repite a quien ya lo hizo. El nombre y el uso se pueden volver a ver con un botón. No reveles la respuesta de la práctica. Que el resto quede igual: a Gato le encantó.
> Escríbelo como regla general del molde: ninguna práctica pide usar un instrumento sin haberlo presentado. Aplícala también en «La sal que ya no se ve».
> Puedes construirlo en una rama tuya que salga de prueba/molde-dinamometro; D lo une después. Avísale para no tocar los mismos archivos. Enséñale a Gato antes y después a 433.

- **Rama y estado:** en la tabla de «Lo de hoy».
- **Revisión para D:** vistas a tamaño completo la prensa y el dinamómetro unidos (guía entera a 433 y 360). Bien para subir. Pendiente de la regla 3: en la prensa a 360, pasos 29 y 32, no se leen los números del dinamómetro y no hay «Leer de cerca».
- **«La sal»:** echar, revolver, textos y su prueba, en `docs/propuestas/la-sal/`. Corren en node; el kit debe ser el de `prueba/molde-presentacion`:
  `node docs/propuestas/la-sal/probar-manos.mjs file:///…/plantilla/interactivos/kit/`

## Prioridades vigentes (Gato, 25 dic, ~17:45; tal cual). Mandan sobre todo lo de abajo
> Prioridades, en este orden. Lo demás espera, salvo lo que ya estén terminando.
> 1. DEMO (F): rendimiento, piedra jugable y tlacuache en cuatro escenas. Meta: 27 o 28 dic. F pasa primero en la fila de Chrome.
> 2. FÁBRICA, límite 17 ene, meta 10 ene:
> - D: une dinamómetro, prensa, balanza y probeta-modelo en ronda-4; después, el molde con lectura.
> - C: conecta Tlahcuilo a la balanza.
> - B: conecta Tlahcuilo al estereoscopio. Luego, qué motores le sirven a «Entrar a la célula» sin cambiar lo que me gustó; los que no, con su razón.
> - A: Yollotl, primero el diseño en una hoja.
> - E: revisa que la probeta, el pH y el termómetro respondan sin retraso al dedo.
> - G: cuando el molde esté aprobado, harás una práctica nueva solo con él. No empieces todavía.
> 3. Nada de piezas ni ideas nuevas hasta terminar esto.
>
> «Listo» significa: visto en Chrome, sin nada escondido trabajando, y jugado por mí. Digan siempre qué falta y qué no probaron.

## Puesta al día de Gato (25 dic, 20:00; tal cual). Manda sobre lo anterior del mismo día
> G: en espera hasta que yo apruebe el molde. Cuando D una el dinamómetro, revisa los pasos 5 y 15.
>
> TODOS: en pausa hasta el 26 de febrero los personajes, los laboratorios oscuros, la idea nueva del mechero y la casa. Las ideas nuevas se anotan, no se construyen. Nadie borra archivos. Nadie une nada sin mi sí, salvo lo que ya le aprobé a D.


**Aprobación y corrección de Gato (25 dic, ~20:10; tal cual):**
> G: sí, aprobado por Gato. Cuando D una el dinamómetro, pide la flecha de lado en los pasos 5 y 15 y ajusta su prueba. Que no tape números, rayas ni el disco a 360, 390 y 1366. Enseña antes y después.
>
> Corrección: en el mensaje para todos faltó decir que sí se permite mejorar célula, probeta, separación, Templo Mayor y cuaderno. En Templo Mayor puedes arreglar o mejorar lo que ya existe, sin agregar partes nuevas. Blender sigue en pausa y la demo y la fábrica van primero.

- **A las 20:01, D no había subido el dinamómetro unido** (`integracion/ronda-4` en `592ab1d7`).
- **Pasos 5 y 15, qué revisar:** que los números se lean a 390 en ligera y que la flecha no tape la escala. **La flecha de lado, aprobada:** cuando D suba el dinamómetro unido, en `dinamometro.js:1039` pasar `{ lado: "izquierda" }` a `SENAL.apuntar` solo si `senal` es `leer_dinamometro`, y ajustar la prueba de la guía, que hoy pide la punta encima del disco. Un turno corto, después de F: pasos 5 y 15 a 360, 390 y 1366, antes y después, con números, rayas y disco sin tapar. **Solo el dinamómetro:** la prensa (pasos 29 y 32) no entró en esta aprobación.

## «La sal que ya no se ve»: orden y reparto (Gato, 25 dic, 21:00; tal cual)
> G: sí a equilibrar antes de revolver. El orden queda: echa la sal, equilibra y lee 8.0 g, pone su marca de cuánto marcará cuando ya no se vea, revuelve, suelta, mira la aguja quieta y explica con sus palabras. Tú escribes echar y revolver; el dedo lleva la varilla de verdad. No copies las dos fallas que halló C. Al revolver, el tiempo rápido se avisa en el paso. Sigue sin construir hasta que D te dé el commit. Cierra los datos en «verificar»: el vaso, el tiempo en disolverse y la caída de la sal. Si no hay fuente, se marcan como supuesto.
>
> Nadie une nada sin el sí de Gato, salvo lo ya aprobado a D.

- D sube al molde llevar cosas a su lugar, equilibrar la balanza y la sal con la balanza en Ollin; E, escribir con sus palabras. Los dos, meta 6 de enero, para que G llegue al 10. D dirá el 2 de enero cómo va.
- **Datos cerrados:** el vaso, el tiempo y el caudal quedan como supuesto; el ángulo con que resbala la sal sí tiene fuente. Están en la hoja.
- **Falla hallada en Ollin:** la sal se disuelve casi sola en agua quieta (de 8 g quedan 2.4 a los 30 s). D la arregla en lo del 6 de enero; no se toca el motor desde aquí.
- **Evaporación:** con el valor general de Ollin la lectura bajaba a 7.9 a los 3.7 min. Se corrige con un dato de la pieza; a los 30 min sigue en 8.0 (node).

## Práctica elegida (Gato, 25 dic, noche; tal cual)
> G: Gato elige «La sal que ya no se ve». No la construyas hasta que D una el molde con sus dos cambios. Mientras tanto, sin Chrome:
> 1. Busca la fuente de que la masa se conserva al disolver, y comprueba las cantidades: 8 g de sal en 50 mL.
> 2. Di «cucharadita», no «cucharada»: una cucharada lleva mucha más sal. Pon los gramos como dato y verifica cuánto cabe.
> 3. El agitador: si se queda en el vaso, la balanza también lo pesa. Decide si cuenta desde el principio o si se saca, y qué pasa con las gotas que se lleva. Que sea físicamente cierto.
> 4. No digas la respuesta antes. Al terminar, el alumno explica con sus palabras por qué la aguja no regresó.
> 5. Pásale a D la lista de lo que debe subir al kit: llevar cosas a su lugar, equilibrar la balanza, echar y revolver. Acuerda con C lo de revolver, porque Separación ya lo resolvió.
>
> Es la prueba de la fábrica: apunta cuánto tardas, cuántas líneas propias escribes y qué le faltó al molde. No agregues nada más.

- **Hecho sin construir:** fuentes, cantidades, agitador y regla de no decir la respuesta, en `docs/propuestas/practica-con-el-molde.md`. Cuentas: `D:\respaldo-amoxtli-G\taller\sal\cuentas.mjs` (node, importa la mesa de Separación sin tocarla).
- **Espera a D:** el commit del molde. No se construye antes.
- **Acordado con C (25 dic):** la receta de echar y revolver está en la hoja, y ya se le pasó a D. El acuerdo de C no es permiso para construir.

## Molde aprobado (Gato, 25 dic, 20:22; tal cual)
> G: Gato aprobó el molde del dinamómetro (25 dic, 20:22). Todavía no empieces la práctica nueva. Espera a que D lo una con dos cambios: que no dibuje en reposo y el círculo con la aguja real. Mientras tanto, sin construir, propón en media hoja qué práctica harías para probar el molde. Tiene que servir a lo de febrero: célula, probeta, separación, Templo Mayor o cuaderno. Di qué usarías tal cual y qué crees que le falta al molde. Gato elige.

- **Propuesta entregada:** `docs/propuestas/practica-con-el-molde.md`. Recomendada: «La sal que ya no se ve». **No se construye** hasta que Gato elija y D una el molde con sus dos cambios.

## Decisiones de Gato (25 dic, noche; tal cual lo que toca a G y a todos)
> C, F y G: quedan en pausa hasta el 26 de febrero los personajes, los laboratorios oscuros, la idea nueva del mechero y el prototipo de la casa. No se borra nada. Las ideas nuevas se anotan y no se construyen, salvo lo que mejore célula, probeta, separación, Templo Mayor o cuaderno.
>
> Todos: nadie borra archivos sin uso todavía. Anótalos en tu relevo; al terminar la unión, D junta una sola lista para que Gato la apruebe.
>
> De ahora en adelante, si necesitas una decisión de Gato, ponla al final de tu mensaje bajo «DECISIÓN PARA GATO», con tu recomendación.

- **La casa queda en pausa hasta el 26 feb 2027,** aunque antes se libere Blender. Se queda como está en `prototipos/G-casa` (`9dacd02d`); al retomarla, seguir en «Orden de lo que falta», paso 1.
- **Templo Mayor:** se puede arreglar o mejorar lo que ya existe, sin agregar partes nuevas. No se adelanta a la demo ni a la fábrica, y Blender sigue en pausa.

### Archivos sin uso de G, para la lista de D (25 dic; no se borró ninguno)
Ningún archivo de código los carga: se buscó cada nombre y se leyó cómo arma el código los nombres por partes. No se probó en Chrome quitándolos.

| Dónde | Qué | Tamaño | Nota |
|---|---|---|---|
| `historia/tenochtitlan/dia-claro/datos/` | `lago.bin`, `lago.json`, `pie.bin`, `pie.json`, `nubes-lago*.webp`, `nubes-pie*.webp` (8) | 1.6 MB | Son de los dos cuadros de antes del vuelo; la página abre `vuelo-N.bin`. Los vuelve a hacer `empaca.py` |
| `historia/tenochtitlan/dia-claro/cuadros/` y `vueltas/` | 16 y 2 fotos | 3.2 MB | Solo son registro de cómo se veía |
| `historia/tenochtitlan/estilos-3d/vueltas/` | 169 fotos de las rondas a, b, c y arcilla | 4 MB | Registro. `notas.md` se queda: guarda la crítica |
| `historia/tenochtitlan/pagina/img/` | 24 imágenes sin pintar de 12 vistas que ya tienen su versión pintada | 0.9 MB | La página usa la pintada si está. Comprobar antes `construir.mjs` y las etapas |
| `plantilla/interactivos/proto-casa/img/patio.webp` (rama de la casa) | 1 | 0.3 MB | No decidir hasta retomar la casa |
| `plantilla/modelos/dinamometro/fuentes/capturas-pagina/` | 75 capturas | 2.3 MB | Es el registro de la suite de C; otras piezas tienen una carpeta igual. Lo decide la lista de D |

**Fuera del repositorio, en `D:/respaldo-amoxtli-G/taller/`:** fotos de rondas ya revisadas (`b8` a `b16`, `ver*`, `rayas-*`, `dina-*`, `prensa-*`, `pel-*`: unos 178 MB) y mis copias de la muestra de F (`muestra-f`, `f2`, `f3`, `muestra-ver`: 15 MB). También `D:/respaldo-amoxtli-G/prueba-rayas`, copia sin rama. **No sobran:** `taller/lugar` (guiones), `taller/vuelo` y `temporal-24dic` (única copia de los cálculos del vuelo). Las licencias `OFL-inter.txt` tampoco: van con la letra.

**Qué me toca a mí con eso:**
- **La práctica nueva con el molde: no se empieza** hasta que Gato apruebe el molde. Al hacerla: medir cuánto tardo y qué tuve que programar aparte.
- **Lo que ya estaba terminando:** apoyar a D con el dinamómetro y la prensa. Revisar a tamaño completo sus capturas ya unidas; cuando pase su commit, pedir la flecha de lado (dinamómetro, pasos 5 y 15; prensa, 29 y 32), ajustar las dos pruebas de guía y un solo turno corto, **después de F**.
- **En espera:** la casa (en pausa hasta el 26 feb 2027), el vuelo, Tenochtitlan y pulir el modelado. No formar turnos para eso.
- **«Nada escondido trabajando» en mis dos piezas:** quietas no dibujan (0 en 3 s; medido el 25 dic). Leído en el código, sin medir su gasto: en cada cuadro siguen revisando la cámara y si algo se mueve, y el kit tiene relojes propios (paneles, sonido). «Conocer» con una ficha abierta dibuja siempre, porque el contorno late. Sin medir: con el sonido prendido, con la pestaña en segundo plano y en un celular.
- **Para Yollotl, no se arregla aquí (Gato, 25 dic, ~17:48):** revisar la cámara en cada cuadro. Con la pieza quieta, `cuadro` sigue corriendo `CAM.revisar(t)`, `controles.update()`, `TLA.cuadro(t)` y `moviendose()` antes de salir por `if (!sucio) return`; la prensa además rehace `poseCompleta()` cada 600 ms en «Ver todo». Relojes del kit: `paneles.js:62`, `sonido.js:227` (50 ms), `caquiztli.js:92` (100 ms) y `prueba.js:124`. Se le pasó la nota a A.
- **Revisión de la muestra de F (`8a47e50d`), hecha y mandada a F el 25 dic, ~18:00.** Por lectura del código, 14 videos por cuadros y 8 pinturas; nada en Chrome y sin tocar sus archivos. Lo más grave: quien baja antes de 10.4 s deja un reloj prendido toda la visita y la tira se queda sin fotos; las ondas de «Abriendo…» no se detienen; con internet lento puede decir «No se pudo abrir» recién cargada.

## Encargo anterior: la fábrica (Gato, 24 dic, ~12:30, con su agregado de las 12:41). Sigue valiendo en lo que no contradiga lo de arriba
Se lee en `Documents/amoxtli-reunion/`: `FABRICA.md` (el orden), `ENCARGO-TARDE.md`, `PERSONAJES.md` y `JUGABILIDAD.md` (punto 5: la casa al amanecer). Sin subagentes, sin main, sin PR, sin forzar y sin borrar.

> **Se levantó el alto (Gato, 24 dic, ~16:00), solo para Chrome. Blender sigue en pausa hasta que él avise.** Una prueba pesada a la vez, con turno y en este orden: E, D, F, C, **G (dinamómetro y prensa)**, A, B. Si C: baja de 20 GB: detenerse, guardar, subir y avisar. No borrar nada ni cerrar programas ajenos.
> La carpeta temporal se puede vaciar: está copiada completa en `D:/respaldo-amoxtli-G/temporal-24dic` (3.6 GB). Lo que solo estaba ahí: los cálculos de luz, nubes, ciudad y lago del vuelo (`obra/`), sus cuatro videos (`v/*.mp4`) y las comparaciones de rendimiento (`r/`).

| Paso | Rama (subida) y carpeta | Hecho y comprobado | SIN VER en Chrome o Blender |
|---|---|---|---|
| 1 · `dinamometro` | `conectar/dinamometro` **`f368d227`** · `D:/respaldo-amoxtli-G/conectar` | Seis motores, la base `e7c98015` de D y `rayasFinas`. En Chrome, 25 dic, 14:23: guía, extras y Conocer 38 de 38; pellizco TODO BIEN. A las 15:48, con el contorno solo en el disco: guía a 390, 29 de 29. `probar-lectura-kit` pasó a las 12:40 con la base anterior y no se ha repetido. `probar-fuerzas` 39 bien | En ligera, los números de la escala de newtons no se leen (abajo). Lista para que D la una |
| 2 · `prensa-jeringas` | `conectar/prensa-jeringas` **`203d92e2`** · `D:/respaldo-amoxtli-G/conectar-prensa` | Seis motores, la base `e7c98015` de D y `rayasFinas`. En Chrome, 25 dic, 14:23: guía completa a 433, 49 de 49; Conocer, nombres en PC y extras 18 de 18; pellizco TODO BIEN. `probar-lectura-kit` pasó a las 12:40 con la base anterior y no se ha repetido. `probar-fuerzas` 46 bien | Lista para que D la una |
| 3 · Tres mejoras de la casa | `prototipos/G-casa` · `D:/respaldo-amoxtli-G/casa` | Escritas. La cámara de la página es la misma de Blender (diferencia menor a 1e-15) | La página nueva completa, el sol corregido y los cinco errores que corregí leyendo el código (humo a saltitos, garzas que desaparecían de golpe, video leído de más, imagen sin lugar y texto del final sin dibujo vivo). Sin oír: el viento de afuera. Solo vi vistas chicas de noviembre, junio y enero (13:40), con «Esta casa» en sombra. **La página de esa rama no se abre bien:** le faltan sus imágenes; la que funciona es `917bd21c` |
| Medida del vuelo | `historia/tenochtitlan/dia-claro` | No hay registro de cuál interrumpió A: se repite la final completa | Falta correrla |
| 4 · Práctica chica con el molde | — | — | Espera a que Gato apruebe la probeta y D cierre el molde |

**Orden de lo que falta (el paso 1 espera a que Gato libere Blender)** (guiones en `D:/respaldo-amoxtli-G/`; lo que usan y lo que dejan está en su carpeta `taller/`, así que un reinicio no los afecta; formar Blender con `--exclusivo` y todo con `timeout 7200`):
1. (En pausa hasta el 26 feb 2027.) Casa: `soles2.sh` (tres alturas del sol, 3 min). Elegir y renderizar `aire:1600 bajada:1080:0:143 capas:1600`, luego `empaca.py` y `mira.mjs`.
2. Dinamómetro y prensa: vistas con la base `e7c98015` (`chrome-14.sh`). Falta que D las una; al unir debe correr `npm run armar`, porque mis eventos de `kit/sonidos/eventos.js` dejan viejos los paquetes de otras 11 piezas.
3. Base de D: `e7c98015`, unida el 25 dic con `taller/lugar/unir-base-3.sh <carpeta> <pieza>`. Para la siguiente, cambiar `BASE`, armar con `armar-y-probar.sh` y un turno corto.
4. Vuelo: medida repetida a solas (24 dic, 21:04, 2.7 min, sin errores de la tarjeta) e igual a la de la mañana. Saltos: 8 de 9 pasan; en ligera, volteando, queda el cuadro del s 19.0 en 0.37 % (tope 0.3): cambian la sombra de un árbol, orillas de sombra y unos árboles lejanos. Autopsia en la PC a 434 × 870: alta 1.9 a 2.8 ms por cuadro y deluxe 2.2 a 3.5. Eso es la PC, no el celular: las metas solo las decide la medida de Gato. Fotos y tabla en `taller/vuelo/`; vistas a tamaño completo la autopsia y el cuadro que falla.

- Las dos ramas `conectar/` traen la base `e7c98015` de D (`integracion/ronda-4`). Lo nuevo de D se une encima, sin forzar.
- **Ollin no trae** el aire que se aplasta (Boyle) ni la fricción del émbolo: se calculan en `prensa-jeringas/fuerzas.js`. El freno del resorte (`freno_kg_s`) es «de prueba».
- **Textos nuevos que aprueba Gato:** misterio, dos predicciones y tres descubrimientos de la prensa.
- **Textos viejos que mencionan la escuela:** «Falta la foto real del montaje hecho en la escuela con sus jeringas» y «hay que verificarlas con las de la escuela» (prensa); «Falta la foto real del dinamómetro y la balanza de la escuela con el mismo objeto» (dinamómetro). No los cambié.
- **14:18, disco de 24 a 13 GB:** `pagefile.sys` creció a 30 GB mientras corría mi Blender; la PC ya iba al límite de su memoria. `pesado.py` ya mira esa reserva antes de arrancar y mientras corre.
- **Error mío:** `revisar-lectura.mjs` abre Chrome. Lo corrí a las 12:55 sin turno; avisé a D. Ese revisor va siempre con turno.

**Lo que encontré al ver las capturas (24 dic, 16:45)**
- **Borde rojo en todo (prensa):** lo tenía desde la primera versión. Sin guía, la cuenta daba `undefined` y three.js solo esconde lo que vale exactamente `false`. Corregido, con prueba.
- **Latón gris (dinamómetro):** el metal del kit no usa el color de la pieza. Corregido en la pieza; la causa se la pasé a A.
- **Sin corregir, porque es aspecto de pieza vieja y espera la aprobación de la probeta:** la lupa de la balanza tiene fondo crema (regla 4); el texto de ayuda es gris claro (regla 3); en ligera las escalas chicas no se leen y los contornos salen cortados en «Ver todo»; las tarjetas de Tlamatini usan otra letra.
- **Del kit, avisado a D:** dos pestañas parecen elegidas, la × de los paneles tapa texto y el título se encima al instrumento de cerca.
- **Error mío:** `d72a31c6` se subió sin armar y sin la prueba que anuncia; lo completa `a646306d`.

**Lo que encontré al ver las capturas del turno de las 17:03 (corregido en la pieza, sin ver en Chrome)**
- **El aviso tapaba el texto del paso** (dinamómetro, pasos 6, 10 y 11). Causa: `kit/paneles.js` no cuenta el texto del paso como estorbo. Avisado a D; en mis piezas el aviso va abajo en celular.
- **El reloj del reto tapaba «100 g» y «Latón»**; mi primer arreglo no bastó. Ahora va a la derecha.
- **La pestaña «Regla» de la prensa no enseñaba la regla** mientras seguía junto a la jeringa chica.
- **Prensa:** «Controles alternativos» tapaba «Tabla» en PC con la guía, «10 mL» caía sobre la jeringa de 50 y el texto del reto salía dos veces.
- Las dos pruebas ya revisan solas que nada se encime (aviso, reloj, campo, paso, lupa y nombres).

**Lo que encontré al ver las capturas del turno de las 17:43**
- **Opciones de las predicciones de 39 px (prensa):** dos reglas de la pieza le ganaban al estilo de Tlamatini. Ahora miden 44 o más; a 360 px los seis aparatos siguen en 32 (decisión del 23 dic).
- **«20 mL» quedaba bajo «Controles alternativos»** (pasos 28 y 37). Corregido, y la prueba ya lo cuenta.
- **Dinamómetro:** en los retos se escondía «100 g» y el triángulo de la lupa pisaba el número. Corregidos.
- **En ligera se borran rayitas de las escalas**, justo donde hay que leer (prensa, paso 9: ninguna entre 6.5 y 9.4 cm). Es del motor: A lo arregló en `motores/microscopio-seis` `03daee62` (Tlahcuilo 1.4.2). Lo pruebo en `D:/respaldo-amoxtli-G/prueba-rayas`, una copia sin rama: **no se sube**, llega con la base de D.
- **El número se separa de su unidad** al cambiar de renglón en los textos de Guíame. Pedido a D para el kit.
- La orilla roja del trapo es su dibujo (franela amarilla con orilla roja), no una falla.

**Pruebas calladas (orden de Gato, 24 dic, ~18:27): «Las pruebas en Chrome suenan en la PC y molestan. Antes de tu siguiente prueba, cállalas»**
- `--mute-audio` está en `chrome-temporal.mjs` y en los dos guiones del taller (`captura.sh`, `herramientas-heroe.sh`), idénticos a los de D (`integracion/ronda-4`, `d90ff3f5`). Subido en mis cuatro ramas. El código de audio de las piezas no se tocó. Comprobado en Chrome a las 19:12: en las dos piezas, 1 Chrome abierto y 1 callado; el botón de sonido lo sigue prendiendo.
- Lo cambié con mi turno de las 18:28 ya corriendo: la parte que estaba en marcha siguió con el archivo viejo; las demás abrieron calladas.
- Las pruebas de mis dos piezas solo comprueban que el botón prende el sonido. La que lo mide por dentro es `probar-sonido.mjs`, del kit; la corren A y D.

**Lo que encontré al ver las capturas del turno de las 18:28**
- **La flecha tapaba el disco y la escala** que hay que leer (prensa, pasos 29, 32 y 34; dinamómetro, pasos 5 y 15). Corregido y visto.
- **El aviso cortaba los nombres** a la mitad. Ahora el nombre se esconde mientras dura el aviso, y la prueba ya lo cuenta como falla. Visto.
- **Rayas de A, 1.4.2:** de cerca vuelven, pero en «Regla» y «Ver todo» se hacían una franja negra. A mandó otra (`f5bc41d9`, 1.4.3): la franja ya no sale, pero de cerca a 360 px se vuelven a perder milímetros. A tomó mi propuesta (`ae01149a`): de cerca se ven completas a 360, 390, 412 y 433 px, sin franja, y al acercar entran poco a poco. Llega con la base de D.
- **Del kit, ya pedido a D:** a 360 px la pestaña «Arquímedes» sale cortada; el aviso puede tapar la pieza que hay que arrastrar (prensa, paso 28); en el Resumen la × casi toca «1 min».
- **Texto de la prensa, paso 17:** dice «2.7 veces menos» y luego «2.6 veces más área». Es redondeo de las lecturas; puede confundir. No lo cambié.

**Candado de Chrome (pedido por D, 24 dic, 19:22):** `abrirChrome` ya no abre en esta PC sin turno vivo. Tomado sin cambios (`a9f3be25`) en mis cinco carpetas: `432a13fe`, `e3d0dc05`, `9dacd02d`, `0da1b418` y, sin subir, `5f63003d` en `prueba-rayas`. Su prueba termina en TODO BIEN.

**Lo que encontré con el turno de las 19:12**
- **Un pellizco para acercar contaba como toque (mis dos piezas):** con un dedo sobre la pieza, la vista brincaba o el cilindro y la pesa se descolgaban. La página no revisaba `CAM.pasando()` ni distinguía un gesto cancelado de un toque. Corregido y visto (`d11ff796`, `4958c8b1`); en la copia sin arreglo la prueba falla en los tres casos.
- **Al acercar, la cámara se mueve pero la imagen no cambia.** Mi prueba solo medía la distancia y salía en verde; lo vi en las fotos. Causa: OrbitControls aplica el cambio dentro del gesto y el ciclo de la página ya no se entera. Medido a las 20:21: con la rueda fallan prensa, dinamómetro, probeta, balanza, pH y termómetro; con dos dedos centrados, el pH. Con una línea en `kit/camara.js` (escuchar «change» y llamar a `cambio()`) la prensa queda bien. C y D llegaron a lo mismo y D lo pone en el kit: no va en mis piezas.
- **Lección:** medir la cámara no prueba lo que se ve. Se compara la foto final con otra después de pedir un cuadro nuevo.
- **Del kit, ya pedido a D:** al acercar, el texto gris de ayuda (`#pista`) queda encima de la pieza.
- **Del kit, ya pedido a D:** en PC la lista de pasos de Guíame mide 11 px y corta los nombres (`kit/demo.css:243`); en un proyector no se lee.

**Lo que encontré al ver las capturas del 25 dic (las pruebas estaban en verde)**
- **Prensa, «Conocer» en PC y proyector:** «Controles alternativos» tapaba «Toca una pieza para conocerla» y «Volver a Usar». Corregido y visto, con prueba.
- **Nombres en PC:** el dinamómetro no mostraba ninguno y a la prensa le faltaban cuatro a 1366. Los botones de la derecha contaban como piso. Corregido y visto en las dos, con prueba.
- **Prensa, «Conocer» con el dedo:** tocar la pesa abría «Base con abrazaderas». Con la base nueva la mesa sale más chica y la pesa mide 15 px. Ahora gana lo que quede más cerca de la yema. Mi prueba lo daba por bueno porque aceptaba cualquier ficha; ahora exige la de cada pieza, a 390 y a 1366. Mi primer arreglo se pasó de amplio (en un cel ya no se podía tocar la base); sobre la base quedan 6 px y sobre la mesa hasta 28.
- **Las fotos de PC de mis dos pruebas salían a la mitad.** Ya salen a tamaño real.
- **Del kit, pedido a D:** «Ver todo» parece siempre elegido (fondo blanco fijo, `demo.css:624`); la ayuda gris no se esconde al acercar, porque `b228cbef` no está en ronda-4; la búsqueda de la ficha exige puntería exacta en otras piezas.
- **De otros, avisado a D:** separación tiene «Controles alternativos» en el mismo lugar que la prensa, sin la regla que lo esconde en «Conocer»; el mechero, a la misma altura. No los vi en Chrome.
- **Rayas de A (`rayasFinas: true`), vistas en Chrome con y sin ellas, 14 vistas a 433 y PC:** se quedan encendidas en las dos. La regla de la prensa, sus vasos y la barra de decigramos de la balanza ya salen completos. En la escala de newtons no cambian nada: sus rayas ya se veían.
- **Sin resolver, los números en ligera:** a 390, en los pasos 5 y 15 del dinamómetro («Lee la escala»), los números salen rotos y el «1» casi desaparece. «Leer de cerca» lleva a esa misma vista, no a una más cercana. Ya pasaba antes de esta base. A lo tomó: un cuadro nítido en `kit/tlahcuilo.js` cuando la vista queda quieta, apagado si la pieza no lo pide. **Ya no espera a Yollotl (Gato, 25 dic, ~17:48):** A prueba su arreglo aparte, en `motores/reposo-nitido` (`0eefc638`), con turno de Chrome. **Pasó en el dinamómetro (aviso de A, 25 dic, noche):** con la vista quieta, 100, 200 y 300 se leen y, según A, no baja los cuadros. G vio a tamaño completo sus dos capturas, sin y con el arreglo, en la vista «Dinamómetro» a 390 (`Temp/carril-A/reposo-nitido/dinamometro-*.png`): salen completos, aunque chicos (unos 10 px de alto). **En la pieza no se cambia nada:** D lo une después de las cuatro piezas; hasta entonces, en `conectar/dinamometro` siguen rotos. Falta ver: los pasos 5 y 15 de la guía con el arreglo, y un celular real. No entra en «Conocer» con una ficha abierta, porque el contorno late. Medido con `taller/lugar/reposo.mjs`: en los pasos de lectura del dinamómetro y en la vista de cerca de la prensa hay 0 dibujos en 3 s. En «Conocer» con una ficha abierta el contorno late y dibuja siempre.
- **Flecha de lado (pedida a D):** en los pasos de lectura, la flecha tapaba las rayas entre el 0 y el disco. D ya la tiene en su carpeta: `apuntar(objetos, { lado: "izquierda" })`. Cuando pase el commit: unir, pedirla en los pasos 5 y 15 del dinamómetro y 29 y 32 de la prensa, ajustar las dos pruebas de guía (exigen la punta sobre la silueta) y verlo en Chrome.
- **D ya unió en su carpeta** `e8e76689` y `203d92e2` (sin subir). Me avisa dónde quedan las capturas con todo unido para revisarlas. El contorno del disco (`f368d227`) va después, junto con la flecha.
- **Al unir las dos ramas entre sí** chocan `docs/medidas-pendientes.md` y `docs/metodo-piezas.md`: se quedan los dos textos.

## Encargo de la mañana (Gato, 24 dic, ~04:57) (terminado)
Mensaje, tal cual:

> Encargo grande de Gato para esta mañana. Lee completos, en este orden:
> 1. C:\Users\Gato\Documents\CLAUDE.md
> 2. C:\Users\Gato\Documents\amoxtli-reunion\ENCARGO.md
>
> Haz todo lo que le toca a tu letra, en orden. Autorizo lo que ahí se permite: subir a tu rama, crear tu rama de prototipo si te toca y escribir tu archivo de la reunión. Este encargo sustituye al «encargo extra» de propuestas, si ya te llegó.
>
> GitHub por ahora es solo respaldo: sube tus commits con [skip ci], no esperes corridas y no arregles rojos de GitHub.
>
> Cuida el límite de sesión, porque lo compartimos siete chats: no uses subagentes, no releas archivos largos completos y no repitas pruebas que ya pasaron. Guarda y sube después de cada paso, y deja en tu relevo cuál es el siguiente. Si te cortas, al volver lee tu relevo y sigue desde ahí.
>
> Voy a dormir. No esperes respuestas: si algo solo lo puedo decidir yo, anótalo y sigue con lo demás.

**Lo que le toca a la G, en orden:** 1, terminar la fluidez (encargo de las 03:30, abajo) · 2, `docs/propuestas/tenochtitlan.md`: el momento más impresionante, sin personas, lo que no tenga fuente marcado como supuesto; una página, sin código ni Chrome · 3, solo si sobra tiempo, prototipo «del aire al interior de una casa» en la rama nueva `prototipos/G-casa`, carpeta propia en `plantilla/interactivos/` · 4, `amoxtli-reunion/G.md` (y `RESUMEN.md` si ya están los otros seis). Reporte final corto.
**Avance (09:35): los cuatro pasos están hechos y subidos.** 1, fluidez: trucos prendidos (`horno`, `funde`, `tras`, `mar`, `lejos`, `orden`, `reparte`, `apronta`, `nitido`, `piel`, `previa`, `aniR`). Gato puede volver a medir con `historia/tenochtitlan/dia-claro/autopsia.html`; con `?prueba=trucos` mide cada truco por separado. Saltos: de ida y de regreso pasan en los tres niveles; volteando pasan alta (0.25) y deluxe (0.26), y en ligera queda un cuadro en 0.37 (s 19.0). Se corrigió la franja sin cerros ni casas al voltear 14° en vertical (sexta y séptima vuelta de la bitácora). 2: `docs/propuestas/tenochtitlan.md`. 3: rama `prototipos/G-casa`, `plantilla/interactivos/proto-casa/`; cinco vueltas como alumno (tres en cinco pantallas, una traviesa y una solo con teclado), la última sin fallas. Se sube con `r/sube-casa.sh` (copia en `D:\respaldo-amoxtli-G\rendimiento-en-curso-2`), sin cambiar de rama en esta carpeta. 4: `amoxtli-reunion/G.md`; `RESUMEN.md` lo hizo B.
**Tareas programadas por Gato en esta sesión (24 dic):** 9:29 (`7766e845`), 10:15 (`7b9df4bb`) y 14:10 (`b5695bef`): retomar desde este relevo. Al terminar todo el encargo, borrar con CronDelete las que queden.

**Lugar por omisión de Ollin (24 dic, 12:10; aviso de D por encargo de Gato):** ahora es la Ciudad de México (2240 m, 92.6 °C). Traído de `81bb2d5f` a `historia/estilos-3d` y a `prototipos/G-casa`, con `mechero`, `separacion` y `termometro` vueltos a armar. Pruebas de Ollin en node (cuentas, referencias de calor, fuerzas y óptica): TODO BIEN; no se corrió `probar-ollin-pagina.mjs`, que abre navegador. Nada de Tenochtitlan usa ese dato. No escribir el lugar anterior en ningún lado ni volver a subirlo; el historial no se toca, eso lo decide Gato.

## Encargo vigente (Gato, 24 dic, 03:30; tal cual)

> G · Ya hay medidas del celular de Gato. Cambia el orden
>
> Lee C:\Users\Gato\Documents\autopsia-celular-gato.md y cópialo a docs/. Salió de tu página (729b5597), sin errores de la tarjeta.
>
> Qué dice:
> - Procesador: menos de 1 ms. Todo es costo por píxel.
> - Lago: el agua en sí, 26 ms en deluxe; el reflejo, solo 1.5.
> - Canal: agua, material, hojas y sombra, unos 18 a 22 ms cada uno.
> - Ciudad, plaza y templo: material, 28 a 38; luego sombra, 14 a 23.
> - Brillo: nada. No lo toques.
> - Las ganancias se traslapan: mide siempre el conjunto.
>
> Nuevo orden:
> 1. Trucos 5 y 15: deluxe nunca arriba de la pantalla, menos puntos en movimiento con buen reescalado, y 2 muestras. Calculo que esto solo deja deluxe entre 18 y 27 ms si se mueve a 2 puntos por punto. Compruébalo.
> 2. Sombra del sol horneada en lo quieto. Se adelanta de la etapa 3: es lo que lleva alta a 60, y quita el mapa cercano que se rehace 12 veces por segundo. Empieza por canal y ciudad, y compara contra la actual.
> 3. Material por distancia: de lejos, sin esas lecturas de verdad.
> 4. Agua: por qué cuesta 26 ms casi sin reflejo. Revisa sombra, fondo y muestras.
> 5. Hojas del canal: menos tarjetas encimadas y dobles de lejos.
> Los trucos 11 y 12 bajan de prioridad. Sigue con «sin saltos» en paralelo.
>
> Las metas no cambian: alta 60; deluxe 60 y nunca menos de 45. Ningún truco entra si se nota.
>
> Corrige la autopsia: #inicio no se oculta al terminar, porque su display:flex le gana a [hidden].
>
> Autorizado: Chrome con más de 20.5 GB libres y al menos 4 GB de memoria libre; detenlo si C: baja a 20.2. Blender sigue con 22.
>
> Cuando tengas los puntos 1 y 2, sube y avisa: Gato vuelve a medir con la misma prueba. Mismos permisos: solo historia/estilos-3d.

Las medidas están en [autopsia-celular-gato.md](../../autopsia-celular-gato.md). Lo que ese encargo no cambia sigue valiendo del anterior, que va enseguida.

## Encargo anterior de rendimiento (Gato, 24 dic; tal cual)
> G · Rendimiento sin bajar la calidad. La plaza espera
>
> Lee completa C:\Users\Gato\Documents\guia-rendimiento-3d.md y cópiala a docs/. Trae el diagnóstico de tu vuelo, las metas, 21 trucos y el método. Compruébala: si algo está mal, dilo con tu medida.
>
> ANTES: sí al respaldo. Copia los 35 MB a D:\respaldo-amoxtli-G, comprueba que abre y sube la receta de las tallas.
>
> ETAPA 0 · AUTOPSIA
> Página de prueba con un botón «Medir» a la vista. Recorre los segundos 0, 9, 14, 18, 22 y 27 en alta y deluxe. En cada uno mide el cuadro completo y luego sin cada parte: sombra, material completo, reflejo, agua, hojas, brillo, muestras por píxel y resolución. Al final muestra una tabla de milisegundos que quepa en una captura de celular. Cuida que el tope de la pantalla no esconda la ganancia. Rutas relativas, para que el coordinador saque una copia. Súbela y repórtala enseguida; no esperes la respuesta para seguir.
>
> ETAPA 1 · RÁPIDAS: trucos 5, 9, 11, 14 y 15, empezando por el canal y las casas.
>
> ETAPA 2 · SIN SALTOS: trucos 8, 17, 18, 20 y 21, con una prueba automática de «salto puro» de 0.3 % o menos, de ida, de regreso y volteando.
>
> PIENSA POR TU CUENTA: sigue el ciclo de la sección 5. Mide, escribe tu hipótesis, prueba con interruptor, compara y decide. Lleva la bitácora en docs/, con lo que falló también. Cada tres trucos, propón dos que no estén en la guía. Pregúntate cómo lo resolvería un juego de celular.
>
> CALIDAD: ningún truco entra si se nota. Entrega pares de cuadros a tamaño completo, sin decir cuál es el nuevo, para que Gato elija a ciegas.
>
> PESO: deluxe puede llegar a 12 millones de bytes, por partes. Ligera y alta, 7.5. El primer cuadro no tarda más que hoy.
>
> No empieces la etapa 3 (luz horneada) ni modeles zonas: antes revisamos los resultados. Los ajustes que tienes en curso se guardan.
>
> Un solo proceso pesado a la vez y con turno, 6 GB como máximo y más de 20 GB de disco libre. Permisos: solo historia/estilos-3d. Sin main, sin force, sin PR, sin créditos. Reporta corto por etapa: milisegundos antes y después, salto puro, peso y qué tiraste.

- **Dónde va:** guía en `docs/guia-rendimiento-3d.md`; medidas, hipótesis y fracasos en `docs/bitacora-rendimiento-dia-claro.md`; página en `T/dia-claro/autopsia.html`; pruebas en `T/dia-claro/fuentes/mide.js` (las corre `captura.mjs` con `autopsia:`, `saltos:` y `agua:`).
- El respaldo ya está hecho (abajo).
- **Estado (24 dic, 03:05):** la autopsia está subida; pasó la prueba sin navegador y sus sombreadores compilan, pero falta abrirla en Chrome. Las etapas 1 y 2 están escritas con interruptores, sin probar y fuera del repo: en la carpeta temporal `r/taller/` y en `D:\respaldo-amoxtli-G\rendimiento-en-curso`. El guion del turno es `r/turno6.sh`.
- **Topes de disco:** Chrome (solo `captura.mjs`) con `pesado.py --chrome`: arranca con más de 20.5 GB y al menos 4 GB de memoria libre, y se detiene si C: baja a 20.2. Todo lo demás, Blender incluido, sigue pidiendo 22.
- **Error mío:** corrí `prueba-dibujo.mjs` y una compilación de sombreadores sin turno (21 s entre las dos). Las dos van con turno y dentro de `pesado.py`.

## En espera (Gato, 24 dic; tal cual): pulir el modelado
> G · Pulir el modelado hasta que quede perfecto
>
> La ruta del vuelo está aprobada como toma continua. Este mensaje sustituye a los anteriores sobre el vuelo; si ya empezaste esos ajustes, consérvalos. Todavía no escribas guías ni skills.
>
> MÉTODO
> Una zona a la vez, en este orden. Cada una termina cuando su cuadro, a tamaño completo, aguanta junto a su imagen de referencias-dia-claro, en horizontal y a 390 px. En cada vuelta escribe el defecto que más la aleja de la referencia, corrígelo y compara. Al cerrar una zona, sube y enséñame antes, después y referencia. No pases a la siguiente sin la aprobación de Gato; mientras contesta, prepara la que sigue sin cambiar la entregada.
>
> ZONA 1 · PLAZA (la más débil)
> - Los edificios chicos parecen arcilla: dales el mismo nivel que al templo. Cal con capas, cantos gastados, juntas, peldaños, vanos y sombra de contacto.
> - Piso de losas que se lea desde arriba, con juntas, desagües y desgaste por donde se camina; hoy son manchas.
> - Se ve muy vacía. Revisa qué edificios del recinto tienen fuente y ubicación y agrega solo esos; lo demás es supuesto y se anota. Sin personas.
> - La orilla contra la tierra es un corte recto: resuelve ese borde y quita el verde borroso.
>
> ZONA 2 · CIUDAD DESDE ARRIBA
> - Más tipos de casa según tus fuentes: alturas, patios, techos, vigas, puertas, escaleras y orientación. Que no se reconozca la repetición.
> - Las casas de nobles son cajas huecas: dales puertas, pórticos y patios.
> - Que los canales se lean con agua que refleja el cielo.
> - Vida sin personas: petates, ollas, leña, huertos y chinampas donde haya fuente.
> - Cal con tonos distintos entre casas y sombra entre ellas; hoy es un solo blanco.
>
> ZONA 3 · CANAL
> - Muros largos y vacíos: puertas, vigas, escalones, reparaciones y objetos apoyados.
> - La orilla parece ladrillo: que se lea como varas o troncos. Estacas irregulares, no cuadradas.
> - Pasto y plantas en grupos, con transición de tierra a agua. En el celular, el agua cercana queda verde plana.
>
> ZONA 4 · ÁRBOLES, TECHOS Y CIELO
> - Árboles con ramas, huecos y hojas de tamaño creíble; hoy son bolas.
> - Zacate con grosor, orilla despareja y capas; hoy parece sombrilla.
> - Nubes: rompe las capas parejas de la izquierda y las iguales en fila de la derecha.
>
> ZONA 5 · LAGO
> - Los embarcaderos se ven como rectángulos negros.
> - La canoa necesita línea de contacto con el agua y madera mojada abajo.
>
> ZONA 6 · PIE DEL TEMPLO
> - Escalinata: el patrón parece camuflaje. Franja gris en el borde de la plataforma, abajo a la derecha.
> - Cuerpo de la serpiente: que no se angoste de golpe tras la cabeza y las escamas no se estiren. Cola desteñida. En la cabeza chica junto a la escalera, la orilla izquierda está rota.
>
> CÁMARA, al terminar la zona 2
> - Segundos 2 a 9: el templo no debe achicarse; recorta unos 2 segundos de agua vacía.
> - Subida, 13 a 16: más lenta, con una pausa al descubrir la ciudad.
> - Plaza, 20 a 24: más bajo y cerca de un edificio con sombra en primer plano.
>
> LÍMITES
> El detalle va donde la cámara pasa cerca. Topes: 150,000 triángulos, 200 llamadas y 8 MB. Si una zona no puede quedar bien con ellos, no la recortes en silencio: enséñame las dos versiones y cuánto cuesta. Lo que no tenga fuente se anota como supuesto. Sin personas, sin imágenes de IA, sin créditos de Higgsfield.
>
> GUARDA TU TRABAJO: la carpeta de obra es temporal y puede borrarse. Antes de empezar, dime qué hay ahí que no se pueda rehacer y cómo lo respaldarías, sin subir archivos pesados al repo.
>
> Un solo proceso pesado a la vez y con turno, 6 GB como máximo y más de 20 GB de disco libre. Permisos: solo historia/estilos-3d. Sin main, sin force, sin PR. Mantén docs/relevo/G.md al día. Reporta corto, una zona por reporte.

Siguen de antes: tres niveles, sin nombre de la escuela y lo de «Decisiones vigentes». Los encargos anteriores están cumplidos o sustituidos.

## Hecho y falta (T = `historia/tenochtitlan/`)
1. HECHO y guardado, no tocar: A, B y C en `T/estilos-3d/`; agua en `T/agua/`; maqueta mínima en `T/maqueta-minima/`.
2. HECHO: correcciones de los dos cuadros. Humo desde el cráter, ciudad con varias filas, patios, zacate, canales, muelles y árboles; escalinata de basalto con cal; borde de la plataforma; cuello de la serpiente; hojas con volumen; encuadre a 390 px arriba de los mandos; interfaz 1.0.
3. HECHO: el vuelo, 27.2 s, una sola toma, por ocho partes, con pausa, regreso, mirar alrededor y vistas fijas. Página: `T/dia-claro/index.html`. Cuadros: `T/dia-claro/cuadros/vuelo-*`.
4. HECHO: **Gato aprobó la ruta y la toma continua (24 dic).** No volver a preguntarlo.
   Subido el 24 dic para probar en celular: 148,228 triángulos como máximo volteando en deluxe y 7.31 millones de bytes; pruebas y cuadros en Chrome, en verde.
5. EMPEZADO y conservado sin subir: ajustes de cámara, nubes, escalinata, cola de la serpiente y franja gris. Están solo en la copia de trabajo `<temporal>/a/historia/tenochtitlan/dia-claro/` (18 archivos distintos a los de la rama). Falta verlos en imagen. Van en las zonas 4, 5 y 6 y en «Cámara»; no meterlos antes. No copiar encima el `LEEME.md` de esa copia.
   FALTA: las seis zonas, en orden; rendimiento (`docs/medidas-pendientes.md`) y un celular real.
6. PENDIENTE DE SU OK para borrar, ya sin uso: en `T/dia-claro/`, `datos/lago.*`, `datos/pie.*`, `datos/nubes-*`, `letra/` y los cuatro cuadros viejos de `cuadros/` (`lago-*`, `pie-*`).

## Mensajes de Gato pendientes (tal cual; solo quité renglones vacíos)
> MEDICIONES: se posponen. Durante la construcción relámpago no formes medidas de cuadros por segundo, arranque ni procesador frenado. EN SU LUGAR, sin turno exclusivo: revisa triángulos, llamadas de dibujo, peso de descarga y tamaño de texturas contra el tope de tu pieza. Anótalos al cerrar cada etapa. […] AL TERMINAR una etapa, agrega tu pieza a docs/medidas-pendientes.md de tu rama: página, nivel, qué medir y tope. En el reporte escribe «rendimiento sin medir»; no lo des por bueno. […] F y G miden solo al cerrar.

> SEMÁFORO, desde ahora: la PC es de todos. - Una sola ficha por chat. No la canceles si ya estás formado. - Turnos de 10 minutos o menos, solo con lo que cambiaste. Blender, máximo 30. - Suites completas: en GitHub al subir tu rama, no en la PC. - Las pruebas de node que no abren Chrome ni Blender no necesitan turno. - Mientras esperas, avanza en código, textos o revisión. No te quedes parado. - Junta varias capturas en un mismo turno. […] - No vacíes el semáforo ni cierres procesos de otro chat.

## Decisiones vigentes de Gato
- Sin personas ni siluetas, sin sacrificios ni restos humanos; no inventar esculturas, glifos ni murales. Lo que no tenga fuente va a la tabla de supuestos (qué, por qué, qué tan seguro).
- Sin imágenes de IA ni librerías nuevas; texturas propias o CC0/CC BY con autor y licencia. No modificar `kit/` ni archivos de otros carriles. `.blend`, `.npz` y renders, fuera del repo. No borrar nada sin su OK.
- Repo público: sin nombres de personas ni de la escuela. Letrero: «Reconstrucción del Templo Mayor hacia 1519. Algunas partes son hipótesis.» Tipografía Inter; cuadros por segundo solo con `?medir`.
- 390 px va igual de cuidado que horizontal. Más de 20 GB libres en disco; Chrome solo con `abrirChrome` de `chrome-temporal.mjs`.

## Lo ya resuelto (no volver a buscarlo)
- **Sol 14:30** (sol.mjs): azimut 225.91°, alto 36.76°. Ejes locales: x oriente, y norte, giro 5.6°; plaza z = 0, isla −0.3, agua −1.3. Está en `dia-claro/fuentes/base.py`.
- **El vuelo:** `dia-claro/fuentes/ruta.py`. Los dos cuadros son el segundo 0 y el 27.2. Boca del canal en x −1322, puente en x −1128.
- **Ciudad, con fuente:** solares de 100 a 500 m², zacate en la orilla y azoteas al centro (Valero 1990, Lombardo 1992), canales de 0.4 a 2.2 m (Carballal y Flores 1997), embarcadero de 4.8 × 3.1 m (INAH 170), calles mitad tierra y mitad agua y puentes de vigas (Cortés). Lo supuesto está en `dia-claro/LEEME.md`.
- **Cuadro 1:** ojo local (−1803.28, 975.03, 0.6), mira (0.87965, −0.47562, 0), a 2,050 m, rumbo 304°. Campo vertical 8.5–9.7°, horizonte al 42 % desde abajo; en 390 px, 10.4° de ancho. Así caben el Iztaccíhuatl y el Popocatépetl a los lados del templo. El brillo del sol cae fuera de cuadro (a 101° del eje): decirlo en el reporte.
- **Cuadro 2:** ojo a 1.65 m, al norponiente de la serpiente azul (−56.6, 24.05), viendo al sureste y hacia arriba. El brasero (x −50.2, y 18.9) no debe quedar detrás de la cabeza.
- **Referencias.** 1: líneas rojas delgadas ordenan los cuerpos, sombra diagonal de la alfarda, escalinata parda contra cal cálida. 2: reflejos verticales rotos por ondas, ahuejotes en columna, estacado. 3: isla clara contra agua petróleo oscura, sierra en capas con bruma, plantas bajo el agua cercana. 4: verde repartido en patios, franja roja baja, chinampas en tiras. 5: cal desconchada en cantos, zacate con hebra, sombra moteada, templo detrás.
- **Fuentes nuevas.** Cal «blancas y bruñidas» y reencalada a diario: Torquemada 3:213, en LTM2003, notas 32 y 47. Nieve y humo del volcán: Cortés, segunda carta. Canoa de 5.20 × 0.59 × 0.36 m: Museo Nacional de Antropología. Ahuejote de 1 a 13 m: Wikipedia. Olas: Cox y Munk 1954; JONSWAP 1973. Agua pura: Pope y Fry 1997. Ya verificadas: ver `T/agua/LEEME.md`.
- **Supuestos.** Franja roja por fuera, sin fuente (lo más cercano es la Casa de las Águilas, por dentro). Hondo del lago sin cifra de 1519: 5.0 m de media hacia 1800; el SIC dice 11 m sin citar origen; se usa 0.55 a 2 m. Templos de barrio: forma y lugar.

## Errores que ya costaron tiempo
- GLSL con comentarios `//` y saltos perdidos se rompe: en líneas largas usar `/* */`. · Peldaños lejanos dan muaré: difuminarlos. · Motas en pisos de canto: apagar el relieve fino con dot(N,V).
- Quitar triángulos de menos de dos píxeles abre agujeros en la escalinata y deja pelones los árboles: ahí se dejan todos o se pone algo sólido detrás. · Un embarcadero quedó volteado (gradas hacia tierra): revisar el giro mirando de cerca.
- Regenerar datos.json a veces solo cambia finales de línea; ver `git diff` antes de asustarse.
- `volar.py` en bucle no suelta memoria: usar `gc_mode = "context_gc"` y `c.gc()` en cada cuadro (de 22 a 1.9 GB). Medir con 10 cuadros antes de uno largo.
- No descargar archivos sin permiso. No usar el navegador interno para saltarse la fila. Una sola espera viva a la vez.

## Comandos (desde `T/dia-claro/fuentes/`; tiempos medidos)
- Todo el orden está en `T/dia-claro/LEEME.md`, «Rehacer». Con el Python de Blender: `ciudad.py` 4 a 17 s, `vuelo.py`, `choques.py` 60 s. Con `uv run --offline --no-project --with moderngl --with numpy --with pillow python -X utf8`: `visto.py` 12 s, `volar.py` 5 s, `empaca_vuelo.py` 30 s.
- Sin turno: `node prueba-abre.mjs` 2 s, `node ../../agua/prueba.mjs` 0.2 s, `python probar-pesado.py` 12 s.
- Con turno y `pesado.py`: `node prueba-sombras.mjs` 20 s y `node prueba-dibujo.mjs 0`, `1`, `2` y `3`, una tras otra. También todo lo de Python del renglón anterior.
- Con turno, desde la raíz: `CARRIL=G node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs captura-dia-claro "<comando>"` (`--estado` muestra la fila). Los cuadros, las pruebas de mandos y el peso, menos de 2 min: `node captura.mjs <carpeta> foto:0:1600:900 prueba:390:844 cuenta:390:844:alta red:390:844`. Luego `fijas.py <carpeta>` hace `img/` y `cuadros/`.
- `<obra>` = `~/AppData/Local/Temp/claude/s/949373840823/scratchpad/obra` (temporal; si se borró, se rehace con esos mismos comandos). Las cabezas finas y `ondulante.npz` salen de `esculturas.py <obra>` (Python de Blender). Las ligeras (`e-*.npz`) salen de `T/dia-claro/fuentes/tallas.py <obra>` con gltfpack 1.3.0. SIN PROBAR que salgan iguales: con turno y más de 20 GB libres, correrlo hacia una carpeta vacía con `--compara D:/respaldo-amoxtli-G/tallas`.
- **Respaldo (24 dic, con OK de Gato):** `D:\respaldo-amoxtli-G`: `ajustes/` (copia de trabajo de los ajustes empezados), `guiones/` y `tallas/`, 35 MB, 202 archivos; huellas en los tres `.sha256` (comprobar con `sha256sum -c` desde cada carpeta). Repetir la copia al cerrar cada zona.

## Pedidos con otros chats (24 dic, 14:50)
Respuestas (15:00): A los anotó y espera a que Gato apruebe la probeta, porque cambian cómo se ven las piezas viejas. D anotó los suyos; pasa el aire y la fricción a Ollin cuando reciba la prensa ya probada.

**A · Tlahcuilo**
1. **Vidrio blanco sobre fondo transparente.** El vidrio de `kit/npr.js` multiplica lo que tiene detrás; si el lienzo es transparente, no hay nada que multiplicar y sale blanco. Lo vi en el tubo del dinamómetro. Por código, puede pasarles a todas las que usan `setClearColor(0x000000, 0)`: balanza, estereoscopio, mechero, pH, probeta, separación, termómetro, y **el molde** (`kit/pieza/tlahcuilo.js`, línea 25), que lo heredaría a cada pieza nueva. En mis dos piezas lo resolví con un fondo opaco del color de la página (`ponerFondo()`). Ese arreglo está **sin ver** en Chrome. Conviene que viva en el motor.
2. **Rayas cortadas en ligera.** Con dpr 1 y sin suavizado, un contorno de menos de un pixel sale a tramos. Pido un grosor mínimo en pixeles, como el que ya tiene la tinta de deluxe (`uMin`). Mientras, mis dos piezas duplican `uGrosor` en ligera (sin ver).
3. **Tinta gruesa en deluxe con dpr bajo.** Ese mismo mínimo pesa de más cuando la pantalla tiene pocos pixeles. Falta verlo en un celular real.

**D · Ollin**
1. El aire encerrado que se aplasta al empujar (Boyle): hoy lo calcula `prensa-jeringas/fuerzas.js`.
2. La fricción del émbolo: también ahí.
3. El freno del resorte del dinamómetro (`freno_kg_s`: 0.6) es «de prueba»: falta calibrarlo o decir de dónde sale.
4. Al unir la prensa hay que volver a armar **todas** las piezas: agregué sus sonidos en `kit/sonidos/eventos.js` y todas lo llevan dentro. `revisar-precargas` las marca «paquete viejo» hasta entonces; no las armé porque no son mías.
5. Al unir `conectar/dinamometro` con `04a1bbd1` solo choca `armado/dinamometro.js`, que se genera: se vuelve a armar. `conectar/prensa-jeringas` no choca (simulado, sin unir).

## Qué leer y qué no
- Leer: esta hoja, `docs/lecciones.md`, `dia-claro/fuentes/base.py`, `dia-claro/sombras/*`, `agua/agua.glsl`, `estilos-3d/fuentes/vista.py`, `estilo-c.frag` y `malla.py` (`cerrar`). Por partes: `templo.py`, `entorno.py`, `lago.py`.
- No leer enteros: `datos.json` (328 KB), `maqueta.py`, `construir-datos.mjs`, `estilos-3d/datos/`, `plan.md` (149 líneas; buscar con grep) ni la conversación anterior.

## Fuentes para la casa (prototipo, si sobra tiempo; vistas solo en el buscador: leerlas antes de citarlas al alumno)
- Fogón: el INAH halló en la frontera con Tlatelolco una casa con patio, una estancia, un corredor y cinco habitaciones (leído el 24 dic; antes decía cuatro); la cocina se reconoció por su *tlecuilli* ([Crónica, vivienda mexica con ofrenda](https://www.cronica.com.mx/cultura/descubren-vivienda-mexica-ofrenda-depositada-caida-tenochtitlan.html)). En otra, ya de después de la conquista, los cuartos miden unos 4 × 3 m ([Crónica, inicio del virreinato](https://www.cronica.com.mx/cultura/hallazgo-revela-duras-condiciones-vida-resistencia-cultural-mexicas-inicio-virreinato.html)).
- Metate, metlapil y comal sobre las brasas ([Noticonquista, UNAM, Mazzetto](https://www.noticonquista.unam.mx/sites/default/files/2021-01/mazzetto-alimentacion-y-vida-cotidiana-final.pdf)).
- Tamaño: las casas de Capilco y Cuexcomate, en Morelos (no en Tenochtitlan), promedian 15 m² ([Universidad de Albany, 1997](https://www.albany.edu/updates/1997/10-15/inprint.html)). Muros, techo y cimiento: `T/arquitectura.md`, §1 y §2.
- Sin fuente todavía: petate, dónde iba cada cosa y qué tan oscuro era. Supuesto mientras no aparezca.

## Siguiente paso exacto
Esperar a Gato. Lo que solo él decide:
1. Medir otra vez en su celular (`autopsia.html`, y con `?prueba=trucos`). De ahí sale si `unido` y `seco` se prenden y si las metas (alta 60; deluxe 60 y nunca menos de 45) se cumplen. Con `tras` y con lo sólido que dura más al voltear no hay medida en celular.
2. Los pares a ciegas: `D:\respaldo-amoxtli-G\pares-a-ciegas-fluidez\pares`. Son de la cuarta vuelta.
3. Si acepta 2 muestras en deluxe y la orilla de sombra más suave.
4. La propuesta de Tenochtitlan y el prototipo de la casa. Si el prototipo le gusta: falta fuente para metate, comal, ollas y petate (se ven, sin letrero).

Se puede hacer sin él, sin prisa:
- El escalón de la nube a 14° (s 0.5): está pintado en `datos/cielo-a.webp`; pide volver a pintar ese cielo.
- Las hojas sueltas de un árbol lejano a −14° (s 0.5): le falta el tronco en la lista de lo que se ve de lado.
- El cuadro de ligera en el s 19.0, volteando (0.37 %, confirmado a las 21:04): sombra de un árbol, orillas de sombra y unos árboles lejanos.

La copia de prueba es `D:\respaldo-amoxtli-G\rendimiento-en-curso-2`: lo nuevo se prueba ahí, porque Gato sirve esta carpeta en su celular.
