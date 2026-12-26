// Maitl en la mesa de la laminilla (comun/mesa-maitl.js): la mano sola, en node, sin navegador ni turno.
//   node plantilla/interactivos/sub-celula-vegetal/pruebas/probar-mesa-maitl.mjs
import { readFileSync } from "node:fs";
import { crearMesaMano } from "../comun/mesa-maitl.js";
import { leerTacto } from "../../kit/tacto.js";
import { crearControles } from "../../kit/maitl-controles.js";
let mal = 0; const ok = (c, t) => { if (!c) { mal++; console.log("  MAL", t); } else console.log("  ok ", t); };
const lee = (p) => JSON.parse(readFileSync(new URL(p, import.meta.url), "utf8"));
const T = leerTacto(lee("../c/tacto.json")), E = lee("../c/escena.json"), U = E.nodos.sub_papel_usados;
const ORILLA = { x: 10, y: -1 }, dt = 1 / 60;
const nueva = () => { const av = []; const M = crearMesaMano({ T, tipos: ["sal", "llave"], usados: [U[0] - 6, U[1] + 34, U[2] + 0.3], orilla: () => ORILLA, zLlevar: 14, zPapel: 1.3, avisos: { alAsentar: (id) => av.push(`asienta ${id}`), alPoner: (id, l) => av.push(`${id} en ${l}`) } }); return { M, av }; };
const espera = (M, si, max = 3) => { let t = 0; while (!si() && t < max) { M.paso(dt); t += dt; } return t; };
// el paso más largo de una pieza en un cuadro (mm): nada brinca
const sigue = (M, id, s) => { let peor = 0, a = M.ver(id); for (let t = 0; t < s; t += dt) { M.paso(dt); const b = M.ver(id); peor = Math.max(peor, Math.hypot(b.x - a.x, b.y - a.y, b.z - a.z)); a = b; } return peor; };
const junto = (a, b, tol = 0.2) => Math.hypot(a.x - b[0], a.y - b[1], a.z - b[2]) < tol;

