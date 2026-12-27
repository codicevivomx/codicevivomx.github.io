// Tlamatini en esta pieza: un paso a la vez, arriba y en grande, sin panel de lista. Los pasos salen de "guia" y "tlamatini"; quién acertó y
// el porqué los lleva el motor (crearTlamatini). Lo nuevo es predecir marcando sobre el instrumento: la predicción trae «marca» (el control
// que mueve el alumno) y al soltarlo queda dicha. La marca se queda en el mundo y al final se compara sola.
// Un paso: titulo, texto y «textos» según lo que pasa · se_cumple + reposo_ms, o boton · al_empezar {variable: valor} · al_<momento> {…} ·
//   "no": [{ si, texto }] al tocar el botón, lo que todavía falta: se dice y no se avanza · opciones + correcta + pista: una pregunta corta ·
//   al_empezar { x: "=y" } copia lo que vale y en ese momento · sirve "vaso" o "gotero" · mira [de, a] en cm · baja [tubos] lo que se mete solo, despacio, si no estaba ya adentro ·
//   jala [tubos] lo que se puede mover · flecha tubo · ojo · cerca · medida [tubos] · distancia tubo · antes · fichas · elige · calma ·
//   mira_bien ["escala", "nivel", "liga"] lo que nada puede tapar en ese paso: ni botón, ni texto, ni línea (dónde queda: protegidas(), en dibujo.js)
import { compilar } from "../kit/condicion.js";
import { crearTlamatini } from "../kit/guiame.js";
import { hojaDelCuaderno, renglones } from "./hoja.js";

const CM = 0.19128, LIBRE = [6.6, 25.15], QUIETO = [24.4, 25.05], CALMA_MS = 3600, GUARDA_MS = 450, TARDA_MS = 10000;      // «Guardando…» se alcanza a leer aunque sea rápido · si tarda más, se dice y se puede otra vez (como en el molde)

