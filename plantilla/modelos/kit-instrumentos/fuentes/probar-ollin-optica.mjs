// Ollin · módulo de óptica (kit/ollin/optica.js) contra las cuentas hechas aparte de docs/ollin-optica.md §5 y contra
// la tabla de luz de Nikon MicroscopyU: aumento, campo, apertura con y sin aceite, resolución según el condensador,
// profundidad de campo, enfoque y choque con la laminilla, luz según el iris, microscopio y estereoscopio.
// En node, sin navegador ni semáforo. Los números esperados vienen del documento: no salen del código que se prueba.
// uso: node probar-ollin-optica.mjs
import { readFileSync } from "node:fs";
import { crearMundo } from "../../../interactivos/kit/ollin/nucleo.js";
import { optica } from "../../../interactivos/kit/ollin/optica.js";

let mal = 0;
const ok = (c, t) => { if (!c) { mal++; console.log("  MAL", t); } else console.log("  ok ", t); };
const cerca = (a, b, tol) => Math.abs(a - b) <= tol;
const lanza = (fn, re) => { try { fn(); } catch (e) { return re.test(e.message); } return false; };
// Instrumentos de prueba. Aperturas: las de los Plan Acromáticos de MicroscopyU (tabla 1). Distancias de trabajo, foco
// y gota: de prueba («verificar»), no son de ningún modelo.
const MICRO = { ocular: { aumento: 10, campo_mm: 18 }, condensador: { apertura: 1.25 }, foco_um: 20000, detector_um: 0, gota_um: 1000,
  objetivos: [{ aumento: 4, apertura: 0.10, distancia_trabajo_mm: 4 }, { aumento: 10, apertura: 0.25, distancia_trabajo_mm: 3 }, { aumento: 40, apertura: 0.65, distancia_trabajo_mm: 0.6 }, { aumento: 100, apertura: 1.25, distancia_trabajo_mm: 0.2, inmersion: true }] };
const ESTEREO = { ocular: { aumento: 10, campo_mm: 20 }, foco_um: 0, detector_um: 0, objetivos: [{ aumento: 2, apertura: 0.03, distancia_trabajo_mm: 55 }, { aumento: 4, apertura: 0.06, distancia_trabajo_mm: 55 }] };
const mundo = (def = MICRO, id = "mic") => { const M = crearMundo({ modulos: [optica], calibracion: {}, depurar: true }); M.optico(id, def); return M; };
const pon = (M, q, id = "mic") => { M.optico(id, q); M.darPasos(1); return M.ver(id); };

console.log("1. Aumento, campo y apertura");
{
  const M = mundo(); let v = pon(M, { objetivo: 0 });
  ok(v.aumento_total === 40 && cerca(v.campo_mm, 4.5, 1e-12) && v.apertura === 0.10, "4× con ocular de 10×: 40 aumentos; campo 18 ÷ 4 = 4.5 mm");
  v = pon(M, { objetivo: 2 });
  ok(v.aumento_total === 400 && cerca(v.campo_mm, 0.45, 1e-12) && v.apertura === 0.65 && v.medio === "aire", "40×: 400 aumentos; campo 18 ÷ 40 = 0.45 mm; apertura 0.65 en seco");
  ok(!v.aumento_vacio, "400 aumentos con apertura 0.65: útil (el tope es 1000 × 0.65 = 650)");
  const W = mundo({ ...MICRO, ocular: { aumento: 20, campo_mm: 18 } });
  ok(pon(W, { objetivo: 2 }).aumento_vacio, "con ocular de 20× son 800 aumentos: más de 650, aumento vacío (no se ve más detalle)");
}

