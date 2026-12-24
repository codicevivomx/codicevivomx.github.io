// portada.mjs — Las dos portadas del mechero (vertical y ancha), hechas en Blender con los mismos objetos y la misma toma con que
// empieza la página. Abre la página en Chrome, le pide las piezas ya puestas en su lugar, y portada.py las pinta con Cycles.
//     CARRIL=C node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "medir-portada" "node plantilla/modelos/mechero/fuentes/portada.mjs medir-portada"
//     node plantilla/modelos/mechero/fuentes/copiar-a-la-pagina.mjs
// env: BLENDER (ruta del programa) · ESCENA (usar una escena ya guardada y no abrir Chrome)
import { spawnSync } from "node:child_process";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { arrancar } from "../../kit-instrumentos/fuentes/probador.mjs";
const AQUI = dirname(fileURLToPath(import.meta.url)), MODELO = join(AQUI, ".."), INTER = join(AQUI, "../../../interactivos");
const BLENDER = process.env.BLENDER || "C:/Program Files/Blender Foundation/Blender 5.2/blender.exe";

// las mallas que se ven, ya en su lugar de la mesa: puntos, normales, color y acabado (los atributos que arma luz.js)
const PEDIR = `(() => {
  const e = __mechero.luz().mesa.parent, V = e.position.constructor, out = [];
  const b64 = (a) => { let s = ""; const u = new Uint8Array(a.buffer, a.byteOffset, a.byteLength); for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode(...u.subarray(i, i + 8192)); return btoa(s); };
  e.updateMatrixWorld(true);
  e.traverseVisible((o) => {
    const m = o.material; if (!o.isMesh || !m || !m.userData.luz || !m.uniforms || m.transparent) return;
    const g = o.geometry, P = g.attributes.position, N = g.attributes.normal, J = g.attributes.aColor, S = g.attributes.aSup, M = g.attributes.aMas, n = P.count, v = new V();
    const p = new Float32Array(n * 3), q = new Float32Array(n * 3), c = new Float32Array(n * 3), s = new Float32Array(n * 4), l = new Float32Array(n * 3), nm = o.normalMatrix.clone().getNormalMatrix(o.matrixWorld);
    for (let i = 0; i < n; i++) {
      v.fromBufferAttribute(P, i); l.set([v.x, v.y, v.z], i * 3); v.applyMatrix4(o.matrixWorld); p.set([v.x, v.y, v.z], i * 3);
      v.fromBufferAttribute(N, i).applyMatrix3(nm).normalize(); q.set([v.x, v.y, v.z], i * 3);
      if (J) { c.set([J.getX(i), J.getY(i), J.getZ(i)], i * 3); s.set([S.getX(i), S.getY(i), S.getZ(i), M ? M.getY(i) : 0], i * 4); }
      else { const k = m.uniforms.uColor.value, z = m.uniforms.uSup.value; c.set([k.r, k.g, k.b], i * 3); s.set([z.x, z.y, z.z, m.uniforms.uMol.value], i * 4); }
    }
    const I = g.index ? Uint32Array.from(g.index.array) : Uint32Array.from({ length: n }, (_, i) => i);
    out.push({ nombre: o.name || o.parent?.name || "", p: b64(p), n: b64(q), c: b64(c), s: b64(s), l: b64(l), i: b64(I) });
  });
  return JSON.stringify(out);
})()`;
async function escena(archivo) {
  const A = await arrancar({ raiz: INTER, puerto: 8043, salida: dirname(archivo), gpu: true });
  try {
    await A.abrir("mechero/index.html?captura=entrada&calidad=deluxe", { ancho: 1552, alto: 762, movil: false, dpr: 1, listo: "!!window.__mechero && __mechero.listo() && document.getElementById('cargando').hidden" });
    for (let i = 0; i < 60 && (await A.evalua("__mechero.tla().nivel")) !== "deluxe"; i++) await A.w(500);
    const t = await A.evalua(PEDIR); if (JSON.parse(t).length < 5) throw new Error("la página no entregó sus piezas");
    writeFileSync(archivo, t);
  } finally { A.cerrar(); }
  return archivo;
}
const datos = process.env.ESCENA || (await escena(join(mkdtempSync(join(tmpdir(), "portada-mechero-")), "escena.json")));
const r = spawnSync(BLENDER, ["-b", "-noaudio", "--python-exit-code", "1", "-P", join(AQUI, "portada.py"), "--", datos, join(INTER, "mechero", "laboratorio.webp"), MODELO], { stdio: "inherit" });
process.exit(r.status ?? 1);
