// Lo que la suite de una pieza prueba de Tlamatini y Amatl, igual en todas: el misterio al abrir, y predecir y comparar dentro de Guíame.
// (El motor completo se prueba en probar-amatl.mjs; que cada opción sea cierta cuando debe, en contenido/misterios/revisar.mjs.)
//   const TLA = pruebaTlamatini({ evalua, gancho: "__ph", anota, foto });
//   await TLA.predice("mezcla", 1);          en el paso predice_mezcla: la tarjeta se lee completa, y elige la segunda opción
//   await TLA.compara("mezcla", 1);          en compara_mezcla: dice que pasó la segunda opción, con su porqué; toca «Seguir»
//   await TLA.misterio("cel-misterio.png");  página recién abierta con ?bienvenida=0 (sin captura) y ya en «Empezar»
// gancho: la pieza expone guia(), L, tlamatini() y cuaderno().
export function pruebaTlamatini({ evalua, gancho, anota, foto = async () => {} }) {
  const w = (ms) => new Promise((r) => setTimeout(r, ms));
  const json = async (expr) => JSON.parse(await evalua(`JSON.stringify(${expr})`));
  async function hasta(expr, ms = 12000) { for (let t = 0; t < ms; t += 100) { if (await evalua(expr)) return true; await w(100); } return false; }
  const dato = (id) => json(`${gancho}.L.datos.tlamatini.predicciones.find((p) => p.id === ${JSON.stringify(id)})`);
  // la tarjeta del paso: completa en la pantalla, sin texto cortado, y cada botón al alcance del dedo (nada encima, 44 px de alto)
  const tarjeta = (id) => json(`(() => {
    const c = document.getElementById("pasos"), r = c.getBoundingClientRect(), t = document.getElementById("paso-texto");
    const botones = [...document.querySelectorAll("#paso-acciones button")].map((b) => { const q = b.getBoundingClientRect(), e = document.elementFromPoint(q.x + q.width / 2, q.y + q.height / 2);
      return { texto: b.textContent, alto: Math.round(q.height), libre: !!e && b.contains(e) }; });
    return { id: ${gancho}.guia().id, dentro: r.top >= 0 && r.left >= 0 && r.right <= innerWidth && r.bottom <= innerHeight, cortado: t.scrollHeight > t.clientHeight + 2 || t.scrollWidth > t.clientWidth + 2,
      texto: t.textContent, botones, bien: ${gancho}.guia().id === ${JSON.stringify(id)} && botones.length > 0 && botones.every((b) => b.libre && b.alto >= 44) };
  })()`);
  const tocar = (texto) => evalua(`(() => { const b = [...document.querySelectorAll("#paso-acciones button")].find((x) => x.textContent === ${JSON.stringify(texto)}); b?.click(); return !!b; })()`);
  // llega al paso y espera a que la tarjeta quede en la mesa (de cerca, regresa sola en 1.8 s)
  async function llega(paso) { await hasta(`${gancho}.guia().id === ${JSON.stringify(paso)} && ${gancho}.E.modo !== "ocular"`); await w(700); return tarjeta(paso); }

  async function predice(id, opcion, nombre = "") {
    const p = await dato(id), v = await llega(`predice_${id}`), op = p.opciones[opcion].texto;
    anota(`${nombre}Tlamatini «${id}»: la pregunta y sus opciones se leen y se tocan`, v.bien && v.dentro && !v.cortado && v.texto === p.pregunta && p.opciones.every((o) => v.botones.some((b) => b.texto === o.texto)), v);
    await foto(`tlamatini-${id}-1-predice`);
    await tocar(op); await w(400);
    return op;
  }
  // paso: el número de la opción que de verdad pasa. guardar: además la guarda en el cuaderno
  async function compara(id, paso, { nombre = "", guardar = false } = {}) {
    const p = await dato(id), v = await llega(`compara_${id}`), dicho = await evalua(`${gancho}.tlamatini().resultado(${JSON.stringify(id)})?.predijiste ?? ""`);
    const bien = v.texto.includes(`Predijiste: ${dicho}.`) && v.texto.includes(`Pasó: ${p.opciones[paso].texto}.`) && v.texto.includes(p.porque);
    anota(`${nombre}Tlamatini «${id}»: compara con lo que pasó en la pieza y dice por qué`, !!dicho && bien && v.bien && v.dentro && !v.cortado, v);
    await foto(`tlamatini-${id}-2-compara`);
    if (guardar) {
      const antes = await evalua(`${gancho}.cuaderno().paginas().then((x) => x.length)`);
      await tocar("Guardar en mi cuaderno");
      anota(`${nombre}Amatl: la comparación «${id}» queda en el cuaderno`, await hasta(`${gancho}.cuaderno().paginas().then((x) => x.length === ${antes + 1})`, 6000));
    }
    await tocar("Seguir"); await w(400);
  }
  async function misterio(archivo) {
    const d = await json(`${gancho}.L.datos.tlamatini.misterio`);
    await hasta("!!document.getElementById('misterio')", 40000); await w(500);
    anota("Tlamatini: el misterio sale al abrir, con la pregunta aprobada", (await evalua("document.getElementById('misterio-titulo')?.textContent || ''")) === d.titulo, { titulo: d.titulo });
    if (archivo) await foto(archivo);
    await evalua("document.querySelector('#misterio button[value=investigar]')?.click()"); await w(900);
    anota("Tlamatini: «Investigar» abre Guíame", await evalua(`${gancho}.guia().activa && !document.getElementById("misterio")`));
    const mal = await json(`[...${gancho}.tlamatini().faltan, ...${gancho}.tlamatini().sinEntender, ...${gancho}.cuaderno().faltan]`);
    anota("Tlamatini y Amatl: los datos se entienden completos", !mal.length, { mal });
    await evalua(`${gancho}.abrirGuia(false); ${gancho}.abrirResumen(true)`); await w(300);
    anota("Amatl: el cuaderno se abre desde el Resumen", await evalua("(() => { const b = document.querySelector('#resumen-cuaderno button'), r = b?.getBoundingClientRect(); b?.click(); return !!r && r.height >= 44 && r.bottom <= innerHeight; })()") && await hasta("!!document.querySelector('dialog.cv-amatl[open], dialog[open] .cv-amatl-cuerpo')", 4000));
  }
  return { predice, compara, misterio };
}
