// Microscopio · la laminilla, el gotero del aceite y el papel para lentes como objetos de Maitl (objetos.js), con dedos de
// verdad a 360, 412 y en PC con mouse: tomar con un toque, llevar arrastrando, bajar con la flecha y dejar en su lugar.
//   node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "probar-objetos-microscopio" "node plantilla/modelos/microscopio/fuentes/probar-objetos-microscopio.mjs"
//   SOLO=360x740 corre un tamaño · Q="&nivel=deluxe" cambia el enlace
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { tmpdir } from "node:os";
import { arrancar } from "../../kit-instrumentos/fuentes/probador.mjs";

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos"), Q = process.env.Q || "";
const A = await arrancar({ raiz: RAIZ, salida: process.argv[2] || join(tmpdir(), "carril-A", "objetos"), puerto: 8066 });
let mal = 0;
const ok = (c, t) => { console.log(`  ${c ? "ok " : "MAL"} ${t}`); if (!c) mal++; return c; };
const ev = A.evalua, j = async (e) => JSON.parse(await ev(`JSON.stringify(${e})`) ?? "null");
async function hasta(e, tope = 8000) { const t0 = Date.now(); while (Date.now() - t0 < tope) { if (await ev(e).catch(() => false)) return true; await A.w(80); } return false; }
const FOTO = `JSON.stringify([__demo.objetos().M.estado().objetos, __demo.cam()])`;
const quieto = () => hasta(`(() => { if (__demo.objetos().M.gesto()) return false; const a = ${FOTO}; return new Promise((r) => setTimeout(() => requestAnimationFrame(() => requestAnimationFrame(() => r(a === ${FOTO}))), 250)); })()`, 12000);
const lugar = (id) => ev(`__demo.objetos().lugar("${id}")`), mano = () => ev("__demo.objetos().M.sostiene()"), aviso = () => ev(`document.querySelector(".aviso:not([hidden]), #aviso:not([hidden])")?.textContent || ""`);
async function arrastre(a, b, pasos = 12) { await A.puntero("abajo", a.x, a.y); for (let k = 1; k <= pasos; k++) { await A.puntero("mover", a.x + (b.x - a.x) * k / pasos, a.y + (b.y - a.y) * k / pasos); await A.w(20); } await A.puntero("arriba", b.x, b.y); }
// un punto de la pantalla donde el dedo cae de verdad sobre el objeto, buscando alrededor de un punto del mundo
const puntoDe = (id, p, f = "objetoEn") => j(`(() => { const q = __demo.pantallaDe(${JSON.stringify(p)}); for (let r = 0; r <= 60; r += 3) for (let a = 0; a < 6.28; a += 0.4) { const x = q.x + r * Math.cos(a), y = q.y + r * Math.sin(a);
  if (document.elementFromPoint(x, y)?.tagName === "CANVAS" && __demo.${f}(x, y) === "${id}") return { x, y }; } return null; })()`);
async function tomar(id, p, f) {
  await quieto(); const q = await puntoDe(id, p, f); if (!ok(!!q, `${id}: el dedo lo alcanza`)) return false;
  await A.toque(q.x, q.y, 200); const t = await hasta(`__demo.objetos().M.sostiene() === "${id}"`, 4000); await A.w(500); await quieto();
  return ok(t, `${id}: un toque lo toma`);
}
// arrastrar desde un lugar libre hasta que el objeto quede en (x, z); se mira y se corrige, como el alumno
async function llevar(x, z, tol = 0.004) {
  const dist = () => ev(`(() => { const n = __demo.objetos().M.nucleo, o = n.objeto(n.mano.id); return Math.hypot(o.x - ${x}, o.z - ${z}); })()`);
  for (let k = 0; k < 6; k++) {
    if (await dist() <= tol) return true;
    const d = await j(`(() => { const m = __demo.objetos().M, n = m.nucleo, o = n.objeto(n.mano.id), c = document.querySelector(".lienzo canvas"), r = c.getBoundingClientRect(), es = (p) => document.elementFromPoint(p.x, p.y) === c;
      const fr = m.elementos.flecha.getBoundingClientRect();
      for (const k of [1, 0.6, 0.35]) for (const fy of [0.6, 0.7, 0.5, 0.42, 0.78, 0.35]) for (const fx of [0.5, 0.3, 0.7, 0.15, 0.85]) {
        const s = { x: r.left + r.width * fx, y: r.top + r.height * fy }, q = m.enPlano(s.x, s.y); if (!q || !es(s)) continue;
        if (s.x > fr.left - 8 && s.x < fr.right + 8 && s.y > fr.top - 8 && s.y < fr.bottom + 8) continue;
        const b = m.pantallaDe([q[0] + (${x} - o.x) * k, n.mano.meta, q[1] + (${z} - o.z) * k]); if (!b) continue;
        const l = Math.hypot(b.x - s.x, b.y - s.y) || 1, f = { x: b.x + (b.x - s.x) / l * 4, y: b.y + (b.y - s.y) / l * 4 };
        if (es(f)) return { s, f }; } return null; })()`);
    if (!d) return false;
    await arrastre(d.s, d.f); await quieto();
  }
  return await dist() <= tol * 2.5;
}
// arrastrar la flecha; h = altura del objeto (m) o null para bajarlo hasta que se apoye
async function altura(h) {
  for (let k = 0; k < 5; k++) {
    const d = await j(`(() => { const m = __demo.objetos().M, n = m.nucleo; if (!n.mano) return null; const o = n.objeto(n.mano.id), y = ${h} ?? n.apoyo(n.mano.tx, n.mano.tz).y, a = m.pantallaDe([o.x, o.y, o.z]), b = m.pantallaDe([o.x, y, o.z]), f = m.elementos.flecha, r = f.getBoundingClientRect();
      return { falta: y - o.y, dy: b.y - a.y, x: r.left + r.width / 2, y: r.top + r.height / 2, ver: !f.hidden && document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)?.tagName === "CANVAS", alto: innerHeight }; })()`);
    if (!d) return true;
    if (h !== null && Math.abs(d.falta) < 0.003) return true;
    if (!d.ver) return false;
    const dy = h === null ? Math.max(8, d.dy) + 14 : d.dy;
    await arrastre({ x: d.x, y: d.y }, { x: d.x, y: Math.max(6, Math.min(d.alto - 6, d.y + dy)) }); await A.w(300); await quieto();
  }
  return h === null ? !(await mano()) : false;
}
const zona = (id) => ev(`__demo.objetos().M.nucleo.mano?.zona === "${id}"`);
const FRASCO = [-0.115, -0.12], LIBRITO = [0.008, 0.222], CAJA = [0.12, 0.17];

