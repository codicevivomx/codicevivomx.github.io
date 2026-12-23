// probar-turno.mjs — turno.mjs, semáforo de dos carriles (24 dic 2026): marca, cola y prioridad, dos turnos a la vez, exclusivo,
// dueño muerto, tope, una ficha por chat, --estado y convivencia con la versión vieja.
// En node, sin Chrome, con un semáforo de prueba en la carpeta temporal (no toca el de verdad). No pide turno.
// uso: node probar-turno.mjs   (~2 min)
import { spawn, spawnSync, execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const AQUI = dirname(fileURLToPath(import.meta.url)), TURNO = join(AQUI, "turno.mjs");
const VIEJA = "1e503b53";                        // el último commit con el turno.mjs de un solo carril
let mal = 0;
const ok = (c, t) => { console.log(c ? "  ok " : "  MAL", t); if (!c) mal++; };
const w = (ms) => new Promise((r) => setTimeout(r, ms));
const hasta = async (f, ms) => { for (const t0 = Date.now(); Date.now() - t0 < ms; await w(150)) if (f()) return true; return false; };
const vivo = (pid) => { try { process.kill(pid, 0); return true; } catch { return false; } };
/** un semáforo nuevo para cada caso */
function mesa() {
  const DIR = mkdtempSync(join(tmpdir(), "probar-turno-")), SEM = join(DIR, "semaforo.txt"), B = join(DIR, "orden.txt").replace(/\\/g, "/");
  const env = (carril, mas = {}) => ({ ...process.env, SEMAFORO: SEM, CARRIL: carril, TURNO_PAUSA_MS: "400", TURNO_MEM_GB: "0", TURNO_CPU: "101", TURNO_DISCO_GB: "0", TURNO_MAX: "2", PRIORIDAD: "", ...mas });
  // el comando anota «X+» al empezar y «X-» al acabar
  const dura = (letra, ms) => `node -e "const f=require('fs'),p=process.argv[1];f.appendFileSync(p,'${letra}+');setTimeout(()=>f.appendFileSync(p,'${letra}-'),${ms})" "${B}"`;
  /** @type {Record<string, string>} */ const sal = {};
  /** @type {Record<string, Promise<number>>} */ const fin = {};
  /** @type {Record<string, import("node:child_process").ChildProcess>} */ const hijos = {};
  const forma = (carril, comando, { banderas = [], mas = {}, guion = TURNO } = {}) => {
    const h = spawn(process.execPath, [guion, ...banderas, "probar-turno-" + carril, comando], { env: env(carril, mas) }); hijos[carril] = h; sal[carril] = "";
    h.stdout.on("data", (d) => { sal[carril] += d; }); h.stderr.on("data", (d) => { sal[carril] += d; }); fin[carril] = new Promise((r) => h.on("exit", (c) => r(c ?? 1)));
  };
  const orden = () => (existsSync(B) ? readFileSync(B, "utf8") : "");
  return { DIR, SEM, COLA: join(DIR, "semaforo-cola"), TURNOS: join(DIR, "semaforo-turnos"), REG: join(DIR, "semaforo-registro.txt"), env, dura, forma, sal, fin, hijos, orden, cierra: () => { try { rmSync(DIR, { recursive: true, force: true }); } catch { /* alguien la tiene abierta */ } } };
}
const estadoDe = (M) => spawnSync(process.execPath, [TURNO, "--estado"], { env: M.env("X"), encoding: "utf8" }).stdout;

{ console.log("== la marca se revisa antes de esperar");
  const M = mesa(); writeFileSync(M.SEM, "X · 00:00\n"); writeFileSync(join(M.DIR, "pc-ocupada.txt"), "prueba\n");
  const casos = [
    ["separacion sin guia", "SOLO=arranque node plantilla/modelos/separacion/fuentes/captura-separacion.mjs", /no coincide[\s\S]*Usa esta marca: "captura-separacion"/, "una descripción en vez de una expresión"],
    ["captura-balanza", "node a/captura-balanza.mjs && node a/captura-ph.mjs; node b/probar-kit.mjs", /captura-ph\.mjs[\s\S]*probar-kit\.mjs[\s\S]*Usa esta marca: "captura-balanza\|captura-ph\|probar-kit"/, "una marca que solo reconoce una de tres suites: dice cuáles faltan"],
    ["arranque", "SOLO=arranque node m/captura-demo.mjs", /no coincide/, "una marca que solo coincide con una variable de entorno"],
    ["captura-(", "node m/captura-demo.mjs", /no es una expresión regular válida/, "una marca que no es expresión regular"],
    ["captura-demo", undefined, /faltan datos[\s\S]*uso:/, "sin comando"],
  ];
  for (const [marca, comando, espera, nombre] of casos) {
    const t0 = Date.now(), r = spawnSync(process.execPath, [TURNO, String(marca), ...(comando === undefined ? [] : [String(comando)])], { env: M.env("C"), encoding: "utf8" });
    ok(r.status === 2 && /** @type {RegExp} */ (espera).test(r.stderr) && Date.now() - t0 < 5000, `${nombre}: sale 2 con el motivo, sin esperar`);
  }
  ok(readFileSync(M.SEM, "utf8").startsWith("X ·") && (!existsSync(M.COLA) || readdirSync(M.COLA).length === 0), "al rechazar no toca el semáforo ni se forma en la cola");
  const bien = spawnSync(process.execPath, [TURNO, "CAPTURA-(balanza|ph)|probar-kit", "node a/captura-balanza.mjs && node a/captura-ph.mjs; X=1 node b/probar-kit.mjs --rapido"], { env: M.env("C"), encoding: "utf8", timeout: 2500 });
  ok(bien.status !== 2 && /la PC está ocupada/.test(bien.stdout || ""), "una marca que reconoce las tres suites pasa la revisión (y espera: la PC está ocupada)");
  M.cierra(); }

{ console.log("== cola: orden de llegada, integración primero, una ficha por chat, pc-ocupada y --estado");
  const M = mesa(); writeFileSync(join(M.DIR, "pc-ocupada.txt"), "Gato · prueba\n");
  mkdirSync(M.COLA, { recursive: true }); writeFileSync(join(M.COLA, "000000000000001-Z-999999.txt"), "Z · fantasma\n");   // ficha de un proceso que ya no existe
  const uno = { mas: { TURNO_MAX: "1" } };
  M.forma("B", M.dura("B", 300), uno); await w(700); M.forma("C", M.dura("C", 300), uno); await w(700); M.forma("A", M.dura("A", 300), { ...uno, banderas: ["--integracion"] }); await w(1500);
  ok(readdirSync(M.COLA).sort().map((n) => n.split("-")[1]).join("") === "BCA", "los tres quedan formados, cada uno con su ficha (la fantasma se limpió)");
  ok(M.orden() === "" && /la PC está ocupada/.test(M.sal.B), "con pc-ocupada.txt nadie arranca");
  const doble = spawnSync(process.execPath, [TURNO, "probar-turno-x", "node -e 1"], { env: M.env("B"), encoding: "utf8" });
  ok(doble.status === 2 && /ya tiene una ficha/.test(doble.stderr), "una ficha por chat: la segunda del mismo carril sale 2 y lo dice");
  const est = estadoDe(M);
  ok(/CORREN: nadie/.test(est) && /ESPERAN[\s\S]*A · integración[\s\S]*B · normal[\s\S]*C · normal/.test(est) && /OCUPADA/.test(est), "--estado dice quién espera, en el orden en que pasará, y que la PC está ocupada");
  rmSync(join(M.DIR, "pc-ocupada.txt"));
  const cod = await Promise.all(Object.values(M.fin));
  ok(M.orden() === "A+A-B+B-C+C-", `con un solo turno pasan de uno en uno: la integración y luego por llegada (${M.orden()})`);
  ok(cod.every((c) => c === 0) && readFileSync(M.SEM, "utf8").trim() === "" && readdirSync(M.COLA).length === 0 && readdirSync(M.TURNOS).length === 0, "terminan bien; semáforo, cola y registro de turnos quedan vacíos");
  ok(readFileSync(M.REG, "utf8").split("\n").filter((l) => /sale 0/.test(l)).length === 3, "cada turno deja su renglón en el registro");
  M.cierra(); }

{ console.log("== dos turnos normales a la vez; el tercero espera");
  const M = mesa();
  M.forma("B", M.dura("B", 4000)); await w(300); M.forma("C", M.dura("C", 4000)); await w(300); M.forma("A", M.dura("A", 500));
  await hasta(() => /B\+C\+|C\+B\+/.test(M.orden()), 10000); await w(600);
  const est = estadoDe(M);
  ok(/^[BC]\+[BC]\+$/.test(M.orden()), `B y C corren a la vez y A espera (${M.orden()})`);
  ok(/CORREN\r?\n {2}[BC] · normal[\s\S]*\n {2}[BC] · normal[\s\S]*ESPERAN[\s\S]*A · normal/.test(est) && /^v2 · /.test(readFileSync(M.SEM, "utf8")), "--estado dice quién corre y desde cuándo; el semáforo dice «v2 · …» para la versión vieja");
  await Promise.all(Object.values(M.fin));
  ok(/^[BC]\+[BC]\+[BC]-/.test(M.orden()) && M.orden().indexOf("A+") > M.orden().search(/[BC]-/) && /A-/.test(M.orden()), `A entra cuando uno termina (${M.orden()})`);
  ok(/\(segundo\)/.test(M.sal.B + M.sal.C), "el segundo turno lo dice (lleva otro puerto)");
  M.cierra(); }

{ console.log("== falta memoria o procesador: no entra el segundo turno");
  const M = mesa();
  M.forma("B", M.dura("B", 2500)); await w(1200); M.forma("C", M.dura("C", 300), { mas: { TURNO_MEM_GB: "99999" } });
  await Promise.all(Object.values(M.fin));
  ok(M.orden() === "B+B-C+C-" && /segundo turno: quedan .* GB de memoria/.test(M.sal.C), `sin memoria de sobra C espera a que B termine y dice por qué (${M.orden()})`);
  M.cierra(); }

{ console.log("== exclusivo: corre solo y, al formarse, no entran pruebas nuevas");
  const M = mesa();
  M.forma("B", M.dura("B", 3000)); await w(1200); M.forma("E", M.dura("E", 1500), { banderas: ["--exclusivo"] }); await w(900); M.forma("C", M.dura("C", 300));
  await Promise.all(Object.values(M.fin));
  ok(M.orden() === "B+B-E+E-C+C-", `el exclusivo espera a B, C no entra aunque había lugar, y pasa después (${M.orden()})`);
  ok(/turno exclusivo: espero a que acaben/.test(M.sal.E) && /exclusivo/.test(M.sal.C), "cada uno dice por qué espera");
  const N = mesa(); N.forma("F", N.dura("F", 300), { banderas: ["--medida"] }); await N.fin.F;
  ok(/turno exclusivo, tope 30 min/.test(N.sal.F), "--medida es exclusivo, con tope de 30 min");
  M.cierra(); N.cierra(); }

{ console.log("== dueño muerto: se libera solo; a un proceso vivo no se le quita por edad");
  const M = mesa(); mkdirSync(M.TURNOS, { recursive: true });
  const reg = (pid) => JSON.stringify({ carril: "Z", pid, hora: Date.now() - 3 * 3600000, latido: Date.now() - 3 * 3600000, llegada: 1, exclusivo: true, prio: true, marca: "z", ranura: 0, tope_min: 30 });
  writeFileSync(join(M.TURNOS, "Z-999999.json"), reg(999999)); writeFileSync(M.SEM, "v2 · Z (exclusivo) · desde 00:00\n");
  const t0 = Date.now(); M.forma("B", M.dura("B", 200)); await M.fin.B;
  ok(M.orden() === "B+B-" && Date.now() - t0 < 30000 && /ya no existe: turno liberado/.test(readFileSync(M.REG, "utf8")), `con el PID muerto, B entra en ${((Date.now() - t0) / 1000).toFixed(1)} s (menos de 30) y queda anotado`);
  writeFileSync(join(M.TURNOS, `Z-${process.pid}.json`), reg(process.pid));       // tres horas de viejo, pero su proceso vive
  M.forma("C", M.dura("C", 200)); await w(4000);
  ok(M.orden() === "B+B-" && /corre un turno exclusivo \(Z\)/.test(M.sal.C), "un turno de tres horas con su proceso vivo no se libera por edad");
  rmSync(join(M.TURNOS, `Z-${process.pid}.json`)); await M.fin.C;
  ok(M.orden() === "B+B-C+C-", "al soltarlo, C pasa");
  M.cierra(); }

{ console.log("== tope: termina solo sus procesos, lo dice y queda en el registro");
  const M = mesa(), P = join(M.DIR, "pid.txt").replace(/\\/g, "/");
  const ajeno = spawn(process.execPath, ["-e", "setTimeout(() => {}, 60000)"]);            // un node que no es del turno: no se toca
  const t0 = Date.now(); M.forma("B", `node -e "require('fs').writeFileSync(process.argv[1], String(process.pid)); setTimeout(() => {}, 120000)" "${P}"`, { mas: { TURNO_TOPE_MIN: "0.05" } });
  const c = await M.fin.B, pid = +readFileSync(P, "utf8");
  ok(c === 4 && /TOPE: pasó de 0\.05 min/.test(M.sal.B) && Date.now() - t0 < 25000, `pasado el tope sale 4 y lo dice (${((Date.now() - t0) / 1000).toFixed(1)} s)`);
  ok(await hasta(() => !vivo(pid), 5000), "su proceso hijo ya no existe");
  ok(vivo(/** @type {number} */ (ajeno.pid)), "un node que no es suyo sigue vivo"); ajeno.kill();
  ok(/CORTADO por el tope/.test(readFileSync(M.REG, "utf8")) && readdirSync(M.TURNOS).filter((n) => n.endsWith(".json")).length === 0 && readFileSync(M.SEM, "utf8").trim() === "", "queda el renglón «CORTADO por el tope» y el turno se suelta");
  M.cierra(); }

{ console.log("== convive con la versión vieja de turno.mjs");
  const M = mesa(), viejo = join(M.DIR, "turno.mjs");   // se llama igual: así se reconoce un turno viejo entre los procesos
  // en la copia, «SUITE» no reconoce nada: así el viejo no espera a las suites reales de otros carriles y solo se prueban semáforo y cola
  let hay = true; try { writeFileSync(viejo, execFileSync("git", ["show", `${VIEJA}:plantilla/modelos/kit-instrumentos/fuentes/turno.mjs`], { cwd: AQUI, encoding: "utf8" }).replace(/const SUITE = "[^"]*"/, 'const SUITE = "ninguna-suite-de-verdad"')); } catch { hay = false; }
  if (!hay) console.log(`  NO COMPROBADO: no encontré el commit ${VIEJA} con la versión vieja`);
  else {
    // 1) corre uno nuevo: el viejo espera a que acabe
    M.forma("B", M.dura("B", 3000)); await hasta(() => M.orden() === "B+", 8000);
    M.forma("V", M.dura("V", 2500), { guion: viejo, mas: { TURNO_PAUSA_MS: "500" } }); await w(1500);
    ok(M.orden() === "B+" && /el semáforo está tomado/.test(M.sal.V), "mientras corre un turno nuevo, el viejo ve el semáforo tomado y espera");
    // 2) el viejo llegó antes: uno nuevo que se forma después espera a que termine
    await M.fin.B; await w(300); M.forma("C", M.dura("C", 300));
    if (!(await hasta(() => /V\+/.test(M.orden()), 90000))) {
      console.log("  NO COMPROBADO: el turno viejo no arrancó en 90 s (espera a que no corran suites de otros carriles en la PC)");
      M.hijos.V.kill(); M.hijos.C.kill();          // solo los dos turnos que lanzó esta prueba
    } else {
      await Promise.all([M.fin.V, M.fin.C]);
      ok(M.orden() === "B+B-V+V-C+C-", `el viejo llegó antes y pasa solo; el nuevo entra cuando acaba (${M.orden()})`);
      ok(/hago fila|versión vieja/.test(M.sal.C), "el nuevo dice que espera a la versión vieja");
    }
    // 3) un semáforo viejo sin dueño vivo se libera sin esperar 45 min
    const N = mesa(); writeFileSync(N.SEM, "Q · 00:00\n"); const t0 = Date.now(); N.forma("B", N.dura("B", 200)); await N.fin.B;
    ok(N.orden() === "B+B-" && Date.now() - t0 < 30000, `un semáforo de la versión vieja sin proceso vivo se libera en ${((Date.now() - t0) / 1000).toFixed(1)} s`);
    N.cierra();
  }
  M.cierra(); }
console.log(mal ? `FALLARON ${mal}` : "TODO BIEN");
process.exit(mal ? 1 : 0);
