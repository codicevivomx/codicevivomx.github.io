// El interruptor. La pieza real llama a crearTlahcuilo y dibuja con T.dibujar, y no se entera de nada más: aquí T.dibujar decide con qué motor pinta. Todo lo demás
// (los niveles, los nodos, lo que se toca, la guía, los errores) es Tlahcuilo tal cual. Sirve para cualquier pieza: modelo.js es lo único propio de cada una.
import * as THREE from "three";
import { crearTlahcuilo as original } from "../../../interactivos/kit/tlahcuilo.js?original";
import { uAtenuar } from "../../../interactivos/kit/npr.js?original";
import { motorUniversal } from "../motor/universal.js";
import { lugar } from "../motor/hoy.js";
import { crearDetalle } from "../../../interactivos/kit/pieza/detalle.js";
import { MUNDOS } from "../motor/mundos.js";
import * as MODELO from "pieza-modelo"; const { leer, grosor } = MODELO;
import { crearEstacion, lista, laboratorio, bajarLaboratorio, PUNTOS_LAB } from "estacion-pieza";
import { aNivel } from "./hoy-objetos.js";
import { crearOjo } from "../visual/vivo.js";
import * as VISUAL from "../visual/visual.js";
import { uCede, HOMBRO } from "../motor/cede.js";
export * from "../../../interactivos/kit/tlahcuilo.js?original";

const Q = new URLSearchParams(location.search), piezas = new Set();
/** lo que maneja la barra de la página: motor.cual = "nuevo" | "hoy" · motor.mundo · motor.pon({ cual, mundo }) */
export const motor = globalThis.__motor = { cual: Q.get("motor") === "hoy" ? "hoy" : "nuevo", mundo: crearEstacion ? "pesar" : MUNDOS[Q.get("mundo")] ? Q.get("mundo") : "tierra", piezas, MUNDOS, /** la mesa Pesar: "antes", la de siempre; "mezcla", esa con volumen suave en lo blanco; "fuerte", la mezcla con la sombra de antes; "ahora", la de Diseño */ pintura: ["antes", "mezcla", "fuerte", "ahora"].includes(Q.get("pintura")) ? Q.get("pintura") : "fuerte", /** a qué hora se dibujó cada cuadro (para «Cuadros por segundo») */ cuadros: [],
  /** el medidor visual: motor.ojo.prende(true) lo despierta y motor.ojo.solo(true) lo deja ajustar la luz. Apagado no cuesta nada */ ojo: null, VISUAL, uCede,
  pon(o) { Object.assign(motor, o); for (const p of piezas) p.cambia(); document.dispatchEvent(new Event("motor-cambio")); } };

