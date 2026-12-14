// «Señalar» (ocular): etiquetas finas sobre las estructuras de la laminilla, cada una con su línea al lugar exacto.
// Las señales vienen del módulo de datos de cada laminilla (laminillas/<id>.js): una señal sale solo si su aumento está
// en la lista, si su plano es el que está enfocado y si su punto cae dentro del campo. Máximo 4 a la vez; si una no
// cabe sin encimarse (con otra etiqueta, con un punto señalado o con un control encima del campo), no sale.
//
// Coordenadas: µm «de la imagen», desde el centro, x a la derecha e y hacia abajo, con el carro centrado (como se ve en
// el ocular; para las fotos, medidas sobre la foto). En pantalla: x = D/2 + escala · (u − carro).
import { capaDe, CAPA, ATRAS, mesofiloEn } from "./celulas.js";
import { candidatos2 } from "./celulas2.js";

const MAX = 4;
const rot = (x, y, g) => [x * Math.cos(g) - y * Math.sin(g), x * Math.sin(g) + y * Math.cos(g)];
// del marco de la muestra (girado) a la imagen: la imagen sale invertida
const deMarco = (m, x, y) => { const [a, b] = rot(x, y, m.giro || 0); return [-a, -b]; };
const centro = (pts) => [pts.reduce((s, p) => s + p[0], 0) / pts.length, pts.reduce((s, p) => s + p[1], 0) / pts.length];

// plano enfocado: el más cercano al foco, si está casi nítido (desenfoque < 1 en «tolerancias × dof»)
export function planoEnfocado(datos, { focoT, dof = 1, capas }) {
  const ps = datos?.planos || [{ id: "medio", z: 0, nombre: "En medio", ve: "" }];
  if (focoT === undefined) return ps.find((p) => p.z === 0) || ps[0];        // 100× con aceite: sin planos
  const lista = capas ? ps : ps.filter((p) => p.z === 0);                     // 4× o foto: todo enfoca junto (un plano)
  let mejor = null, dm = Infinity;
  for (const p of lista) { const d = Math.abs(focoT + p.z) * dof; if (d < dm) { dm = d; mejor = p; } }
  return dm < 1 ? mejor : null;
}