console.log("2. Resolución según el condensador (λ = 0.55 µm)");
{
  const M = mundo();
  // 40×/0.65, iris abierto: el condensador en seco da 1.000293 ≥ 0.65 → 0.61 × 0.55 ÷ 0.65 = 0.516154 µm
  let v = pon(M, { objetivo: 2, iris: 1 });
  ok(cerca(v.apertura_condensador, 1.000293, 1e-12), `el condensador de 1.25 en seco no pasa del índice del aire: ${v.apertura_condensador}`);
  ok(cerca(v.resolucion_um, 0.516154, 1e-6), `40× con el iris abierto: ${v.resolucion_um.toFixed(6)} µm (a mano 0.516154)`);
  // iris a 0.4 → condensador 0.5 < 0.65 → 1.22 × 0.55 ÷ (0.65 + 0.5) = 0.583478 µm
  v = pon(M, { iris: 0.4 });
  ok(cerca(v.apertura_condensador, 0.5, 1e-12) && cerca(v.resolucion_um, 0.583478, 1e-6) && cerca(v.iris_sobre_objetivo, 0.769231, 1e-6), `iris a 0.4 (condensador 0.5): ${v.resolucion_um.toFixed(6)} µm (a mano 0.583478): se pierde detalle`);
  // iris a 0.52 → condensador 0.65 = objetivo: las dos fórmulas dan lo mismo, 0.516154
  v = pon(M, { iris: 0.52 });
  ok(cerca(v.resolucion_um, 0.516154, 1e-6), "condensador igual al objetivo: mismo valor con las dos fórmulas (no hay salto)");
  const a = pon(M, { iris: 0.6 }).resolucion_um, b = pon(M, { iris: 1 }).resolucion_um;
  ok(a === b, "abrir el condensador más que el objetivo no mejora la resolución");
  let baja = true, r0 = Infinity; for (let i = 0; i <= 20; i++) { const r = pon(M, { iris: i / 20 }).resolucion_um; if (r > r0) baja = false; r0 = r; }
  ok(baja && cerca(pon(M, { iris: 0 }).resolucion_um, 1.22 * 0.55 / 0.65, 1e-12), "de cerrado a abierto la resolución nunca empeora; cerrado del todo: 1.22 λ ÷ NA = 1.032 µm");
}

console.log("3. Aceite de inmersión (100×/1.25, índice del aceite 1.515)");
{
  const M = mundo(); let v = pon(M, { objetivo: 3, iris: 1, platina_um: 20000 });
  // sin aceite: NA = n sen α no pasa de n del aire → 1.000293; 0.61 × 0.55 ÷ 1.000293 = 0.335402 µm
  ok(cerca(v.apertura, 1.000293, 1e-12) && v.medio === "aire" && cerca(v.resolucion_um, 0.335402, 1e-6) && /sin aceite/.test(v.no_se_simula), `sin aceite el 1.25 no cuenta: apertura ${v.apertura}, ${v.resolucion_um.toFixed(6)} µm (a mano 0.335402), y se avisa lo que no se simula`);
  // aceite solo sobre la laminilla: objetivo 1.25, condensador seco 1.000293 → 1.22 × 0.55 ÷ 2.250293 = 0.298183 µm
  v = pon(M, { aceite: true });
  ok(v.apertura === 1.25 && v.medio === "aceite" && cerca(v.resolucion_um, 0.298183, 1e-6) && v.no_se_simula === null, `con la gota sobre la laminilla: apertura 1.25 y ${v.resolucion_um.toFixed(6)} µm (a mano 0.298183); el condensador seco todavía limita`);
  // aceite también bajo la laminilla: condensador 1.25 → 0.61 × 0.55 ÷ 1.25 = 0.2684 µm
  v = pon(M, { aceite_condensador: true });
  ok(v.apertura_condensador === 1.25 && cerca(v.resolucion_um, 0.2684, 1e-9), `con aceite también en el condensador: ${v.resolucion_um.toFixed(4)} µm (a mano 0.2684)`);
  // profundidad con aceite: 0.55 × 1.515 ÷ 1.25² = 0.533280 µm
  ok(cerca(v.profundidad_campo_um, 0.53328, 1e-9) && v.aumento_total === 1000 && !v.aumento_vacio, `profundidad de campo ${v.profundidad_campo_um.toFixed(5)} µm (a mano 0.53328); 1000 aumentos son útiles con 1.25`);
  // 1.1.0 (hallazgo 6 de E): la gota es de 1 mm y el 100× trabaja a 0.2 mm. Con la platina 1.5 mm abajo del foco quedan
  // 1.7 mm libres: la gota no toca el objetivo y el aceite no cuenta
  v = pon(M, { platina_um: 18500 });
  ok(v.medio === "aire" && cerca(v.apertura, 1.000293, 1e-12) && v.aceite && /sin aceite que lo toque/.test(v.no_se_simula), "con aceite pero la platina 1.5 mm abajo, la gota no toca el 100×: apertura del aire, y se avisa");
  v = pon(M, { platina_um: 19300 });
  ok(v.medio === "aceite" && v.apertura === 1.25, "al subirla a 0.9 mm libres la gota ya toca: apertura 1.25");
  pon(M, { platina_um: 20000 });
  v = pon(M, { objetivo: 2, aceite: true, aceite_condensador: false });
  ok(v.apertura === 0.65 && v.medio === "aire", "el 40× es seco: el aceite no le sube la apertura");
}