export function crearTlahcuilo(op) {
  const mas = {}; let U = null, est = null, nivelU = null, L = null, falla = null, raf = 0;
  if (leer) {      // la pieza trae su propio modelo con detalle: no se baja el .glb
    const marcas = Object.fromEntries(["ligera", "alta", "deluxe"].map((n) => [n, new ArrayBuffer(0)])); mas.previo = Object.fromEntries(Object.entries(marcas).map(([n, b]) => [n, Promise.resolve(b)]));
    mas.leer = async (b) => leer(Object.keys(marcas).find((n) => marcas[n] === b)); if (op.grosor) mas.grosor = (o, n) => grosor(op.grosor(o, n), o);
  }
  const T = original({ ...op, ...mas }), deHoy = T.dibujar, R = Object.hasOwn(op.renderer, "isWebGLRenderer") ? op.renderer : Object.getPrototypeOf(op.renderer), ocultar = new Set();
  const pedir = () => { if (op.pedirCuadro) op.pedirCuadro(); else raf ||= requestAnimationFrame(() => { raf = 0; T.dibujar(); }); };
  const elegida = (o) => { for (let p = o; p; p = p.parent) if (p.userData.materialOriginal || (p.userData.cvJunta && p.material.uniforms?.uElegida?.value)) return true; return false; };
  /** la parte elegida en «Conocer»: el kit prende su junta; aquí se busca a qué cuerpo pertenece */
  const prendidas = (esc) => { const S = new Set(); esc.traverse((o) => { if (o.userData.cvJunta && o.material.uniforms?.uElegida?.value) S.add(o.parent); if (o.userData.materialOriginal) S.add(o); }); return S; };
  let antesP = "";
  // ---- los círculos «de cerca»: una segunda cámara sobre el mismo modelo, con el motor que esté puesto. Quien los pide dice { id, mira, desde, radio, x, y, lado }
  //      en metros y en px de la pantalla (x, y: su esquina de arriba a la izquierda). Con el motor de hoy se usa el del kit (kit/pieza/detalle.js), sin cambiarlo
  let CI = [], deU = null;
  const camDe = (c) => { const k = c.camara ??= new THREE.PerspectiveCamera(20, 1, .02, 4), [mx, my, mz] = c.mira, [dx, dy, dz] = c.desde; k.position.set(mx + dx, my + dy, mz + dz); k.fov = 2 * Math.atan(c.radio / Math.hypot(dx, dy, dz)) * 180 / Math.PI; k.lookAt(mx, my, mz); k.updateProjectionMatrix(); k.updateMatrixWorld(); return k; };
  const altoL = () => R.domElement.clientHeight;
  function circulosNuevo() { if (deU !== U) { deU = U; U.E.sinCirculos(); for (const c of CI) { c.hoy = null; c.nuevo = U.E.circulo({ id: c.id, camara: camDe(c), mira: new THREE.Vector3(...c.mira), x: c.x, y: altoL() - c.y - c.lado, lado: c.lado, de: ["vivo"] }); } } }
  /** si la pieza está dibujando en un lienzo aparte (el aire que tiembla sobre el crisol), se espera a que lo pase a la pantalla: el círculo se revisa leyendo puntos, y
      de un lienzo con muestras no se pueden leer. Le pasaría igual a kit/pieza/detalle.js en cualquier pieza que junte las dos cosas */
  function circulosHoy() { if (CI.length && R.getRenderTarget()) queueMicrotask(pintaHoy); else pintaHoy(); }
  function pintaHoy() { if (motor.cual !== "hoy" && !falla) return; for (const c of CI) { if (!c.hoy) { c.hoy = crearDetalle({ id: c.id, d: { mira: c.mira, desde: c.mira.map((v, i) => v + c.desde[i]), radio: c.radio, solo: "balanza", fondo: "#a9bdd6" }, renderer: R, escena: op.escena, TLA: T, sol: op.sol }); c.hoy.en(() => ({ x: c.x + c.lado / 2, y: c.y + c.lado / 2, r: c.lado / 2 })); } c.hoy.cambio(); c.hoy.pinta(); } }
  // ---- el ojo del motor (visual/vivo.js): mira cada cuadro ya terminado. La causa de un movimiento la dice la página: un dedo, una vista que se pidió
  const causa = () => globalThis.__pesar?.causa?.() ?? null, repinta = () => { for (const p of piezas) if (p.op.renderer === op.renderer) p.U?.E.cedio(); if (globalThis.__lab?.activo) LAB?.repinta(); else pedir(); };
  const ojo = motor.ojo = crearOjo({ renderer: R, hombro: () => (crearEstacion && motor.pintura === "ahora" && !globalThis.__lab?.activo ? HOMBRO.ahora : HOMBRO.antes), pinta: repinta }); setInterval(() => { if (ojo.revisa()) { if (globalThis.__lab?.activo) { LAB?.repinta(); ojo.tras(LAB?.esc?.camara, causa()); } else pedir(); } }, 300);
  const cuenta = () => { motor.cuadros.push(performance.now()); if (motor.cuadros.length > 200) motor.cuadros.splice(0, 100); };
  // ---- la estación tiene dos escenas: el laboratorio en vivo y la mesa con la balanza. Nunca se dibujan juntas: mientras manda el laboratorio, la pieza no pinta. Solo la primera vez,
  //      con el cuarto ya quieto en pantalla, pinta un cuadro que no se ve (se repinta el cuarto encima, en el mismo turno) para dejar listos sus programas de dibujo
  const LAB = laboratorio && globalThis.__lab; let lista1 = false, pidio = false;
  LAB?.conecta({ R, T, hace: laboratorio, bajar: bajarLaboratorio, PUNTOS: PUNTOS_LAB, cuenta: () => { cuenta(); ojo.tras(LAB.esc?.camara, causa()); }, nivel: async (n) => { if (T.nivel !== n) await T.elegir(n); for (let i = 0; i < 100 && T.nivel !== n; i++) await new Promise((ok) => setTimeout(ok, 60)); } });
  const espera = () => { if (!LAB?.activo) return false; if (T.nivel) LAB.asegura(T.nivel); if (nivelU !== T.nivel) lista1 = false; if (lista1 || !LAB.esc || LAB.esc.viajando) return true; if (!pidio) { pidio = true; setTimeout(() => { pidio = false; if (LAB.fase !== "cuarto") return; prepara = true; pedir(); }, 350); } if (!prepara) return true; prepara = false; return LAB.fase === "cuarto" ? "una" : true; }; let prepara = false;
  T.dibujar = (esc = op.escena, cam = op.camara) => {
    const q = espera(); if (q === true) return; pinta(esc, cam); if (q === "una") { if (U && nivelU === T.nivel) lista1 = true; LAB.repinta(); }
  };
  // ---- «Antes / Mezcla / Ahora»: cambia la pintura y también el modelo. Las mallas del .glb se esconden del motor (no de la pieza: se siguen tocando igual) y se cuelgan las que tienen detalle, o al revés
  let vestida = "ahora"; const deAntes = {}, delGlb = new Set();
  function viste() {
    if (!MODELO.conDetalle || !crearEstacion) return; const antes = motor.pintura !== "ahora";      // «Antes», «Mezcla» y «Fuerte» llevan el modelo con detalle; «Ahora», el del .glb
   
    if (antes && !deAntes[T.nivel]) { const L = deAntes[T.nivel] = [], R0 = MODELO.conDetalle(T.nivel), m = []; R0.traverse((o) => { if (o.userData.parte) m.push(o); }); for (const o of m) { const n = T.nodos[o.parent.name]; if (!n) continue; o.raycast = () => {}; o.userData.soloMotor = true; n.add(o); L.push(o); } }
    for (const k in deAntes) for (const o of deAntes[k]) o.visible = antes && k === T.nivel;
    for (const o of delGlb) ocultar.delete(o); delGlb.clear(); if (antes) for (const n of Object.values(T.nodos)) for (const c of n.children) if (c.userData.cvNivel) { delGlb.add(c); ocultar.add(c); }
    vestida = motor.pintura; op.escena.updateMatrixWorld(); U?.pintura(motor.pintura);
  }
  const pinta = (esc, cam) => {
    if (L) L.pared.visible = L.mesa.visible = motor.cual === "hoy" || !!falla;
    if (motor.cual === "hoy" || falla || !T.nivel) {
      if (L && T.sombraMesa) T.sombraMesa.visible = true;
      cuenta(); deHoy(esc, cam); circulosHoy(); return;
    }
    if (crearEstacion && nivelU !== T.nivel && !lista(pedir, T.nivel)) return;      // el cuarto de atrás es una imagen: el primer cuadro la espera
    try {
      if (nivelU !== T.nivel) { aNivel(T.nivel); U?.soltar(); est?.soltar(); nivelU = T.nivel; est = crearEstacion?.({ renderer: R, nivel: nivelU, mundo: MUNDOS.pesar }) ?? null; U = motorUniversal({ renderer: R, nivel: nivelU, mundo: motor.mundo, ocultar, cuerpoDe: op.cuerpoDe, firme: globalThis.__mesaFirme, estacion: est, suave: est ? motor.pintura : false }); est?.sueltaFoto(); motor.U = U; viste(); }
      else if (vestida !== motor.pintura) viste();
      if (T.sombraMesa) ocultar.add(T.sombraMesa.malla ?? T.sombraMesa);
      circulosNuevo(); const at = uAtenuar.value, S = at > 0 ? prendidas(esc) : null, f = S ? (o) => { if (o.userData.soloMotor) for (const c of o.parent.children) if (c.userData.cvNivel && c.visible) { let si = S.has(c); c.traverse((h) => { si ||= S.has(h); }); return si; /* con «Antes»: se prende si su pieza del .glb está prendida */ } for (let p = o; p; p = p.parent) if (S.has(p)) return true; return elegida(o); } : null; if (f) { const k = [...S].map((o) => o.uuid).join(); f.cambio = k !== antesP; antesP = k; } else antesP = "";
      const antesN = U.E.cuenta().pintadas; if (U.dibuja(esc, cam, { atenuar: at, elegida: f })) pedir(); ojo.tras(cam, causa()); motor.recien = U.E.cuenta().pintadas !== antesN; motor.vueltas = (motor.vueltas ?? 0) + 1; if (motor.recien) cuenta();      // si nada cambió no pintó, y no cuenta
    } catch (e) { falla = e; motor.falla = String(e?.stack ?? e); console.error("motor nuevo:", e); deHoy(esc, cam); circulosHoy(); }
  };
  const fondo = () => { if (L || !op.escena) return; L = lugar(R, globalThis.__mesaFirme); L.pon(MUNDOS[motor.mundo]); for (const o of [L.pared, L.mesa]) { o.userData.soloHoy = true; o.raycast = () => {}; op.escena.add(o); } };
  const yo = { T, op,
    /** pone (o quita, con []) los círculos de cerca */ circulos(L) { CI = L; deU = null; if (!L.length) U?.E.sinCirculos(); op.pedirCuadro?.(); },
    /** uno de ellos ahora mira a otro lado */ mueveCirculo(c) { c.hoy = null; camDe(c); if (c.nuevo && deU === U) { c.nuevo.mira.set(...c.mira); U.E.mueveCirculo(c.nuevo); } op.pedirCuadro?.(); },
    get U() { return U; }, get falla() { return falla; }, cambia() { fondo(); if (L.de !== motor.mundo) { L.de = motor.mundo; L.pon(MUNDOS[motor.mundo]); } if (U && U.E.mundo !== MUNDOS[motor.mundo]) U.ponMundo(motor.mundo); op.pedirCuadro?.(); pedir(); } };
  piezas.add(yo); const antes = op.alCambiar; void antes; queueMicrotask(() => { if (motor.cual === "hoy") yo.cambia(); }); void THREE;
  return T;
}
