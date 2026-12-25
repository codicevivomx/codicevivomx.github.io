# Receta: conectar una pieza a los seis motores

*De A, 23 dic 2026. Para quien hace o migra piezas (B, C, D). Versión corta: se lee sola.*

Cada ejemplo está copiado de código que ya corre; el archivo va junto a cada uno. Rutas relativas a
`plantilla/interactivos/`. El microscopio (`microscopio-demo/`) es la primera pieza con los seis conectados (rama
`motores/microscopio-seis`, sobre `integracion/ronda-2`); lo que todavía no le lee a Ollin está en «Estado», al final.

**La regla de todas:** la pieza **declara datos y dice qué hizo la mano**; el motor decide qué pasa, cómo se ve, cómo
suena y qué se guarda. Si tu página calcula, elige un archivo o guarda por su cuenta, está haciendo trabajo de un motor.

| Motor | Qué resuelve | Archivo del kit | La pieza declara | Documento |
|---|---|---|---|---|
| Maitl | agarrar objetos y sentir controles | `kit/maitl.js`, `kit/maitl-controles.js` | `tacto.json` | `docs/maitl-tacto.md` |
| Ollin | lo que pasa (física, química, óptica) | `kit/ollin/` | la mesa: objetos y acciones de la mano | `docs/motor.md` §16 |
| Tlahcuilo | cargar y dibujar el modelo en 3 niveles | `kit/tlahcuilo.js` | `niveles.json` | `docs/tlahcuilo.md` |
| Tlamatini | misterio y predicciones dentro del Guíame | `crearTlamatini` en `kit/guiame.js` | `"tlamatini"` en el .json de la pieza | `docs/amatl-tlamatini.md` |
| Caquiztli | sonido | `kit/caquiztli.js` | sus eventos en `kit/sonidos/eventos.js` | `docs/sonido.md` |
| Amatl | cuaderno del alumno y colección | `kit/cuaderno.js` + `kit/cuaderno.css` | `"coleccion"` en el .json de la pieza | `docs/amatl-tlamatini.md` |

---

## 1. Maitl · la mano y los controles

**Declara** (`microscopio-demo/tacto.json`): cada control con sus unidades reales, topes, muescas y fricción.

```json
"controles": [
  { "id": "macro", "tipo": "giro", "min": -0.02, "max": 0.004, "topes": "duros", "friccion": 1, "forzado": 0.0008 },
  { "id": "revolver", "tipo": "giro", "topes": "sin", "muescas": { "cada": 1 }, "friccion": 1 },
  { "id": "pinza", "tipo": "palanca", "min": 0, "max": 1, "topes": "blandos", "friccion": 0 }
]
```

**Conecta** (`microscopio-demo/demo.js`):

```js
import { leerTacto } from "../kit/tacto.js";
import { crearControles, limitarVibracion, VIBRA } from "../kit/maitl-controles.js";
const vibraControl = limitarVibracion(vibrar);
const CT = crearControles(TACTO.controles, {
  alCambiar(id, v) { E[id] = v; },                                   // el único lugar donde cambia el estado
  alTope(id, lado) { vibraControl(VIBRA.tope); },                    // UN aviso por llegada
  alMuesca(id, p) { S.suena("revolver.encaja"); vibraControl(VIBRA.muesca); },
  alForzado(id) { sesion.error("tope"); },
});
// el gesto:  CT.tomar(id) → CT.empujar(id, delta) → CT.soltar(id);  cada cuadro: CT.paso(dt)
// teclado, «Controles alternativos» y reinicio mueven el MISMO valor:  CT.poner(id, valor)
```

Objetos que se cargan (tubo, cápsula, laminilla): `crearMano({ camara, lienzo, escena, objetos: [{ id, nodo, base }],
mesa, limites, superficies, zonas, puede, condicion })` de `kit/maitl.js`; ejemplo vivo en `maitl/maitl-prueba.js`.
Lo que descansa en algo que la página mueve (la laminilla en la platina, el gotero en su frasco) va encajado: `M.encajar(id)` y
`desde: () => ({ x, y, z })` en el objeto; al tomarlo sale de ahí. Ejemplo: `microscopio-demo/objetos.js`.

