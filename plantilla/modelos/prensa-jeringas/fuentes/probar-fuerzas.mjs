// probar-fuerzas.mjs — la prensa de jeringas sin navegador: lo que calcula Ollin para esta mesa, los topes de Maitl y que los datos lean de ahí.
//   node plantilla/modelos/prensa-jeringas/fuentes/probar-fuerzas.mjs      (menos de un segundo; no pide turno; VER=1 enseña cada una)
import { existsSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
const PAGINA = resolve(import.meta.dirname, "..", "..", "..", "interactivos", "prensa-jeringas");
const { crearFuerzas } = await import(pathToFileURL(join(PAGINA, "fuerzas.js")));
const { crearControles } = await import(pathToFileURL(join(PAGINA, "..", "kit", "maitl-controles.js")));
const { leerTacto } = await import(pathToFileURL(join(PAGINA, "..", "kit", "tacto.js")));
const leer = (n) => JSON.parse(readFileSync(join(PAGINA, n), "utf8")), D = leer("prensa-jeringas.json"), M = leer("motores.json");
let bien = 0, mal = 0;
const anota = (que, ok, dato = "") => { ok ? bien++ : mal++; if (!ok || process.env.VER) console.log(ok ? "ok   " : "FALLA", que, dato); };
const cerca = (a, b, t) => Math.abs(a - b) <= t;

// las mismas medidas que la página
const d = { 5: 12.45, 10: 15.9, 20: 20.05, 50: 29 }, cabe = { 5: 8.13, 10: 15.5, 20: 30.1, 50: 64.73 }, area = (k) => Math.PI * d[k] ** 2 / 400, mm = (k, mL) => mL * 10 / area(k);
const golpes = [], mojadas = [], fondos = [], F = crearFuerzas({ jeringas: Object.fromEntries([5, 10, 20, 50].map((k) => [k, { d_mm: d[k], cabe_mL: cabe[k] }])),
  cilindro: { masa_g: 66.3, alto_cm: 5, volumen_mL: 24.54 }, vaso: { radio_cm: 3.2213, agua_mL: 200 }, patm_kPa: 101.3, friccion_N: 5.5, alTope: (l, r) => golpes.push([l, r]), alMojar: (v) => mojadas.push(v), alFondo: (v) => fondos.push(v) });

// --- Pascal, con cada jeringa
for (const k of [10, 20, 50]) {
  F.prensa({ jeringa: k, chica_mL: 5, salida_mL: 5, carga_g: 110 });
  const v = F.ver();
  anota(`${k} mL: multiplica lo que dice el área`, cerca(v.ventaja, area(k) / area(5), 0.002), v.ventaja);
  anota(`${k} mL: la carga pesa 1.0787 N`, cerca(v.fuerza_carga_N, 1.0787, 0.001), v.fuerza_carga_N);
  anota(`${k} mL: el dedo hace carga ÷ ventaja`, cerca(v.fuerza_dedo_N, 1.0787 / (area(k) / area(5)), 0.002), v.fuerza_dedo_N);
  anota(`${k} mL: presión = fuerza ÷ área`, cerca(v.presion_kPa, 1.0787 / area(k) * 10, 0.01), v.presion_kPa);
  const v0 = { ...v }, x = F.empujar(-5), w = F.ver();
  anota(`${k} mL: empujar 5 mL pasa 5 mL`, cerca(x, -5, 1e-6) && cerca(w.chica_mL, 0, 1e-6) && cerca(w.grande_mL, 10, 1e-6), JSON.stringify([x, w.chica_mL, w.grande_mL]));
  anota(`${k} mL: el chico baja ${mm(5, 5).toFixed(1)} mm y el otro sube ${mm(k, 5).toFixed(1)} mm`, cerca(w.embolo_grande_mm - v0.embolo_grande_mm, mm(k, 5), 0.05) && cerca(v0.embolo_chico_mm - w.embolo_chico_mm, mm(5, 5), 0.05), [v0.embolo_grande_mm, w.embolo_grande_mm]);
  anota(`${k} mL: con la chica vacía ya no se mueve`, F.empujar(-1) === 0);
  anota(`${k} mL: jalar regresa el agua`, cerca(F.empujar(5), 5, 1e-6));
}
F.prensa({ jeringa: 20, chica_mL: 5, salida_mL: 28, carga_g: 110 });
anota("se detiene cuando la jeringa de salida se llena", cerca(F.empujar(-5), -2.1, 1e-3));
F.prensa({ jeringa: 20, chica_mL: 5, salida_mL: 5, carga_g: 110 });
const con = F.aplasta(); F.prensa({ jeringa: 20, chica_mL: 5, salida_mL: 5, carga_g: 0 });
anota("el aire se aplasta más con la pesa encima, y nunca del todo", con > F.aplasta() && con < 0.5 && F.aplasta() > 0, [con, F.aplasta()]);
let suma = 0; F.prensa({ jeringa: 20, chica_mL: 5, salida_mL: 5, carga_g: 110 }); for (let i = 0; i < 500; i++) suma += F.empujar(-0.01);
anota("500 empujoncitos suman lo mismo que uno", cerca(suma, -5, 1e-4) && cerca(F.ver().chica_mL + F.ver().grande_mL, 10, 1e-4), [suma, F.ver().chica_mL, F.ver().grande_mL]);

// --- Arquímedes: la pinza sube y baja; lo demás lo calcula Ollin. baja: del resorte sin estirar al fondo del vaso (m)
const NM = JSON.parse(readFileSync(join(PAGINA, "..", "kit", "ollin", "datos", "calibracion-mecanica.json"), "utf8")).mecanica.dinamometro.resorte_N_m;
const corre = (de, a = de, baja_en = 0, s = 6, ms = 1000 / 60) => {
  let quieto = null, brinco = 0, antes = F.dina().lectura_N;
  for (let t = 0; t < s * 1000; t += ms) { const k = baja_en ? Math.min(1, t / 1000 / baja_en) : 1; F.colgar({ colgado: true, baja_m: de + (a - de) * k }); F.cuadro(ms); const x = F.dina().lectura_N; brinco = Math.max(brinco, Math.abs(x - antes)); antes = x; if (F.dina().quieto && k === 1) quieto ??= t / 1000; else quieto = null; }
  return { quieto, brinco };
};
F.arquimedes({ colgado: false, baja_m: 1 });
anota("sin nada, marca 0 y está quieto", F.dina().lectura_N === 0 && F.dina().quieto);
let r = corre(0.2);
anota("en el aire marca 0.65 N", cerca(F.dina().lectura_N, 0.65, 0.003) && F.vaso().sumergido === 0, F.dina().lectura_N);
anota("y se queda quieto antes de 6 s", r.quieto !== null, r.quieto);
const hondo = 0.41 / NM + 0.006;                    // queda 6 mm arriba del fondo
r = corre(0.2, hondo, 2, 8);
anota("dentro del agua marca 0.41 N, todo sumergido y sin tocar el fondo", cerca(F.dina().lectura_N, 0.41, 0.004) && r.quieto !== null && F.vaso().sumergido === 1 && !F.vaso().en_el_fondo, [F.dina().lectura_N, F.vaso().base_cm]);
anota("el agua empuja 0.24 N y sube lo que ocupa el cilindro (24.5 mL)", cerca(F.vaso().empuje_N, 0.2402, 0.001) && cerca(F.vaso().nivel_mL, 224.54, 0.01), [F.vaso().empuje_N, F.vaso().nivel_mL]);
anota("al hundirlo en 2 s el disco no brinca (menos de una raya por cuadro)", r.brinco < 0.02, r.brinco);
anota("avisa una vez que tocó el agua, con su rapidez", mojadas.length === 1 && mojadas[0] > 0, mojadas);
r = corre(hondo, 0.2 / NM, 1);                      // la pinza baja de más: el fondo carga el resto
const s = F.colgar({ colgado: true, baja_m: 0.2 / NM });
anota("tocando el fondo marca de menos (0.20 N) y el fondo carga el resto", cerca(F.dina().lectura_N, 0.2, 0.003) && cerca(s, 0.21, 0.005) && F.vaso().en_el_fondo, [F.dina().lectura_N, s]);
anota("avisa una vez que tocó el fondo, sin rebotar", fondos.length === 1 && r.quieto !== null, [fondos, r.quieto]);
for (let i = 0; i < 360; i++) { F.colgar({ colgado: false, baja_m: 1 }); F.cuadro(1000 / 60); }
anota("al descolgarlo regresa a 0", cerca(F.dina().lectura_N, 0, 0.003), F.dina().lectura_N);

// --- Maitl
{ const topes = [], CT = crearControles(Object.values(leerTacto(leer("tacto.json")).controles), { alCambiar() {}, alTope: (id, lado) => topes.push([id, lado]) });
  anota("los tres controles, como los pide la página", ["embolo_chico", "embolo_salida", "pinza"].every((id) => CT.ids.includes(id)));
  CT.poner("embolo_chico", 5, { motivo: "reinicio" }); CT.tomar("embolo_chico");
  for (let i = 0; i < 40; i++) { CT.empujar("embolo_chico", -0.2); CT.paso(1 / 60); }
  anota("el émbolo se detiene en 0, avisa una vez y cede un poco", CT.valor("embolo_chico") === 0 && topes.length === 1 && CT.estado("embolo_chico").cede !== 0, JSON.stringify([CT.valor("embolo_chico"), topes, CT.estado("embolo_chico").cede]));
  CT.soltar("embolo_chico"); for (let i = 0; i < 120; i++) CT.paso(1 / 60);
  anota("al soltarlo deja de ceder y no se mueve", CT.valor("embolo_chico") === 0 && CT.estado("embolo_chico").cede === 0, CT.estado("embolo_chico").cede);
}
// --- los datos
anota("la copia de los datos es idéntica", readFileSync(join(PAGINA, "prensa-jeringas.json")).equals(readFileSync(resolve(PAGINA, "..", "..", "datos-instrumentos", "prensa-jeringas.json"))));
const ids = D.guia.map((p) => p.id);
anota("cada predicción cae en pasos que existen y en orden", D.tlamatini.predicciones.every((p) => ids.indexOf(p.antes_de) >= 0 && ids.indexOf(p.compara_tras) >= ids.indexOf(p.antes_de)));
anota("seis motores explicados, en una línea", Object.keys(M.que_hace).length + Object.keys(M.no_aplica).length === 6);
for (const n of ["ligera", "alta", "deluxe"]) anota(`mesa-${n}.glb`, existsSync(join(PAGINA, `mesa-${n}.glb`)));
console.log(`${bien} bien, ${mal} con falla`); process.exit(mal ? 1 : 0);
