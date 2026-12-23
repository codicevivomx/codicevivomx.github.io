// El agua casi no tiene color y la raya de nivel del kit es blanca: aquí la orilla se marca en gris azulado, al frente y
// atrás. La usan separación y pH.
// shortcut: se inserta en el texto del shader del kit; quitar cuando crearLiquido traiga la orilla como opción (pedido a A en docs/carriles/C.md)
const FRENTE_GRIS = "  float gris = dot(";
let faltan = 0;      // materiales del kit donde no se pudo marcar (las suites piden 0)
const mallasDe = (L) => { const m = []; L?.malla.traverse((o) => { if (o.material?.userData?.tipo === "liquido") m.push(o.material); }); return m; };

// px: lo menos que mide la raya; detrás del vidrio ámbar de los goteros se necesita más gruesa
export function conOrilla(L, px = 2) {
  for (const m of mallasDe(L)) {
    if (!m.fragmentShader.includes(FRENTE_GRIS)) { if (!faltan++) console.warn("kit/liquido.js cambió: el agua se dibuja sin la orilla marcada"); continue; }
    m.fragmentShader = m.fragmentShader.replace(FRENTE_GRIS, `  float ancho = max(0.0008, ${px.toFixed(1)} * fwidth(vW.y)), orilla = 1.0 - smoothstep(ancho * 0.7, ancho, uNivel - vW.y);
  c = mix(c, vec3(0.06, 0.14, 0.19), orilla * 0.9); a = max(a, orilla * 0.9);
${FRENTE_GRIS}`);
  }
  return L;
}
// para las suites: cuántos líquidos la llevan
export const orillaDe = (liquidos) => ({ faltan, marcados: liquidos.filter((L) => mallasDe(L).some((m) => m.fragmentShader.includes("orilla"))).length });
