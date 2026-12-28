// Qué hizo de verdad cada motor mientras se jugaba (27 dic 2026): sonidos que sonaron, vibraciones y hojas del cuaderno.
// Se llama antes de cambiar de página y al terminar; solo informa, no aprueba ni reprueba.
export async function medirMotores(evalua, pieza) {
  const r = await evalua(`(async () => {
    const P = window.__${pieza}, reg = window.__caquiztli?.registro() || []; if (!P || !reg.length) return "";
    const suma = (l) => l.reduce((o, x) => (o[x] = (o[x] || 0) + 1, o), {});
    const hojas = await Promise.race([P.cuaderno?.()?.paginas?.().then((x) => x.map((p) => p.titulo)).catch(() => null), new Promise((s) => setTimeout(s, 1500, null))]);
    return JSON.stringify({ suenan: suma(reg.filter((x) => x.sono).map((x) => x.evento)), callados: suma(reg.filter((x) => !x.sono).map((x) => x.evento + ": " + x.motivo)),
      vibraciones: (window.__vibraciones || []).length, cuaderno: hojas });
  })()`).catch(() => "");
  if (r) console.log("MOTORES", pieza, r);
}