**Huecos, cosas acostadas y la orilla de la mesa** (Maitl 1.5.0; `maitl/mesas/huecos.json` y `maitl/mesas/mesas.js`, cópialos):

```json
"mesa": { "x": [-0.2, 0.2], "z": [-0.14, 0.16] },
"objetos": {
  "vaso": { "material": "vidrio", "masa_g": 105, "recibe": ["canica", "termometro"],
            "forma": { "tipo": "cilindro", "radio": 0.034, "alto": 0.09, "hueco": { "radio": 0.031, "piso": 0.004 } } },
  "termometro": { "material": "vidrio", "masa_g": 20, "forma": { "tipo": "capsula", "radio": 0.004, "alto": 0.16 }, "reposo": "acostado", "rumbo": 4 } }
```

- `hueco`: lo de adentro descansa en el piso y viaja con su recipiente. Sin `piso`, el hoyo atraviesa (la tabla de una gradilla).
- `forma` puede ser una lista, cada parte con su `en: [x, y, z]`; las cajas llevan `giro` en grados.
- `recibe`: ids que puede tener dentro o encima, o `true`. También va en los `fijos`.
- `reposo`: `de_pie` (por omisión), `acostado` (tubo, termómetro, cerillo) o `cualquiera` (se tumba solo si cae fuerte).
- `mesa`: el tablero. Da `limites` un poco más grandes que él; lo que se suelte fuera cae y regresa a su `casa`.
  `alSalirse(obj)` es para dar el aviso; si regresa `false`, tu página lo acomoda.

**Agarres, herramientas y aire caliente** (Maitl 1.6.0; `maitl/mesas/agarres.json` y `maitl/mesas/agarres.js`):

```json
"pinzas":  { "material": "metal", "masa_g": 90, "herramienta": { "punta": [-0.1, 0.006, 0], "tol_mm": 15 }, "forma": …,
             "agarres": [ { "id": "aros", "en": [0.09, 0.006, 0], "postura": "aros", "eje": [0, 0, 1], "desde": [1, -0.25, 0.5] } ] },
"capsula": { "material": "porcelana", "masa_g": 45, "forma": …,
             "agarres": [ { "id": "borde", "en": [0, 0.026, 0.034], "postura": "pellizco", "si": "fria" },
                          { "id": "borde_pinzas", "en": [0.034, 0.024, 0], "postura": "aros", "con": "pinzas" } ] }
```

```js
const M = crearMano({ …, tacto: T,
  condiciones: { fria: (o) => temperatura(o.id) < 50 || "caliente" },          // true, o el motivo que llega a alNegar (en una pieza, de Ollin)
  desvios: () => (prendida ? [{ id: "aire", x, y, z, radio: 0.035, alto: 0.2 }] : []),   // y = donde empieza la columna
  alRodear: () => aviso("Arriba de la flama sube aire caliente."),
  alTomar: (o, d) => { if (d?.con) …; } });                                     // d.con: la herramienta con que se tomó
```

- `en` y `punta` se miden desde la base del objeto, de pie. Al tomar, la `punta` queda en el `en` de ese agarre.
- Posturas: `pellizco`, `puño`, `palma`, `aros`, `mango`, `dos_dedos`, `punta`, `lapiz`, `girar`. `eje` es la dirección de la pieza que cruza la mano y
  `desde`, de dónde llega la muñeca.
- Las ramas de la herramienta las mueve tu página con `M.nucleo.objeto("pinzas").cierre` (0 abierta, 1 apretada).
- La mano que se ve: `seguirMaitl(MANO, M, camara, { desvios })` de `kit/manos.js` (`docs/manos.md`).

**Encajes** (Maitl 1.7.0; `maitl/mesas/encajes.json` y `maitl/mesas/encajes.js`):

```json
"encajes": [
  { "id": "hoyo_uno", "tipo": "meter", "recibe": ["tubo"], "en": [-0.2, 0.063, -0.03], "tol_mm": 5, "fondo_mm": 55, "holgura_mm": 1 },
  { "id": "gancho", "tipo": "colgar", "recibe": { "pesa": [0, 0.048, 0] }, "en": [0.075, 0.165, -0.08], "eje": [1, 0, 0], "tol_mm": 8, "tol_grados": 45, "de": "soporte" },
  { "id": "rosca", "tipo": "enroscar", "recibe": ["tapa"], "en": [0.17, 0.075, 0.08], "tol_mm": 5, "vueltas": 1.5, "paso_mm": 3, "de": "frasco" } ]
```