console.log("4. Profundidad de campo y enfoque");
{
  const M = mundo(); let v = pon(M, { objetivo: 2, platina_um: 20000 });
  // 40×: 0.55 × 1.000293 ÷ 0.65² = 1.302157 µm
  ok(cerca(v.profundidad_campo_um, 1.302157, 1e-6) && v.en_foco && v.desenfoque_um === 0, `40×: profundidad ${v.profundidad_campo_um.toFixed(6)} µm (a mano 1.302157); con la platina en el foco, en_foco`);
  v = pon(M, { platina_um: 20000.6 });
  ok(v.en_foco && cerca(v.desenfoque_um, 0.6, 1e-6), "0.6 µm arriba del foco: dentro de media profundidad (0.651), sigue en foco");
  v = pon(M, { platina_um: 19999.3 });
  ok(!v.en_foco && cerca(v.desenfoque_en_profundidades, 0.7 / 0.6510785, 1e-5), `0.7 µm abajo: fuera de foco (${v.desenfoque_en_profundidades.toFixed(3)} medias profundidades; a mano 1.075)`);
  // 4×: 0.55 × 1.000293 ÷ 0.01 = 55.016 µm (la tabla de Nikon da 55.5 con su longitud de onda)
  v = pon(M, { objetivo: 0 });
  ok(cerca(v.profundidad_campo_um, 55.016115, 1e-5) && v.en_foco, `4×: profundidad ${v.profundidad_campo_um.toFixed(2)} µm (a mano 55.02; tabla de MicroscopyU 55.5): lo que a 40× estaba borroso aquí está en foco`);
  // con detector de 7 µm a 40×: + 1.000293 × 7 ÷ (40 × 0.65) = 0.269310 → 1.571466 µm
  const W = mundo({ ...MICRO, detector_um: 7 });
  ok(cerca(pon(W, { objetivo: 2 }).profundidad_campo_um, 1.571466, 1e-6), "con detector_um = 7 se suma el término geométrico: 1.571466 µm");
}

console.log("5. El objetivo toca la laminilla");
{
  const M = mundo(), ev = []; for (const k of ["toca_laminilla", "se_mancha", "no_entra"]) M.cuando(k, "mic", (e) => ev.push(e));
  let v = pon(M, { objetivo: 2, platina_um: 20500 });
  ok(cerca(v.distancia_libre_um, 100, 1e-6) && !v.choca && ev.length === 0, "40× (0.6 mm de trabajo) con la platina 0.5 mm arriba del foco: quedan 100 µm libres");
  v = pon(M, { platina_um: 20700 });
  ok(v.choca && cerca(v.platina_um, 20600, 1e-6) && cerca(v.distancia_libre_um, 0, 1e-6) && ev.length === 1 && ev[0].dato === 40, "subirla 0.7 mm: el objetivo toca, la platina se queda en 20 600 µm y sale «toca_laminilla» una vez");
  pon(M, { platina_um: 20800 });
  ok(ev.length === 1, "seguir empujando no repite el evento (una vez por ocurrencia)");
  v = pon(M, { platina_um: 20000 });
  ok(!v.choca && v.en_foco, "al bajar la platina deja de tocar");
  v = pon(M, { objetivo: 0, platina_um: 23000 }); v = pon(M, { objetivo: 2 });
  // 1.1.0 (hallazgo 2 de E): el 40× admite hasta 20 600 µm; con la platina en 23 000 pega de lado y no entra
  ok(v.objetivo === 0 && cerca(v.platina_um, 23000, 1e-6) && !v.choca && ev.length === 2 && ev[1].evento === "no_entra" && ev[1].dato === 40, "girar al 40× con la platina muy arriba: no entra, se queda el 4×, la platina no se mueve y sale «no_entra» (dato 40)");
  v = pon(M, { objetivo: 2 }); ok(v.objetivo === 0 && ev.length === 3, "insistir vuelve a avisar y sigue sin entrar");
  v = pon(M, { objetivo: 2, platina_um: 20000 }); ok(v.objetivo === 2 && v.en_foco && ev.length === 3, "bajar la platina y girar en la misma llamada: entra");
  v = pon(M, { objetivo: 0, platina_um: 20600 }); v = pon(M, { objetivo: 2 }); ok(v.objetivo === 2 && cerca(v.distancia_libre_um, 0, 1e-6) && ev.length === 3, "justo en el límite (0 µm libres) todavía entra");
  // aceite y objetivo seco: el 40× queda a menos de la gota (1 mm) → se mancha; el 10× (3 mm) no
  pon(M, { objetivo: 1, platina_um: 20000, aceite: true });
  ok(!M.ver("mic").manchado, "con aceite en la laminilla, el 10× pasa libre (3 mm de trabajo, gota de 1 mm)");
  v = pon(M, { objetivo: 2 });
  ok(v.manchado && ev.at(-1).evento === "se_mancha" && /manchado/.test(v.no_se_simula), "el 40× entra a la gota: se mancha (evento) y se queda manchado");
  v = pon(M, { objetivo: 1 }); ok(v.manchado, "girar a otro objetivo no lo limpia");
  v = pon(M, { limpiar: true }); ok(!v.manchado, "se limpia con { limpiar: true }");
  ok(M.fallas === 0, "ningún paso falló");
}

