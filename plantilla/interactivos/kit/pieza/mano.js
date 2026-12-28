// Molde · la mano que se ve: lo que la pieza deja cargar, con la mano 3D del kit (kit/manos.js) en la postura que dice Maitl (kit/maitl.js).
// Es opcional: sin "mano" en los datos no carga ni cambia nada.  motores: [conTlahcuilo(…), conMano(tacto), …]
//
// Tocar algo lo toma; un dedo, en cualquier parte del dibujo, lo mueve; la flecha pegada a él lo sube y lo baja; dos dedos acercan la vista.
// Se queda en la mano hasta tocar «Soltar» (decisión de Gato, 26 dic): ni levantar el dedo, ni dos toques, ni apoyarlo en algo lo sueltan.
//
//   "mano": { "objetos": { "aluminio": { "nodo": "cilindro_aluminio", "nombre": "el aluminio" } },      peso, forma, agarres y casa: en tacto.json
//             "superficies": [{ "id": "platillo", "nodo": "balanza_platillo", "sube": 0.003, "radio": 0.05, "pesa": "masa_g" }],      dónde se deja; o "en": [x, y, z]
//                                                     «pesa»: la variable que recibe los gramos de lo que quedó encima (así lo siente Ollin)
//             "altura": 0.2,                          a qué altura se lleva, en metros · "limites": { "x": [a, b], "z": [a, b], "yMax": 0.4 }
//             "ve": [{ "de": [x, y, z], "a": [x, y, z], "radio": 0.01, "lee": true }],      lo que se lee: si la mano lo tapa, se hace transparente.
//                                                     También { "nodo": "x_aguja", "radio": 0.01 }, que se mueve con el modelo
//             "dice": { "ocupado": "Ahí ya hay algo." },      qué se avisa si no se puede (los motivos de kit/maitl-nucleo.js)
//             "modelo": "solida" }                    otra mano registrada; sin él, la holograma. ?mano=<id> manda en las pruebas
//             "modelo": "personaje"                   la de los personajes, en azul: sale SOLO donde la pieza la pide así (Gato, 27 dic). Ahí Ajustes deja cambiarla por la holograma
// La de los personajes (kit/pieza/mano-personaje.js) solo aclara lo que estorba: lo que se lee («ve»), su lugar, lo que lleva y lo que queda bajo el dedo.
// Se aclara completa si el paso es de leer («lee») o si tapa casi todo.
// Un paso puede decir "toma": ["aluminio"] (solo eso se toma; [] nada) y "ve": […] en lugar del general. Con "lleva" (kit/pieza/lleva.js) y sin
// «toma», solo se toma lo que se lleva.
// Otra mano, sin tocar el catálogo:  conMano(tacto, { manos: { personaje: { url, aspecto, posturas, … } }, vestir })      (docs/manos.md)
//
// Agrega al estado: «mano_lleva» (el objeto, o "nada") y «<objeto>_en» ("mano", "aire", "mesa" o la superficie donde quedó).
// Avisa: mano_toma, mano_pone y mano_cae, con su fuerza. Suenan si están en "momentos"; no llevan «vibra»: Maitl ya vibra.
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { alCambiar, leer as leerAjuste } from "../ajustes.js";
import { proteger } from "../aviso-error.js";
import { crearMano } from "../maitl.js";
import { crearManos, manoElegida, registrarMano, seguirMaitl } from "../manos.js";
import { leerTacto } from "../tacto.js";
import { crearManoPersonaje, MANO_PERSONAJE } from "./mano-personaje.js";

