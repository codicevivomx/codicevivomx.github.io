// Microscopio · los objetos de la mesa que se llevan con la mano (Maitl, kit/maitl.js; 23 dic): la laminilla, el gotero del
// aceite y la hoja de papel para lentes. Qué pesan, qué forma tienen y dónde viven lo dice tacto.json.
//
// Cada objeto está en un lugar y nada más: en su casa («platina» o «caja», «frasco», «librito»), en la «mano» o en la
// «mesa». En su casa es de la página (Maitl lo da por encajado): la laminilla sube y baja con la platina. Al cambiar de
// lugar, el nodo va de donde está a donde sigue en un cuarto de segundo; nunca aparece en otro lado.
// Maitl mueve unos nodos vacíos («guías»); aquí se acomoda con ellos lo que se ve: el gotero inclinado hacia quien lo usa,
// el papel recargado en la lente, la laminilla de canto en su ranura.
import * as THREE from "three";
import { crearMano } from "../kit/maitl.js";
import { materialNPR, contorno } from "../kit/npr.js";
import { MATERIALES } from "../kit/tacto.js";

const X = new THREE.Vector3(1, 0, 0), Y = new THREE.Vector3(0, 1, 0);
const RECARGA = new THREE.Vector3(0.45, 0, 1).normalize();     // eje: la goma queda a la izquierda y un poco al frente
const giroX = (/** @type {number} */ a) => new THREE.Quaternion().setFromAxisAngle(X, a);
const limitar = (/** @type {number} */ v, /** @type {number} */ a, /** @type {number} */ b) => Math.min(b, Math.max(a, v));
const suaviza = (/** @type {number} */ x) => { x = limitar(x, 0, 1); return x * x * (3 - 2 * x); };

// medidas del modelo (m; mesa en y = −0.0035), tomadas de los .glb: son del dibujo, no del fenómeno
const MESA = -0.0035;
const VIDRIO = 0.0002;                                     // la cara de abajo de la laminilla, sobre el origen de su nodo
const CAJA = { x: 0.12, y: 0.0265, z: 0.17 }, RANURA = [0.12, 0.011, 0.1692];      // boca de la caja · centro de la ranura libre
const FRASCO = { x: -0.115, y: 0.0405, z: -0.165 }, PUNTA = 0.05, TAPA = -0.0115;     // boca del frasco · de la punta de la pipeta al origen del gotero · y de ahí a la tapa
const LIBRITO = { x: 0, y: 0.0014, z: 0.22 };
const LENTE = { x: 0, y: 0.3258, z: 0.1022 }, EN_LENTE = new THREE.Vector3(0, 0.3258, 0.1022);             // la lente del ocular, donde se apoya el papel
const ARO_LENTE = { x: 0, y: 0.323, z: 0.0993, radio: 0.0166, giro: new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), 0.807) };      // el borde de hule del ocular, 4 mm atrás de la lente: de ahí sale la luz, por detrás
const GOTA_Z = 0.012;                                      // la punta entra por el frente del cubreobjetos: el objetivo está encima del centro
const GOTEA_S = 0.5, GOTEA_OJOS_S = 0.8, GOTA_M = 0.014, QUIETA_M = 0.005, LENTE_M = 0.03, FROTA_M = 0.05, FROTA_S = 1.2;        // quieto sobre la laminilla para apretar (viéndola de cerca, con el dedo puesto: 0.8 s) · camino o tiempo de frotar la lente
const VA_MS = 260;

const NOMBRE = /** @type {Record<string, string>} */ ({ laminilla: "la laminilla", gotero: "el gotero", papel: "el papel para lentes" });

