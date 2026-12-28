// Molde · lo que se puede saber de una pieza sin abrirla: llenar textos y revisar sus datos. Sin DOM ni three: lo usan la
// página, «npm run revisar:piezas» y la prueba de cada pieza.
import { etiqueta } from "../caquiztli-nucleo.js";
import { compilar } from "../condicion.js";

export const MOTORES = ["Tlahcuilo", "Maitl", "Ollin", "Caquiztli", "Tlamatini", "Amatl"];
export const IMPRESIONES = ["woow", "detalle", "impecable"];           // regla 13 de CLAUDE.md
/** lo que lleva cada tipo; lo que no lleva se explica en motores.json */
export const TIPOS = /** @type {Record<string, { motores: string[], razones: Record<string, string> }>} */ ({
  instrumento: { motores: MOTORES, razones: {} },
  simulador: { motores: MOTORES.filter((m) => m !== "Maitl"), razones: { Maitl: "Se observa y se cambia con botones y deslizadores: no hay un instrumento que tomar con la mano." } },
  actividad: { motores: ["Caquiztli", "Tlamatini", "Amatl"], razones: {
    Tlahcuilo: "Se decide con tarjetas y botones: no hay un modelo 3D con niveles de calidad.",
    Maitl: "Se decide con tarjetas y botones: no hay un instrumento que tomar con la mano.",
    Ollin: "Se compara y se decide: no hay un fenómeno físico que simular." } },
});

/** las pesitas de la balanza de tres brazos (kit/pieza/balanza.js): su nodo, hasta cuánto llegan y de cuánto en cuánto @type {Record<string, { nodo: string, max: number, paso: number }>} */
export const BRAZOS = { jinete_500: { nodo: "balanza_jinete_500g", max: 500, paso: 100 }, jinete_100: { nodo: "balanza_jinete_100g", max: 100, paso: 10 }, jinete_10: { nodo: "balanza_jinete_10g", max: 10, paso: 0.1 } };
/** las que mueve un paso: true, todas @param {any} pide @param {Record<string, any>} [brazos] @returns {string[]} */
export const brazosDe = (pide, brazos = BRAZOS) => (pide === true ? Object.keys(brazos) : Array.isArray(pide) ? pide : []);
/** cuál toca mover, de la más pesada a la más fina: la primera a la que le sobra, o le falta un paso completo. «desequilibrio»: los gramos que faltan (o sobran, con signo menos)
 * @param {{ id: string, max: number, paso: number, en: number }[]} L @param {number} desequilibrio */
export function queFalta(L, desequilibrio) {
  let resta = desequilibrio + L.reduce((a, b) => a + b.en, 0);
  for (const { id, max, paso, en } of L.slice(0, -1)) { if (en > resta + 1e-6 && en > 0 || resta - en >= paso - 1e-6 && en < max) return id; resta -= en; }
  return L.at(-1)?.id || null;
}

/** «Marca {lectura_N:2} N» + estado → «Marca 1.50 N». El número tras «:» son decimales. Lo que no existe sale como «—». */
export const llenar = (/** @type {string} */ t, /** @type {Record<string, any>} */ s) => String(t).replace(/\{([^{}:]+)(?::(\d))?\}/g, (_, k, d) => {
  const v = s[k]; if (v === undefined || v === null || (typeof v === "number" && !Number.isFinite(v))) return "—";
  if (typeof v !== "number") return String(v);
  const n = 10 ** Number(d || 0); return (Math.round(v * n) / n + 0).toFixed(Number(d || 0));      // «+ 0»: nunca «-0.00»
});

const PALABRA = /[A-Za-z_áéíóúñÁÉÍÓÚÑ][\wáéíóúñÁÉÍÓÚÑ]*/g, NO_SON = new Set("y o no entre durante s abs min max piso limitar verdadero falso true false null nulo respuesta".split(" "));
const palabras = (/** @type {string} */ t) => (String(t).replace(/(?<![\w])\d+(?:\.\d+)?\s*(?:°C|mL|mm|cm|mg|kg|g|L|N)?(?![\w])/g, " ").match(PALABRA) || []).filter((p) => !NO_SON.has(p));