console.log("1. Los datos coinciden con el render");
{
  const { M } = nueva();
  for (const k of ["sal", "llave"]) { const f = E.nodos["sub_frasco_" + k]; ok(junto(M.ver("gotero_" + k), [f[0], f[1], f[2] + 6], 0.01) && M.enFrasco("gotero_" + k), `el gotero de ${k} empieza en su frasco`); }
  ok(junto(M.ver("papel"), E.nodos.sub_papel, 0.01) || Math.abs(M.ver("papel").z - E.nodos.sub_papel[2]) < 0.6, "el papel empieza en la pila");
  ok(M.enPila(), "y Maitl lo sabe desde el principio: el primer toque al botón la pone, no la quita");
}
console.log("2. El gotero");
{
  const { M, av } = nueva(); ok(M.tomar("gotero_sal"), "se toma"); M.llevar(-11, 0);
  const p = sigue(M, "gotero_sal", 0.6), v = M.ver("gotero_sal"); ok(junto(v, [-11, 0, 14]), `llega a la orilla, a la altura de llevar (${v.x.toFixed(1)}, ${v.y.toFixed(1)}, ${v.z.toFixed(1)})`); ok(p < 35, `sin brincos: lo más que avanza en un cuadro son ${p.toFixed(1)} mm`);
  M.regresar(); const q = sigue(M, "gotero_sal", 1); const f = E.nodos.sub_frasco_sal; ok(M.enFrasco("gotero_sal") && junto(M.ver("gotero_sal"), [f[0], f[1], f[2] + 6]), "al soltarlo regresa a su frasco y asienta"); ok(q < 25, `y el regreso tampoco brinca (${q.toFixed(1)} mm)`); ok(av.join() === "asienta gotero_sal", `avisa una vez: ${av.join(", ")}`);
  M.tomar("gotero_sal"); M.llevar(-64, -116); espera(M, () => false, 0.6); ok(!M.enFrasco("gotero_sal") && M.enMano === "gotero_sal", "sobre el frasco de la llave no se mete: no es el suyo"); M.regresar(); espera(M, () => M.enFrasco("gotero_sal")); ok(M.enFrasco("gotero_sal"), "y desde ahí también vuelve al suyo");
  M.tomar("gotero_sal"); M.llevar(-11, 0); espera(M, () => false, 0.4); M.regresar(); M.paso(dt); M.tomar("gotero_llave"); ok(M.enFrasco("gotero_sal") && M.enMano === "gotero_llave", "si toma el otro a medio regreso, el primero termina en su frasco");
}
{
  const { M } = nueva(); let llego = false; M.tomar("gotero_sal"); M.ir(-11, 0, 14, () => { llego = true; }); espera(M, () => llego); const v = M.ver("gotero_sal");
  ok(llego && M.enMano === "gotero_sal" && junto(v, [-11, 0, 14], 0.4), "con los botones sale de su frasco y llega a la orilla"); M.regresar(); espera(M, () => M.enFrasco("gotero_sal")); ok(M.enFrasco("gotero_sal") && !M.enMano, "y regresa solo");
}
console.log("3. El papel");
{
  const { M, av } = nueva(); M.tomar("papel"); M.llevar(10.2, -1); espera(M, () => false, 0.6); ok(M.dejar(), "en la orilla se queda"); espera(M, () => false, 0.3); const p = M.ver("papel"); ok(junto(p, [10.2, -1, 1.3], 0.3), `ahí mismo (${p.x.toFixed(1)}, ${p.y.toFixed(1)}, ${p.z.toFixed(1)})`);
  M.mojar(); M.tomar("papel"); M.llevar(40, -60); espera(M, () => false, 0.4); ok(!M.dejar(), "fuera de la orilla no se queda"); M.regresar(); const q = sigue(M, "papel", 1); ok(av.at(-1) === "papel en usados", `empapado va con los usados (${av.join(", ")})`); ok(q < 25, `por un camino, sin desaparecer (${q.toFixed(1)} mm por cuadro)`);
  M.otraTira(); M.paso(dt); ok(M.enPila(), "y queda lista otra tira de la pila"); M.tomar("papel"); M.llevar(40, -60); espera(M, () => false, 0.4); M.regresar(); espera(M, () => M.enPila()); ok(M.enPila(), "seco, regresa a la pila");
  ok(!M.revisar().length, `Maitl no reporta nada raro ${M.revisar().join(" · ")}`);
}
{
  const { M, av } = nueva(); M.tomar("papel"); M.llevar(10.2, -1); espera(M, () => false, 0.6); M.dejar(); espera(M, () => false, 0.3); M.tomar("papel"); M.regresar(); espera(M, () => false, 0.1); M.mojar(); espera(M, () => !M.enMano);
  ok(!M.enMano && av.at(-1) === "papel en usados", "si se moja cuando ya iba de regreso, termina con los usados y no se queda en la mano");
}
console.log("4. El micrométrico");
{
  const av = [], C = crearControles(T.controles, { alTope: (id, l) => av.push(l) }); C.poner("enfoque", 0.5); C.tomar("enfoque"); C.empujar("enfoque", 0.9); C.empujar("enfoque", 0.1); for (let i = 0; i < 6; i++) C.paso(dt);
  ok(C.valor("enfoque") === 1 && av.join() === "1", "se detiene en su tope y avisa una vez"); ok(C.estado("enfoque").cede > 0.2, "y se siente: cede un poco contra él"); C.soltar("enfoque"); for (let i = 0; i < 60; i++) C.paso(dt); ok(C.estado("enfoque").cede === 0 && C.valor("enfoque") === 1, "al soltarlo se queda donde estaba");
}
console.log(mal ? `FALLAN ${mal}` : "TODO BIEN"); process.exit(mal ? 1 : 0);
