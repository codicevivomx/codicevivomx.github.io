// probar-muestras.mjs — cada laminilla del cajón, abierta en Dibujo, Realista y Foto con los cuatro objetivos, y su vidrio en 3D (D, 1 ene). Con turno, cerca de dos minutos:
//   CARRIL=D node turno.mjs "probar-muestras" "ANCHO=433 node plantilla/modelos/kit-instrumentos/fuentes/probar-muestras.mjs"
//   ANCHO=360|433|1920 · CALIDAD=ligera|alta|deluxe · SOLO=morada,hoja · QUE=textos (las frases de la pinza, el menú y los vidrios) · FUENTE=1 (sin armar) · FOTOS=carpeta
// Falla si el campo sale vacío, si dos casillas que deben ser distintas salen iguales, si el botón no dice lo que se ve, si el vidrio del 3D va sin muestra o con la etiqueta de otra, o si la página da un error.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { arrancar } from "./probador.mjs";
const AQUI = dirname(fileURLToPath(import.meta.url)), ANCHO = +(process.env.ANCHO || 433), ALTO = { 360: 740, 433: 872, 1920: 1080 }[ANCHO] || 872, PC = ANCHO >= 900, FOTOS = resolve(process.env.FOTOS || join(AQUI, "capturas-muestras")); mkdirSync(FOTOS, { recursive: true });
const A = await arrancar({ raiz: resolve(AQUI, "../../../interactivos"), salida: FOTOS, puerto: 8466, gpu: !process.env.SIN_GPU });
let mal = 0; const ok = (/** @type {any} */ b, /** @type {string} */ t, /** @type {any} */ d = "") => { if (!b) mal++; console.log(`${b ? "  ok " : "  MAL"} ${t}${d !== "" ? ` · ${typeof d === "string" ? d : JSON.stringify(d)}` : ""}`); return b; };
const J = (/** @type {string} */ e) => A.evalua(`JSON.stringify(${e})`).then((/** @type {string} */ s) => JSON.parse(s ?? "null")), hasta = async (/** @type {string} */ e, ms = 9000) => { const t = Date.now(); while (Date.now() - t < ms) { if (await A.evalua(`!!(${e})`).catch(() => false)) return true; await A.w(60); } return false; };
const llega = () => hasta("!__demo.viajando() && __demo.modo() !== 'viaje'"), foto = (/** @type {string} */ n) => A.foto(`muestras-${ANCHO}-${n}.png`), boton = () => A.evalua("document.getElementById('o-estilo-txt').textContent");
const AUM = [4, 10, 40, 100], FOV = [4500, 1800, 450, 180], MODOS = ["dibujo", "realista", "foto"];
/** espera a que el campo deje de cambiar y dice su color medio y cuánto varía */
const campo = async () => { let a = "", igual = 0; for (let k = 0; k < 40 && igual < 2; k++) { const b = await A.evalua("(() => { const c = document.createElement('canvas'); c.width = c.height = 48; c.getContext('2d').drawImage(document.getElementById('campo'), 0, 0, 48, 48); return c.toDataURL(); })()"); igual = b === a ? igual + 1 : 0; a = b; await A.w(110); }
  return Object.assign(await J("(() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'); g.drawImage(document.getElementById('campo'), 0, 0, 64, 64); const d = g.getImageData(20, 20, 24, 24).data, n = d.length / 4, m = [0, 0, 0]; for (let i = 0; i < d.length; i += 4) for (let q = 0; q < 3; q++) m[q] += d[i + q] / n; let v = 0; for (let i = 0; i < d.length; i += 4) v += Math.hypot(d[i] - m[0], d[i + 1] - m[1], d[i + 2] - m[2]) / n; return { m: m.map(Math.round), v: +v.toFixed(1) }; })()"), { cara: a }); };
