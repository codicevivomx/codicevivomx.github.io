// medir-recorre.mjs — recorrer la muestra con el ocular (Gato, 1 ene: en su celular ahí es donde más bajan los cuadros).
// Arrastra la imagen y las perillas (la mitad «Recorre»), ~1.6 campos en 2.4 s con regreso, en Dibujo, Realista y Foto. De cada uno: el cuadro más lento,
// cuántos pasan de 33 ms y de 50, cuántas imágenes se hicieron en ese rato y quién trabajaba: imágenes (baldosas), campo (componer, desenfoque, halos), 3D, interfaz.
//   node medir-recorre.mjs   env: AUM=4|10|40 · CPU=6 · CALIDAD=media|ligera · ANCHO=433 · MUESTRA=cebolla · BORROSA=1 (un poco fuera de foco) · RAIZ (carpeta «interactivos» de otra copia) · SIN_PERFIL=1 · OTROS=1 (qué más trabajaba)
//   REVISA=1: sale con 1 si un cuadro pasa de TOPE ms (150)
import { tmpdir } from "node:os";
import { arrancar } from "./probador.mjs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
const V = process.env, AUM = V.AUM || "4", CPU = +(V.CPU || 6), ANCHO = +(V.ANCHO || 433), TOPE = +(V.TOPE || 150), ALTO = ANCHO > 900 ? 1080 : 872, MUESTRA = V.MUESTRA || "cebolla";
const A = await arrancar({ raiz: resolve(V.RAIZ || join(dirname(fileURLToPath(import.meta.url)), "../../../interactivos")), salida: tmpdir(), puerto: 8475, gpu: !V.SIN_GPU });
const ev = (e) => A.evalua(e), J = (e) => ev(`JSON.stringify(${e})`).then((s) => JSON.parse(s ?? "null"));
const hasta = async (e, ms = 12000) => { const t = Date.now(); while (Date.now() - t < ms) { if (await ev(`!!(${e})`)) return true; await A.w(60); } return false; };
const DE = [["imágenes", /^(baldosa|porPartes|baldosaPlano|hornearRealista|dibujarCampo|dibujarPlano)$/], ["desenfoque", /^(piramide|conDesenfoque|capaConDesenfoque|halos|capa)$/], ["campo", /^(pintar|componer|precargar)$/, /campo\.js/], ["3D", /^(dibujar|render|WebGLRenderer\.render)$/], ["vigía", /vig|leerLienzo|revisa/i, /lienzo-seguro/], ["interfaz", /^(sincronizarUI|pintarOculares|actualizarModelo|cuadro|correMuestra)$/]];
const filas = []; let mal = 0;
try {
  await A.abrir(`microscopio-demo/index.html?captura=1&ojos=1&calidad=${V.CALIDAD || "media"}&fuente`, { ancho: ANCHO, alto: ALTO, movil: ANCHO < 900, dpr: ANCHO < 900 ? 2 : 1, listo: "!!window.__demo?.ojos?.()?.P.activa" });
  await hasta("__demo.ojos().D.lista"); await A.toque(ANCHO * 0.5, 200, 700);
  await ev(`(() => { const D = __demo, E = D.E; E.luz = true; D.ojos().modo('libre'); D.ponerLaminilla(); ${MUESTRA === "cebolla" ? "" : `D.ponerMuestra("${MUESTRA}");`} E.rev = E.revVis = ${{ 4: 0, 10: 1, 40: 2 }[AUM]}; E.platina = -0.0001; E.micro = 0.0001; D.cambio(); return 1; })()`); await A.w(1500);
  await ev("(__demo.abrirOcular(), 1)"); if (!(await hasta("__demo.modo() === 'ocular' && !__demo.viajando()"))) throw new Error("no entró al ocular");
  if (V.BORROSA) await ev("(__demo.E.micro += 0.00004, __demo.cambio(), 1)");
  await A.cdp("Profiler.enable"); await A.cdp("Profiler.setSamplingInterval", { interval: 1000 });
  console.log(`— recorrer · ${MUESTRA} ${AUM}× · ${V.CALIDAD || "media"} · CPU ×${CPU} · ${ANCHO}`);
  for (const estilo of ["dibujo", "realista", "foto"]) {
    for (let k = 0; k < 4 && (await ev("__demo.vistaEstilo()")) !== estilo; k++) { await ev("(document.getElementById('o-estilo').click(), 1)"); await A.w(700); }
    if ((await ev("__demo.vistaEstilo()")) !== estilo) { console.log(`  ver ${estilo}: a ${AUM}× no hay`); continue; }
    for (const con of ["imagen", "perillas"]) {
      await ev("(__demo.E.carroX = __demo.E.carroY = 0, __demo.cambio(), 1)"); await A.w(300); await hasta("!__demo.pendientes?.()", 5000); await A.cdp("Emulation.setCPUThrottlingRate", { rate: CPU }); await A.w(500);
      const c = await J("(() => { const q = document.getElementById('campo').getBoundingClientRect(); return [q.left + q.width / 2, q.top + q.height / 2, q.width]; })()");
      const o = con === "imagen" ? [c[0], c[1]] : [ANCHO * 0.78, ALTO * 0.8], L = Math.min(c[2] * 0.8, con === "imagen" ? 999 : ANCHO * 0.36);
      await ev("(() => { const E = __demo.E, R = window.__r = { t: [], n0: __demo.baldosas()[1], d0: __demo.dibujos3d?.() ?? 0, x: [E.carroX, E.carroY], va: 1, mas: 0 }; let a = performance.now(); R.t0 = a; const f = () => { const n = performance.now(); R.t.push([Math.round(n - R.t0), Math.round((n - a) * 10) / 10]); a = n; R.mas = Math.max(R.mas, Math.hypot(E.carroX - R.x[0], E.carroY - R.x[1])); if (R.va) requestAnimationFrame(f); }; requestAnimationFrame(f); return 1; })()");
      if (!V.SIN_PERFIL) { await A.cdp("Profiler.start"); await ev("(function marcaDeReloj() { window.__marca = performance.now(); while (performance.now() - __marca < 25); return 1; })()"); }
      const seg = con === "imagen" ? [[-1, -0.35], [-1, 0.2], [1, 0.3]] : [[-1, -0.3], [-1, 0.3], [1, -0.3]];      // tres pasadas: dos hacia lo nuevo y una de regreso
      for (const [x, y] of seg) { const x0 = o[0] - x * L / 2, y0 = o[1] - y * L / 2, t = Date.now(); await A.puntero("abajo", x0, y0); for (let k = 0; k < 1;) { k = Math.min(1, (Date.now() - t) / 800); await A.puntero("mover", x0 + x * L * k, y0 + y * L * k); await A.w(8); } await A.puntero("arriba", x0 + x * L, y0 + y * L); await A.w(60); }
      const p = V.SIN_PERFIL ? null : (await A.cdp("Profiler.stop")).result.profile, d = await J("(__r.va = 0, { t: __r.t, n: __demo.baldosas()[1] - __r.n0, d3: (__demo.dibujos3d?.() ?? 0) - __r.d0, mas: __r.mas * 1e6, t0: __r.t0, marca: window.__marca })"); await A.cdp("Emulation.setCPUThrottlingRate", { rate: 1 });
      const t = d.t.slice(4), ms = t.map((q) => q[1]), peor = Math.max(...ms); let quien = "";
      if (p) {
        const N = new Map(p.nodes.map((n) => [n.id, n])), papa = new Map(); for (const n of p.nodes) for (const h of n.children || []) papa.set(h, n.id);
        const de = (s) => { for (let n = s; n; n = papa.get(n)) { const q = N.get(n).callFrame; for (const [k, r, u] of DE) if (r.test(q.functionName) && (!u || u.test(q.url))) return k; } const q = N.get(s).callFrame.functionName; return q === "(idle)" ? "libre" : q === "(program)" ? "navegador" : "otros"; };
        let x = p.startTime; const ts = p.timeDeltas.map((q) => (x += q)), i0 = p.samples.findIndex((s) => N.get(s).callFrame.functionName === "marcaDeReloj"), cero = ts[i0] / 1000 - d.marca + d.t0;
        const suma = (a, b) => { const o = {}; ts.forEach((q, i) => { const m = q / 1000 - cero; if (m >= a && m <= b) { const k = de(p.samples[i]); o[k] = (o[k] || 0) + p.timeDeltas[i] / 1000; } }); return Object.entries(o).filter(([k, v]) => v > 1 && k !== "libre").sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k} ${Math.round(v)}`).join(" · "); };
        // de la interfaz y de lo que no cae en ningún grupo: qué función era, con quién la llamó
        const suelto = {}; ts.forEach((q, i) => { const g = de(p.samples[i]); if (g !== "otros" && g !== "interfaz") return; const c = []; for (let n = p.samples[i]; n && c.length < 4; n = papa.get(n)) { const f = N.get(n).callFrame; if (f.functionName && !/three/.test(f.url)) c.push(`${f.functionName}:${f.lineNumber + 1}`); } const k = c.join(" ← "); suelto[k] = (suelto[k] || 0) + p.timeDeltas[i] / 1000; });
        if (V.OTROS) console.log("        otros: " + Object.entries(suelto).sort((a, b) => b[1] - a[1]).slice(0, 14).map(([k, v]) => `${Math.round(v)} ${k}`).join(" | "));
        quien = `\n        en todo: ${suma(0, 1e9)}\n        los 3 más lentos: ${[...t].sort((a, b) => b[1] - a[1]).slice(0, 3).map(([c, m]) => `${Math.round(m)} ms [${suma(c - m, c)}]`).join(" | ")}`;
      }
      const f = { peor, m33: ms.filter((q) => q > 34).length }; filas.push(f); const campos = d.mas / (await ev("__demo.obj()[Math.round(__demo.E.rev)]?.fov ?? 1")), b = d.mas > 1 && (!V.REVISA || peor <= TOPE); if (!b) mal++;
      console.log(`  ${b ? "ok " : "MAL"} ${estilo.padEnd(8)} ${con.padEnd(8)} peor ${String(Math.round(peor)).padStart(4)} ms · >33: ${f.m33} · >50: ${ms.filter((q) => q > 50).length} · de ${ms.length} cuadros · imágenes ${d.n} · mesa ${d.d3 || "en cada cuadro"} · llegó a ${campos.toFixed(2)} campos${quien}`);
    }
  }
  const err = A.consola.filter((c) => /^ERROR|^error/.test(c)); if (err.length) { mal++; console.log("  MAL errores en la página", err.slice(0, 2)); }
} catch (e) { mal++; console.log("  MAL se cortó:", e.message); } finally { A.cerrar(); }
console.log(`${filas.length} recorridos · peor cuadro ${Math.round(Math.max(0, ...filas.map((f) => f.peor)))} ms · >33 en total ${filas.reduce((n, f) => n + f.m33, 0)} · ${mal} MAL`); process.exit(mal ? 1 : 0);