// candidatos (µm de imagen) de una regla, para la capa k y el estilo dado
function candidatos(regla, m, k, estilo, cx, cy, radio) {
  const cerca = (u) => Math.abs(u[0] - cx) < radio && Math.abs(u[1] - cy) < radio;
  const celulas = (todas = false) => (m.celulas || []).filter((c) => c.tipo !== "resto" && (todas || capaDe(m, c, estilo) === k) && Math.abs(-c.wx - cx) < radio + 60 && Math.abs(-c.wy - cy) < radio + 60);
  const out = [];
  switch (regla) {
    case "tejido": if ((m.celulas || []).some((c) => Math.hypot(-c.wx - cx, -c.wy - cy) < radio * 0.4)) out.push([cx + radio * 0.12, cy - radio * 0.1]); break;
    case "celula": for (const c of celulas()) out.push([-c.wx, -c.wy]); break;
    case "nucleo": for (const c of celulas()) if (c.nx !== undefined) out.push(deMarco(m, c.nx, c.ny)); break;
    case "nucleolo": for (const c of celulas()) if (c.nx !== undefined) out.push(deMarco(m, c.nx + c.nr * 0.25, c.ny - c.nr * 0.15)); break;
    case "pared": for (const c of celulas()) if (c.pts) { const [a, b] = [c.pts[1], c.pts[2]]; out.push(deMarco(m, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2)); } break;
    case "membrana": for (const c of celulas()) if (c.pts) { const [a, b] = [c.pts[0], c.pts[1]]; out.push(deMarco(m, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2)); } break;
    case "citoplasma": case "granos":
      for (const c of celulas(regla === "granos")) {     // los granos están sobre todo el tejido
        if (!c.pts || c.nx === undefined) continue;
        const [qx, qy] = centro(c.pts), r = Math.min(...c.pts.map(([x, y]) => Math.hypot(x - qx, y - qy)));
        let vx = qx - c.nx, vy = qy - c.ny, L = Math.hypot(vx, vy);
        if (L < 3) { vx = 1; vy = 0; L = 1; }
        const f = (regla === "granos" ? -0.25 : 0.5) * r / L;   // lejos del núcleo (citoplasma) o del otro lado (granos)
        out.push(deMarco(m, qx + vx * f + (regla === "granos" ? vy * 0.4 * r / L : 0), qy + vy * f));
      }
      break;
    case "burbuja": for (const b of m.burbujas || []) out.push({ u: [-b.wx, -b.wy], tam: b.R }); break;
    case "bacteria": for (const [x, y] of m.bacterias || []) { const u = [-x, -y]; if (cerca(u)) out.push(u); } break;
    case "atras":                                   // otra capa (cebolla): corrida y girada (ATRAS en celulas.js)
      for (const c of m.celulas || []) {
        if (!c.pts) continue;
        const [qx, qy] = centro(c.pts), [a, b] = rot(qx, qy, (m.giro || 0) + ATRAS.giro), u = [-(a + ATRAS.dx), -(b + ATRAS.dy)];
        if (cerca(u)) out.push(u);
      }
      break;
    case "estoma": case "ostiolo": for (const e of m.estomas || []) out.push([-e.wx, -e.wy]); break;
    case "oclusiva": case "cloroplasto":
      for (const e of m.estomas || []) {
        const poro = 1.2 + 3.2 * e.abierto, cyo = -(11 / 2 + poro / 2) * 0.9;
        const [u, v] = regla === "oclusiva" ? [0, cyo - 2] : [(e.clo[0][0] - 0.5) * 15 * 1.3, cyo + (e.clo[0][1] - 0.5) * 11 * 0.6];
        const [a, b] = rot(u, v, e.ang);
        out.push(deMarco(m, e.x + a, e.y + b));
      }
      break;
    case "mesofilo": {                               // malla del interior de la hoja (mesofiloEn en celulas.js), µm del mundo
      const M = 34, i0 = Math.floor((-cx - radio) / M), i1 = Math.floor((-cx + radio) / M), j0 = Math.floor((-cy - radio) / M), j1 = Math.floor((-cy + radio) / M);
      for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) {
        const [x, y, h] = mesofiloEn(i, j), a = h * 6;
        out.push([-(x + Math.cos(a) * 11), -(y + Math.sin(a) * 11)]);
      }
      break;
    }
    case "diatomea": for (const c of celulas()) out.push([-c.x, -c.y]); break;
    case "rafe": case "estrias":
      for (const c of celulas()) {
        if (regla === "rafe" && !["navicula", "cymbella", "gomphonema"].includes(c.tipo)) continue;
        if (c.L < 16) continue;                      // muy chica: no se distingue
        const [u, v] = regla === "rafe" ? [c.L * 0.22, c.tipo === "cymbella" ? c.A * 0.12 : 0] : c.tipo === "centrica" ? [c.L * 0.36, 0] : [-c.L * 0.3, c.A * 0.18];
        const [a, b] = rot(u, v, c.giro);
        out.push([-(c.x + a), -(c.y + b)]);
      }
      break;
    case "restos": for (const c of m.celulas || []) if (c.tipo === "resto" && c.R > 3) out.push([-c.x, -c.y]); break;
    default: return candidatos2(regla, m, k, cx, cy, radio);   // laminillas de la fase 2 (charco, sangre, yogur, maguey)
  }
  return out;
}

// o: { m, datos, aum, fov, dx, dy (carro, µm), D (px CSS del campo), focoT, dof, estilo ("dibujo" | "realista" | "foto"),
//      capas (¿hay planos en este aumento?) } → { plano, items: [{ nombre, x, y }] } (x, y en px CSS dentro del campo)
export function senalesVisibles(o) {
  const { m, datos, aum, fov, dx, dy, D, estilo } = o;
  const plano = planoEnfocado(datos, o);
  if (!plano || !datos) return { plano, items: [] };
  const sc = D / fov, R = D / 2, cx = dx, cy = dy, radio = fov * 0.45;
  const items = [], usados = [];
  // burbujas en la vista (µm de imagen): lo que queda debajo de una no se señala (se ve su orilla, no la estructura)
  const burbujas = estilo === "foto" ? [] : (m.burbujas || []).filter((b) => Math.abs(-b.wx - cx) < fov && Math.abs(-b.wy - cy) < fov);
  const tapado = (u) => burbujas.some((b) => Math.hypot(u[0] + b.wx, u[1] + b.wy) < b.R * 1.12);
  for (const s of datos.senales || []) {
    if (items.length >= MAX * 2) break;            // de sobra: la colocación decide cuáles caben
    if (!s.aumentos.includes(aum)) continue;
    if (s.soloFoto && estilo !== "foto") continue;  // medida sobre la foto real de ese aumento: no vale en el dibujo
    if (s.plano && s.plano !== plano.id && !(s.soloFoto)) continue;
    const k = CAPA[plano.id] ?? 0;
    let cand;
    if (estilo === "foto") cand = s.donde.foto || (s.donde.regla ? null : s.donde.puntos);
    else cand = s.donde.puntos || candidatos(s.donde.regla, m, k, estilo, cx, cy, radio);
    if (!cand?.length) continue;
    let mejor = null, dm = Infinity;
    for (const c of cand) {
      const u = c.u || c, x = R + sc * (u[0] - dx), y = R + sc * (u[1] - dy);
      const d = Math.hypot(x - R, y - R);
      if (d > R * 0.8) continue;                     // dentro del círculo, lejos de la orilla
      if (c.tam !== undefined && c.tam * sc < 7) continue;   // burbuja demasiado chica para distinguirla
      if (c.tam === undefined && tapado(u)) continue;
      if (usados.some((p) => Math.hypot(p[0] - x, p[1] - y) < 10)) continue;   // otro rasgo ya señalado ahí mismo
      if (d < dm) { dm = d; mejor = [x, y]; }
    }
    if (!mejor) continue;
    usados.push(mejor);
    items.push({ nombre: s.nombre, x: mejor[0], y: mejor[1] });
  }
  return { plano, items };
}

