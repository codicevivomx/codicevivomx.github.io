// probar-fuerzas.mjs — Peso y masa sin navegador: lo que calcula Ollin para esta mesa, la mano de Maitl y que los datos lean de ahí.
//   node plantilla/modelos/dinamometro/fuentes/probar-fuerzas.mjs      (menos de un segundo; no pide turno)
import { existsSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
const PAGINA = resolve(import.meta.dirname, "..", "..", "..", "interactivos", "dinamometro");
const { crearFuerzas } = await import(pathToFileURL(join(PAGINA, "fuerzas.js")));
const { crearControles } = await import(pathToFileURL(join(PAGINA, "..", "kit", "maitl-controles.js")));
const { leerTacto } = await import(pathToFileURL(join(PAGINA, "..", "kit", "tacto.js")));
const leer = (n) => JSON.parse(readFileSync(join(PAGINA, n), "utf8")), D = leer("peso-y-masa.json"), M = leer("motores.json");
let bien = 0, mal = 0;
const anota = (que, ok, dato = "") => { ok ? bien++ : mal++; if (!ok || process.env.VER) console.log(ok ? "ok   " : "FALLA", que, dato); };
const cerca = (a, b, t) => Math.abs(a - b) <= t;

const E = { masa_colgado_g: 0, jalon_N: 0, cero_mm: 0, masa_platillo_g: 0, jinete_500: 0, jinete_100: 0, jinete_10: 0 };
const topes = [], F = crearFuerzas({ alTope: (q, l, r) => topes.push([q, l, r]) });
const pon = (o) => { Object.assign(E, o); F.mano(E); };
/** deja correr s segundos, cuadro por cuadro; regresa cuándo se quedó quieto y el brinco más grande entre dos cuadros */
function corre(s, ms = 1000 / 60) {
  let t = 0, quieto = null, brinco = 0, antes = F.dina().lectura_N;
  for (; t < s * 1000; t += ms) { F.cuadro(ms); const x = F.dina().lectura_N; brinco = Math.max(brinco, Math.abs(x - antes)); antes = x; if (F.quietos()) quieto ??= t / 1000; else quieto = null; }
  return { quieto, brinco };
}
F.mesa(E);
anota("la mesa empieza quieta y en cero", F.quietos() && F.dina().lectura_N === 0 && F.balanza().en_cero !== false, JSON.stringify(F.leer()));
for (const o of D.constantes.objetos) {
  Object.assign(E, { masa_colgado_g: 0, masa_platillo_g: 0, jinete_500: 0, jinete_100: 0, jinete_10: 0 }); F.mesa(E);
  pon({ masa_colgado_g: o.masa_g });
  anota(`${o.id}: al colgarlo se mueve`, !F.dina().quieto);
  const r = corre(6), n = F.dina();
  anota(`${o.id}: se queda quieto antes de 6 s (el freno de Ollin es de prueba; el latón tarda 4.8 s)`, r.quieto !== null && r.quieto < 6, r.quieto);
  anota(`${o.id}: marca su peso (masa × 9.8)`, cerca(n.lectura_N, o.masa_g / 1000 * 9.8, 0.011), n.lectura_N);
  anota(`${o.id}: el disco avanza sin brincos (menos de media escala por cuadro)`, r.brinco < 0.75, r.brinco.toFixed(3));
  const g500 = Math.floor(o.masa_g / 100) * 100, g100 = Math.floor((o.masa_g - g500) / 10) * 10, g10 = +(o.masa_g - g500 - g100).toFixed(1);
  pon({ masa_platillo_g: o.masa_g }); corre(1);
  anota(`${o.id}: sin pesitas, la aguja se va arriba`, F.balanza().angulo_grados > 0.5, F.balanza().angulo_grados);
  pon({ jinete_500: g500, jinete_100: g100, jinete_10: g10 }); const b = corre(12);
  anota(`${o.id}: con ${(g500 + g100 + g10).toFixed(1)} g la balanza queda en equilibrio`, b.quieto !== null && cerca(F.balanza().angulo_grados, 0, 0.05), `${b.quieto} s, ${F.balanza().angulo_grados}°`);
}
F.mesa(Object.assign(E, { masa_colgado_g: 66.3, masa_platillo_g: 0, jinete_500: 0, jinete_100: 0, jinete_10: 0, cero_mm: 1.6 })); corre(1);
anota("sin poner el cero marca de más", cerca(F.dina().lectura_N, 0.65 + 0.08, 0.011), F.dina().lectura_N);
pon({ jalon_N: 6, cero_mm: 0 }); corre(1);
anota("jalar de más pega en el tope de abajo, y avisa con fuerza", F.leer().resorte_tope === 1 && topes.some(([q, l, r]) => q === "dina" && l === 1 && r > 0), JSON.stringify(topes));
pon({ jalon_N: 0 }); corre(5);
anota("al soltar regresa a su peso y se separa del tope", F.leer().resorte_tope === 0 && cerca(F.dina().lectura_N, 0.65, 0.011), F.dina().lectura_N);

// la mano: topes y muescas iguales a los de los datos
const T = leerTacto(leer("tacto.json")), C = crearControles(Object.values(T.controles), {}), v = Object.fromEntries(D.variables.map((x) => [x.id, x]));
for (const [c, id] of [["cero", "cero_mm"], ["jalon", "jalon_N"], ["jinete_500", "jinete_500"], ["jinete_100", "jinete_100"], ["jinete_10", "jinete_10"]]) {
  const t = T.controles[c], d = v[id];
  anota(`${c}: mismo recorrido que «${id}» en los datos`, d && (d.min ?? t.min) === t.min && (d.max ?? t.max) === t.max, JSON.stringify([d?.min, d?.max, t.min, t.max]));
}
C.tomar("jinete_100"); C.poner("jinete_100", 63.88); anota("con el dedo puesto, la pesita puede quedar entre dos muescas", !cerca(C.valor("jinete_100") % 10, 0, 0.5), C.valor("jinete_100"));
C.soltar("jinete_100"); for (let k = 0; k < 40; k++) C.paso(1 / 60);
anota("al soltarla cae en su muesca", cerca(C.valor("jinete_100") / 10, Math.round(C.valor("jinete_100") / 10), 1e-6), C.valor("jinete_100"));

// los datos: una sola fuente
const der = Object.fromEntries(D.derivadas.map((x) => [x.id, x.formula]));
anota("lo que marca cada instrumento sale de Ollin", der.lectura_N === "marca_N" && der.lectura_g === "marca_g" && der.desequilibrio === "desequilibrio_g" && /resorte_tope/.test(der.sobrecarga));
anota("Ollin da todas las variables que los datos esperan de él", ["indicador_quieto", "fiel_quieto", "marca_N", "marca_g", "resorte_tope", "desequilibrio_g"].every((k) => v[k] && F.leer()[k] !== undefined));
anota("los seis motores dicen qué hacen aquí", ["Ollin", "Maitl", "Tlahcuilo", "Caquiztli", "Tlamatini", "Amatl"].every((m) => M.que_hace?.[m]?.length > 20 || M.no_aplica?.[m]));
anota("los tres niveles del dibujo están en la página", ["ligera", "alta", "deluxe"].every((n) => existsSync(join(PAGINA, leer("niveles.json").niveles[n].archivo))));
console.log(`probar-fuerzas: ${bien} bien, ${mal} con falla`);
process.exitCode = mal ? 1 : 0;
