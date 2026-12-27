# El kit, versiones 2, 3 y 4: cómo se usa cada módulo

Parte de [docs/estandar-instrumentos.md](../estandar-instrumentos.md), que tiene el índice. Mandan las [reglas de Gato](../../CLAUDE.md).

### Kit v4 (9 dic): mesa de varios modelos, arrastre a un destino y piezas 2D

Lo que el carril C tuvo que hacer a mano en el termómetro, la probeta, el pH y el dinamómetro (`docs/carriles/C.md`,
«Qué le faltó al kit»). Las páginas que ya existen siguen funcionando igual: se cambian a estas piezas cuando C quiera.

| Módulo | Qué da |
|---|---|
| `mesa.js` | `precargar(urls)` y `cargarMesa({ cargador, escena, modelos })`: varios `.glb` cada uno en su lugar, copias de un mismo modelo (con otro color si hace falta), material del kit y contorno. `M.nodo(pieza, nombre)`, `M.mallas()`, `M.de(objeto)` → `{ pieza, nodo }`, `M.caja()`. |
| `movimiento.js` · `crearArrastreA` | Arrastrar un objeto hasta un destino. «Soltar sobre» se mide en pantalla (46 px o el radio del destino, lo que sea mayor). Un toque sin arrastrar llama a `alTocar`. Si `alSoltar` devuelve `false` o un texto, el objeto regresa. |
| `lupa.js` · `crearLupa` | Lectura de cerca en 2D: un tramo de la escala ampliado, con su marca. Con `alMover` se ajusta con el dedo o con ← →. |
| `arrastre2d.js` · `crearArrastre2D` | El mismo arrastre a un destino para lo que la página dibuja en un lienzo 2D. El toque nunca mide menos de 22 px de radio. |
| `senal.js` · `apuntar2D` | La flecha de Guíame sobre un elemento 2D o un punto de la pantalla. Con `hacia`, viaja del objeto al destino: «arrastra esto hasta allá». |
| `prueba.js` · `campo` | Reto con respuesta escrita: si el reto trae `pide`, el kit pone la tarjeta con el campo, sube el reloj (`--reto-alto`) y la quita al terminar. |
| `camara.js` · encuadre | La tarjeta de Guíame cuenta de un solo lado (donde cae su centro). Antes, si cruzaba media pantalla, el encuadre se apagaba. |
| `sostener.js` · `crearSostener` | Verter mientras se sostiene: con el dedo sobre el objeto o el botón, o con Espacio/Enter. Un clic suelto no vierte. `cuadro(dt)` cada cuadro; `alCambiar(sostenido)` para frenar la cámara y el sonido. |
| `reloj.js` · `crearReloj` | Reloj acelerado (`segPorMin`, 8 s reales por minuto; `?reloj=N` lo cambia). `cuadro(dt)` no salta más de 250 ms si la pestaña se durmió; `texto()` da «m:ss». |
| `fantasma.js` | `tragarClics(raiz)`: tras abrir una vista con un toque, el clic que el cel manda después no le pega al botón que quedó debajo. `abrioPorToque(raiz)` dice si se abrió con el dedo. El teclado no se traga. |

**Ejemplo** (un dinamómetro con soporte, tres cilindros que se cuelgan del gancho y una lupa para leer la escala):