```js
alEncajar: (o, e, d) => { if (!d.inicio) S.suena("…"); },          // d.rapidez, d.descuadre_m; inicio: ya estaba ahí al abrir
alSalirEncaje: (o, e) => …,
alRosca: (o, d) => { if (d.tope === "apretado") …; },              // d.grados, d.vueltas, d.tope: "apretado" | "suelto" | null
alNegar: (o, motivo) => aviso(TEXTO[motivo]),                      // desalineado, chueco, ocupado, enroscado
```

- `en`: la boca del hoyo, el fondo del gancho o el lugar de la tapa ya apretada. `recibe` con `{ id: [x, y, z] }` dice qué punto del
  objeto llega ahí, medido desde su base (la argolla); con una lista, es su base.
- `eje`: hacia dónde sale lo encajado. Sin él, hacia arriba. En un gancho, hacia su punta: la argolla entra en sentido contrario.
- `de`: el fijo que lo sostiene, si sus figuras se cruzan con lo encajado (el cuello del frasco dentro de la tapa).
- Teclado o botones para la rosca: `M.enroscar(id, grados)`; positivo aprieta. `M.nucleo.enEncaje(id)` dice quién está puesto.
- Encaje o hueco: si cae dentro como quiera (canica en un vaso), `hueco`; si tiene un lugar exacto, encaje.

**No programes:** topes con `Math.min/max` a mano, clics de muesca, inercia, vibraciones sueltas, «imanes» que jalen
el objeto a su lugar, ni otro camino para teclado o controles alternativos.

**Errores comunes:** `min`/`max` en otra unidad que la del estado · dos dueños del aviso de tope (vibra o suena
doble) · topes que dependen del estado escritos fijos (usa `CT.limites(id, min, max)`) · reiniciar sin `CT.poner`,
y el control se queda con el valor viejo · olvidar `CT.revisar()` en la prueba (devuelve lo mal declarado) · vaso
sin `recibe`: niega lo que le pongas · nodo con el origen en el centro: la forma se mide desde la base (usa `base`) · acostar tú
el modelo: lo pinta Maitl con el nodo de pie · `casa` de dos cosas en el mismo lugar · preguntar
`M.sostiene() === "pinzas"` cuando ya llevan algo (usa `M.herramienta()`) · un agarre dentro del aire caliente: la mano nunca llega ·
`forma` de la herramienta más gruesa que la real: choca con la mesa antes de llegar al borde · dos encajes a menos
de dos tolerancias uno del otro: entra en el primero de la lista · la `casa` de algo que empieza puesto debe coincidir con su encaje.

## 2. Ollin · lo que pasa

**Declara:** la mesa (objetos con material y medidas) y, después, solo lo que hace la mano.

```js
// mechero/quemador.js (térmico)
import { crearMundo } from "../kit/ollin/nucleo.js";
const OL = crearMundo({ modulos: [termico], calibracion, semilla: 1 });
OL.flama("mechero", { gas: "lp", llave_grados: 0, collarin_grados: 0, encendida: false });

// microscopio-demo/demo.js (óptica)
import FICHA from "../../datos-instrumentos/microscopio.json" with { type: "json" };
const OL = crearMundo({ modulos: [optica], calibracion: {}, semilla: 1 });
OL.optico("micro", FICHA.optica);                                    // la mesa: ocular, objetivos, condensador (con su fuente)
function aOllin(pedida = null) {                                     // la mano → el mundo, en UN solo lugar (ahí se convierten las unidades)
  OL.optico("micro", { objetivo: objActual(), platina_um: …, iris: E.diafragma, lampara: E.luz ? E.intensidad : 0, aceite: E.aceite });
  OL.darPasos(1);
  return OL.ver("micro");                                            // lo que se ve: aumento_total, campo_mm, platina_um, choca…
}
OL.cuando("toca_laminilla", "micro", (e) => { sesion.error("choque"); aviso(`…el ${e.dato}× tocó la laminilla.`); });
```

