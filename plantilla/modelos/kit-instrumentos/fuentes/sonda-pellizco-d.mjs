// sonda temporal de D (23 dic): ¿el pellizco de dos dedos sobre una pieza que se agarra acerca la cámara sin mover la pieza, en cada página?
import { arrancar } from "./probador.mjs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos");
const G = `(() => { const k = Object.keys(window).find((k) => k.startsWith("__") && window[k] && typeof window[k].camaraKit === "function"); return k ? window[k] : null; })()`;
for (const p of (process.env.SOLO || "balanza,dinamometro,estereoscopio,ph,prensa-jeringas,probeta,termometro,mechero,microscopio-demo,separacion").split(",")) {
  const A = await arrancar({ raiz: RAIZ, salida: join(tmpdir(), "carril-D", "pellizco") });
  try {
    await A.abrir(`${p}/index.html?captura=1`, { ancho: 390, alto: 844, dpr: 3, listo: `(() => { const g = ${G}; return !!g && (!g.listo || g.listo()) && !!g.camaraKit(); })()` });
    await A.w(2500);
    const pt = await A.evalua(`(() => { const C = ${G}.camaraKit(), r = document.querySelector("canvas").getBoundingClientRect(), cv = document.querySelector("canvas");
      for (let y = r.top + r.height * 0.3; y < r.top + r.height * 0.75; y += 12) for (let x = r.left + 70; x < r.right - 70; x += 12)
        if (!C.libreEn(x, y) && [[-20, 0], [20, 0], [0, 0]].every(([a, b]) => document.elementFromPoint(x + a, y + b) === cv)) return { x, y };
      return null; })()`);
    if (!pt) { console.log(`  --  ${p}: no hallé una pieza que se agarre a la vista`); continue; }
    const lee = () => A.evalua(`(() => { const g = ${G}, C = g.camaraKit(); return { pel: C.pellizcos, agarres: C.agarres, cam: JSON.stringify(g.cam ? g.cam() : null), est: JSON.stringify(g.estado ? g.estado() : null), gesto: JSON.stringify(g.gesto ? g.gesto() : null) }; })()`);
    const a = await lee(); await A.pellizco(pt.x, pt.y, 40, 200); await A.w(1200); const b = await lee();
    const bien = b.cam !== a.cam && b.est === a.est;
    console.log(bien ? "  ok " : "  MAL", `${p}: pellizco sobre una pieza en (${Math.round(pt.x)}, ${Math.round(pt.y)}) · cámara ${b.cam !== a.cam ? "se acercó" : "NO se movió"} · estado ${b.est === a.est ? "igual" : "CAMBIÓ"} · pellizcos ${a.pel}→${b.pel} · agarres ${a.agarres}→${b.agarres} · gesto ${b.gesto}`);
    if (b.est !== a.est) { const x = JSON.parse(a.est), y = JSON.parse(b.est); console.log("      cambió:", Object.keys(y || {}).filter((k) => JSON.stringify(x[k]) !== JSON.stringify(y[k])).map((k) => `${k}: ${JSON.stringify(x[k])} → ${JSON.stringify(y[k])}`).join(" · ").slice(0, 600)); }
  } catch (e) { console.log("  --  " + p + ": " + String(e.message).slice(0, 200)); } finally { A.cerrar(); }
}
