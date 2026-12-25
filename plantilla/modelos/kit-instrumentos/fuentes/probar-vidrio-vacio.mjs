// probar-vidrio-vacio.mjs — el vidrio se ve del mismo color delante de la mesa y delante del fondo vacío de la página. Si no, la orilla de la mesa parece
// un nivel de agua en una probeta vacía (25 dic, lo halló C). Con la página oscura, el vidrio no debe salir blanco.
// uso, con turno: node probar-vidrio-vacio.mjs     (puerto 8210)
import { arrancar } from "./probador.mjs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos"), A = await arrancar({ raiz: RAIZ, salida: tmpdir(), puerto: 8210 });
let mal = 0; const ok = (/** @type {boolean} */ si, /** @type {string} */ que) => { if (!si) mal++; console.log(`  ${si ? "ok " : "MAL"} ${que}`); };
try {
  await A.abrir("tlahcuilo/index.html", { ancho: 433, alto: 938 });
  // mitad izquierda, lienzo vacío; mitad derecha, una hoja del mismo color que la página. Un vidrio cruza las dos y se compara lo que llega al ojo
  const mide = (/** @type {string} */ fondo, /** @type {boolean} */ oscuro, /** @type {boolean} */ con) => A.evalua(`(async () => { const T = await import("three"), N = await import("/kit/npr.js"); document.body.dataset.tema = ${oscuro ? '"oscuro"' : '"claro"'};
    const r = new T.WebGLRenderer({ alpha: true, preserveDrawingBuffer: true }); r.setSize(200, 100, false); r.setClearColor(0, 0); const e = new T.Scene(), c = new T.OrthographicCamera(-2, 2, 1, -1, 0.1, 10); c.position.z = 5;
    const hoja = new T.Mesh(new T.PlaneGeometry(2, 2), new T.MeshBasicMaterial({ color: "${fondo}" })); hoja.position.set(1, 0, -1); e.add(hoja);
    for (const z of [0, 0.5]) { const m = N.materialNPR({ name: "vidrio_prueba", userData: { cv_tipo: "vidrio", cv_hex: "BFE3F5", cv_opacidad: 0.3 } }, { id: "prueba", bandas: true, facetado: false, grano: false, tinta: { value: new T.Color("#3A2716") }, vela: { value: new T.Vector2(1, 1) } }), v = new T.Mesh(new T.PlaneGeometry(3.6, 1.4), m); v.position.z = z; v.renderOrder = z; if (${con}) v.onBeforeRender = (a, _b, _c, _d, mat) => N.vidrioSobreVacio(mat, a); else { m.blendSrc = T.ZeroFactor; m.blendSrcAlpha = T.ZeroFactor; m.blendDstAlpha = T.OneFactor; } e.add(v); }
    const alfa = {}; for (const nombre of ["", "pantalla"]) { const t = new T.WebGLRenderTarget(200, 100), d = new Uint8Array(4); t.texture.name = nombre; r.setRenderTarget(t); r.clear(); r.render(e, c); r.readRenderTargetPixels(t, 50, 70, 1, 1, d); alfa[nombre || "captura"] = d[3]; t.dispose(); } r.setRenderTarget(null);
    r.render(e, c); const l = document.createElement("canvas"); l.width = 200; l.height = 100; const g = l.getContext("2d"); g.fillStyle = "${fondo}"; g.fillRect(0, 0, 200, 100); g.drawImage(r.domElement, 0, 0); r.dispose(); document.body.dataset.tema = "claro";
    return { alfa, vacio: [...g.getImageData(50, 30, 1, 1).data].slice(0, 3), mesa: [...g.getImageData(150, 30, 1, 1).data].slice(0, 3) }; })()`);
  const lejos = (/** @type {any} */ x) => Math.max(...x.vacio.map((/** @type {number} */ v, /** @type {number} */ i) => Math.abs(v - x.mesa[i])));
  const antes = await mide("#fafafa", false, false), claro = await mide("#fafafa", false, true), oscuro = await mide("#14161b", true, true), azul = await mide("#edf0f5", false, true);
  ok(lejos(antes) > 12, `la prueba ve la falla de antes ${JSON.stringify(antes)}`);
  ok(lejos(claro) <= 8, `con la página clara, el vidrio es igual sobre la mesa y sobre el vacío ${JSON.stringify(claro)}`);
  ok(lejos(azul) <= 18, `con la página gris azulada de la interfaz nueva, casi igual ${JSON.stringify(azul)}`);
  ok(claro.alfa.captura === 0 && claro.alfa.pantalla === 255, `una captura del fondo sigue sabiendo dónde está vacío; la de la tinta de deluxe sí se tiñe ${JSON.stringify(claro.alfa)}`);
  ok(Math.max(...oscuro.vacio) < 90, `con la página oscura, el vidrio no sale blanco ${JSON.stringify(oscuro)}`);
  ok(!A.consola.some((/** @type {string} */ x) => x.startsWith("ERROR")), "consola limpia");
} catch (e) { ok(false, "se cortó: " + /** @type {any} */ (e).message.slice(0, 300)); }
A.cerrar(); console.log(mal ? `${mal} MAL` : "TODO BIEN"); process.exit(mal ? 1 : 0);
