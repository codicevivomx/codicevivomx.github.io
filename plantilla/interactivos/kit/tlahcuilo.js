// Tlahcuilo · el motor que pinta (docs/tlahcuilo.md). Etapa 1 (21 dic 2026): niveles ligera y alta, carga escalonada y
// calidad automática que baja sin perder estado. Deluxe (pasada de tinta, cono de luz) es la etapa 2.
//
// La regla: los niveles cambian lo que se VE, nunca lo que se HACE. Por eso la pieza trabaja siempre sobre el mismo
// ESQUELETO (los nodos con nombre y sus pivotes, que vienen del manifiesto) y Tlahcuilo solo cuelga y descuelga de cada
// nodo las mallas y los materiales del nivel. El estado de la práctica vive en la página, en Ollin y en Maitl: mover un
// nodo del esqueleto mueve lo que tenga colgado, sea del nivel que sea.
//
//   import manifiesto from "./niveles.json" with { type: "json" };
//   const T = crearTlahcuilo({ manifiesto, renderer, escena, camara, calidad: CAL, leer: (datos) => Promise<raíz del .glb>,
//     ocupado: () => hayDedoEnPantalla, grosor: (malla, nodo) => metros, cuerpoDe, sinJuntar,
//     alArmar(V), alVestir(V), alCambiar(nivel, V) });
//   T.raiz · T.nodos["micro_base"]            el esqueleto: existe desde el primer momento, antes de que baje nada
//   await T.empezar()                          baja y viste el primer nivel (ligera); después sube solo hasta el techo
//   T.cuadro(t)                                en cada cuadro: cambios pendientes y la transición (true = hay que dibujar)
//   T.poner("ligera" | "alta", razón)          cambia de nivel sin recargar (lo llama la calidad automática)
//   T.elegir("auto" | "ligera" | "alta")      el selector visible de la pieza
//   T.tinta("#3A2716")                         la tinta del contorno, en vivo
//
// El manifiesto (un solo archivo por pieza) dice qué baja cada nivel: cambiar un paquete por otro es cambiar su renglón.
import * as THREE from "three";
import { materialNPR, contornoTinta, juntar, materiales, soltarPerfil } from "./npr.js";
import { contornosChicos } from "./calidad.js";
import { movimientoReducido, poner as ponerAjuste } from "./ajustes.js";
import { crearTinta, conoDeLuz } from "./tinta.js";

// La tinta del contorno (decisión de Gato, 20 dic): el sepia del códice, no negra. CAMBIARLA ES ESTA LÍNEA.
export const TINTA = "#3A2716";

// Cómo pinta cada nivel (docs/tlahcuilo.md §2 y §3). La geometría de cada uno la dice el manifiesto de la pieza.
export const PINTURAS = {
  ligera: { bandas: true, facetado: false, grano: false },      // cromo en bandas del modelo (sin ellas salía en manchas), sin papel ni moleteado
  // 22 dic: alta sin facetado. Sus franjas moleteadas son solo material (sin relieve): con la normal por cara, el cromo
  // salía en parches de rayitas justo donde va el moleteado. El facetado queda para deluxe, que sí trae el relieve.
  alta: { bandas: true, facetado: false, grano: true },         // cromo en bandas del modelo, papel limpio
  // deluxe: lo de alta y además la tinta se dibuja en pantalla (kit/tinta.js: silueta gruesa, aristas finas, pulso) y la luz hace cono
  deluxe: { bandas: true, facetado: true, grano: true, tintaPantalla: true },
};
export const NIVELES_T = ["ligera", "alta", "deluxe"];
// Subida sola a deluxe (§4): el equipo debe pasar el filtro y, ya en alta, sobrarle tiempo en cada cuadro 2 s seguidos.
// En deluxe, si la mediana de 2 s no llega a 50 cuadros por segundo, baja a alta y recuerda el techo.
const SOBRA_MS = 18.5, SOBRA_SEGUIDOS_MS = 2000, DELUXE_MS = 20, PAUSA_MS = 250;
const TRANSICION_MS = 300, TECHO_DIAS = 7, CLAVE_TECHO = "cv-tlahcuilo-techo", TOLERANCIA = 1e-4;

