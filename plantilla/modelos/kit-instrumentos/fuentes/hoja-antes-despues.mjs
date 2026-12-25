// Junta en una hoja por pieza las capturas de capturas-interfaz.mjs: arriba cómo estaba, abajo cómo queda. No abre Chrome.
//   node plantilla/modelos/kit-instrumentos/fuentes/hoja-antes-despues.mjs <antes> <después> <salida>
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync } from "node:fs";
import { join } from "node:path";
const [, , ANTES, DESPUES, SALIDA] = process.argv;
const QUE = ["portada", "escena", "alternativos", "guia", "ficha", "prueba", "ajustes", "ocular"], ANCHO = { cel: 390, pc: 760, proy: 900 }, ALTO = { cel: 844, pc: 428, proy: 506 };
const NOMBRE = { cel: "celular 390", pc: "PC 1280", proy: "proyector 1920" }, LETRA = "C\\:/Windows/Fonts/segoeuib.ttf";
mkdirSync(SALIDA, { recursive: true });
const piezas = [...new Set(readdirSync(DESPUES).map((f) => /^(.+)-(cel|pc|proy)-\w+\.png$/.exec(f)?.[1]).filter(Boolean))];
for (const p of piezas) for (const t of Object.keys(ANCHO)) {
  const col = QUE.filter((q) => existsSync(join(DESPUES, `${p}-${t}-${q}.png`))); if (!col.length) continue;
  const W = ANCHO[t], H = ALTO[t], entradas = [], filtros = [], sitios = [];
  [[ANTES, "antes"], [DESPUES, "ahora"]].forEach(([dir, cual], fila) => col.forEach((q, i) => {
    const f = join(dir, `${p}-${t}-${q}.png`), n = fila * col.length + i, txt = existsSync(f) ? `${cual} · ${q}` : `${cual} · no había`;
    entradas.push(...(existsSync(f) ? ["-i", f] : ["-f", "lavfi", "-i", `color=c=0x8593a6:s=${W}x${H}:d=1`]));
    filtros.push(`[${n}:v]scale=${W}:${H}:force_original_aspect_ratio=decrease,pad=${W + 16}:${H + 44}:8:36:color=0x465160,drawtext=fontfile='${LETRA}':text='${txt}':x=10:y=8:fontsize=20:fontcolor=white,format=rgb24[c${n}]`);
    sitios.push(`${i * (W + 16)}_${fila * (H + 44)}`);
  }));
  const n = col.length * 2, salida = join(SALIDA, `${p}-${t}.jpg`);
  execFileSync("ffmpeg", ["-y", "-v", "error", ...entradas, "-filter_complex", `${filtros.join(";")};${filtros.map((_, k) => `[c${k}]`).join("")}xstack=inputs=${n}:layout=${sitios.join("|")}[f]`, "-map", "[f]", "-frames:v", "1", "-q:v", "4", salida]);
  console.log(`${salida} · ${NOMBRE[t]} · ${col.length} pantallas`);
}
