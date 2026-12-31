// CHROME=ayudas/chrome.sh MIN_LIBRE_GB=1 REPO_D=/ruta/al/repo-de-D node ayudas/comodidad-d.mjs /tmp/pesar-suelta 433 datos,carga,uso,ayuda salida.json ligera
// La prueba de D («revisar:comodidad»), sin cambiarla, sobre la página armada de Pesar. REPO_D: una copia del repo en integracion/comodidad (git worktree add).
// Antes de cada corrida: pkill -9 -f remote-debugging-port (un Chrome viejo ocupa el puerto)
import { readFileSync, writeFileSync } from "node:fs"; const F = `${process.env.REPO_D}/plantilla/`;
const { arrancar } = await import(F + "modelos/kit-instrumentos/fuentes/probador.mjs"), { medir } = await import(F + "modelos/kit-instrumentos/fuentes/comodidad/pantalla.mjs"), { revisarContrato } = await import(F + "interactivos/kit/pieza/comodidad.js");
const [raiz, ancho, partes, sal, cal = "alta"] = process.argv.slice(2), C = JSON.parse(readFileSync(process.env.DATOS || new URL("../completa/pesar/comodidad.json", import.meta.url), "utf8"));
const A = await arrancar({ raiz, salida: "/tmp/pesar-fotos", puerto: 8700 + +ancho % 97 }), abrir = A.abrir;
A.abrir = (u, o) => { const q = u.split("?")[1] || ""; const l = o.listo?.includes("__pieza") ? "!!globalThis.__comodidad && document.getElementById('portada')?.hidden && !document.body.classList.contains('abriendo')" : o.listo; return abrir(`index.html?nivel=${cal}&calidad=${cal}&${q}`, { ...o, listo: l }); };
let r = []; if (partes.includes("datos")) r.push(...revisarContrato(C).map((x) => ({ ...x, estado: "sin" })));
const p = partes.split(",").filter((x) => x !== "datos"); if (p.length) try { r.push(...await medir({ A, id: "pesar", ancho: +ancho, C, partes: p, salida: "/tmp/pesar-fotos" })); } catch (e) { console.log("se cortó", e); }
for (const x of r.sort((a, b) => a.regla - b.regla)) console.log(String(x.regla).padStart(2), x.estado.padEnd(4), x.dice); writeFileSync(sal, JSON.stringify(r)); console.log(A.consola.filter((x) => /ERROR/.test(x)).slice(0, 3)); A.cerrar(); process.exit(0);
