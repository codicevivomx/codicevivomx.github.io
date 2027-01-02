// Kit · Maitl («mano» en náhuatl): el agarre de todas las piezas (encargo de Gato, 15 dic). La lógica está en
// kit/maitl-nucleo.js; aquí van los dedos, la cámara mientras se sostiene, las ayudas de profundidad y los dos controles.
//
// Qué hace el alumno:
//  · Tocar un objeto (o arrastrarlo) lo toma. Se queda en la mano aunque levante el dedo.
//  · Con algo en la mano, UN dedo en cualquier parte del lienzo lo mueve sobre la mesa: el objeto conserva su distancia
//    al dedo (no hace falta taparlo) y se mueve igual desde cualquier ángulo, porque el dedo se mide en el plano de trabajo.
//  · DOS dedos mueven la cámara (girar y acercar) sin soltar. Con mouse: botón derecho gira; la rueda acerca.
//  · La altura va aparte (Gato, 16 dic): una flecha vertical pegada al objeto mientras se sostiene. Arrastrarla sube y
//    baja el objeto, que va con el dedo (o las flechas del teclado sobre ella). Bajarlo hasta tocar una superficie
//    válida lo deja ahí. Al llegar sobre una zona la mano se acomoda cerca de su altura (maitl-nucleo.js): la flecha
//    solo afina, y su punta ámbar dice hacia dónde. La perilla «Altura» vive solo en «Controles alternativos»
//    (`alternativos`: el elemento de la página donde va; sin él no hay perilla).
//  · Soltar: doble toque sobre el objeto o el botón «Soltar». En el aire, se cae (la página decide qué le pasa).
//  · Sombra en la mesa y línea vertical: dónde está y qué tan alto. Aro en cada zona: tenue, ámbar cuando el objeto
//    está encima o debajo, y brillante cuando además está a su altura. El aro no jala el objeto.
//  · Si se rompe una condición, el objeto tiembla, el cel vibra y la mano espera: no lo suelta ni lo regresa.
//  · Un gesto nunca se queda abierto (revisión de B, 16 dic): se cierra si la ventana pierde el foco, si la pestaña se
//    oculta, si el navegador le quita el puntero al lienzo o si el mouse vuelve sin botón apretado (se soltó fuera de
//    la ventana). Con mouse la mano pide la captura del puntero. Cerrar el gesto no suelta lo que hay en la mano.
//
//   const M = crearMano({ camara, lienzo, controles, escena, contenedor, camaraKit: CAM, cambio,
//     objetos: [{ id: "tubo", nodo, base }],     // nodo: Object3D que se mueve; su huella y su base salen de la caja de
//                                                 // `base` (por defecto el nodo): el vidrio del tubo, sin su pinza
//     mesa: { y: 0, valida: true }, limites: { x: [-0.5, 0.5], z: [-0.3, 0.3], yMax: 0.4 },
//     superficies: () => [...], zonas: () => [...], plano: (obj) => 0.19, puede, condicion,   // como en maitl-nucleo.js
//     pasa: (ev) => bool,          // con algo en la mano: bajo el dedo hay un control de la página (la llave del gas): es suyo
//     activo: () => bool,          // la mano responde (no en «Conocer», no durante un viaje de cámara)
//     boton: elemento,             // opcional: el «Soltar» de la página; si no, la mano pone el suyo
//     alternativos: elemento,      // opcional: el panel de «Controles alternativos» donde va la perilla «Altura»
//     queToca: (ev) => id | null,  // opcional: la página dice qué objeto toca el dedo (si otra cosa lo tapa o un control
//                                  // cercano manda); sin él, lo decide la mano con lo que se ve de cada objeto
//     alTocar: (ev) => true,       // opcional: un toque, sin arrastrar, con algo en la mano y fuera de ello. true: la página lo usó
//     alTomar, alPoner, alSoltar, alCaer, alAvisar, alCorregir, alNegar, alEntrar, alSalir,
//     alEsperar(id) });      // sigue en la mano y no hay dedo: al segundo y medio, una vez por espera; alEsperar(null) cuando deja de esperar
//   Encajado (23 dic): objetos: [{ …, desde: () => ({ x, y, z }) }] y M.encajar(id) para lo que queda puesto en algo que
//   la página mueve (la laminilla en la platina): su nodo es de la página hasta que se vuelva a tomar.
//   M.cuadro(dt) cada cuadro (dt en segundos) → true si algo se movió · M.sostiene() → id o null
//   M.tomar(id) · M.llevar(x, z) · M.altura(h) · M.soltar()      (controles alternativos y gestos propios de la página)
//   M.sincronizar(id) (la página movió el nodo) · M.estado() · M.pantalla(id) · M.nucleo · M.quitar()
//   Tacto real, etapa 1 (19 dic; docs/maitl-tacto.md): con `tacto: leerTacto(datos)` (kit/tacto.js) la forma, el peso y el
//   material de cada objeto salen de su tacto.json, lo fijo declarado ahí estorba (obstáculos) y todo queda en el
//   inventario: lo cargado pesa (sigue a la mano con retraso y se ladea al arrancar y frenar), lo soltado se queda
//   donde cae y mover algo sin la mano es un teletransporte, salvo M.sincronizar(id, { motivo: "reinicio" | "rescate" })
//   y M.cancelar(donde, { motivo }). `masa: (id) => gramos` contesta por los objetos que dicen masa: "pieza".
//   Controles fijos (17 dic; bug de Gato en el mechero): `fijos: () => [{ id, x, y, z, radio, suelta? }]` son las cosas
//   que se agarran sin cargarlas (palanca, collarín, perilla). Con la mano vacía, el dedo que cae sobre uno lo agarra
//   (gesto «control»): alTomarControl(c), luego alMoverControl(c, { dx, dy, x, y }) con lo que avanzó el dedo en px, y
//   alSoltarControl(c, motivo). Si el dedo se aleja más de un radio de la orilla del control («alejado»), se suelta solo
//   aunque el dedo siga abajo, y el resto de ese gesto ya no mueve nada. También lo sueltan: levantar el dedo («dedo»),
//   un segundo dedo («camara») y cerrarGesto()/cancelar() («cancelado»). M.estado().postura: "neutra" | "control" |
//   "carga": al soltar vuelve a "neutra" (la página regresa su mano a la postura de descanso).
//   Choques (16 dic; kit/formas.js): cada objeto puede declarar su `forma` ("caja" | "cilindro" | "capsula": las medidas
//   salen de la caja de su `base`; o la forma completa { tipo, radio, alto } / { tipo, ancho, alto, fondo }) y la página
//   da los `obstaculos: () => [{ id, x, y, z, forma, acepta? }]` (lo fijo: mechero, soporte). Lo que se carga no los
//   atraviesa y al soltarlo se apoya en lo que tiene abajo; con `camaraKit`, la cámara tampoco entra en ellos ni baja
//   de la mesa. Sin `forma` todo sigue como antes.
//   Huecos y acostados (24 dic, etapa 3; docs/maitl-tacto.md §9): con tacto.json, lo que está dentro de un recipiente viaja
//   con él; lo que no se para solo (`reposo: "acostado"`) se tumba al dejarlo; lo mal apoyado resbala; y lo que se suelta
//   fuera del tablero (`mesa`) regresa a su casa: alSalirse(obj) avisa (si regresa false, lo acomoda la página).
//   Agarres y herramientas (24 dic, etapa 4): con tacto.json, cada cosa se toma por su agarre y con su postura. Con una
//   herramienta en la mano, tocar otra cosa la lleva a prenderla; DOS dedos sobre la herramienta la aprietan (juntarlos) o la
//   abren (separarlos), y ahí la cámara no se mueve. `condiciones: { fria: (obj) => true | "motivo" }` contesta los «si».
//   `desvios: () => [{ id, x, y, z, radio, alto }]`: columnas (el aire caliente) que la mano rodea; alRodear(obj, desvio) avisa.
//   M.puntoMano() → { x, y, z, postura, eje, desde, con, cierre, rodea } o null: con eso se dibuja la mano (kit/manos.js,
//   seguirMaitl). alTocarMal(obj, id) · alApretar(herramienta, obj | null)
//   Encajes (24 dic, etapa 5): lo que declara `encajes` en tacto.json; o `encajes: () => [leerEncaje({ … })]` si se mueven.
//   alEncajar(obj, encaje, { rapidez, descuadre_m }) y alSalirEncaje(obj, encaje), en pareja; alNegar dice por qué no entró
//   («chueco», «desalineado», «ocupado»). En una pantalla de toque la tolerancia crece 1.5 veces (`ayuda`). Lo de rosca se gira
//   arrastrando el dedo sobre ella (a la izquierda, o como reloj si se ve desde arriba, aprieta); M.enroscar(id, grados); alRosca avisa.
//   Agua y contacto (24 dic): `aguas: () => [{ id, x, z, radio, y, fondo?, de? }]` frena lo que entra; alContacto(c, obj) avisa qué tocó
//   qué, dónde y con qué fuerza (kit/maitl-contacto.js). Algo colgado de un hilo: kit/maitl-hilo.js.
//   `unaSenal`: una sola luz azul difuminada donde va lo que se lleva, en vez de sombra, hilo, punto y aros. La zona dice su tamaño con `senal` (si no, su radio).
//   `alza`: px que sube lo que se acaba de tomar con el dedo, para que el dedo quede debajo y no lo tape (sube con lo que avanza el dedo, sin brinco). Lo que se levantó de más abajo se junta con el dedo en el camino.
//   M.cancelar(donde?): vacía la mano sin soltar ni caer (reinicio, cambio de modo) y cierra el gesto abierto; el objeto
//   queda en `donde` ({ x, y, z, sobre }) o apoyado en lo que tiene abajo · M.cerrarGesto()
import * as THREE from "three";
import { crearAgarre } from "./maitl-nucleo.js";
import { crearEspera } from "./maitl-dedo.js";
import { orbitar } from "./camara.js";
import { vibrar } from "./sonido.js";
import { movimientoReducido } from "./ajustes.js";
import { paraAgarre } from "./tacto.js";
export { MAITL as VERSION } from "./versiones.js";          // cambios: docs/maitl-cambios.md