El tornillo grande pide una altura **sin recortarla**; Ollin detiene la platina donde el objetivo toca y la página lee
de vuelta `platina_um`. La tabla de objetivos (aumento total, campo) se le pregunta a Ollin una vez al arrancar.

**No programes:** `temperatura +=`, «a los 6 s hierve», fórmulas de aumento o de brillo en la página, ni números
«creíbles» cuando falta un dato (se piden a A en `docs/carriles/`). La página solo **lee**: `M.ver(id)`,
`M.estado()`, `M.cuando(evento, id, fn)`.

**Errores comunes** (lista completa en `docs/motor.md` §16): olvidar `calibracion` · guardar `M.estado()` creyendo
que es una copia (es siempre el mismo objeto) · condición del Guíame escrita con un toque en vez de con el estado del
mundo · usar el reloj del navegador en vez de `M.t_s` · esconder el aviso «dejó de simularse» en lugar de reportarlo ·
reescribir en cada cuadro un valor que no cambió (en el microscopio, volver a mandar la platina al ras del tope le
borraba a Ollin que el objetivo seguía tocando, y el siguiente empujón contaba otro choque: se manda solo si cambió) ·
recortar en la página lo que el motor debe detener (entonces el evento nunca sale).
`kit/ollin/` es de D: no se edita desde una pieza.

## 3. Tlahcuilo · el dibujo

**Declara** (`microscopio-demo/niveles.json`): un paquete por nivel, sus topes y el esqueleto (los nodos que la
página usa; lo escribe `revisar-manifiesto.mjs --escribir <pieza>`, no se edita a mano).

```json
"niveles": { "ligera": { "archivo": "microscopio-ligera.glb", "pintura": "ligera" },
             "alta":   { "archivo": "microscopio-alta.glb",   "pintura": "alta" },
             "deluxe": { "archivo": "microscopio-deluxe.glb", "pintura": "deluxe" } },
"topes":   { "ligera": { "kb": 190, "triangulos": 60000 }, "alta": { "kb": 280, "triangulos": 120000 },
             "deluxe": { "kb": 600, "triangulos": 250000 } }
```

**Conecta** (`microscopio-demo/demo.js`):

```js
import { crearTlahcuilo } from "../kit/tlahcuilo.js";
import manifiesto from "./niveles.json" with { type: "json" };
TLA = crearTlahcuilo({ manifiesto, renderer, escena, camara, calidad: CAL,
  leer: (datos) => /* GLTFLoader + meshopt → escena */,
  ocupado: () => dedosAbajo > 0 || !!gesto,          // no cambia de nivel con un dedo abajo
  grosor: (malla) => GROSOR[parteDe(malla)] || 0,    // tinta por parte; 0 = sin contorno
  cuerpoDe: (malla) => /* el nodo que se mueve */,
  alArmar(V) { /* V: el modelo recién armado; tomar los nodos del esqueleto por nombre */ },
  alCambiar(nivel, V, antes) { /* volver a aplicar el ESTADO al modelo nuevo */ } });
// cada cuadro:  if (TLA.cuadro(t)) { actualizarModelo(); }      mientras cambia: TLA.cambiando
```

**Ejemplo mínimo:** `plantilla/interactivos/tlahcuilo/` (una página, tres niveles, un control que mueve la platina). Cópialo para
empezar una pieza.

**No programes:** tu propia carga de `.glb`, contornos, materiales o sombras por nivel, ni `if (nivel === "deluxe")`
que cambie una **interacción**: los tres niveles hacen lo mismo y solo cambia cómo se ven.

**Errores comunes:** guardar estado en el modelo (posición de la platina, qué está prendido) en vez de en `E`: al
cambiar de nivel el modelo se reemplaza y el estado se pierde · buscar nodos por índice y no por nombre del
esqueleto · rehacer algo en `alCambiar` que revive lo que estaba oculto (pasó con las etiquetas en modo incógnita) ·
pasarse del tope de KB o triángulos (falla `probar-tlahcuilo.mjs`) · texturas embebidas en base64.

## 4. Tlamatini · misterio y predicciones

