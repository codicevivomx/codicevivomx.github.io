// Ollin · módulo de la laminilla 1.0.0: el agua bajo el cubreobjetos, las gotas y el papel filtro (interfaz en docs/motor.md §0.2).
// Sin three ni DOM. De B (24 dic). Decidido por Gato: en «Entrar a la célula» basta una gota; en célula vegetal y paramecio, una y se puede agregar otra. Va antes que la ósmosis: dice qué agua rodea a cada célula.
//   · La gota cae en la orilla izquierda y forma un charco. El papel, en la derecha, jala; solo corre si hay charco Y papel seco.
//   · El agua avanza en zonas de 0.5 mm. Lo que entra por una orilla empuja y se mezcla: con poca agua, a lo lejos llega diluida o no llega.
//   · Sin papel solo se difunde, muy lento. Lo que sale por la derecha lo bebe el papel: la cantidad se conserva (la prueba la suma).
// La mano dice qué gota, de cuántos µL y si está el papel. Cuánto cabe bajo el vidrio sale de su tamaño, no de un número de prueba.
//   M.laminilla(id, { montaje, agua })  · M.gota_en(id, liquido, µL?)  · M.papel_en(id, "pon" | "quita" | "otro")
//   M.agua_en(id, mm, sustancia?)  · M.frente_en(id, liquido, sustancia?)   · M.ver(id): charco_ul, gotas, papel_puesto, papel_mojado, corre_ul_s
import datos from "./datos/laminilla.json" with { type: "json" };

const ZONA_MM = 0.5, SUST = Object.keys(datos.sustancias), NS = SUST.length, QUEDA = SUST.map((s) => /** @type {any} */ (datos.sustancias)[s].se_queda);
const PAPEL = ["pon", "quita", "otro"];
const liquido = (/** @type {string} */ k) => { const l = /** @type {any} */ (datos.liquidos)[k]; if (!l) throw new Error(`Ollin: no hay «${k}» entre los líquidos de la laminilla`); return l; };
const cual = (/** @type {string} */ s) => { const k = SUST.indexOf(s); if (k < 0) throw new Error(`Ollin: la laminilla no lleva «${s}»`); return k; };
const suya = (/** @type {any} */ ctx, /** @type {string} */ id) => { const i = ctx.indice(id); if (ctx.entidades[i].clase !== "laminilla") throw new Error(`Ollin: «${id}» no es una laminilla`); return i; };