```js
import { precargar, cargarMesa } from "../kit/mesa.js";
import { crearArrastreA } from "../kit/movimiento.js";
import { crearLupa } from "../kit/lupa.js";
import { crearSenal } from "../kit/senal.js";
import { crearPrueba, retoDeDatos } from "../kit/prueba.js";

const previos = precargar(["soporte.glb", "dinamometro.glb", "cilindro.glb"]);     // al abrir, antes que lo demás
const cargador = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);

// 1 · la mesa: metros; x a la derecha, z hacia el alumno
const M = await cargarMesa({ cargador, escena, modelos: [
  { id: "soporte", datos: previos[0], en: [-0.1, 0, 0], ocultar: ["soporte_anillo"] },
  { id: "dinamometro", datos: previos[1], en: [-0.1, 0, 0] },
  { id: "aluminio", datos: previos[2], en: [-0.16, 0, 0.135], copias: [
    { id: "hierro", en: [-0.12, 0, 0.135], color: { C9CBD0: "5E636D" } },
    { id: "laton", en: [-0.08, 0, 0.135], color: { C9CBD0: "C9A24A" } } ] },
] });
const camaraKit = crearCamara({ camara, controles, lienzo, mallas: () => M.mallas(), lejos, volver, marco: true });

// 2 · arrastrar un cilindro al gancho (o regresarlo a la mesa)
const gancho = () => puntoGancho();            // Vector3 del mundo donde cuelga el objeto (lo calcula la página)
const A = crearArrastreA({ camara, lienzo,
  objetos: ["aluminio", "hierro", "laton"].map((id) => ({ id, nodo: M.pieza(id).raiz })),
  destinos: () => [{ id: "gancho", punto: gancho(), radio: 0.03 }],
  alTomar: () => { controles.enabled = false; },
  alTocar: (o) => aviso("Arrástralo hasta el gancho del dinamómetro."),
  alSoltar: (o, destino) => {
    controles.enabled = true;
    if (destino && E.colgado !== "nada") return "Primero descuelga el que ya está.";   // regresa solo
    E.colgado = destino ? o.id : "nada"; cambio();
  } });
// controles alternativos (estándar §8): un botón por objeto hace lo mismo que el arrastre
boton.addEventListener("click", () => A.poner("hierro", "gancho"));
// al tocar una pieza en «Conocer»: M.de(objeto) → { pieza: "hierro", nodo: "cilindro_cuerpo" }

// 3 · la lupa de la escala (solo se lee: sin alMover)
const lupa = crearLupa({ contenedor: $("escena"), titulo: "Escala de cerca: cada raya es 0.1 N",
  min: 0, max: 5, ventana: 1.2, menor: 0.1, media: 0.5, mayor: 1, unidad: "N", valor: () => E.lectura });
function despuesDeCadaCuadro() { lupa.mostrar(vista === "dinamometro"); lupa.pintar(); SENAL.colocar(); }

// 4 · Guíame señala también lo 2D
const SENAL = crearSenal({ contenedor: $("escena"), camara, lienzo });
function alCambiarPaso(paso) {
  if (paso.id === "leer") SENAL.apuntar2D(() => lupa.xDe(E.lectura));              // la marca de la lupa
  else if (paso.id === "colgar") SENAL.apuntar2D(() => A.pantalla(cilindro()), { hacia: () => A.pantalla(gancho()) });
  else SENAL.apuntar(mallasDelPaso(paso));                                          // 3D, como siempre
}

// 5 · retos que piden escribir: en el archivo de datos, "pide": { "variable": "respuesta_peso", "etiqueta": "Peso del hierro", "unidad": "N" }
const PRUEBA = crearPrueba({ preguntas: L.preguntas, sesion, retos: L.retos.map((r) => retoDeDatos(r)), aplicar,
  campo: { alResponder: (variable, valor) => {
    E[variable] = valor; E.respondio = true;
    return Math.abs(valor - E.lectura) <= 0.1 ? PRUEBA.revisar(estado(), { final: true }) !== null : "No es lo que marca el dinamómetro.";
  } } });
```

- **En 2D** (una carta de colores, una laminilla dibujada): `crearArrastre2D({ lienzo, objetos: () => [{ id, x, y, radio }], destinos, alMover, alSoltar })`.
  El kit lleva el gesto; la página guarda la posición en `alMover` y vuelve a dibujar.
- **Pruebas:** `modelos/kit-instrumentos/fuentes/mesa.html` (36 casos, con los `.glb` del dinamómetro) y los 7 casos
  «reto con campo» de `dom.html`; corren con `probar-kit.mjs`.

### Kit v3 (7 dic): que un alumno nuevo lo use sin ayuda

