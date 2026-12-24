// auditar-estandar.mjs — auditoría de los instrumentos contra docs/estandar-instrumentos.md en 390 × 844 (Node ≥ 22,
// Chrome; puerto 8011, carril A). Revisa lo que se puede revisar solo y deja una captura de cada vista para lo demás.
//   node auditar-estandar.mjs [carpeta de salida] [ids separados por coma]
// Sale `auditoria.json` (instrumento → punto → { ok, nota }) y, por instrumento: inicio, bienvenida, conocer, guiame,
// de-cerca y prueba (.png). No sustituye a las suites (toques reales, física, Guíame completo): las complementa.
import { arrancar } from "./probador.mjs";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const R = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos");
const SAL = process.argv[2] || join(tmpdir(), "carril-A", "auditoria");
const TODOS = { "microscopio-demo": "__demo", estereoscopio: "__estereo", balanza: "__balanza", termometro: "__termometro", probeta: "__probeta" };
const ids = (process.argv[3] || Object.keys(TODOS).join(",")).split(",");
// palabras de interfaz que un paso de Guíame no debe usar (§3); los botones de la tarjeta del paso sí se nombran
const INTERFAZ = /«Guíame»|«Conocer»|«Ponte a prueba»|Controles alternativos|toca ⓘ|«Leer de cerca»|«Leer los brazos»|«Mirar por|«Ver todo»|el men[uú]|la pestaña/i;
const ELIGE = /get\("nivel"\)|cargarDatos\(/;     // la página deja elegir nivel (§7): el kit de datos lee ?nivel= de la dirección
const A = await arrancar({ raiz: R, salida: SAL });
const res = {};
const ve = (sel) => `(() => { const e = document.querySelector(${JSON.stringify(sel)}); if (!e || e.hidden) return false; const r = e.getBoundingClientRect(), s = getComputedStyle(e); return r.width > 2 && r.height > 2 && s.visibility !== "hidden" && s.display !== "none"; })()`;
const clic = (sel) => A.evalua(`document.querySelector(${JSON.stringify(sel)})?.click()`);
try {
  for (const id of ids) {
    const g = TODOS[id], P = (res[id] = {}), listo = `!!window.${g} && (${g}.listo ? ${g}.listo() : !!${g}.camaraKit && !!${g}.camaraKit())`;
    const pon = (n, ok, nota) => { P[n] = { ok, nota }; console.log(id, "§" + n, ok === true ? "ok " : ok === false ? "MAL" : " ? ", nota); };
    const html = readFileSync(join(R, id, "index.html"), "utf8");
    const js = readFileSync(join(R, id, { "microscopio-demo": "demo.js", estereoscopio: "estereo.js" }[id] || id + ".js"), "utf8");
    const datos = existsSync(join(R, id, id + ".json")) ? JSON.parse(readFileSync(join(R, id, id + ".json"), "utf8")) : null;
    const abrir = (q) => A.abrir(`${id}/index.html?${q}`, { ancho: 390, alto: 844, dpr: 2, listo });

    // ---- inicio (§2, §8, §12, §13)
    await abrir("captura=1"); await A.w(1200); await A.foto(`${id}-inicio.png`);
    const ini = JSON.parse(await A.evalua(`JSON.stringify((() => {
      const bs = [...document.querySelectorAll("#app button")].filter((b) => { const r = b.getBoundingClientRect(); return !b.hidden && r.width > 2 && r.height > 2 && getComputedStyle(b).visibility !== "hidden" && b.id !== "b-sonido" && b.id !== "b-ajustes"; });
      const sinTexto = bs.filter((b) => !b.textContent.trim()).map((b) => b.id || b.className);
      const cortados = bs.filter((b) => b.scrollWidth > b.clientWidth + 1 && getComputedStyle(b).overflow !== "visible").map((b) => b.id || b.textContent.trim());
      // palabra partida a media palabra: un botón cuyo texto ocupa más renglones que palabras
      const partidos = bs.filter((b) => { const w = document.createTreeWalker(b, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) { const re = /\\S+/g; let m; while ((m = re.exec(n.data))) { const r = document.createRange(); r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length); const ys = new Set([...r.getClientRects()].map((q) => Math.round(q.top))); if (ys.size > 1) return true; } } return false; }).map((b) => b.textContent.trim());
      const v = document.querySelector("#vistas button");
      const s = document.getElementById("b-sonido");
      const aj = document.getElementById("b-ajustes"), visto = (e) => !!e && e.getBoundingClientRect().height > 0;
      return { sinTexto, cortados, partidos, verTodo: v ? v.textContent.trim() : null, sonido: visto(s) ? "con botón propio" : "false", sonidoVisible: visto(aj),
        estiloB: !!document.querySelector("[data-estilo=b]:not([hidden]), #selector-estilo:not([hidden])"), avisos: (window.__avisosError || []).length, tieneAvisos: Array.isArray(window.__avisosError),
        ficha: !document.getElementById("ficha").hidden, pista: (document.getElementById("pista") || {}).textContent || "" };
    })())`));
    pon(2, ini.sonido === "false" && !ini.ficha, `arranca en «Usar» (ficha cerrada: ${!ini.ficha}) y sin botón de sonido, solo Ajustes (${ini.sonido === "false"}); toques, física y errores con consecuencia: los cubre su suite`);

    // ---- bienvenida (§12)
    await abrir("captura=1&bienvenida=1"); await A.w(1500);
    const bien = await A.evalua(ve("#bienvenida")); if (bien) await A.foto(`${id}-bienvenida.png`);

    // ---- conocer (§1)
    await abrir("captura=1"); await clic("#b-conocer"); await A.w(500); await clic("#b-recorrido"); await A.w(2200);
    const con = JSON.parse(await A.evalua(`JSON.stringify({ ficha: ${ve("#ficha")}, etiqueta: ${ve("#etiqueta")}, num: (document.getElementById("rec-num") || {}).textContent || "",
      lineas: ["ficha-titulo", "ficha-sirve", "ficha-uso", "ficha-error"].map((i) => (document.getElementById(i).textContent || "").trim().length) })`));
    await A.foto(`${id}-conocer.png`);
    pon(1, con.ficha && con.lineas.every((n) => n > 3), `recorrido de partes ${con.num.trim()}, ficha con título y 3 líneas (${con.lineas.join("/")} letras), etiqueta ${con.etiqueta ? "visible" : "no visible en este paso"}`);

    // ---- Guíame (§3)
    await abrir("captura=1"); await clic("#b-guia"); await A.w(1800);
    const gui = JSON.parse(await A.evalua(`JSON.stringify((() => { const t = document.getElementById("paso-texto"), c = document.getElementById("pasos").getBoundingClientRect();
      const f = [...document.querySelectorAll(".kit-senal, #flecha, #flecha-n")].find((e) => !e.hidden && e.getBoundingClientRect().width > 2 && getComputedStyle(e).display !== "none" && getComputedStyle(e).opacity !== "0");
      const fr = f ? f.getBoundingClientRect() : null;
      return { caja: ${ve("#pasos")}, texto: t.textContent.trim(), cortado: t.scrollHeight > t.clientHeight + 2 || t.scrollWidth > t.clientWidth + 2, num: document.getElementById("paso-num").textContent.trim(),
        flecha: !!fr, tapada: fr ? fr.top + fr.height / 2 > c.top && fr.top + fr.height / 2 < c.bottom : null, pasos: [...document.querySelectorAll("#pasos-lista li")].map((li) => li.textContent.trim()) }; })())`));
    await A.foto(`${id}-guiame.png`);
    const textos = datos ? [...(datos.guia || []), ...Object.values(datos.cuidado || {}).flat().filter((x) => x && typeof x === "object")].map((p) => p.texto || p.instruccion || "").filter(Boolean) : [...js.matchAll(/texto: "([^"]{20,})"/g)].map((m) => m[1]);
    const deInterfaz = textos.filter((t) => INTERFAZ.test(t));
    pon(3, gui.caja && !gui.cortado && gui.flecha && gui.tapada === false && !deInterfaz.length,
      `${gui.num}: texto ${gui.cortado ? "CORTADO" : "completo"}, flecha ${gui.flecha ? (gui.tapada ? "TAPADA por la tarjeta" : "a la vista") : "NO se ve"}; ${textos.length} pasos leídos, ${deInterfaz.length} nombran la interfaz${deInterfaz.length ? ": " + deInterfaz.map((t) => "«" + t.slice(0, 70) + "…»").join(" ") : ""}`);

    // ---- cuidado (§4), resultado (§5), prueba (§6), niveles (§7), datos (§9), evidencia (§10): del archivo de datos
    if (datos) {
      const cu = datos.cuidado || {}, nC = ["antes", "despues", "seguridad"].map((k) => (cu[k] || []).length), enGuia = (datos.orden_guiame || []).length > (datos.guia || []).length;
      pon(4, nC[0] > 0 && nC[1] > 0 && datos.errores.length > 0, `cuidado antes/después/seguridad: ${nC.join("/")}; ${enGuia ? "intercalado en Guíame" : "aparte de Guíame"}; ${datos.errores.length} errores con consecuencia`);
      const fu = datos.fuentes || {}; const nF = Array.isArray(fu) ? fu.length : Object.keys(fu).length;
      pon(9, nF > 0, `fuentes en el archivo de datos: ${nF} grupos; modelo de referencia: ${JSON.stringify(datos.modelo).slice(0, 90)}…`);
      pon(7, ELIGE.test(js), `los datos traen ${Object.keys(datos.niveles || {}).join(", ")}; la página ${ELIGE.test(js) ? "toma el nivel de la dirección (?nivel=prepa|examen); sin selector a la vista" : "NO deja elegir nivel (siempre secundaria)"}`);
    } else {
      pon(4, null, "sin archivo de datos (página anterior al kit de datos): revisar a mano");
      pon(9, null, "sin archivo de datos: fuentes en docs/microscopio-tutorial.md, revisar a mano");
      pon(7, false, "la página NO deja elegir nivel");
    }

    // ---- de cerca / resultado (§5, §12)
    await abrir("captura=1"); await clic("#b-ocular"); await A.w(2500); await A.foto(`${id}-de-cerca.png`);
    const cer = JSON.parse(await A.evalua(`JSON.stringify((() => { const c = document.getElementById("campo"); const r = c ? c.getBoundingClientRect() : null;
      const tapan = r ? [...document.querySelectorAll("#ocular button, #ocular .o-aviso, #ocular .ocular-pista")].filter((b) => { const q = b.getBoundingClientRect(); if (b.hidden || q.width < 2 || getComputedStyle(b).visibility === "hidden") return false; const ix = Math.min(q.right, r.right) - Math.max(q.left, r.left), iy = Math.min(q.bottom, r.bottom) - Math.max(q.top, r.top); return ix > 4 && iy > 4 && ix * iy > 0.02 * r.width * r.height; }).map((b) => b.id || b.className) : [];
      return { abierto: ${ve("#ocular")}, campo: r ? [Math.round(r.width), Math.round(r.height)] : null, tapan, foto: !!document.getElementById("o-verfoto"), credito: !!document.getElementById("foto-credito") }; })())`));
    pon(5, cer.abierto && cer.foto && cer.credito, `vista de cerca ${cer.abierto ? "abre" : "NO abre"} (campo ${cer.campo}); foto o lectura real con crédito: ${cer.foto && cer.credito ? "sí" : "NO"}`);

    // ---- Ponte a prueba (§6) y evidencia (§10)
    await abrir("captura=1"); await clic("#b-prueba"); await A.w(1200); await A.foto(`${id}-prueba.png`);
    const pru = JSON.parse(await A.evalua(`JSON.stringify({ abierto: ${ve("#prueba")}, opciones: document.querySelectorAll("#prueba-cuerpo button").length, texto: document.getElementById("prueba-cuerpo").textContent.trim().slice(0, 80),
      claves: Object.keys(localStorage), personales: Object.entries(localStorage).filter(([k, v]) => /nombre|correo|email|tel[eé]fono|escuela|grupo|curp/i.test(k + v)).map(([k]) => k) })`));
    const retos = datos ? (datos.prueba?.retos || []).length : (js.match(/reto/gi) || []).length ? 1 : 0;
    pon(6, pru.abierto && pru.opciones >= 2 && retos > 0, `abre con ${pru.opciones} opciones («${pru.texto.slice(0, 50)}…»); retos: ${datos ? retos : "sí (en el código)"}`);
    pon(10, /crearSesion\(/.test(js) && /id="resumen"/.test(html) && !pru.personales.length, `sesión de evidencia (kit/evidencia.js) y resumen; claves guardadas: ${pru.claves.join(", ") || "ninguna todavía"}; datos personales: ${pru.personales.length ? pru.personales.join(",") : "ninguno"}`);

    // ---- para todos (§8)
    const alt = /id="alternativos"|id="consola"|class="[^"]*b-paso/.test(html), tecl = /addEventListener\("keydown"/.test(js), rueda = /wheel|crearPerilla|OrbitControls/.test(js);
    pon(8, alt && tecl, `controles alternativos: ${alt ? "sí" : "NO"}; teclado: ${tecl ? "sí" : "NO"}; rueda: ${rueda ? "sí" : "?"}; mismo estado inicial en cada carga (lo revisa su suite)`);

    // ---- nada se traspasa (§11): se revisa en las capturas y con la prueba de choques del modelo
    pon(11, null, "revisar en las capturas (conocer, guiame, de-cerca): nada fantasma, encimado ni atravesado");

    // ---- interfaz (§12)
    const camKit = /crearCamara\(/.test(js);
    pon(12, !ini.sinTexto.length && !ini.cortados.length && !ini.partidos.length && /ver todo/i.test(ini.verTodo || "") && bien && !ini.estiloB && camKit,
      `botones sin texto: ${ini.sinTexto.join(",") || "ninguno"}; texto cortado: ${ini.cortados.join(" | ") || "ninguno"}; palabra partida: ${ini.partidos.join(" | ") || "ninguna"}; primera vista: «${ini.verTodo}»; recorrido inicial: ${bien ? "sí" : "NO"}; selector A/B público: ${ini.estiloB ? "SÍ" : "no"}; cámara del kit: ${camKit ? "sí" : "NO"}; de cerca tapan el campo: ${cer.tapan.join(",") || "nada"}`);

    // ---- blindaje (§13)
    const b = { arranque: /kit\/arranque\.js/.test(html), avisos: /instalarAvisos\(/.test(js), vista: /vigilarVista3d\(/.test(js), negro: /vigilarNegro\(/.test(js), sonda: /sonda3d/.test(js), callados: (js.match(/\.catch\(\(\) => \{\s*\}\)/g) || []).length };
    pon(13, b.arranque && b.avisos && b.vista && b.sonda && ini.tieneAvisos && ini.avisos === 0,
      `arranque.js: ${b.arranque ? "sí" : "NO"}; avisos: ${b.avisos ? "sí" : "NO"}; vigía 3D: ${b.vista ? "sí" : "NO"}; vigía del campo: ${b.negro ? "sí" : "no (sin campo 2D que mezcle)"}; ganchos de prueba: ${b.sonda ? "sí" : "NO"}; catch callados: ${b.callados}; avisos al abrir: ${ini.avisos}`);
    if (A.consola.length) console.log(id, "consola:", [...new Set(A.consola)].slice(0, 5).join(" | "));
    A.consola.length = 0;
  }
} finally { A.cerrar(); }
writeFileSync(join(SAL, "auditoria.json"), JSON.stringify(res, null, 1));
console.log("auditoría en", join(SAL, "auditoria.json"));
process.exit(0);
