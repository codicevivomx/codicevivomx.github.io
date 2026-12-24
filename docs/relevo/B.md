# Relevo · carril B · la fábrica (24 dic 2026)

**Quién soy:** chat B. **Carpeta:** `C:\Users\Gato\Documents\biblioteca-B`. Todo desde la raíz de esa carpeta. Sin main, sin force, sin PR.

## Orden vigente de Gato (24 dic, tarde)
- **Chrome otra vez sí, con turno.** Fila: E, D, F, C, G, A, B. Una prueba pesada a la vez. **Blender sigue en pausa.** Si C: baja de 20 GB: parar, guardar, subir y avisar. No borrar nada.
- **Gotas, decidido:** en «Entrar a la célula» basta una; en célula vegetal y paramecio se pone una y se puede agregar otra. El 0.1 mm sigue en «verificar».
- **Canal:** los tres estilos en la misma vista y a tamaño completo, orilla y fondo, en celular y PC, con una recomendación.
- **«Entrar a la célula»:** cuando D avise «base lista», con los motores que le sirvan. Igual o mejor que antes; si algo pierde, se dice.
- Mirar cada captura a tamaño completo; lo no visto se escribe «sin ver». Nada en la carpeta temporal como única copia.
- Lo que solo estaba ahí ya se copió a `biblioteca-B/respaldo-temporal/` (tiene su `.gitignore`: no se sube; su `LEEME.txt` dice qué es).

## Encargo vigente: `amoxtli-reunion\FABRICA.md` manda en el orden
Detalle en `ENCARGO-TARDE.md`, `PERSONAJES.md` y `JUGABILIDAD.md` (punto 5: la luz). Una marca por paso; cada pieza en su rama.

| # | Paso | Rama | Estado | Falta en Chrome |
|---|---|---|---|---|
| 1 | Efecto de la sal | `unidades/entrar-celula` | Hecho y enviado a Gato: clip y ocho cuadros. Prueba corta a 433 en ligera: todo bien. La etapa 2 espera su sí | Nada |
| 2 | Conectar la célula vegetal | `conectar/sub-celula-vegetal` (`daa0be53`) | Maitl y Ollin conectados. Chrome encontró una falla real: el primer toque al botón «papel» no ponía la tira. **Corregida, con prueba en node** | La práctica completa con lo corregido: **sin ver** |
| 3 | Conectar el paramecio | `conectar/sub-paramecio` (`4e4ff79f`, sale de la 2) | Cinco motores conectados. En Chrome pasó hasta volver a encontrar al paramecio perdido. Se atoró por la prueba (tomaba la tira empapada en el aire), ya corregida | Levadura, destilada, sal y cuaderno: **sin ver** |
| 4 | Conectar el estereoscopio | `conectar/estereoscopio` | Cinco de seis motores. Prueba a 433: todo bien. Se corrigieron botones blancos sobre blanco y un texto repetido en el último paso | El título se encima con los oculares en «Luces»: aspecto viejo, espera a la probeta |
| 5 | Tres estilos del canal, misma vista | `prototipos/b-el-canal` | **Las 12 imágenes ya las tiene Gato** (orilla y fondo, 433 y 1920), vistas a tamaño completo. Recomendación de B: «vivo». **Gato elige** | Las tres pestañas de Ajustes. Cuadros por segundo: sin medir |
| 6 | Conectar «Entrar a la célula» sin cambiar el viaje | `unidades/entrar-celula` (`f603c292`) | Conectada sobre la base lista: Ollin (`agua-ollin.js`), Maitl (`mano-gota.js`), Tlamatini y Amatl (`aprende.js`). El agua va igual que antes (diferencia máxima de 0.002) con una sola gota. Pasa en node | Todo lo nuevo, y comparar las mismas vistas antes y después: **sin ver** |

**Base:** D avisó «base lista»: `integracion/ronda-4` en `dc9964d8`. Ya está unida en `unidades/entrar-celula` y `conectar/estereoscopio` (`ac57f75b`, falta repetir su prueba). Faltan célula vegetal y paramecio: primero se ven en Chrome, luego se une la base y sus imports pasan a `kit/ollin`. D no une nada hasta recibir el commit visto en Chrome.
**Tlacuache y brasa:** en ninguna pieza de B.

