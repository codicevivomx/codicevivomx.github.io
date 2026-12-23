// Kit · lo que hay dentro de un recipiente, sin dibujo (no usa three: se prueba en node). Lo dibuja liquido.js.
// Sirve a separar mezclas (decantar, filtrar, evaporar) y a medir pH (gotas, tiras, neutralizar), con los datos de
// plantilla/datos-instrumentos/sustancias.json del carril C.
//
// Un contenido guarda el líquido por sustancia base (mL), los sólidos que no se disuelven (g, con la fracción que anda
// en suspensión), lo disuelto (g) y la temperatura. «agua_con_arena» entra como agua + arena; al filtrarla pasa agua y
// la arena se queda: `identificar()` vuelve a buscar en sustancias.json la que corresponde (agua, agua_con_sal…).
//
//   const S = indiceSustancias(json)            · sustancias por id
//   const c = crearContenido(S, { sustancia: "agua_con_arena", mL: 150, gramos: { arena: 20 } })
//   c.agitar(); c.paso(dt)                      · turbio al agitar, se aclara al reposar (reposo_s de la sustancia)
//   destino.agregar(c.sacar(20))                · verter 20 mL (se conserva todo: líquido, suspendido, disuelto, calor)
//   c.apariencia() → { color, opacidad, turbidez } · c.ph() · c.identificar() → id · c.sedimento() → g asentados
//   c.calentar(dt, W) · c.enfriar(dt) · c.costra() → g de sólido que queda al secarse (sal, arena)
//   alturaPorVolumen(tabla, mL) / volumenPorAltura(tabla, m) · tabla `nivel_por_volumen.tabla` de cada recipiente
//   colorDePH(ph, carta) · phDeMezcla([[ph, mL], …]) · seguir(valor, objetivo, tau, dt) (lecturas con retardo)
//
// UNA SOLA CUENTA (docs/ollin-materia.md, parte A): con `mundo: { M, id, transito, densidad_g_mL }` el contenido es una
// fachada del recipiente `id` de un mundo de Ollin (módulos termico y materia). No guarda nada: `partes`, `solidos`,
// `disuelto`, `cristales`, `temperatura` y `suspendido` se leen del libro de masa del térmico, y `agregar` y `sacar`
// son asientos de ese libro (M.poner y M.pasar). Lo que `sacar` entrega viaja por el recipiente `transito` hasta que otro
// contenido lo recibe con `agregar`: lo que nadie recibe se queda ahí, a la vista, en vez de desaparecer.
// `calentar`, `enfriar`, `evaporar`, `paso` y escribir `temperatura` o `suspendido` ya no hacen cuentas (el calor, el
// vapor y el asentamiento son de Ollin): se cuentan en `ignoradas`. Sin `mundo`, todo sigue como antes.

// ---------------------------------------------------------------- tabla volumen ↔ altura (interpolación lineal)
export function alturaPorVolumen(tabla, mL) {
  if (!tabla?.length) return 0;
  if (mL <= tabla[0][0]) return tabla[0][1];
  for (let i = 1; i < tabla.length; i++) {
    const [v1, h1] = tabla[i], [v0, h0] = tabla[i - 1];
    if (mL <= v1) return h0 + ((h1 - h0) * (mL - v0)) / (v1 - v0);
  }
  return tabla[tabla.length - 1][1];
}
export function volumenPorAltura(tabla, h) {
  if (!tabla?.length) return 0;
  if (h <= tabla[0][1]) return tabla[0][0];
  for (let i = 1; i < tabla.length; i++) {
    const [v1, h1] = tabla[i], [v0, h0] = tabla[i - 1];
    if (h <= h1) return v0 + ((v1 - v0) * (h - h0)) / (h1 - h0);
  }
  return tabla[tabla.length - 1][0];
}

