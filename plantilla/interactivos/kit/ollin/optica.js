// Kit · Ollin · módulo de óptica 1.1.0: microscopio y estereoscopio (docs/ollin-optica.md). Sin three ni DOM; solo + − × ÷.
// No avanza por pasos (docs/motor.md §8.5): la mano mueve algo (revólver, platina, iris, lámpara, aceite) y lo que se
// ve se calcula al leerlo con M.ver(id). Un instrumento es un ocular, una lista de objetivos y, si la luz llega por
// debajo, un condensador con iris; sin condensador es de luz incidente (el estereoscopio).
//   aumento total   M = M objetivo × M ocular                                   campo visto = número de campo ÷ M objetivo
//   apertura        NA = n sen α, así que nunca pasa del índice n del medio: en seco (aire) no pasa de ≈ 1.0. El 1.25
//                   de un objetivo de inmersión solo cuenta con aceite entre la laminilla y el objetivo; el del
//                   condensador, solo con aceite también entre el condensador y la laminilla
//   resolución      d = 1.22 λ ÷ (NA objetivo + NA condensador) si el condensador da menos que el objetivo;
//                   si da lo mismo o más, d = 0.61 λ ÷ NA objetivo: abrirlo de más no mejora la resolución
//   profundidad     λ n ÷ NA² + n e ÷ (M objetivo × NA)          (e = detector_um; con 0 queda solo el término de onda)
//   luz             lámpara × 10⁴ × (NA que ilumina ÷ M objetivo)², con NA que ilumina = la menor de condensador y objetivo
//   enfoque         desenfoque = platina − foco; distancia libre = distancia de trabajo − desenfoque. Si llega a 0, el
//                   objetivo toca la laminilla: la platina no sube más y sale el evento «toca_laminilla»
//   revólver        si la platina está más arriba de lo que admite el objetivo nuevo, este pega de lado y no entra:
//                   se queda el anterior, la platina no se mueve y sale el evento «no_entra» (1.1.0)
//   aceite          solo cuenta si la gota toca el objetivo de inmersión (distancia libre menor que gota_um) (1.1.0)
// La mesa empieza con el primer objetivo, la platina abajo (0), el iris abierto y la lámpara apagada.
import datos from "./datos/optica.json" with { type: "json" };

const LAMBDA_UM = datos.constantes.longitud_de_onda_um.valor, BRILLO = datos.constantes.brillo_escala.valor;
const N_AIRE = datos.indices.aire.valor, N_ACEITE = datos.indices.aceite.valor;
const AUMENTO_UTIL = 1000;                // aumento total útil: hasta 1000 × NA (MicroscopyU, «Useful Magnification Range»)
// lo que pone la mano: [nombre, factor a lo guardado, mínimo, máximo]. El lugar en la lista es su casilla
/** @type {[string, number, number, number][]} */
const ENTRADAS = [["objetivo", 1, 0, Infinity], ["platina_um", 1e-6, -Infinity, Infinity], ["iris", 1, 0, 1], ["lampara", 1, 0, 1], ["aceite", 1, 0, 1], ["aceite_condensador", 1, 0, 1]];
const OBJ = 0, PLATINA = 1, IRIS = 2, LAMPARA = 3, ACEITE = 4, ACEITE_COND = 5, LIMPIAR = 6;
const FIJOS = ["ocular", "objetivos", "condensador", "foco_um", "detector_um", "gota_um"];
const fin = (/** @type {number} */ v) => v - v === 0;
const num = (/** @type {any} */ v, /** @type {string} */ que, min = -Infinity, max = Infinity) => {
  if (typeof v !== "number" || !fin(v)) throw new Error(`Ollin: ${que} debe ser un número (llegó ${v})`);
  if (v < min || v > max) throw new Error(`Ollin: ${que} debe estar entre ${min} y ${max} (llegó ${v})`);
  return v;
};
const menor = (/** @type {number} */ a, /** @type {number} */ b) => (a < b ? a : b);

// La platina no pasa de donde el objetivo toca la laminilla; un objetivo seco que entra a la gota de aceite se mancha
/** @param {any} ctx @param {Float64Array} e @param {number} i */
function acomodar(ctx, e, i) {
  const m = ctx.mio, d = m.de[i], o = d.objetivos[e[m.oE[OBJ] + i]], tope = d.foco + o.trabajo;
  if (e[m.oE[PLATINA] + i] > tope) { e[m.oE[PLATINA] + i] = tope; if (!e[m.oChoca + i]) { e[m.oChoca + i] = 1; ctx.emitir(m.evs.toca_laminilla, i, o.aumento); } }
  else if (e[m.oE[PLATINA] + i] < tope) e[m.oChoca + i] = 0;
  if (e[m.oE[ACEITE] + i] && !o.inmersion && !e[m.oMancha + i] && tope - e[m.oE[PLATINA] + i] < d.gota) { e[m.oMancha + i] = 1; ctx.emitir(m.evs.se_mancha, i, o.aumento); }
}