// coloca hasta MAX etiquetas en el contenedor (encima del campo, mismo tamaño): ninguna se sale del círculo, se encima
// con otra, tapa un punto señalado o cae sobre un obstáculo (rectángulos en px del contenedor: controles encima del campo)
export function dibujarSenales(cont, { items, plano, aviso, obstaculos = [] }) {
  const D = cont.clientWidth, R = D / 2;
  cont.textContent = "";
  const NS = "http://www.w3.org/2000/svg", svg = document.createElementNS(NS, "svg");
  svg.setAttribute("class", "senales-lineas"); svg.setAttribute("viewBox", `0 0 ${D} ${D}`); svg.setAttribute("aria-hidden", "true");
  cont.appendChild(svg);
  const dentro = (r) => [[r.x, r.y], [r.x + r.w, r.y], [r.x, r.y + r.h], [r.x + r.w, r.y + r.h]].every(([x, y]) => Math.hypot(x - R, y - R) < R - 3);
  const choca = (a, b, m = 4) => a.x < b.x + b.w + m && b.x < a.x + a.w + m && a.y < b.y + b.h + m && b.y < a.y + a.h + m;
  const ocupados = obstaculos.slice();
  // cartel del plano enfocado (o qué hacer para que salgan): arriba, centrado, dentro del círculo
  const chip = document.createElement("p");
  chip.className = "senales-plano";
  const texto = aviso || (plano ? `En foco: ${plano.nombre.toLowerCase()}${plano.ve ? ` · ${plano.ve}` : ""}` : "");
  if (texto) {
    chip.textContent = texto;
    cont.appendChild(chip);
    let y = D * 0.1, w = chip.offsetWidth, h = chip.offsetHeight;
    for (; y < D * 0.2; y += 4) if (dentro({ x: R - w / 2, y, w, h })) break;
    if (!dentro({ x: R - w / 2, y, w, h }) && plano && !aviso) { chip.textContent = `En foco: ${plano.nombre.toLowerCase()}`; w = chip.offsetWidth; }
    chip.style.left = `${R - w / 2}px`; chip.style.top = `${y}px`;
    ocupados.push({ x: R - w / 2, y, w, h });
  }
  const puntos = items.map((it) => ({ x: it.x - 7, y: it.y - 7, w: 14, h: 14 }));
  let n = 0;
  for (const [i, it] of items.entries()) {
    if (n >= MAX) break;
    const el = document.createElement("span");
    el.className = "senal";
    el.textContent = it.nombre;
    cont.appendChild(el);
    const w = el.offsetWidth, h = el.offsetHeight;
    const lados = it.x > R ? [1, -1] : [-1, 1];      // primero hacia afuera del centro
    let pos = null;
    busca: for (const dy of [0, -24, 24, -48, 48, -72, 72]) for (const lado of lados) for (const sep of [22, 40]) {
      const r = { x: lado > 0 ? it.x + sep : it.x - sep - w, y: it.y + dy - h / 2, w, h };
      if (!dentro(r) || ocupados.some((o) => choca(r, o)) || puntos.some((p, j) => j !== i && choca(r, p, 2))) continue;
      pos = { ...r, lado };
      break busca;
    }
    if (!pos) { el.remove(); continue; }
    n++;
    el.style.left = `${pos.x}px`; el.style.top = `${pos.y}px`;
    ocupados.push(pos);
    const ax = pos.lado > 0 ? pos.x : pos.x + w, ay = pos.y + h / 2;
    for (const cls of ["halo", "linea"]) {   // línea fina con un halo claro (se lee sobre cualquier fondo)
      const l = document.createElementNS(NS, "path");
      l.setAttribute("class", cls);
      l.setAttribute("d", `M${it.x.toFixed(1)} ${it.y.toFixed(1)} L${(ax - pos.lado * 6).toFixed(1)} ${ay.toFixed(1)} L${ax.toFixed(1)} ${ay.toFixed(1)}`);
      svg.appendChild(l);
    }
    const p = document.createElementNS(NS, "circle");
    p.setAttribute("class", "punto"); p.setAttribute("cx", it.x.toFixed(1)); p.setAttribute("cy", it.y.toFixed(1)); p.setAttribute("r", "2.6");
    svg.appendChild(p);
  }
  return n;
}