// ---------------------------------------------------------------- color (mezcla en espacio lineal)
const lin = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const srgb = (c) => (c <= 0.0031308 ? c * 12.92 : 1.055 * c ** (1 / 2.4) - 0.055);
export const hexALineal = (hex) => { const n = parseInt(String(hex).replace("#", ""), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((x) => lin(x / 255)); };
export const linealAHex = (c) => c.map((x) => Math.round(Math.min(1, Math.max(0, srgb(x))) * 255).toString(16).padStart(2, "0")).join("").toUpperCase();
// [[hex, peso], …] → hex
export function mezclarColores(lista) {
  let t = 0; const r = [0, 0, 0];
  for (const [hex, w] of lista) { if (!(w > 0) || !hex) continue; const c = hexALineal(hex); for (let i = 0; i < 3; i++) r[i] += c[i] * w; t += w; }
  return t ? linealAHex(r.map((x) => x / t)) : null;
}

// ---------------------------------------------------------------- pH
// Modelo sencillo de neutralización (sin amortiguadores; los productos se toman como neutros, p. ej. el CO₂ del
// bicarbonato se va):
//  · cada parte aporta sus equivalentes (mol/L × mL): `neto` si la sustancia trae `acido_neto_mol_L` (+ ácido, − base;
//    los débiles guardan mucho más de lo que dice su pH: vinagre +0.83, bicarbonato −0.23) o, si no, [H⁺] − [OH⁻] de su pH
//    como si fuera fuerte;
//  · ácido y base se neutralizan uno a uno; lo que sobra, diluido en todo el volumen, da el pH;
//  · lo que sobra se comporta como el débil (o fuerte) que lo puso: su constante sale de su propio pH y su `neto`
//    (Ka = [H⁺]² / (C − [H⁺]); Kb igual con [OH⁻]), así cada sustancia sola da exactamente el pH de su ficha.
// Vinagre con bicarbonato: al ir agregando bicarbonato el pH sube y llega a 7 cuando los equivalentes se igualan.
// partes: [[ph, mL, neto?], …]
const KW = 1e-14, FUERTE = 1e3;                      // constante de un ácido o base fuerte (se disocia todo)
function constante(ph, neto) {                       // → { eq: equivalentes por mL (+ ácido, − base), k: Ka o Kb }
  const h = 10 ** -ph, oh = 10 ** (ph - 14);
  if (neto > 0 && ph < 7 && neto > h) return { eq: neto, k: (h * h) / (neto - h) };
  if (neto < 0 && ph > 7 && -neto > oh) return { eq: neto, k: (oh * oh) / (-neto - oh) };
  return { eq: h - oh, k: FUERTE };
}
export function phDeMezcla(partes) {
  let v = 0, neto = 0, lnA = 0, wA = 0, lnB = 0, wB = 0;
  for (const [ph, mL, n] of partes) {
    if (!(mL > 0) || ph == null) continue;
    const { eq, k } = constante(ph, n);
    v += mL; neto += eq * mL;
    if (eq > 0) { lnA += Math.log(k) * eq * mL; wA += eq * mL; } else if (eq < 0) { lnB += Math.log(k) * -eq * mL; wB += -eq * mL; }
  }
  if (!v) return null;
  const c = Math.abs(neto) / v, k = neto > 0 ? Math.exp(lnA / wA) : neto < 0 ? Math.exp(lnB / wB) : 1;
  const x = c > 0 ? (-k + Math.sqrt(k * k + 4 * k * c)) / 2 : 0;   // [H⁺] (o [OH⁻]) del débil que sobra: x² / (c − x) = k
  const y = (x + Math.sqrt(x * x + 4 * KW)) / 2;                    // más el agua
  return neto >= 0 ? -Math.log10(y) : 14 + Math.log10(y);
}
// carta: `carta_de_colores` de tiras-ph.json ({ colores: { "1": hex, … } }) → hex del entero más cercano
export function colorDePH(ph, carta) {
  const ks = Object.keys(carta?.colores || {}).map(Number).sort((a, b) => a - b);
  if (!ks.length || ph == null) return carta?.papel_seco || null;
  const k = ks.reduce((m, x) => (Math.abs(x - ph) < Math.abs(m - ph) ? x : m), ks[0]);
  return carta.colores[String(k)];
}

// lectura que alcanza su valor con retardo (termómetro, fiel, tira que se colorea): un paso de primer orden
export const seguir = (valor, objetivo, tau, dt) => (tau > 0 ? objetivo + (valor - objetivo) * Math.exp(-dt / tau) : objetivo);

// ---------------------------------------------------------------- sustancias
export function indiceSustancias(json) {
  const lista = Array.isArray(json) ? json : json?.sustancias || [];
  return Object.fromEntries(lista.map((s) => [s.id, s]));
}
const ids = (o) => Object.keys(o).filter((k) => o[k] > 1e-6).sort().join(",");
const AGUA_C = 4.18, VAPORIZAR = 2257;           // J/(g·°C) y J/g del agua (la densidad se toma 1 g/mL)
// gramos cuando el archivo no los da (por 100 mL de mezcla): solo para que la mezcla se vea
const POR_DEFECTO_G = { solido: 10, disuelto: 5 };

const DE = Symbol("recipiente de Ollin donde está esta parte");
const PENDIENTE = new WeakMap();                 // mundo → lo asentado en este paso, que M.ver todavía no enseña
// las acciones de Ollin se aplican al empezar el paso siguiente: mientras, la fachada suma lo que ya pidió
function pendienteDe(M, id) {
  const t = M.estado().__t; let p = PENDIENTE.get(M);
  if (!p || p.t !== t) { p = { t, de: new Map() }; PENDIENTE.set(M, p); }
  let x = p.de.get(id); if (!x) { x = { liq: {}, dis: {}, sol: {} }; p.de.set(id, x); }
  return x;
}

export function crearContenido(S, { sustancia = null, mL = 0, gramos = {}, temperatura = 20, ambiente = 20, ebullicion = 100, mundo = null } = {}) {
  const c = {
    partes: {}, solidos: {}, disuelto: {}, cristales: {}, suspendido: 0, temperatura, ambiente, ebullicion,
    get volumen() { let v = 0; for (const k in this.partes) v += this.partes[k]; return v; },
    // agregar(id, mL, { gramos }) o agregar(otroContenido)
    agregar(x, ml, op = {}) {
      if (x && typeof x === "object") return mezclar(this, x);
      const s = S[x];
      if (!s || !(ml > 0)) return this;
      const g = op.gramos || {}, nuevo = vacio();
      const base = s.base || ((s.solidos?.length || s.disuelto?.length) ? "agua" : s.id);
      nuevo.partes[base] = ml;
      for (const so of s.solidos || []) nuevo.solidos[so.id] = g[so.id] ?? (POR_DEFECTO_G.solido * ml) / 100;
      for (const di of s.disuelto || []) nuevo.disuelto[di.id] = g[di.id] ?? (POR_DEFECTO_G.disuelto * ml) / 100;
      nuevo.suspendido = op.suspendido ?? (s.turbidez_al_agitar ? 1 : 0);
      nuevo.temperatura = op.temperatura ?? this.ambiente;
      return mezclar(this, nuevo);
    },
    // saca ml del líquido con lo que va en él: lo disuelto en proporción y de los sólidos solo lo suspendido (si se
    // vacía casi todo, también lo asentado). solidos: "suspendido" (verter) | "ninguno" (filtro sano) | "todo"
    sacar(ml, { solidos = "suspendido" } = {}) {
      const v = this.volumen, p = vacio();
      if (!(v > 0) || !(ml > 0)) return p;
      const f = Math.min(1, ml / v), todo = f > 0.97;
      for (const k in this.partes) { const q = this.partes[k] * f; p.partes[k] = q; this.partes[k] -= q; }
      for (const k in this.disuelto) { const q = this.disuelto[k] * f; p.disuelto[k] = q; this.disuelto[k] -= q; }
      if (solidos !== "ninguno") {
        const fs = solidos === "todo" || todo ? 1 : this.suspendido * f;
        for (const k in this.solidos) { const q = this.solidos[k] * fs; p.solidos[k] = q; this.solidos[k] -= q; }
        p.suspendido = solidos === "todo" || todo ? this.suspendido : 1;
        const queda = Object.values(this.solidos).reduce((a, b) => a + b, 0);
        if (queda > 1e-9 && this.suspendido < 1) this.suspendido = Math.max(0, (this.suspendido - fs) / (1 - fs + 1e-12));
      }
      p.temperatura = this.temperatura;
      limpiar(this);
      return p;
    },
    agitar(fuerza = 1) { this.suspendido = Math.max(this.suspendido, Math.min(1, fuerza)); },
    // reposo: lo suspendido se asienta (constante de tiempo = reposo_s / 3, de la sustancia que trae el sólido)
    paso(dt) {
      if (this.suspendido > 0) {
        const r = reposoDe(this);
        this.suspendido = r > 0 ? this.suspendido * Math.exp(-dt / (r / 3)) : 0;
        if (this.suspendido < 1e-3) this.suspendido = 0;
      }
      return this;
    },
    // calor del mechero (W que entran al líquido): sube hasta ebullición; ahí lo que sobra evapora (2257 J/g)
    calentar(dt, W) {
      const v = this.volumen;
      if (!(v > 0.01)) { this.temperatura = Math.min(this.temperatura + (W * dt) / 40, 300); secar(this); return 0; }
      let J = W * dt;
      const falta = (this.ebullicion - this.temperatura) * v * AGUA_C;
      if (J <= falta) { this.temperatura += J / (v * AGUA_C); return 0; }
      J -= Math.max(0, falta); this.temperatura = this.ebullicion;
      return this.evaporar(J / VAPORIZAR);
    },
    enfriar(dt, tau = 240) { this.temperatura = seguir(this.temperatura, this.ambiente, tau, dt); },
    // quita ml de líquido (lo disuelto se queda; lo que pasa de la solubilidad se vuelve cristal). Devuelve lo evaporado
    evaporar(ml) {
      const v = this.volumen, q = Math.min(v, ml);
      if (!(q > 0)) return 0;
      for (const k in this.partes) this.partes[k] -= (this.partes[k] / v) * q;
      limpiar(this);
      cristalizar(this);
      return q;
    },
    hierve() { return this.volumen > 0.01 && this.temperatura >= this.ebullicion - 1e-6; },
    seco() { return this.volumen <= 0.01; },
    sedimento() { let g = 0; for (const k in this.solidos) g += this.solidos[k]; return g * (1 - this.suspendido); },
    costra() { let g = 0; for (const k in this.cristales) g += this.cristales[k]; return g + (this.seco() ? this.sedimento() : 0); },
    ph() {
      return this.volumen > 0.01 ? phDeMezcla(Object.entries(this.partes).map(([k, ml]) => [S[k]?.ph ?? 7, ml, S[k]?.acido_neto_mol_L])) : null;
    },
    // id de sustancias.json con la misma composición (líquido base, sólidos y disuelto), o el del líquido principal
    identificar() {
      const clave = `${ids(this.partes)}|${ids(this.solidos)}|${ids(this.disuelto)}`;
      for (const s of Object.values(S)) {
        const base = s.base || ((s.solidos?.length || s.disuelto?.length) ? "agua" : s.id);
        const k = `${base}|${(s.solidos || []).map((x) => x.id).sort().join(",")}|${(s.disuelto || []).map((x) => x.id).sort().join(",")}`;
        if (k === clave) return s.id;
      }
      let m = null; for (const k in this.partes) if (!m || this.partes[k] > this.partes[m]) m = k;
      return m;
    },
    // color, opacidad y turbidez para el material del líquido (liquido.js)
    apariencia() {
      const v = this.volumen;
      if (!(v > 0)) return { color: null, opacidad: 0, turbidez: 0, colorTurbio: null };
      const ps = Object.entries(this.partes).map(([k, ml]) => [S[k] || {}, ml]);
      const color = mezclarColores(ps.map(([s, ml]) => [s.color, ml])) || "8CC4EC";
      const op = ps.reduce((a, [s, ml]) => a + (s.opacidad ?? 0.55) * ml, 0) / v;
      const tb = ps.reduce((a, [s, ml]) => a + (s.turbidez ?? 0) * ml, 0) / v;
      // sólidos en suspensión: 10 g por 100 mL bien agitados ≈ 0.75 (turbidez_al_agitar del agua con arena)
      let gs = 0; for (const k in this.solidos) gs += this.solidos[k];
      const ts = Math.min(turbiaMax(this), (7.5 * gs * this.suspendido) / v);
      const turbidez = Math.min(1, tb + ts * (1 - tb));
      const colorTurbio = ts > 0 ? colorTurbioDe(this) : null;
      return { color: ts > 0 ? mezclarColores([[color, 1 - ts * 0.85], [colorTurbio, ts * 0.85]]) : color, opacidad: op + (1 - op) * turbidez * 0.8, turbidez, colorTurbio };
    },
    clonar() { const x = vacio(); mezclar(x, this, false); return x; },
  };
  function vacio() { return crearContenido(S, { ambiente: c.ambiente, ebullicion: c.ebullicion, temperatura: c.ambiente }); }
  if (mundo) deMundo(mundo);
  if (sustancia) c.agregar(sustancia, mL, { gramos, temperatura });
  return c;

  // ------------------------------------------------ internas
  function mezclar(a, b, vaciarB = true) {
    const va = a.volumen, vb = b.volumen;
    const ga = Object.values(a.solidos).reduce((x, y) => x + y, 0), gb = Object.values(b.solidos).reduce((x, y) => x + y, 0);
    if (va + vb > 0) a.temperatura = (a.temperatura * va + b.temperatura * vb) / (va + vb);
    if (ga + gb > 0) a.suspendido = (a.suspendido * ga + b.suspendido * gb) / (ga + gb);
    for (const campo of ["partes", "solidos", "disuelto", "cristales"]) for (const k in b[campo]) a[campo][k] = (a[campo][k] || 0) + b[campo][k];
    if (Object.keys(a.cristales).length && a.volumen > 0.01) disolver(a);
    if (vaciarB) { for (const campo of ["partes", "solidos", "disuelto", "cristales"]) b[campo] = {}; b.suspendido = 0; }
    return a;
  }
  function limpiar(x) { for (const campo of ["partes", "solidos", "disuelto", "cristales"]) for (const k in x[campo]) if (x[campo][k] < 1e-9) delete x[campo][k]; }
  function solubilidad(id) {
    for (const s of Object.values(S)) for (const d of s.disuelto || []) if (d.id === id && d.solubilidad_g_por_100_g_de_agua) return d.solubilidad_g_por_100_g_de_agua;
    return Infinity;
  }
  function cristalizar(x) {
    const v = x.volumen;
    for (const k in x.disuelto) {
      const max = v <= 0.01 ? 0 : (solubilidad(k) * v) / 100, sobra = x.disuelto[k] - max;
      if (sobra > 0) { x.disuelto[k] -= sobra; x.cristales[k] = (x.cristales[k] || 0) + sobra; }
    }
    limpiar(x);
  }
  function disolver(x) {
    const v = x.volumen;
    for (const k in x.cristales) {
      const cabe = Math.max(0, (solubilidad(k) * v) / 100 - (x.disuelto[k] || 0)), q = Math.min(cabe, x.cristales[k]);
      x.cristales[k] -= q; x.disuelto[k] = (x.disuelto[k] || 0) + q;
    }
    limpiar(x);
  }
  function secar(x) { cristalizar(x); }
  // ------------------------------------------------ fachada: la cuenta la lleva Ollin (g en el libro; aquí mL y g)
  function deMundo({ M, id, transito = null, densidad_g_mL = {} }) {
    const rho = (k) => densidad_g_mL[k] ?? 1;
    const solutos = new Set(); for (const s of Object.values(S)) for (const d of s.disuelto || []) solutos.add(d.id);
    const lee = (quien = id) => {
      const v = M.ver(quien), p = pendienteDe(M, quien), r = { liq: {}, dis: {}, sol: {} };
      for (const [campo, vista] of [["liq", v.liquidos_g], ["dis", v.disuelto_g], ["sol", v.solido_g]]) {
        for (const k in vista) r[campo][k] = vista[k];
        for (const k in p[campo]) r[campo][k] = (r[campo][k] || 0) + p[campo][k];
        for (const k in r[campo]) if (!(r[campo][k] > 1e-9)) delete r[campo][k];
      }
      return r;
    };
    const apunta = (quien, cant, signo) => { const p = pendienteDe(M, quien); for (const campo of ["liq", "dis", "sol"]) for (const k in cant[campo]) p[campo][k] = (p[campo][k] || 0) + signo * cant[campo][k]; };
    const mover = (de, a, cant) => { M.pasar(de, a, { liquido_g: cant.liq, disuelto_g: cant.dis, solido_g: cant.sol }); apunta(de, cant, -1); apunta(a, cant, 1); };
    // de un contenido suelto (mL y g) a gramos por parte del libro
    const gramosDe = (x) => { const r = { liq: {}, dis: { ...x.disuelto }, sol: { ...x.solidos } }; for (const k in x.partes) r.liq[k] = x.partes[k] * rho(k); for (const k in x.cristales) r.sol[k] = (r.sol[k] || 0) + x.cristales[k]; return r; };
    const vaciar = (x) => { for (const campo of ["partes", "solidos", "disuelto", "cristales"]) x[campo] = {}; x.suspendido = 0; };
    const marcar = (p) => { p[DE] = transito; const sacar0 = p.sacar; p.sacar = (...a) => marcar(sacar0.apply(p, a)); return p; };   // lo que se le saque sigue en tránsito
    const mapa = (o, fn) => { const r = {}; for (const k in o) { const v = fn(k, o[k]); if (v > 1e-9) r[k] = v; } return Object.freeze(r); };
    const fijo = (nombre) => () => { throw new Error(`mezcla.js: «${nombre}» de «${id}» lo lleva Ollin: se cambia con agregar y sacar`); };
    c.mundo = { M, id, transito }; c.ignoradas = { calentar: 0, enfriar: 0, evaporar: 0, agitar: 0, temperatura: 0, suspendido: 0 };
    Object.defineProperties(c, {
      volumen: { get() { const r = lee(); let v = 0; for (const k in r.liq) v += r.liq[k] / rho(k); return v; } },
      partes: { get: () => mapa(lee().liq, (k, g) => g / rho(k)), set: fijo("partes") },
      disuelto: { get: () => mapa(lee().dis, (k, g) => g), set: fijo("disuelto") },
      solidos: { get: () => mapa(lee().sol, (k, g) => (solutos.has(k) ? 0 : g)), set: fijo("solidos") },
      cristales: { get: () => mapa(lee().sol, (k, g) => (solutos.has(k) ? g : 0)), set: fijo("cristales") },
      temperatura: { get: () => M.ver(id).temperatura_liquido_C ?? ambiente, set() { c.ignoradas.temperatura++; } },
      suspendido: { get: () => M.ver(id).suspendido ?? 0, set() { c.ignoradas.suspendido++; } },
    });
    c.agregar = (x, ml, op = {}) => {
      if (x && typeof x === "object") {
        if (x.mundo) { if (x.mundo.M !== M) throw new Error("mezcla.js: los dos contenidos deben ser del mismo mundo"); mover(x.mundo.id, id, lee(x.mundo.id)); return c; }
        const cant = gramosDe(x);
        if (x[DE]) mover(x[DE], id, cant);                             // venía de otro recipiente del mundo: un asiento
        else { M.poner(id, ponerDe(cant, x.temperatura)); apunta(id, cant, 1); }   // suelto de verdad: sale del estante
        vaciar(x); return c;
      }
      const s = S[x]; if (!s || !(ml > 0)) return c;
      const g = op.gramos || {}, base = s.base || ((s.solidos?.length || s.disuelto?.length) ? "agua" : s.id), cant = { liq: { [base]: ml * rho(base) }, dis: {}, sol: {} };
      for (const so of s.solidos || []) cant.sol[so.id] = g[so.id] ?? (POR_DEFECTO_G.solido * ml) / 100;
      for (const di of s.disuelto || []) cant.dis[di.id] = g[di.id] ?? (POR_DEFECTO_G.disuelto * ml) / 100;
      M.poner(id, ponerDe(cant, op.temperatura)); apunta(id, cant, 1);
      return c;
    };
    const ponerDe = (cant, t) => { const q = { disuelto_g: cant.dis, solido_g: cant.sol }; for (const k in cant.liq) q[k + "_g"] = cant.liq[k]; if (typeof t === "number") q.temperatura_C = t; return q; };
    c.sacar = (ml, { solidos = "suspendido" } = {}) => {
      if (!transito) throw new Error(`mezcla.js: para sacar de «${id}» hace falta mundo.transito (el recipiente por donde viaja lo que se saca)`);
      const r = lee(), v = c.volumen, p = vacio();
      if (!(v > 0) || !(ml > 0)) return marcar(p);
      const f = Math.min(1, ml / v), todo = f > 0.97, susp = c.suspendido, cant = { liq: {}, dis: {}, sol: {} };
      for (const k in r.liq) cant.liq[k] = r.liq[k] * f;
      for (const k in r.dis) cant.dis[k] = r.dis[k] * f;
      if (solidos !== "ninguno") { const fs = solidos === "todo" || todo ? 1 : susp * f; for (const k in r.sol) if (!solutos.has(k) && fs > 0) cant.sol[k] = r.sol[k] * fs; p.suspendido = solidos === "todo" || todo ? susp : 1; }
      mover(id, transito, cant);
      for (const k in cant.liq) p.partes[k] = cant.liq[k] / rho(k);
      Object.assign(p.disuelto, cant.dis); Object.assign(p.solidos, cant.sol); p.temperatura = c.temperatura;
      return marcar(p);
    };
    c.agitar = (fuerza = 1) => { try { M.levantar(id, { fraccion: Math.min(1, Math.max(0, fuerza)) }); } catch { c.ignoradas.agitar++; } };   // un recipiente sin forma (papel, mesa) no tiene qué levantar
    c.paso = () => c;
    c.calentar = () => { c.ignoradas.calentar++; return 0; };
    c.enfriar = () => { c.ignoradas.enfriar++; };
    c.evaporar = () => { c.ignoradas.evaporar++; return 0; };
    c.hierve = () => !!M.ver(id).hierve;
    c.clonar = () => { const x = vacio(), r = lee(); for (const k in r.liq) x.partes[k] = r.liq[k] / rho(k); Object.assign(x.disuelto, c.disuelto); Object.assign(x.solidos, c.solidos); Object.assign(x.cristales, c.cristales); x.temperatura = c.temperatura; x.suspendido = c.suspendido; return x; };   // una foto: no es materia del mundo
  }
  function reposoDe(x) {
    for (const s of Object.values(S)) if (s.reposo_s && (s.solidos || []).some((so) => x.solidos[so.id] > 0)) return s.reposo_s;
    return 20;
  }
  function turbiaMax(x) {                        // turbidez_al_agitar de la sustancia que trae el sólido
    for (const s of Object.values(S)) if (s.turbidez_al_agitar && (s.solidos || []).some((so) => x.solidos[so.id] > 0)) return s.turbidez_al_agitar;
    return 0.85;
  }
  function colorTurbioDe(x) {
    for (const s of Object.values(S)) if (s.color_turbio && (s.solidos || []).some((so) => x.solidos[so.id] > 0)) return s.color_turbio;
    for (const s of Object.values(S)) for (const so of s.solidos || []) if (x.solidos[so.id] > 0 && so.color) return so.color;
    return "B9A377";
  }
}
