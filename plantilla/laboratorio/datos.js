// Los temas del laboratorio, armados al abrir con los archivos de B (../biblioteca/) y la página de Historia. Aquí no se copia ningún dato.
//   tema listo: su Contenido tiene una pieza PRINCIPAL en «listo» (la misma regla que biblioteca/mapa/mapa.js). Lo demás, bajo una manta.
const FUENTES = { catalogo: "../biblioteca/catalogo.json", curriculo: "../biblioteca/curriculo.json", clase: "../biblioteca/maestros/clase.json", historia: "../../historia/tenochtitlan/pagina/contenido.json", temas: "temas.json" };
const RAIZ = new URL("../../", import.meta.url).href;
export const llano = (t) => String(t ?? "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
/** «25 min, antes de la práctica…» → «25 min». Sin duración escrita, nada: no se inventa. */
const tiempo = (d) => /^\s*(\d+ min)/.exec(d || "")?.[1] || "";

export async function cargarTemas() {
  const L = await Promise.all(Object.entries(FUENTES).map(async ([n, u]) => { const r = await fetch(new URL(u, import.meta.url)); if (!r.ok) throw new Error(`${u}: ${r.status}`); return [n, await r.json()]; }));
  return armarTemas(Object.fromEntries(L));
}

export function armarTemas({ catalogo, curriculo, clase, historia, temas }) {
  const pieza = new Map(catalogo.piezas.map((p) => [p.id, p])), mio = temas.temas, ficha = (id) => `${RAIZ}plantilla/biblioteca/maestros/clase.html?pieza=${encodeURIComponent(id)}`;
  const instrumento = (r) => { const p = pieza.get(r.id), f = clase.fichas[p.id]; return { id: p.id, titulo: p.titulo, tipo: p.tipo, descripcion: p.descripcion || "", listo: p.estado === "listo" && !!p.ruta, apoyo: r.tipo === "apoyo", ruta: p.ruta && RAIZ + p.ruta, imagen: p.miniatura && RAIZ + p.miniatura, tiempo: tiempo(f?.duracion), ficha: f && ficha(p.id), sesion: p.docente && { tiempo: tiempo(p.docente.duracion), ruta: `${RAIZ}plantilla/biblioteca/maestros/${p.id}.html` } }; };
  const materias = curriculo.materias.map((m) => ({ id: llano(m.nombre), nombre: m.nombre, grado: m.grado, temas: m.contenidos.map((c) => {
    const L = c.piezas.map(instrumento), listo = L.some((p) => p.listo && !p.apoyo), t = mio[c.id] || {};
    if (listo && !t.pregunta) console.warn(`laboratorio: a «${c.id}» le falta su pregunta en temas.json`);
    return { id: c.id, materia: m.nombre, grado: m.grado, listo, pregunta: t.pregunta || c.contenido, corto: t.tapado || L[0]?.titulo || c.contenido, escena: t.escena, protagonista: !!t.protagonista, contenido: c.contenido, pagina: String(c.pagina), instrumentos: listo ? L.filter((p) => p.listo && !p.apoyo) : [], enCamino: L.filter((p) => !p.listo) };
  }) }));
  const h = historia.sep, grado = +/(\d)\.er grado/.exec(h.campo)[1];
  materias.push({ id: "historia", nombre: "Historia", grado, temas: [{ id: "historia", materia: "Historia", grado, listo: true, ...mio.historia, protagonista: true, corto: historia.titulo, contenido: h.contenido, pagina: h.paginas.replace(/ \(.*/, ""), enCamino: [],
    instrumentos: [{ id: "tenochtitlan", titulo: historia.titulo, tipo: "recorrido", descripcion: historia.entrada, listo: true, ruta: RAIZ + "historia/tenochtitlan/pagina/", imagen: RAIZ + "historia/tenochtitlan/pagina/img/templo-pintada-960.webp", tiempo: "" }] }] });
  // en cada materia, primero el protagonista y lo listo; el orden de lo demás es el del programa
  for (const m of materias) m.temas.sort((a, b) => b.listo - a.listo || b.protagonista - a.protagonista);
  const todos = materias.flatMap((m) => m.temas), listos = todos.filter((t) => t.listo), piezas = new Map(listos.flatMap((t) => t.instrumentos.map((p) => [p.id, p]))), de = (x) => [...piezas.values()].filter((p) => p.tipo === x).length;
  for (const t of todos) t.busca = llano([t.pregunta, t.corto, t.contenido, t.materia, t.grado + "o", ...[...t.instrumentos, ...t.enCamino].flatMap((p) => [p.titulo, p.descripcion])].join(" "));
  return { materias, todos, listos, fuente: curriculo.fuente, cuenta: { temas: listos.length, instrumentos: de("instrumento"), actividades: de("actividad"), recorridos: de("recorrido"), contenidos: new Set(listos.map((t) => t.contenido)).size, programa: todos.length, construccion: todos.length - listos.length } };
}
/** Todas las palabras, en cualquier orden y sin acentos. */
export const buscar = (D, q) => { const P = llano(q).split(/\s+/).filter(Boolean); return D.todos.filter((t) => P.every((p) => t.busca.includes(p))); };