console.log("6. Luz según el iris (contra la tabla 1 de «Image Brightness», MicroscopyU)");
{
  const M = mundo(); let v = pon(M, { objetivo: 1, iris: 1, lampara: 1 });
  ok(cerca(v.luz, 6.25, 1e-9), `10×/0.25 con el condensador igualado o más abierto: ${v.luz.toFixed(2)} (tabla de Nikon: 6.25)`);
  v = pon(M, { objetivo: 2 });
  ok(cerca(v.luz, 2.64, 0.005), `40×/0.65: ${v.luz.toFixed(3)} (tabla de Nikon: 2.64): más aumento, menos luz`);
  // iris a 0.4 → ilumina 0.5: 10⁴ × (0.5 ÷ 40)² = 1.5625
  v = pon(M, { iris: 0.4 });
  ok(cerca(v.luz, 1.5625, 1e-9), `40× con el iris a 0.4: ${v.luz.toFixed(4)} (a mano 1.5625)`);
  v = pon(M, { lampara: 0.5 }); ok(cerca(v.luz, 0.78125, 1e-9), "lámpara a la mitad: la mitad de luz");
  v = pon(M, { lampara: 0 }); ok(v.luz === 0, "lámpara apagada: 0");
  v = pon(M, { lampara: 1, iris: 0 }); ok(v.luz === 0, "iris cerrado del todo: no pasa luz");
  // 100× sin aceite: 10⁴ × (1.000293 ÷ 100)² = 1.000586; con aceite arriba y abajo: 10⁴ × (1.25 ÷ 100)² = 1.5625
  v = pon(M, { objetivo: 3, iris: 1, platina_um: 20000 }); const seco = v.luz;
  v = pon(M, { aceite: true, aceite_condensador: true });
  ok(cerca(seco, 1.000586, 1e-6) && cerca(v.luz, 1.5625, 1e-9), `100×: ${seco.toFixed(4)} sin aceite y ${v.luz.toFixed(4)} con aceite (a mano 1.0006 y 1.5625)`);
}

console.log("7. Estereoscopio (luz incidente, sin condensador)");
{
  const M = mundo(ESTEREO, "est"); let v = pon(M, { objetivo: 0, lampara: 1 }, "est");
  ok(v.aumento_total === 20 && cerca(v.campo_mm, 10, 1e-12) && v.apertura_condensador === null && v.iris_sobre_objetivo === null, "2× con ocular de 10×: 20 aumentos y campo de 20 ÷ 2 = 10 mm (lo que dice estereoscopio.json)");
  v = pon(M, { objetivo: 1 }, "est");
  // 4×/0.06: resolución 0.61 × 0.55 ÷ 0.06 = 5.5917 µm; profundidad 0.55 × 1.000293 ÷ 0.0036 = 152.82 µm; luz 10⁴ × (0.06 ÷ 4)² = 2.25
  ok(v.aumento_total === 40 && cerca(v.campo_mm, 5, 1e-12) && cerca(v.resolucion_um, 5.591667, 1e-6) && cerca(v.profundidad_campo_um, 152.8225, 1e-3) && cerca(v.luz, 2.25, 1e-9), `4×: 40 aumentos, campo 5 mm, resolución ${v.resolucion_um.toFixed(3)} µm (5.592), profundidad ${v.profundidad_campo_um.toFixed(1)} µm (152.8), luz ${v.luz} (2.25)`);
  v = pon(M, { platina_um: 60 }, "est");
  ok(v.en_foco, "60 µm fuera del plano y sigue en foco: por eso se ven objetos enteros en relieve");
  ok(lanza(() => M.optico("est", { iris: 2 }), /iris debe estar entre 0 y 1/), "iris fuera de 0 a 1: error con nombre");
}

