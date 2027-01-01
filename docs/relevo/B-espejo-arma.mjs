// arma.mjs <carpeta de capturas> <salida.webp> — cada foto al entrar (izquierda) y en su tope (derecha), con ffmpeg
import { execFileSync } from "node:child_process"; import { writeFileSync } from "node:fs";
const [, , S, OUT] = process.argv, L = 400, C = 3, AR = 46, SEP = 30;
const V = [["cebolla", "10x"], ["cebolla", "40x"], ["cebolla", "100x"], ["hoja", "40x"], ["hoja", "100x"], ["sangre", "40x"], ["sangre", "100x"], ["maguey", "10x"], ["maguey", "40x"], ["maguey", "100x"], ["diatomeas", "10x"], ["diatomeas", "40x"], ["diatomeas", "100x"], ["raiz", "10x"], ["raiz", "40x"]];
const N = { cebolla: "Cebolla", hoja: "Hoja", sangre: "Sangre", maguey: "Maguey morado", diatomeas: "Diatomeas", raiz: "Raíz" }, NUEVO = new Set(["sangre-40x", "sangre-100x", "maguey-10x", "diatomeas-40x", "diatomeas-100x"]);
const W = C * (2 * L + 10 + SEP) + SEP, H = 70 + Math.ceil(V.length / C) * (L + AR + 24), en = [], f = [], t = [];
const fuente = "fontfile='C\\:/Windows/Fonts/segoeui.ttf'", negra = "fontfile='C\\:/Windows/Fonts/segoeuib.ttf'";
f.push(`color=0x0f1722:s=${W}x${H}:d=1[b0]`); let n = 0, b = 0;
const r = `${L}:${L}`, txt = (s, x, y, tam, col, fu) => { const a = `${S}/_t${t.length}.txt`; writeFileSync(a, s); t.push(`drawtext=${fu}:textfile='${a.replace(":", "\\:")}':x=${x}:y=${y}:fontsize=${tam}:fontcolor=${col}`); };
txt("Cada foto: al entrar (izquierda) y en la esquina de su tope (derecha)", SEP, 18, 30, "white", negra);
V.forEach(([id, a], i) => { const x = SEP + (i % C) * (2 * L + 10 + SEP), y = 70 + Math.floor(i / C) * (L + AR + 24);
  txt(`${N[id]} · ${a.replace("x", "×")}${NUEVO.has(id + "-" + a) ? " · cambió hoy" : ""}`, x + 4, y + 6, 26, NUEVO.has(id + "-" + a) ? "0x7fe0c3" : "0xd5dde8", negra);
  for (const [k, l] of ["entra", "tope"].entries()) { en.push("-i", `${S}/${id}-${a}-${l}.png`); f.push(`[${n}]scale=${r}:flags=lanczos,format=rgba[i${n}];[i${n}][m${n}]alphamerge[c${n}];[b${b}][c${n}]overlay=${x + k * (L + 10)}:${y + AR}[b${b + 1}]`); n++; b++; } });
const masc = `color=black:s=${L}x${L}:d=1,format=gray,geq=lum='255*clip(${L / 2}-hypot(X-${L / 2}+.5,Y-${L / 2}+.5),0,1)',split=${n}${Array.from({ length: n }, (_, i) => `[m${i}]`).join("")}`;
execFileSync("ffmpeg", ["-y", "-loglevel", "error", ...en, "-filter_complex", [masc, ...f, `[b${b}]${t.join(",")}`].join(";"), "-frames:v", "1", "-q:v", "88", OUT], { stdio: "inherit" }); console.log(OUT, W, H);