// «Soltar»: la página cambia su altura con --soltar-abajo, no con `bottom`: así sigue subiendo cuando se abre «¿Por qué…?» (--porque-alto, kit/por-que.js)
const CSS = `
.maitl-altura { position: relative; margin: 0 auto; width: 96px; display: flex; flex-direction: column; align-items: center; gap: 4px; user-select: none; -webkit-user-select: none; touch-action: none; }
.maitl-flecha[hidden], .maitl-soltar[hidden] { display: none; }
.maitl-altura.sin-mano { opacity: .45; }
.maitl-altura span { font: 600 12px/1.2 system-ui, sans-serif; color: var(--tinta-2, #3a4256); background: var(--papel, rgba(251, 248, 241, .9)); padding: 2px 6px; border-radius: 8px; }
.maitl-flecha { position: absolute; left: 0; top: 0; z-index: 5; width: 44px; height: 68px; margin: 0; padding: 0; border: 0; background: none; pointer-events: none;
  user-select: none; -webkit-user-select: none; -webkit-tap-highlight-color: transparent; outline-offset: 2px; will-change: transform; }
.maitl-flecha svg { position: absolute; left: 8px; top: 2px; width: 28px; height: 64px; overflow: visible; filter: drop-shadow(0 1px 3px rgba(20, 26, 40, .35)); pointer-events: none; }
.maitl-flecha .fondo { fill: var(--papel, rgba(251, 248, 241, .92)); stroke: rgba(36, 54, 94, .35); stroke-width: 1.5; }
.maitl-flecha .punta, .maitl-flecha .asta { fill: var(--anil, #24365e); }
.maitl-flecha.sube .arriba, .maitl-flecha.baja .abajo { fill: #e0a23a; }
.maitl-flecha.dentro .fondo { stroke: #f2c230; stroke-width: 2.5; }
.maitl-flecha.activa .fondo { fill: #fff; stroke: var(--anil, #24365e); stroke-width: 2; }
.maitl-riel { position: relative; width: 48px; height: min(170px, 30vh); border-radius: 24px; background: var(--papel, rgba(251, 248, 241, .92));
  border: 1.5px solid rgba(36, 54, 94, .28); box-shadow: 0 2px 10px rgba(20, 26, 40, .16); cursor: ns-resize; outline-offset: 3px; }
.maitl-riel::before { content: ""; position: absolute; left: 50%; top: 26px; bottom: 26px; width: 4px; margin-left: -2px; border-radius: 2px; background: rgba(36, 54, 94, .22); }
.maitl-marca { position: absolute; left: 6px; right: 6px; height: 3px; margin-top: -1.5px; border-radius: 2px; background: rgba(36, 54, 94, .3); pointer-events: none; }
.maitl-marca.alineada { background: #e0a23a; } .maitl-marca.dentro { background: #f2c230; box-shadow: 0 0 8px #f2c230; }
.maitl-dedo { position: absolute; left: 2px; width: 44px; height: 44px; margin-top: -22px; border-radius: 50%; background: var(--anil, #24365e);
  box-shadow: 0 2px 6px rgba(20, 26, 40, .35); pointer-events: none; }
.maitl-dedo::before, .maitl-dedo::after { content: ""; position: absolute; left: 50%; margin-left: -6px; border: 6px solid transparent; }
.maitl-dedo::before { top: 5px; border-bottom-color: #fff; border-top-width: 0; } .maitl-dedo::after { bottom: 5px; border-top-color: #fff; border-bottom-width: 0; }
.maitl-soltar { position: absolute; left: 50%; transform: translateX(-50%); bottom: max(var(--soltar-abajo, calc(var(--abajo, 0px) + 18px)), calc(var(--porque-alto, 0px) + 12px)); z-index: 5; min-width: 132px; }
.maitl-soltar:active { transform: translateX(-50%) scale(.98); }
`;
const limitar = (v, a, b) => Math.min(b, Math.max(a, v));

