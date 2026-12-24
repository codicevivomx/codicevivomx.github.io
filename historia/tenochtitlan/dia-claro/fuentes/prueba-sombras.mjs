// prueba-sombras.mjs — compila todos los sombreadores tal como los junta la página, sin abrir Chrome. No pide turno.
//   node prueba-sombras.mjs        (necesita una tarjeta que entienda «#version 300 es»; usa moderngl con uv)
// No sustituye a la revisión en Chrome: el navegador es más estricto en algunas cosas.
import { readFileSync, writeFileSync, mkdtempSync, rmSync } from "node:fs"; import { tmpdir } from "node:os"; import { join } from "node:path"; import { spawnSync } from "node:child_process";
const AQUI = new URL("../", import.meta.url), lee = (n) => readFileSync(new URL(n, AQUI), "utf8"), { Dia, NIVELES } = await import("../dibuja.js"), cfg = JSON.parse(lee("escenas.json")), sale = new Map();
const nada = () => ({}), gl = new Proxy({}, { get: (_, k) => k === "LINK_STATUS" ? "LINK" : k === "VERTEX_SHADER" ? "v" : k === "FRAGMENT_SHADER" ? "f" : k === "createShader" ? (t) => ({ t }) : k === "shaderSource" ? (s, x) => { s.x = x; } : k === "createProgram" ? () => ({}) : k === "attachShader" ? (p, s) => { p[s.t] = s.x; } : k === "getProgramParameter" ? (_p, q) => q === "LINK" ? true : 0 : typeof k === "string" && k === k.toUpperCase() ? k : nada });
for (const id of ["lago", "pie"]) for (const nivel of Object.keys(NIVELES)) {
  let lista; const yo = Object.create(Dia.prototype); Object.assign(yo, { gl, cfg, programas: new Map(), pr: {}, cajon: new Map(), trae: async (n, t) => t === "texto" ? lee(n) : t === "json" ? JSON.parse(lee(n)) : null, imagen: async () => ({}), arma: async (l) => { lista = l; throw new Error("alto"); } });
  await yo.carga(id, nivel).catch((e) => { if (e.message !== "alto") throw e; }); delete yo.arma; yo.programas = new Map(); await Dia.prototype.arma.call(yo, lista); for (const [k, o] of yo.programas) sale.set(`${id} ${k}`, [o.p.v, o.p.f]);
}
const cab = "#version 300 es\nprecision highp float; precision highp int;\n"; for (const d of ["", "#define OLA8\n"]) sale.set("olas " + d, [cab + d + "#define PROF 0.\n" + lee("sombras/pantalla.vert"), cab + d + lee("../agua/olas.frag")]);
const T = mkdtempSync(join(tmpdir(), "sombras-")), f = join(T, "p.json"); writeFileSync(f, JSON.stringify([...sale]));
const py = `import json, sys, moderngl
g = moderngl.create_standalone_context(require=430); mal = 0; P = json.load(open(sys.argv[1], encoding="utf8"))
for n, (v, f) in P:
    try: g.program(vertex_shader=v, fragment_shader=f).release()
    except Exception as e: mal += 1; print("FALLA", n, str(e)[:900])
print(len(P), "programas en", g.info["GL_RENDERER"], "·", f"{mal} fallas" if mal else "TODO BIEN"); sys.exit(bool(mal))`;
const r = spawnSync("uv", ["run", "--no-project", "--with", "moderngl", "python", "-X", "utf8", "-c", py, f], { encoding: "utf8" }); console.log(r.stdout + (r.status ? r.stderr.slice(-1500) : "")); rmSync(T, { recursive: true }); process.exit(r.status);
