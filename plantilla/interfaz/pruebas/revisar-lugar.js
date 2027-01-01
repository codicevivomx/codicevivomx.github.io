// Prueba automática del lugar de los botones. Corre dentro de la página, en cada paso, en 360, 433, PC y proyector.
// Uso: revisaLugar({ protegidas: [{ left, right, top, bottom, que: "el nivel del agua" }], e: 1 }). En proyector, e: 1.65. Regresa { botones, mal }: pasa si «mal» está vacío.
// No ve las cajas hechas con ::before: una tarjeta tiene que ser un elemento de verdad.
// Interfaz única («Ojos y manos», kit/ojos-y-manos.js): si la página la trae, también falla si algo entra en la zona de las manos («manos») o si la
// frase del paso pasa de dos renglones en celular («renglones»). La zona sale del tamaño de la pantalla; solo entra lo que lleva data-manos.
// Cada paso declara lo que hay que mirar:  "mira_bien": ["escala", "nivel"]  y la pieza dice en qué cajas de la pantalla está eso.
window.revisaLugar = ({ protegidas = [], e = 1, raiz = document, regresar = true, textos = "#dice h1, #dice p, .p-texto h1, .p-texto p, #pasos, .ficha" } = {}) => {
  const seRecorre = (h) => !!h && (h.dataset.cual === "ajustes" || h.scrollHeight > h.clientHeight + 1);
  const W = innerWidth, H = innerHeight, mal = [], ve = (x) => { const r = x.getBoundingClientRect(), s = getComputedStyle(x); if (r.width < 2 || r.height < 2 || s.visibility === "hidden" || s.display === "none" || r.right < 1 || r.bottom < 1 || r.left > W - 1 || r.top > H - 1) return null; for (let q = x; q instanceof Element; q = q.parentElement) if (+getComputedStyle(q).opacity < 0.1) return null; return r; };
  const cruza = (a, b, m = 0) => a.left < b.right + m && b.left < a.right + m && a.top < b.bottom + m && b.top < a.bottom + m, nombre = (x) => (x.getAttribute("aria-label") || x.textContent || x.id || x.tagName).trim().replace(/\s+/g, " ").slice(0, 34);
  const arriba = (x, r) => { const q = document.elementFromPoint(Math.min(W - 1, Math.max(0, r.left + r.width / 2)), Math.min(H - 1, Math.max(0, r.top + r.height / 2))); return !q || q === x || x.contains(q) || q.contains(x); };
  const B = [...raiz.querySelectorAll("button, a[href], summary, [role=button], input[type=range]")].filter((x) => !x.matches(".agarre, .pz-zona") && !x.disabled).map((x) => ({ x, r: ve(x) })).filter((b) => b.r && arriba(b.x, b.r));
  // en la interfaz única, la hoja entera es de vidrio y la frase del paso va sin tarjeta
  const vidrio = (x) => x.matches(".sobre, .principal") || !!x.closest(".sobre, .superficie, .om-v, .om-hoja, .om-frase") || getComputedStyle(x).backdropFilter !== "none";
  for (const { x, r } of B) {
    // los créditos de Muestras son un renglón de letra al pie: 44 px de verdad, el mínimo de la casa, y no 48 por la escala. Las cuatro flechas son de 44, como las aprobó Gato
    if (Math.min(r.width, r.height) < (x.matches(".om-creditos") ? 44 : (x.closest("[data-flechas]") ? 44 : 48) * e) - 0.5) mal.push(["chico", `${nombre(x)}: ${Math.round(r.width)}×${Math.round(r.height)}`]);
    // los renglones del menú van de orilla a orilla de su hoja, y lo que se recorre (Ajustes, o una hoja que no cabe) sigue abajo: ahí solo cuentan los lados
    if (!x.matches(".om-renglon, .om-creditos") && (r.left < 8 * e - 0.5 || W - r.right < 8 * e - 0.5 || (H - r.bottom < 12 * e - 0.5 && !seRecorre(x.closest(".om-hoja"))))) mal.push(["orilla", nombre(x)]);
    if (!vidrio(x)) mal.push(["sin vidrio", nombre(x)]);
    for (const p of protegidas) if (cruza(r, p)) mal.push(["tapa", `«${nombre(x)}» tapa ${p.que}`]);
    for (const q of raiz.querySelectorAll(".om-cerca")) { const c = ve(q); if (c && cruza(r, c)) mal.push(["tapa", `el círculo «de cerca» y «${nombre(x)}» se enciman`]); }
  }
  for (let i = 0; i < B.length; i++) for (let k = i + 1; k < B.length; k++) if (!B[i].x.contains(B[k].x) && !B[k].x.contains(B[i].x) && !(B[i].x.parentElement === B[k].x.parentElement && B[i].x.parentElement.matches(".grupo, [role=group], .vistas, .nivel-sel")) && cruza(B[i].r, B[k].r, 8 * e - 0.6)) mal.push(["juntos", `${nombre(B[i].x)} y ${nombre(B[k].x)}`]);
  for (const x of raiz.querySelectorAll(textos)) { const r = ve(x); if (r) for (const p of protegidas) if (cruza(r, p)) mal.push(["tapa", `el texto «${nombre(x)}» tapa ${p.que}`]); }
  // las líneas y los ayudantes dibujados en SVG también se revisan, punto por punto
  for (const l of raiz.querySelectorAll("path.mira, .p-lineas path, path.camino, path.toma")) { const m = l.getScreenCTM(); if (!m || getComputedStyle(l).visibility === "hidden") continue; const n = l.getTotalLength(); for (const p of protegidas) for (let d = 0; d <= n; d += 4) { const q = l.getPointAtLength(d).matrixTransform(m); if (q.x > p.left && q.x < p.right && q.y > p.top && q.y < p.bottom) { mal.push(["tapa", `una línea cruza ${p.que}`]); break; } } }
  if (B.filter((b) => b.x.matches(".principal")).length > 1) mal.push(["dos azules", ""]);
  const unica = raiz.querySelector("[data-om]");
  if (unica) {
    // celular: del 40 % del alto a los últimos 84 px. PC y proyector: la mitad de abajo, a la derecha de la columna que se lee
    const zona = W < 900 ? { left: 0, right: W, top: H * 0.4, bottom: H - 84 } : { left: W * 0.4, right: W, top: H / 2, bottom: H };
    const libre = (x) => !!x.closest("[data-manos], dialog, [role=dialog], .agarre, svg, script, style"), toca = (x, r) => { if (r && !libre(x) && cruza(r, zona, -1)) mal.push(["manos", `«${nombre(x)}» entra en la zona de las manos`]); };
    for (const x of raiz.querySelectorAll("button, a[href], summary, input, select, .om-v, .om-largo, .sobre, .superficie, .aviso")) toca(x, ve(x));
    const w = document.createTreeWalker(raiz === document ? document.body : raiz, NodeFilter.SHOW_TEXT), t = document.createRange();
    for (let q = w.nextNode(); q; q = w.nextNode()) if (q.data.trim() && ve(q.parentElement)) { t.selectNodeContents(q); const r = t.getBoundingClientRect(), L = q.parentElement.closest(".om-largo")?.getBoundingClientRect(); toca(q.parentElement, L ? { left: r.left, right: r.right, top: Math.max(r.top, L.top), bottom: Math.min(r.bottom, L.bottom) } : r); }
    if (W < 600) for (const x of unica.querySelectorAll("[data-om-frase]")) { if (!ve(x)) continue; t.selectNodeContents(x); const n = new Set([...t.getClientRects()].map((c) => Math.round(c.top))).size; if (n > 2) mal.push(["renglones", `«${nombre(x)}» ocupa ${n}`]); }
  }
  if (regresar && !unica?.querySelector("dialog:modal") && !B.some((b) => (unica ? /^(menú|regresar)$/i : /regresar|volver|salir|atrás|laboratorio/i).test(nombre(b.x)) && b.r.top < H * 0.2 && b.r.left < W * 0.3)) mal.push(["sin regresar", "arriba a la izquierda"]);
  return { botones: B.length, mal: [...new Map(mal.map((m) => [m.join(), m])).values()] };
};