export function crearMano({ camara, lienzo, controles, escena, contenedor, camaraKit = null, cambio = () => {}, objetos = [], mesa = { y: 0, valida: true },
  limites = { x: [-0.5, 0.5], z: [-0.3, 0.3], yMax: 0.4 }, superficies = () => [], zonas = () => [], obstaculos = () => [], desvios = () => [], encajes = null, aguas = () => [], ayuda = null, fijos = () => [], condiciones = {}, plano, puede, condicion,
  pasa = () => false, alTocar = null, queToca = null, activo = () => true, boton = null, alternativos = null, alza = 0, unaSenal = false, umbral = 8, fino = 4, margenPx = 16, tacto = null, masa = null,
  alTomar, alPoner, alSoltar, alCaer, alSalirse, alAvisar, alCorregir, alNegar, alEntrar, alSalir, alRodear, alTocarMal, alApretar, alEncajar, alSalirEncaje, alRosca, alContacto, alEsperar, alTomarControl, alMoverControl, alSoltarControl } = /** @type {Record<string, any>} */ ({})) {
  const ESP = crearEspera(), rc = new THREE.Raycaster(), v2 = new THREE.Vector2(), v = new THREE.Vector3(), w = new THREE.Vector3(), caja = new THREE.Box3();
  // ---- los objetos: su base (el punto que lleva la mano) y su huella salen de la caja del nodo
  const OBJ = new Map();
  function medir(o) {
    o.nodo.updateWorldMatrix(true, true); caja.setFromObject(o.base || o.nodo);
    const p = o.nodo.getWorldPosition(new THREE.Vector3()), c = caja.getCenter(new THREE.Vector3());
    return { x: c.x, y: caja.min.y, z: c.z, radio: o.radio ?? Math.max(caja.max.x - caja.min.x, caja.max.z - caja.min.z) / 2, alto: caja.max.y - caja.min.y,
      ancho: caja.max.x - caja.min.x, fondo: caja.max.z - caja.min.z, desfase: p.sub(new THREE.Vector3(c.x, caja.min.y, c.z)) };
  }
  // la forma para chocar: completa, o solo el tipo (sus medidas salen de la caja medida)
  const formaDe = (f, m) => (!f ? null : typeof f !== "string" ? f : f === "caja" ? { tipo: f, ancho: m.ancho, alto: m.alto, fondo: m.fondo } : { tipo: f, radio: m.radio, alto: m.alto });
  // con tacto.json: forma, peso y material salen de los datos; lo fijo declarado estorba; todo es inventario
  const TA = tacto ? paraAgarre(tacto, { masa: masa || undefined }) : null, deTacto = /** @type {Map<string, any>} */ (new Map((TA?.objetos || []).map((o) => [o.id, o])));
  if (TA) for (const o of objetos) if (!deTacto.has(o.id)) throw new Error(`Maitl: «${o.id}» no está en el tacto.json de la pieza`);
  for (const o of objetos) { const m = medir(o), t = deTacto.get(o.id); OBJ.set(o.id, { ...o, ...m, forma: t ? t.forma : formaDe(o.forma, m), giro0: o.nodo.rotation.z, giroX0: o.nodo.rotation.x, giroY0: o.nodo.rotation.y, q0: o.nodo.quaternion.clone(), tumbado: false }); }
  const losEncajes = typeof encajes === "function" ? () => { let l; try { l = encajes(); } catch { l = []; } return TA ? [...TA.encajes, ...(l || [])] : l; } : () => (TA ? TA.encajes : []);
  const estorban = TA && TA.obstaculos.length ? () => { let l; try { l = obstaculos(); } catch { l = []; } return [...(Array.isArray(l) ? l : []), ...TA.obstaculos]; } : obstaculos;
  // vibración de un contacto: más larga cuanto más rápido toca (8 a 30 ms; docs/maitl-tacto.md §3f)
  const golpe = (rapidez) => Math.round(8 + 22 * Math.min(1, Math.max(0, rapidez || 0) / 1.5));
  const temblor = { t: -9, fuerza: 0 };
  const sacudir = (fuerza = 1, patron = [25, 45, 25]) => { temblor.t = N.t; temblor.fuerza = fuerza; vibrar(patron); cambio(); };
  const N = crearAgarre({
    objetos: [...OBJ.values()].map((o) => { const t = deTacto.get(o.id); return { id: o.id, x: o.x, y: o.y, z: o.z, radio: o.radio, forma: o.forma, desde: o.desde, agarres: o.agarres, herramienta: o.herramienta, no_tocar: o.no_tocar, ...(t ? { material: t.material, masa_g: t.masa_g, masa: t.masa, sobre: null, reposo: t.reposo, rumbo: t.rumbo, casa: t.casa, acepta: t.acepta, agarres: t.agarres, herramienta: t.herramienta, no_tocar: t.no_tocar } : null) }; }),
    inventario: TA ? [...OBJ.keys()] : null, mesa: TA?.mesa ? { ...mesa, ...TA.mesa } : mesa, limites, superficies, zonas, obstaculos: estorban, desvios, condiciones, fijos, encajes: losEncajes, aguas, alContacto,
    ayuda: ayuda ?? (typeof matchMedia === "function" && matchMedia("(pointer: coarse)").matches ? 1.5 : 1),
    alEncajar: (o, e, d) => { OBJ.get(o.id).sucio = true; if (!d.inicio) vibrar(12); alEncajar?.(o, e, d); }, alSalirEncaje: (o, e) => { OBJ.get(o.id).sucio = true; alSalirEncaje?.(o, e); }, alRosca: (o, d) => { OBJ.get(o.id).sucio = true; if (d.tope) vibrar(18); alRosca?.(o, d); },
    alRodear: (o, d) => { vibrar([10, 30, 10]); alRodear?.(o, d); }, alTocarMal, alApretar: (h, o) => { vibrar(8); alApretar?.(h, o); },
    plano: plano || (() => mesa.y + 0.12), puede, condicion,
    alTomarControl: (c) => { vibrar(10); alTomarControl?.(c); }, alSoltarControl: (c, m) => { if (m === "alejado") vibrar(8); alSoltarControl?.(c, m); },
    alTomar: (o, d) => { vibrar(12); ultimo = null; const c = d?.con; if (c) OBJ.get(c).sucio = true; alTomar?.(o, d); },
    alPoner: (o, s, d) => { vibrar(TA ? golpe(d?.rapidez) : 15); alPoner?.(o, s, d); },
    alSoltar, alSalirse: (o) => { vibrar([20, 40, 20]); return alSalirse?.(o); }, alCaer: (o, d) => { vibrar(TA ? golpe(d.rapidez) : d.altura > 0.03 ? [30, 30, 60] : 10); alCaer?.(o, d); },
    alAvisar: (o, m) => { sacudir(1); alAvisar?.(o, m); }, alCorregir,
    alNegar: (o, m) => { sacudir(0.7, [10, 30, 30]); alNegar?.(o, m); },
    alEntrar: (o, z) => { vibrar(8); alEntrar?.(o, z); }, alSalir });

  // ---- del dedo al mundo
  function rayo(x, y) {
    const r = lienzo.getBoundingClientRect();
    rc.setFromCamera(v2.set(((x - r.left) / r.width) * 2 - 1, -((y - r.top) / r.height) * 2 + 1), camara);
    return { o: rc.ray.origin.toArray(), d: rc.ray.direction.toArray() };
  }
  function pantallaDe(p) {
    const r = lienzo.getBoundingClientRect(); v.set(p[0], p[1], p[2]).project(camara);
    return v.z > 1 ? null : { x: r.left + (v.x + 1) / 2 * r.width, y: r.top + (1 - v.y) / 2 * r.height };
  }
  // la caja de un nodo vista en la ventana: { x0, y0, x1, y1 } en px, o null si algo de ella queda detrás de la cámara
  function silueta(nodo) {
    caja.setFromObject(nodo); if (caja.isEmpty()) return null;
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (let i = 0; i < 8; i++) {
      const q = pantallaDe([i & 1 ? caja.max.x : caja.min.x, i & 2 ? caja.max.y : caja.min.y, i & 4 ? caja.max.z : caja.min.z]);
      if (!q) return null;
      x0 = Math.min(x0, q.x); x1 = Math.max(x1, q.x); y0 = Math.min(y0, q.y); y1 = Math.max(y1, q.y);
    }
    return { x0, y0, x1, y1 };
  }
  // cuántos metros de altura son un px de dedo a la distancia de p: así el objeto sube y baja pegado al dedo. Con la
  // cámara muy de arriba la altura casi no se ve en pantalla: ahí el paso se topa (un px nunca vale más de 1.7 veces lo que de frente)
  function metrosPorPx(p) {
    const al = lienzo.clientHeight || 1; camara.getWorldDirection(w);
    const inclin = Math.max(0.6, Math.hypot(w.x, w.z)), zoom = camara.zoom || 1;
    if (camara.isOrthographicCamera) return (camara.top - camara.bottom) / zoom / al / inclin;
    const d = Math.max(0.05, v.set(p[0], p[1], p[2]).sub(camara.position).dot(w));
    return 2 * d * Math.tan(THREE.MathUtils.degToRad(camara.fov) / 2) / zoom / al / inclin;
  }
  const centro = (id) => {
    const o = OBJ.get(id), n = N.objeto(id), k = n.tumbo.k * Math.PI / 2, h = o.alto / 2, q = Math.sin(k) * h;
    return [n.x + Math.cos(n.tumbo.rumbo) * q, n.y + Math.cos(k) * h + grueso(n) * Math.sin(k), n.z - Math.sin(n.tumbo.rumbo) * q];
  };
  const grueso = (n) => (n.tirado ? n.tirado.alto / 2 : 0);              // acostado, su eje queda a medio grueso de la mesa
  // el objeto bajo el dedo: lo que toca el rayo; si no, el de silueta más cercana a `margenPx` (los objetos son chicos en el cel)
  // el control fijo bajo ese punto de la ventana (el más cercano al rayo, medido en radios), o null
  function fijoEn(x, y) {
    const r = rayo(x, y); let l = []; try { l = fijos() || []; } catch { /* la página falló: no hay controles */ }
    let mejor = null, k0 = 1;
    for (const c of l) { const k = c && c.radio > 0 ? N.distanciaAlRayo(c, r) / c.radio : Infinity; if (k <= k0) { k0 = k; mejor = c.id; } }
    return mejor;
  }
  let tocoEn = /** @type {number[] | null} */ (null);   // el punto del objeto que tocó el dedo: de ahí sale por dónde se toma
  function objetoEn(x, y, solo = null) {
    rayo(x, y);
    const lista = [...OBJ.values()].filter((o) => (solo ? o.id === solo : N.objeto(o.id).estado !== "cae") && visible(o.nodo));
    const h = rc.intersectObjects(lista.map((o) => o.nodo), true).find((q) => visible(q.object));
    tocoEn = h ? h.point.toArray() : null;
    if (h) { const o = lista.find((q) => { for (let n = h.object; n; n = n.parent) if (n === q.nodo) return true; return false; }); if (o) return o.id; }
    let mejor = null, d0 = Infinity;
    for (const o of lista) {
      const q = silueta(o.nodo); if (!q) continue;
      const dx = Math.max(q.x0 - x, 0, x - q.x1), dy = Math.max(q.y0 - y, 0, y - q.y1), d = Math.hypot(dx, dy);
      if (d <= margenPx && d < d0) { d0 = d; mejor = o.id; }
    }
    return mejor;
  }
  // con la mano vacía: qué objeto toca este dedo
  function tocado(ev) {
    tocoEn = null;
    if (!queToca) return objetoEn(ev.clientX, ev.clientY);
    try { const id = queToca(ev); return OBJ.has(id) && N.objeto(id).estado !== "cae" ? id : null; } catch (err) { console.warn("maitl:", err); return null; }
  }
  const visible = (n) => { for (; n; n = n.parent) if (!n.visible) return false; return true; };

  // ---- ayudas de profundidad: sombra en lo que hay debajo, línea vertical y un aro por zona
  const ayudas = new THREE.Group(); ayudas.name = "maitl_ayudas"; escena?.add(ayudas);
  const sinRayo = (m) => { m.raycast = () => {}; return m; };
  const matSombra = new THREE.MeshBasicMaterial({ color: 0x1c2333, transparent: true, opacity: 0.3, depthWrite: false });
  const sombra = sinRayo(new THREE.Mesh(new THREE.CircleGeometry(1, 40).rotateX(-Math.PI / 2), matSombra));
  const matLinea = new THREE.MeshBasicMaterial({ color: 0x24365e, transparent: true, opacity: 0.7, depthWrite: false });
  const linea = sinRayo(new THREE.Mesh(new THREE.CylinderGeometry(0.0007, 0.0007, 1, 6).translate(0, 0.5, 0), matLinea));
  const punto = sinRayo(new THREE.Mesh(new THREE.CircleGeometry(0.0028, 16).rotateX(-Math.PI / 2), matLinea));
  sombra.renderOrder = 2; linea.renderOrder = 3; punto.renderOrder = 3;
  ayudas.add(sombra, linea, punto);
  const geoAro = new THREE.RingGeometry(0.86, 1, 56).rotateX(-Math.PI / 2), geoHalo = new THREE.RingGeometry(0.7, 1.3, 56).rotateX(-Math.PI / 2);
  const AROS = new Map();                             // id de zona → { aro, halo, estado }
  const COLOR = { tenue: [0x8fa0c4, 0.5], alineada: [0xe0a23a, 0.9], dentro: [0xffd23a, 1] };
  function aroDe(z) {
    let a = AROS.get(z.id);
    if (!a) {
      const aro = sinRayo(new THREE.Mesh(geoAro, new THREE.MeshBasicMaterial({ transparent: true, depthTest: false, depthWrite: false, side: THREE.DoubleSide })));
      const halo = sinRayo(new THREE.Mesh(geoHalo, new THREE.MeshBasicMaterial({ color: 0xffd23a, transparent: true, opacity: 0.3, depthTest: false, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending })));
      aro.renderOrder = 6; halo.renderOrder = 5; ayudas.add(aro, halo);
      a = { aro, halo, estado: null }; AROS.set(z.id, a);
    }
    return a;
  }
  // `unaSenal` (28 dic): en vez de sombra, hilo, punto y aros, una sola luz azul de orilla difuminada donde va lo que se lleva. Llega y se va suave
  // Con `forma: { ancho, fondo }` (m) en la zona, la luz rodea ese rectángulo y por dentro no pinta nada: se ve la pieza como es (Gato, 31 dic, «luz por detrás»)
  // Con `luz: { x, y, z, radio, giro }` en la zona, lo mismo en redondo y mirando hacia donde diga `giro` (THREE.Quaternion): la lente de un ocular (1 ene). Con `apagada: true`, sin luz
  let senal = /** @type {any} */ (null);
  const LUCES = /** @type {Record<string, any>} */ ({}), AIRE_MM = 22;
  /** la luz de un rectángulo, punto por punto: la misma en todos los celulares (sin «filter», que Safari no tiene). Medidas de Diseño, en mm */
  function luzDe(/** @type {{ ancho: number, fondo: number }} */ f) {
    const k = `${f.ancho} ${f.fondo}`; if (LUCES[k]) return LUCES[k]; const A = f.ancho * 1000, B = f.fondo * 1000, P = 4, n = Math.round((A + 2 * AIRE_MM) * P), m = Math.round((B + 2 * AIRE_MM) * P), c = document.createElement("canvas"); c.width = n; c.height = m;
    const x = /** @type {CanvasRenderingContext2D} */ (c.getContext("2d")), I = x.createImageData(n, m), erf = (/** @type {number} */ z) => { const t = 1 / (1 + 0.3275911 * Math.abs(z)), y = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-z * z); return z < 0 ? -y : y; };
    /** un lado del rectángulo crecido y difuminado, a lo largo de un eje */
    const lado = (/** @type {number} */ largo, /** @type {number} */ puntos, /** @type {number} */ crece, /** @type {number} */ s) => Float32Array.from({ length: puntos }, (_, i) => { const d = Math.abs((i + 0.5 - puntos / 2) / P), h = largo / 2 + crece; return (erf((h - d) / (s * Math.SQRT2)) + erf((h + d) / (s * Math.SQRT2))) / 2; });
    const [azul, blanca, hueco] = [[3.5, 3.8], [1.6, 2.2], [-1.2, 1.5]].map(([g, s]) => [lado(A, n, g, s), lado(B, m, g, s)]);
    for (let j = 0, q = 0; j < m; j++) for (let i = 0; i < n; i++, q += 4) {
      const a = azul[0][i] * azul[1][j], b = 0.85 * blanca[0][i] * blanca[1][j], t = b + a * (1 - b), u = t ? b / t : 0;
      I.data[q] = 47 + (230 - 47) * u; I.data[q + 1] = 127 + (241 - 127) * u; I.data[q + 2] = 245 + (255 - 245) * u; I.data[q + 3] = 255 * t * (1 - hueco[0][i] * hueco[1][j]);
    }
    x.putImageData(I, 0, 0); const mapa = new THREE.CanvasTexture(c); mapa.colorSpace = THREE.SRGBColorSpace; mapa.anisotropy = 8;
    return (LUCES[k] = { mapa, ancho: n / P / 2000, fondo: m / P / 2000 });
  }
  /** lo mismo, en redondo @param {number} radio en m */
  function luzRedonda(radio) {
    const k = `o ${radio}`; if (LUCES[k]) return LUCES[k]; const R = radio * 1000, P = 4, n = Math.round(2 * (R + AIRE_MM) * P), c = document.createElement("canvas"); c.width = c.height = n;
    const x = /** @type {CanvasRenderingContext2D} */ (c.getContext("2d")), I = x.createImageData(n, n), orilla = (/** @type {number} */ d, /** @type {number} */ crece, /** @type {number} */ s) => 1 / (1 + Math.exp((1.702 * (d - R - crece)) / s));
    for (let j = 0, q = 0; j < n; j++) for (let i = 0; i < n; i++, q += 4) {
      const d = Math.hypot(i + 0.5 - n / 2, j + 0.5 - n / 2) / P, a = orilla(d, 3.5, 3.8), b = 0.85 * orilla(d, 1.6, 2.2), t = b + a * (1 - b), u = t ? b / t : 0;
      I.data[q] = 47 + (230 - 47) * u; I.data[q + 1] = 127 + (241 - 127) * u; I.data[q + 2] = 245 + (255 - 245) * u; I.data[q + 3] = 255 * t * (1 - orilla(d, -1.2, 1.5));
    }
    x.putImageData(I, 0, 0); const mapa = new THREE.CanvasTexture(c); mapa.colorSpace = THREE.SRGBColorSpace; mapa.anisotropy = 8; return (LUCES[k] = { mapa, ancho: n / P / 2000, fondo: n / P / 2000 });
  }
  function pintarSenal(dt) {
    const m = N.mano, n = m && N.objeto(m.id); let z = null;
    if (m) { try { z = (zonas() || []).find((q) => typeof q.acepta !== "function" || q.acepta(n) !== false) || null; } catch { z = null; } }
    z ||= m ? N.libres(m.id).map((e) => ({ id: e.id, x: e.x, y: e.y, z: e.z, radio: Math.max(0.012, e.tol_m * 2) }))[0] || null : null;
    if (z?.apagada) z = null;
    for (const a of AROS.values()) a.estado = null;
    if (!senal) {
      if (!z) return false;
      const c = document.createElement("canvas"); c.width = c.height = 128; const x = /** @type {CanvasRenderingContext2D} */ (c.getContext("2d")), d = x.createRadialGradient(64, 64, 0, 64, 64, 64);
      for (const [k, a] of [[0, 0.16], [0.35, 0.2], [0.62, 0.85], [0.72, 0.9], [0.86, 0.32], [1, 0]]) d.addColorStop(k, `rgba(255,255,255,${a})`); x.fillStyle = d; x.fillRect(0, 0, 128, 128);
      senal = sinRayo(new THREE.Mesh(new THREE.PlaneGeometry(2, 2).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x3b8cff, map: new THREE.CanvasTexture(c), transparent: true, opacity: 0, depthWrite: false, toneMapped: false })));
      senal.name = "maitl_senal"; senal.renderOrder = 5; senal.userData.redonda = senal.material.map; ayudas.add(senal);
    }
    const mt = senal.material, dentro = !!z && m.zona === z.id, meta = !z ? 0 : dentro || z.forma || z.luz ? 1 : 0.8;
    if (z) { if (senal.userData.id !== z.id && mt.opacity > 0.02) { mt.opacity = Math.max(0, mt.opacity - dt / 0.12); return true; } senal.userData.id = z.id; if (z.luz) { senal.position.set(z.luz.x, z.luz.y, z.luz.z); senal.quaternion.copy(z.luz.giro); } else { senal.position.set(z.x, z.y + (z.forma ? 0.0007 : 0.0006), z.z); senal.quaternion.identity(); } const l = z.luz ? luzRedonda(z.luz.radio) : z.forma && luzDe(z.forma), mapa = l ? l.mapa : senal.userData.redonda; if (mt.map !== mapa) { mt.map = mapa; mt.color.setHex(l ? 0xffffff : 0x3b8cff); } if (l) senal.scale.set(l.ancho, 1, l.fondo); else senal.scale.setScalar(z.senal ?? z.radio); AROS.get(z.id) || AROS.set(z.id, { aro: { visible: false }, halo: { visible: false }, estado: null }); AROS.get(z.id).estado = dentro ? "dentro" : m.alineada === z.id ? "alineada" : "tenue"; }
    const antes = mt.opacity; mt.opacity += (meta - antes) * (1 - Math.exp(-dt / 0.12)); if (Math.abs(meta - mt.opacity) < 0.01) mt.opacity = meta; senal.visible = mt.opacity > 0;
    return mt.opacity !== antes;
  }
  let tAyudas = 0;
  function pintarAyudas(dt) {
    if (unaSenal) { sombra.visible = linea.visible = punto.visible = false; return pintarSenal(dt); }
    tAyudas += dt;
    const m = N.mano, n = m ? N.objeto(m.id) : N.objetos().find((q) => q.estado === "cae");
    const ver = !!n;
    sombra.visible = linea.visible = punto.visible = ver;
    const vivos = new Set();
    if (ver) {
      const o = OBJ.get(n.id), ap = o.forma ? N.soporte(n.id) : N.apoyo(n.x, n.z), h = Math.max(0, n.y - ap.y);
      if (ap.y < mesa.y - 1e-6) sombra.visible = linea.visible = punto.visible = false;      // fuera de la mesa no hay dónde pintarla
      sombra.position.set(n.x, ap.y + 0.0009, n.z); sombra.scale.setScalar(o.radio * (1 + h * 1.2));
      matSombra.opacity = 0.34 - 0.18 * Math.min(1, h / 0.3);
      punto.position.set(n.x, ap.y + 0.0012, n.z);
      linea.position.set(n.x, ap.y, n.z); linea.scale.set(1, Math.max(1e-4, h), 1);
    }
    if (m) {
      const lista = (() => { try { return zonas() || []; } catch { return []; } })();
      // los encajes libres donde cabe lo que se lleva: un aro chico en su boca
      const libres = N.libres(m.id).map((e) => ({ id: e.id, x: e.x, y: e.y, z: e.z, radio: Math.max(0.012, e.tol_m * 2), encaje: true }));
      for (const z of [...lista, ...libres]) {
        if (typeof z.acepta === "function" && z.acepta(n) === false) continue;
        const a = aroDe(z), est = m.zona === z.id ? "dentro" : m.alineada === z.id || (z.encaje && n.guia?.id === z.id) ? "alineada" : "tenue";
        vivos.add(z.id); a.estado = est;
        const late = est === "dentro" ? 1 + 0.07 * Math.sin(tAyudas * 9) : 1;
        a.aro.visible = true; a.aro.position.set(z.x, z.y, z.z); a.aro.scale.setScalar(z.radio * late);
        a.aro.material.color.setHex(COLOR[est][0]); a.aro.material.opacity = COLOR[est][1];
        a.halo.visible = est === "dentro"; a.halo.position.copy(a.aro.position); a.halo.scale.setScalar(z.radio * late);
      }
    }
    for (const [id, a] of AROS) if (!vivos.has(id)) { a.aro.visible = a.halo.visible = false; a.estado = null; }
  }

  // ---- los controles: la flecha de altura pegada al objeto, «Soltar» y la perilla de «Controles alternativos»
  if (typeof document !== "undefined" && !document.getElementById("maitl-css")) { const s = document.createElement("style"); s.id = "maitl-css"; s.textContent = CSS; document.head.appendChild(s); }
  const flecha = document.createElement("div"); flecha.className = "maitl-flecha"; flecha.hidden = true; flecha.tabIndex = 0;
  flecha.setAttribute("role", "slider"); flecha.setAttribute("aria-orientation", "vertical"); flecha.setAttribute("aria-label", "Altura: arrastra para subir o bajar");
  flecha.innerHTML = `<svg viewBox="0 0 28 64" aria-hidden="true"><rect class="fondo" x="1" y="1" width="26" height="62" rx="13"/><path class="punta arriba" d="M14 7 L22 19 H6 Z"/><rect class="asta" x="12" y="19" width="4" height="26" rx="1"/><path class="punta abajo" d="M14 57 L22 45 H6 Z"/></svg>`;
  contenedor?.appendChild(flecha);
  const perilla = document.createElement("div"); perilla.className = "maitl-altura sin-mano";
  perilla.innerHTML = `<span>Altura</span><div class="maitl-riel" role="slider" tabindex="0" aria-orientation="vertical" aria-label="Altura de la mano"><div class="maitl-dedo"></div></div><span class="maitl-cm" aria-hidden="true"></span>`;
  const riel = perilla.querySelector(".maitl-riel"), dedo = /** @type {HTMLElement} */ (perilla.querySelector(".maitl-dedo")), cm = perilla.querySelector(".maitl-cm");
  alternativos?.appendChild(perilla);
  const propio = !boton;
  if (propio) { boton = document.createElement("button"); boton.type = "button"; boton.className = "boton maitl-soltar"; boton.textContent = "Soltar"; contenedor?.appendChild(boton); }
  boton.hidden = true;
  const alSoltarBoton = () => { if (N.mano) { N.soltar(); cambio(); } };
  boton.addEventListener("click", alSoltarBoton);
  const ORILLA = 22;                                  // px: medio dedo de la perilla
  const hDe = (y) => { const r = riel.getBoundingClientRect(); return mesa.y + (1 - limitar((y - r.top - ORILLA) / Math.max(1, r.height - 2 * ORILLA), 0, 1)) * (limites.yMax - mesa.y); };
  const yDe = (h) => { const al = riel.clientHeight; return ORILLA + (1 - limitar((h - mesa.y) / (limites.yMax - mesa.y), 0, 1)) * Math.max(1, al - 2 * ORILLA); };
  let pidAltura = null;
  const altAbajo = (ev) => { if (!N.mano) return; pidAltura = ev.pointerId; try { riel.setPointerCapture(ev.pointerId); } catch { /* punteros sintéticos */ } ev.preventDefault(); N.altura(hDe(ev.clientY)); cambio(); };
  const altMover = (ev) => { if (ev.pointerId !== pidAltura || !N.mano) return; N.altura(hDe(ev.clientY)); cambio(); };
  const altArriba = (ev) => { if (ev.pointerId === pidAltura) pidAltura = null; };
  const altTecla = (ev) => {
    if (!N.mano) return;
    const d = { ArrowUp: 0.005, ArrowDown: -0.005, PageUp: 0.03, PageDown: -0.03 }[ev.key];
    if (d) N.altura(N.mano.meta + d); else if (ev.key === "Home") N.altura(mesa.y); else if (ev.key === "End") N.altura(limites.yMax); else return;
    ev.preventDefault(); cambio();
  };
  riel.addEventListener("pointerdown", altAbajo); riel.addEventListener("pointermove", altMover);
  riel.addEventListener("pointerup", altArriba); riel.addEventListener("pointercancel", altArriba); riel.addEventListener("keydown", altTecla);
  flecha.addEventListener("keydown", altTecla);
  // la flecha va pegada a la silueta del objeto (la de su `base`), del lado donde no estorba su herramienta (la pinza)
  // y donde cabe en el lienzo; no cambia de lado mientras se arrastra
  const FL = { w: 44, h: 68, sep: 2, lado: 1 };
  function pintarFlecha(m, n) {
    const o = OBJ.get(m.id), b = silueta(o.base || o.nodo), t = o.base ? silueta(o.nodo) : b;
    if (!b || !t) { flecha.style.visibility = "hidden"; return; }
    const r = lienzo.getBoundingClientRect(), c = (contenedor || lienzo).getBoundingClientRect();
    if (g?.tipo !== "altura") {
      const cabe = (l) => (l > 0 ? b.x1 + FL.sep + FL.w <= r.right - 2 : b.x0 - FL.sep - FL.w >= r.left + 2);
      const estorbo = (l) => (l > 0 ? t.x1 - b.x1 : b.x0 - t.x0);
      let lado = FL.lado;
      if (estorbo(-lado) < estorbo(lado) - 10) lado = -lado;
      if (!cabe(lado) && cabe(-lado)) lado = -lado;
      FL.lado = lado;
    }
    const x = limitar(FL.lado > 0 ? b.x1 + FL.sep : b.x0 - FL.sep - FL.w, r.left + 2, r.right - FL.w - 2);
    const y = limitar((b.y0 + b.y1) / 2 - FL.h / 2, r.top + 2, r.bottom - FL.h - 2);
    flecha.style.visibility = ""; flecha.style.transform = `translate(${(x - c.left).toFixed(1)}px, ${(y - c.top).toFixed(1)}px)`;
    let clase = "maitl-flecha";
    if (g?.tipo === "altura") clase += " activa";
    if (m.zona) clase += " dentro";
    else if (m.alineada) { const z = (() => { try { return (zonas() || []).find((q) => q.id === m.alineada); } catch { return null; } })(); if (z) clase += n.y < z.y ? " sube" : " baja"; }
    if (flecha.className !== clase) flecha.className = clase;
  }
  const marcas = new Map();
  function pintarControles() {
    const m = N.mano;
    if (flecha.hidden === !!m) { flecha.hidden = !m; boton.hidden = !m; perilla.classList.toggle("sin-mano", !m); riel.setAttribute("aria-disabled", String(!m)); }
    if (!m) return;
    const n = N.objeto(m.id);
    pintarFlecha(m, n);
    const texto = `${((n.y - mesa.y) * 100).toFixed(0)} cm`;
    if (cm.textContent !== texto) {
      cm.textContent = texto;
      for (const el of [riel, flecha]) { el.setAttribute("aria-valuetext", `${texto} sobre la mesa`); el.setAttribute("aria-valuenow", ((n.y - mesa.y) * 100).toFixed(0)); el.setAttribute("aria-valuemin", "0"); el.setAttribute("aria-valuemax", ((limites.yMax - mesa.y) * 100).toFixed(0)); }
    }
    if (!perilla.isConnected) return;
    dedo.style.top = `${yDe(n.y).toFixed(1)}px`;
    // una raya por zona, a su altura: se prende cuando el objeto está encima o debajo de ella
    const vivas = new Set();
    for (const [id, a] of AROS) {
      if (!a.estado) continue;
      const z = (() => { try { return (zonas() || []).find((q) => q.id === id); } catch { return null; } })(); if (!z) continue;
      let el = marcas.get(id); if (!el) { el = document.createElement("div"); riel.insertBefore(el, dedo); marcas.set(id, el); }
      el.className = `maitl-marca${a.estado === "tenue" ? "" : ` ${a.estado}`}`; el.style.top = `${yDe(z.y).toFixed(1)}px`; vivas.add(id);
    }
    for (const [id, el] of marcas) if (!vivas.has(id)) { el.remove(); marcas.delete(id); }
  }

  // ---- los dedos. En la ventana y en fase de captura: antes que la página y que OrbitControls. Lo que la mano atiende
  // no le llega a nadie más; lo que no, pasa intacto.
  const P = new Map();                                // mis dedos: id → { x, y }
  let g = null, ultimo = null;                        // g: el gesto abierto · ultimo: el toque anterior sobre el objeto (doble toque)
  const corta = (ev) => { ev.stopImmediatePropagation(); if (ev.cancelable) ev.preventDefault(); };
  const medio = () => { const [a, b] = [...P.values()]; return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, d: Math.hypot(a.x - b.x, a.y - b.y) }; };
  // lo que hay en la mano: el objeto y, si la hay, su herramienta
  const enManoEn = (x, y) => [N.mano.id, N.mano.con].some((id) => id && objetoEn(x, y, id) === id);
  const deHerramienta = () => !!N.mano && (!!N.mano.con || !!N.objeto(N.mano.id).herramienta);
  // lo que tiene rosca gira con el dedo: visto de arriba, alrededor de su centro; de lado, como rodarlo
  function girarRosca(id, a, b) {
    const n = N.objeto(id), c = pantallaDe(centro(id)), e = pantallaDe([n.x + OBJ.get(id).radio, n.y, n.z]); if (!c || !e) return;
    camara.getWorldDirection(w);
    if (w.y < -0.75 && Math.hypot(a.x - c.x, a.y - c.y) > 14) { let d = Math.atan2(b.y - c.y, b.x - c.x) - Math.atan2(a.y - c.y, a.x - c.x); d -= Math.round(d / (2 * Math.PI)) * 2 * Math.PI; N.enroscar(id, d * 180 / Math.PI); return; }
    const r = Math.max(16, OBJ.get(id).radio / metrosPorPx([n.x, n.y, n.z])); N.enroscar(id, (a.x - b.x) / r * 180 / Math.PI);
  }
  // cerrar el gesto abierto sin que cuente como toque ni suelte nada. Lo tomado sigue en la mano
  function cerrarGesto() {
    pidAltura = null;
    if (!g) { P.clear(); return false; }
    const era = g; g = null; P.clear(); ultimo = null;
    if (era.tipo === "camara") controles?.dispatchEvent({ type: "end" });
    if (era.tipo === "lleva") N.desapuntar();
    if (era.tipo === "control") N.soltarControl("cancelado");
    cambio(); return true;
  }
  // lo que la mano tiene abajo (a donde va): la mesa, una superficie o, con formas, la tapa de un sólido
  const pisoMano = () => Math.max(N.apoyo(N.mano.tx, N.mano.tz).y, OBJ.get(N.mano.id).forma ? N.soporte(N.mano.id).y : -Infinity);
  function aCamara() {
    if (g?.tipo === "lleva") N.desapuntar();
    if (g?.tipo === "control") N.soltarControl("camara");
    g = { tipo: "camara", m: P.size >= 2 ? medio() : null };
    controles?.dispatchEvent({ type: "start" });
  }
  function girar(dx, dy, escala) {
    const al = lienzo.clientHeight || 1;
    orbitar(camara, controles, -2 * Math.PI * dx / al, -2 * Math.PI * dy / al, escala);
    cambio();
  }
  function abajo(ev) {
    if (ev.target !== lienzo) return;
    if (g && P.has(ev.pointerId)) cerrarGesto();      // este puntero ya era mío y vuelve a bajar: su «arriba» se perdió
    // la flecha no recibe dedos por sí misma (el navegador le pasaría también los que caen cerca): cuenta su rectángulo exacto
    const enFlecha = !!N.mano && !flecha.hidden && flecha.style.visibility !== "hidden" && (() => { const q = flecha.getBoundingClientRect(); return ev.clientX >= q.left && ev.clientX <= q.right && ev.clientY >= q.top && ev.clientY <= q.bottom; })();
    if (g) {
      // otro dedo con un gesto mío abierto: los dos son de la cámara (y lo tomado sigue en la mano)
      if (P.size && !P.has(ev.pointerId) && ev.pointerType !== "mouse") {
        corta(ev); P.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
        // los dos dedos cayeron sobre la herramienta: es apretarla, no la cámara
        if (P.size === 2 && g.tipo === "lleva" && g.sobre && deHerramienta() && enManoEn(ev.clientX, ev.clientY)) { N.desapuntar(); g = { tipo: "pinza", d0: Math.max(24, medio().d) }; }
        else if (g.tipo !== "camara" && g.tipo !== "nada") aCamara(); else if (g.tipo === "camara") g.m = P.size >= 2 ? medio() : null;
      }
      return;
    }
    if (!activo()) return;
    const x = ev.clientX, y = ev.clientY, t = ev.timeStamp || performance.now();
    if (N.mano) {
      if (ev.pointerType === "mouse" && ev.button === 2) { corta(ev); P.set(ev.pointerId, { x, y }); g = { tipo: "camara", m: null, mouse: true }; controles?.dispatchEvent({ type: "start" }); return; }
      if (ev.pointerType === "mouse" && ev.button !== 0) return;
      if (enFlecha) {
        // la flecha: el dedo sube y baja el objeto. `h` es la altura que pide el dedo; puede pasarse 1 cm de lo que hay
        // debajo, para que un temblor al tocar la superficie no cancele el «ponerlo»
        corta(ev); P.set(ev.pointerId, { x, y });
        g = { tipo: "altura", pid: ev.pointerId, x0: x, y0: y, t0: t, movio: true, h: Math.max(N.mano.meta, pisoMano()) };
        cambio(); return;
      }
      let suyo = false; try { suyo = !!pasa(ev); } catch { /* la página falló: el dedo es de la mano */ }
      if (suyo) return;
      corta(ev); P.set(ev.pointerId, { x, y });
      g = { tipo: "lleva", pid: ev.pointerId, x0: x, y0: y, t0: t, movio: false, sobre: enManoEn(x, y) };
      N.apuntar(rayo(x, y));
      return;
    }
    if (ev.pointerType === "mouse" && ev.button !== 0) return;
    const id = tocado(ev), en = tocoEn;
    if (!id) {
      // un control fijo (palanca, collarín, perilla): se agarra sin cargarlo y se suelta solo si el dedo se aleja
      const f = fijoEn(x, y);
      if (f && N.tomarControl(f)) { corta(ev); P.set(ev.pointerId, { x, y }); g = { tipo: "control", pid: ev.pointerId, ctl: f, x0: x, y0: y, t0: t, movio: false }; cambio(); }
      return;
    }
    corta(ev); P.set(ev.pointerId, { x, y });
    g = { tipo: "pend", pid: ev.pointerId, obj: id, en, x0: x, y0: y, t0: t, movio: false, alza: ev.pointerType === "mouse" ? 0 : alza, sube: 0 };
  }
  function mover(ev) {
    if (!g || !P.has(ev.pointerId)) return;
    corta(ev);
    if (ev.pointerType === "mouse" && ev.buttons === 0) { cerrarGesto(); return; }   // el botón se soltó fuera de la ventana
    const antes = P.get(ev.pointerId), x = ev.clientX, y = ev.clientY;
    if (g.tipo === "camara") {
      if (g.mouse) { P.set(ev.pointerId, { x, y }); girar(x - antes.x, y - antes.y, 1); return; }
      P.set(ev.pointerId, { x, y });
      if (P.size < 2) return;
      const m = medio();
      if (g.m) girar(m.x - g.m.x, m.y - g.m.y, g.m.d > 8 && m.d > 8 ? g.m.d / m.d : 1);
      g.m = m;
      return;
    }
    P.set(ev.pointerId, { x, y });
    if (g.tipo === "pinza") {
      // juntar los dedos la aprieta y separarlos la abre: una vez por ida
      if (P.size < 2 || !N.mano) return;
      const d = medio().d;
      if (!N.mano.con && d < g.d0 * 0.75 && d < g.d0 - 12) { N.apretar(); g.d0 = Math.max(24, d); } else if (N.mano.con && d > g.d0 * 1.3 && d > g.d0 + 12) { N.abrir(); g.d0 = d; }
      else if (N.mano.con ? d < g.d0 : d > g.d0) g.d0 = Math.max(24, d);
      cambio(); return;
    }
    if (ev.pointerId !== g.pid) return;
    if (g.tipo === "altura") {
      if (!N.mano) return;                            // ya lo dejó en su lugar: el resto del gesto no hace nada
      const piso = pisoMano();
      g.h = limitar(g.h + (antes.y - y) * metrosPorPx(centro(N.mano.id)), piso - 0.01, limites.yMax);
      N.altura(g.h); cambio(); return;
    }
    if (g.tipo === "control") {
      // ¿el dedo sigue en el control? Si se alejó, el núcleo ya lo soltó: lo que falta del gesto no mueve nada
      if (!N.dedoEnControl(rayo(x, y))) { g.tipo = "nada"; cambio(); return; }
      g.movio = true;
      const c = (() => { try { return (fijos() || []).find((q) => q && q.id === g.ctl); } catch { return null; } })();
      try { alMoverControl?.(c || { id: g.ctl }, { dx: x - antes.x, dy: y - antes.y, x, y }); } catch (err) { console.warn("maitl:", err); }
      cambio(); return;
    }
    const lejos = Math.hypot(x - g.x0, y - g.y0);
    if (g.tipo === "rosca") { girarRosca(g.obj, antes, { x, y }); cambio(); return; }
    if (g.tipo === "pend" && lejos >= umbral && N.objeto(g.obj).encaje?.avance_m) { g.movio = true; g.tipo = "rosca"; girarRosca(g.obj, { x: g.x0, y: g.y0 }, { x, y }); cambio(); return; }
    if (g.tipo === "pend" && lejos >= umbral) {
      g.movio = g.anda = true;
      if (N.tomar(g.obj, { punto: g.en })) { g.tipo = "lleva"; g.sobre = true; N.apuntar(rayo(g.x0, g.y0)); } else g.tipo = "nada";
    }
    // con algo en la mano el dedo manda desde los `fino` px (para corregir de a poquito); se ancla ahí: sin brinco.
    // Un toque (para el doble toque) aguanta hasta `umbral` px de temblor.
    if (g.tipo === "lleva" && !g.anda && lejos >= fino) { g.anda = true; N.apuntar(rayo(x, y)); }
    if (g.tipo === "lleva" && lejos >= umbral) g.movio = true;
    if (g.tipo === "lleva" && g.anda) { if (g.alza) { g.sube = Math.max(g.sube, Math.min(g.alza, lejos)); const a = N.mano?.ancla, k = Math.exp(-Math.hypot(x - (g.xa ?? g.x0), y - (g.ya ?? g.y0)) / 50); if (a) { a.dx *= k; a.dz *= k; } g.xa = x; g.ya = y; } N.mover(rayo(x, y - (g.sube || 0))); cambio(); }
  }
  function arriba(ev) {
    if (!g || !P.has(ev.pointerId)) return;
    corta(ev); P.delete(ev.pointerId);
    const x = ev.clientX, y = ev.clientY, t = ev.timeStamp || performance.now();
    if (g.tipo === "camara" || g.tipo === "nada" || g.tipo === "pinza") {
      // al levantar un dedo de los dos, el que queda no mueve nada (así el objeto no brinca): el gesto acaba con el último
      if (g.tipo === "camara" && P.size < 2 && !g.mouse) g.m = null;
      if (!P.size) { if (g.tipo === "camara") controles?.dispatchEvent({ type: "end" }); g = null; }
      return;
    }
    if (ev.pointerId !== g.pid) return;
    const x0 = g; g = null; P.clear();
    const toque = !x0.movio && !x0.anda && ev.type === "pointerup" && t - x0.t0 < 350;   // un gesto que movió el objeto (corrección fina) no es un toque
    if (x0.tipo === "pend") { if (ev.type === "pointerup") { N.tomar(x0.obj, { punto: x0.en }); cambio(); } return; }
    if (x0.tipo === "rosca") { cambio(); return; }
    if (x0.tipo === "control") { N.soltarControl(ev.type === "pointerup" ? "dedo" : "cancelado"); cambio(); return; }
    N.desapuntar();
    // con algo en la mano, un toque en otro lado es de la página si lo quiere (una caja que se abre)
    if (toque && !x0.sobre && N.mano && alTocar?.(ev)) { ultimo = null; return; }
    // con una herramienta en la mano, tocar otra cosa es ir a tomarla
    if (toque && !x0.sobre && N.mano && !N.mano.con && N.objeto(N.mano.id).herramienta) { const otro = tocado(ev); if (otro && otro !== N.mano.id) { N.tomar(otro, { punto: tocoEn }); cambio(); } }
    if (!toque || !x0.sobre) { ultimo = null; return; }
    // doble toque sobre lo que se tiene en la mano: soltar
    if (ultimo && t - ultimo.t < 420 && Math.hypot(x - ultimo.x, y - ultimo.y) < 40) { ultimo = null; N.soltar(); cambio(); }
    else ultimo = { t, x, y };
  }
  const menu = (ev) => { if (N.mano && ev.target === lienzo) ev.preventDefault(); };
  // con mouse, el lienzo se queda con el puntero mientras dure el gesto: el «arriba» llega aunque se suelte fuera
  const abajoC = (ev) => { abajo(ev); if (g && ev.pointerType === "mouse" && P.has(ev.pointerId)) { try { lienzo.setPointerCapture(ev.pointerId); } catch { /* punteros sintéticos */ } } };
  const alPerder = (ev) => { if (ev.pointerId === pidAltura) pidAltura = null; if (g && P.has(ev.pointerId)) cerrarGesto(); };
  const alOcultar = () => { if (document.hidden) cerrarGesto(); };
  const alBlur = (ev) => { if (ev.target === window) cerrarGesto(); };   // la ventana, no un botón que pierde el foco
  /** @type {[string, any][]} */
  const EVS = [["pointerdown", abajoC], ["pointermove", mover], ["pointerup", arriba], ["pointercancel", arriba], ["lostpointercapture", alPerder], ["blur", alBlur]];
  for (const [t, f] of EVS) addEventListener(t, f, true);
  lienzo.addEventListener("contextmenu", menu); document.addEventListener("visibilitychange", alOcultar);

  // ---- cada cuadro: el núcleo avanza y los nodos lo siguen
  const qT = new THREE.Quaternion(), qP = new THREE.Quaternion(), ejeT = new THREE.Vector3();
  function colocarNodo(o) {
    const n = N.objeto(o.id);
    if (n.tumbo.k > 0) { tumbarNodo(o, n); return; }
    if (o.tumbado) { o.tumbado = false; o.nodo.quaternion.copy(o.q0); }
    w.set(n.x, n.y, n.z).add(o.desfase);
    if (o.nodo.parent) { o.nodo.parent.updateWorldMatrix(true, false); o.nodo.parent.worldToLocal(w); }
    o.nodo.position.copy(w);
    const enMano = N.mano?.id === o.id || N.mano?.con === o.id, dt = N.t - temblor.t;
    const tiembla = enMano && (N.mano.aviso || N.mano.negado || dt < 0.5);
    // tiembla en ráfagas mientras siga rota la condición: medio segundo sí, uno no
    const fase = tiembla ? (N.mano.aviso ? dt % 1.5 : dt) : 9;
    // inclinación de carga (el peso se ve): contra el arranque y el frenado; con «reducir movimiento» no se pinta
    const lad = enMano && !movimientoReducido() ? n.ladeo : null;
    if (n.rosca || o.girado) { o.nodo.rotation.y = o.giroY0 - n.rosca * Math.PI / 180; o.girado = !!n.rosca; }      // apretar: como reloj, visto desde arriba
    o.nodo.rotation.x = o.giroX0 + (lad ? lad.x : 0);
    o.nodo.rotation.z = o.giro0 + (lad ? lad.z : 0) + (fase < 0.5 ? Math.sin(fase * 70) * 0.07 * temblor.fuerza * (1 - fase / 0.5) : 0);
  }
  // acostado, o en camino: gira sobre su base hacia su rumbo, y su eje queda a medio grueso de la mesa
  function tumbarNodo(o, n) {
    const a = n.tumbo.k * Math.PI / 2, u = n.tumbo.rumbo;
    qT.setFromAxisAngle(ejeT.set(-Math.sin(u), 0, -Math.cos(u)), a);                    // lleva +y hacia (cos u, 0, −sin u)
    w.copy(o.desfase).applyQuaternion(qT); w.x += n.x; w.y += n.y + grueso(n) * Math.sin(a); w.z += n.z;
    if (o.nodo.parent) { o.nodo.parent.updateWorldMatrix(true, false); o.nodo.parent.worldToLocal(w); o.nodo.parent.getWorldQuaternion(qP); } else qP.identity();
    o.nodo.position.copy(w); o.tumbado = true;
    o.nodo.quaternion.copy(qP).invert().multiply(qT).multiply(qP).multiply(o.q0);
  }
  function cuadro(dt) {
    const movio = N.paso(dt), dicho = ESP.dicho;
    // algo sigue en la mano y no hay un dedo: al segundo y medio se avisa (ESPERA_S, maitl-dedo.js), una vez por espera, y nunca se suelta (28 dic)
    if (ESP.paso(performance.now() / 1000, N.mano?.id ?? null, !!g)) { vibrar(10); alEsperar?.(N.mano.id); } else if (dicho && !ESP.dicho) alEsperar?.(null);
    for (const o of OBJ.values()) { const n = N.objeto(o.id); if (n.estado === "encajado") { o.sucio = false; continue; } const vivo = n.estado !== "quieto" || !!n.asienta || (n.tumbo.k > 0) !== o.tumbado; if (vivo || o.sucio || n.llevado) { n.llevado = false; colocarNodo(o); o.sucio = vivo; } }
    const luz = pintarAyudas(dt); pintarControles();
    return movio || !!N.mano || luz === true;
  }
  const M = {
    // la página acaba de mover una superficie (el platillo): lo que tiene encima va con ella en este mismo cuadro, antes de dibujar
    acompanar() { const si = N.acompanar(); for (const o of OBJ.values()) { const n = N.objeto(o.id); if (n.llevado) { n.llevado = false; colocarNodo(o); } } return si; },
    nucleo: N, cuadro, objetoEn, pantallaDe, rayo,
    // el punto del plano de trabajo (a la altura de la mano) que queda bajo ese punto de la ventana: [x, z] o null
    enPlano(x, y) { const q = rayo(x, y), h = N.mano ? N.mano.meta : mesa.y, t = (h - q.o[1]) / q.d[1]; return q.d[1] < -0.02 && t > 0 ? [q.o[0] + q.d[0] * t, q.o[2] + q.d[2] * t] : null; },
    sostiene: () => N.mano?.id ?? null, herramienta: () => (N.mano ? N.mano.con || (N.objeto(N.mano.id).herramienta ? N.mano.id : null) : null),
    puntoMano: () => { const p = N.puntoMano(); return p ? { ...p, rodea: N.mano.rodea, aviso: N.mano.aviso } : null; }, apretar: () => { const r = N.apretar(); cambio(); return r; }, abrir: () => { const r = N.abrir(); cambio(); return r; },
    // para kit/camara.js: este dedo es de la mano (hay algo en ella o cayó sobre uno de sus objetos)
    atiende: (ev) => !!g || (activo() && (!!N.mano || !!tocado(ev) || !!fijoEn(ev.clientX, ev.clientY))),
    fijoEn, control: () => N.control?.id ?? null, soltarControl: (motivo) => { const r = N.soltarControl(motivo); if (g?.tipo === "control") g.tipo = "nada"; cambio(); return r; },
    ocupada: () => !!N.mano || !!g,
    gesto: () => g?.tipo ?? null,
    tomar: (id, por) => { const r = N.tomar(id, por); cambio(); return r; },
    llevar: (x, z) => { const r = N.llevar(x, z); cambio(); return r; },
    altura: (h) => { const r = N.altura(h); cambio(); return r; },
    soltar: () => { const r = N.soltar(); cambio(); return r; },
    cancelar(donde, por) { cerrarGesto(); ultimo = null; temblor.t = -9; const con = N.mano?.con, id = N.cancelar(donde, por); if (id) OBJ.get(id).sucio = true; if (con) OBJ.get(con).sucio = true; cambio(); return id; },
    cerrarGesto, enroscar: (id, grados) => { const r = N.enroscar(id, grados); cambio(); return r; },
    encajar(id) { if (N.mano?.id === id) { cerrarGesto(); ultimo = null; temblor.t = -9; } const r = N.encajar(id); cambio(); return r; },
    // la página movió el nodo por su cuenta (una animación, un reinicio): la mano lo vuelve a medir donde quedó
    // Con tacto.json hay que decir por qué: { motivo: "reinicio" | "rescate" }; sin motivo queda como teletransporte
    sincronizar(id, por) {
      const o = OBJ.get(id); if (!o || N.mano?.id === id || N.mano?.con === id) return false;
      if (o.tumbado) {                                 // estaba acostado: se mide de pie. Si la página no lo movió, donde estaba su base
        const n = N.objeto(id), p = o.nodo.position.clone(); tumbarNodo(o, n); const igual = p.distanceTo(o.nodo.position) < 1e-6;
        o.tumbado = false; o.nodo.quaternion.copy(o.q0);
        if (igual) { w.set(n.x, n.y, n.z).add(o.desfase); if (o.nodo.parent) o.nodo.parent.worldToLocal(w); o.nodo.position.copy(w); } else o.nodo.position.copy(p);
      }
      o.nodo.rotation.z = o.giro0; o.nodo.rotation.x = o.giroX0; Object.assign(o, medir(o));
      const ap = N.apoyo(o.x, o.z);
      N.colocar(id, { x: limitar(o.x, limites.x[0], limites.x[1]), y: Math.max(o.y, mesa.y), z: limitar(o.z, limites.z[0], limites.z[1]), sobre: Math.abs(o.y - ap.y) < 0.003 ? (ap.sup ? ap.sup.id : "mesa") : null }, por);
      // quedó dentro o encima de algo que lo recibe (`recibe` en tacto.json): ahí está apoyado
      const n = N.objeto(id), s = n.sobre === null && o.forma ? N.soporte(id) : null;
      if (s?.sup?.solido && Math.abs(s.y - n.y) < 0.003 && N.valida(n, s.sup)) { n.sobre = s.sup.id; n.y = n.py = s.y; }
      cambio(); return true;
    },
    pantalla: (id) => (OBJ.has(id) ? pantallaDe(centro(id)) : null),
    estado: () => ({ ...N.estado(), gesto: g?.tipo ?? null, flecha: !flecha.hidden, perilla: perilla.isConnected && !!N.mano, boton: !boton.hidden,
      aros: Object.fromEntries([...AROS].filter(([, a]) => a.estado).map(([id, a]) => [id, a.estado])), sombra: sombra.visible ? sombra.position.toArray() : null }),
    elementos: { flecha, perilla, riel, boton },
    quitar() {
      for (const [t, f] of EVS) removeEventListener(t, f, true);
      lienzo.removeEventListener("contextmenu", menu); document.removeEventListener("visibilitychange", alOcultar); boton.removeEventListener("click", alSoltarBoton);
      perilla.remove(); flecha.remove(); if (propio) boton.remove(); ayudas.removeFromParent();
    },
  };
  camaraKit?.conMano?.(M);
  // la misma regla para la cámara: con formas declaradas no entra en los sólidos ni baja de la mesa
  if ([...OBJ.values()].some((o) => o.forma) || (() => { try { return (obstaculos() || []).length > 0; } catch { return false; } })()) camaraKit?.conSolidos?.(() => N.solidos(), mesa.y);
  return M;
}