| Módulo | Qué da | Cómo se usa |
|---|---|---|
| `kit/camara.js` | límites, doble toque, rescate y encuadre en la franja libre | `CAM = crearCamara({ camara, controles, lienzo, mallas, lejos, volver, activo, libre, marco: true, cambio })`; `CAM.revisar(t)` en cada cuadro y `CAM.limites()` al cambiar de tamaño |
| `kit/senal.js` | flecha sobre la pieza del paso | `SENAL = crearSenal({ contenedor, camara, lienzo })`; `SENAL.apuntar(mallas o null)` y `SENAL.colocar()` en cada cuadro |
| `kit/bienvenida.js` | recorrido inicial de 3 tarjetas | `bienvenida({ clave: "<id>-bienvenida-v1", pieza: "el termómetro" })` al terminar de cargar |
| `kit/sonido.js` + `kit/sonidos/` | sonidos reales CC0 (flama, hervor, agua, perilla, interruptor, clic, vidrio) con respaldo sintetizado | `sonar.*` como antes; `bucle("flama", encendida, volumen)` en cada cuadro para lo que suena de corrido; `sonar.servir()` |
| `kit/tema.js` | estilo A público; B solo con `?estilo=b` | sin cambios en la página |

- Los sonidos se bajan al prender el sonido (no al abrir la página): 7 archivos MP3, ~104 KB en total. Fuente,
  autor y licencia de cada uno en `kit/sonidos/creditos.json` (todos CC0 1.0, de freesound.org).
- Ganchos de prueba que usa `probar-camara.mjs`: `camaraKit()`, `ponerCam(p, t)` y, del kit,
  `CAM.posesDePrueba()`, `CAM.libreEn(x, y)`, `CAM.distancia()`, `CAM.rescates`, `CAM.dobles`.
- El archivo de datos de la página y el de `plantilla/datos-instrumentos/` siguen siendo copias idénticas: los
  textos de Guíame se cambian en los dos.

### Kit v2 (7 dic): lo que pidió el carril C

Lo que la balanza hacía por fuera ya lo da el kit (la balanza sigue pasando su suite sin cambios: todo es opcional):

```js
const L = await cargarDatos("balanza.json");
const ERRORES = vigilarErrores(L.errores, { sesion, alEntrar: (e, s) => aviso(TEXTO_ERROR[e.id]?.(s) || e.consecuencia) });
const GUIAME = crearGuiame({ pasos: L.guiame, sesion, listo, arranque: L.arranqueGuia, aplicar: (a) => Object.assign(E, a),
  responder: (v, x) => { E[v] = x; E.respondio = true; return fielQuieto() || "El fiel todavía se mueve: espera."; } });
const PRUEBA = crearPrueba({ preguntas: L.preguntas, sesion, barajar: true, aplicar: (a) => Object.assign(E, a),
  retos: L.retos.filter((r) => !r.usa).map((r) => retoDeDatos(r, { empezar, bien: "…", fueraDeTiempo: "…" })) });
// cada cambio: GUIAME.evaluar(s); ERRORES.revisar(s); al responder un reto: PRUEBA.revisar(s, { final: true })
sesion.anotar("respuestas", { dif });         // datos propios en la evidencia
```

| Pedido de C (pulido del 2.º encargo y «Lo que el kit tendrá que ofrecer») | Dónde quedó |
|---|---|
| 1 · 5 respuesta escrita con tolerancia | `pide_respuesta` → `paso.pide` (unidad de la tolerancia) + `responder` de Guíame; `respuesta.js` |
| 2 varios retos | `crearPrueba({ retos })`, `retoDeDatos`, `revisar`, `irReto` |
| 3 · 4 condiciones de errores y retos; Guíame con cuidado intercalado | `leerDatos`: `errores[i].f`, `retos[i].condiciones[j].f`, `guiame` (`orden_guiame`) |
| 5 · 10 arranque de Guíame y de cada reto | `arranqueGuia`, `retos[i].arranque` + `aplicar` |
| 6 · 11 evidencia | `anotar`, `guardar`, `vigilarErrores`; el reto guarda su `id` |
| 7 `medir-arranque` | `balanza` en la tabla; `EVENTO`/`GANCHO` para otros |
| 8 sonidos | `pesa`, `tope`, `gota`, `verter`, `hervor`, `vertido` |
| 9 gramática | redondeo, `(no X) durante`, `null`, ids con número, `durante 1s` |
| 10 opciones sin barajar | `barajar: true` (apagado por defecto: las suites que tocan por posición siguen igual) |
| 12 · 3 movimiento que resulta, arrastrar a una zona | `movimiento.js` |
| 8 · 30 tipos `liquido`, `flama`, `luz` | `npr.js` (`pantalla` y `rejilla` siguen como toon) |
| 16–25, 27–29 líquidos | `mezcla.js` + `liquido.js` (ver abajo) |

