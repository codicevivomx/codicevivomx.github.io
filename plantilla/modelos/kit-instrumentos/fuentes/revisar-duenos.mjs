// npm run revisar:duenos — un dueño por sistema (docs/arquitectura.md). Falla si una pieza del kit hace por su cuenta lo
// que le toca al kit. Sin navegador: lee el código fuente de plantilla/interactivos/<pieza>/*.js (no armado/ ni vendor/).
//
// Cámara (dueño: kit/camara.js):
//   C1. toda pieza con OrbitControls crea la cámara del kit (crearCamara);
//   C2. la pose (posición, punto que se mira, lookAt) solo se escribe en el cauce de la pieza: ponerCamara(), viajar(),
//       el paso del viaje en el cuadro (las líneas junto a `viaje.p0`) y el gancho de pruebas ponerCam();
//   C3. proyección y navegación (setViewOffset, fov, zoom, zoomToCursor, enablePan, mouseButtons, touches) solo en el kit;
//   C4. topes (minDistance, maxDistance) solo al crear los controles (Object.assign) o dentro de viajar();
//   C5. con «Ver todo» que se recalcula (crearEncuadre), viajar() pide antes el tope al kit (CAM.limites()): si no, el tope
//       viejo jala la cámara y el encuadre la vuelve a alejar sin parar (mechero, 12 dic).
// Sonido (dueño: kit/sonido.js): S1. ninguna pieza crea su AudioContext.
// Las excepciones van en EXCEPCIONES con su porqué (y en docs/arquitectura.md); una excepción que ya no se usa también falla,
// para que no se queden de adorno.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const RAIZ = process.argv[2] || join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos");
const FUERA = new Set(["kit", "vendor", "armado", "node_modules", "pruebas", "fuentes"]);
// regla → archivo (relativo a interactivos/) → porqué
const EXCEPCIONES = {
  C5: {
    "prensa-jeringas/prensa-jeringas.js": "su tope es lejos × 1.6, el doble de «Ver todo»: no entra en la pelea; con CAM.limites() en cada viaje se rompía la prueba de doblar la manguera (C, 12 dic)",
  },
  C3: {
    "microscopio-demo/demo.js": "marco propio (setViewOffset en proyectar): es el original del que salió el marco del kit; migrar a `marco: true` de crearCamara está pendiente (arquitectura.md)",
  },
  C2: {
    "encuadre-piezas/encuadre.js": "sonda: prueba una pose y regresa la cámara como estaba; se quita cuando C use CAM.verTodo",
  },
};