const REPOSO_MS = 8000, GOLPE = 1.5, PASO_M = 0.01, CUADRO_S = 1 / 60, RADIO_M = 0.02;      // quieta en la mano ese rato, ya no se dibuja · m/s que ya son fuerza 1 · lo que avanza una flecha del teclado · un cuadro
const CSS = `
.pz-mano { position: absolute; inset: 0; pointer-events: none; --papel: #f4f8ff; --anil: #1b2942; }
/* «Soltar»: de vidrio mientras se lleva algo; azul, sobre su lugar. El único azul a la vista: con algo en la mano, los demás botones van oscuros */
.pz-mano-suelta { background: linear-gradient(rgb(255 255 255 / .2), rgb(255 255 255 / .03) 52%, rgb(255 255 255 / .09)), rgb(44 62 96 / .72) !important; color: #fff !important; box-shadow: inset 0 0 0 1.5px rgb(206 224 255 / .62), inset 0 1.5px 0 1px rgb(255 255 255 / .3), 0 6px 20px rgb(4 9 20 / .34); -webkit-backdrop-filter: blur(14px) saturate(1.5); backdrop-filter: blur(14px) saturate(1.5); transition: background-color .22s ease-out, box-shadow .22s ease-out; }
.pz-mano-suelta[data-lista] { background: var(--acento, #2f4bff) !important; box-shadow: inset 0 0 0 1.5px rgb(255 255 255 / .28), 0 6px 20px rgb(4 9 20 / .34); }
#app[data-lleva-algo] :is(#sigue, #sigue2, #opciones button) { background: var(--pz-boton2, #1b2942); }
@media (prefers-reduced-motion: reduce) { .pz-mano-suelta { transition: none; } }
html[data-movimiento-reducido="si"] .pz-mano-suelta { transition: none; }
html[data-alto-contraste="si"] .pz-mano-suelta:not([data-lista]) { background: #101b2e !important; }
@media (prefers-reduced-transparency: reduce), (prefers-contrast: more) { .pz-mano-suelta:not([data-lista]) { background: #101b2e !important; } }
.pz-mano-suelta[data-vacia] { visibility: hidden; }
.pz-mano > .pz-mano-suelta { position: absolute; left: 50%; bottom: calc(env(safe-area-inset-bottom) + 18px); transform: translateX(-50%); min-height: 56px; padding: 0 28px; border: 0; border-radius: 18px; font: 700 18px/1.15 Inter, system-ui, sans-serif; pointer-events: auto; }
.pz-mano-toma { position: absolute; left: 20px; bottom: 96px; min-height: 48px; padding: 0 18px; border: 0; border-radius: 16px; background: #1b2942; color: #f4f8ff; font: 700 17px/1.2 Inter, system-ui, sans-serif; opacity: 0; }
.pz-mano-toma:focus-visible { opacity: 1; outline: 3px solid #7fe3ff; outline-offset: 2px; }
`;

