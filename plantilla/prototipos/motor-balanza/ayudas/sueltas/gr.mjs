import G from "/home/claude/mb/plantilla/prototipos/motor-balanza/formas/grabados.js";
console.log(G.length, Object.keys(G[0])); for (const g of G) { const k = Object.keys(g).map((x) => x + ":" + (Array.isArray(g[x]) || ArrayBuffer.isView(g[x]) ? "len " + g[x].length : JSON.stringify(g[x])?.slice(0, 60))); console.log(k.join(" ").slice(0, 300)); }
