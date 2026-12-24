// Kit · Ollin · módulo de fluidos 1.0.0: cuánta agua mueve un objeto al meterlo en un tubo (docs/ollin-fluidos.md).
// Sin three ni DOM. Solo + − × ÷ (docs/motor.md §3).
//   · El nivel y lo sumergido dependen uno del otro: el agua sube porque entra el objeto, y al subir tapa más objeto. No se
//     repite la cuenta hasta acertar: el perfil es una línea quebrada, y en cada tramo el nivel sale de una ecuación de
//     primer grado, exacta.
//   · Empuje = densidad del agua × g × lo desplazado (Arquímedes). Lo que siente el hilo = peso − empuje.
//   M.sumergible("tubo1", { radio_cm: 1.29, agua_mL: 50, masa_g: 24, perfil: [[0, 0], [1, 2.1], …] });   perfil: [altura_cm, mL acumulados], de abajo a arriba
//   M.sumergible("tubo1", { base_cm: 12.3 });        la mano solo dice a qué altura del fondo está la parte más baja
//   M.ver("tubo1") → nivel_mL, nivel_cm, desplazado_mL, sumergido (0 a 1), dentro, cubierto, en_el_fondo, empuje_N, jala_N
// M.ver responde con lo que la mano acaba de pedir (el agua no se ve a brincos de 50 ms); los eventos salen en el paso siguiente.
import datos from "./datos/fluidos.json" with { type: "json" };

const G = datos.constantes.g_m_s2.valor, RHO = datos.constantes.agua_kg_m3.valor * 1e-3;      // g por mL
const VENTANA_S = 0.05;                                                    // la rapidez se promedia en este rato: la mano llega por cuadros, no por pasos
const ARRIBA = 1e6;                                                        // sin decir dónde está, el objeto está afuera (cm)
const FIJOS = ["radio_cm", "masa_g", "perfil"];
const num = (/** @type {any} */ v, /** @type {string} */ que, min = -Infinity) => {
  if (typeof v !== "number" || v - v !== 0) throw new Error(`Ollin: ${que} debe ser un número (llegó ${v})`);
  if (v < min) throw new Error(`Ollin: ${que} no puede ser menor que ${min} (llegó ${v})`);
  return v;
};

/** mL de objeto que hay de su punta hasta `s` cm arriba de ella. @param {number[][]} p @param {number} s */
export function volumenHasta(p, s) {
  if (s <= 0) return 0;
  for (let k = 1; k < p.length; k++) if (s < p[k][0]) return p[k - 1][1] + (p[k][1] - p[k - 1][1]) * (s - p[k - 1][0]) / (p[k][0] - p[k - 1][0]);
  return p[p.length - 1][1];
}
/**
 * Altura del agua (cm) con la punta del objeto a `base` cm del fondo: area × nivel = agua + volumenHasta(nivel − base).
 * En cada tramo la sección del objeto es constante, así que se despeja sin repetir la cuenta.
 * @param {number} area @param {number} agua @param {number[][]} p @param {number} base
 */
export function nivelCon(area, agua, p, base) {
  if (base * area >= agua) return agua / area;                             // la punta queda arriba del agua en reposo
  for (let k = 1; k < p.length; k++) {
    const [h0, v0] = p[k - 1], [h1, v1] = p[k];
    if (area * (base + h1) < agua + v1) continue;                          // el agua pasa de este tramo
    const sec = (v1 - v0) / (h1 - h0);
    return base + h0 + (agua + v0 - area * (base + h0)) / (area - sec);
  }
  return (agua + p[p.length - 1][1]) / area;                               // todo abajo del agua
}

/** @param {any} d @param {number} agua @param {number} base @param {any} o */
function medir(d, agua, base, o) {
  const nivel = nivelCon(d.area, agua, d.perfil, base), v = volumenHasta(d.perfil, nivel - base);
  o.nivel = nivel; o.v = v; o.dentro = base < nivel; o.cubierto = v >= d.total; o.fondo = base <= 0;
  return o;
}