const TAMANOS = [[360, 740, true], [412, 915, true], [1280, 720, false]].filter(([a, b]) => !process.env.SOLO || process.env.SOLO === `${a}x${b}`);
try {
  for (const [ancho, alto, movil] of TAMANOS) {
    const pre = `${ancho}`; console.log(`== ${ancho} × ${alto}${movil ? "" : " (mouse)"}`);
    await A.abrir(`microscopio-demo/index.html?captura=inicio${Q}`, { ancho, alto, movil, listo: "!!window.__demo && !!__demo.objetos()" }); await A.w(800); await quieto();
    ok(JSON.stringify(await j(`["laminilla", "gotero", "papel"].map(__demo.objetos().lugar)`)) === '["platina","frasco","librito"]', "cada cosa empieza en su lugar");
    await A.foto(`${pre}-0-ver-todo.png`);
    const enCel = alto > ancho; ok(await ev(`__demo.tres().escena.getObjectByName("hoja_papel").visible`) === !enCel, enCel ? "en «Ver todo» la caja y el papel no se asoman cortados" : "la caja y el papel se ven");
    const vm = await j(`(() => { const b = document.getElementById("v-mesa"); b.scrollIntoView({ inline: "center", block: "nearest" }); const r = b.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; })()`); await A.w(400);
    await A.toque(vm.x, vm.y, 1400); await quieto(); ok(await ev(`__demo.vista() === "mesa" && __demo.tres().escena.getObjectByName("hoja_papel").visible`), "«Mesa» enseña la caja, el papel y el frasco");
    await A.foto(`${pre}-1-mesa.png`);

    console.log("-- aceite");
    if (await tomar("gotero", [FRASCO[0], 0.07, FRASCO[1]])) {
      await A.foto(`${pre}-2-gotero-en-mano.png`);
      await ev(`document.getElementById("b-conocer").click()`); ok(!(await ev("__demo.E.conocer")), "con algo en la mano no se abre «Conocer»");
      ok(await ev(`(() => { const s = document.getElementById("b-soltar").getBoundingClientRect(), o = document.getElementById("b-ocular"); return s.height >= 44 && s.width > 100 && getComputedStyle(o).display === "none"; })()`), "«Soltar» toma el lugar del botón principal");
      const g = await j(`(() => { const v = __demo.tres().partes.micro_laminilla.getWorldPosition(new (__demo.tres().THREE.Vector3)()); return [v.x, v.y, v.z]; })()`);
      ok(await llevar(g[0], g[2] + 0.008), "el gotero llega sobre la laminilla"); await altura(g[1] + 0.007); await A.w(300);
      const cae = await hasta("__demo.E.aceite", 5000); ok(cae, "quieto sobre la laminilla, cae la gota"); if (!cae) console.log("     ", await j("{ mano: __demo.objetos().M.nucleo.mano, estado: __demo.objetos().M.estado().objetos }"));
      await A.foto(`${pre}-3-gota.png`);
      await altura(0.16); ok(await llevar(...FRASCO), "regresa sobre el frasco"); await altura(null);
      ok(await lugar("gotero") === "frasco", `queda en su frasco (${await lugar("gotero")})`);
    }

    console.log("-- papel");
    await ev("(__demo.E.mancha = true, __demo.objetos().M.nucleo.t)");
    if (await tomar("papel", [LIBRITO[0], 0.003, LIBRITO[1]])) {
      ok(await llevar(0, 0.1022, 0.008), "el papel llega al ocular"); await altura(0.3258);
      const l = await hasta("!__demo.E.mancha", 6000); ok(l, "recargado en la lente, la limpia"); if (!l) console.log("     ", await j("{ mano: __demo.objetos().M.nucleo.mano, estado: __demo.objetos().M.estado().objetos }"));
      await A.foto(`${pre}-4-papel.png`);
      ok(await llevar(...LIBRITO, 0.01), "regresa sobre el librito"); await altura(null);
      ok(await lugar("papel") === "librito", `queda en su librito (${await lugar("papel")})`);
    }

    console.log("-- laminilla");
    ok(await j(`(() => { const q = __demo.pantallaDe([0, 0.1102, 0]); return __demo.objetoEn(q.x, q.y); })()`) === null, "puesta y con la pinza, no se levanta");
    await ev("Object.assign(__demo.E, { pinza: 1, lam: 1, laminilla: false })"); await ev(`document.getElementById("b-ajustes")?.getBoundingClientRect().x`); await A.w(500);
    const frente = await j(`(() => { const v = __demo.tres().partes.micro_laminilla.getWorldPosition(new (__demo.tres().THREE.Vector3)()); return [v.x + 0.028, v.y, v.z]; })()`);
    if (await tomar("laminilla", frente, "controlEn")) {
      await A.foto(`${pre}-5-laminilla-en-mano.png`);
      ok(await llevar(...CAJA, 0.01), "llega sobre la caja"); await altura(null);
      ok(await lugar("laminilla") === "caja", `queda en su caja (${await lugar("laminilla")})`); await A.w(500); await A.foto(`${pre}-6-en-la-caja.png`);
      if (await tomar("laminilla", [CAJA[0], 0.03, 0.169])) {
        const f = await j("[__demo.E.carroX, __demo.tres().partes.micro_laminilla.userData.p0.z - __demo.E.carroY + 0.062]");
        await altura(0.13); ok(await llevar(f[0], f[1], 0.01), "llega al frente de la platina"); await altura(null);
        ok(await lugar("laminilla") === "platina" && await ev("__demo.E.lam === 1 && !__demo.E.laminilla"), `queda en la orilla de la platina, lista para deslizarse (${await lugar("laminilla")})`);
        await A.w(400); await A.foto(`${pre}-7-de-regreso.png`);
        const q = await puntoDe("laminilla", frente, "controlEn");
        if (ok(!!q, "la laminilla se puede deslizar")) {
          const c = await j(`(() => { const a = __demo.pantallaDe([0, 0.11, 0.062]), b = __demo.pantallaDe([0, 0.11, -0.005]); return { x: b.x - a.x, y: b.y - a.y }; })()`);
          await arrastre(q, { x: q.x + c.x, y: q.y + c.y }); await A.w(700); ok(await ev("__demo.E.laminilla && __demo.E.lam < 0.01"), `y vuelve a quedar bajo el objetivo (${await ev("__demo.E.lam")})`);
        }
      }
    }

    console.log("-- reinicio con algo en la mano");
    if (await tomar("gotero", [FRASCO[0], 0.07, FRASCO[1]])) {
      await ev(`__demo.objetos().reiniciar()`); await A.w(600);
      ok(!(await mano()) && await lugar("gotero") === "frasco", "el gotero vuelve a su frasco y la mano queda vacía");
    }
    const dano = await j("__demo.objetos().M.nucleo.revisar()"); ok(!dano?.length, `inventario sano ${JSON.stringify(dano || [])}`);
  }
  // en los modos de la unidad la mesa queda como estaba
  for (const q of ["&incognita=1", "&guia=enfocar"]) if (!process.env.SOLO) {
    await A.abrir(`microscopio-demo/index.html?captura=inicio${q}`, { ancho: 390, alto: 844, listo: "!!window.__demo && !!__demo.camara()" }); await A.w(600);
    ok(await ev("__demo.objetos() === null"), `«${q.slice(1)}»: sin objetos para cargar`); await A.foto(`modo-${q.slice(1).split("=")[0]}.png`);
  }
  const errores = [...new Set(A.consola.filter((x) => /^(ERROR|HTTP)/.test(x) && !/favicon/.test(x)))];
  ok(!errores.length, `sin errores en la página ${errores.slice(0, 4).join(" | ")}`);
} finally { A.cerrar(); }
console.log(mal ? `\n${mal} MAL` : "\nTODO BIEN");
process.exit(mal ? 1 : 0);