/**
 * Todo lo que está mal o falta, en palabras. Vacío: la pieza se entiende.
 * @param {{ id: string, datos: any, tacto?: any, niveles?: any, eventos: Record<string, string>, noAplica?: Record<string, string> }} o
 */
export function revisarDatos({ id, datos: d, tacto, niveles, eventos, noAplica = {} }) {
  const r = /** @type {string[]} */ ([]), mal = (/** @type {string} */ t) => { r.push(t); };
  const lista = (/** @type {any} */ x) => (Array.isArray(x) ? x : []), hayTexto = (/** @type {any} */ x) => typeof x === "string" && x.trim().length > 0;
  const T = TIPOS[d.tipo]; if (!T) mal(`"tipo" debe ser ${Object.keys(TIPOS).join(", ")}`);
  if (!IMPRESIONES.includes(d.impresion)) mal(`"impresion" debe ser ${IMPRESIONES.join(", ")} (regla 13)`);

  // los motores: el que no está trae su razón, y el que está trae sus datos
  const trae = /** @type {Record<string, boolean>} */ ({ Tlahcuilo: !!d.cuerpo && !!niveles, Maitl: !!tacto, Ollin: !!d.mesa, Caquiztli: !!d.sonidos, Tlamatini: !!d.tlamatini, Amatl: !!d.coleccion });
  for (const m of MOTORES) {
    const razon = String(noAplica[m] || "").trim();
    if (!trae[m] && razon.length < 20) mal(`falta ${m}: conéctalo o escribe en motores.json por qué no aplica`);
    if (trae[m] && razon) mal(`${m}: motores.json dice que no aplica, pero la pieza trae sus datos`);
  }

  // los nombres que existen: variables, derivadas, lo que se lee de Ollin y lo que agrega Maitl
  const variables = lista(d.variables), controles = lista(tacto?.controles), nombres = new Set([...variables, ...lista(d.derivadas)].map((v) => v.id).concat(Object.keys(d.mesa?.lee || {})));
  if (controles.length) { nombres.add("en_tope"); for (const c of controles) nombres.add(`${c.id}_tope`); }
  // un paso a la vez (kit/pieza/practica.js): lo que ese conector agrega al estado
  const UN_PASO = d.practica === "un_paso", PR = lista(d.tlamatini?.predicciones);
  const INSTRUMENTOS = UN_PASO ? lista(d.instrumentos) : []; for (const x of INSTRUMENTOS) nombres.add(`hecho_conoce_${x.id}`);
  if (UN_PASO) { for (const g of lista(d.guia)) nombres.add(`hecho_${g.id}`); for (const p of PR) for (const k of ["hecho_predice", "hecho_compara", ...(p.marca ? ["salio", "lejos", "arriba"] : ["acerto"])]) nombres.add(`${k}_${p.id}`); }
  const DESVIOS = UN_PASO ? lista(d.desvios) : []; for (const g of DESVIOS) nombres.add(`hecho_${g.id}`);
  for (const g of [...lista(d.guia), ...DESVIOS]) if (g.lee?.guarda) { nombres.add(g.lee.guarda); nombres.add(`fallas_${g.lee.guarda}`); }
  // la mano (kit/pieza/mano.js): qué lleva y dónde quedó cada cosa
  const OBJETOS = Object.keys(d.mano?.objetos || {}), LUGARES = lista(d.mano?.superficies).map((s) => s.id);
  if (d.mano) { nombres.add("mano_lleva"); for (const o of OBJETOS) nombres.add(`${o}_en`); }
  const valores = new Set([...(d.mano ? ["nada", "mano", "aire", "mesa", ...OBJETOS, ...LUGARES] : []), ...variables.map((v) => v.inicial), ...lista(d.acciones).flatMap((a) => Object.values(a.pone || {})), ...variables.flatMap((v) => lista(v.valores))].filter((v) => typeof v === "string"));
  const conoce = (/** @type {any} */ t, /** @type {string} */ donde) => {
    if (!hayTexto(t) || !compilar(t)) { mal(`${donde}: no se entiende «${t}»`); return; }
    for (const p of palabras(t)) if (!nombres.has(p) && !valores.has(p)) mal(`${donde}: «${p}» no existe (en «${t}»)`);
  };
  const texto = (/** @type {any} */ t, /** @type {string} */ donde) => {
    if (!hayTexto(t)) { mal(`${donde}: falta el texto`); return; }
    for (const m of String(t).matchAll(/\{([^{}:]+)(?::\d)?\}/g)) if (!nombres.has(m[1])) mal(`${donde}: «{${m[1]}}» no existe`);
    if (/verificar/i.test(t)) mal(`${donde}: dice «verificar» y lo leería el alumno (regla 5)`);
  };
  for (const v of variables) if (!hayTexto(v.id) || v.inicial === undefined) mal(`variables: «${v.id}» necesita id e inicial`);
  for (const c of controles) if (!variables.some((v) => v.id === c.id)) mal(`tacto.json: el control «${c.id}» no está en "variables"`);
  for (const x of lista(d.derivadas)) conoce(x.formula, `derivada ${x.id}`);

  // lo que se mueve, se lee y se toca
  const nodos = new Set(lista(niveles?.esqueleto?.nodos).map((n) => n.n)), nodo = (/** @type {any} */ n, /** @type {string} */ donde) => { if (niveles?.esqueleto && !nodos.has(n)) mal(`${donde}: el modelo no tiene «${n}»`); };
  for (const m of lista(d.cuerpo?.mueve)) { nodo(m.nodo, "cuerpo.mueve"); if (!nombres.has(m.con)) mal(`cuerpo.mueve: «${m.con}» no existe`); if ([m.gira, m.va, m.estira].filter(Boolean).length !== 1 || !Number.isFinite(m.gira ? m.grados : m.estira ? m.veces : m.metros)) mal(`cuerpo.mueve ${m.nodo}: usa «gira» con «grados», «va» con «metros» o «estira» con «veces»`); }
  for (const c of lista(d.cuerpo?.coloca)) nodo(c.nodo, "cuerpo.coloca"); for (const x of lista(d.cuerpo?.oculta)) nodo(x, "cuerpo.oculta");
  const VISTAS = d.cuerpo?.vistas; for (const [k, v] of Object.entries(VISTAS || {})) if (v.caja?.flat().filter(Number.isFinite).length !== 6 || v.hacia?.filter(Number.isFinite).length !== 3) mal(`vista «${k}»: necesita «caja» [[x, y, z], [x, y, z]] y «hacia» [x, y, z]`); else if (v.sigue && (!nombres.has(v.sigue.con) || v.sigue.metros?.filter(Number.isFinite).length !== 3)) mal(`vista «${k}»: «sigue» necesita «con» (algo que exista) y «metros» [x, y, z]`);
  for (const g of lista(d.gestos)) { if (g.nodo) nodo(g.nodo, "gestos"); if (!controles.some((c) => c.id === g.control)) mal(`gestos: «${g.control}» no está en tacto.json`); }
  if (lista(d.gestos).length > 1 && lista(d.gestos).some((g) => !g.nodo)) mal("gestos: con dos o más, cada uno necesita su «nodo»");
  const cosas = new Set(lista(d.mesa?.cosas).map((c) => c.id));
  for (const m of lista(d.mesa?.mano)) { if (!cosas.has(m.cosa)) mal(`mesa.mano: no hay «${m.cosa}» en la mesa`); for (const [k, f] of Object.entries(m.pon || {})) if (typeof f !== "number") conoce(f, `mesa.mano ${m.cosa}.${k}`); }
  for (const [k, x] of Object.entries(d.mesa?.lee || {})) if (!cosas.has(String(x).split(".")[0])) mal(`mesa.lee ${k}: no hay «${String(x).split(".")[0]}» en la mesa`);
  for (const l of lista(d.lecturas)) { texto(l.texto, `lectura ${l.id}`); for (const x of lista(l.textos)) { conoce(x.si, `lectura ${l.id}`); texto(x.texto, `lectura ${l.id}`); } }
  for (const a of lista(d.acciones)) {
    if (a.suma !== undefined && !variables.some((v) => v.id === a.cambia)) mal(`acción ${a.id}: «${a.cambia}» no está en "variables"`);
    for (const k of Object.keys(a.pone || {})) if (!variables.some((v) => v.id === k)) mal(`acción ${a.id}: «${k}» no está en "variables"`);
    if (a.dice) texto(a.dice, `acción ${a.id}`);
    for (const [, v] of lista(a.anota?.datos)) texto(v, `acción ${a.id}`);
    if (a.suma === undefined && !a.pone && !a.anota && !a.dice) mal(`acción ${a.id}: no hace nada`);
  }
  const mueveAlgo = lista(d.gestos).length + OBJETOS.length + (d.practica === "un_paso" ? controles.length : 0) + lista(d.acciones).filter((a) => a.suma || a.pone).length;
  if (!mueveAlgo) mal("no hay nada que mover: el alumno solo leería (regla 1)");

  // el sonido
  for (const [k, v] of Object.entries(d.sonidos?.eventos || {})) { try { etiqueta(v); } catch (e) { mal(`sonidos.eventos «${k}»: ${/** @type {any} */ (e).message.replace("Caquiztli: ", "")}`); } if (!/^[a-z0-9-]+\.[a-z0-9-]+$/.test(k)) mal(`sonidos.eventos «${k}»: el nombre es cosa.hecho, en minúsculas y sin acentos`); }
  eventos = { ...eventos, ...Object.fromEntries(Object.entries(d.sonidos?.eventos || {}).map(([k, v]) => [`${id}/${k}`, v])) };
  const s = d.sonidos || {}, pide = [s.mueve, s.tope, s.muesca, s.accion].flatMap((x) => Object.values(x || {})).concat(lista(s.hechos).map((h) => h.suena), Object.values(s.lectura || {}));
  for (const e of new Set(pide)) if (!eventos[`${id}/${e}`]) mal(`sonidos: «${id}/${e}» no está en kit/sonidos/eventos.js`);
  const momentos = Object.entries(d.momentos || {});
  for (const [que, m] of momentos) {
    if (m.suena && !eventos[`${id}/${m.suena}`]) mal(`momentos: «${id}/${m.suena}» no está en kit/sonidos/eventos.js`);
    if (m.fuerte !== undefined && !(m.fuerte > 0)) mal(`momentos: «fuerte» de «${que}» debe ser mayor que cero`);
    if (m.fuerza !== undefined && !(m.fuerza >= 0 && m.fuerza <= 1)) mal(`momentos: «fuerza» de «${que}» va de 0 a 1`);
  }
  for (const g of lista(d.guia)) for (const k of Object.keys(g).filter((x) => x.startsWith("al_") && x !== "al_empezar" && x !== "al_salir")) {
    if (!momentos.some(([que]) => `al_${que}` === k)) mal(`guia: «${k}» no es un momento de esta pieza`);
    for (const v of Object.keys(g[k])) if (!variables.some((x) => x.id === v)) mal(`guia: «${k}» cambia «${v}», que no está en "variables"`);
  }
  const mini = lista(d.minijuegos), pasosDe = lista(d.guia).map((g, i) => g.id || `paso${i + 1}`);
  for (const m of mini) {
    if (!/^[a-z0-9-]+$/.test(m.id || "")) mal(`minijuegos: «${m.id}» no sirve de id (minúsculas, números y guiones)`);
    texto(m.invita, `minijuegos.${m.id}.invita`); texto(m.idea, `minijuegos.${m.id}.idea`); if (m.cuando) conoce(m.cuando, `minijuegos.${m.id}`);
    for (const p of lista(m.pasos)) if (!pasosDe.includes(p)) mal(`minijuegos: «${m.id}» pide el paso «${p}», que no existe`);
  }
  if (new Set(mini.map((m) => m.id)).size !== mini.length) mal("minijuegos: hay dos con el mismo id");
  if (d.sonidos && !pide.length && !momentos.some(([, m]) => m.suena)) mal("sonidos: no suena nada");
  for (const h of lista(s.hechos)) conoce(h.cuando, "sonidos.hechos");

  /** lo que el paso deja tomar, llevar o deslizar */
  function revisarManos(/** @type {any} */ g, /** @type {string} */ donde) {
    const lleva = d.mano ? g.lleva : null, toma = g.toma ?? (lleva ? [lleva.que] : OBJETOS);      // sin «mano», «lleva» lo lee la pieza (Peso y masa)
    for (const o of [...lista(g.toma), ...(lleva ? [lleva.que] : [])]) if (!OBJETOS.includes(o)) mal(`${donde}: «${o}» no está en "mano.objetos"`);
    if (lleva && !LUGARES.includes(lleva.a)) mal(`${donde}: lleva a «${lleva.a}», que no está en "mano.superficies"`);
    if (lleva && g.toma && !g.toma.includes(lleva.que)) mal(`${donde}: pide llevar «${lleva.que}» y "toma" no lo deja tomar`);
    if (toma.length && (g.lee || lista(g.opciones).length)) mal(`${donde}: «Soltar» taparía lo que se contesta; agrega "toma": []`);
    if (g.pesitas === undefined) return;
    const brazos = d.balanza?.brazos || BRAZOS, L = brazosDe(g.pesitas, brazos); if (!L.length) mal(`${donde}: "pesitas" es true o una lista de pesitas`);
    for (const b of L) { if (!brazos[b]) { mal(`${donde}: no hay una pesita «${b}»`); continue; } nodo(brazos[b].nodo, `${donde}, pesitas`); if (!variables.some((v) => v.id === b) || !controles.some((c) => c.id === b)) mal(`${donde}: la pesita «${b}» debe estar en "variables" y en tacto.json`); }
    for (const k of ["desequilibrio_g", "aguja_grados"]) if (!nombres.has(k)) mal(`${donde}: para equilibrar falta «${k}» en mesa.lee`);
  }

  /** un paso dice qué hacer y cómo se sale de él; una predicción trae sus dos pasos y una sola forma de contestarla */
  function revisarPasos() {
    const paso = (/** @type {any} */ g, /** @type {string} */ donde, sale = true) => {
      if (!g || typeof g !== "object") { mal(`${donde}: falta`); return; }
      texto(g.titulo, `${donde}, título`); texto(g.texto, donde);
      for (const x of lista(g.textos)) { conoce(x.si, donde); if (x.titulo) texto(x.titulo, donde); if (x.texto) texto(x.texto, donde); if (!x.titulo && !x.texto && !x.vista) mal(`${donde}: un renglón de «textos» no dice nada`); }
      if (VISTAS) for (const x of [g, ...lista(g.textos)]) if (x.vista ? !VISTAS[x.vista] : x === g) mal(`${donde}: la vista «${x.vista || ""}» no está en cuerpo.vistas`);
      if (g.se_cumple) conoce(g.se_cumple, donde);
      if (g.boton_si) { conoce(g.boton_si, `${donde}, "boton_si"`); if (!g.boton) mal(`${donde}: trae "boton_si" y no trae "boton"`); }
      revisarManos(g, donde);
      if (sale && !g.se_cumple && !g.boton) mal(`${donde}: de aquí no se sale: falta "se_cumple" o "boton"`);
      for (const x of [...lista(g.desvia), ...lista(g.al_salir)]) { conoce(x.si, `${donde}, desvío`); if (!DESVIOS.some((q) => q.id === x.ve_a)) mal(`${donde}: se desvía a «${x.ve_a}», que no está en "desvios"`); }
      if (g.lee) leer(g, donde);
      if (g.boton_hace && g.boton_hace !== "guardar") mal(`${donde}: «${g.boton_hace}» no es algo que haga el botón`);
      if (g.calma && !Object.keys(d.momentos || {}).includes(g.calma)) mal(`${donde}: "calma" pide el momento «${g.calma}», que no existe`);
      for (const k of Object.keys(g.al_empezar || {})) if (!variables.some((v) => v.id === k)) mal(`${donde}: al empezar cambia «${k}», que no está en "variables"`);
    };
    /** leer la escala: con qué se pone, contra qué se compara y cómo se llama lo leído */
    function leer(/** @type {any} */ g, /** @type {string} */ donde) {
      const l = g.lee, v = variables.find((x) => x.id === l.control);
      if (!v || !controles.some((c) => c.id === l.control)) mal(`${donde}: para leer, «${l.control}» debe estar en "variables" y en tacto.json`); else if (!hayTexto(v.nombre)) mal(`${donde}: «${l.control}» necesita "nombre", lo que se lee en voz alta`);
      conoce(l.valor, `${donde}, lo que marca`); if (!(l.division > 0)) mal(`${donde}: falta "division", la rayita más chica`); if (!hayTexto(l.que)) mal(`${donde}: falta "que", lo que señala en la escala`);
      if (!/^[a-zA-Z_]\w*$/.test(l.guarda || "")) mal(`${donde}: falta "guarda", el nombre de su lectura`); if (!g.boton) mal(`${donde}: para leer hace falta "boton", con el que se revisa`);
      if (l.vista_lejos && !VISTAS?.[l.vista_lejos]) mal(`${donde}: la vista «${l.vista_lejos}» no está en cuerpo.vistas`);
      for (const t of [g.titulo, g.texto]) if (String(t).includes(`{${l.guarda}`) || String(t).includes(`{${l.valor}`)) mal(`${donde}: el texto ya dice el número que hay que leer`);
    }
    for (const s of lista(d.mano?.superficies)) { if (s.nodo) nodo(s.nodo, `mano, «${s.id}»`); if (s.pesa && !variables.some((v) => v.id === s.pesa)) mal(`mano, «${s.id}»: «${s.pesa}» no está en "variables"`); }
    for (const o of OBJETOS) { nodo(d.mano.objetos[o].nodo, `mano, «${o}»`); if (!tacto?.objetos?.[o]) mal(`mano: «${o}» no está en tacto.json`); }
    for (const g of lista(d.guia)) paso(g, `paso ${g.id}`);
    revisarInstrumentos();
    const deLaGuia = [...lista(d.guia).map((g) => g.id), ...PR.flatMap((p) => [`predice_${p.id}`, `compara_${p.id}`])], llegan = new Set([...lista(d.guia), ...DESVIOS].flatMap((g) => [...lista(g.desvia), ...lista(g.al_salir), g]).map((x) => x.ve_a));
    for (const g of DESVIOS) {
      paso(g, `desvío ${g.id}`); if (deLaGuia.includes(g.id)) mal(`desvío ${g.id}: hay un paso con ese nombre`); if (!llegan.has(g.id)) mal(`desvío ${g.id}: ningún paso lleva aquí`);
      if (g.ve_a !== "regresa" && !deLaGuia.includes(g.ve_a) && !DESVIOS.some((q) => q.id === g.ve_a)) mal(`desvío ${g.id}: "ve_a" debe ser otro desvío, un paso o "regresa" (dice «${g.ve_a}»)`);
    }
    for (const p of PR) {
      paso(p.predice && p.opciones ? { ...p.predice, opciones: p.opciones } : p.predice, `predicción ${p.id}, «predice»`, false); paso(p.compara, `predicción ${p.id}, «compara»`);
      if (!!p.marca === !!lista(p.opciones).length) mal(`predicción ${p.id}: se contesta con "marca" o con "opciones", una de las dos`);
      if (p.marca) { if (!controles.some((c) => c.id === p.marca)) mal(`predicción ${p.id}: la marca «${p.marca}» no está en tacto.json`); conoce(p.resultado, `predicción ${p.id}`); if (p.cada !== undefined && !(p.cada > 0)) mal(`predicción ${p.id}: "cada" debe ser mayor que cero`); }
    }
    const k = lista(d.guia).findIndex((g) => g.boton_hace === "guardar"), final = d.guia[k]?.id;
    if (k < 0) mal("guia: ningún paso guarda en el cuaderno (\"boton_hace\": \"guardar\")");
    else if (k < d.guia.length - 1) mal(`guia: «${final}» guarda y ahí termina; los pasos que siguen nunca salen`);
    for (const p of PR) if (k >= 0 && (p.compara_tras || p.antes_de) === final) mal(`predicción ${p.id}: se compara después de «${final}», que es donde termina: nunca saldría`);
    const h = d.hoja; if (!h) return;
    for (const [, v] of lista(h.datos)) texto(v, "hoja"); if (h.alt) texto(h.alt, "hoja");
    if (h.columnas && !(h.escala?.max > h.escala?.min && h.escala.cada > 0 && h.escala.numeros > 0)) mal("hoja: la escala necesita min, max, cada y numeros");
    if (h.columnas && !hayTexto(h.alt)) mal("hoja: falta \"alt\", lo que dice el dibujo a quien no lo ve");
    for (const c of lista(h.columnas)) { if (!PR.some((p) => p.id === c.prediccion && p.marca)) mal(`hoja: «${c.prediccion}» no es una predicción con marca`); if (c.cuenta) texto(c.cuenta, "hoja"); }
  }

  /** ninguna práctica pide usar un instrumento sin haberlo presentado (kit/pieza/presenta.js) */
  function revisarInstrumentos() {
    const cortos = (/** @type {any} */ t, /** @type {number} */ n, /** @type {string} */ donde) => { texto(t, donde); if (String(t || "").length > n) mal(`${donde}: «${t}» es largo; caben ${n} letras (dos renglones por pantalla)`); };
    const sigue = (/** @type {any} */ x, /** @type {string} */ donde) => { if (x.sigue && !nombres.has(x.sigue.con)) mal(`${donde}: «${x.sigue.con}» no existe`); if (x.nodo) nodo(x.nodo, donde); else if (![3, 6].includes(lista(x.en).flat().filter(Number.isFinite).length)) mal(`${donde}: falta "en" (dónde está) o "nodo"`); };
    if (d.tipo === "instrumento" && !INSTRUMENTOS.length) mal("instrumentos: falta presentar con qué se mide: cómo se llama, qué mide y un gesto libre");
    for (const g of [...lista(d.guia), ...DESVIOS, ...PR.map((p) => ({ ...p.predice, id: `predice_${p.id}` }))]) {
      if (g.usa && !INSTRUMENTOS.some((x) => x.id === g.usa)) mal(`paso ${g.id}: usa «${g.usa}», que no está en "instrumentos"`);
      if (!g.usa && (g.se_cumple || g.lee) && INSTRUMENTOS.length) mal(`paso ${g.id}: pide hacer algo y no dice con qué instrumento ("usa")`);
    }
    for (const x of INSTRUMENTOS) {
      const donde = `instrumento ${x.id}`, G = x.gesto || {}; if (x.paso) revisarManos(x.paso, donde); cortos(x.titulo, 26, `${donde}, cómo se llama`); cortos(x.texto, 34, `${donde}, qué mide`);
      if (VISTAS && !VISTAS[x.vista]) mal(`${donde}: la vista «${x.vista || ""}» no está en cuerpo.vistas`);
      if (![...lista(d.guia), ...PR.map((p) => p.predice || {})].some((g) => g.usa === x.id)) mal(`${donde}: ningún paso lo usa; nunca saldría`);
      if (!x.gesto) mal(`${donde}: falta "gesto", algo que mover sin respuesta correcta`); else { cortos(G.palabra, 12, `${donde}, gesto`); conoce(G.hecho, `${donde}, gesto`); sigue(G, `${donde}, gesto`); if (lista(G.hacia).length !== 3) mal(`${donde}, gesto: falta "hacia", para dónde va la flecha`); }
      if (G.mueve && (!variables.some((v) => v.id === G.mueve) || !(G.max > 0) || !G.sigue)) mal(`${donde}, gesto: «${G.mueve}» debe estar en "variables" y llevar "max" y "sigue"`);
      if (G.topa) { conoce(G.topa.si, `${donde}, tope`); cortos(G.topa.dice, 34, `${donde}, tope`); }
      for (const k of [G.toma, G.suelta, G.topa?.momento]) if (k && !d.momentos?.[k]) mal(`${donde}: el momento «${k}» no existe`);
      if (lista(x.partes).length < 2) mal(`${donde}: di cómo se llaman sus partes`);
      for (const p of lista(x.partes)) { cortos(p.nombre, 16, `${donde}, parte`); cortos(p.hace, 34, `${donde}, ${p.nombre}`); conoce(p.sale, `${donde}, ${p.nombre}`); sigue(p, `${donde}, ${p.nombre}`); }
    }
  }

  // la receta: pregunta, predicción, qué se hace, por qué, vida real y cuaderno
  if (trae.Tlamatini) {
    const m = d.tlamatini.misterio, pasos = lista(d.guia), pr = lista(d.tlamatini.predicciones);
    if (!m) mal("tlamatini: falta el misterio"); else { texto(m.titulo, "misterio"); texto(m.texto, "misterio"); }
    if (!pasos.length) mal("guia: faltan los pasos");
    if (UN_PASO) revisarPasos(); else for (const g of pasos) { texto(g.texto, `paso ${g.id}`); conoce(g.se_cumple, `paso ${g.id}`); }
    if (!pr.length) mal("tlamatini: falta al menos una predicción");
    for (const p of pr) {
      texto(p.pregunta, `predicción ${p.id}`); if (!hayTexto(p.porque)) mal(`predicción ${p.id}: falta el porqué (regla 14)`); else texto(p.porque, `predicción ${p.id}`);
      if (p.antes_de && !pasos.some((g) => g.id === p.antes_de)) mal(`predicción ${p.id}: no hay paso «${p.antes_de}»`);
      for (const o of lista(p.opciones)) { texto(o.texto, `predicción ${p.id}`); conoce(o.si, `predicción ${p.id}`); }
    }
  }
  if (trae.Amatl && !lista(d.coleccion).length) mal("coleccion: falta al menos un descubrimiento");
  for (const h of lista(d.coleccion)) { conoce(h.cuando, `descubrimiento ${h.id}`); texto(h.nombre, `descubrimiento ${h.id}`); texto(h.pista, `descubrimiento ${h.id}`); for (const [, v] of lista(h.datos)) texto(v, `descubrimiento ${h.id}`); }
  for (const k of ["gancho", "sorpresa", "vida_real"]) if (!hayTexto(d.receta?.[k])) mal(`receta: falta «${k}»`);
  if (!lista(d.recorrido).length) mal("recorrido: la prueba no sabe cómo se hace la práctica");
  else { const n = d.recorrido.filter((/** @type {any} */ x) => x.toca || x.lleva).length; if (n > 6) mal(`recorrido: pide ${n} acciones con las manos; el tope es 6`); }

  // de dónde salen los datos (regla 5)
  if (!lista(d.fuentes).length) mal("fuentes: di de dónde sale lo que se afirma");
  for (const f of lista(d.fuentes)) if (!hayTexto(f.dato) || !hayTexto(f.fuente) || /^verificar/i.test(f.fuente || "")) mal(`fuentes: «${f.dato}» no tiene fuente`);
  return r;
}
/** lo que sigue siendo del ejemplo con el que nació la pieza; mientras haya algo, no se publica */
export const deEjemplo = (/** @type {any} */ d) => (Array.isArray(d.ejemplo) ? d.ejemplo : []);
