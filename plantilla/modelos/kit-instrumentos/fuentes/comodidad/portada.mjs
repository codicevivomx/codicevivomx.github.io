// Regla 7 · la imagen de espera es el mismo objeto que se va a usar: mientras baja el 3D se ve portada.webp, así que se toma del modelo (hacer-portada.mjs) y
// portada.json guarda con cuál. Si el modelo cambió después, falla. Una pieza sin 3D o sin portada no espera con ninguna imagen.
import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

/** la huella del modelo que se ve en alta @param {string} dir */
export function huellaModelo(dir) { const N = JSON.parse(readFileSync(join(dir, "niveles.json"), "utf8")), q = N.niveles.alta || Object.values(N.niveles)[0]; return createHash("sha256").update(readFileSync(join(dir, q.archivo))).digest("hex").slice(0, 16); }

/** @param {{ dir: string }} o @returns {{ regla: number, dice: string, sinDato?: boolean }[]} */
export function revisar({ dir }) {
  if (!existsSync(join(dir, "niveles.json"))) return [];
  if (!existsSync(join(dir, "portada.webp"))) return /class="portada"|id="portada"/.test(readFileSync(join(dir, "index.html"), "utf8")) ? [{ regla: 7, dice: "la portada no tiene imagen de su modelo" }] : [];
  if (!existsSync(join(dir, "portada.json"))) return [{ regla: 7, sinDato: true, dice: "no se sabe si la imagen de espera es del modelo de hoy: falta portada.json (hacer-portada.mjs)" }];
  return JSON.parse(readFileSync(join(dir, "portada.json"), "utf8")).modelo === huellaModelo(dir) ? [] : [{ regla: 7, dice: "la imagen de espera es de un modelo anterior: al cargar se ve otro objeto (vuelve a correr hacer-portada.mjs)" }];
}