### Las pruebas que faltan (con turno, cuando Gato avise)
Cada una en su rama; `<carpeta>` es donde caen las fotos. Todas a 433 y con `CARRIL=B node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "<nombre>" "<comando>"`.
1. `node plantilla/interactivos/entrar-celula/pruebas/probar-entrar.mjs <carpeta> 433 ligera`
2. `node plantilla/interactivos/el-canal/pruebas/captura-canal.mjs <carpeta> 433 01,05b,06b,07,08,09 alta <vivo|pintado|ilustrado>` (una por estilo). Es la primera vez que se compilan esos sombreadores.
   Luego, las tres pestañas de Ajustes, y mandarle a Gato orilla y fondo de cada estilo, con una recomendación.
3. `SIN_MEDIR=1 node plantilla/interactivos/sub-celula-vegetal/pruebas/probar-motores.mjs <carpeta> 433`
4. `SIN_MEDIR=1 node plantilla/interactivos/sub-paramecio/pruebas/probar-paramecio.mjs <carpeta> 433`
5. `node plantilla/interactivos/estereoscopio/pruebas/probar-motores.mjs <carpeta> 433`
Ya pasaron la 1, la 2 y la 5. Faltan la 3 y la 4 completas. Con 3 en verde, D espera el hash de la célula para pasar la ósmosis a `kit/ollin/osmosis.js`. **Nada se ha medido en un celular.**

## Qué hace cada motor en la célula vegetal
- **Maitl:** lleva los goteros y el papel de su lugar a la laminilla y de regreso; cada gotero solo cabe en su frasco, y el micrométrico cede un poco en su tope.
- **Ollin:** calcula el agua que entra y sale de cada célula (`comun/ollin-osmosis.js`). D lo pasa a `kit/ollin/`; entonces solo cambia la ruta, y la cambia D.
- **Tlamatini:** el misterio y las dos predicciones. **Amatl:** el cuaderno. **Caquiztli:** gota, gotero, papel y guardar.
- **Tlahcuilo:** no aplica: la escena son imágenes ya calculadas, no un modelo 3D (`motores.json`).

## Qué hace cada motor en el paramecio
- **Maitl:** la misma mano de la célula: goteros, papel y perillas. **Ollin:** cuánta agua entra y cada cuánto late la vacuola.
- **Tlamatini:** el misterio, dos predicciones y dos comparaciones. **Amatl:** el cuaderno. **Caquiztli:** gota, gotero, papel y guardar.
- **Tlahcuilo:** no aplica, por lo mismo que en la célula.

## Qué hace cada motor en el estereoscopio
- **Maitl:** enfoque, tubos, dioptrías y selector siguen al dedo; el selector asienta en su aumento. **Ollin:** aumento, campo y qué tan nítido se ve según la altura.
- **Tlamatini:** predice y compara con la luz de abajo. **Amatl:** sus páginas. **Caquiztli:** sus sonidos.
- **Tlahcuilo:** falta a propósito: cambiaría el aspecto de una pieza vieja, y eso espera a que Gato apruebe la probeta.
- Dos aperturas y el tamaño del sensor están elegidos para conservar los datos de antes: «verificar».

## Paso 6: «Entrar a la célula», lo ya averiguado
- **Hoy no hay animación fija:** el tamaño sale de `comun/osmosis.js`, el cálculo viejo. Con Ollin da lo mismo (diferencia máxima de 0.0006 en node), así que el viaje no cambia.
  Ya importa `kit/ollin/`. Las copias de `comun/` no se borran sin permiso de Gato; solo hay que dejar de usarlas.
