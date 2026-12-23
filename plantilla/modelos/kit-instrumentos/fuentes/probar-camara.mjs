// prueba de «perderse» (estándar: cámara): gestos bruscos, «Ver todo», doble toque, cámara dentro de una pieza o pegada
// uso: node probar-camara.mjs [raiz plantilla/interactivos] [carpeta de capturas] [instrumento,…]   (Node ≥ 22, Chrome; puerto 8011)
import { arrancar } from "./probador.mjs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const RAIZ = process.argv[2] || join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos"), SALIDA = process.argv[3] || join(tmpdir(), "carril-A", "camara-capturas");
const INS0 = [["microscopio-demo", "__demo"], ["estereoscopio", "__estereo"], ["balanza", "__balanza"], ["termometro", "__termometro"]];
const INS = process.argv[4] ? INS0.filter((x) => process.argv[4].split(",").includes(x[0])) : INS0;
let mal = 0;
const ok = (c, t) => { console.log(c ? "  ok " : "  MAL", t); if (!c) mal++; };
for (const [pag, g] of INS) {
  const A = await arrancar({ raiz: RAIZ, salida: SALIDA });   // cada instrumento en su navegador
  try {
    console.log("==", pag);
    await A.abrir(`${pag}/index.html?captura=1`, { listo: `!!window.${g} && (${g}.listo ? ${g}.listo() : true)` });
    await A.w(1200);
    const ev = (s) => A.evalua(s);
    const est = async () => JSON.parse(await ev(`(() => { const C = ${g}.camaraKit(); const b = document.querySelector('#vistas button'); const r = b.getBoundingClientRect();
      return JSON.stringify({ dentro: C.dentro(), pegada: C.pegada(), rescates: C.rescates, dobles: C.dobles, d: C.distancia(), vt: b.textContent.trim(), bx: r.left + r.width / 2, by: r.top + r.height / 2,
        vis: r.left >= 0 && r.right <= innerWidth && r.top >= 0 && r.bottom <= innerHeight && !b.closest('[hidden]') }); })()`));
    const libre = async () => JSON.parse(await ev(`(() => { const C = ${g}.camaraKit(), q = document.querySelector('canvas').getBoundingClientRect();
      for (const fy of [0.45, 0.6, 0.35, 0.7]) for (const fx of [0.04, 0.96, 0.15, 0.85]) { const x = q.left + q.width * fx, y = q.top + q.height * fy; if (document.elementFromPoint(x, y)?.tagName === 'CANVAS' && C.libreEn(x, y)) return JSON.stringify([x, y]); }
      return 'null'; })()`));
    const cerca = (a, b) => Math.abs(a - b) < b * 0.03;
    const quieta = async () => { const c0 = await ev(`JSON.stringify(${g}.cam ? ${g}.cam() : null)`); await A.w(1200); return c0 === await ev(`JSON.stringify(${g}.cam ? ${g}.cam() : null)`); };
    let e = await est(); const d0 = e.d;
    ok(e.vt === "Ver todo" && e.vis, `«Ver todo» visible al abrir`);
    const cx = 206, cy = 520;
    // 1. gestos bruscos: acercar hasta el fondo, girar a lo loco, alejar hasta el fondo
    for (let k = 0; k < 6; k++) await A.pellizco(cx, cy, 30, 380);
    await A.arrastrar(cx - 150, cy + 60, 300, -200, 6, 8); await A.arrastrar(cx + 150, cy - 100, -320, 260, 6, 8);
    for (let k = 0; k < 3; k++) await A.pellizco(cx, cy, 40, 380);
    await A.w(1800);
    e = await est();
    ok(!e.dentro && !e.pegada, `tras acercar a lo bruto no queda dentro ni pegada (rescates ${e.rescates})`);
    await A.foto(`perder-${pag}-1-cerca.png`);
    // 2. «Ver todo» sigue a la vista y regresa
    ok(e.vis, "«Ver todo» sigue visible estando perdido");
    await A.toque(e.bx, e.by, 1500);
    e = await est();
    ok(cerca(e.d, d0) && await quieta(), `«Ver todo» regresa a la vista completa y se queda quieta, sin inercia (${e.d.toFixed(3)} m de ${d0.toFixed(3)})`);
    await A.foto(`perder-${pag}-2-vertodo.png`);
    // 3. alejar hasta el tope: no se va más lejos de lo que hace falta para verlo todo
    let p = await libre();
    for (let k = 0; k < 8; k++) await A.pellizco(p ? p[0] + (p[0] < 206 ? 60 : -60) : cx, p ? p[1] : cy, 110, 20);
    await A.w(700); e = await est();
    ok(e.d <= d0 * 1.5 && e.d > d0, `alejar tiene tope (${e.d.toFixed(3)} m; completa ${d0.toFixed(3)})`);
    await A.foto(`perder-${pag}-3-lejos.png`);
    // 4. doble toque en un lugar libre: vuelve a la vista completa
    p = await libre(); const n0 = e.dobles;
    ok(!!p, "hay un lugar libre para el doble toque");
    if (p) { await A.toque(p[0], p[1], 90); await A.toque(p[0], p[1], 1500); }
    e = await est();
    ok(e.dobles === n0 + 1 && cerca(e.d, d0), `doble toque vuelve a la vista completa (${n0} → ${e.dobles}; ${e.d.toFixed(3)} m)`);
    // 5. la cámara pegada a una pieza o dentro de ella: regresa sola
    const P = JSON.parse(await ev(`JSON.stringify(${g}.camaraKit().posesDePrueba())`));
    for (const c of ["pegada", "dentro"]) {
      if (!P[c]) { console.log(`  --  (sin pieza cerrada para probar «${c}»)`); continue; }
      const r0 = (await est()).rescates;
      await ev(`${g}.ponerCam(${JSON.stringify(P[c].p)}, ${JSON.stringify(P[c].t)})`);
      const dn = await est(); await A.w(2000); e = await est();
      // 22 dic: si la pose cae sobre algo bajo (un accesorio de la mesa), el piso del punto que se mira la despega antes del
      // rescate: no queda pegada ni dentro, y «Ver todo» sigue a la vista. Con rescate, además debe volver a la vista completa.
      const rescatada = e.rescates > r0;
      ok(dn[c] && !e.dentro && !e.pegada && e.vis && (rescatada ? cerca(e.d, d0) : c === "pegada"), `cámara ${c} (${dn[c]}) no se queda ahí (${rescatada ? "rescate" : "la despegó el piso"}: rescates ${r0} → ${e.rescates}; ${e.d.toFixed(3)} m)`);
      await A.foto(`perder-${pag}-4b-${c}.png`);
    }
    // 6. bajo la mesa (16 dic, lo halló probar-mono.mjs): seis pellizcos de abrir cerca de la orilla de abajo del lienzo
    //    bajaban el punto que se mira por debajo de la mesa y la cámara se iba tras él, con la pantalla vacía y sin rescate
    const mesa = async () => JSON.parse(await ev(`(() => { const C = ${g}.camaraKit(), c = ${g}.cam(); return JSON.stringify({ y: c[1], suelo: C.suelo(), bajo: C.bajoLaMesa(), rescates: C.rescates }); })()`));
    await A.toque(e.bx, e.by, 1500);
    const pt = JSON.parse(await ev(`(() => { const c = document.querySelector('canvas'); for (let y = innerHeight - 40; y > innerHeight / 2; y -= 40) for (const x of [innerWidth / 2, innerWidth / 3, innerWidth * 2 / 3]) {
      if (document.elementFromPoint(x - 30, y) === c && document.elementFromPoint(x + 30, y) === c) return JSON.stringify([x, y]); } return 'null'; })()`));
    ok(!!pt, "hay un lugar del lienzo cerca de la orilla de abajo para pellizcar");
    if (pt) {
      for (let k = 0; k < 6; k++) { await A.pellizco(pt[0], pt[1], 40, 280, 8); await A.w(400); }
      await A.w(3500);
      const m = await mesa(); e = await est();
      ok(Number.isFinite(m.suelo) && m.y >= m.suelo && !m.bajo && !e.dentro && !e.pegada, `tras 6 pellizcos de abrir abajo la cámara no queda bajo la mesa (y = ${m.y.toFixed(3)} m; lo más bajo de la pieza ${m.suelo.toFixed(3)} m)`);
      await A.foto(`perder-${pag}-5-abajo.png`);
      // y si de todos modos algo la pone bajo la mesa, no se queda ahí: el punto que se mira sube a la mesa y la cámara
      // con él (límite de inclinación de la página); si aun así quedara abajo, «bajo la mesa» cuenta como rescate
      await ev(`${g}.ponerCam([0.1, ${m.suelo - 0.05}, 0.3], [0, ${m.suelo - 0.1}, 0])`);
      await A.w(2500);
      const m2 = await mesa();
      ok(!m2.bajo && m2.y >= m2.suelo, `cámara puesta bajo la mesa no se queda ahí (y = ${m2.y.toFixed(3)} m; rescates ${m.rescates} → ${m2.rescates})`);
      await A.toque(e.bx, e.by, 1500);
    }
    await ev(`document.querySelector('#vistas').scrollLeft = 9999`); await A.w(300);
    ok((await est()).vis, "«Ver todo» sigue visible al recorrer las vistas");
    await A.foto(`perder-${pag}-4-final.png`);
    const errs = await ev("JSON.stringify(window.__errores||[])");
    ok(errs === "[]", `sin errores (${errs})`);
  } finally { A.cerrar(); }
}
console.log(mal ? `FALLARON ${mal}` : "TODO BIEN");
process.exit(mal ? 1 : 0);
