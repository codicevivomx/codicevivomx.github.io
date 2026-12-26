// probar-acomodo.mjs — sin Chrome: a dónde se va el nombre que cayó encima de un botón (kit/acomodo.js, buscarLugar). node probar-acomodo.mjs
import { buscarLugar } from "../../../interactivos/kit/acomodo.js";
let mal = 0; const ok = (c, t) => { console.log(c ? "  ok " : "  MAL", t); if (!c) mal++; };
const zona = { x0: 2, y0: 60, x1: 358, y1: 640 }, boton = { x0: 12, y0: 580, x1: 175, y1: 632 }, c = { x: 60, y: 575, w: 60, h: 24 };
const caja = (o, k = c) => ({ x0: k.x - k.w / 2 + o.dx, y0: k.y + o.dy, x1: k.x + k.w / 2 + o.dx, y1: k.y + k.h + o.dy }), toca = (a, b) => a.x0 < b.x1 && a.x1 > b.x0 && a.y0 < b.y1 && a.y1 > b.y0, dentro = (b) => b.x0 >= zona.x0 && b.x1 <= zona.x1 && b.y0 >= zona.y0 && b.y1 <= zona.y1;
let o = buscarLugar(c, { estorbos: [], zona }); ok(o.dx === 0 && o.dy === 0, "si su lugar está libre, no se mueve");
o = buscarLugar(c, { estorbos: [boton], zona }); ok(!!o && !toca(caja(o), boton) && dentro(caja(o)) && Math.hypot(o.dx, o.dy) < 70, `encima de un botón: se mueve cerca (${JSON.stringify(o)})`);
const otra = { x: 60, y: 540 }; o = buscarLugar(c, { estorbos: [boton], otras: [otra], zona }); ok(!o || Math.hypot(c.x + o.dx - otra.x, c.y + 12 + o.dy - otra.y) > Math.hypot(o.dx, o.dy), "nunca queda más cerca del objeto de otro que del suyo");
const pared = { x0: 0, y0: 470, x1: 360, y1: 640 }; ok(buscarLugar(c, { estorbos: [pared], zona }) === null, "sin lugar cerca, se esconde");
o = buscarLugar(c, { estorbos: [pared], zona, fuerza: true }); ok(!!o && !toca(caja(o), pared) && dentro(caja(o)), `el del paso y el tocado siempre salen, aunque sea más lejos (${JSON.stringify(o)})`);
o = buscarLugar(c, { estorbos: [boton], zona, antes: { dx: 44, dy: -27 } }); ok(o.dx === 44 && o.dy === -27, "si ya estaba movido y ahí sigue bien, no brinca a otro lado");
const ayuda = { x0: 10, y0: 570, x1: 350, y1: 610 }; o = buscarLugar({ ...c, y: 572 }, { estorbos: [ayuda], barreras: [ayuda], zona: { ...zona, y1: 760 } }); ok(!o || c.y + o.dy < 570, `nunca del otro lado de la ayuda (${JSON.stringify(o)})`);
o = buscarLugar({ ...c, y: 572 }, { estorbos: [ayuda], barreras: [ayuda], zona: { ...zona, y1: 760 }, fuerza: true }); ok(o.dy < 0, `ni el tocado (${JSON.stringify(o)})`);
o = buscarLugar({ ...c, y: 572 }, { estorbos: [{ x0: 0, y0: 545, x1: 360, y1: 640 }], zona: { ...zona, y1: 760 } }); ok(!o || o.dy >= -(c.h + 3), `nunca a más de un renglón arriba de su objeto (${JSON.stringify(o)})`);
o = buscarLugar({ ...c, y: 572 }, { estorbos: [{ x0: 0, y0: 545, x1: 360, y1: 640 }], zona: { ...zona, y1: 760 }, antes: { dx: 44, dy: -54 } }); ok(!o || o.dy >= -(c.h + 3), `ni aunque ya estuviera ahí (${JSON.stringify(o)})`);
console.log(mal ? `MAL: ${mal}` : "todo bien"); process.exit(mal ? 1 : 0);