/** @param {any} datosTacto tacto.json @param {{ manos?: Record<string, any>, vestir?: any }} [o] manos: modelos de mano que se registran aquí · vestir: el material de cada malla (kit/manos.js) */
export const conMano = (datosTacto, { manos = {}, vestir = null } = {}) => (/** @type {any} */ P) => {
  const D = P.datos.mano; if (!D) return null;
  const T = leerTacto(datosTacto), IDS = Object.keys(D.objetos || {}), problemas = /** @type {string[]} */ ([]);
  registrarMano("personaje", MANO_PERSONAJE); for (const [id, m] of Object.entries(manos)) registrarMano(id, m);
  const pedida = new URLSearchParams(location.search).get("mano"), elegida = manoElegida(), elige = pedida !== elegida && D.modelo === "personaje", fija = pedida === elegida ? elegida : elige ? null : D.modelo || "holograma", cual = () => fija || leerAjuste("mano");
  let modelo = cual(); if (elige) document.documentElement.dataset.manos = "elige";      // Ajustes enseña el renglón «Mano» solo donde cambia algo
  const TL = () => P.motores.Tlahcuilo, paso = () => P.motores.Tlamatini?.v || {}, nodo = (/** @type {string} */ n) => TL().TLA.nodos[n], v3 = new THREE.Vector3();
  // la cámara es de Tlahcuilo: Maitl mira con una copia. Su «zoom» dice cuánto mide de verdad un pixel, porque el molde encuadra en un hueco de la pantalla
  const ojos = new THREE.PerspectiveCamera(), sinGirar = { target: new THREE.Vector3(), dispatchEvent() {} };
  const mirar = () => { const c = TL().camara; ojos.copy(c, false); ojos.zoom = c.projectionMatrix.elements[5] * Math.tan(c.fov * Math.PI / 360); };
  /** @type {any} */ let M = null, MANO = null, YO = null, seguir = null, lienzo = null, suelta = null, listo = null, par = null;
  let abierta = false, reposo = 0, antes = "", lleva = "", cuadros = 0, ensayada = false;
  const donde = new THREE.Vector3();      // dónde estaba lo que lleva, en el cuadro anterior
  const CASA = /** @type {Record<string, any>} */ ({}), dedos = new Map(), TECLAS = /** @type {HTMLButtonElement[]} */ ([]);
  const toma = (/** @type {string} */ id) => { const p = paso(); return p.toma ? p.toma.includes(id) : !p.lleva || p.lleva.que === id; };
  const fuerza = (/** @type {number} */ v) => Math.min(1, Math.max(0.1, (v || 0) / GOLPE)), avisar = (/** @type {string} */ que, /** @type {any} */ o, f = 0.3) => P.momento({ que, donde: o.id, fuerza: f }), explica = (/** @type {any} */ _o, /** @type {string} */ m) => { if (D.dice?.[m]) P.decir(D.dice[m]); };
  const superficies = () => (D.superficies || []).map((/** @type {any} */ s) => { if (s.nodo) nodo(s.nodo).getWorldPosition(v3); else v3.fromArray(s.en); return { ...s, x: v3.x, y: v3.y + (s.sube || 0), z: v3.z, tol: s.tol ?? 0.012 }; });
  const loQueSeLee = () => (paso().ve || D.ve || []).map((/** @type {any} */ q) => (q.nodo ? { ...q, ...nodo(q.nodo).getWorldPosition(v3) } : q));

  /** cada cosa en su casa de tacto.json: el centro de su base queda en ese punto */
  function aCasa(/** @type {string} */ id) {
    const n = nodo(D.objetos[id].nodo); if (CASA[id]) { n.position.copy(CASA[id].p); n.quaternion.copy(CASA[id].q); return; }
    n.updateWorldMatrix(true, true); const c = new THREE.Box3().setFromObject(n), [x, y, z] = T.objetos[id].casa, p = n.getWorldPosition(new THREE.Vector3());
    p.x += x - (c.min.x + c.max.x) / 2; p.y += y - c.min.y; p.z += z - (c.min.z + c.max.z) / 2; n.position.copy(n.parent ? n.parent.worldToLocal(p) : p); CASA[id] = { p: n.position.clone(), q: n.quaternion.clone() };
  }
  function pesar() { for (const s of D.superficies || []) if (s.pesa) { const g = IDS.reduce((a, id) => { const o = M.nucleo.objeto(id); return a + (o.estado === "quieto" && o.sobre === s.id ? T.objetos[id].masa_g ?? D.objetos[id].masa_g : 0); }, 0); if (P.E[s.pesa] !== g) P.poner(s.pesa, g); } }
  function soltar() { if (!M?.sostiene()) return; abierta = true; try { M.soltar(); } finally { abierta = false; } }

  function armar() {
    for (const id of IDS) { if (!T.objetos[id]) problemas.push(`«${id}» no está en tacto.json`); if (!nodo(D.objetos[id].nodo)) problemas.push(`el modelo no tiene «${D.objetos[id].nodo}»`); if ((P.datos.cuerpo?.mueve || []).some((/** @type {any} */ m) => m.nodo === D.objetos[id].nodo)) problemas.push(`«${id}» también está en cuerpo.mueve: lo moverían dos`); }
    for (const q of [...(D.superficies || []), ...(D.ve || [])]) if (q.nodo && !nodo(q.nodo)) problemas.push(`el modelo no tiene «${q.nodo}»`);
    if (problemas.length || !IDS.length) return;
    lienzo = P.$("lienzo").querySelector("canvas"); const caja = document.createElement("div"), mudo = document.createElement("button"), botones = P.$("botones");
    if (!document.getElementById("pz-mano-css")) { const s = document.createElement("style"); s.id = "pz-mano-css"; s.textContent = CSS; document.head.append(s); }
    caja.className = "pz-mano"; P.$("lienzo").after(caja);
    suelta = document.createElement("button"); suelta.type = "button"; suelta.id = "soltar"; suelta.className = "pz-mano-suelta"; suelta.textContent = "Soltar"; suelta.dataset.vacia = ""; if (botones) botones.prepend(suelta); else caja.append(suelta);
    suelta.addEventListener("click", proteger(soltar, "soltar"));
    // con teclado: un botón por cosa, que solo se ve al llegar a él; ya en la mano, las flechas sobre «Soltar» la llevan por la mesa
    for (const id of IDS) { const b = document.createElement("button"); b.type = "button"; b.className = "pz-mano-toma"; b.textContent = `Tomar ${D.objetos[id].nombre || id}`; b.addEventListener("click", () => { if (M.tomar(id)) { pintarBoton(); suelta.focus(); } }); caja.append(b); TECLAS.push(b); }
    suelta.addEventListener("keydown", (/** @type {KeyboardEvent} */ e) => { const d = /** @type {Record<string, number[]>} */ ({ ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] })[e.key], m = M.nucleo.mano; if (!d || !m) return; e.preventDefault(); M.llevar(m.tx + d[0] * PASO_M, m.tz + d[1] * PASO_M); });

    // antes que Maitl: el dedo que mueve no queda tapado por la mano, y con dos se acerca la vista (kit/pieza/lupa.js) sin soltar nada
    const medio = () => { const [a, b] = [...dedos.values()], r = lienzo.getBoundingClientRect(); return { d: Math.max(20, Math.hypot(a.x - b.x, a.y - b.y)), x: (a.x + b.x) / 2 - r.left, y: (a.y + b.y) / 2 - r.top }; };
    addEventListener("pointerdown", (e) => { if (e.target !== lienzo || !M.sostiene()) return; dedos.set(e.pointerId, { x: e.clientX, y: e.clientY }); par = dedos.size === 2 && TL().LUPA ? { ...medio(), de: { ...TL().LUPA.L } } : null; MANO.dedo(e.clientX, e.clientY); }, true);
    addEventListener("pointermove", (e) => { if (!dedos.has(e.pointerId)) return; dedos.set(e.pointerId, { x: e.clientX, y: e.clientY }); if (par && dedos.size === 2) { const m = medio(); TL().LUPA.acerca(par.de.k * m.d / par.d, par.x, par.y, par.de, m.x, m.y); } else MANO.dedo(e.clientX, e.clientY); }, true);
    for (const t of ["pointerup", "pointercancel"]) addEventListener(t, (/** @type {any} */ e) => { dedos.delete(e.pointerId); par = null; if (!dedos.size) MANO.dedo(null); }, true);
    addEventListener("blur", () => { dedos.clear(); par = null; MANO.dedo(null); });

    mirar(); IDS.forEach(aCasa);
    M = crearMano({
      camara: ojos, lienzo, controles: sinGirar, escena: TL().escena, contenedor: caja, boton: mudo, tacto: T, masa: (/** @type {string} */ id) => D.objetos[id].masa_g,
      objetos: IDS.map((id) => ({ id, nodo: nodo(D.objetos[id].nodo) })), superficies, zonas: superficies, plano: () => D.altura ?? 0.12,
      limites: { x: T.mesa?.x || [-0.3, 0.3], z: T.mesa?.z || [-0.2, 0.2], yMax: 0.4, ...D.limites }, cambio: () => { reposo = 0; TL().pedir(); },
      activo: () => !P.enPausa && !TL().viajando, queToca: (/** @type {any} */ e) => { const id = M.objetoEn(e.clientX, e.clientY); return id && toma(id) ? id : null; },
      alTomar: (/** @type {any} */ o) => avisar("mano_toma", o), alPoner: (/** @type {any} */ o, /** @type {any} */ _s, /** @type {any} */ d) => avisar("mano_pone", o, fuerza(d?.rapidez)), alCaer: (/** @type {any} */ o, /** @type {any} */ d) => avisar("mano_cae", o, fuerza(d.rapidez)), alNegar: explica, alAvisar: explica,
    });
    // Maitl también suelta con dos toques; aquí solo con el botón
    const N = M.nucleo, deja = N.soltar; N.soltar = () => (abierta ? deja() : false);
    ponerMano(); if (!fija) alCambiar(proteger(() => { if (modelo === cual()) return; modelo = cual(); ponerMano(); MANO.cargar(); TL().pedir(); }, "cambiar de mano"), "mano");
  }
  /** la mano que se ve; al elegir otra en Ajustes, la nueva toma lo que se llevaba */
  function ponerMano() {
    if (MANO) { TL().escena.remove(MANO.raiz); for (const x of TL().escena.children.filter((/** @type {any} */ q) => q.isPoints && q.renderOrder === 21)) TL().escena.remove(x); } ensayada = false;
    YO = modelo === "personaje" && !vestir ? crearManoPersonaje({ lienzo, camara: () => TL().camara, zonas: !new URLSearchParams(location.search).has("sin_zonas") }) : null;
    MANO = crearManos({ escena: TL().escena, renderer: { domElement: lienzo }, cargador: new GLTFLoader().setMeshoptDecoder(MeshoptDecoder), calidad: TL().CAL.nivel, modelo, vestir: YO ? YO.vestir : vestir, ...(YO ? { particulas: 1 } : {}) });
    if (!YO) { MANO.hayQueVer(loQueSeLee, ojos); seguir = seguirMaitl(MANO, M, ojos); return; }
    seguir = () => YO.seguir(MANO, M, ojos, T.objetos[M.sostiene()]?.forma);
  }
  /** lo que la mano no debe tapar, de lo más importante a lo menos: lo que se lee, a dónde va y lo que lleva */
  function queVer() {
    const id = M.sostiene(), o = id && M.nucleo.objeto(id), f = id && T.objetos[id].forma, l = paso().lleva; if (!o) return [];
    const lugar = superficies().filter((/** @type {any} */ s) => (l ? l.a === s.id : Math.hypot(o.x - s.x, o.z - s.z) < (s.radio || RADIO_M) * 2.5)).map((/** @type {any} */ s) => ({ id: `lugar_${s.id}`, x: s.x, y: s.y, z: s.z, radio: s.radio || RADIO_M, plano: true }));
    return [...loQueSeLee().map((/** @type {any} */ q, /** @type {number} */ k) => ({ id: `ve_${k}`, ...q })), ...lugar.slice(0, 1), f?.alto ? { id: "lleva", fuera: true, de: [o.x, o.y + f.alto * 0.15, o.z], a: [o.x, o.y + f.alto * 0.85, o.z], radio: f.radio || 0.015 } : { id: "lleva", fuera: true, x: o.x, y: o.y + 0.02, z: o.z, radio: 0.02 }];
  }
  /** la mano viaja pegada a lo que lleva: kit/manos.js suaviza su lugar (≈ 40 ms) y, sin esto, los dedos se atrasaban y lo atravesaban (hasta 18 mm al tomarlo) */
  function pegada(/** @type {any} */ o) { if (o && o.id === lleva && MANO.raiz.visible) MANO.raiz.position.add(v3.set(o.x, o.y, o.z).sub(donde)); lleva = o ? o.id : ""; if (o) donde.set(o.x, o.y, o.z); }
  /** la mano y lo que Maitl enseña al tomar algo se dibujan una vez antes, con la pieza quieta: estrenar sus materiales detiene la página y caía justo al tomar.
   * El cuadro bueno se pinta encima ahí mismo: el ensayo nunca llega a la pantalla */
  function ensayar() {
    ensayada = true; YO?.YO.paso(0.001); const E = TL().escena, todo = [...E.children, ...(E.getObjectByName("maitl_ayudas")?.children || [])].filter((/** @type {any} */ x) => !x.visible); for (const x of todo) x.visible = true;
    try { TL().TLA.dibujar(); } finally { for (const x of todo) x.visible = false; TL().TLA.dibujar(); }
  }
  /** el lugar que tiene debajo lo que se lleva, si ahí se puede dejar. Con "lleva" en el paso, solo cuenta el suyo */
  function sobre() {
    const id = M?.sostiene(), o = id && M.nucleo.objeto(id), l = paso().lleva; if (!o) return null;
    return superficies().find((/** @type {any} */ s) => (!l || (l.que === id && l.a === s.id)) && Math.hypot(o.x - s.x, o.z - s.z) < (s.radio || RADIO_M) && (s.varios || !IDS.some((q) => q !== id && M.nucleo.objeto(q).estado === "quieto" && M.nucleo.objeto(q).sobre === s.id))) || null;
  }
  function pintarBoton() {
    const vacia = !M.sostiene(); if (suelta.hidden !== (vacia && !IDS.some(toma))) suelta.hidden = !suelta.hidden;
    if (("vacia" in suelta.dataset) !== vacia) { if (vacia) suelta.dataset.vacia = ""; else delete suelta.dataset.vacia; if (vacia) delete P.$("app").dataset.llevaAlgo; else P.$("app").dataset.llevaAlgo = ""; }
    const lista = !vacia && !!sobre(); if (("lista" in suelta.dataset) !== lista) { if (lista) suelta.dataset.lista = ""; else delete suelta.dataset.lista; }
    TECLAS.forEach((b, k) => { const no = !vacia || !toma(IDS[k]); if (b.hidden !== no) b.hidden = no; });
  }

  return {
    nombre: "mano", soltar, sobre, get preparada() { return ensayada; }, get M() { return M; }, get MANO() { return MANO; }, get YO() { return YO; }, ocupado: () => !!M?.sostiene(), /** dónde está una superficie ahora @param {string} id */ lugar: (id) => superficies().find((/** @type {any} */ s) => s.id === id) || null,
    conectar() { if (TL()) listo = TL().listo.then(armar); else problemas.push("hace falta el dibujo (Tlahcuilo)"); }, get listo() { return listo; },
    abre() { if (MANO) setTimeout(() => MANO.cargar(), 800); },      // después del arranque: no pesa en él
    estado() {
      const s = /** @type {Record<string, any>} */ ({ mano_lleva: M?.sostiene() || "nada" });
      for (const id of IDS) { const o = M?.nucleo.objeto(id); s[`${id}_en`] = !o || o.estado === "quieto" ? o?.encaje?.id || o?.sobre || "mesa" : o.estado === "mano" ? "mano" : "aire"; }
      return s;
    },
    paso(/** @type {number} */ ms) {
      if (!M) return; mirar();
      const m = M.nucleo.mano; if (m) m.pone = false;                  // apoyarlo en algo no lo suelta
      // al tomar y al soltar el tiempo arranca de a poco: venía de un reposo, y ese primer cuadro lo subía 5 cm de golpe
      cuadros = (m ? m.id : "") === lleva ? cuadros + 1 : 1;
      const dt = Math.min(0.1, ms / 1000, CUADRO_S * cuadros), movio = M.cuadro(dt), o = m && M.nucleo.objeto(m.id), va = o ? `${o.x.toFixed(5)} ${o.y.toFixed(5)} ${o.z.toFixed(5)}` : ""; pintarBoton(); pesar();
      reposo = (o ? va !== antes || M.gesto() : movio) || TL().moviendo ? 0 : reposo + ms; antes = va;
      pegada(o); if (o && reposo > REPOSO_MS) return;
      if (!ensayada && !o && MANO.lista && !MANO.visible && reposo > 300) ensayar();
      seguir(); const cambio = MANO.paso(dt); if (YO && (MANO.visible || M.sostiene())) YO.paso(dt, MANO, queVer(), !!paso().lee);
      if (cambio || movio) TL().pedir();
    },
    /** el platillo ya se movió en este cuadro: lo que tiene encima va con él antes de que Tlahcuilo dibuje */
    dibujar() { if (M?.acompanar()) TL().pedir(); },
    alPaso() { M?.cerrarGesto(); if (M) pintarBoton(); },                                    // la cámara viaja: el dedo ya no arrastra, lo tomado sigue en la mano. «Soltar» sale o se va antes de que Tlahcuilo mida el hueco
    pausa(/** @type {boolean} */ si) { if (si) { M?.cerrarGesto(); dedos.clear(); par = null; } },
    reinicio() {
      if (!M) return; const con = M.sostiene();
      if (con) { const [x, y, z] = T.objetos[con].casa; M.cancelar({ x, y, z, sobre: "mesa" }, { motivo: "reinicio" }); }
      for (const id of IDS) if (id !== con) { aCasa(id); M.sincronizar(id, { motivo: "reinicio" }); }
      TL().pedir();
    },
    /** dónde quedó cada cosa: sobre qué, y a qué distancia de su centro, porque un platillo se mueve */
    guarda() { if (!M) return undefined; const L = superficies(); return Object.fromEntries(IDS.map((id) => { const o = M.nucleo.objeto(id), s = L.find((/** @type {any} */ x) => x.id === o.sobre); return [id, { sobre: s?.id || null, en: [o.x - (s?.x || 0), s ? 0 : o.y, o.z - (s?.z || 0)] }]; })); },
    recuerda(/** @type {any} */ q) {
      if (!M) return; const L = superficies();
      for (const id of IDS) {      // desde su casa, donde ya se sabe cómo queda parado, hasta su lugar
        const g = q[id], s = L.find((/** @type {any} */ x) => x.id === g?.sobre); if (!g || (g.sobre && !s)) continue;
        aCasa(id); M.sincronizar(id, { motivo: "reinicio" }); const o = M.nucleo.objeto(id), n = nodo(D.objetos[id].nodo), p = n.getWorldPosition(new THREE.Vector3());
        p.x += (s?.x || 0) + g.en[0] - o.x; p.y += (s?.y || 0) + g.en[1] - o.y; p.z += (s?.z || 0) + g.en[2] - o.z; n.position.copy(n.parent ? n.parent.worldToLocal(p) : p); M.sincronizar(id, { motivo: "reinicio" });
      }
      TL().pedir();
    },
    revisar: () => [...problemas, ...(MANO && MANO.modelo() !== modelo ? [`la mano «${modelo}» no está registrada o no cargó`] : [])].map((x) => `mano: ${x}`),
  };
};