**Líquidos** (separar mezclas y pH). El contenido es de `mezcla.js` y el dibujo de `liquido.js`:

- `crearLiquido(nodo("vaso_liquido"), { contenido, tabla: d.contenido.nivel_por_volumen.tabla })`, creado con el
  recipiente derecho. La malla de C es ≈ 2 % más chica que el recipiente real; con la tabla se calibra (nivel a ±0.15 mm
  de la tabla en vaso y matraz).
- Al inclinar, el plano sigue horizontal y conserva el volumen. `verter(origen, [destinos], dt, { chorro })` saca lo que
  rebasa por el punto más bajo de la boca, hacia donde mira el recipiente. Si cae dentro de un destino, entra con todo:
  líquido, lo suspendido, lo disuelto y el calor. Si no, es derrame. Con `guia: { arriba, abajo }` (agitador) baja por la
  varilla.
- La arena asentada no se va al decantar (solo sale lo suspendido). Para que no se tiña: `sedimentoAlFrente(nodo)`.
  `solidoVisible(nodo, g / 20)` sigue la regla de escala de cada recipiente.
- Filtrar: `destino.agregar(embudo.sacar(q, { solidos: roto ? "suspendido" : "ninguno" }))`. Pasa agua con lo disuelto
  y `identificar()` da `agua_con_sal`. Evaporar: `capsula.calentar(dt, W)` sube a ebullición y evapora con 2257 J/g; al
  secarse, `costra()` son los gramos de sal. Para CDMX: `ebullicion: 92`.
- pH: `ph()` de la mezcla y `colorDePH(ph, carta)`; la tira con `materialMancha` + `mojar(mat, punto, hex)`. El color
  avanza desde la gota en 1.5 s. Contaminar un gotero = `frasco.agregar(otra, 0.05)`.
- **Modelo de pH (8 dic):** con `acido_neto_mol_L` (+ ácido, − base) la sustancia es débil: ácido y base se
  neutralizan por equivalentes y lo que sobra da el pH con su propia constante (sale de su pH y su `acido_neto`, así
  cada sustancia sola da el pH de su ficha). Sin `acido_neto_mol_L` se toma como fuerte. Los productos cuentan como
  neutros (el CO₂ del bicarbonato se va). 5 mL de vinagre se neutralizan con unos 18 mL de bicarbonato.

**Lo que el kit todavía no da:** escena con varios `.glb` y colocación por eje y punto de apoyo (12–14); tabla de
resultados (15); cámara como control (7); efectos de consecuencia (9); cables (34); circuito (35); rayos (36); resultado
en 2D (32). Y el #11 (datos junto a la página): los servidores de prueba siguen sirviendo `plantilla/interactivos/`. Mientras
tanto, `copiar-a-la-pagina.mjs` del carril C.

Pruebas del kit: `node plantilla/modelos/kit-instrumentos/fuentes/probar-kit.mjs`. Corre la gramática, la mezcla y `leerDatos` con
todos los archivos de C. En Chrome prueba Guíame con respuesta, los retos, la vigilancia de errores, el recorte y el
vertido con los `.glb` de C, la tira, las gotas, el resorte y el arrastre. Pide `PLANTILLA_C` (por defecto
`../biblioteca-C/plantilla`) y deja las capturas en `%TEMP%\carril-A\kit-capturas`.