**Declara** en el .json de la pieza (ejemplo de `amatl/amatl.json`; la primera página real es `unidad-lo-vivo-de-cerca/`; el microscopio lo trae en
`microscopio-demo/tlamatini.json`, con condiciones sobre lo que calcula Ollin: `"si": "micro_campo_mm < 4.5"`):

```js
guia: [ { id: "verter", titulo: "Pásala", texto: "Pasa toda el agua al vaso angosto…", se_cumple: "angosto_mL == 100" } ],
tlamatini: {
  misterio: { titulo: "¿Cabe más agua en un vaso alto?", texto: "Dos vasos: uno ancho y bajito…" },
  predicciones: [
    { id: "cantidad", antes_de: "verter", pregunta: "¿Qué crees que pase?",
      opciones: [{ texto: "Habrá más agua", si: "volumen > 100" }, { texto: "La misma, más alta", si: "volumen == 100 y altura_angosto > 2" }],
      porque: "El agua solo cambió de forma: siguen siendo 100 mL." },
    { id: "altura", antes_de: "verter", pregunta: "¿A qué altura llegará?", resultado: "altura_angosto", unidad: "cm", tolerancia: 0.5,
      porque: "La base es 5 veces más chica, así que el agua sube 5 veces más." } ] }
```

**Conecta** (antes de `crearGuiame` y de `llenarLista`):

```js
import { crearGuiame, crearTlamatini } from "../kit/guiame.js";
const T = crearTlamatini(L.datos.tlamatini, { derivar: L.derivar, cambio,
  alGuardar: (r) => C.guardar({ tipo: "medicion", titulo: r.pregunta, datos: [["Predijiste", r.predijiste], ["Pasó", r.paso ?? "no se alcanzó a ver"]] }) });
L.guiame = T.conPasos(L.guiame);                      // la lista con predicciones reemplaza a la original
T.misterio({ alInvestigar: () => abrirGuia(true) });
// con Ollin, lo que pasó es lo que calculó el motor (microscopio-demo/demo.js):
//   derivar: () => ({ ...OL.estado(), micro_campo_mm: aOllin().campo_mm })
```

En el `index.html` de **toda** página con Tlamatini o Amatl, después de `demo.css` y `tema.css` (la interfaz 1.0; sin ellas se ve sin estilo):

```html
<link rel="stylesheet" href="../../interfaz/fundamentos.css">   <!-- opcional: así el celular la pide en el primer viaje -->
<link rel="stylesheet" href="../kit/cuaderno.css">
<link rel="stylesheet" href="../kit/tlamatini.css">
```

El servidor de pruebas de la pieza debe dar también `/interfaz/` y `/pagina/` (viven en `plantilla/`). La prueba ya está hecha:
`pruebaTlamatini` de `kit-instrumentos/fuentes/tlamatini-pieza.mjs` (`predice`, `compara` y `misterio`); ejemplo, `captura-ph.mjs`.

**Los misterios aprobados** viven en `contenido/misterios/misterios.json` y se copian a la pieza con `node contenido/misterios/revisar.mjs --piezas`:
no se editan en la pieza. Ya conectadas: pH, probeta, dinamómetro y termómetro.

**Nadie lo sabe todavía** (desde 1.3.0): `"no_se_sabe": true` en la predicción (las opciones no llevan `si`), o una condición si solo a veces
no se sabe. La comparación dice «todavía no se sabe» y no marca acierto ni error: `coincide` queda en `null`.

**Opcional** (desde 1.1.0): `recordar: "<id de la pieza>"` en `crearTlamatini` guarda la predicción y su resultado al recargar o al volver
de otra página · `T.resultado(id)` da `{ predijiste, paso, coincide, porque, texto }` sin guardarlo (`null`: todavía no se compara) ·
`T.prediccion(id)` · `T.olvidar()` en «empezar de nuevo». Cambios: `docs/tlamatini-cambios.md`.

**Una predicción que se repite, fuera de Guíame** (desde 1.2.0; pensada para Vacunas: un brote tras otro). En los datos, sin `antes_de`;
`como` toma las opciones de otra, para escribir los límites una sola vez. El porqué no se hereda: puede no ser cierto en el otro caso.