try {
  await A.abrir(`microscopio-demo/index.html?captura=1&ojos=1&calidad=${process.env.CALIDAD || "alta"}${process.env.FUENTE ? "&fuente" : ""}`, { ancho: ANCHO, alto: ALTO, movil: !PC, dpr: PC ? 1 : 2, listo: "!!window.__demo?.ojos?.()?.P.activa" });
  await hasta("__demo.ojos().D.lista", 15000); await A.w(500); console.log(`— ${ANCHO}×${ALTO}`);
  const pone = (/** @type {number} */ k) => A.evalua(`(() => { const D = __demo, E = D.E; E.luz = true; D.objetos().aLaPlatina(); E.laminilla = true; E.lam = 0; E.pinza = 0; E.aceite = false; E.rev = E.revVis = 0; E.platina = -0.0001; E.micro = 0.0001; E.intensidad = 0.77; E.diafragma = 0.5; E.carroX = E.carroY = 0; D.cambio(); D.ojos().irAPaso(${k}); return 1; })()`);
  const ids = /** @type {string[]} */ ((await J("Object.keys(__demo.muestras())")).filter((/** @type {string} */ x) => !process.env.SOLO || process.env.SOLO.split(",").includes(x)));
  // las frases de la pinza: dicen cuál se arrastra, en los cuatro rumbos, sin salirse
  await pone(2); await llega(); await A.w(1800);      // la frase del paso ya quedó: al cambiar, borra el aviso
  for (const h of ["a la derecha", "a la izquierda", "hacia abajo", "hacia arriba"]) {
    await A.evalua(`(__demo.ojos().pinza(${JSON.stringify(h)}), 1)`); await A.w(900);
    const r = await J(`(() => { const e = [...document.querySelectorAll('.om-dicho, .om-texto')].filter((x) => /pinza/.test(x.textContent) && x.getClientRects().length), q = e.map((x) => { const g = document.createRange(); g.selectNodeContents(x); const b = g.getBoundingClientRect(); return [b.left, b.top, b.right, b.bottom].map(Math.round).concat(new Set([...g.getClientRects()].map((c) => Math.round(c.top / 8))).size); }); return { t: e.map((x) => x.textContent).join(" "), q, px: e[0] && getComputedStyle(e[0]).fontSize, corta: e.some((x) => x.scrollWidth > x.clientWidth + 1) }; })()`);
    ok(r.t.includes(`La pinza detiene la laminilla. Arrastra la pinza ${h}.`) && r.q.every((/** @type {number[]} */ c) => c[0] >= 0 && c[2] <= ANCHO && c[1] >= 0 && c[3] <= ALTO) && !r.corta, `pinza, ${h}: se lee completa y cabe`, r); if (h === "a la derecha") await foto("pinza"); }
  if (process.env.QUE !== "textos") {
  await A.evalua("(() => { const c = window.__hoja = document.createElement('canvas'); c.width = 150 * 12; c.height = 150 * " + ids.length + "; return 1; })()");
  const caras = /** @type {Map<string, string>} */ (new Map()), corto = Object.fromEntries(ids.map((m) => [m, /** @type {string[]} */ ([])])), menu = async (/** @type {string} */ sel) => { if (await A.evalua("__demo.modo()") === "ocular") { await A.evalua("(__demo.cerrarOcular(), 1)"); await hasta("__demo.modo() === 'normal'"); await llega(); await A.w(400); } await A.evalua("(document.querySelector('.om-esquina').click(), 1)"); await A.w(350); await A.evalua("(document.querySelector('.om-renglon[data-de=muestras]').click(), 1)"); await hasta("document.querySelector('.om-muestras')"); await A.w(450); if (sel) { await A.evalua(`(document.querySelector(${JSON.stringify(sel)}).click(), 1)`); await A.w(300); } };
  const cierra = () => A.evalua("(document.querySelectorAll('dialog[open]').forEach((d) => d.close()), 1)");
  for (const [j, modo] of MODOS.entries()) {      // el modo se elige donde lo elige el alumno: Menú → Muestras → Dibujo, Realista o Foto. Se queda al cambiar de laminilla
    await menu(`.om-muestras input[value=${modo}]`); await foto(`menu-${modo}`);
    const g = await J("[...document.querySelectorAll('.om-muestra')].map((b) => { const n = b.querySelector('b'), i = b.querySelector('img'); return { t: n.textContent, foto: i.naturalWidth > 0, corta: n.scrollWidth > n.clientWidth + 1, caja: (() => { const g = document.createRange(); g.selectNodeContents(n); const c = g.getBoundingClientRect(); return [c.left, c.top, c.right, c.bottom].map(Math.round); })() }; })");
    const choca = (/** @type {any} */ x) => g.some((/** @type {any} */ y) => y !== x && x.caja[0] < y.caja[2] && y.caja[0] < x.caja[2] && x.caja[1] < y.caja[3] && y.caja[1] < x.caja[3]);      // el nombre puede pasar un poco su tarjeta, no encimarse en otro
    ok(g.length === 10 && g.every((/** @type {any} */ x) => x.foto && !x.corta && !choca(x)), `menú Muestras en ${modo}: las diez, con su foto y su nombre completo`, g.filter((/** @type {any} */ x) => !x.foto || x.corta || choca(x))); await cierra(); await A.w(300);
    // el menú regresa a la mesa: hay que volver a mirar, o se mide una imagen vieja (pasó el 1 ene: 120 casillas iguales y todo en verde)
    await pone(5); await llega(); await A.evalua("(__demo.abrirOcular(), 1)"); ok(await hasta("__demo.modo() === 'ocular'"), `en ${modo}, otra vez en el ocular`); await A.w(500);
    for (const [fila, m] of ids.entries()) {
      await A.evalua(`(__demo.ponerMuestra("${m}"), 1)`); await hasta(`__demo.E.muestra === "${m}" && !!__demo.laminilla()`);
      const solo = await A.evalua(`import("./celulas.js").then((C) => !!C.MUESTRAS["${m}"].soloFoto)`);
      for (let k = 0; k < 4; k++) {
        await A.evalua(`(() => { const E = __demo.E; E.rev = E.revVis = ${k}; E.aceite = ${k === 3}; E.platina = 0; E.micro = 0; E.carroX = E.carroY = 0; __demo.cambio(); return 1; })()`);
        await A.w(260); const hay = solo || (modo === "foto" && await A.evalua(`import("./celulas.js").then((C) => !!C.fotoDe(C.MUESTRAS["${m}"], ${FOV[k]}))`)), c = await campo(), v = await A.evalua("__demo.vistaEstilo()"), b = await boton();
        const quiere = hay ? "foto" : modo === "foto" ? "realista" : modo; let bien = c.v > 0.4 && c.m.some((/** @type {number} */ x) => x > 20); if (v !== quiere || b.toLowerCase() !== quiere || await A.evalua("__demo.modo()") !== "ocular") bien = false;
        const yo = `${m} ${AUM[k]}× ${quiere}`, otra = caras.get(c.cara); caras.set(c.cara, yo); if (otra && otra !== yo) { bien = false; ok(false, `${yo} se ve idéntica a ${otra}`); }      // la misma laminilla sin foto puede repetir su Realista, nada más
        if (!bien) ok(false, `${m} · ${modo} a ${AUM[k]}×`, { m: c.m, v: c.v, ve: v, boton: b, quiere }); else corto[m].push(`${modo[0].toUpperCase()}${AUM[k]}:${c.v}`);
        await A.evalua(`(window.__hoja.getContext('2d').drawImage(document.getElementById('campo'), ${(j * 4 + k) * 150}, ${fila * 150}, 150, 150), 1)`);
      }
    }
  }
  for (const m of ids) ok(corto[m].length === 12, `${m}: se abre en Dibujo, Realista y Foto, con los cuatro objetivos`, corto[m].join(" "));
  writeFileSync(join(FOTOS, `muestras-${ANCHO}-hoja.webp`), Buffer.from((await A.evalua("window.__hoja.toDataURL('image/webp', .9)")).split(",")[1], "base64"));
  }
  // el vidrio en 3D: cada laminilla lleva su pedacito, de su color, y a lápiz su propio nombre; ninguna dice «lugol» si no lo lleva. Al volver a la cebolla, la etiqueta del modelo
  await A.evalua("(__demo.cerrarOcular(), 1)").catch(() => 0); await A.w(300); await pone(2); await llega();
  const VIDRIO = "(() => { const l = []; __demo.tres().partes.micro_laminilla.traverse((o) => { if (!o.isMesh || !o.userData.cvMuestra) return; let v = true; for (let p = o; p; p = p.parent) v &&= p.visible; if (!v) return; const L = o.userData.letreros; o.geometry.computeBoundingBox(); const b = o.geometry.boundingBox; l.push({ de: o.userData.cvMuestra, tapa: o.material.uniforms?.uOpacidad?.value, letra: /_etiqueta$/.test(o.material.name), dice: L ? Object.keys(L).find((k) => L[k] === o.geometry) : o.userData.cvMuestra, c: o.material.uniforms?.uColor ? '#' + o.material.uniforms.uColor.value.getHexString() : '', mm: ((s) => [(b.max.x - b.min.x) * s.x, (b.max.z - b.min.z) * s.z])(o.getWorldScale(new (__demo.tres().THREE.Vector3)())).map((x) => +(x * 1000).toFixed(1)), tri: (o.geometry.index?.count || 0) / 3 }); }); return l; })()";
  const colores = /** @type {Record<string, string>} */ ({});
  await A.evalua("(window.__vidrio = Object.assign(document.createElement('canvas'), { width: 1500, height: 1800 }), window.__vidrio.getContext('2d').fillRect(0, 0, 1500, 1800), 1)");
  const orden = [...ids, ...["cebolla", "mejilla"].filter((m) => ids.includes(m))], GOTAS = ["charco", "diatomeas"], CAPAS = ["sangre", "yogur"], mejilla = { tapa: 0 };
  for (const [n, m] of orden.entries()) {
    await A.evalua(`(__demo.ponerMuestra("${m}"), __demo.cambio(), 1)`); await A.w(700);
    const r = await J(VIDRIO), piel = r.filter((/** @type {any} */ x) => !x.letra), letra = r.filter((/** @type {any} */ x) => x.letra), otra = Object.entries(colores).find(([k, c]) => k !== m && piel[0] && c === piel[0].c);
    if (piel[0]) colores[m] = piel[0].c;
    ok(piel.length && !otra && letra.length === 1 && letra[0].dice === m && letra[0].mm[0] < 17 && letra[0].mm[1] < 20, `${m}: el vidrio trae su pedacito, de su color, y dice su nombre${n >= ids.length ? " (al volver a ella)" : ""}`, r);
    // lo untado, una capa delgada sin puntitos; lo que va en agua, una gota casi transparente del tamaño del cubreobjetos; la mejilla, la suya y sin cambios al volver
    const f = piel.map((/** @type {any} */ x) => x.mm.map(Math.round).join("×")).join(), t = piel[0]?.tapa; if (m === "mejilla") mejilla.tapa ||= t;
    ok(GOTAS.includes(m) ? f === "23×22" && t <= 0.12 : CAPAS.includes(m) ? f === "20×7" && t <= 0.35 : m === "mejilla" ? piel.length === 2 && f.startsWith("20×7") && t === mejilla.tapa : piel.length === 1 && f === "10×8", `${m}: ${GOTAS.includes(m) ? "gota casi transparente" : CAPAS.includes(m) ? "capa delgada" : m === "mejilla" ? "su capa con puntitos" : "pedacito de tejido"}`, { f, t });
    // de cerca y solo la laminilla, para mirarlas juntas
    await A.evalua(`(() => { const { THREE, renderer, escena, partes, SOL, uSolVista } = __demo.tres(), L = partes.micro_laminilla, e = renderer.domElement, k = e.width / e.height, h = [], c = new THREE.PerspectiveCamera(2 * Math.atan(.27 / k) * 180 / Math.PI, k, .005, 2), p = L.getWorldPosition(new THREE.Vector3()); c.position.set(p.x, p.y + .145, p.z + .05); c.lookAt(p.x, p.y, p.z); c.updateMatrixWorld(); uSolVista.value.copy(SOL).transformDirection(c.matrixWorldInverse);
      escena.traverse((o) => { if ((o.isMesh || o.isPoints || o.isSprite) && o.visible) { let d = false; for (let q = o; q; q = q.parent) d ||= q === L; if (!d) { o.visible = false; h.push(o); } } }); renderer.render(escena, c);
      const s = e.width * .38; window.__vidrio.getContext('2d').drawImage(e, 0, (e.height - s) / 2, e.width, s, ${(n % 2) * 750}, ${Math.floor(n / 2) * 290}, 740, 280); for (const o of h) o.visible = true; __demo.cambio(); return 1; })()`); }
  writeFileSync(join(FOTOS, `vidrios-${ANCHO}.png`), Buffer.from((await A.evalua("window.__vidrio.toDataURL()")).split(",")[1], "base64"));
  await A.evalua('(__demo.ponerMuestra("sangre"), __demo.cambio(), 1)').catch(() => 0); await A.w(700); await foto("vidrio-sangre");
  // lo que dice la guía de la interfaz anterior (ojos=0) de las diatomeas a 100×, en Foto: sin rafe, y cabe
  if (process.env.QUE === "textos" || !process.env.SOLO) {
    await A.abrir("microscopio-demo/index.html?captura=1&ojos=0&calidad=ligera", { ancho: ANCHO, alto: ALTO, movil: !PC, dpr: PC ? 1 : 2, listo: "!!window.__demo?.ponerMuestra" }); await A.w(800);
    await A.evalua("(() => { const D = __demo, E = D.E; E.luz = true; E.laminilla = true; D.ponerMuestra('diatomeas'); E.lam = 0; E.pinza = 0; E.aceite = true; E.rev = E.revVis = 3; E.platina = 0; E.micro = 0; E.intensidad = .77; E.diafragma = .5; E.carroX = E.carroY = 0; D.cambio(); D.abrirOcular(); return 1; })()"); await hasta("__demo.modo() === 'ocular'"); await A.w(900);
    for (let n = 0; n < 3 && await A.evalua("__demo.vistaEstilo()") !== "foto"; n++) { await A.evalua("(document.getElementById('o-estilo-txt').closest('button').click(), 1)"); await A.w(400); }
    await A.evalua("(__demo.cambio(), 1)"); await A.w(900);
    const d = await J("(() => { const l = [...document.querySelectorAll('body *')].filter((x) => /^¡Enfocado! Diatomeas/.test(x.textContent.trim()) && ![...x.children].some((c) => /¡Enfocado! Diatomeas/.test(c.textContent)) && x.checkVisibility()); return l.map((x) => { const g = document.createRange(); g.selectNodeContents(x); const c = g.getBoundingClientRect(), p = x.getBoundingClientRect(); return { t: x.textContent.trim(), caja: [c.left, c.top, c.right, c.bottom].map(Math.round), corta: x.scrollWidth > x.clientWidth + 1 || c.bottom > p.bottom + 2 }; }); })()");
    ok(d.length && d.every((/** @type {any} */ x) => !/rafe|ranura/.test(x.t) && !x.corta && x.caja[0] >= 0 && x.caja[2] <= ANCHO && x.caja[1] >= 0 && x.caja[3] <= ALTO), "diatomeas a 100× en Foto: la guía ya no nombra el rafe y cabe", d); await foto("diatomeas-100");
  }
  const e = await J("window.__errores || []"); ok(!e.length && !A.consola.length, "sin errores en la página", [...e, ...A.consola].slice(0, 6));
} catch (err) { mal++; console.log("  MAL se cortó:", /** @type {any} */ (err).message); }
console.log(mal ? `${mal} MAL` : "TODO BIEN"); A.cerrar(); process.exit(mal ? 1 : 0);
