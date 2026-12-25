// La cuenta de la sal, sin Chrome: node plantilla/interactivos/entrar-celula/sal-foto/pruebas/probar-modelo.mjs
import { readFileSync } from "node:fs";
import { crearModelo, medidas } from "../modelo.js";
const D = JSON.parse(readFileSync(new URL("../celulas.json", import.meta.url))), m = crearModelo(D.celulas), dt = 1 / 60; let mal = 0; const di = (ok, t) => { console.log(ok ? "bien" : "MAL ", t); if (!ok) mal++; };
const corre = (fin) => { let s = 0, salto = 0; while (s < 60 && !fin()) { const a = m.cels.map((c) => c.ve); m.paso(dt); s += dt; m.cels.forEach((c, i) => { salto = Math.max(salto, Math.abs(c.ve - a[i])); }); } return [s, salto]; };
di(m.enFoto(), "empieza como la foto"); m.echa("sal"); const T = m.cels.map(() => 0); let s1 = 0; const [s, j] = corre(() => { s1 += dt; m.cels.forEach((c, i) => { if (!T[i] && c.ve < 0.95) T[i] = s1; }); return m.quieto(); }), v = m.cels.map((c) => c.ve).sort((a, b) => a - b);
di(v.at(-1) < 0.92, `todas se despegan: queda de ${v[0].toFixed(2)} a ${v.at(-1).toFixed(2)}, en ${s.toFixed(1)} s`); di(v.at(-1) - v[0] > 0.1, "no todas igual"); T.sort((a, b) => a - b); di(T.at(-1) - T[0] > 2, `cada una a su ritmo: se notan de ${T[0].toFixed(1)} a ${T.at(-1).toFixed(1)} s`); di(j < 0.01, `sin saltos (${j.toFixed(4)} por cuadro)`);
di(m.cels.every((c) => medidas(c).every(Number.isFinite)), "medidas sin huecos"); m.echa("llave"); const [e, j2] = corre(() => m.t > 5 && m.enFoto()); di(m.enFoto(), `con agua de la llave vuelve a la foto en ${e.toFixed(1)} s`); di(j2 < 0.012, `sin saltos al volver (${j2.toFixed(4)})`);
console.log(mal ? `${mal} MAL` : "TODO BIEN"); process.exitCode = mal ? 1 : 0;
