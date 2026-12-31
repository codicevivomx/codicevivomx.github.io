import { execFileSync } from "node:child_process"; import { readFileSync } from "node:fs"; import { leerPNG } from "/tmp/w/dcom/plantilla/modelos/kit-instrumentos/fuentes/blindaje.mjs";
export const lee = (f) => { if (!f.endsWith(".png")) { execFileSync("python3", ["-c", `import cv2;cv2.imwrite('/tmp/w/v/_x.png',cv2.imread('${f}'))`]); f = "/tmp/w/v/_x.png"; } return leerPNG(readFileSync(f)); };
