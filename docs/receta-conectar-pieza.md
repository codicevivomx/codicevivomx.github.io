# Receta: conectar una pieza a los seis motores

*De A, 23 dic 2026. Para quien hace o migra piezas (B, C, D). Versión corta: se lee sola.*

Cada ejemplo está copiado de código que ya corre en `origin/integracion/ronda-2`; el archivo va junto a cada uno.
Rutas relativas a `plantilla/interactivos/`. El microscopio (`microscopio-demo/`) será la primera pieza con los seis:
hoy tiene Maitl (controles), Tlahcuilo y Caquiztli; le faltan Ollin, Tlamatini y Amatl (ver «Estado» al final).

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

**No programes:** topes con `Math.min/max` a mano, clics de muesca, inercia, vibraciones sueltas, «imanes» que jalen
el objeto a su lugar, ni otro camino para teclado o controles alternativos.

**Errores comunes:** `min`/`max` en otra unidad que la del estado · dos dueños del aviso de tope (vibra o suena
doble) · topes que dependen del estado escritos fijos (usa `CT.limites(id, min, max)`) · reiniciar sin `CT.poner`,
y el control se queda con el valor viejo · olvidar `CT.revisar()` en la prueba (devuelve lo mal declarado).

## 2. Ollin · lo que pasa

**Declara:** la mesa (objetos con material y medidas) y, después, solo lo que hace la mano.

```js
// mechero/quemador.js (térmico)
import { crearMundo } from "../kit/ollin/nucleo.js";
const OL = crearMundo({ modulos: [termico], calibracion, semilla: 1 });
OL.flama("mechero", { gas: "lp", llave_grados: 0, collarin_grados: 0, encendida: false });

// ollin/optica-prueba.js (óptica: la que usará el microscopio)
const M = crearMundo({ modulos: [optica], calibracion: {}, semilla: 1 });
M.optico("inst", ficha);                                             // ocular, objetivos, condensador
M.cuando("toca_laminilla", (e) => avisar(`El objetivo de ${e.dato}× tocó la laminilla`));
M.optico("inst", { objetivo, platina_um, lampara });                 // la mano movió algo
const v = M.ver("inst");                                             // lo que se ve: aumento, campo, luz, desenfoque
```

**No programes:** `temperatura +=`, «a los 6 s hierve», fórmulas de aumento o de brillo en la página, ni números
«creíbles» cuando falta un dato (se piden a A en `docs/carriles/`). La página solo **lee**: `M.ver(id)`,
`M.estado()`, `M.cuando(evento, id, fn)`.

**Errores comunes** (lista completa en `docs/motor.md` §16): olvidar `calibracion` · guardar `M.estado()` creyendo
que es una copia (es siempre el mismo objeto) · condición del Guíame escrita con un toque en vez de con el estado del
mundo · usar el reloj del navegador en vez de `M.t_s` · esconder el aviso «dejó de simularse» en lugar de reportarlo.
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

**No programes:** tu propia carga de `.glb`, contornos, materiales o sombras por nivel, ni `if (nivel === "deluxe")`
que cambie una **interacción**: los tres niveles hacen lo mismo y solo cambia cómo se ven.

**Errores comunes:** guardar estado en el modelo (posición de la platina, qué está prendido) en vez de en `E`: al
cambiar de nivel el modelo se reemplaza y el estado se pierde · buscar nodos por índice y no por nombre del
esqueleto · rehacer algo en `alCambiar` que revive lo que estaba oculto (pasó con las etiquetas en modo incógnita) ·
pasarse del tope de KB o triángulos (falla `probar-tlahcuilo.mjs`) · texturas embebidas en base64.

## 4. Tlamatini · misterio y predicciones

**Declara** en el .json de la pieza (ejemplo de `amatl/amatl.json`; la primera página real es `unidad-lo-vivo-de-cerca/`):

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

**No programes:** nombres de archivo de audio, `new Audio()`, volumen, quién suena cuando coinciden dos sonidos, ni
el botón de sonido (es de `kit/ajustes.js`).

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
```

**No programes:** `localStorage` o IndexedDB propios para páginas, tu propio `<dialog>` de cuaderno, campos de texto
(el cuaderno no pide nombre ni ningún dato personal, y no usa red), ni límites de cuántas páginas caben.

**Errores comunes:** foto de un lienzo WebGL fuera del cuadro en que se pintó: sale en blanco (tómala justo después
de `renderer.render`, en el mismo cuadro) · falta `alt` en la imagen · no esperar el `await`: `guardar` devuelve
`null` si no se pudo y ya lo dijo por `aviso`, no lo repitas ni lo trates como error · llamar `hallazgo` con un `id`
que no está en `coleccion` · no exigir `C.faltan` vacío en la suite de la pieza. Cambios: `docs/amatl-cambios.md`. `kit/cuaderno.js` y `kit/guiame.js` son de E: se usan, no se editan.

---

## Orden y cierre

1. Datos primero: `tacto.json`, `niveles.json`, eventos de sonido, `"tlamatini"` y `coleccion`.
2. Conecta en este orden: Tlahcuilo → Maitl → Ollin → Caquiztli → Tlamatini → Amatl (cada uno lee del anterior).
3. `npm run armar` (el armado viejo hace fallar la suite), y la suite de la pieza con el semáforo.
4. Las tres calidades hacen lo mismo: prueba al menos una interacción en ligera, alta y deluxe.
5. Agrega la pieza a `docs/medidas-pendientes.md` y actualiza «Estado» en `docs/metodo-piezas.md`.

**Señales de que algo quedó del lado equivocado:** un número de fenómeno escrito en la página · un `setTimeout` que
decide cuándo pasa algo · un nombre de archivo `.glb`, `.mp3` u `.ogg` fuera de los datos · un `if` por nivel de
calidad que cambia lo que el alumno puede hacer · dos lugares que cambian el mismo valor.

## Estado (23 dic 2026)

| Motor | Microscopio | Ejemplo vivo mientras tanto |
|---|---|---|
| Maitl · controles | conectado | `microscopio-demo/demo.js` |
| Maitl · objetos en la mano | falta (laminilla, aceite, papel) | `maitl/maitl-prueba.js` |
| Tlahcuilo | conectado, tres niveles | `microscopio-demo/demo.js` |
| Caquiztli | conectado | `microscopio-demo/demo.js` |
| Ollin · óptica | falta: la página aún calcula su óptica | `ollin/optica-prueba.js` |
| Tlamatini | falta | `amatl/amatl-prueba.js` |
| Amatl | falta | `amatl/amatl-prueba.js` |

Esta receta se corrige cuando el microscopio cierre con los seis: lo que cambie al conectarlo se anota aquí.