const POSE = /\b(camara|camera)\.(position\.(set|copy|lerp|lerpVectors|add|addScaledVector|sub|applyMatrix4)\(|lookAt\(|quaternion\.copy\()|\bcontroles\.target\.(set|copy|lerp|lerpVectors|add|addScaledVector)\(/;
const PROY = /\b(camara|camera)\.(setViewOffset|clearViewOffset)\(|\b(camara|camera)\.(fov|zoom)\s*=[^=]|\bcontroles\.(zoomToCursor|enablePan|screenSpacePanning|mouseButtons|touches)\s*=[^=]/;
const TOPE = /\bcontroles\.(minDistance|maxDistance)\s*=[^=]/;
const AUDIO = /new\s+(window\.)?(webkit)?AudioContext\b/;

function archivos(dir) {
  const out = [];
  for (const n of readdirSync(dir)) {
    const p = join(dir, n);
    if (statSync(p).isDirectory()) { if (!FUERA.has(n)) out.push(...archivos(p)); }
    else if (n.endsWith(".js") && !n.endsWith(".min.js")) out.push(p);
  }
  return out;
}
// renglones dentro del cuerpo de las funciones con ese nombre (cuenta llaves; basta para el estilo de estas páginas)
function cuerpos(lineas, nombres) {
  const dentro = new Set();
  const re = new RegExp(`^\\s*(async\\s+)?function\\s+(${nombres.join("|")})\\s*\\(|^\\s*(${nombres.join("|")})\\s*\\([^)]*\\)\\s*\\{`);
  for (let i = 0; i < lineas.length; i++) {
    if (!re.test(lineas[i])) continue;
    let prof = 0, empezo = false;
    for (let j = i; j < lineas.length; j++) {
      dentro.add(j);
      for (const ch of lineas[j].replace(/(["'`])(?:\\.|(?!\1).)*\1/g, "")) { if (ch === "{") { prof++; empezo = true; } else if (ch === "}") prof--; }
      if (empezo && prof <= 0) break;
    }
  }
  return dentro;
}

const mal = [], usadas = new Set();
const falla = (regla, f, i, txt) => {
  const r = relative(RAIZ, f).replace(/\\/g, "/");
  if (EXCEPCIONES[regla]?.[r]) { usadas.add(`${regla}:${r}`); return; }
  mal.push(`${regla}  ${r}:${i + 1}  ${txt.trim().slice(0, 110)}`);
};
let piezas = 0;
for (const f of archivos(RAIZ)) {
  const src = readFileSync(f, "utf8"), L = src.split(/\r?\n/);
  const delKit = /from\s+["'][./]*kit\//.test(src) || /encuadre-piezas/.test(f);
  if (!delKit) continue;                                   // láminas y piezas viejas sin kit: fuera de estas reglas
  piezas++;
  if (/OrbitControls/.test(src) && /new\s+OrbitControls/.test(src) && !/crearCamara\s*\(/.test(src)) falla("C1", f, 0, "usa OrbitControls sin crearCamara del kit");
  const cauce = cuerpos(L, ["ponerCamara", "viajar", "ponerCam"]), enViajar = cuerpos(L, ["viajar"]);
  L.forEach((l, i) => { if (/\bponerCam\s*\([^)]*\)\s*\{/.test(l)) cauce.add(i); });          // gancho de pruebas en una línea de window.__…
  if (/crearEncuadre\s*\(/.test(src) && !/encuadre-piezas/.test(f)) {
    const i = L.findIndex((l) => /^\s*function\s+viajar\s*\(/.test(l));
    if (i < 0 || ![...enViajar].some((k) => /CAM\??\.limites\(\)/.test(L[k]))) falla("C5", f, Math.max(0, i), "viajar() sin CAM.limites() con «Ver todo» que se recalcula");
  }
  const pasoViaje = new Set();
  L.forEach((l, i) => { if (/\bviaje\.(p0|p1)\b/.test(l) && !/viaje\s*=\s*\{/.test(l)) for (let k = i - 4; k <= i + 4; k++) pasoViaje.add(k); });
  L.forEach((l, i) => {
    const s = l.replace(/\/\/.*$/, "");
    if (POSE.test(s) && !cauce.has(i) && !pasoViaje.has(i)) falla("C2", f, i, l);
    if (PROY.test(s)) falla("C3", f, i, l);
    if (TOPE.test(s) && !enViajar.has(i)) falla("C4", f, i, l);
    if (AUDIO.test(s)) falla("S1", f, i, l);
  });
}
for (const [regla, m] of Object.entries(EXCEPCIONES)) for (const r of Object.keys(m)) if (!usadas.has(`${regla}:${r}`)) mal.push(`${regla}  ${r}: excepción que ya no hace falta (quítala de EXCEPCIONES y de docs/arquitectura.md)`);

console.log(`revisar:duenos · ${piezas} archivos de piezas con kit · excepciones: ${[...usadas].join(", ") || "ninguna"}`);
if (mal.length) { console.log(`MAL (${mal.length}): una pieza hace lo que le toca al kit (docs/arquitectura.md)\n  ` + mal.join("\n  ")); process.exit(1); }
console.log("TODO BIEN: cada sistema tiene un solo dueño");