/** @type {import("./nucleo.js").Modulo} */
export const optica = {
  id: "optica", version: "1.1.0", interfaz: 1, requiere: [],
  campos: {
    opt_objetivo: { unidad: "índice", inicial: 0 }, opt_platina_m: { unidad: "m", inicial: 0 }, opt_iris: { unidad: "0–1", inicial: 1 }, opt_lampara: { unidad: "0–1", inicial: 0 },
    opt_aceite: { unidad: "0/1", inicial: 0 }, opt_aceite_cond: { unidad: "0/1", inicial: 0 }, opt_choca: { unidad: "0/1", inicial: 0 }, opt_manchado: { unidad: "0/1", inicial: 0 },
  },
  subpasos: 1,
  datos,
  eventos: {
    toca_laminilla: { umbral: true, atencion: true, entra: "la platina sube hasta que la distancia libre llega a 0 (dato: el aumento del objetivo)", sale: "la platina baja" },
    no_entra: { atencion: true, entra: "se pide un objetivo y la platina está más arriba de lo que admite: no entra y se queda el anterior (dato: el aumento del que no entró). Hay que bajar la platina y volver a girar" },
    se_mancha: { entra: "un objetivo seco queda a menos de gota_um de la laminilla con aceite (dato: su aumento); se quita con { limpiar: true }" },
  },
  limites: [
    { que: "Cuentas de libro con la apertura de cada objetivo (no se trazan rayos)", deja_de_valer: "aberraciones, lentes sucias, cubreobjetos de otro grosor", hace: "no se simula; la imagen es la ideal de esa apertura" },
    { que: "Sin aceite, un objetivo de inmersión se queda en la apertura límite del aire (≈ 1.0)", deja_de_valer: "siempre: los rayos que no entran se reflejan dentro del vidrio y degradan la resolución (primer de Molecular Expressions, «Immersion Media»), sin fórmula", hace: "se avisa en no_se_simula; cuánto más emborrona u oscurece no tiene fuente: la pieza no lo dibuja como dato" },
    { que: "El iris abre la apertura del condensador en proporción (iris × apertura)", deja_de_valer: "se quiere el iris real del modelo", hace: "supuesto, «verificar» con la ficha del condensador" },
    { que: "La luz sigue (NA ÷ M)² con la apertura que ilumina", deja_de_valer: "luz incidente del estereoscopio (depende de la lámpara y de la muestra); filtros", hace: "MicroscopyU da la fórmula para luz transmitida con el condensador igualado; el recorte por el iris y el caso incidente son extensión propia, «verificar»" },
    { que: "El contraste y la ganancia de profundidad al cerrar el iris no se calculan", deja_de_valer: "siempre que se cierre el iris", hace: "se entrega iris_sobre_objetivo. Cualitativo y con fuente (Evident, «Köhler Illumination»; Leica): abierto de más hay resplandor y se pierde contraste; cerrado de más se pierde resolución; el iris no es para regular el brillo. Sin fórmula: no se dibuja como dato. MicroscopyU dice que la profundidad crece «hasta un factor de 2»" },
    { que: "Objetivos parfocales: el plano de foco es el mismo para todos", deja_de_valer: "error de parfocalidad del modelo real", hace: "sin dato («verificar»); se afina con la ficha de cada modelo" },
    { que: "El objetivo manchado de aceite solo es una bandera", deja_de_valer: "se quiere cuánto emborrona", hace: "no hay dato: la pieza lo dibuja" },
    { que: "Una sola longitud de onda (550 nm, verde)", deja_de_valer: "filtros de color, luz azul o roja", hace: "no se simula" },
  ],

  armar(ctx) {
    const N = ctx.N, ents = ctx.entidades;
    /** @type {Record<string, any>} */
    const m = ctx.mio = { de: /** @type {any[]} */ (new Array(N).fill(null)), todos: /** @type {number[]} */ ([]) };
    m.cE = ["objetivo", "platina_m", "iris", "lampara", "aceite", "aceite_cond", "choca", "manchado"].map((k) => ctx.campo("opt_" + k));
    m.evs = { toca_laminilla: ctx.evento("toca_laminilla"), se_mancha: ctx.evento("se_mancha"), no_entra: ctx.evento("no_entra") };
    for (let i = 0; i < N; i++) {
      if (ents[i].clase !== "optico") continue;
      const p = ents[i].props, id = ents[i].id;
      const dato = (/** @type {any} */ de, /** @type {string} */ k, /** @type {string} */ que, min = 0, positivo = true) => { if (de?.[k] === undefined) throw new Error(`Ollin: falta un dato: ${id}.${que}`); const v = num(de[k], `${id}.${que}`, min); if (positivo && !(v > 0)) throw new Error(`Ollin: ${id}.${que} debe ser mayor que cero (llegó ${v})`); return v; };
      if (!Array.isArray(p.objetivos) || !p.objetivos.length) throw new Error(`Ollin: falta un dato: ${id}.objetivos`);
      const objetivos = p.objetivos.map((/** @type {any} */ o, /** @type {number} */ k) => ({ aumento: dato(o, "aumento", `objetivos[${k}].aumento`), apertura: dato(o, "apertura", `objetivos[${k}].apertura`), trabajo: dato(o, "distancia_trabajo_mm", `objetivos[${k}].distancia_trabajo_mm`) * 1e-3, inmersion: o.inmersion === true }));
      m.de[i] = {
        objetivos, ocular: dato(p.ocular, "aumento", "ocular.aumento"), campo_mm: dato(p.ocular, "campo_mm", "ocular.campo_mm"),
        cond: p.condensador === undefined ? 0 : dato(p.condensador, "apertura", "condensador.apertura"),
        foco: dato(p, "foco_um", "foco_um", -Infinity, false) * 1e-6, detector_um: dato(p, "detector_um", "detector_um", 0, false),
        gota: objetivos.some((/** @type {any} */ o) => o.inmersion) ? dato(p, "gota_um", "gota_um") * 1e-6 : 0,
      };
      m.todos.push(i);
    }
  },
  iniciar(ctx) {
    const m = ctx.mio, o = m.cE.map((/** @type {number} */ c) => ctx.oCam + c * ctx.N);
    m.oE = o.slice(0, 6); m.oChoca = o[6]; m.oMancha = o[7];
  },
  derivar(ctx, e) { for (const i of ctx.mio.todos) acomodar(ctx, e, i); },
  paso() {},                                 // nada avanza con el tiempo: todo cambia en la acción de la mano

  vista(ctx, e, i, o) {
    const m = ctx.mio, d = m.de[i]; if (!d) return o;
    const k = e[m.oE[OBJ] + i], ob = d.objetivos[k], aceite = e[m.oE[ACEITE] + i] === 1;
    const inmerso = ob.inmersion && aceite && d.foco + ob.trabajo - e[m.oE[PLATINA] + i] < d.gota;      // la gota tiene que tocar el objetivo
    const n = inmerso ? N_ACEITE : N_AIRE, na = menor(ob.apertura, n);
    const nac = d.cond ? menor(e[m.oE[IRIS] + i] * d.cond, e[m.oE[ACEITE_COND] + i] ? N_ACEITE : N_AIRE) : 0;
    const prof = LAMBDA_UM * n / (na * na) + n * d.detector_um / (ob.aumento * na);
    const des = (e[m.oE[PLATINA] + i] - d.foco) * 1e6, ilumina = d.cond ? menor(nac, na) : na, r = ilumina / ob.aumento;
    o.objetivo = k; o.aumento_objetivo = ob.aumento; o.aumento_total = ob.aumento * d.ocular; o.campo_mm = d.campo_mm / ob.aumento;
    o.medio = inmerso ? "aceite" : "aire"; o.apertura_nominal = ob.apertura; o.apertura = na; o.apertura_condensador = d.cond ? nac : null;
    o.resolucion_um = d.cond && nac < na ? 1.22 * LAMBDA_UM / (na + nac) : 0.61 * LAMBDA_UM / na;
    o.profundidad_campo_um = prof; o.aumento_vacio = o.aumento_total > AUMENTO_UTIL * na;
    o.platina_um = e[m.oE[PLATINA] + i] * 1e6; o.desenfoque_um = des; o.desenfoque_en_profundidades = (des < 0 ? -des : des) / (prof / 2); o.en_foco = o.desenfoque_en_profundidades <= 1;
    o.distancia_libre_um = ob.trabajo * 1e6 - des; o.choca = e[m.oChoca + i] === 1;
    o.iris = e[m.oE[IRIS] + i]; o.lampara = e[m.oE[LAMPARA] + i]; o.luz = e[m.oE[LAMPARA] + i] * BRILLO * r * r; o.iris_sobre_objetivo = d.cond ? nac / na : null;
    o.aceite = aceite; o.aceite_condensador = e[m.oE[ACEITE_COND] + i] === 1; o.manchado = e[m.oMancha + i] === 1;
    o.no_se_simula = ob.inmersion && !inmerso ? "objetivo de inmersión sin aceite que lo toque: la apertura queda en el límite del aire; los reflejos dentro del vidrio, que degradan más la imagen, no se simulan"
      : o.manchado ? "objetivo seco manchado de aceite: cuánto emborrona no se simula" : null;
    return o;
  },

  planos(ctx, plano) {
    const m = ctx.mio, /** @type {any} */ o = {};
    for (const i of m.todos) {
      const id = ctx.entidades[i].id;
      for (const k of ["objetivo", "aumento_total", "apertura", "resolucion_um", "en_foco", "luz", "choca", "manchado"]) plano(`${id}_${k}`, (e) => optica.vista?.(ctx, e, i, o)[k]);
    }
  },

  invariantes(ctx, e, malos) {
    const m = ctx.mio; let n = 0;
    for (let k = 0; k < m.todos.length; k++) { const i = m.todos[k]; if (!e[ctx.oCuar + i] && !fin(e[m.oE[PLATINA] + i])) { malos[i] = 1; n++; } }
    return n;
  },

  acciones: {
    /** M.optico(id, { ocular, objetivos, condensador, foco_um, detector_um, gota_um }) lo declara; después { objetivo, platina_um, iris, lampara, aceite, aceite_condensador, limpiar } */
    optico: {
      definir(def, id, q = {}) { if (!def.tiene(id)) def.entidad(id, { deposito: true, clase: "optico", props: q }); },
      preparar(ctx, id, q = {}) {
        const i = ctx.indice(id), x = ctx.entidades[i], d = ctx.mio.de[i];
        if (!d) throw new Error(`Ollin: «${id}» no es un instrumento óptico`);
        const v = [i, 0, ...ENTRADAS.map(() => 0)];                     // v[1]: qué entradas vienen (un bit por casilla)
        for (const k of Object.keys(q)) {
          const j = ENTRADAS.findIndex((c) => c[0] === k);
          if (j >= 0) {
            const val = typeof q[k] === "boolean" ? +q[k] : q[k];
            v[1] |= 1 << j; v[2 + j] = num(val, k, ENTRADAS[j][2], j === OBJ ? d.objetivos.length - 1 : ENTRADAS[j][3]) * ENTRADAS[j][1];
            if ((j === OBJ || j === ACEITE || j === ACEITE_COND) && val !== (val | 0)) throw new Error(`Ollin: ${k} debe ser entero (llegó ${val})`);
          } else if (k === "limpiar") { if (q[k] === true) v[1] |= 1 << LIMPIAR; }
          else if (FIJOS.includes(k)) { if (JSON.stringify(x.props[k]) !== JSON.stringify(q[k])) throw new Error(`Ollin: ${k} de «${id}» se declara completo en la primera llamada y ya no cambia`); }
          else throw new Error(`Ollin: optico no entiende «${k}»`);
        }
        return v;
      },
      aplicar(ctx, e, v) {
        const m = ctx.mio, i = v[0];
        // el revólver primero: el objetivo nuevo solo entra si cabe con la platina donde va a quedar (la que llega en
        // esta llamada o, si no llega, la que hay)
        if (v[1] & 1 && v[2] !== e[m.oE[OBJ] + i]) {
          const d = m.de[i], o = d.objetivos[v[2]], platina = v[1] & (1 << PLATINA) ? v[2 + PLATINA] : e[m.oE[PLATINA] + i];
          if (platina > d.foco + o.trabajo) ctx.emitir(m.evs.no_entra, i, o.aumento); else e[m.oE[OBJ] + i] = v[2];
        }
        for (let j = 1; j < ENTRADAS.length; j++) if (v[1] & (1 << j)) e[m.oE[j] + i] = v[2 + j];
        if (v[1] & (1 << LIMPIAR)) e[m.oMancha + i] = 0;
        acomodar(ctx, e, i);
      },
    },
  },
};