/** @typedef {{ n: string, p: string | null, t?: number[], r?: number[], s?: number[] }} NodoEsqueleto */
/** @typedef {{ archivo: string, pintura?: string, faltan?: string[], provisional?: boolean }} Paquete */
/** @typedef {{ nodo: string, y?: number, radio: number }} PuntoLuz */
/** @typedef {{ esqueleto: { de: string, nodos: NodoEsqueleto[] }, niveles: Record<string, Paquete>, luz?: { de: PuntoLuz, a: PuntoLuz } }} Manifiesto */

/** Arma el esqueleto del manifiesto: un nodo vacío por cada nombre, con su pivote y su padre. */
export function armarEsqueleto(/** @type {Manifiesto} */ manifiesto) {
  const raiz = new THREE.Group(); raiz.name = "cv_esqueleto";
  /** @type {Record<string, any>} */
  const nodos = {};
  for (const d of manifiesto.esqueleto.nodos) {
    const o = new THREE.Group(); o.name = d.n;
    if (d.t) o.position.fromArray(d.t);
    if (d.r) o.quaternion.fromArray(d.r);
    if (d.s) o.scale.fromArray(d.s);
    nodos[d.n] = o;
  }
  for (const d of manifiesto.esqueleto.nodos) {
    const padre = d.p == null ? raiz : nodos[d.p];
    if (!padre) throw new Error(`tlahcuilo: el nodo «${d.n}» cuelga de «${d.p}», que no está en el esqueleto`);
    padre.add(nodos[d.n]);
  }
  return { raiz, nodos };
}

/**
 * @param {{ manifiesto: Manifiesto, renderer: any, escena: any, camara: any, calidad: any, leer: (datos: ArrayBuffer) => Promise<any>,
 *   base?: string, previo?: Record<string, Promise<ArrayBuffer>>, ocupado?: () => boolean, grosor?: (malla: any, nodo: string) => number, calca?: (malla: any, nodo: string) => boolean,
 *   cuerpoDe?: (malla: any) => any, sinJuntar?: (malla: any) => boolean, juntar?: boolean,
 *   alArmar?: (V: any) => void, alVestir?: (V: any) => void, alCambiar?: (nivel: string, V: any, antes: string | null) => void,
 *   traer?: (url: string) => Promise<ArrayBuffer>, nav?: any, almacen?: any, ahora?: () => number }} op
 */