```js
{ id: "brote", repetible: true, como: "nadie", pregunta: "Con esta vacunación, ¿cuántos se enfermarán?" }      // en predicciones
const V = T.repetir("brote", { en: $("predecir") });   // pone la pregunta y, al comparar, «Predecir otra vez» y «Guardar en mi cuaderno»
if (!V.prediccion()) return aviso("Primero predice");  // null: en esta vuelta no ha predicho
$("predecir").disabled = true;                         // mientras corre, si es un <fieldset>, no se puede cambiar; al terminar, false
V.mirar(E);                                            // al terminar el experimento: compara una vez y devuelve { predijiste, paso, coincide… }
```

Usa los estilos de `demo.css`. `T.resultado("brote")` da la última vuelta; las anteriores se conservan solo si se guardan en el cuaderno.

**En una página con pasos propios, sin Guíame** (una unidad): dale una lista con un solo paso, el experimento, y usa los dos que le pone.

```js
// en el index, si no enlaza demo.css:  <link rel="stylesheet" href="../kit/tlamatini.css">
const T = crearTlamatini(DATOS.tlamatini, { recordar: "mi-unidad", alGuardar });
const [predice, , compara] = T.conPasos([{ id: "celula", hecho: () => vista }]);   // el id es el «antes_de» de la predicción
predice.pide.opciones;                                 // los textos para tus botones
predice.responder(null, textoElegido);                 // el alumno eligió
compara.hecho({ lo_de_adentro: "encogido" });          // el experimento terminó: aquí, y una sola vez, se compara
T.resultado("sal")?.texto;                             // «Predijiste… Pasó…», también después de recargar
```

**El botón «¿Por qué?»** (`kit/por-que.js` + `kit/por-que.css`, `docs/por-que.md`): sin `en` va en `.zona-conocer`. En cualquier otra página
dile dónde; se abre ahí mismo y empuja lo de abajo.

```js
const PQ = crearPorQue({ pieza: "mi-unidad", en: document.getElementById("por-que") });    // textos: contenido/por-que/mi-unidad.json
PQ.ocurrio("error", "acomodo");                        // ya pasó: sale el botón. Sin Guíame no se usa PQ.guia
PQ.limpiar();                                          // al cambiar de paso o empezar de nuevo
```

El elemento de `en` debe quedar **fuera** de lo que la página vuelve a pintar (si no, el botón se borra con lo demás), y la página se
sirve desde la raíz del repo, para que alcance `contenido/`.

**No programes:** quién acertó (lo compara el motor con `si` o con `resultado` ± `tolerancia`), diálogos de
pregunta propios, ni premios o castigos por predecir mal: la predicción no cuenta como error en el Resumen.

**Errores comunes:** una predicción se salta sola si lo que pide el paso de `compara_tras` ya se cumplía antes (el alumno ya lo vio): si es
una práctica que se repite, su arranque debe dejar esa condición sin cumplir · pasos sin `id` (el microscopio los tiene en `PASOS` dentro de `demo.js`: hay que ponérselos) ·
suites que recorren el Guíame por número de paso: con predicciones los pasos se recorren (el microscopio pasa de 13 a 17), así que en `?captura=` no
entran, igual que la tarjeta del misterio, y se prueban aparte con `&misterio=1` ·
índices de paso escritos a mano (`L.guiame[3]`): con predicciones los pasos cambian de número, usa `id` · mostrar
misterio y bienvenida juntos (primero uno y, al cerrarlo, el otro) · `derivar` que no incluye la casilla de
`resultado` · piezas con varias listas (mechero): `conPasos` a cada una.

## 5. Caquiztli · el sonido

**Declara** (`kit/sonidos/eventos.js`): cada cosa que se oiría en la mesa real, como «material · acción».

```js
"microscopio/macro.gira": "metal · girar",
"microscopio/revolver.encaja": "metal · clic",
```

**Conecta** (`microscopio-demo/demo.js` y `mechero/quemador.js`):