/** @type {import("./nucleo.js").Modulo} */
export const laminilla = {
  id: "laminilla", version: "1.0.0", interfaz: 1, requiere: [],
  campos: {
    lam_charco: { unidad: "µL", inicial: 0, min: 0 }, lam_papel: { unidad: "0/1", inicial: 0 }, lam_bebido: { unidad: "µL", inicial: 0, min: 0 },   // lo que ya bebió esta tira
    lam_corre: { unidad: "µL/s", inicial: 0 }, lam_gotas: { unidad: "gotas", inicial: 0 },
  },
  subpasos: 1,
  datos,
  eventos: { papel_lleno: {} },
  limites: [
    { que: "El agua corre pareja de una orilla a la otra", deja_de_valer: "importa por dónde rodea a la piel de cebolla o a una burbuja", hace: "avanza en franjas" },
    { que: "Concentraciones relativas, y rapidez y difusión aceleradas", deja_de_valer: "se quieren molaridades o minutos reales", hace: "se ve en segundos; la pieza lo dice: «acelerado»" },
    { que: "La metilcelulosa que ya llegó se queda", deja_de_valer: "se lava mucho rato", hace: "no se va con otra agua, así que de ella no se conserva la cantidad" },
    { que: "El charco no se seca ni se derrama", deja_de_valer: "se echan muchas gotas o se deja horas", hace: "espera en la orilla" },
  ],

  armar(ctx) {
    const m = ctx.mio = /** @type {any} */ ({ de: new Array(ctx.N).fill(null), todas: [] });
    for (const k of ["charco", "papel", "bebido", "corre", "gotas"]) m["c_" + k] = ctx.campo("lam_" + k);
    m.lleno = ctx.evento("papel_lleno");
    for (let i = 0; i < ctx.N; i++) {
      const x = ctx.entidades[i]; if (x.clase !== "laminilla") continue;
      const g = /** @type {any} */ (datos.montajes)[x.props.montaje]; if (!g) throw new Error(`Ollin: falta el montaje de «${x.id}» (${Object.keys(datos.montajes).join(", ")})`);
      const lado = g.lado_mm.valor, n = Math.round(lado / ZONA_MM);
      m.de[i] = { n, zona_ul: lado * ZONA_MM * g.grosor_mm.valor, agua: liquido(x.props.agua), x: ctx.extras((n + 1) * NS), antes: new Float64Array(n) }; m.todas.push(i);   // por sustancia: sus zonas y su charco
    }
  },
  iniciar(ctx, e) {
    const m = ctx.mio, o = (/** @type {string} */ k) => ctx.oCam + m["c_" + k] * ctx.N; m.oH = o("charco"); m.oP = o("papel"); m.oB = o("bebido"); m.oQ = o("corre"); m.oG = o("gotas");
    for (const i of m.todas) { const d = ctx.mio.de[i], b = ctx.oExt + d.x; for (let s = 0; s < NS; s++) for (let j = 0; j <= d.n; j++) e[b + s * (d.n + 1) + j] = d.agua[SUST[s]] || 0; }
  },

  paso(ctx, e, dt) {
    const m = ctx.mio, cabe = datos.papel_ul.valor, D = (datos.difusion_mm2_s.valor * dt) / (ZONA_MM * ZONA_MM);
    for (let q = 0; q < m.todas.length; q++) {
      const i = m.todas[q], d = m.de[i], n = d.n; if (e[ctx.oCuar + i]) continue;
      let v = 0; if (e[m.oP + i] > 0 && e[m.oH + i] > 0) { v = (datos.corre_mm_s.valor * dt * d.zona_ul) / ZONA_MM; if (v > e[m.oH + i]) v = e[m.oH + i]; if (v > cabe - e[m.oB + i]) v = cabe - e[m.oB + i]; }
      const f = v / d.zona_ul;
      for (let s = 0; s < NS; s++) {
        const o = ctx.oExt + d.x + s * (n + 1), queda = QUEDA[s];
        if (f > 0) for (let j = n - 1; j >= 0; j--) { const c = e[o + j], x = c + f * ((j ? e[o + j - 1] : e[o + n]) - c); e[o + j] = queda && x < c ? c : x; }
        const a = d.antes; for (let j = 0; j < n; j++) a[j] = e[o + j];
        for (let j = 0; j < n; j++) { const x = a[j] + D * ((j ? a[j - 1] : a[j]) - 2 * a[j] + (j < n - 1 ? a[j + 1] : a[j])); e[o + j] = queda && x < a[j] ? a[j] : x; }
      }
      e[m.oQ + i] = v / dt; if (!(v > 0)) continue;
      e[m.oH + i] = e[m.oH + i] - v > 1e-9 ? e[m.oH + i] - v : 0; e[m.oB + i] += v;
      if (cabe - e[m.oB + i] < 1e-9) { e[m.oB + i] = cabe; ctx.emitir(m.lleno, i, e[m.oG + i]); }
    }
  },

  vista(ctx, e, i, o) {
    const m = ctx.mio, d = m.de[i]; if (!d) return o;
    o.charco_ul = e[m.oH + i]; o.gotas = e[m.oG + i]; o.papel_puesto = e[m.oP + i] > 0; o.papel_mojado = e[m.oB + i] / datos.papel_ul.valor; o.corre_ul_s = e[m.oQ + i]; o.corre_mm_s = (e[m.oQ + i] / d.zona_ul) * ZONA_MM; o.cabe_ul = d.zona_ul * d.n;
    return o;
  },
  invariantes(ctx, e, malos) {
    let k = 0; for (const i of ctx.mio.todas) { const d = ctx.mio.de[i], b = ctx.oExt + d.x; let mal = false; for (let j = 0; j < (d.n + 1) * NS; j++) if (!(e[b + j] >= 0 && e[b + j] < 1e6)) mal = true; if (mal && !e[ctx.oCuar + i]) { malos[i] = 1; k++; } } return k;
  },
  acciones: {
    laminilla: {
      definir(def, id, q = {}) { if (!def.tiene(id)) def.entidad(id, { deposito: true, clase: "laminilla", props: q }); },
      preparar(ctx, id) { return [suya(ctx, id)]; }, aplicar() { },
    },
    gota_en: {
      preparar(ctx, id, de, ul = datos.gota_ul.valor) { const i = suya(ctx, id), l = liquido(de); if (typeof ul !== "number" || !(ul > 0 && ul <= 1000)) throw new Error(`Ollin: la gota debe medir entre 0 y 1000 µL (llegó ${ul})`); return [i, ul, ...SUST.map((s) => l[s] || 0)]; },
      aplicar(ctx, e, v) { const m = ctx.mio, i = v[0], d = m.de[i], h = e[m.oH + i], t = h + v[1]; for (let s = 0; s < NS; s++) { const o = ctx.oExt + d.x + s * (d.n + 1) + d.n; e[o] = (e[o] * h + v[2 + s] * v[1]) / t; } e[m.oH + i] = t; e[m.oG + i] += 1; },
    },
    papel_en: {
      preparar(ctx, id, que) { const k = PAPEL.indexOf(que); if (k < 0) throw new Error(`Ollin: el papel se pone, se quita o se cambia por otro (llegó «${que}»)`); return [suya(ctx, id), k]; },
      aplicar(ctx, e, v) { const m = ctx.mio; if (v[1] === 2) { e[m.oB + v[0]] = 0; e[m.oP + v[0]] = 0; } else e[m.oP + v[0]] = v[1] === 0 ? 1 : 0; },
    },
  },
  consultas: {
    /** cuánto hay a tantos mm de la orilla donde cae la gota */
    agua_en(ctx, e, id, mm, sustancia = "solutos") { const d = ctx.mio.de[suya(ctx, id)], o = ctx.oExt + d.x + cual(sustancia) * (d.n + 1), x = Math.max(0, Math.min(d.n - 1, mm / ZONA_MM - 0.5)), j = Math.floor(x), t = x - j; return e[o + j] * (1 - t) + e[o + Math.min(d.n - 1, j + 1)] * t; },
    /** hasta qué mm llegó ese líquido: la última zona con más de la mitad de lo suyo */
    frente_en(ctx, e, id, de, sustancia = "solutos") { const d = ctx.mio.de[suya(ctx, id)], o = ctx.oExt + d.x + cual(sustancia) * (d.n + 1), a = d.agua[sustancia] || 0, b = liquido(de)[sustancia] || 0; let f = 0; for (let j = 0; j < d.n; j++) if (Math.abs(e[o + j] - a) > Math.abs(b - a) / 2) f = (j + 1) * ZONA_MM; return f; },
  },
};
