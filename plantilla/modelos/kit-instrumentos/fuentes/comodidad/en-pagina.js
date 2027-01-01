// Corre DENTRO de la página, solo en la prueba (revisar-comodidad.mjs lo mete). No es parte de ninguna pieza.
//   __mira      lo que se ve en cada cuadro desde que abre: así se nota lo que se asoma y se va
//   __comodo    lo que se lee ahora, el botón principal y el lector de esta pieza: el que ella presta (window.__comodidad) o el de aquí
(() => {
  if (window.__mira) return;
  const ve = (/** @type {Element} */ x) => { const r = x.getBoundingClientRect(); if (r.width < 4 || r.height < 4 || r.right < 1 || r.bottom < 1 || r.left > innerWidth - 1 || r.top > innerHeight - 1) return false;
    if (x.checkVisibility && !x.checkVisibility({ opacityProperty: true, visibilityProperty: true })) return false; let o = 1; for (let e = /** @type {Element | null} */ (x); e; e = e.parentElement) o *= +getComputedStyle(e).opacity; return o > 0.25; };
  /** a la vista de verdad: nada lo cubre en su centro */
  const libre = (/** @type {Element} */ x) => { const r = x.getBoundingClientRect(), q = document.elementFromPoint(Math.min(innerWidth - 1, Math.max(0, r.left + r.width / 2)), Math.min(innerHeight - 1, Math.max(0, r.top + r.height / 2))); return !q || q === x || x.contains(q) || q.contains(x); };
  const dice = (/** @type {Element} */ x) => (x.getAttribute("aria-label") || x.textContent || x.id || x.tagName).trim().replace(/\s+/g, " ").slice(0, 44);
  const M = /** @type {any} */ (window).__mira = { desde: 0, vistos: /** @type {Map<Element, any>} */ (new Map()), cuadros: 0, escenas: /** @type {[number, boolean][]} */ ([]),
    empieza() { M.vistos.clear(); M.escenas.length = 0; M.desde = performance.now(); M.cuadros = 0; },
    /** a qué hora del reloj salió el primer botón de la práctica */
    interfaz() { const L = [...M.vistos.values()].map((v) => v.a); return L.length ? Date.now() - performance.now() + Math.min(...L) : null; },
    /** botones que salieron solos y se fueron solos, sin que nadie tocara */
    asomados() { return [...M.vistos].filter(([x, v]) => v.n >= 2 && !(x.isConnected && ve(x))).map(([, v]) => ({ que: v.que, ms: Math.round(v.b - v.a) })); } };
  /** ¿se ve la escena, sin una pantalla de carga que la cubra? */
  const escena = () => { for (const x of document.elementsFromPoint(innerWidth / 2, innerHeight / 2)) { if (x.tagName === "CANVAS") return ve(x); if (x.tagName === "IMG" && ve(x)) return false; const c = getComputedStyle(x), a = /rgba\(.*,\s*([\d.]+)\)/.exec(c.backgroundColor); if (+c.opacity > 0.9 && (!a || +a[1] > 0.9)) return false; } return false; };
  const cuadro = () => { requestAnimationFrame(cuadro); if (!M.desde) return; const t = performance.now(); if (t - M.desde > 9000) return; M.cuadros++; if (M.cuadros % 3 === 1) M.escenas.push([Date.now(), escena()]);
    for (const x of document.querySelectorAll("button, [role=button], [role=tablist], input[type=range]")) { if (x.closest("#portada, #cargando, dialog") || !ve(x) || !libre(x)) continue; const v = M.vistos.get(x); if (v) { v.b = t; v.n++; } else M.vistos.set(x, { a: t, b: t, n: 1, que: dice(x) }); } };
  requestAnimationFrame(cuadro);

  const D = () => /** @type {any} */ (window).__demo, enLienzo = (/** @type {any} */ p) => { const q = p && p.x > 2 && p.y > 2 && p.x < innerWidth - 2 && p.y < innerHeight - 2 && document.elementFromPoint(p.x, p.y); return !!q && (q.tagName === "CANVAS" || !!q.querySelector("canvas")); };
  const numeros = (/** @type {any} */ E) => Object.fromEntries(Object.entries(E).filter(([, v]) => ["number", "boolean", "string"].includes(typeof v)));

  // ---- el microscopio de «ojos y manos»: todavía no presta su lector
  const VALE = /** @type {Record<string, string[]>} */ ({ macro: ["platina"], micro: ["micro"], revolver: ["rev"], carroX: ["carroX"], carroY: ["carroY"], diafragma: ["diafragma"], intensidad: ["intensidad"], interruptor: ["luz"], pinza: ["pinza"], laminilla: ["lam", "lamEn"] });
  const NOMBRE = /** @type {Record<string, string>} */ ({ macro: "tornillo grande", micro: "tornillo chico", revolver: "revólver", carroX: "perilla que mueve la laminilla a los lados", carroY: "perilla que mueve la laminilla al frente", diafragma: "palanca del diafragma", intensidad: "perilla de la luz", interruptor: "interruptor", pinza: "pinza", laminilla: "laminilla", imagen: "la imagen" });
  const microscopio = () => { const R = D().ojos(), E = D().E, lee = (/** @type {any} */ x) => (typeof x === "function" ? x() : x); return {
    nombre: NOMBRE, valores: VALE, toca: ["interruptor"],
    pasos: () => R.PASOS.map((/** @type {any} */ p) => p.id), acciones: () => R.PASOS.filter((/** @type {any} */ p) => p.pista).map((/** @type {any} */ p) => p.id), paso: () => R.paso(), usa: () => [R.PASOS.find((/** @type {any} */ p) => p.id === R.paso())?.pista].filter(Boolean),
    frase: () => lee(R.PASOS.find((/** @type {any} */ p) => p.id === R.paso()).texto),
    async irA(/** @type {string} */ id) {
      const k = R.PASOS.findIndex((/** @type {any} */ p) => p.id === id), O = D().objetos(), porOcular = /^enfocar/.test(id), lente = /** @type {Record<string, number>} */ ({ objetivo_10: 0, enfocar_10: 1, objetivo_40: 1, enfocar_40: 2 })[id] ?? (k <= 3 ? 1 : 0); if (E.modo === "ocular") await D().cerrarOcular();      // la segunda parte también: su lente puesta, y lo que se enfoca, por el ocular
      Object.assign(E, { luz: k > 1, intensidad: 0.85, diafragma: 0.5, carroX: 0.0006, carroY: 0, platina: porOcular ? 0 : -0.004, micro: -0.0003, pinza: 0, pinzaVuelve: false }); E.rev = E.revVis = lente;
      if (k <= 2) { O.reiniciar("caja"); E.laminilla = false; E.lam = 1; E.lamEn = "caja"; } else if (O.M.sostiene()) O.soltar(false);      // lo que traía en la mano, a su lugar: si no, nada más se deja tomar
      if (k > 2 && !E.laminilla) { O.aLaPlatina(); E.laminilla = true; E.lam = 0; } D().cambio(); R.irAPaso(k, 0); if (porOcular) await D().abrirOcular(); return 1;
    },
    controles: () => Object.fromEntries(Object.keys(VALE).map((c) => { const L = [0, 1].map((i) => D().pantallaControl(c, i)).filter(Boolean); const p = L.find((q) => enLienzo(q) && D().controlEn(q.x, q.y) === c); return [c, { ...(p || L[0] || { x: 0, y: 0 }), ve: E.modo === "normal" && !!p }]; })),
    estado: () => numeros(E), lleva: () => D().objetos().M.sostiene() || null, camara: () => D().cam().join(), quieta: () => !D().viajando() && E.modo !== "viaje",
    imagen: () => { const c = E.modo === "ocular" && [...document.querySelectorAll(".om-campo .campo, .om-campo canvas, #ocular .campo")].find(ve); if (!c) return null; const r = c.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, r: Math.min(r.width, r.height) / 2 }; }, mueveImagen: ["carroX", "carroY"],
    /** lo que señala dónde está la parte: la mano que enseña el gesto, o una señal de la interfaz */
    senal: () => !!R.P.demo || !!document.querySelector(".om-senal:not([data-fuera]), .om-trazos > g:not([data-fuera])"),
    rotulos: () => [...document.querySelectorAll(".om-rotulo:not([data-fuera]) > b")].filter(ve).map((x) => x.textContent), principal: () => { const b = document.querySelector(".om-decide.principal:not([data-fuera])"); return b && ve(b) ? b : null; },
    async libre() { if (E.modo === "ocular") await D().cerrarOcular(); await this.irA("objetivo"); R.modo("libre"); return 1; },
    tomar: () => ({ que: "laminilla", paso: "laminilla", ...D().pantallaDe([0.12, 0.022, 0.1692]) }),
  }; };

  // ---- las piezas del molde que nacen con la guía de lista (Guíame): lo que se mueve y sus pasos salen del contrato
  const guiame = (/** @type {any} */ P, /** @type {any} */ TM, /** @type {any} */ TL) => { const C = P.comodidad, K = Object.entries(C.controles || {}).filter(([, c]) => /** @type {any} */ (c).nodo), G = TM.G.G, lista = P.L.guiame, gesto = (/** @type {string} */ c) => (P.datos.gestos || []).find((/** @type {any} */ g) => g.control === c); return {
    nombre: Object.fromEntries(K.map(([k, c]) => [k, /** @type {any} */ (c).nombre?.toLowerCase()])), valores: Object.fromEntries(K.map(([k]) => [k, [k]])), toca: [],
    pasos: () => C.pasos.map((/** @type {any} */ p) => p.id), acciones: () => C.pasos.filter((/** @type {any} */ p) => p.tipo === "accion").map((/** @type {any} */ p) => p.id), paso: () => TM.pasoId(), usa: () => C.pasos.find((/** @type {any} */ p) => p.id === TM.pasoId())?.usa || [],
    frase: () => P.$("paso-texto")?.textContent || "",
    async irA(/** @type {string} */ id) { /** @type {any} */ (P.$("misterio"))?.close?.(); P.reiniciar(); TM.guiar(true); G.paso = lista.findIndex((/** @type {any} */ p) => p.id === id); P.cambio(true); return 1; },
    /** hacia dónde se jala para que crezca: al empezar casi todo está en su mínimo */
    controles: () => Object.fromEntries(K.map(([k, c]) => { const x = /** @type {any} */ (c), p = TL.vista.enPantalla(x.nodo, x.punto), g = gesto(k), s = g?.sentido || 1; return [k, { ...(p || { x: 0, y: 0 }), ve: !!g && enLienzo(p), va: g?.eje === "y" ? [0, -s] : [s, 0] }]; })),
    estado: () => numeros(P.E), lleva: () => null, camara: () => TL.camara.position.toArray().map((/** @type {number} */ v) => v.toFixed(5)).join(), quieta: () => !TL.moviendo, imagen: () => null,
    senal: () => [...document.querySelectorAll(".pz-marcas path, .pz-marcas circle, [data-senal]")].some(ve), rotulos: () => [], principal: () => null, tomar: () => null }; };

  // ---- las que nacen con la interfaz de «Ojos y manos» (kit/pieza/interfaz.js)
  const nueva = (/** @type {any} */ P) => { const I = P.motores.interfaz, q = (/** @type {string} */ s) => [...document.querySelectorAll(s)].filter(ve), G = guiame(P, P.motores.Tlamatini, P.motores.Tlahcuilo), pasoDe = () => P.comodidad.pasos.find((/** @type {any} */ p) => p.id === I.pasoId); return { ...G,
    paso: () => I.pasoId, usa: () => [pasoDe()?.usa || []].flat(), frase: () => q(".om-dicho, .om-texto:not(.om-aviso)").map((x) => x.textContent).filter(Boolean).join(". "), async irA(/** @type {string} */ id) { I.irA(id); return 1; }, async libre() { I.libre(); return 1; },
    senal: () => !!document.querySelector(".om-trazos > g:not([data-fuera])") || !!P.motores.oficio?.D?.visibles().length || !!q(".pz-gesto").length, rotulos: () => q(".om-rotulo:not([data-fuera]) > b").map((x) => x.textContent), principal: () => q(".om-decide.principal").find((b) => !b.closest("[data-fuera]")) || null }; };

  // ---- las piezas del molde: el motor ya lo sabe todo
  const molde = () => { const P = /** @type {any} */ (window).__pieza, TM = P.motores.Tlamatini, TL = P.motores.Tlahcuilo, pr = P.motores.propio, L = TM?.LISTA; if (!TL) return null; if (P.motores.interfaz && TM && P.comodidad) return nueva(P); if (!L) return TM?.G && P.comodidad ? guiame(P, TM, TL) : null; if (!TM.irA) return null; const G = /** @type {Record<string, any>} */ (Object.fromEntries((P.datos.guia || []).map((/** @type {any} */ g) => [g.id, g])));
    const cosas = pr?.base ? [...new Set((P.datos.guia || []).filter((/** @type {any} */ g) => g.lleva).map((/** @type {any} */ g) => g.lleva.que))] : [], centro = (/** @type {string} */ s) => { const e = document.querySelector(s); if (!e || !ve(e)) return null; const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }; return {
    nombre: Object.fromEntries((P.datos.variables || []).map((/** @type {any} */ v) => [v.id, v.nombre || v.id])), valores: Object.fromEntries(cosas.map((c) => [c, [`_${c}`]])), toca: [],
    pasos: () => L.map((/** @type {any} */ x) => x.id), acciones: () => Object.values(G).filter((g) => g.lleva).slice(0, 2).map((g) => g.id), paso: () => TM.id, usa: () => [G[TM.id]?.lleva?.que].filter(Boolean),
    frase: () => [P.$("titulo")?.textContent, P.$("texto")?.textContent].filter(Boolean).join(". "), async irA(/** @type {string} */ id) { TM.irA(id); for (let k = 0; k < 4 && TM.v.presenta; k++) { TM.sigue(); if (!TM.v.presenta && TM.id !== id) TM.irA(id); } return 1; },      // la presentación del instrumento va antes, una vez: aquí se mide el paso
    controles: () => Object.fromEntries(cosas.map((c) => { let p = null; try { const q = pr.px(pr.base(c, "mesa")); p = { x: q[0], y: q[1] - 14 }; } catch { /* esa cosa no vive en la mesa */ } return [c, { ...(p || { x: 0, y: 0 }), ve: !!p && p.x > 8 && p.y > 8 && p.x < innerWidth - 8 && p.y < innerHeight - 8 }]; })),
    estado: () => ({ ...numeros(P.E), ...Object.fromEntries(cosas.map((c) => [`_${c}`, [P.E.colgado === c, P.E.en_platillo === c, TL.TLA.nodos[pr.OBJ?.[c]?.nodo]?.position.toArray().map((/** @type {number} */ v) => v.toFixed(3))].join()])) }), lleva: () => P.motores.mano?.M?.sostiene?.() || (P.E.en_mano ? "algo" : null), camara: () => TL.camara.position.toArray().map((/** @type {number} */ v) => v.toFixed(5)).join(), quieta: () => !TL.moviendo, imagen: () => null,
    senal: () => [...document.querySelectorAll("#dibujo .toma, #dibujo .camino, #dibujo .meta, .pz-marcas path, .pz-marcas circle")].some(ve), rotulos: () => [], principal: () => { const b = P.$("sigue"); return b && ve(b) ? b : null; }, tomar: () => null, centro,
  }; };

  // ---- las demás: lo que presten a sus pruebas. Solo se sabe si algo cambió
  const otra = () => { const w = /** @type {any} */ (window), k = ["__balanza", "__estereo", "__mechero", "__separacion"].find((x) => w[x]?.pantallaControl), W = k && w[k]; if (!W) return null; const ids = /** @type {string[]} */ (w.__controles || []); return {
    nombre: {}, valores: {}, toca: [], pasos: () => ["libre"], acciones: () => ["libre"], paso: () => "libre", usa: () => [], frase: () => "", irA: async () => 1,
    controles: () => Object.fromEntries(ids.map((c) => { let p = null; try { p = W.pantallaControl(c); } catch { /* ese control no está puesto */ } return [c, { x: p?.x || 0, y: p?.y || 0, ve: enLienzo(p) }]; })),
    estado: () => numeros(typeof W.E === "object" ? W.E : {}), lleva: () => null, camara: () => "", quieta: () => true, imagen: () => null, senal: () => null, rotulos: () => [], principal: () => null, tomar: () => null }; };

  let L = /** @type {any} */ (null);
  /** @type {any} */ (window).__comodo = {
    get L() { const w = /** @type {any} */ (window); return L ||= w.__comodidad || (D()?.ojos?.()?.P ? microscopio() : w.__pieza ? molde() : otra()); },
    /** todo lo que se lee ahora, en renglones: sirve para notar si algo nuevo se dijo */
    leido() { const r = new Set(), w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); for (let q = w.nextNode(); q; q = w.nextNode()) { const t = q.data.trim().replace(/\s+/g, " "); if (t.length > 1 && q.parentElement && !q.parentElement.closest("script, style, noscript, dialog:not([open])") && ve(q.parentElement)) r.add(t); } return [...r]; },
    /** la escena de la pieza, con el THREE que la entiende. null: no es de 3D */
    async escena() { const w = /** @type {any} */ (window), d = D()?.tres?.(), t = w.__pieza?.motores?.Tlahcuilo; if (d?.escena) return { THREE: d.THREE, escena: d.escena, camara: d.camara }; if (!t?.escena) return null; try { return { THREE: await import(new URL("../microscopio-demo/vendor/three.module.min.js", location.href).href), escena: t.escena, camara: t.camara }; } catch { return null; } },
    /** mira, en cada cuadro, lo que se lleva; regresa dónde queda en la pantalla el lugar a donde va (choque.js) */
    async vigila(/** @type {string} */ nodo, /** @type {string} */ destino) { const q = await this.escena(); if (!q) return null; const o = q.escena.getObjectByName(nodo), d = q.escena.getObjectByName(destino); if (!o || !d) return null;
      const V = /** @type {any} */ (window).__choque(q.THREE, { escena: q.escena, objeto: o, destino: d, omite: (/** @type {any} */ x) => { for (; x; x = x.parent) if (/mano|guia|rayo|sombra|aro|senal/i.test(x.name || "")) return true; return false; } }); /** @type {any} */ (window).__vigila = V; const f = () => { if (/** @type {any} */ (window).__vigila !== V) return; V.cuadro(); requestAnimationFrame(f); }; f();
      const c = new q.THREE.Box3().setFromObject(d), p = c.getCenter(new q.THREE.Vector3()); p.y = c.max.y; p.project(q.camara); const l = [...document.querySelectorAll("canvas")].filter(ve).sort((a, b) => b.getBoundingClientRect().width - a.getBoundingClientRect().width)[0].getBoundingClientRect(); return { x: l.left + (p.x + 1) / 2 * l.width, y: l.top + (1 - p.y) / 2 * l.height }; },
    vigilado() { const V = /** @type {any} */ (window).__vigila; /** @type {any} */ (window).__vigila = null; return V?.r || null; },
    /** cuánta crema trae cada imagen grande que se ve al abrir: la portada y la de espera */
    async crema(/** @type {string[]} */ otras) { const r = [], U = new Set([...[...document.images].filter((x) => x.naturalWidth >= 120).map((x) => x.currentSrc || x.src), ...otras.map((x) => new URL(x, location.href).href)]); for (const u of U) { const i = new Image(); i.src = u; try { await i.decode(); } catch { continue; } const c = document.createElement("canvas"); c.width = 180; c.height = Math.round(180 * i.naturalHeight / i.naturalWidth); const g = /** @type {CanvasRenderingContext2D} */ (c.getContext("2d")); g.drawImage(i, 0, 0, c.width, c.height); /** @type {Uint8ClampedArray} */ let d; try { d = g.getImageData(0, 0, c.width, c.height).data; } catch { continue; }
      let n = 0, k = 0; for (let q = 0; q < d.length; q += 4) { if (d[q + 3] < 200) continue; n++; if ((Math.max(d[q], d[q + 1], d[q + 2]) + Math.min(d[q], d[q + 1], d[q + 2])) / 510 >= 0.8 && /** @type {any} */ (window).__esTierra(d[q], d[q + 1], d[q + 2])) k++; } if (n) r.push({ que: decodeURIComponent(u.split("/").pop() || "").split("?")[0], crema: k / n }); } return r; },
    botones: () => [...document.querySelectorAll("button, [role=button]")].filter((x) => ve(x) && libre(x)).map(dice),
  };
})();