console.log("8. Errores con nombre, estado y determinismo");
{
  ok(lanza(() => { const M = mundo({ ...MICRO, ocular: { aumento: 10 } }); M.armar(); }, /falta un dato: mic\.ocular\.campo_mm/), "sin número de campo: no se arma y dice cuál falta");
  ok(lanza(() => { const M = mundo({ ...MICRO, objetivos: [{ aumento: 4, apertura: 0.1 }] }); M.armar(); }, /falta un dato: mic\.objetivos\[0\]\.distancia_trabajo_mm/), "objetivo sin distancia de trabajo: no hay valor por omisión");
  ok(lanza(() => { const M = mundo({ ...MICRO, gota_um: undefined }); M.armar(); }, /falta un dato: mic\.gota_um/), "con objetivo de inmersión hace falta gota_um");
  ok(lanza(() => { const M = mundo({ ...MICRO, detector_um: -1 }); M.armar(); }, /detector_um/), "detector negativo: no se arma");
  const M = mundo(); M.armar();
  ok(lanza(() => M.optico("mic", { objetivo: 4 }), /objetivo debe estar entre 0 y 3/), "objetivo que no existe");
  ok(lanza(() => M.optico("mic", { objetivo: 1.5 }), /objetivo debe ser entero/), "objetivo a medias");
  ok(lanza(() => M.optico("mic", { zoom: 2 }), /optico no entiende «zoom»/), "nombre desconocido");
  ok(lanza(() => M.optico("mic", { foco_um: 5 }), /foco_um.*se declara completo en la primera llamada/), "cambiar la ficha a media práctica");
  ok(!lanza(() => M.optico("mic", structuredClone(MICRO)), /./), "declarar otra vez la misma ficha con objetos nuevos no truena (se compara por valor; hallazgo 7 de E)");
  pon(M, { objetivo: 2, platina_um: 20000, lampara: 1, iris: 0.4 });
  const e = M.estado();
  ok(e.mic_objetivo === 2 && e.mic_aumento_total === 400 && e.mic_en_foco === true && cerca(e.mic_luz, 1.5625, 1e-9) && e.mic_choca === false && e.mic_manchado === false && cerca(e.mic_resolucion_um, 0.583478, 1e-6), "M.estado(): mic_objetivo, mic_aumento_total, mic_en_foco, mic_luz, mic_choca, mic_manchado, mic_resolucion_um");
  const N = mundo(); N.cargar(M.guardar());
  ok(N.huella() === M.huella() && N.ver("mic").resolucion_um === M.ver("mic").resolucion_um, "guardar y cargar: misma huella y misma vista");
  const v = M.version;
  ok(v.api === "1.0" && v.modulos.optica === "1.1.0" && /^1\.0\.0 \(2026-12-21\)$/.test(v.datos.optica), `M.version: API ${v.api}, optica ${v.modulos.optica}, datos ${v.datos.optica}`);
  ok(optica.limites.length >= 6 && optica.limites.every((l) => l.que && l.deja_de_valer && l.hace), `límites declarados: ${optica.limites.length}`);
}

// la ficha del microscopio (datos-instrumentos/microscopio.json, 23 dic): Ollin la usa tal cual. Aperturas, distancias de
// trabajo y tornillos son de un Nikon E100, no del VE-M5: deben seguir marcados «verificar» (no se le muestran al alumno).
{
  const ficha = JSON.parse(readFileSync(new URL("../../../datos-instrumentos/microscopio.json", import.meta.url), "utf8"));
  console.log("\nficha del microscopio");
  const M = mundo(ficha.optica, "ficha"), v = pon(M, { objetivo: 3, platina_um: ficha.optica.foco_um }, "ficha");
  ok(v.aumento_total === 1000 && v.en_foco === true, `Ollin acepta la ficha: 100× da ${v.aumento_total}× en foco`);
  ok(cerca(v.distancia_libre_um, 140, 1e-6), `distancia libre del 100× en foco = la de la ficha (${v.distancia_libre_um} µm)`);
  const prestados = Object.entries(ficha.origen).filter(([, o]) => /** @type {any} */ (o).fuente !== "velab");
  ok(prestados.length >= 8 && prestados.every(([, o]) => /** @type {any} */ (o).verificar === true), `lo que no es del VE-M5 va con verificar: true (${prestados.length} datos)`);
}
console.log(mal ? `\nMAL: ${mal} comprobaciones fallaron` : "\nTODO BIEN");
process.exit(mal ? 1 : 0);