export const conPractica = () => (/** @type {any} */ P) => {
  const D = P.datos, app = P.$("app"), T = crearTlamatini(D.tlamatini, { derivar: () => P.estado() });
  const lee = (/** @type {any} */ v) => ({ ...v, f: v.se_cumple ? compilar(v.se_cumple) : null, textos: (v.textos || []).map((x) => ({ ...x, f: compilar(x.si) })), no: (v.no || []).map((x) => ({ ...x, f: compilar(x.si) })) });
  const hechos = new Set(), GUIA = Object.fromEntries(D.guia.map((g) => [g.id, lee(g)]));
  const LISTA = T.conPasos(D.guia.map((g) => ({ id: g.id, hecho: () => hechos.has(g.id) }))).map((x) => {
    const p = x.tlamatini && D.tlamatini.predicciones.find((q) => x.id === `${x.tlamatini}_${q.id}`);
    return { motor: x, id: x.id, v: p ? { ...lee(p[x.tlamatini]), marca: x.tlamatini === "predice" ? p.marca : null } : GUIA[x.id] };
  });
  let i = 0, desde = 0, dicho = "", huboCalma = false, leido = false, guardado = /** @type {boolean | "va" | "fallo"} */ (false), tanda = 0, enCamino = /** @type {Promise<any> | null} */ (null), falta = /** @type {any} */ (null), dijo = -1;
  const bajan = new Set();                                                 // lo que ahora se está metiendo solo
  const actual = () => LISTA[i], pon = (o) => { for (const [k, v] of Object.entries(o || {})) P.poner(k, typeof v === "string" && v[0] === "=" ? P.estado()[v.slice(1)] : v); };

  /** hasta dónde baja el hilo: un poco más abajo de quedar cubierto, para que el objeto se vea entero sobre el botón y las fichas */
  const abajo = (c) => (c.con.agua_mL + c.volumen_mL) * CM - c.arriba_cm - 0.85;
  /** hasta dónde se puede mover cada objeto: colgado si no es su turno; ya metido, no vuelve a salir (el agua se queda donde se va a leer) */
  function topes(s) {
    const O = P.motores.hilos;
    for (const c of O.visibles()) { const jala = actual().v.jala?.includes(c.id) || actual().v.baja?.includes(c.id); if (s["cubierto_" + c.id]) O.limites("hilo_" + c.id, abajo(c), c.mL * CM - c.arriba_cm - 0.2); else O.limites("hilo_" + c.id, ...(jala ? [abajo(c), LIBRE[1]] : QUIETO)); }
  }
  function escribir(s) {
    if (falta && falta.agua !== undefined && Math.abs(falta.agua - s.agua) > 0.25) falta = null;      // ya movió el agua: el aviso de lo que faltaba se va
    const v = actual().v, bien = v.opciones && dijo === v.correcta, x = falta || (bien ? v.bien : v.textos.find((q) => q.f?.(s))) || {}, titulo = P.llenar(x.titulo || v.titulo, s), texto = P.llenar(x.texto || v.texto, s), todo = titulo + "|" + texto + "|" + i + guardado + dijo;
    if (todo === dicho) return; dicho = todo;
    P.$("titulo").textContent = titulo; P.$("texto").textContent = texto;
    const a = P.$("sigue"), b = P.$("sigue2"); a.hidden = !v.boton || !!v.opciones && !bien; b.hidden = !v.boton_2; opciones(v, bien); a.textContent = !guardado || !v.boton_hace ? v.boton || "" : guardado === "va" ? "Guardando…" : guardado === "fallo" ? "Volver a guardar" : "Guardado"; a.disabled = !!guardado && guardado !== "fallo" && !!v.boton_hace; a.toggleAttribute("data-va", guardado === "va" && !!v.boton_hace); b.textContent = v.boton_2 || "";
    app.dataset.paso = actual().id; P.motores.Tlahcuilo.medir();
  }
  /** una pregunta corta: la que no es se apaga y se dice por dónde pensar; sin puntos ni intentos */
  function opciones(v, bien) {
    const caja = P.$("botones"); for (const b of caja.querySelectorAll(".resp")) b.remove(); caja.toggleAttribute("data-fila", !!v.opciones?.every((t) => t.length <= 14)); if (!v.opciones || bien) return;      // cortas, en una fila; largas, apiladas
    v.opciones.forEach((t, k) => { const b = document.createElement("button"); b.type = "button"; b.className = "boton sobre resp"; b.textContent = t; b.disabled = !!falta?.no?.includes(k); b.addEventListener("click", () => { if (k === v.correcta) { dijo = k; falta = null; } else falta = { titulo: v.titulo, texto: v.pistas[k], no: [...(falta?.no || []), k] }; P.motores.Caquiztli.S.suena(k === v.correcta ? "ojos.encajan" : "vidrio.toca", { fuerza: 0.5 }); escribir(P.estado()); (caja.querySelector("button:not([hidden]):not(:disabled)"))?.focus({ preventScroll: true }); }); caja.append(b); });
  }
  function entra(n) {
    i = n; desde = 0; falta = null; dijo = -1; const { v, motor } = actual(); if (v.al_empezar?.agua !== undefined) P.motores.vierte.lleno(); pon(v.al_empezar); bajan.clear(); for (const id of v.baja || []) if (!P.estado()["cubierto_" + id]) { bajan.add(id); P.motores.hilos.limites("hilo_" + id, ...LIBRE); P.poner("hilo_" + id, 17.5, "reinicio"); } const s = P.estado();
    if (motor.tlamatini === "compara") motor.hecho(s);                    // aquí se compara, y una sola vez
    topes(s); escribir(s); P.motores.Tlahcuilo.entra?.();
  }
  const sigue = () => { hechos.add(actual().id); if (actual().id === "lee_t1") leido = true; if (i < LISTA.length - 1) entra(i + 1); };
  function reiniciar() { hechos.clear(); T.olvidar(); huboCalma = leido = guardado = false; tanda++; enCamino = null; i = 0; for (const id of Object.keys(P.motores.hilos.COSAS)) P.motores.hilos.limites("hilo_" + id, ...LIBRE); P.reiniciar(); entra(0); }

  /** «Guardado» sale cuando la hoja ya está en el cuaderno. Si no llega, se dice por qué y se puede otra vez: los mismos textos y tiempos del molde (kit/pieza/practica.js) */
  async function guardar() {
    if (guardado === "va" || guardado === true) return;
    const esta = ++tanda, nota = P.$("aviso"), s = P.estado(), creyo = { t1: T.prediccion("nivel_piedra") !== null, t2: T.prediccion("nivel_tornillo") !== null }, espera = (/** @type {number} */ ms) => new Promise((r) => { window.setTimeout(r, ms); }), minimo = espera(GUARDA_MS);
    const queda = (/** @type {typeof guardado} */ como, porque = "") => { if (esta !== tanda) return; guardado = como; falta = porque ? { titulo: "Tu hoja no se guardó", texto: porque } : null; escribir(P.estado()); };      // si ya empezó otra vez, esta hoja no es de la práctica de ahora
    queda("va");
    try {
      // si la vez pasada sigue en camino, se espera esa misma: no se guardan dos hojas iguales
      const va = enCamino ||= Promise.resolve(P.motores.Amatl.C.guardar({ tipo: "medicion", titulo: "Lo que ocupa cada cosa", imagen: hojaDelCuaderno(s, creyo),
        ...renglones(s, creyo, hechos.has("ajusta_37"), T.resultado("nivel_tornillo")?.porque) })), listo = () => { if (enCamino === va) enCamino = null; }; va.then(listo, listo);
      const r = await Promise.race([va, espera(TARDA_MS).then(() => "tarda")]);
      if (r === "tarda") { queda("fallo", "Está tardando más de lo normal. Inténtalo otra vez."); va.then((p) => { if (p && guardado === "fallo") queda(true); }, () => {}); return; }
      const porque = r ? "" : nota.textContent || "No se pudo guardar. Inténtalo otra vez.";
      if (!r) { delete nota.dataset.ver; nota.textContent = ""; }        // el motivo se queda arriba, en la tarjeta: no se dice dos veces
      await minimo; queda(r ? true : "fallo", porque);
    } catch (e) { console.warn("la hoja:", e); await minimo; queda("fallo", "No se pudo guardar. Inténtalo otra vez."); }
  }
  P.$("sigue").addEventListener("click", () => { const v = actual().v; if (v.boton_hace === "guardar") { guardar(); return; } const s = P.estado(), no = v.no.find((q) => q.f?.(s)); if (no) { falta = { texto: P.llenar(no.texto, s), titulo: no.titulo, agua: s.agua }; escribir(s); } else sigue(); });
  P.$("sigue2").addEventListener("click", () => { const h = actual().v.boton_2_hace; if (!h) reiniciar(); else entra(h === "repite" ? i : LISTA.findIndex((x) => x.id === h)); });

  return {
    nombre: "Tlamatini", T, LISTA, get v() { return actual().v; }, get id() { return actual().id; }, reiniciar,
    pasoActual: () => actual().v.titulo, urge: () => true,
    /** el alumno soltó la marca: eso es lo que cree */
    marcar(valor) { const a = actual(); if (a.motor.tlamatini !== "predice") return false; a.motor.responder(null, Math.round(valor)); sigue(); return true; },
    estado: () => ({ leido }),
    momento(m) {
      const v = actual().v; pon(v["al_" + m.que]);
      if (v.calma && m.que === "entra_al_agua" && !huboCalma) {            // la calma antes de la sorpresa: una vez, menos de 4 s, y el dedo sigue mandando
        huboCalma = true; app.dataset.calma = "si"; setTimeout(() => { delete app.dataset.calma; }, CALMA_MS);
      }
    },
    paso(ms) { const s = P.estado(); for (const id of bajan) if (!s["cubierto_" + id]) P.motores.hilos.empujar("hilo_" + id, -Math.min(ms, 50) * 0.008); else { P.motores.hilos.soltar("hilo_" + id); bajan.delete(id); } },
    evaluar(s) {
      const { v } = actual(); topes(s); escribir(s);
      if (!v.f) return;
      if (!v.f(s)) { desde = 0; return; }
      const t = performance.now(); desde ||= t; if (t - desde >= (v.reposo_ms || 0)) sigue();
    },
    abre() { const d = new URLSearchParams(location.search).get("desde"); entra(Math.max(0, LISTA.findIndex((x) => x.id === d))); },      // ?desde=vierte_37: el maestro abre directo donde lo necesita
    revisar: () => [...T.faltan, ...T.sinEntender, ...LISTA.flatMap((x) => [x.v.se_cumple && !x.v.f && `${x.id}: no se entiende «${x.v.se_cumple}»`, ...[...x.v.textos, ...x.v.no].map((q) => !q.f && `${x.id}: no se entiende «${q.si}»`)].filter(Boolean))],
  };
};