/** @param {Record<string, any>} op */
export function crearObjetos({ escena, camara, lienzo, controles, camaraKit, contenedor, boton, tacto, nodos, E, S, altoPlatina, afuera, activo, queToca, aviso, cambio, puedeTomar, gotear, limpiar, alTomar, alGuardar, alTocar = null, conOjos = false, alza = 0, listoGota = () => true, puntaObjetivo = null }) {
  const lm = nodos.micro_laminilla, gotero = nodos.micro_aceite_gotero, tapa = nodos.micro_aceite_tapa;
  // la hoja suelta del librito, un poco levantada de una orilla
  const papel = new THREE.Group(); papel.name = "hoja_papel";
  {
    const g = new THREE.PlaneGeometry(0.05, 0.044, 10, 8).rotateX(-Math.PI / 2), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const k = p.getX(i) / 0.05 + 0.5, z = p.getZ(i) / 0.044; p.setY(i, 0.0006 + 0.0034 * k * k * (0.6 + 0.4 * z) + 0.0004 * Math.sin(k * 9)); }
    g.computeVertexNormals();
    const m = materialNPR({ name: "papel_hoja", userData: { cv_tipo: "toon", cv_hex: "F1F4F8" } }); m.side = THREE.DoubleSide;
    const hoja = new THREE.Mesh(g, m); hoja.name = "hoja"; hoja.userData.cvObjeto = "papel"; contorno(hoja, 0.0006);
    papel.add(hoja);
  }
  escena.add(papel);

  // ---- dónde va cada cosa según su lugar: posición y giro en el mundo
  const enPlatina = () => { const [x, z] = afuera(); return { x, y: altoPlatina(), z: z + afuera.mete }; };      // dónde se deja: en el hueco si se mira desde los ojos; si no, al frente de la platina
  const laPuesta = () => { const [x, z] = afuera(); return { x, y: altoPlatina(), z: z + afuera.largo * E.lam }; };      // dónde está la que ya está en la platina
  // El camino de la laminilla (28 dic). El dedo va rápido y la seguía en línea recta: cortaba la platina, el carro y la pinza. Ahora hace lo que haría una mano:
  // sale de su caja hacia arriba, pasa sobre la orilla de la platina y entra por el frente, ya centrada, entre las mordazas y por debajo del objetivo. Nunca por abajo.
  const FRENTE = 0.032, ORILLA = [0.1055, 0.0875], SOBRE = 0.007, RAS = 0.0006, FINO_M = 0.0009, PASO_M = 0.002;      // z donde ya no hay mordazas ni objetivo · platina + media laminilla + 3 mm · lo que libra los tornillos y el vernier · entre las mordazas · tramo del cálculo
  // Al dejarla (31 dic, medido por C): los dedos quedan 12 mm abajo del vidrio y la pinza mide 10, así que la mano no baja hasta la platina. Se queda a ALZADA, abre, se va a lo largo del vidrio y la laminilla baja sola. En la caja, igual: la suelta al entrar en su ranura
  const ALZADA = 0.02, LLEVA = 0.036, CABE = 0.015, JUNTO = 0.05, ESPERA_MS = 260, SUELTA_MS = 90, BAJA_MS = 360, CAE_M_S = 0.12, SALE_M_S = 0.16, blando = (/** @type {number} */ x) => 1 - (1 - suaviza(x)) ** 1.4;
  /** lo que cabe debajo del objetivo que está puesto: si la platina está más arriba de donde empieza la práctica, no alcanzan los 20 mm */
  const alzada = () => Math.max(SOBRE, Math.min(ALZADA, (puntaObjetivo?.() ?? 1) - altoPlatina() - 0.003));
  /** con la platina alta, los dedos no caben entre ella y el objetivo (1 ene): la mano la sostiene al frente, a ALZADA, y al soltarla la laminilla entra sola */
  const noCabe = () => O.laminilla.lugar === "mano" && alzada() < CABE;
  const encima = (/** @type {number} */ x, /** @type {number} */ z) => Math.abs(x) < ORILLA[0] && Math.abs(z) < ORILLA[1], entrada = (/** @type {number} */ x, /** @type {number} */ z, /** @type {any} */ d) => encima(x, z) && z < FRENTE && Math.abs(x - d.x) <= FINO_M;
  /** entre qué alturas puede ir en ese lugar */
  function rango(/** @type {number} */ x, /** @type {number} */ z, /** @type {any} */ d, /** @type {boolean} */ llega) {
    if (entrada(x, z, d)) return llega && Math.abs(z - d.z) < 0.001 ? [d.y - VIDRIO, d.y + RAS] : [d.y + RAS, Math.max(d.y + RAS, (puntaObjetivo?.() ?? 1) - 0.003)];
    if (encima(x, z)) return [d.y + (llega ? SOBRE : ALZADA), z < JUNTO ? d.y + ALZADA + 0.001 : 1];      // junto a los objetivos va bajita: con la platina arriba, a 36 mm rozaba el revólver
    const caja = Math.abs(x - CAJA.x) < 0.075 && Math.abs(z - CAJA.z) < 0.045, ranura = Math.abs(x - RANURA[0]) < 0.001 && Math.abs(z - RANURA[2]) < 0.001;
    return [caja && !ranura ? CAJA.y + 0.014 : MESA, 1];
  }
  const enRanura = (/** @type {any} */ p) => O.laminilla.lugar === "caja" && Math.abs(p.x - RANURA[0]) < 0.001 && Math.abs(p.z - RANURA[2]) < 0.001;
  // la mano la toma por su orilla derecha: pegada a la orilla de la pantalla, la laminilla se veía sola (Gato, 1 ene). Aquí se detiene para que quepan los dedos
  const DEDOS_M = 0.0428 + 0.026, AIRE_PX = 6;
  function hastaDonde(/** @type {number} */ y, /** @type {number} */ z) {
    const px = (/** @type {number} */ x) => { v.set(x, y, z).project(camara); return v.z > 1 ? NaN : (v.x + 1) / 2 * lienzo.clientWidth; }; let a = -0.2, b = 0.3; const tope = lienzo.clientWidth - AIRE_PX;
    if (!(px(b) > tope) || !(px(a) < tope)) return 1; for (let n = 0; n < 12; n++) { const m = (a + b) / 2; if (px(m) > tope) b = m; else a = m; } return a - DEDOS_M;
  }
  /** un cuadro: `p` se acerca a `g` por ese camino. Regresa true al llegar */
  function sigueCamino(/** @type {any} */ p, /** @type {any} */ g, /** @type {number} */ dt, /** @type {number} */ rapidez, /** @type {boolean} */ llega) {
    const d = enPlatina(), mano = O.laminilla.lugar === "mano", gy = mano ? Math.min(g.y, d.y + LLEVA) : g.y; let gx = mano && conOjos ? Math.min(g.x, Math.max(0, hastaDonde(p.y, p.z))) : g.x, gz = g.z, queda = rapidez * dt, sube = (enRanura(p) && !llega ? CAE_M_S : mano ? SALE_M_S + (0.75 - SALE_M_S) * suaviza((p.y - CAJA.y - 0.02) / (d.y - CAJA.y - 0.02)) : 0.75) * dt;      // sale despacio de su caja: la mano tarda un tercio de segundo en llegar y la laminilla subía sola (1 ene)
    if (encima(gx, gz) && gz < FRENTE) { if (Math.abs(gx - d.x) < 0.035) { gx = d.x; gz = Math.max(gz, d.z); } else gz = FRENTE; if (noCabe()) gz = FRENTE; }
    if (mano) gx = Math.max(gx, d.x - Math.max(0, gz - FRENTE));      // a la izquierda del hueco, la mano que la trae queda bajo el revólver: solo se pasa por enfrente
    if (mano && gz < FRENTE && !encima(gx, gz)) gz = FRENTE;      // atrás y a los lados tampoco se pasa: la mano cruzaba los objetivos y la columna (1 ene)
    const x0 = p.x, y0 = p.y, z0 = p.z;
    for (let n = 0; n < 60 && (queda > 1e-6 || sube > 1e-6); n++) {
      const yaEntro = entrada(p.x, p.z, d), entra = entrada(gx, gz, d); let x = gx, z = gz;
      if (yaEntro && !entra) { x = p.x; z = FRENTE; } else if (!yaEntro && entra && Math.hypot(p.x - d.x, p.z - FRENTE) > FINO_M) { x = d.x; z = FRENTE; }
      if (!yaEntro && !(entra && z !== FRENTE)) {      // por atrás de la platina no se cruza: se rodea por el frente
        const cruza = (Math.min(p.x, x) < ORILLA[0] && Math.max(p.x, x) > -ORILLA[0]) && Math.min(p.z, z) < FRENTE - 1e-6 && Math.max(p.z, z) > -ORILLA[1];
        if (cruza) { if (p.z < FRENTE - 1e-6) { x = p.x; z = FRENTE; } else { z = FRENTE; if (Math.abs(p.x - x) < 1e-6) z = gz; } }
      }
      const l = Math.hypot(x - p.x, z - p.z), m = Math.min(l, PASO_M, queda), nx = l > 1e-9 ? p.x + (x - p.x) * m / l : x, nz = l > 1e-9 ? p.z + (z - p.z) * m / l : z;
      const [a, b] = rango(nx, nz, d, llega), quiere = limitar(gy, a, Math.max(a, b)), dy = limitar(quiere - p.y, -sube, sube); p.y += dy; sube -= Math.abs(dy);
      if (p.y < a - 1e-4 || p.y > b + 1e-4) return false;      // todavía no tiene la altura: ahí espera
      // en la boca del hueco da un cuadro completo: con pocos cuadros por segundo, de afuera a adentro se veía un solo brinco que cortaba la esquina por el revólver (1 ene, a 1920)
      if (entrada(nx, nz, d) !== yaEntro && Math.hypot(p.x - x0, p.y - y0, p.z - z0) > 1e-4) return false;
      p.x = nx; p.z = nz; queda -= m; if (l - m < 1e-6 && Math.abs(x - gx) + Math.abs(z - gz) < 1e-6) break;
    }
    return Math.hypot(p.x - gx, p.z - gz) < 3e-4 && Math.abs(p.y - limitar(gy, ...rango(p.x, p.z, d, llega))) < 3e-4;
  }
  // El regreso del gotero (31 dic). En línea recta cruzaba la platina, el carro y el frasco. Ahora, como lo haría una mano: se jala hacia su goma, arriba y a la
  // izquierda, hasta salir de la platina; pasa por fuera y baja derecho a su frasco. Lo que viaja es la punta.
  const FUERA_X = -0.095, DELANTE_Z = 0.12, LIBRA = 0.014, DOBLA_M = 0.022, PASO_M_S = 0.5;      // ya sin platina (llega a −0.085 con el carro) · por delante del microscopio · de la boca del frasco a la punta · lo redondo de cada vuelta · a paso de mano
  function caminoGotero(/** @type {any} */ de) {
    const P = [de.clone()], sobre = FRASCO.y + LIBRA, mete = (/** @type {number} */ x, /** @type {number} */ y, /** @type {number} */ z) => P.push(new THREE.Vector3(x, y, z));
    if (de.x > FUERA_X) {
      if (!encima(de.x, de.z) && de.z < DELANTE_Z && de.x > 0) { mete(de.x, Math.max(de.y, sobre), DELANTE_Z); mete(FUERA_X, Math.max(de.y, sobre), DELANTE_Z); }      // del lado derecho: rodea por delante
      else mete(FUERA_X, Math.max(de.y + 0.55 * (de.x - FUERA_X), sobre), de.z);
    } else if (Math.hypot(de.x - FRASCO.x, de.z - FRASCO.z) > 0.004 && de.y < sobre) mete(de.x, sobre, de.z);
    if (Math.hypot(de.x - FRASCO.x, de.z - FRASCO.z) > 0.004) mete(FRASCO.x, sobre, FRASCO.z);
    mete(FRASCO.x, MESA + 0.055 - PUNTA, FRASCO.z); return redondo(P);
  }
  // El papel: se aparta de la lente, baja por enfrente y llega por arriba a su librito. Cerca de la mesa va levantado de la orilla de enfrente, como se toma una hoja: así la mano cabe (acostado, entraba por debajo de la mesa)
  const caminoPapel = (/** @type {any} */ de) => redondo([de.clone(), ...(de.y > 0.1 ? [new THREE.Vector3(de.x, de.y + 0.012, Math.max(de.z + 0.045, 0.15))] : []), new THREE.Vector3(LIBRITO.x + 0.008, Math.min(0.075, Math.max(de.y, 0.03)), LIBRITO.z + 0.01), new THREE.Vector3(LIBRITO.x + 0.008, LIBRITO.y, LIBRITO.z + 0.002)]);
  const ladeaPapel = (/** @type {any} */ p) => { const k = limitar(1 - (p.distanceTo(EN_LENTE) - 0.012) / 0.05, 0, 1), b = limitar((0.27 - p.y) / 0.17, 0, 1); return k * Math.PI / 4 - Math.min(1.35 * b * b * (3 - 2 * b), Math.asin(limitar((p.y - LIBRITO.y) / 0.023, 0, 1))); };
  /** tramos rectos con la vuelta redonda @param {any[]} P */
  function redondo(P) {
    const C = new THREE.CurvePath(); let a = P[0];
    for (let i = 1; i < P.length; i++) {
      const b = P[i], c = P[i + 1]; if (!c) { C.add(new THREE.LineCurve3(a, b)); break; }
      const r = Math.min(DOBLA_M, a.distanceTo(b) / 2, b.distanceTo(c) / 2), r2 = i + 2 === P.length ? Math.min(r, 0.006) : r, e = b.clone().lerp(a, r / (a.distanceTo(b) || 1)), s = b.clone().lerp(c, r2 / (b.distanceTo(c) || 1));
      C.add(new THREE.LineCurve3(a, e)); C.add(new THREE.QuadraticBezierCurve3(e, b.clone(), s)); a = s;
    }
    return C;
  }
  const recarga = (/** @type {number} */ x, /** @type {number} */ z) => 0.95 * suaviza((0.16 - Math.hypot(x, z - GOTA_Z)) / 0.11);      // derecho en todo el camino; se recuesta solo al llegar junto al objetivo. Recostado desde el frasco, la muñeca se torcía y el brazo entraba por abajo de la mesa (31 dic)
  // El gotero y el papel, igual (1 ene): siguen al dedo a paso de mano y solo por donde caben con la mano que los trae. El gotero llega por su lado, el izquierdo, y de frente; el papel, por enfrente de la lente
  const van = /** @type {Record<string, { p: THREE.Vector3, t: number }>} */ ({}), vg = new THREE.Vector3(), SIGUE_M_S = 0.9, TECHO = 0.01, ATRAS_X = [-0.1, -0.075];
  const cabe = /** @type {Record<string, (p: THREE.Vector3) => void>} */ ({
    gotero(p) {
      lm.getWorldPosition(vg); const gx = vg.x, gz = vg.z + GOTA_Z; p.y = Math.min(p.y, gotaY() + TECHO); p.x = Math.min(p.x, gx + 0.002 + Math.max(0, p.z - 0.1));
      p.z = Math.max(p.z, gz - (gz + 0.25) * suaviza((ATRAS_X[1] - p.x) / (ATRAS_X[1] - ATRAS_X[0])));
    },
    papel(p) { p.y = Math.min(p.y, LENTE.y + TECHO); p.z = Math.max(p.z, LENTE.z); p.x = Math.max(p.x, LENTE.x - 0.01 - Math.max(0, p.z - LENTE.z - 0.02)); },
  });
  /** dónde se ve lo que se lleva */
  function porDondeCabe(/** @type {string} */ id, /** @type {any} */ g) {
    if (!conOjos || O[id].lugar !== "mano") return g; const t = performance.now(), V = (van[id] ||= { p: g.clone(), t }), dt = limitar((t - V.t) / 1000, 0, 0.05); V.t = t;
    const meta = g.clone(); cabe[id](meta); const l = V.p.distanceTo(meta), pasos = Math.ceil(Math.min(l, SIGUE_M_S * dt) / 0.004);
    for (let n = 0; n < pasos; n++) { V.p.lerp(meta, Math.min(1, SIGUE_M_S * dt / pasos / (V.p.distanceTo(meta) || 1))); cabe[id](V.p); } return V.p;
  }
  const lleva = new THREE.Vector3(); let tCamino = 0;      // dónde se ve la laminilla mientras va de un lugar a otro o en la mano
  const pos = new THREE.Vector3(), giro = new THREE.Quaternion(), ladeo = new THREE.Quaternion();
  const G = /** @type {Record<string, THREE.Object3D>} */ ({});                                     // las guías: lo que mueve Maitl
  const O = /** @type {Record<string, any>} */ ({
    laminilla: { lugar: "platina", nodo: lm,
      meta() {
        if (this.lugar === "caja") { pos.fromArray(RANURA); giro.copy(giroX(Math.PI / 2)); } else { pos.copy(G.laminilla.position); pos.y -= VIDRIO; giro.copy(G.laminilla.quaternion); }
      } },
    gotero: { lugar: "frasco", nodo: gotero, giro: 0,
      meta() {
        const g = G.gotero.position;
        if (this.lugar === "frasco") { pos.set(FRASCO.x, MESA + 0.055, FRASCO.z); giro.identity(); return; }
        if (this.lugar === "mesa") { giro.copy(giroX(Math.PI / 2)); pos.set(g.x, g.y + 0.0098, g.z + PUNTA); return; }     // acostado, con la punta hacia el microscopio
        // en la mano: derecho (sale y entra derecho a su frasco) y recargado hacia ese lado al llegar junto al objetivo: así cabe bajo
        // el objetivo y se ve completo
        const p = porDondeCabe("gotero", g); giro.setFromAxisAngle(RECARGA, recarga(p.x, p.z)).premultiply(ladeo.copy(G.gotero.quaternion));
        pos.set(0, PUNTA, 0).applyQuaternion(giro).add(p);
      } },
    papel: { lugar: "librito", nodo: papel,
      meta() {
        if (this.lugar === "librito") { pos.set(LIBRITO.x + 0.008, LIBRITO.y, LIBRITO.z + 0.002); giro.setFromAxisAngle(Y, 0.16); return; }
        const g = porDondeCabe("papel", G.papel.position); giro.copy(giroX(this.lugar === "mano" ? ladeaPapel(g) : 0)).premultiply(ladeo.copy(G.papel.quaternion)); pos.copy(g);
      } },
  });
  // las guías nacen en la casa que dice tacto.json; su «base» es una caja sin dibujar del tamaño declarado
  const nada = new THREE.MeshBasicMaterial({ visible: false });
  for (const id of Object.keys(O)) {
    const f = tacto.objetos[id].forma, a = f.tipo === "caja" ? [f.ancho, f.alto, f.fondo] : [2 * f.radio, f.alto, 2 * f.radio];
    const n = new THREE.Group(), base = new THREE.Mesh(new THREE.BoxGeometry(a[0], a[1], a[2]).translate(0, a[1] / 2, 0), nada);
    n.name = `guia_${id}`; n.position.fromArray(tacto.objetos[id].casa); n.add(base); escena.add(n);
    G[id] = n; O[id].base = base;
  }
  escena.updateMatrixWorld(true);

  // ---- de un lugar a otro
  const w = new THREE.Vector3(), q = new THREE.Quaternion(), v = new THREE.Vector3();
  function pasar(id, lugar) {
    const o = O[id]; if (o.lugar === lugar) return; delete van[id];
    o.nodo.getWorldPosition(w); o.nodo.getWorldQuaternion(q);
    o.va = { p: w.clone(), q: q.clone(), t: performance.now(), ms: VA_MS }; if (conOjos) { o.meta(); o.va.ms = Math.min(620, VA_MS + 1100 * w.distanceTo(pos)); }      // de lejos tarda más: no se dispara
    if (id === "gotero" && conOjos && lugar === "frasco") { o.va.por = caminoGotero(w.clone().sub(v.set(0, PUNTA, 0).applyQuaternion(q))); o.va.ms = Math.max(160, 1000 * o.va.por.getLength() / PASO_M_S); }
    if (id === "papel" && conOjos && lugar === "librito") { o.va.por = caminoPapel(w); o.va.ms = Math.max(160, 1000 * o.va.por.getLength() / PASO_M_S); }
    if (id === "laminilla" && conOjos && lugar === "platina" && o.lugar === "mano") { const d = enPlatina(); if (Math.hypot(lleva.x - d.x, lleva.z - d.z) < 0.012) o.va.baja = true; else o.va.espera = ESPERA_MS; }
    if (id === "laminilla" && !(conOjos && o.lugar === "mano")) lleva.copy(w); o.lugar = lugar; if (id === "laminilla") E.lamEn = lugar;
    cambio();
  }
  function enMundo(n, p, g) {                              // pone un nodo en un punto del mundo, cuelgue de donde cuelgue
    n.parent.updateWorldMatrix(true, false);
    n.position.copy(n.parent.worldToLocal(v.copy(p)));
    n.quaternion.copy(n.parent.getWorldQuaternion(q).invert().multiply(g)); n.updateMatrixWorld(true);
  }
  // la laminilla en la platina la lleva la página (desliza por el frente): aquí solo se suaviza la llegada
  function colocar(id, t) {
    const o = O[id], casa = id === "laminilla" && o.lugar === "platina";
    if (casa && !o.va) return;
    if (casa) { const a = laPuesta(); pos.set(a.x, a.y - VIDRIO, a.z); giro.identity(); } else o.meta();
    if (casa && o.va.baja) {      // ya sin dedos: se acomoda sobre el hueco y baja frenando
      const k = limitar((t - o.va.t - SUELTA_MS) / BAJA_MS, 0, 1), s = suaviza(2 * (t - o.va.t) / (SUELTA_MS + BAJA_MS));
      lleva.set(o.va.p.x + (pos.x - o.va.p.x) * s, o.va.p.y + (pos.y - o.va.p.y) * blando(k), o.va.p.z + (pos.z - o.va.p.z) * s); enMundo(o.nodo, lleva, o.va.q.clone().slerp(giro, s)); if (k >= 1) { o.va = null; S.suena("laminilla.toca"); } return;
    }
    if (casa && t - o.va.t < o.va.espera) { tCamino = t; return; }      // primero se abre y se va la mano
    if (id === "laminilla" && conOjos && (o.va || o.lugar === "mano")) {
      const dt = limitar((t - tCamino) / 1000, 0.001, 0.05), k = o.va ? Math.min(1, (t - o.va.t) / o.va.ms) : 1, cerca = Math.hypot(lleva.x - pos.x, lleva.y - pos.y, lleva.z - pos.z); tCamino = t;
      // en la mano va con el dedo; sola, a paso de mano y frenando al llegar
      const llego = sigueCamino(lleva, pos, dt, o.lugar === "mano" ? 1.6 : limitar(cerca * 9, 0.12, 0.75), casa); o.falta = !llego; if (o.va && enRanura(lleva) && lleva.y < CAJA.y + 0.0135) o.va.deja = true; if (llego && k >= 1) o.va = null;
      if (o.va) giro.copy(o.va.q.clone().slerp(giro, o.lugar === "caja" ? limitar(1 - (Math.hypot(lleva.x - pos.x, lleva.z - pos.z) - 0.01) / 0.1, 0, 1) : Math.max(k * k * (3 - 2 * k), limitar(1 - Math.hypot(Math.max(0, Math.abs(lleva.x) - ORILLA[0]), Math.max(0, Math.abs(lleva.z) - ORILLA[1])) / 0.06, 0, 1))));      // de canto solo cuando ya está sobre su caja; antes de la orilla de la platina ya va acostada, por rápido que vaya el dedo
      enMundo(o.nodo, lleva, giro); return;
    }
    if (o.va) {
      const k = Math.min(1, (t - o.va.t) / o.va.ms), s = k * k * (3 - 2 * k);
      if (k >= 1) o.va = null; else if (o.va.por) {
        const fin = giro.clone(); o.va.por.getPointAt(s, pos); if (id === "papel") { giro.copy(o.va.q).slerp(fin.multiply(giroX(ladeaPapel(pos))), limitar(4 * s, 0, 1)); o.va.deja = s > 0.5 && pos.y < 0.06; }      // la mano la suelta a 6 cm, que es lo que cabe entre ella y la mesa, y la hoja cae sola y se acuesta (1 ene; a 2 cm, la mano entraba 4 en la mesa)
        else { giro.copy(o.va.q).slerp(new THREE.Quaternion().setFromAxisAngle(RECARGA, recarga(pos.x, pos.z)), limitar(4 * s, 0, 1)); pos.add(v.set(0, PUNTA, 0).applyQuaternion(giro)); }
      } else {
        pos.lerpVectors(o.va.p, pos.clone(), s); giro.copy(o.va.q.clone().slerp(giro, s)); }
    }
    enMundo(o.nodo, pos, giro);
    if (id === "gotero") {                                 // la tapa va con el gotero: al salir da su media vuelta
      const fuera = o.lugar === "frasco" ? 0 : 1; o.giro += (fuera - o.giro) * 0.18; if (Math.abs(fuera - o.giro) < 0.002) o.giro = fuera;
      enMundo(tapa, v.set(0, TAPA, 0).applyQuaternion(giro).add(pos).clone(), giro.clone().multiply(new THREE.Quaternion().setFromAxisAngle(Y, 2.5 * o.giro)));
    }
  }

  // ---- lo que estorba y donde se deja. La platina se mueve: se pregunta en cada cuadro
  const enMano = () => M?.sostiene() ?? null;
  const solidos = [
    { id: "base", x: 0, y: MESA, z: -0.01, forma: { tipo: "caja", ancho: 0.13, alto: 0.0355, fondo: 0.18 } },
    { id: "brazo", x: 0, y: MESA, z: -0.066, forma: { tipo: "caja", ancho: 0.046, alto: 0.25, fondo: 0.07 } },
    { id: "cabeza", x: 0, y: 0.182, z: -0.017, forma: { tipo: "caja", ancho: 0.072, alto: 0.1, fondo: 0.07 } },
    { id: "tubo", x: 0, y: 0.225, z: 0.045, forma: { tipo: "caja", ancho: 0.032, alto: 0.09, fondo: 0.075 } },
    // la platina con lo que cuelga de ella (condensador, diafragma): por debajo no se pasa; al topar con la orilla, se libra por arriba
    { id: "platina", x: 0, y: 0.032, z: 0.001, forma: { tipo: "caja", ancho: 0.13, alto: 0.07, fondo: 0.142 }, acepta: (/** @type {any} */ o) => o.id === "laminilla" },
  ];
  const punta = { id: "objetivo", x: 0, y: 0, z: 0, forma: { tipo: "cilindro", radio: 0.012, alto: 0.4 } };      // el objetivo que está sobre el hueco: la laminilla entra por debajo
  if (conOjos && puntaObjetivo) solidos.push(punta);
  const obstaculos = () => { solidos[4].forma.alto = altoPlatina() - 0.0002 - solidos[4].y; if (conOjos && puntaObjetivo && enMano() === "laminilla") punta.y = puntaObjetivo(); else punta.y = 1; return solidos; };
  const superficies = () => [
    { id: "platina", ...enPlatina(), radio: 0.035, centra: false, acepta: (/** @type {any} */ o) => o.id === "laminilla" },
    { id: "caja", ...CAJA, radio: 0.04, centra: false, acepta: (/** @type {any} */ o) => o.id === "laminilla" },
    { id: "frasco", ...FRASCO, radio: 0.016, centra: false, acepta: (/** @type {any} */ o) => o.id === "gotero" },
    { id: "librito", ...LIBRITO, radio: 0.045, centra: false, acepta: (/** @type {any} */ o) => o.id === "papel" }];
  const gotaY = () => altoPlatina() + 0.0072;              // la punta, a 6 mm del cubreobjetos
  // la zona de cada objeto se contesta también al tomarlo (Maitl pregunta antes de darlo por tomado): si no, creería que
  // acaba de llegar a su frasco y bajaría la mano
  let pide = /** @type {string | null} */ (null);
  function zonas() {
    const id = enMano() ?? pide; if (!id) return [];
    if (id === "laminilla") { const a = enPlatina(); return [{ id: "platina", x: a.x, y: a.y, z: a.z, radio: conOjos ? 0.085 : 0.034, ...(conOjos ? { forma: { ancho: 0.075, fondo: 0.025 } } : {}), tol: conOjos ? 0.009 : 0.003, cerca: conOjos ? alzada() : 0.007 }, { id: "caja", ...CAJA, radio: 0.036, tol: 0.003, cerca: conOjos ? false : 0.007 }]; }      // desde los ojos se guarda con el botón: si la caja bajaba la mano al salir de ella, el dedo rápido la mandaba 8 cm a la izquierda
    const casa = id === "gotero" ? { id: "frasco", ...FRASCO, radio: 0.018, tol: 0.003, cerca: 0.007 } : { id: "librito", ...LIBRITO, radio: 0.034, tol: 0.003, cerca: 0.007 };
    if (id === "papel") return [{ id: "ocular", ...LENTE, radio: 0.02, tol: 0.012, cerca: 0.002, ...(conOjos ? { luz: ARO_LENTE, apagada: limpio } : {}) }, casa];
    lm.getWorldPosition(w);
    return O.laminilla.lugar === "platina" && E.laminilla ? [{ id: "gota", x: w.x, y: gotaY(), z: w.z + GOTA_Z, radio: 0.012, tol: 0.006, cerca: 0.001 }, casa] : [casa];
  }
  const alto = (/** @type {any} */ o) => (o.id === "papel" ? LENTE.y : o.id === "gotero" ? gotaY() : altoPlatina() + (conOjos ? LLEVA : 0.012));      // desde los ojos, más bajo parecía ir por debajo de la platina

  // ---- lo que pasa al dejarlo
  // Desde los ojos cuenta la punta que se ve, no la guía de Maitl (1 ene, Gato en su celular): la punta se detiene sobre la muestra y la guía seguía de largo con el dedo, así que nunca caía la gota
  const loQueSeVe = (/** @type {string} */ id) => (conOjos && O[id].lugar === "mano" && van[id] ? van[id].p : G[id].position), quieta = new THREE.Vector3(), antesVe = new THREE.Vector3();
  const sobreGota = () => { if (O.laminilla.lugar !== "platina" || !E.laminilla) return false; lm.getWorldPosition(w); const p = loQueSeVe("gotero"); return Math.hypot(p.x - w.x, p.z - w.z - GOTA_Z) < GOTA_M && Math.abs(p.y - gotaY()) < 0.02; };
  let gota = 0, goteo = false, frota = 0, tFrota = 0, limpio = false;
  const sobreDonde = (/** @type {any} */ s) => (s ? s.id : "mesa");
  function llego(id, donde, d) {
    const suyo = { laminilla: ["platina", "caja"], gotero: ["frasco"], papel: ["librito"] }[id].includes(donde);
    if (suyo) {
      if (id === "laminilla" && donde === "platina") E.lam = afuera.mete / afuera.largo;
      pasar(id, donde); M.encajar(id);
    } else pasar(id, "mesa");
    if (!O[id].va?.baja) S.suena(id === "laminilla" ? "laminilla.toca" : id === "gotero" ? "gotero.asienta" : "papel.toma");
    if (id === "laminilla" && donde === "caja") aviso("Laminilla guardada en su caja.");
    else if (id === "laminilla" && donde === "platina") aviso(E.pinza >= 0.5 ? "Deslízala por una orilla hasta el centro." : "Abre la pinza y deslízala por una orilla hasta el centro.");
    else if (!suyo && id === "laminilla" && d && d.rapidez >= (MATERIALES.vidrio.golpe_aviso_m_s ?? Infinity)) aviso("Se cayó la laminilla. El vidrio se rompe fácil: antes de soltarla, bájala con la flecha.");
    else if (!suyo && id === "gotero") aviso("El gotero acostado mancha la mesa: regrésalo a su frasco.");
    alGuardar?.(id, donde);
  }
  let espera = /** @type {string | null} */ (null);      // lo que lleva segundo y medio en la mano sin un dedo
  const M = crearMano({
    camara, lienzo, controles, escena, contenedor, boton, camaraKit: camaraKit && { conMano: (/** @type {any} */ m) => camaraKit.conMano(m) }, cambio, tacto,
    objetos: Object.keys(O).map((id) => ({ id, nodo: G[id], base: O[id].base, desde: () => {
      if (id === "laminilla" && O[id].lugar === "platina") return laPuesta();
      if (id === "laminilla") return CAJA; if (id === "gotero") return FRASCO; return { x: LIBRITO.x + 0.008, y: LIBRITO.y, z: LIBRITO.z + 0.002 };
    } })),
    mesa: { y: MESA, acepta: (/** @type {any} */ o) => o.id !== "gotero" }, limites: { x: [-0.2, 0.2], z: [-0.18, 0.27], yMax: 0.36 },
    alza, unaSenal: conOjos, superficies, obstaculos, zonas, plano: alto, activo, queToca, puede: (/** @type {any} */ o) => { pide = o.id; return puedeTomar(o.id); },
    alTomar: (o) => { gota = 0; goteo = false; frota = 0; tFrota = 0; limpio = false; pasar(o.id, "mano"); S.suena(o.id === "laminilla" ? "laminilla.toca" : o.id === "gotero" ? "gotero.asienta" : "papel.toma"); alTomar?.(o.id); },
    alPoner: (o, s, d) => llego(o.id, sobreDonde(s), d), alCaer: (o, d) => llego(o.id, sobreDonde(d.sup), d),
    alSalir: (o, z) => { if (z === "gota" && !conOjos) { gota = 0; goteo = false; } },
    alTocar: (/** @type {any} */ ev) => !!alTocar?.(ev),
    alEsperar: (/** @type {string | null} */ id) => { espera = id; cambio(); },
    alNegar: (o, m) => m !== "caja" && aviso(m === "mano_ocupada" ? "Ya traes algo en la mano: déjalo primero." : m === "aqui_no" ? `Aquí no se deja ${NOMBRE[o.id]}.` : m),
  });
  for (const id of Object.keys(O)) M.encajar(id);          // cada cosa empieza en su casa
  // 27 dic, mirando desde los ojos: solo suelta el botón de la interfaz (soltar, abajo). Dos toques o apoyar la cosa en algo no la sueltan (como en el molde)
  if (conOjos) M.nucleo.soltar = () => false;
  const CASA = /** @type {Record<string, string>} */ ({ laminilla: "caja", gotero: "frasco", papel: "librito" });

  const antes = new THREE.Vector3();
  return {
    M, lugar: (/** @type {string} */ id) => O[id].lugar,
    /** ¿La caja y el librito no hacen falta? La laminilla en la platina y el papel en su librito. */
    enOrden: () => O.laminilla.lugar === "platina" && O.papel.lugar === "librito" && !O.papel.va,
    mostrarPapel: (/** @type {boolean} */ si) => { papel.visible = si; }, tocables: () => papel.children.filter((n) => n.userData.cvObjeto),
    /** Suelta lo que se lleva: en su lugar de uso o, si no está ahí, regresa a donde vive. */
    soltar(/** @type {boolean} */ ahi) { const id = enMano(); if (id) llego(id, ahi && id === "laminilla" ? "platina" : CASA[id]); },
    /** Una cosa a su casa, esté donde esté. */
    regresar(/** @type {string} */ id) { llego(id, CASA[id]); },
    /** Lo que va de regreso a su casa, o null. */
    regresa: () => Object.keys(CASA).find((id) => O[id].va && !O[id].va.deja && O[id].lugar === CASA[id]) ?? null,
    /** Lo que sigue en la mano sin un dedo encima, desde hace segundo y medio, o null (Maitl). */
    espera: () => (espera && enMano() === espera ? espera : null),
    /** ¿Está encima de la platina? */
    sobrePlatina: () => enMano() === "laminilla" && M.nucleo.mano?.zona === "platina",
    esGotero: (/** @type {any} */ n) => { for (; n; n = n.parent) if (n === gotero || n === tapa) return true; return false; },
    /** dónde está lo que se lleva, o null: la laminilla, su guía de Maitl; el gotero y el papel, la punta y la hoja que se ven */
    llevado() { const id = enMano(); if (!id) return null; const p = loQueSeVe(id); return { id, x: p.x, y: p.y, z: p.z }; },
    /** La página necesita la laminilla en la platina (cajón, reinicio, controles alternativos). */
    aLaPlatina() { if (O.laminilla.lugar === "platina") return; pasar("laminilla", "platina"); M.encajar("laminilla"); },
    /** Todo a su casa (reinicio, reto). */
    reiniciar(laminilla = "platina") { for (const [id, l] of [["laminilla", laminilla], ["gotero", "frasco"], ["papel", "librito"]]) { M.encajar(id); pasar(id, l); O[id].va = null; } },
    /** Cada cuadro; dt en segundos. Regresa true si algo se movió. */
    cuadro(dt, t) {
      const id = enMano(); if (id) { antes.copy(G[id].position); antesVe.copy(loQueSeVe(id)); } if (conOjos && M.nucleo.mano) M.nucleo.mano.pone = false;
      const vivo = M.cuadro(dt);
      const z = M.nucleo.mano?.zona ?? null;
      // con el dedo puesto o sin él: la punta quieta sobre la muestra suelta su gota. No hay que levantar el dedo ni esperar a que se acerque la vista
      if (conOjos && id === "gotero") {
        const p = loQueSeVe("gotero"); if (!sobreGota()) { gota = 0; goteo = false; quieta.copy(p); } else if (p.distanceTo(quieta) > QUIETA_M) { gota = 0; quieta.copy(p); } else if (!goteo && listoGota()) { gota += dt; if (gota >= GOTEA_OJOS_S) { goteo = true; gotear(); } }
      } else if (id === "gotero" && z === "gota" && !goteo && listoGota()) { gota += dt; if (gota >= GOTEA_S) { goteo = true; gotear(); } }
      if (id === "papel" && !limpio && (conOjos ? loQueSeVe("papel").distanceTo(EN_LENTE) < LENTE_M : z === "ocular")) { const d = conOjos ? antesVe.distanceTo(loQueSeVe("papel")) : antes.distanceTo(G.papel.position); frota += d; tFrota += dt; if (frota > 0.002) S.mueve("papel.frota", d, 0.1); if (frota >= FROTA_M || tFrota >= FROTA_S) { limpio = true; limpiar(); } }
      let anima = false;
      for (const k of Object.keys(O)) { colocar(k, t); if (O[k].va || (k === "laminilla" && O[k].lugar === "mano" && O[k].falta)) anima = true; }
      if ((O.gotero.giro > 0 && O.gotero.giro < 1) || (conOjos && (id === "gotero" || id === "papel"))) anima = true;
      return vivo || anima;
    },
  };
}