export function crearTlahcuilo(op) {
  const { manifiesto, renderer, escena, camara, calidad } = op;
  const nav = op.nav ?? globalThis.navigator ?? {}, almacen = op.almacen ?? globalThis.localStorage, ahora = op.ahora ?? (() => performance.now());
  const traer = op.traer ?? ((url) => fetch(url).then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error(`${url}: ${r.status}`)))));
  const { raiz, nodos } = armarEsqueleto(manifiesto);
  escena.add(raiz);
  const tinta = { value: new THREE.Color(TINTA) };
  /** @type {Record<string, any>} los niveles ya vestidos */
  const vestidos = {};
  /** @type {Record<string, Promise<any>>} */
  const enCamino = {};
  let transicion = null, pendiente = null, soltado = false, pedido = /** @type {string | null} */ (null);
  const idx = (/** @type {string | null} */ n) => NIVELES_T.indexOf(n || "ligera");
  const hayDeluxe = !!manifiesto.niveles.deluxe;
  // lo que dice el equipo: la detección lo puso en alta, tiene memoria y no pidió ahorrar datos
  const equipoDeluxe = () => { const d = calidad?.deteccion; return hayDeluxe && d?.nivel === "alta" && (d.mem == null || d.mem >= 4) && !nav.connection?.saveData; };
  let sobraMedido = false, bajoDeDeluxe = false;

  const T = {
    raiz, nodos, manifiesto, nivel: /** @type {string | null} */ (null), vestidos,
    /** @type {{ t: number, que: string, nivel?: string, razon?: string, ms?: number }[]} */
    historia: [],
    eleccion: "auto",
    empezar, poner, elegir, cuadro, faltan, techo, soltar, contextoPerdido, contextoDevuelto, dibujar, luz,
    /** coloca el cono de luz de deluxe según el estado de la luz (lo hace solo T.dibujar; la hoja dibuja con sus cámaras) */
    cono() { if (vestidos.deluxe?.cono) ponerCono(vestidos.deluxe); },
    /** la pasada de tinta para otro renderer (la hoja comparativa dibuja con los suyos) */
    pintorDe: (/** @type {any} */ r, /** @type {any} */ mas = {}) => crearTinta(r, { tinta, pulso: !movimientoReducido(), ...mas }),
    tinta(hex) { if (hex) tinta.value.set(hex); return "#" + tinta.value.getHexString(); },
    get cambiando() { return !!transicion || !!pendiente; },
    /** el nivel al que la pieza quiere llegar: lo que diga la calidad (media = alta a menos resolución), hasta el techo */
    meta() {
      if (T.eleccion === "deluxe" && hayDeluxe) return "deluxe";                    // elegido a mano
      let q = calidad?.nivel === "ligera" ? "ligera" : "alta";
      if (q === "alta" && T.eleccion === "auto" && !calidad?.forzada && equipoDeluxe() && sobraMedido && !bajoDeDeluxe) q = "deluxe";
      const tc = techo();
      return tc && idx(tc) < idx(q) && !calidad?.forzada ? tc : q;
    },
  };
  const lejos = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) > TOLERANCIA, Q = new THREE.Quaternion();
  const anota = (que, mas = {}) => T.historia.push({ t: Math.round(ahora()), que, ...mas });

  // ------------------------------------------------------------ el techo del aparato (se recuerda unos días)
  function techo() {
    try {
      const j = JSON.parse(almacen?.getItem(CLAVE_TECHO) || "null");
      if (!j || !NIVELES_T.includes(j.nivel) || Date.now() - j.t > TECHO_DIAS * 864e5) return null;
      return j.nivel;
    } catch { return null; }
  }
  function guardarTecho(nivel) { try { almacen?.setItem(CLAVE_TECHO, JSON.stringify({ nivel, t: Date.now() })); } catch { /* sin almacén: no se recuerda */ } }
  function borrarTecho() { try { almacen?.removeItem(CLAVE_TECHO); } catch { /* nada */ } }

  // ------------------------------------------------------------ vestir un nivel
  function faltan(nivel) { return vestidos[nivel]?.faltan ?? manifiesto.niveles[nivel]?.faltan ?? []; }
  const perfilDe = (nivel) => {
    const p = manifiesto.niveles[nivel].pintura || nivel;
    return { id: "tla-" + nivel, ...(PINTURAS[p] || PINTURAS.ligera), tinta, vela: { value: new THREE.Vector2(1, 1) } };
  };
  // Solo este nivel a la vista mientras corre fn (juntar y compilar trabajan con lo visible); después, todo como estaba
  function conSolo(V, fn) {
    const antes = [];
    // V puede estar ya en «vestidos» (al compilar): sin el Set sus perchas se apuntaban dos veces y quedaban a la vista
    for (const W of new Set(Object.values(vestidos).concat(V))) for (const p of W.perchas.values()) { antes.push([p, p.visible]); p.visible = W === V; }
    try { return fn(); } finally { for (const [p, v] of antes) p.visible = v; }
  }
  function percha(V, cuerpo) {
    let p = V.perchas.get(cuerpo);
    if (!p) { p = new THREE.Group(); p.name = "cv_nivel_" + V.nivel; p.userData.cvNivel = V.nivel; p.visible = false; cuerpo.add(p); V.perchas.set(cuerpo, p); }
    return p;
  }
  /** Cuelga del esqueleto lo que trae el paquete: por cada nodo con nombre, sus mallas pasan a la percha de ese nodo. */
  function armar(nivel, paquete) {
    const paq = manifiesto.niveles[nivel];
    const V = { nivel, perfil: perfilDe(nivel), perchas: new Map(), mallas: [], otros: [], faltan: [], difieren: [], sobran: [], juntas: null, listo: false,
      percha: (nombre) => percha(V, nodos[nombre] || raiz), datos: {} };
    paquete.updateMatrixWorld?.(true);
    const delPaquete = new Map();
    paquete.traverse((o) => { if (o.name && nodos[o.name] && !delPaquete.has(o.name)) delPaquete.set(o.name, o); });
    const mover = [];
    for (const d of manifiesto.esqueleto.nodos) {
      const o = delPaquete.get(d.n);
      if (!o) { V.faltan.push(d.n); continue; }
      // contra el reposo del manifiesto, no contra el nodo vivo: la pieza ya pudo haberlo movido
      if (lejos(o.position.toArray(), d.t || [0, 0, 0]) || Math.abs(o.quaternion.dot(Q.fromArray(d.r || [0, 0, 0, 1]))) < 1 - TOLERANCIA || lejos(o.scale.toArray(), d.s || [1, 1, 1])) V.difieren.push(d.n);
      const esperado = d.p == null ? null : d.p, tiene = o.parent && nodos[o.parent.name] ? o.parent.name : null;
      if (esperado !== tiene && !(esperado && !delPaquete.has(esperado))) V.difieren.push(d.n + " (padre)");
      if (o.isMesh) mover.push([d.n, o, true]);                        // el nodo mismo es la malla: va una copia sin su pivote
      for (const h of o.children) if (!(h.name && nodos[h.name])) mover.push([d.n, h, false]);
    }
    paquete.traverse((o) => { if (o.name && /^micro_|^cv_nodo_/.test(o.name) && !nodos[o.name]) V.sobran.push(o.name); });
    for (const [n, o, mismo] of mover) {
      if (mismo) { const c = new THREE.Mesh(o.geometry, o.material); c.name = o.name + "_malla"; c.userData = o.userData; if (o.morphTargetInfluences) { c.morphTargetInfluences = o.morphTargetInfluences.slice(); c.morphTargetDictionary = o.morphTargetDictionary; } percha(V, nodos[n]).add(c); }
      else percha(V, nodos[n]).add(o);
    }
    const declarados = new Set(paq.faltan || []);
    V.faltanSinDeclarar = V.faltan.filter((n) => !declarados.has(n));
    op.alArmar?.(V);                                                   // la pieza puede colgar un respaldo en un nodo que falta
    // materiales y contornos: los decide Tlahcuilo con los extras cv_* del modelo, no la pieza
    for (const p of [...V.perchas.values()]) p.traverse((o) => { if (o.isMesh && !o.userData.cvContorno) V.mallas.push(o); });
    const nodoDe = (o) => { for (let p = o; p; p = p.parent) if (p.name && nodos[p.name] === p) return p.name; return ""; };
    for (const o of V.mallas) {
      o.material = materialNPR(o.material, V.perfil);
      const tipo = o.material.userData.tipo, velo = !!o.material.userData.velo, opaco = o.material.isShaderMaterial && (!o.material.transparent || velo);
      // la tinta: silueta de lo pintado. El moleteado y los grabados van sin tinta (si no, se vuelven una mancha)
      const g = (tipo === "toon" || tipo === "metal" || tipo === "coral") && opaco && !o.material.userData.moleteado ? (op.grosor ? op.grosor(o, nodoDe(o)) : 0.0008) : 0;
      if (g > 0 && !V.perfil.tintaPantalla) {                                     // en deluxe la tinta va en pantalla, sin casco
        // un velo es una hoja delgada y abierta: con el grosor de siempre su casco sale a pedazos en ligera
        const casco = contornoTinta(o, velo ? g * 2 : g, V.perfil);
        // el casco de un velo se dibuja después de él (si no, su negro se trasluce por toda la pieza)
        if (velo && casco) { casco.material.transparent = true; casco.renderOrder = (o.renderOrder || 0) + 1; }
      }
      // deluxe: la tinta sale de la profundidad. Lo que va sin tinta por diseño (grabados planos y lo que la pieza diga con
      // «calca», como la laminilla y sus muestras) se pinta como calca: no escribe profundidad (ver terminar)
      if (V.perfil.tintaPantalla && !o.material.transparent && (tipo === "plano" || !!op.calca?.(o, nodoDe(o)))) o.userData.cvCalca = true;
    }
    op.alVestir?.(V);
    return V;
  }
  // Menos llamadas de dibujo: las mallas de cada cuerpo se funden en una (kit/npr.js). De un jalón al arrancar; cuerpo por
  // cuerpo, en cuadros sin dedo, cuando el nivel se prepara mientras el alumno ya trabaja (no detiene el dibujo).
  const cuerpoDe = (o) => op.cuerpoDe?.(o) || null;
  function recogerJuntas(V) {
    const sueltas = [];
    raiz.traverse((o) => { if (o.userData?.cvJunta && !o.userData.cvNivel) sueltas.push(o); });
    for (const j of sueltas) { j.userData.cvNivel = V.nivel; percha(V, j.parent).add(j); }
  }
  // las calcas pintadas (no planas) no se funden con lo demás de su cuerpo: su material deja de escribir profundidad
  const calcaSuelta = (o) => !!o.userData.cvCalca && o.material?.userData?.tipo !== "plano";
  function juntarTodo(V) {
    if (op.juntar === false) return;
    const r = conSolo(V, () => juntar(raiz, { cuerpoDe, sinJuntar: (o) => calcaSuelta(o) || !!op.sinJuntar?.(o) }));
    recogerJuntas(V); V.juntas = r;
  }
  async function juntarPorPartes(V, vivo) {
    if (op.juntar === false) return;
    const cuerpos = [...new Set(V.mallas.map((o) => cuerpoDe(o) || raiz))], total = { antes: 0, despues: 0, ms: 0 };
    for (const c of cuerpos) {
      await cuadroLibre(vivo);
      if (!vivo()) return;
      const r = conSolo(V, () => juntar(raiz, { cuerpoDe, sinJuntar: (o) => (cuerpoDe(o) || raiz) !== c || calcaSuelta(o) || !!op.sinJuntar?.(o) }));
      recogerJuntas(V);
      total.antes += r.antes; total.despues += r.despues; total.ms += r.ms;
    }
    V.juntas = total;
  }
  const cuadroLibre = (vivo = () => true) => new Promise((ok) => {
    const ver = () => { if (!vivo() || !op.ocupado?.()) ok(undefined); else requestAnimationFrame(ver); };
    requestAnimationFrame(ver);
  });
  function terminar(V) {
    // lo que no lleva vela (grabados planos, LED, sprites): entra y sale a media transición
    V.otros = [];
    for (const p of V.perchas.values()) p.traverse((o) => { if (o.isMesh && o.material.visible !== false && !o.material.uniforms?.uVela) V.otros.push(o); });
    // calcas de deluxe (y las juntas de grabados planos): sin profundidad y al final, de atrás hacia adelante; así la
    // pasada de tinta no las ve y no emborrona letras ni rodea cada célula de la muestra
    if (V.perfil.tintaPantalla) for (const p of V.perchas.values()) p.traverse((o) => {
      if (o.isMesh && (o.userData.cvCalca || (o.userData.cvJunta && o.material.isMeshBasicMaterial)) && !o.material.transparent) { o.material.transparent = true; o.material.depthWrite = false; o.material.needsUpdate = true; }
    });
    V.led = null;
    for (const o of V.mallas) if (o.material.userData?.tipo === "led") V.led = o.material;
    contornosChicos(raiz, calidad?.p?.contornoMin ?? 0);
    // el cono de luz (deluxe): del foco de la base al condensador, según el manifiesto; entra con lo que no lleva vela
    const L = manifiesto.luz;
    if (V.perfil.tintaPantalla && L && nodos[L.de?.nodo] && nodos[L.a?.nodo]) { V.cono = conoDeLuz(V.led?.userData.hex || "EEF4FF"); percha(V, raiz).add(V.cono); V.otros.push(V.cono); }
    V.listo = true;
    return V;
  }
  function bajarPaquete(nivel) {
    const paq = manifiesto.niveles[nivel];
    if (!paq) return Promise.reject(new Error(`tlahcuilo: el manifiesto no tiene el nivel «${nivel}»`));
    const t0 = ahora();
    const datos = op.previo?.[nivel] ?? traer((op.base || "") + paq.archivo);
    return datos.then((d) => { anota("bajó", { nivel, ms: Math.round(ahora() - t0), kb: Math.round(d.byteLength / 1024) }); return op.leer(d); });
  }

  // ------------------------------------------------------------ dibujar (la pieza llama a esto en vez de renderer.render)
  /** @type {any} */
  let pintor = null;
  const estadoLuz = { prendida: false, intensidad: 1, abertura: 1 };
  const pA = new THREE.Vector3(), pB = new THREE.Vector3();
  /** El estado real de la luz de la pieza (interruptor, perilla, diafragma): lo usa el cono de deluxe. */
  function luz(prendida, intensidad = 1, abertura = 1) { estadoLuz.prendida = !!prendida; estadoLuz.intensidad = intensidad; estadoLuz.abertura = abertura; }
  function ponerCono(V) {
    const L = manifiesto.luz, u = V.cono.material.uniforms;
    u.uFuerza.value = estadoLuz.prendida ? 0.45 + 0.55 * estadoLuz.intensidad : 0;
    if (!u.uFuerza.value) return;
    raiz.updateWorldMatrix(true, false);
    for (const [k, p, v] of [["de", pA, u.uDe], ["a", pB, u.uA]]) { const n = nodos[L[k].nodo]; n.updateWorldMatrix(true, false); p.set(0, L[k].y || 0, 0).applyMatrix4(n.matrixWorld); v.value.copy(V.cono.parent.worldToLocal(p)); }
    u.uRDe.value = L.de.radio; u.uRA.value = L.a.radio * (0.55 + 0.45 * estadoLuz.abertura);
  }
  let tAntes = 0, rachaDesde = 0, largos = 0, ventana = /** @type {number[]} */ ([]);
  const bajarDeDeluxe = (/** @type {number} */ m) => { bajoDeDeluxe = true; guardarTecho("alta"); poner("alta", `deluxe lento (${m.toFixed(1)} ms por cuadro)`); };
  function vigilar(t) {
    const dt = t - tAntes; tAntes = t;
    // Un cuadro larguísimo suelto es una pausa (pestaña escondida, un tirón). Tres seguidos en deluxe ya no son pausa:
    // el equipo no puede con deluxe y sin esto nunca bajaría (la mediana solo cuenta cuadros de menos de PAUSA_MS).
    if (dt > PAUSA_MS && !T.cambiando && T.nivel === "deluxe" && T.eleccion === "auto" && !document.hidden) { if (++largos >= 3) { largos = 0; rachaDesde = t; ventana = []; bajarDeDeluxe(dt); return; } }
    else largos = 0;
    if (!(dt > 0) || dt > PAUSA_MS || T.cambiando) { rachaDesde = t; ventana = []; return; }      // pausa o cambio: se empieza a contar de nuevo
    if (T.nivel === "alta" && !sobraMedido && T.eleccion === "auto" && !calidad?.forzada && !bajoDeDeluxe && equipoDeluxe()) {
      if (dt > SOBRA_MS) rachaDesde = t;
      else if (t - rachaDesde >= SOBRA_SEGUIDOS_MS) { sobraMedido = true; anota("le sobra", { nivel: "alta" }); subirSola(); }
    } else if (T.nivel === "deluxe" && T.eleccion === "auto") {
      ventana.push(dt);
      if (t - rachaDesde >= SOBRA_SEGUIDOS_MS) {
        const m = ventana.sort((a, b) => a - b)[ventana.length >> 1]; ventana = []; rachaDesde = t;
        if (m > DELUXE_MS) bajarDeDeluxe(m);
      }
    } else { rachaDesde = t; ventana = []; }
  }
  function dibujar(esc = escena, cam = camara) {
    const D = vestidos.deluxe, conTinta = !!D?.perfil.tintaPantalla && (T.nivel === "deluxe" || transicion?.sale === D);
    if (D?.cono) ponerCono(D);
    if (conTinta) (pintor ||= crearTinta(renderer, { tinta, pulso: !movimientoReducido() })).dibujar(esc, cam);
    else renderer.render(esc, cam);
    vigilar(ahora());
  }
  /** Prepara un nivel sin mostrarlo. deUnJalon: todo en este momento (el arranque); si no, por partes y sin estorbar. */
  function preparar(nivel, deUnJalon = false) {
    if (vestidos[nivel]?.listo) return Promise.resolve(vestidos[nivel]);
    enCamino[nivel] ||= (async () => {
      const paquete = await bajarPaquete(nivel);
      const vivo = () => !soltado;
      if (!deUnJalon) await cuadroLibre(vivo);
      const t0 = ahora(), V = armar(nivel, paquete);
      if (deUnJalon) juntarTodo(V); else await juntarPorPartes(V, vivo);
      vestidos[nivel] = V;
      // los materiales se compilan sin detener el dibujo (solo si el navegador puede hacerlo en paralelo; si no, three avisa en la consola y compila al dibujar)
      if (!deUnJalon && renderer?.compileAsync && renderer.extensions?.has("KHR_parallel_shader_compile")) await conSolo(V, () => renderer.compileAsync(escena, camara)).catch(() => {});
      terminar(V);
      anota("listo", { nivel, ms: Math.round(ahora() - t0) });
      return V;
    })().finally(() => { delete enCamino[nivel]; });
    return enCamino[nivel];
  }

  // ------------------------------------------------------------ mostrar un nivel
  function mostrar(V, v) { for (const p of V.perchas.values()) p.visible = v; }
  function entrar(V, razon, inmediato) {
    const antes = T.nivel ? vestidos[T.nivel] : null;
    if (antes === V) return;
    const dur = inmediato || !antes || movimientoReducido() ? 0 : TRANSICION_MS;
    if (transicion) cerrarTransicion();
    mostrar(V, true);
    if (materiales) materiales.led = V.led || materiales.led;
    const nivelAntes = T.nivel;
    T.nivel = V.nivel;
    anota("entra", { nivel: V.nivel, razon });
    if (dur > 0 && antes) {
      V.perfil.vela.value.set(0, 1); antes.perfil.vela.value.set(0, -1);
      for (const o of V.otros) { o.userData.cvVer = o.visible; o.visible = false; }
      transicion = { t0: ahora(), dur, entra: V, sale: antes, medio: false };
    } else if (antes) mostrar(antes, false);
    try { op.alCambiar?.(V.nivel, V, nivelAntes); } catch (err) { console.warn("tlahcuilo:", err); }
  }
  function cerrarTransicion() {
    const tr = transicion; if (!tr) return;
    transicion = null;
    if (!tr.medio) for (const o of tr.entra.otros) o.visible = o.userData.cvVer ?? true;
    tr.entra.perfil.vela.value.set(1, 1); tr.sale.perfil.vela.value.set(1, 1);
    mostrar(tr.sale, false);
    for (const o of tr.sale.otros) if (o.userData.cvSalio) { o.visible = true; delete o.userData.cvSalio; }
  }
  /** En cada cuadro. Regresa true si hay que volver a dibujar (hay transición o un nivel acaba de entrar). */
  function cuadro(t = ahora()) {
    let dibujar = false;
    if (pendiente && !transicion && !op.ocupado?.()) {                // el cambio entra en un cuadro sin dedo en la pantalla
      const { V, razon } = pendiente; pendiente = null;
      entrar(V, razon, false); dibujar = true;
    }
    if (transicion) {
      const tr = transicion, k = Math.min(1, (t - tr.t0) / tr.dur);
      tr.entra.perfil.vela.value.x = k; tr.sale.perfil.vela.value.x = k;
      if (!tr.medio && k >= 0.5) {
        tr.medio = true;
        for (const o of tr.entra.otros) o.visible = o.userData.cvVer ?? true;
        for (const o of tr.sale.otros) if (o.visible) { o.visible = false; o.userData.cvSalio = true; }
      }
      if (k >= 1) cerrarTransicion();
      dibujar = true;
    }
    return dibujar;
  }

  // ------------------------------------------------------------ subir, bajar y elegir
  /** Primer nivel: ligera, de un jalón. Después, la subida sola hasta la meta (si el aparato y la red lo permiten). */
  async function empezar() {
    const V = await preparar("ligera", true);
    entrar(V, "arranque", true);
    subirSola();
    return V;
  }
  function subirSola() {
    const meta = T.meta();
    if (meta === T.nivel || idx(meta) <= idx(T.nivel)) return;
    // con ahorro de datos no se baja ningún paquete por su cuenta; si el alumno lo eligió a mano, sí
    if (nav.connection?.saveData && T.eleccion === "auto") { anota("no sube", { nivel: meta, razon: "ahorro de datos" }); return; }
    preparar(meta).then((V) => { if (!soltado && T.meta() === meta && T.nivel !== meta) pendiente = { V, razon: "subida sola" }; },
      (err) => { anota("no sube", { nivel: meta, razon: String(err?.message || err) }); });   // sin red: se queda en el nivel que tiene
  }
  /** Cambia de nivel sin recargar. Bajar es inmediato (el nivel de abajo ya está en memoria); subir espera a que esté listo. */
  function poner(nivel, razon = "", { inmediato = false } = {}) {
    if (!NIVELES_T.includes(nivel) || !manifiesto.niveles[nivel]) return Promise.resolve(false);
    if (nivel === T.nivel && !pendiente) return Promise.resolve(false);
    pendiente = null; pedido = nivel;
    return preparar(nivel, inmediato).then((V) => {
      if (soltado || pedido !== nivel) return false;                   // ya se pidió otro nivel mientras este se preparaba
      if (inmediato || idx(nivel) < idx(T.nivel)) entrar(V, razon, inmediato);   // bajar no espera
      else pendiente = { V, razon };
      return true;
    });
  }
  /** La calidad automática bajó por lentitud: se recuerda el techo y no se vuelve a intentar en unos días. */
  function alBajarCalidad(nivelQ, razon) {
    const nivel = nivelQ === "ligera" ? "ligera" : "alta";
    if (T.eleccion === "deluxe" && nivel === "alta") return Promise.resolve(false);      // deluxe elegido a mano: la calidad «alta» es su base
    if (idx(nivel) < idx(T.nivel)) { if (!calidad?.forzada) guardarTecho(nivel); if (T.nivel === "deluxe") bajoDeDeluxe = true; return poner(nivel, razon); }
    if (nivel !== T.nivel && T.nivel) return poner(nivel, razon);
    return Promise.resolve(false);
  }
  T.alCambiarCalidad = alBajarCalidad;
  /** El selector visible de la pieza: "auto" vuelve a lo que diga el aparato; un nivel lo fuerza (y se guarda en Ajustes). */
  function elegir(cual) {
    if (cual !== "auto" && !NIVELES_T.includes(cual)) return Promise.resolve(false);
    T.eleccion = cual;
    try { ponerAjuste("calidad", cual); } catch { /* sin ajustes: solo esta sesión */ }
    if (calidad) {
      calidad.forzada = cual !== "auto";
      if (cual === "auto") { borrarTecho(); bajoDeDeluxe = false; }
      const q = cual === "auto" ? calidad.deteccion?.nivel || "alta" : cual === "deluxe" ? "alta" : cual;     // la calidad no conoce deluxe: su base es alta
      calidad.poner(q, cual === "auto" ? "selector: automática" : "selector de la pieza");
      return poner(cual === "deluxe" ? "deluxe" : cual === "auto" ? T.meta() : q === "ligera" ? "ligera" : "alta", "selector");
    }
    return poner(cual === "auto" ? "alta" : cual, "selector");
  }

  // ------------------------------------------------------------ contexto gráfico y memoria
  // Si el cel pierde el contexto (poca memoria al cambiar de app), three lo recupera; Tlahcuilo vuelve en ligera, con el
  // estado intacto, y suelta el nivel de arriba para no volver a quedarse sin memoria.
  function contextoPerdido() { anota("contexto perdido", { nivel: T.nivel || "" }); pendiente = null; if (transicion) cerrarTransicion(); }
  function contextoDevuelto() {
    anota("contexto devuelto");
    if (T.nivel && T.nivel !== "ligera" && vestidos.ligera) { guardarTecho("ligera"); entrar(vestidos.ligera, "contexto perdido", true); soltar("alta"); soltar("deluxe"); pintor?.soltar(); pintor = null; }
  }
  /** Suelta la geometría y los materiales de un nivel que ya no se usa (poca memoria). */
  function soltar(nivel) {
    const V = vestidos[nivel];
    if (!V || T.nivel === nivel) return false;
    for (const p of V.perchas.values()) { p.traverse((o) => { if (o.isMesh && o.userData.cvJunta) { o.geometry.dispose(); o.material.dispose?.(); } else if (o.isMesh) o.geometry?.dispose(); }); p.parent?.remove(p); }
    soltarPerfil(V.perfil.id);
    delete vestidos[nivel];
    anota("soltó", { nivel });
    return true;
  }
  T.terminar = () => { soltado = true; pendiente = null; if (transicion) cerrarTransicion(); };
  globalThis.__tlahcuilo = T;                    // para las pruebas (probar-tlahcuilo.mjs)
  return T;
}