```js
import { crearSonido, deOllin } from "../kit/caquiztli.js";
const S = crearSonido({ pieza: "microscopio", paso: () => (GUIA.activa ? PASOS[GUIA.paso]?.titulo : null) });
S.suena("revolver.encaja");                           // un golpe o clic (fuerza 0…1 opcional)
S.mueve("macro.gira", delta, rapido);                 // un mando: suena mientras se mueve
S.seguir("flama.arde", deOllin(OL, "mechero", "potencia_W"), { curva: [0, 0, 250, 1] });   // sigue al número de Ollin
```

**El sonido obedece solo al volumen de Ajustes** (Gato, 23 dic): con 0, silencio; con más, suena desde el primer toque. No hay
botón de sonido. En el `index.html` va el de Ajustes, y el kit le pone el ícono y lo abre con el volumen a la vista:

```html
<button id="b-ajustes" class="sonido-btn" type="button" aria-label="Ajustes" hidden></button>
```

Una pieza que todavía trae `#b-sonido` sigue sirviendo: el kit lo oculta y pone el de Ajustes en su lugar.

**No programes:** nombres de archivo de audio, `new Audio()`, volumen, quién suena cuando coinciden dos sonidos, ni
un botón de prender y apagar el sonido.

**Errores comunes:** evento usado sin declarar (falla `revisar-caquiztli.mjs`) · etiqueta fuera del vocabulario de
`kit/caquiztli-nucleo.js` · un continuo con cronómetro propio en vez de `S.seguir` con el número que también se
dibuja · sonar el mismo aviso desde el control y desde la página (suena doble) · olvidar `paso`, y el registro no
dice en qué paso sonó.

## 6. Amatl · el cuaderno

**Declara** en el .json de la pieza (`amatl/amatl.json`), junto a su `id` y su `nombre`. En el `index.html`:
`<link rel="stylesheet" href="../kit/cuaderno.css">`.

```json
"coleccion": [{ "id": "nucleo", "nombre": "El núcleo", "pista": "Búscalo en la cebolla, a 40×" }]
```

**Conecta** (`amatl/amatl-prueba.js`; el encabezado de `kit/cuaderno.js` trae el del microscopio):

```js
import { crearCuaderno } from "../kit/cuaderno.js";
import DATOS from "./balanza.json" with { type: "json" };
const C = crearCuaderno({ datos: DATOS, boton: barra, aviso });       // pieza: "…" en la llamada, si el id del cuaderno es otro
await C.guardar({ tipo: "foto", titulo: "Cebolla a 40×", imagen: lienzo, alt: "Lo que se ve por el ocular", datos: [["Aumento", "400×"]] });
await C.guardar({ tipo: "medicion", titulo: "Masa de la piedra", datos: [["Masa", "43.4 g"]] });
await C.hallazgo("nucleo", { imagen: lienzo });       // una sola vez; repetirlo no cambia nada. Con un lienzo 3D, en el mismo cuadro en que se pintó
C.dibujar({ titulo: "Mi célula" });  C.abrir();
C.red({ titulo: "¿Quién se come a quién?", seres: [{ id: "alga", nombre: "Alga" }, { id: "pulga", nombre: "Pulga de agua" }] });   // desde 1.3.0
C.flechas();                                           // [{ de: "alga", a: "pulga", trazo: "aqui" }]: «aqui», «otro» o «duda»

**El microscopio** (`microscopio-demo/demo.js`), con los números de Ollin:

```js
import { crearCuaderno } from "../kit/cuaderno.js";
const C = crearCuaderno({ pieza: "microscopio-demo", nombre: "Microscopio", boton: barra, aviso,
  coleccion: datos.coleccion });                      // [{ id: "primera_nitida", nombre: "Mi primera muestra enfocada", pista: "Enfoca…" }]
await C.guardar({ tipo: "foto", titulo: "Epidermis de cebolla a 100×", imagen: $("campo"), alt: "Lo que se ve por el ocular…",
  datos: [["Objetivo", "10×"], ["Aumento total", "100×"], ["Campo que se ve", "1.8 mm"]] });      // los números, de Ollin