- **La cantidad:** módulo nuevo de Ollin, `sub-celula-vegetal/comun/ollin-laminilla.js` (rama `conectar/sub-celula-vegetal`), para las tres piezas: gotas en µL, papel, sal, levadura y metilcelulosa.
  Pasa en node; D lo revisa y lo pasa al kit. **Ya lo usan la célula vegetal y el paramecio;** falta «Entrar a la célula». Con las gotas de antes da lo mismo que `osmosis.js` (diferencia de 0.000002).
  Bajo el vidrio caben unos 48 µL y una gota de gotero ronda 50: jalada con papel, **una sola basta**; hoy hacen falta varias. A 4 mm de la orilla: 8 µL casi no encoge, 10 a 15 a medias, 20 o más por completo.
  Gato ya decidió (arriba). Con el dedo quieto cae una gota; si se queda quieto, otra a los 1.6 s. Si se junta agua con sal y de la llave, llega mezclada: la pista pide esperar a que el papel se acabe la primera. D ya lo unió como `kit/ollin/laminilla.js` en `integracion/ronda-4`; con la «base lista» se quitan de mi rama las dos copias de `comun/` y sus pruebas.
  **Fuentes, ya leídas completas:** la gota de 0.05 mL (Wikipedia, «Drop (unit)») es una medida redondeada, no exacta; CDC, «Preparing a Wet Mount», pone 10 µL con pipeta de laboratorio, no con gotero.
  **Grosor:** sin fuente directa. Un artículo modela la célula con 54 µm de alto ([PMC9343428](https://pmc.ncbi.nlm.nih.gov/articles/PMC9343428/)), así que 0.1 mm sigue en «verificar». Más delgado, una gota basta con más razón; **más grueso, no siempre** (cuentas de D):
  «Entrar a la célula» mira a 4 mm de la orilla y aguanta hasta 0.3 mm; la célula vegetal mira en el centro, a 11 mm, y solo hasta 0.15 (con 0.2 se encoge a medias; con 0.3, nada). El paramecio también mira en el centro.
- **Maitl:** tomar, llevar y soltar la gota desde adentro, en lugar del botón. El botón se queda como alternativa.
- **Tlamatini y Amatl:** textos y descubrimientos propuestos en `entrar-celula/aprende.js`, con prueba en node (`pruebas/probar-aprende.mjs`, pasa). `entrar.js` todavía no los usa:
  se conectan sobre la base lista, y las preguntas salen ya adentro, antes de cada gota, sin tapar el viaje. Los textos los aprueba Gato.
- **El viaje, para el kit:** A ya hizo tres de las seis partes (acercar a paso parejo, aviso de modelo y compilar tras la portada) en `kit/viaje.js`, `6e73fe58` de `motores/microscopio-seis`. Está sin ver: no se cambia
  la pieza hasta comparar la misma vista en Chrome. Faltan cambiar de escena sin corte, cruzar una pared y moverse adentro.
- Si un motor empeora el viaje o baja los cuadros, no entra y se dice.

## «Entrar a la célula»: lo que sigue valiendo (Gato, 24 dic)
A Gato le encantó «Entrar a la célula»: es la referencia de atractivo para todo Amoxtli. **No es la aprobación final.** Antes de seguir, leer
`C:\Users\Gato\Documents\CLAUDE.md` (reglas para todos). Permiso: solo `unidades/entrar-celula`; sin PR, sin main, sin forzar.
- **Etapa 1** (movimiento, la sal que se ve caer afuera, textos propuestos y fluidez): hecha y subida. **Detenido: Gato la prueba.**
- **Etapa 2, solo con su sí:** los seis motores (Ollin para el agua, Maitl para enfoque y gota, Tlahcuilo para niveles, Caquiztli para los tres momentos,
  Tlamatini con una predicción antes de la sal, Amatl para guardar lo que vio; si uno no aplica, la razón); cierre con la vida real (por qué un pepino
  con sal suelta agua, con fuente); y las fuentes de lo que está por verificar.
- **No cambiar** el viaje por el lente, la foto real ni el dibujo de la célula: es lo que le encantó.
- Los textos nuevos son propuesta de Gato, sin aprobar.

## Hecho
1. **Interfaz 1.0** (`docs/adoptar-interfaz.md`, de F) en la unidad, la célula, el paramecio, Clasifica y Vacunas. Completa: HTML, piezas, íconos, imágenes y
   textos. Una instrucción por pantalla y un solo botón con acento.
2. **Célula:** `sub-celula-vegetal/index.html` abre la versión final (`c/`). El prototipo café está en `sub-celula-vegetal/archivo/`.
3. **«El canal»:** las tres decisiones de Gato están en `docs/el-canal.md`.
4. **Clasifica:** con el árbol completo, cuatro botones ensanchaban la página y «Comparar» no respondía al toque. Corregido: «Separar» sale solo con
   una rama elegida. Era lo que tenía roja la corrida #360.
5. **Prototipo «Entrar a la célula»:** `plantilla/interactivos/entrar-celula/`. No reemplaza a la célula actual hasta que Gato lo apruebe.

## Decisiones de Gato sobre «El canal» (no programarlo todavía)
1. Al quitar un eslabón se muestra la red, lo medido y lo que no se sabe. Sin poblaciones ni porcentajes inventados. Lo que se quita desaparece de la
   escena y se nota quién pierde comida o refugio.
2. Un canal de hoy, con filtro, en una chinampa que protege ajolotes. No se ve Tenochtitlan al fondo: se conecta por la chinampa.
3. Carbono y nitrógeno, en una actividad aparte.

## Decisiones vigentes
- Nada en crema, beige, papel, café, sepia ni morado de interfaz. El morado de las células es el color de la muestra.
- No tocar `plantilla/interactivos/kit/`, el microscopio ni archivos de otros carriles. Lo que falte va en «Pedidos» de `docs/carriles/B.md`.
- No borrar archivos sin OK de Gato. Repo público: sin datos personales, sin el nombre de la escuela, solo muestras.
- Dato sin fuente = «verificar». Las piezas no se marcan en `docs/temas.md` hasta integrar.
- Mediciones pospuestas: van en `docs/medidas-pendientes.md` y se reporta «rendimiento sin medir».
- Semáforo: una ficha por chat, turnos de 10 minutos, solo lo que cambió. Suites completas, en GitHub.

## Cómo está hecho el prototipo
- `entrar.js`: el viaje, los gestos y las dos escenas. `aparato.js`: el microscopio de A (nivel ligera) con un ocular propio. `campo.js`: la foto real con enfoque;
  la usan el lente y el plano de la foto, y por eso el cambio de escena no se nota. `celula3d.js` y `sombreadores.js`: la célula. `moverse.js`: cómo se mueve el ojo sin cruzar nada. `datos.js`: contornos, tamaños y fuentes.
- El volumen lo da `sub-celula-vegetal/comun/osmosis.js`. `celula3d.js` busca la forma que tiene ese volumen: no hay animación grabada.
- El agua de afuera (la gota y el baño azul) se pinta dentro del sombreador de la pared: sin triángulos nuevos. Hasta dónde llega lo da la concentración de `osmosis.js`.
- Pruebas: `captura-entrar` (cada momento), `probar-entrar` (el viaje con toques reales), `probar-movimiento` (300 gestos al azar), `grabar-entrar` (clips) y
  `medir-entrar` (qué momento y qué capa cuestan más), todas en `pruebas/`. `probar-moverse` corre en node, sin turno.

## Pruebas
- Prototipo: el viaje completo con toques reales a 360, 390 y 412, todo bien (24 dic). Visto a tamaño completo en 390, 1366 y 1920.
- Clasifica a 390: árbol, arranque y guía, todo bien (24 dic). Vacunas a 390: arranque, agentes, brote y balanza, todo bien; su guía solo corre en GitHub.
- Las suites completas corren en GitHub con `unidades/lo-vivo-motores`. Revisar la corrida del último commit. Lo rojo de separación es de C; `f-pagina` y `f-salon`, de F.

## Falta
- **Gato:** probar la etapa 1 en su celular y decir si sigue la etapa 2.
- **Célula:** Ollin espera a D (pedido 15); Maitl, a que sirva para una mesa 2D (A).
- **Paramecio:** 0 de 6 motores. Nadie lo ha encargado.

## Sin probar
Celular de verdad, sonido con el oído y proyector de verdad. Rendimiento sin medir en todo.

## Errores que ya costaron tiempo
- Un botón de más ensancha la página en el celular y los toques caen en otro lado: revisar el ancho en cada estado, no solo al abrir.
- Un `armado/` viejo de cualquier pieza detiene las suites de Clasifica y Vacunas: correr `npm run armar` después de tocar un `.js`.
- La marca del turno debe nombrar solo mis pruebas (`probar-motores`, `captura-clasifica`). `captura-` a secas alcanza las de otros.
- `gh` no está instalado: usar `npm run -s github`, y `-- --detalle <trabajo>` para un fallo. Pocas consultas: el cupo es de todos.
- En esta PC no hay `python`: los guiones `.py` se corren con `uv run`.
- Las piezas con interfaz 1.0 enlazan `../../interfaz/`: el servidor de prueba debe servir desde `plantilla/`.
- Las capturas `plantilla/biblioteca/capturas/piloto-*` sin seguimiento no son mías: no agregarlas.

## Comandos (desde la raíz)
- Sin turno: `npm run revisar:motores`, `revisar:sonido`, `revisar:duenos`, `revisar:ajustes`, `armar:revisar`, `tipos`, `lint`.
- Con Chrome: `CARRIL=B node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "<marca>" "<comando>"`; `--estado` muestra la fila.

## Qué leer
Esta hoja, `docs/lecciones.md` y la última nota de `docs/carriles/B.md`. Para «El canal», `docs/el-canal.md`.

## Siguiente paso exacto
Esperar lo que diga Gato de la etapa 1. Con su sí, empezar la etapa 2 por el punto 5 (los seis motores).
