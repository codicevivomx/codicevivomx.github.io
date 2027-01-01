// probar-cuadro-vacio.mjs — ningún cuadro sale vacío cuando baja la calidad sola ni cuando cambia el tamaño de la pantalla.
//   node turno.mjs "probar-cuadro-vacio" "node probar-cuadro-vacio.mjs [raiz plantilla/interactivos] [salida] [pieza,…]"     (Chrome; puerto 8077)
//   VER=1: solo cuenta y no falla (para comparar con una versión anterior)
//
// Cómo se cuentan: vigia-cuadros.mjs. El molde lo revisa aparte, en molde-pruebas.mjs.
import { arrancar } from "./probador.mjs";
import { VIGIA } from "./vigia-cuadros.mjs";
import { existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const AQUI = dirname(fileURLToPath(import.meta.url));
// GitHub (suites-cambiadas.mjs) da primero la carpeta de las capturas: si ahí no hay piezas, eso es. Antes la abría como raíz y las diez salían en rojo sin haberse visto
const args = process.argv.slice(2), conPiezas = !!args[0] && existsSync(join(args[0], "kit", "calidad.js")); if (!conPiezas) args.unshift("");
const RAIZ = args[0] || join(AQUI, "..", "..", "..", "interactivos"), SALIDA = args[1] || join(tmpdir(), "probar-cuadro-vacio");
const PIEZAS = (args[2] || "dinamometro,estereoscopio,mechero,microscopio-demo,ph,prensa-jeringas,probeta,separacion,termometro,balanza").split(",");
const VER = !!process.env.VER;
let mal = 0;
const ok = (/** @type {any} */ c, /** @type {string} */ t) => { console.log(c ? "  ok " : VER ? "  ver" : "  MAL", t); if (!c && !VER) mal++; };

const A = await arrancar({ raiz: RAIZ, salida: SALIDA, puerto: 8077 });
await A.cdp("Page.addScriptToEvaluateOnNewDocument", { source: VIGIA });
const leer = async () => JSON.parse(await A.evalua("JSON.stringify({ ...__vigia, lienzo: 0, nivel: __calidad.nivel, paso: __calidad.nivel + __calidad.escala })"));
try {
  for (const p of PIEZAS) {
    console.log(`== ${p}`);
    try {
      await A.abrir(`${p}/index.html?captura=1`, { ancho: 412, alto: 860, listo: "!!window.__calidad && !!document.querySelector('canvas')" });
      let hay = false; for (let k = 0; k < 80 && !hay; k++) { hay = await A.evalua("__vigia.empezar()").catch(() => false); if (!hay) await A.w(500); }      // la pieza se muestra cuando ya cargó
      await A.w(1500);
      await A.evalua("__calidad.forzada = false, __calidad.poner('alta', 'prueba'), 1"); await A.w(600);
      if (!await A.evalua("__vigia.empezar()")) { ok(false, `no encontré su lienzo 3D: ${await A.evalua("__vigia.lista()")} | ${A.consola.slice(-3).join(" | ")}`); continue; }
      const niveles = [];
      for (let k = 0; k < 6 && (await leer()).nivel !== "ligera"; k++) { const de = (await leer()).paso; await A.evalua("__vigia.lento()"); for (let t = 0; t < 20 && (await leer()).paso === de; t++) await A.w(200); await A.w(400); niveles.push((await leer()).paso); }
      let r = await leer();
      ok(/^ligera/.test(niveles.at(-1) || "") && r.cambios > 0, `la calidad baja sola: ${niveles.join(" → ")}`);
      ok(r.vacios === 0, `al bajar la calidad, cuadros vacíos: ${r.vacios} (${r.cambios} cambios de tamaño)`);
      await A.evalua("__vigia.empezar()");
      for (const alto of [800, 860]) { await A.cdp("Emulation.setDeviceMetricsOverride", { width: 412, height: alto, deviceScaleFactor: 2, mobile: true }); await A.w(700); }
      r = await leer();
      console.log(r.vacios ? `  aviso al esconderse la barra del navegador, cuadros vacíos: ${r.vacios} (lo arregla cada pieza)` : "  ok  al esconderse la barra del navegador, ningún cuadro vacío");
    } catch (err) { ok(false, `${p}: ${/** @type {any} */ (err).message}`); }
  }
} finally { await A.cerrar?.(); }
console.log(mal ? `\n${mal} MAL` : "\nTODO BIEN"); process.exit(mal ? 1 : 0);
