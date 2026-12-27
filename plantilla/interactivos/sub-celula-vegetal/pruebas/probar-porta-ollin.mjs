// La práctica completa sin pantalla: gota, papel y célula, con el mismo puente que usa la página (comun/porta-ollin.js).
//   node plantilla/interactivos/sub-celula-vegetal/pruebas/probar-porta-ollin.mjs
import { crearMundo, DT_MS } from "../../kit/ollin/nucleo.js";
import { laminilla } from "../../kit/ollin/laminilla.js";
import { osmosis } from "../../kit/ollin/osmosis.js";
import { crearPortaOllin } from "../comun/porta-ollin.js";
let mal = 0; const ok = (c, t) => { console.log(c ? "  ok " : "  MAL", t); if (!c) mal++; };
function mesa() {
  const M = crearMundo({ modulos: [laminilla, osmosis], calibracion: {}, semilla: 1 }), p = crearPortaOllin(M, { montaje: "cebolla", agua: "llave", empuja: "sal" });
  M.membrana("c", { tipo: "cebolla", solutos: 0.5, c_fuera: 0.05 });
  const m = { M, p, papeles: 0, t: 0, ver: () => M.ver("c"), pasa(seg, cond = () => false, papel = true) {
    const fin = m.t + seg;
    while (m.t < fin && !cond()) { if (papel && p.papel.mojado >= 1) { p.otraTira(); m.papeles++; } p.ponPapel(papel); M.membrana("c", { c_fuera: p.en(0) }); M.darPasos(1); p.leer(); m.t += DT_MS / 1000; }
    return cond();
  } };
  return m;
}
{ const m = mesa(); m.p.gota("sal"); m.pasa(30, undefined, false);
  ok(m.p.charco === 50 && m.p.gotas === 1 && Math.abs(m.p.tamano() - 0.5) < 1e-9, "una gota deja 50 µL y se dibuja a la mitad del charco lleno, como antes");
  ok(m.p.en(0) < 0.06 && !m.ver().despegada && m.p.corre === 0, "sin papel, el agua con sal no llega a la célula"); }
{ const m = mesa(); m.p.gota("sal");
  ok(m.pasa(30, () => m.ver().despegada), `con UNA gota y el papel se despega (${m.t.toFixed(1)} s)`);
  ok(Math.abs(m.p.corre - 1) < 1e-6, "el agua corre a 1 mm/s, como antes");
  m.pasa(60, () => m.p.charco === 0); ok(m.p.charco === 0 && m.p.papel.mojado < 1, "el papel se acaba esa gota sin mojarse todo");
  m.p.gota("llave"); const t = m.t; ok(m.pasa(120, () => m.ver().recuperada), `y con UNA de agua de la llave se vuelve a llenar (${(m.t - t).toFixed(1)} s, ${m.papeles} papel nuevo)`); }
{ const m = mesa(); m.p.gota("sal"); m.p.gota("sal"); m.pasa(1);
  ok(m.p.gotas === 2 && m.p.charco > 95, "se puede agregar otra y se junta"); m.pasa(120, () => m.p.charco === 0); ok(m.papeles === 1, "dos gotas piden cambiar el papel una vez"); }
{ const m = mesa(); m.p.gota("sal"); m.p.gota("llave"); m.pasa(1); m.pasa(120, () => m.p.charco === 0);
  ok(m.p.en(0) > 0.55 && m.p.en(0) < 0.7, `si se juntan dos aguas distintas llegan mezcladas (${m.p.en(0).toFixed(2)})`); }
{ const m = mesa(); m.p.gota("sal"); m.pasa(200, () => m.p.papel.mojado > 0.3); m.p.otraTira(); ok(m.p.papel.mojado === 0 && !m.p.papel.puesto, "la tira nueva sale seca"); m.pasa(1); ok(m.p.papel.mojado < 0.05, "y empieza a mojarse desde cero"); }
console.log(mal ? `\n${mal} fallas` : "\nTodo bien"); process.exit(mal ? 1 : 0);