await C.guardar({ tipo: "medicion", titulo: r.pregunta, datos: [["Predijiste", r.predijiste], ["Pasó", r.paso]] });   // desde Tlamatini
await C.hallazgo("primera_nitida", { imagen: $("campo") });   // una sola vez; repetirlo no cambia nada
boton.addEventListener("click", () => C.abrir());     // o crearCuaderno({ boton: contenedor }) y el kit pone «Mi cuaderno»
```

**No programes:** `localStorage` o IndexedDB propios para páginas, tu propio `<dialog>` de cuaderno, campos de texto
(el cuaderno no pide nombre ni ningún dato personal, y no usa red), ni límites de cuántas páginas caben.

**Errores comunes:** foto de un lienzo WebGL fuera del cuadro en que se pintó: sale en blanco (tómala justo después
de `renderer.render`, en el mismo cuadro) · falta `alt` en la imagen · no esperar el `await`: `guardar` devuelve
`null` si no se pudo y ya lo dijo por `aviso`, no lo repitas ni lo trates como error · llamar `hallazgo` con un `id`
que no está en `coleccion` · no exigir `C.faltan` vacío en la suite de la pieza. Cambios: `docs/amatl-cambios.md`. `kit/cuaderno.js` y `kit/guiame.js` son de E: se usan, no se editan.
También: poner «Mi cuaderno» donde ya hay otro botón fijo (en el microscopio lo tapaba el de Ajustes en cel: se revisa en 360 px) · descubrimientos que se
guardan solos también en `?captura=`: su aviso tapa los de la suite.

---

## Versiones

`kit/versiones.js` dice la versión de Maitl, Tlahcuilo y Caquiztli; cada puerta la da como `VERSION`. Qué cambió y qué tiene que
hacer una pieza que ya lo usaba: `docs/maitl-cambios.md`, `docs/tlahcuilo-cambios.md`, `docs/caquiztli-cambios.md`.
`npm run revisar:versiones` falla si el número y el registro no coinciden.

## Orden y cierre

1. Datos primero: `tacto.json`, `niveles.json`, eventos de sonido, `"tlamatini"` y `coleccion`.
2. Conecta en este orden: Tlahcuilo → Maitl → Ollin → Caquiztli → Tlamatini → Amatl (cada uno lee del anterior).
3. `npm run armar` (el armado viejo hace fallar la suite), y la suite de la pieza con el semáforo.
4. Las tres calidades hacen lo mismo: prueba al menos una interacción en ligera, alta y deluxe.
5. Agrega la pieza a `docs/medidas-pendientes.md` y actualiza «Estado» en `docs/metodo-piezas.md`.

**Señales de que algo quedó del lado equivocado:** un número de fenómeno escrito en la página · un `setTimeout` que
decide cuándo pasa algo · un nombre de archivo `.glb`, `.mp3` u `.ogg` fuera de los datos · un `if` por nivel de
calidad que cambia lo que el alumno puede hacer · dos lugares que cambian el mismo valor.

## Estado del microscopio (23 dic 2026, rama `motores/microscopio-seis`)

| Motor | Qué quedó conectado | Qué falta |
|---|---|---|
| Maitl | los 8 controles (`tacto.json`, `crearControles`); la laminilla, el gotero del aceite y el papel, en la mano (`objetos.js`, `crearMano`) | la funda y las otras laminillas de la caja |
| Tlahcuilo | tres niveles con el mismo esqueleto | — |
| Caquiztli | eventos y registro por paso | — |
| Ollin | la mesa es la ficha; de Ollin salen el aumento total, el campo que se ve y el contacto del objetivo con la laminilla (40× y 100×); las predicciones y la foto leen de `OL.ver` | pasos 6 a 10 de `docs/ollin-plan-balanza-microscopio.md`: desenfoque y brillo de Ollin, 40× manchado con «limpiar», revólver que no entra, Guíame sobre `OL.estado()`. Cambian lo que el alumno ve: los aprueba Gato viéndolos |
| Tlamatini | misterio al abrir y dos predicciones (una de opciones, una numérica) antes de «Objetivo 10×» | textos por aprobar (`tlamatini.json`) |
| Amatl | foto del ocular («Al cuaderno»), medición desde la predicción, tres descubrimientos, «Mi cuaderno» | textos y lugar del botón por aprobar |

Prueba: `plantilla/modelos/microscopio/fuentes/probar-microscopio-seis.mjs` (40 comprobaciones, ligera). Rendimiento sin medir.
