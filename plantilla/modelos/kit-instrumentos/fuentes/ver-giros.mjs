// Los giros del microscopio en movimiento, para mirarlos cuadro por cuadro: la mano en el tornillo grande y el piñón contra la cremallera (27 dic). Con turno.
//   FOTOS=carpeta · ANCHO=433 · MODO=mano|zurdo · FUENTE=1 (sin armar)
import { mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { arrancar } from "./probador.mjs";
const AQUI = dirname(fileURLToPath(import.meta.url)), FOTOS = resolve(process.env.FOTOS || "capturas-ojos"), MODO = process.env.MODO || "mano"; mkdirSync(FOTOS, { recursive: true });
const A = await arrancar({ raiz: resolve(AQUI, "../../../interactivos"), salida: FOTOS, puerto: 8461, gpu: true }), J = async (e) => JSON.parse(await A.evalua(`JSON.stringify(${e})`) ?? "null");
const hasta = async (e, ms = 8000) => { const t = Date.now(); while (Date.now() - t < ms) { if (await A.evalua(`!!(${e})`)) return true; await A.w(80); } return false; };
const foto = async (n) => { await A.evalua("new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => r(1))))"); await A.foto(`${MODO}-${n}.png`); };
try {
  await A.abrir(`microscopio-demo/index.html?captura=1&ojos=1&calidad=alta${process.env.FUENTE ? "&fuente" : ""}${MODO === "zurdo" ? "&zurdo=1" : ""}`, { ancho: 433, alto: 872, movil: true, dpr: 2, listo: "!!window.__demo?.ojos?.()?.P.activa" });
  await hasta("__demo.ojos().D.lista", 15000);
  await A.evalua("(() => { const D = __demo, O = D.objetos(); D.E.luz = true; O.aLaPlatina(); D.E.laminilla = true; D.E.lam = 0; D.E.rev = 0; D.cambio(); D.ojos().irAPaso(4); return 1; })()");
  await hasta("!__demo.viajando() && __demo.modo() !== 'viaje'"); await A.w(900);
  const p = await J("__demo.pantallaControl('macro')"), c = [p.x, p.y]; await A.puntero("abajo", ...c); await A.w(500);
  for (let k = 0; k < 9; k++) { await foto(`giro-${k}`); console.log(k, JSON.stringify(await J("({ paso: __demo.ojos().paso(), platina: +__demo.E.platina.toFixed(5), pinon: +__demo.tres().partes.micro_pinon.rotation.x.toFixed(3) })"))); for (let j = 0; j < 4; j++) { c[1] -= 3; await A.puntero("mover", ...c); await A.w(30); } }
  await A.puntero("arriba", ...c); await A.w(900);
  // el piñón queda detrás de los tornillos: se esconden, y otra cámara lo dibuja de lado en seis pasos de una sola hoja
  await A.evalua(`(() => { const D = __demo, { THREE, renderer, escena, partes } = D.tres(); D.ojos().D.esconder(); D.ojos().cuadro = () => false;
    const l = document.createElement("canvas"); l.width = 1200; l.height = 1600; l.id = "hoja-pinon"; l.style.cssText = "position:fixed;inset:0;width:433px;height:577px;z-index:99999;background:#fff"; document.body.append(l);
    const g = l.getContext("2d"), c = new THREE.PerspectiveCamera(24, 1, 0.002, 1), t = renderer.domElement; c.position.set(0.024, 0.078, -0.0715); c.aspect = t.width / t.height; c.lookAt(0, 0.075, -0.0772); c.updateProjectionMatrix(); c.updateMatrixWorld();
    for (const n of ["micro_tornillo_macro", "micro_tornillo_micro", "micro_brazo", "micro_guia_platina"]) if (partes[n]) partes[n].visible = false;
    window.__pinon = (k) => { const y0 = partes.micro_platina.position.y, x0 = partes.micro_pinon.rotation.x, sube = k * 0.0002; partes.micro_platina.position.y += sube; partes.micro_pinon.rotation.x += sube / 0.01 * Math.PI * 2; escena.updateMatrixWorld(true); renderer.setRenderTarget(null); renderer.render(escena, c);
      const w = t.width, h = w * 4 / 3; g.drawImage(t, 0, (t.height - h) / 2, w, h, (k % 3) * 400, Math.floor(k / 3) * 540, 396, 528); partes.micro_platina.position.y = y0; partes.micro_pinon.rotation.x = x0; }; for (let k = 0; k < 6; k++) window.__pinon(k); return 1; })()`);
  await foto("pinon");
} catch (e) { console.log("MAL", e.message); process.exitCode = 1; } finally { await A.cerrar?.(); }
process.exit(process.exitCode || 0);
