// bateria-base.mjs — las pruebas de Chrome que deben pasar antes de avisar «base lista» (docs/relevo/D.md), una tras otra dentro de un solo turno.
// uso: CARRIL=D node turno.mjs "D · base 1" "node plantilla/modelos/kit-instrumentos/fuentes/bateria-base.mjs toques agarres360 …"      sin nombres: los lista
// Cada turno dura 15 min como mucho: se pide por partes. Bitácoras y capturas, en la carpeta temporal (SALIDA= para otra): se vuelven a sacar corriéndola.
import { spawnSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
const K = dirname(fileURLToPath(import.meta.url)), M = resolve(K, "..", ".."), REPO = resolve(M, "..", ".."), INTER = join(REPO, "plantilla", "interactivos"), S = process.env.SALIDA || join(tmpdir(), "bateria-base");
const kit = (/** @type {string} */ f) => join(K, f), mesa = (/** @type {string} */ MESA, /** @type {number} */ ANCHO) => [kit("probar-maitl-mesas.mjs"), [INTER, "$"], { MESA, ANCHO }];
/** nombre → [prueba, argumentos («$»: su carpeta de capturas), ambiente] @type {Record<string, any[]>} */
const T = {
  repetido: [kit("probar-toque-repetido.mjs"), []], repetido2: [kit("probar-toque-repetido.mjs"), [], { TANDA: 2 }], repetido3: [kit("probar-toque-repetido.mjs"), [], { TANDA: 3, VECES: 2 }], toques: [kit("probar-toques-navegar.mjs"), []], toques2: [kit("probar-toques-navegar.mjs"), [], { SOLO: "3,11,14" }], toques3: [kit("probar-toques-navegar.mjs"), [], { SOLO: "15,16,17,18,19,20,21,22" }], mesas360: [kit("probar-maitl-mesas.mjs"), [INTER, "$"], { ANCHO: 360 }], mesas1280: [kit("probar-maitl-mesas.mjs"), [INTER, "$"], { ANCHO: 1280 }],
  ...Object.fromEntries(["huecos", "agarres", "encajes"].flatMap((m) => [360, 390, 1280].map((a) => [m + a, mesa(m, a)]))),      // un Chrome por mesa
  gestos: [kit("probar-maitl-gestos.mjs"), [INTER, "$"]], hilo: [kit("probar-maitl-hilo-pagina.mjs"), ["$"]], mano: [kit("probar-mano-clara-pagina.mjs"), ["$"]], soplar: [kit("probar-maitl-soplar-pagina.mjs"), ["$"]],
  sonido: [kit("probar-sonido.mjs"), [], { SALIDA: "$" }], paneles: [kit("probar-paneles-lectura.mjs"), ["$"]], molde: [kit("probar-molde.mjs"), ["$"]], minijuego: [kit("probar-minijuego.mjs"), ["$"]], vacio: [kit("probar-cuadro-vacio.mjs"), [INTER, "$"]], vacioSep: [kit("probar-cuadro-vacio.mjs"), [INTER, "$", "separacion"]],
  tlahcuilo: [kit("probar-tlahcuilo.mjs"), [INTER, "$"]], ollin: [kit("probar-ollin-pagina.mjs"), [INTER, "$"]], perfiles: [kit("probar-perfiles.mjs"), []],
  manos: [kit("probar-manos-lado.mjs"), ["$"]],
  camara: [kit("probar-camara.mjs"), [INTER, "$"]], intencion: [kit("probar-maitl-intencion.mjs"), [], { SALIDA: "$" }],
  objetos: [join(M, "microscopio/fuentes/probar-objetos-microscopio.mjs"), [], { SOLO: "360x740" }], entrar: [join(INTER, "entrar-celula/pruebas/probar-entrar.mjs"), ["$", "390"]],
  balanza: [join(M, "balanza/fuentes/captura-balanza.mjs"), ["$"], { SOLO: "arranque,toques" }], mechero: [join(M, "mechero/fuentes/captura-mechero.mjs"), ["$"], { SOLO: "arranque,motores" }],
  micro: [join(M, "microscopio/fuentes/captura-demo.mjs"), ["$"], { SOLO: "base" }],
};
const pide = process.argv.slice(2), sin = pide.filter((n) => !T[n]); if (!pide.length || sin.length) { console.log(sin.length ? `No hay: ${sin.join(", ")}` : "Pide una o varias:", "\n  " + Object.keys(T).join(" ")); process.exit(2); }
let mal = 0; mkdirSync(S, { recursive: true }); console.log("bitácoras y capturas:", S);
for (const n of pide) {
  const [prueba, args, amb = {}] = T[n], suya = join(S, n), pon = (/** @type {any} */ x) => (x === "$" ? suya : String(x)), t = Date.now(); mkdirSync(suya, { recursive: true });
  const r = spawnSync(process.execPath, [prueba, ...args.map(pon)], { encoding: "utf8", cwd: REPO, env: { ...process.env, ...Object.fromEntries(Object.entries(amb).map(([k, v]) => [k, pon(v)])) }, timeout: 8 * 60000, maxBuffer: 1e8 });
  const txt = (r.stdout || "") + (r.stderr || ""), f = txt.split("\n").filter((l) => /^\s*(MAL|FALLA|✗)|"ok":false/.test(l)); writeFileSync(join(S, `${n}.txt`), txt); if (r.status !== 0) mal++;
  console.log(`${n}: ${r.status === null ? "se cortó por tiempo" : `salida ${r.status}`} · ${Math.round((Date.now() - t) / 1000)} s · fallas ${f.length}`); f.slice(0, 6).forEach((l) => console.log("   " + l.trim().slice(0, 220)));
}
process.exit(mal ? 1 : 0);