/** @type {import("./nucleo.js").Modulo} */
export const fluidos = {
  id: "fluidos", version: "1.0.1", interfaz: 1, requiere: [],
  campos: {
    flu_agua: { unidad: "mL", inicial: 0 }, flu_base: { unidad: "cm", inicial: ARRIBA }, flu_antes: { unidad: "cm", inicial: ARRIBA }, flu_v: { unidad: "cm/s", inicial: 0 },
    flu_dentro: { unidad: "0/1", inicial: 0 }, flu_cubierto: { unidad: "0/1", inicial: 0 }, flu_fondo: { unidad: "0/1", inicial: 0 },
  },
  subpasos: 1,
  datos,
  eventos: {
    entra_al_agua: { umbral: true, entra: "la punta del objeto baja del nivel del agua (dato: rapidez con la que baja, en cm/s)", sale: "la punta sube del nivel", evento_salida: "sale_del_agua" },
    queda_cubierto: { umbral: true, entra: "todo el objeto queda abajo del agua (dato: mL desplazados)", sale: "algo asoma", evento_salida: "se_asoma",
      causa: (ctx, e, i) => { const m = ctx.mio, d = m.de[i]; return d ? { causa: "ya_no_hay_mas_objeto_que_meter", datos: { desplazado_mL: d.total, nivel_mL: e[m.oAgua + i] + d.total }, regla: "desplazado_mL == volumen del objeto", que_lo_cambiaria: [] } : null; } },
    toca_el_fondo: { umbral: true, entra: "la punta llega al fondo (dato: rapidez con la que baja, en cm/s)", sale: "la punta se separa del fondo", evento_salida: "deja_el_fondo" },
  },
  limites: [
    { que: "El agua está siempre a nivel: sin olas ni inercia", deja_de_valer: "se quiere la ola o la salpicadura", hace: "las dibuja la pieza con la rapidez que trae el evento" },
    { que: "Un tubo recto y un objeto por tubo", deja_de_valer: "vaso cónico, o dos objetos en el mismo tubo", hace: "no se simula; dos objetos son dos perfiles sumados por la pieza" },
    { que: "El tubo no tiene orilla", deja_de_valer: "el agua se derrama", hace: "el nivel sigue subiendo: la pieza compara nivel_mL con lo que le cabe" },
    { que: "La forma es una línea quebrada", deja_de_valer: "el perfil trae pocos puntos en una parte muy curva", hace: "el volumen total es exacto; a medio meter, tan fino como el perfil" },
    { que: "La mano pone la altura; el objeto no cae solo ni flota solo", deja_de_valer: "se suelta el hilo", hace: "la pieza mueve base_cm; con jala_N en cero el objeto flotaría y se dice en `flota`" },
    { que: "Agua limpia a 20 °C", deja_de_valer: "otro líquido o agua salada", hace: "el volumen no cambia; el empuje sí" },
  ],

  armar(ctx) {
    const N = ctx.N, ents = ctx.entidades;
    /** @type {Record<string, any>} */
    const m = ctx.mio = { de: /** @type {any[]} */ (new Array(N).fill(null)), todos: /** @type {number[]} */ ([]), t: {} };
    for (const k of ["agua", "base", "antes", "v", "dentro", "cubierto", "fondo"]) m["c_" + k] = ctx.campo("flu_" + k);
    m.evs = {}; for (const k of ["entra_al_agua", "sale_del_agua", "queda_cubierto", "se_asoma", "toca_el_fondo", "deja_el_fondo"]) m.evs[k] = ctx.evento(k);
    for (let i = 0; i < N; i++) {
      if (ents[i].clase !== "sumergible") continue;
      const p = ents[i].props, id = ents[i].id;
      for (const k of [...FIJOS, "agua_mL"]) if (p[k] === undefined) throw new Error(`Ollin: falta un dato: ${id}.${k}`);
      const r = num(p.radio_cm, `${id}.radio_cm`), masa = num(p.masa_g, `${id}.masa_g`, 0), per = p.perfil;
      if (!(r > 0)) throw new Error(`Ollin: ${id}.radio_cm debe ser mayor que cero`);
      if (!Array.isArray(per) || per.length < 2 || num(per[0][0], `${id}.perfil`) !== 0 || num(per[0][1], `${id}.perfil`) !== 0) throw new Error(`Ollin: ${id}.perfil empieza en [0, 0] (la punta) y lleva por lo menos dos puntos`);
      const area = 3.141592653589793 * r * r;
      for (let k = 1; k < per.length; k++) {
        const dh = num(per[k][0], `${id}.perfil`) - per[k - 1][0], dv = num(per[k][1], `${id}.perfil`) - per[k - 1][1];
        if (!(dh > 0) || dv < 0) throw new Error(`Ollin: ${id}.perfil va de abajo a arriba y el volumen nunca baja (punto ${k})`);
        if (dv >= area * dh) throw new Error(`Ollin: «${id}» no cabe en su tubo: entre ${per[k - 1][0]} y ${per[k][0]} cm es tan ancho como él`);
      }
      const perfil = per.map((/** @type {number[]} */ q) => [q[0], q[1]]), total = perfil[perfil.length - 1][1];
      if (!(total > 0)) throw new Error(`Ollin: ${id}.perfil no tiene volumen`);
      m.de[i] = { area, perfil, total, alto: perfil[perfil.length - 1][0], peso: masa * 1e-3 * G }; m.todos.push(i);
    }
    m.alfa = ctx.dtS >= VENTANA_S ? 1 : ctx.dtS / VENTANA_S;
  },
  iniciar(ctx) {
    const m = ctx.mio, N = ctx.N, o = (/** @type {number} */ c) => ctx.oCam + c * N;
    m.oAgua = o(m.c_agua); m.oBase = o(m.c_base); m.oAntes = o(m.c_antes); m.oV = o(m.c_v); m.oDentro = o(m.c_dentro); m.oCubierto = o(m.c_cubierto); m.oFondo = o(m.c_fondo);
    m.mano = new Float64Array(2 * N);                                      // [agua, base] que la mano ya pidió y el paso todavía no recoge
  },
  derivar(ctx, e) {
    const m = ctx.mio;
    for (const i of m.todos) {
      const q = medir(m.de[i], e[m.oAgua + i], e[m.oBase + i], m.t);
      e[m.oAntes + i] = e[m.oBase + i]; e[m.oV + i] = 0; e[m.oDentro + i] = q.dentro ? 1 : 0; e[m.oCubierto + i] = q.cubierto ? 1 : 0; e[m.oFondo + i] = q.fondo ? 1 : 0;
      m.mano[2 * i] = e[m.oAgua + i]; m.mano[2 * i + 1] = e[m.oBase + i];
    }
  },

  paso(ctx, e, dt) {
    const m = ctx.mio, V = m.evs;
    for (let n = 0; n < m.todos.length; n++) {
      const i = m.todos[n]; if (e[ctx.oCuar + i]) continue;
      const base = e[m.oBase + i], q = medir(m.de[i], e[m.oAgua + i], base, m.t);
      m.mano[2 * i] = e[m.oAgua + i]; m.mano[2 * i + 1] = base;
      const v = e[m.oV + i] += ((e[m.oAntes + i] - base) / dt - e[m.oV + i]) * m.alfa, baja = v > 0 ? v : 0;      // hacia abajo, positiva
      e[m.oAntes + i] = base;
      const marca = (/** @type {number} */ o, /** @type {boolean} */ si, /** @type {number} */ entra, /** @type {number} */ sale, /** @type {number} */ dato) => {
        if (si === (e[o + i] === 1)) return; e[o + i] = si ? 1 : 0; ctx.emitir(si ? entra : sale, i, dato);
      };
      marca(m.oDentro, q.dentro, V.entra_al_agua, V.sale_del_agua, q.dentro ? baja : v < 0 ? -v : 0);
      marca(m.oCubierto, q.cubierto, V.queda_cubierto, V.se_asoma, q.v);
      marca(m.oFondo, q.fondo, V.toca_el_fondo, V.deja_el_fondo, q.fondo ? baja : v < 0 ? -v : 0);
    }
  },

  vista(ctx, e, i, o) {
    const m = ctx.mio, d = m.de[i]; if (!d) return o;
    const agua = m.mano[2 * i], base = m.mano[2 * i + 1], q = medir(d, agua, base, m.t), empuje = q.v * RHO * 1e-3 * G, jala = d.peso - empuje;
    o.nivel_mL = agua + q.v; o.nivel_cm = q.nivel; o.agua_mL = agua; o.base_cm = base; o.desplazado_mL = q.v; o.sumergido = q.v / d.total;
    o.dentro = q.dentro; o.cubierto = q.cubierto; o.en_el_fondo = q.fondo; o.rapidez_cm_s = e[m.oV + i];
    o.peso_N = d.peso; o.empuje_N = empuje; o.jala_N = jala > 0 ? jala : 0; o.flota = jala <= 0;
    return o;
  },
  planos(ctx, plano) {
    const m = ctx.mio, t = {};
    for (const i of m.todos) {
      const id = ctx.entidades[i].id, d = m.de[i], q = () => medir(d, m.mano[2 * i], m.mano[2 * i + 1], t);
      plano(`${id}_nivel_mL`, () => m.mano[2 * i] + q().v); plano(`${id}_desplazado_mL`, () => q().v); plano(`${id}_sumergido`, () => q().v / d.total);
      plano(`${id}_dentro`, () => q().dentro); plano(`${id}_cubierto`, () => q().cubierto); plano(`${id}_en_el_fondo`, () => q().fondo);
    }
  },
  invariantes(ctx, e, malos) {
    const m = ctx.mio; let n = 0;
    for (const i of m.todos) if (!e[ctx.oCuar + i] && (e[m.oBase + i] - e[m.oBase + i] !== 0 || !(e[m.oAgua + i] >= 0))) { malos[i] = 1; n++; }
    return n;
  },

  acciones: {
    sumergible: {
      definir(/** @type {any} */ def, /** @type {string} */ id, /** @type {any} */ q = {}) { if (!def.tiene(id)) def.entidad(id, { deposito: true, clase: "sumergible", props: q }); },
      preparar(/** @type {any} */ ctx, /** @type {string} */ id, /** @type {any} */ q = {}) {
        const i = ctx.indice(id), x = ctx.entidades[i], m = ctx.mio, v = [i, 0, 0, 0];      // qué viene (1 agua, 2 base) y sus valores
        if (x.clase !== "sumergible") throw new Error(`Ollin: «${id}» no es un sumergible`);
        for (const k of Object.keys(q)) {
          if (k === "agua_mL") { v[1] |= 1; v[2] = num(q[k], k, 0); }
          else if (k === "base_cm") { v[1] |= 2; const b = num(q[k], k); v[3] = b < 0 ? 0 : b; }      // el fondo detiene al objeto
          else if (FIJOS.includes(k)) { if (JSON.stringify(x.props[k]) !== JSON.stringify(q[k])) throw new Error(`Ollin: ${k} de «${id}» se declara en la primera llamada y ya no cambia`); }
          else throw new Error(`Ollin: sumergible no entiende «${k}»`);
        }
        if (m.mano) { if (v[1] & 1) m.mano[2 * i] = v[2]; if (v[1] & 2) m.mano[2 * i + 1] = v[3]; }
        return v;
      },
      aplicar(/** @type {any} */ ctx, /** @type {Float64Array} */ e, /** @type {number[]} */ v) { const m = ctx.mio; if (v[1] & 1) e[m.oAgua + v[0]] = v[2]; if (v[1] & 2) { if (e[m.oBase + v[0]] === ARRIBA) e[m.oAntes + v[0]] = v[3]; e[m.oBase + v[0]] = v[3]; } },      // ponerlo por primera vez no es moverlo
    },
  },
};
