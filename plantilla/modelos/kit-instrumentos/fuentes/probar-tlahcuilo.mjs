// probar-tlahcuilo.mjs — Tlahcuilo etapa 1 (docs/tlahcuilo.md §3–§7): los niveles cambian lo que se VE, nunca lo que se HACE.
//   node turno.mjs "probar-tlahcuilo" "node probar-tlahcuilo.mjs"        (Node ≥ 22, Chrome; puerto 8043; siempre con el semáforo)
//   node probar-tlahcuilo.mjs [raiz plantilla/interactivos] [carpeta de capturas]
//
// Con el microscopio (la pieza de estreno), en 390 × 844:
//   1  manifiesto: revisar-manifiesto.mjs en verde (pivotes y padres del esqueleto contra los paquetes)
//   2  arranque: entra ligera; el paquete trae los nodos del esqueleto (los que faltan, declarados); pesos y triángulos
//   3  cambio de nivel con la práctica a medias: el estado (E, pose del esqueleto, cámara, paso de la guía) queda idéntico
//   4  la transición dura lo suyo, deja un solo nivel a la vista y con «reducir movimiento» es instantánea
//   5  a medio gesto: subir espera a que el dedo se levante, bajar no espera; el gesto termina igual que sin cambio
//   6  subida sola: con el aparato en alta, arranca en ligera y sube sin tocar nada
//   7  calidad automática: al bajar por lentitud se recuerda el techo y el estado no cambia
//   8  contexto gráfico perdido: vuelve en ligera, con el mismo estado, y suelta alta
//   9  selector visible: Auto · Ligera · Alta
//  10  la tinta es un parámetro: una sola línea en el código y T.tinta() la cambia en vivo
//
// Nodos que faltan: mientras el paquete sea «provisional» en el manifiesto es AVISO; en cuanto deje de serlo (el paquete
// de C), un nodo faltante es MAL. Lo mismo los topes con «pendiente».
import { arrancar } from "./probador.mjs";
import { spawnSync } from "node:child_process";
import { readdirSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const AQUI = dirname(fileURLToPath(import.meta.url));
const RAIZ = process.argv[2] || join(AQUI, "..", "..", "..", "interactivos"), SALIDA = process.argv[3] || join(tmpdir(), "carril-A", "tlahcuilo");
const PIEZA = "microscopio-demo", PUERTO = +(process.env.PUERTO || 8043), ANCHO = 390, ALTO = 844;
const M = JSON.parse(readFileSync(join(RAIZ, PIEZA, "niveles.json"), "utf8"));
let mal = 0, avisos = 0;
const ok = (c, t) => { console.log(c ? "  ok " : "  MAL", t); if (!c) mal++; return !!c; };
const aviso = (t) => { console.log("  AVISO", t); avisos++; };

// ---------------------------------------------------------------- 1 · el manifiesto
console.log("== 1 · manifiesto");
{
  const r = spawnSync(process.execPath, [join(AQUI, "revisar-manifiesto.mjs")], { encoding: "utf8" });
  ok(r.status === 0, "revisar-manifiesto.mjs: " + ((r.stdout || "").trim().split(/\r?\n/).pop() || r.stderr));
}

// ---------------------------------------------------------------- lo que corre dentro de la página
// más oscuro que esto sobre el metal no es una banda de cromo (la más oscura del modelo es 0.09 lineal: 23 de 255)
const UMBRAL_FANTASMA = 10;
const EN_PAGINA = `(() => {
  const UMBRAL = ${UMBRAL_FANTASMA};
  const T = () => window.__tlahcuilo, D = () => window.__demo, r5 = (v) => +v.toFixed(5);
  window.__tla = {
    // el estado de la práctica: lo que el alumno hizo (E), la pose de cada nodo del esqueleto, la cámara y la guía
    estado() {
      const E = {}; for (const k in D().E) { const v = D().E[k]; E[k] = typeof v === "number" ? r5(v) : v; }
      const n = {}; for (const k in T().nodos) { const o = T().nodos[k]; n[k] = [...o.position.toArray(), ...o.quaternion.toArray()].map(r5).concat(o.visible ? 1 : 0); }
      return JSON.stringify({ E, n, cam: D().cam(), paso: D().paso(), modo: D().modo() });
    },
    nivel() { const t = T(); return JSON.stringify({ nivel: t.nivel, cambiando: t.cambiando, vestidos: Object.keys(t.vestidos), eleccion: t.eleccion, meta: t.meta(), techo: t.techo(), historia: t.historia }); },
    paquete(nivel) {
      const V = T().vestidos[nivel]; if (!V) return "null";
      let tri = 0; for (const o of V.mallas) { const g = o.userData.cvGeoOriginal || o.geometry; tri += (g.index ? g.index.count : g.attributes.position.count) / 3; }
      const kb = (T().historia.find((h) => h.que === "bajó" && h.nivel === nivel) || {}).kb;
      return JSON.stringify({ faltan: V.faltan, sinDeclarar: V.faltanSinDeclarar, difieren: V.difieren, sobran: V.sobran, mallas: V.mallas.length, tri: Math.round(tri), kb, juntas: V.juntas });
    },
    // Tinta fantasma: pixeles casi negros sobre el metal que no son contorno ni grabado (los óvalos del 21 dic: el brillo
    // dibujado del metal viejo, con su anillo oscuro). Mira el revólver y los objetivos desde 16 lados, sin contornos ni
    // grabados, y cuenta los pixeles de metal (máscara aparte, con las mismas mallas) que salen más oscuros que la banda
    // más oscura del cromo.
    fantasma() {
      const { THREE, renderer, escena, SOL, uSolVista } = D().tres(), t = T(), N = 256;
      const rt = new THREE.WebGLRenderTarget(N, N), cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.01, 50);
      const caja = new THREE.Box3().setFromObject(t.nodos.micro_revolver), c = caja.getCenter(new THREE.Vector3()), r = caja.getSize(new THREE.Vector3()).length() * 0.55;
      cam.left = cam.bottom = -r; cam.right = cam.top = r; cam.updateProjectionMatrix();
      const mallas = []; escena.traverseVisible((o) => { if (o.isMesh) mallas.push(o); });
      const esMetal = (o) => !!o.geometry.attributes.aSombra || (o.material.uniforms?.uMetal?.value > 0.5);
      // solo cuenta el metal que cuelga del revólver (él y los objetivos): el cromo de otras piezas, visto desde abajo y en
      // sombra, sí llega a casi negro en su banda más oscura (una media luna en el condensador) y eso no es tinta fantasma
      const delRevolver = (o) => { for (let p = o; p; p = p.parent) if (p === t.nodos.micro_revolver) return true; return false; };
      const fuera = mallas.filter((o) => o.userData.cvContorno || o.userData.cvContornoJunto || (!o.geometry.attributes.aSombra && !o.material.uniforms?.uMetal));     // contornos, grabados, vidrios y luces (las juntas llevan el metal en aSombra.w: se quedan)
      const negro = new THREE.MeshBasicMaterial({ color: 0 }), blanco = new THREE.MeshBasicMaterial({ color: 0xffffff });
      const mezcla = new THREE.ShaderMaterial({ vertexShader: "attribute vec4 aSombra; varying float m; void main() { m = aSombra.w; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }", fragmentShader: "varying float m; void main() { gl_FragColor = vec4(vec3(step(0.5, m)), 1.0); }" });
      const lee = () => { const b = new Uint8Array(N * N * 4); renderer.readRenderTargetPixels(rt, 0, 0, N, N, b); return b; };
      const antesRT = renderer.getRenderTarget(), fondo = renderer.getClearColor(new THREE.Color()).clone(), alfa = renderer.getClearAlpha(), sol = uSolVista.value.clone();
      let metal = 0, oscuros = 0, peor = 0, peorVista = "";
      for (const o of fuera) o.visible = false;
      const pintan = mallas.filter((o) => !fuera.includes(o));
      try {
        for (let k = 0; k < 16; k++) {
          const az = (k % 8) * Math.PI / 4, el = k < 8 ? 0.15 : -0.45, d = new THREE.Vector3(Math.cos(az) * Math.cos(el), Math.sin(el), Math.sin(az) * Math.cos(el));
          cam.position.copy(c).addScaledVector(d, 5); cam.up.set(0, 1, 0); cam.lookAt(c); cam.updateMatrixWorld(true);
          uSolVista.value.copy(SOL).transformDirection(cam.matrixWorldInverse);
          renderer.setRenderTarget(rt); renderer.setClearColor(0x808080, 1); renderer.clear(); renderer.render(escena, cam);
          const color = lee();
          const mats = pintan.map((o) => o.material);
          for (const o of pintan) o.material = !delRevolver(o) ? negro : o.geometry.attributes.aSombra ? mezcla : esMetal(o) ? blanco : negro;
          renderer.setClearColor(0, 1); renderer.clear(); renderer.render(escena, cam);
          pintan.forEach((o, i) => { o.material = mats[i]; });
          const mask = lee(); let aqui = 0;
          // la máscara se pinta con otro material y su orilla puede caer un pixel distinta de la del color (ahí asoma la platina
          // negra): solo cuentan los pixeles de metal con sus cuatro vecinos también de metal
          const dentro = (i) => { const x = (i >> 2) % N, y = ((i >> 2) / N) | 0; return x > 0 && x < N - 1 && y > 0 && y < N - 1 && mask[i - 4] > 200 && mask[i + 4] > 200 && mask[i - N * 4] > 200 && mask[i + N * 4] > 200; };
          for (let i = 0; i < N * N * 4; i += 4) if (mask[i] > 200 && dentro(i)) { metal++; if (color[i] < UMBRAL && color[i + 1] < UMBRAL && color[i + 2] < UMBRAL) aqui++; }
          oscuros += aqui; if (aqui > peor) { peor = aqui; peorVista = "giro " + (k % 8) * 45 + "°, " + (k < 8 ? "de frente" : "desde abajo"); }
        }
      } finally {
        for (const o of fuera) o.visible = true;
        renderer.setRenderTarget(antesRT); renderer.setClearColor(fondo, alfa); uSolVista.value.copy(sol);
        rt.dispose(); negro.dispose(); blanco.dispose(); mezcla.dispose();
      }
      return JSON.stringify({ metal, oscuros, peor, peorVista });
    },
    // deluxe: cascos de contorno a la vista, pixeles en el color de la tinta tras dibujar, y fuerza del cono de luz
    deluxe() {
      const { renderer, escena, camara } = D().tres(), t = T();
      let cascos = 0; escena.traverseVisible((o) => { if (o.isMesh && (o.userData.cvContornoJunto || (o.userData.cvContorno && o.material.uniforms?.uColor?.value === t.vestidos[t.nivel]?.perfil.tinta.value))) cascos++; });
      t.dibujar(escena, camara);
      const c = document.createElement("canvas"), el = renderer.domElement; c.width = el.width >> 1; c.height = el.height >> 1;
      const g = c.getContext("2d", { willReadFrequently: true }); g.drawImage(el, 0, 0, c.width, c.height);
      const px = g.getImageData(0, 0, c.width, c.height).data, h = t.tinta(), R = parseInt(h.slice(1, 3), 16), G = parseInt(h.slice(3, 5), 16), B = parseInt(h.slice(5, 7), 16);
      let tinta = 0; for (let i = 0; i < px.length; i += 4) if (px[i + 3] > 200 && Math.abs(px[i] - R) < 14 && Math.abs(px[i + 1] - G) < 14 && Math.abs(px[i + 2] - B) < 14) tinta++;
      return JSON.stringify({ cascos, tinta, total: px.length / 4, cono: +(t.vestidos.deluxe?.cono?.material.uniforms.uFuerza.value || 0).toFixed(2) });
    },
    // Rótulos: todo texto, escala o marca del paquete (materiales «plano») que la página tiene a la vista debe verse desde
    // afuera. Por cada malla: se busca desde dónde se mira (su normal, o un eje, con 4 mm libres enfrente según un rayo
    // contra lo pintado), se dibuja ahí su silueta (máscara, por las dos caras y sin profundidad) y luego la página tal
    // cual; pasa si en la silueta aparece su color. Falla si el pintor la pierde: cara volteada, tapada o escondida.
    rotulos() {
      const { THREE, renderer, escena, SOL, uSolVista } = D().tres(), t = T(), V = t.vestidos[t.nivel], N = 384, LIBRE = 0.004;
      const rt = new THREE.WebGLRenderTarget(N, N), cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.0002, 1);
      const lee = () => { const b = new Uint8Array(N * N * 4); renderer.readRenderTargetPixels(rt, 0, 0, N, N, b); return b; };
      const aLaVista = (o) => { for (let p = o; p; p = p.parent) if (!p.visible) return false; return true; };
      const planos = V.mallas.filter((o) => o.material.userData.tipo === "plano" && aLaVista(o));
      const escondidos = V.mallas.filter((o) => o.material.userData.tipo === "plano" && !aLaVista(o)).length;
      const solidos = V.mallas.filter((o) => o.material.userData.tipo !== "plano" && aLaVista(o) && !/vidrio|liquido|luz|flama/.test(o.material.userData.tipo || ""));
      const rayo = new THREE.Raycaster(); rayo.far = LIBRE;
      const blanco = new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide, depthTest: false });
      const antesRT = renderer.getRenderTarget(), fondo = renderer.getClearColor(new THREE.Color()).clone(), alfa = renderer.getClearAlpha(), sol = uSolVista.value.clone();
      const todas = []; escena.traverse((o) => { if (o.isMesh || o.isSprite || o.isLine || o.isPoints) todas.push(o); });
      const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3(), n = new THREE.Vector3(), q = new THREE.Vector3();
      const res = [];
      try {
        for (const o of planos) {
          const g = o.userData.cvGeoOriginal || o.geometry, pos = g.attributes.position, idx = g.index, tri = (idx ? idx.count : pos.count) / 3;
          o.updateWorldMatrix(true, false);
          const media = new THREE.Vector3(), centros = [], paso = Math.max(1, Math.floor(tri / 12));
          for (let k = 0; k < tri; k++) {
            const i = [0, 1, 2].map((m) => (idx ? idx.getX(k * 3 + m) : k * 3 + m));
            a.fromBufferAttribute(pos, i[0]).applyMatrix4(o.matrixWorld); b.fromBufferAttribute(pos, i[1]).applyMatrix4(o.matrixWorld); c.fromBufferAttribute(pos, i[2]).applyMatrix4(o.matrixWorld);
            n.subVectors(b, a).cross(q.subVectors(c, a)); media.add(n);
            if (k % paso === 0) centros.push(a.clone().add(b).add(c).multiplyScalar(1 / 3));
          }
          const caja = new THREE.Box3().setFromObject(o), centro = caja.getCenter(new THREE.Vector3()), radio = Math.max(caja.getSize(new THREE.Vector3()).length() * 0.55, 0.001);
          const dirs = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].map((d) => new THREE.Vector3(...d));
          if (media.length() > 1e-12) { const m = media.clone().normalize(); dirs.unshift(m, m.clone().negate()); }
          let mejor = null, libres = 0;
          for (const d of dirs) {
            let libre = 0;
            for (const p of centros) { rayo.set(q.copy(p).addScaledVector(d, 1e-5), d); if (!rayo.intersectObjects(solidos, false).length) libre++; }
            if (libre < centros.length * 0.6) continue;
            libres++;
            cam.left = cam.bottom = -radio; cam.right = cam.top = radio; { const m = caja.getSize(new THREE.Vector3()).multiplyScalar(0.5); cam.near = Math.max(0.0002, radio - Math.abs(m.x * d.x) - Math.abs(m.y * d.y) - Math.abs(m.z * d.z)); } cam.far = radio * 2 + LIBRE * 2;      /* lo que está a más de 4 mm enfrente no cuenta: desde arriba, los objetivos tapaban media regla del carro */ cam.updateProjectionMatrix();
            cam.position.copy(centro).addScaledVector(d, radio + LIBRE); cam.up.set(Math.abs(d.y) > 0.9 ? 1 : 0, Math.abs(d.y) > 0.9 ? 0 : 1, 0); cam.lookAt(centro); cam.updateMatrixWorld(true);
            uSolVista.value.copy(SOL).transformDirection(cam.matrixWorldInverse);
            // la silueta: solo esta malla, en blanco
            const ver = todas.map((x) => x.visible), mat = o.material;
            for (const x of todas) x.visible = x === o;
            o.material = blanco;
            renderer.setRenderTarget(rt); renderer.setClearColor(0, 1); renderer.clear(); renderer.render(escena, cam);
            o.material = mat; todas.forEach((x, i) => { x.visible = ver[i]; });
            const mask = lee();
            renderer.setClearColor(0x808080, 1); renderer.clear(); renderer.render(escena, cam);
            const color = lee(), col = new THREE.Color("#" + o.material.userData.hex), R = col.r * 255, G = col.g * 255, B = col.b * 255;
            const es = (i) => Math.abs(color[i] - R) < 14 && Math.abs(color[i + 1] - G) < 14 && Math.abs(color[i + 2] - B) < 14;
            let silueta = 0, pinta = 0;
            for (let i = 0; i < N * N * 4; i += 4) if (mask[i] > 128) { silueta++; if (es(i) || (i >= 4 && es(i - 4)) || (i + 4 < N * N * 4 && es(i + 4)) || (i >= N * 4 && es(i - N * 4)) || (i + N * 4 < N * N * 4 && es(i + N * 4))) pinta++; }
            if (silueta < 24) continue;                                // de canto: desde aquí no se lee
            const parte = pinta / silueta;
            if (!mejor || parte > mejor.parte) mejor = { parte: +parte.toFixed(2), silueta, dir: d.toArray().map((x) => +x.toFixed(2)) };
          }
          let p = o; const dueno = []; while (p && dueno.length < 2) { if (p.name && t.nodos[p.name] === p) dueno.push(p.name); p = p.parent; }
          res.push({ malla: o.name || o.parent.name, de: dueno[0] || "", material: o.material.name, libres, ...(mejor || { parte: -1, silueta: 0 }) });
        }
      } finally {
        renderer.setRenderTarget(antesRT); renderer.setClearColor(fondo, alfa); uSolVista.value.copy(sol); rt.dispose(); blanco.dispose();
      }
      return JSON.stringify({ escondidos, res });
    },
    // cuántos niveles tienen algo a la vista en este momento
    aLaVista() { const t = T(), out = []; for (const n in t.vestidos) if ([...t.vestidos[n].perchas.values()].some((p) => p.visible)) out.push(n); return JSON.stringify(out); },
    tintas() { const s = new Set(); T().raiz.traverse((o) => { const u = o.userData && (o.userData.cvContorno || o.userData.cvContornoJunto) && o.material && o.material.uniforms; const c = u && (u.uTinta || u.uColor); if (c && c.value && c.value.isColor) s.add("#" + c.value.getHexString()); }); return JSON.stringify([...s]); },
  };
  return true;
})()`;

const A = await arrancar({ raiz: RAIZ, salida: SALIDA, puerto: PUERTO });
const j = async (expr) => JSON.parse(await A.evalua(expr));
const nivel = () => j("__tla.nivel()"), estado = () => A.evalua("__tla.estado()");
async function hasta(expr, ms = 20000) { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (await A.evalua(expr).catch(() => false)) return true; await A.w(100); } return false; }
const quieto = () => hasta("!__tlahcuilo.cambiando && !__demo.viajando() && !__demo.cambiando()", 20000);
async function abrir(extra = "") {
  await A.abrir(`${PIEZA}/index.html?captura=1${extra}`, { ancho: ANCHO, alto: ALTO, listo: "!!window.__tlahcuilo && !!__tlahcuilo.nivel && !!window.__demo" });
  await A.evalua(EN_PAGINA); await A.w(800);
}
// en qué difieren dos estados (para el mensaje)
function difiere(a, b) {
  const x = JSON.parse(a), y = JSON.parse(b), out = [];
  for (const g of ["E", "n"]) for (const k of new Set([...Object.keys(x[g]), ...Object.keys(y[g])])) if (JSON.stringify(x[g][k]) !== JSON.stringify(y[g][k])) out.push(`${g}.${k}: ${JSON.stringify(x[g][k])} → ${JSON.stringify(y[g][k])}`);
  for (const k of ["cam", "paso", "modo"]) if (JSON.stringify(x[k]) !== JSON.stringify(y[k])) out.push(`${k}: ${JSON.stringify(x[k])} → ${JSON.stringify(y[k])}`);
  return out.slice(0, 4).join(" · ");
}
const mismo = (a, b, t) => ok(a === b, t + (a === b ? "" : " — cambió " + difiere(a, b)));
const control = (c) => j(`JSON.stringify(__demo.pantallaControl(${JSON.stringify(c)}))`);
// la práctica a medias: luz prendida, platina subida, revólver girado
async function practicar() {
  let p = await control("interruptor"); await A.toque(p.x, p.y, 500);
  p = await control("macro"); await A.arrastrar(p.x, p.y, 0, -46, 8, 25);
  p = await control("revolver"); await A.arrastrar(p.x, p.y, 34, 0, 8, 25);
  await A.w(900); await quieto();
}
// un gesto sobre el macro, con algo a la mitad (mientras el dedo sigue abajo)
async function gestoMacro(aMedias = async () => {}) {
  const p = await control("macro");
  await A.puntero("abajo", p.x, p.y);
  for (let k = 1; k <= 6; k++) { await A.puntero("mover", p.x, p.y - 5 * k); await A.w(30); }
  const r = await aMedias();
  for (let k = 7; k <= 12; k++) { await A.puntero("mover", p.x, p.y - 5 * k); await A.w(30); }
  await A.puntero("arriba", p.x, p.y - 60); await A.w(700);
  return r;
}

try {
  // -------------------------------------------------------------- 2 · arranque
  console.log("== 2 · arranque en ligera");
  await abrir();
  let n = await nivel();
  ok(n.nivel === "ligera", `entra ligera al arrancar (${n.nivel}); historia: ${n.historia.map((h) => h.que + (h.nivel ? " " + h.nivel : "")).join(", ")}`);
  ok((await j("__tla.aLaVista()")).join() === "ligera", "solo ligera a la vista");
  const revisarPaquete = async (nv) => {
    const p = await j(`__tla.paquete("${nv}")`), paq = M.niveles[nv], tope = M.topes?.[nv] || {};
    if (!ok(!!p, `${nv}: vestido`)) return;
    ok(!p.sinDeclarar.length, `${nv}: ningún nodo falta sin estar declarado en el manifiesto (${p.sinDeclarar.join(", ") || "ninguno"})`);
    if (p.faltan.length) { if (paq.provisional) aviso(`${nv}: faltan ${p.faltan.length} nodos hasta los paquetes de C: ${p.faltan.join(", ")}`); else ok(false, `${nv}: el paquete ya no es provisional y le faltan nodos: ${p.faltan.join(", ")}`); }
    else ok(true, `${nv}: trae los ${M.esqueleto.nodos.length} nodos del esqueleto`);
    ok(!p.difieren.length, `${nv}: pivotes y padres iguales a los del esqueleto (${p.difieren.join(", ") || "todos"})`);
    ok(!p.sobran.length, `${nv}: sin nodos de más (${p.sobran.join(", ") || "ninguno"})`);
    for (const [que, v, t] of [["KB", p.kb, tope.kb], ["triángulos", p.tri, tope.triangulos]]) {
      if (t == null) continue;
      if (v <= t) ok(true, `${nv}: ${v.toLocaleString("es-MX")} ${que} (tope ${t.toLocaleString("es-MX")})`);
      else if (tope.pendiente) aviso(`${nv}: ${v.toLocaleString("es-MX")} ${que}, arriba del tope de ${t.toLocaleString("es-MX")} — ${tope.pendiente}`);
      else ok(false, `${nv}: ${v.toLocaleString("es-MX")} ${que}, arriba del tope de ${t.toLocaleString("es-MX")}`);
    }
    console.log(`       ${nv}: ${p.mallas} mallas` + (p.juntas ? ` · llamadas de dibujo ${p.juntas.antes} → ${p.juntas.despues} (${Math.round(p.juntas.ms)} ms)` : ""));
  };
  await revisarPaquete("ligera");

  // -------------------------------------------------------------- 3 · cambio con la práctica a medias
  console.log("== 3 · cambiar de nivel no toca la práctica");
  const e0 = await estado();
  await practicar();
  const e1 = await estado();
  ok(e0 !== e1, "la práctica cambió el estado (luz, platina, revólver): " + difiere(e0, e1));
  await A.evalua(`__tlahcuilo.poner("alta", "prueba").then(() => true)`); await hasta(`__tlahcuilo.nivel === "alta"`); await quieto(); await A.w(200);
  n = await nivel();
  ok(n.nivel === "alta", `sube a alta sin recargar (${n.nivel})`);
  mismo(e1, await estado(), "ligera → alta: estado idéntico");
  await revisarPaquete("alta");
  await A.foto("tla-alta.png");
  await A.evalua(`__tlahcuilo.poner("ligera", "prueba").then(() => true)`); await quieto(); await A.w(200);
  ok((await nivel()).nivel === "ligera", "baja a ligera sin recargar");
  mismo(e1, await estado(), "alta → ligera: estado idéntico");
  await A.foto("tla-ligera.png");

  // -------------------------------------------------------------- 4 · la transición
  console.log("== 4 · transición");
  let t0 = Date.now();
  await A.evalua(`__tlahcuilo.poner("alta", "prueba").then(() => true)`);
  await hasta(`__tlahcuilo.nivel === "alta"`, 5000);
  const dos = (await j("__tla.aLaVista()")).length;
  await hasta("!__tlahcuilo.cambiando", 5000); const ms = Date.now() - t0;
  ok(dos === 2, `durante la transición se ven los dos niveles (${dos})`);
  ok(ms >= 200 && ms < 2500, `la transición termina sola (${ms} ms; 300 ms de dibujo)`);
  await A.w(200);
  ok((await j("__tla.aLaVista()")).join() === "alta", "al terminar queda un solo nivel a la vista");
  await A.cdp("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
  await A.w(200);
  await A.evalua(`__tlahcuilo.poner("ligera", "prueba").then(() => true)`); await A.w(120);
  ok((await j("__tla.aLaVista()")).join() === "ligera" && !(await nivel()).cambiando, "con «reducir movimiento» el cambio es instantáneo");
  await A.cdp("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "no-preference" }] });

  // -------------------------------------------------------------- 5 · a medio gesto
  console.log("== 5 · cambio a medio gesto");
  const finales = {};
  for (const caso of ["sin cambio", "sube a medias", "baja a medias"]) {
    await abrir();
    if (caso !== "sin cambio") { await A.evalua(`__tlahcuilo.poner("alta", "prueba", { inmediato: true }).then(() => true)`); await quieto(); }
    if (caso === "sube a medias") { await A.evalua(`__tlahcuilo.poner("ligera", "prueba", { inmediato: true }).then(() => true)`); await quieto(); }
    const antes = JSON.parse(await estado()).E.platina;
    const r = await gestoMacro(async () => {
      if (caso === "sin cambio") return null;
      const a = JSON.parse(await estado()).E.platina;
      await A.evalua(`__tlahcuilo.poner("${caso === "sube a medias" ? "alta" : "ligera"}", "prueba").then(() => true)`); await A.w(450);
      return { a, n: await nivel() };
    });
    await quieto(); await A.w(300);
    const fin = await estado(); finales[caso] = fin;
    ok(JSON.parse(fin).E.platina !== antes, `${caso}: el gesto movió la platina (${antes} → ${JSON.parse(fin).E.platina})`);
    if (caso === "sube a medias") {
      ok(r.n.nivel === "ligera" && r.n.cambiando, `subir espera con el dedo abajo (nivel ${r.n.nivel}, pendiente ${r.n.cambiando})`);
      ok((await nivel()).nivel === "alta", "y entra al levantar el dedo");
    }
    if (caso === "baja a medias") ok(r.n.nivel === "ligera", `bajar no espera al dedo (nivel ${r.n.nivel})`);
    if (caso !== "sin cambio") mismo(finales["sin cambio"], fin, `${caso}: el gesto termina igual que sin cambio de nivel`);
  }

  // -------------------------------------------------------------- 6 · subida sola
  console.log("== 6 · subida sola (aparato en alta)");
  await abrir("&calidad=alta");
  await hasta(`__tlahcuilo.nivel === "alta" && !__tlahcuilo.cambiando`, 30000);
  n = await nivel();
  const entradas = n.historia.filter((h) => h.que === "entra").map((h) => `${h.nivel} (${h.razon})`);
  ok(entradas[0]?.startsWith("ligera") && entradas[1]?.startsWith("alta"), "arranca en ligera y sube sola: " + entradas.join(" → "));
  const bajo = n.historia.filter((h) => h.que === "bajó").map((h) => `${h.nivel} ${h.kb} KB`);
  console.log("       paquetes: " + bajo.join(" · "));

  // -------------------------------------------------------------- 7 · calidad automática
  console.log("== 7 · la calidad automática baja sin perder estado");
  await abrir();
  await A.evalua(`__tlahcuilo.poner("alta", "prueba", { inmediato: true }).then(() => true)`); await practicar();
  const e7 = await estado();
  await A.evalua(`__tlahcuilo.alCambiarCalidad("ligera", "lento: prueba").then(() => true)`); await quieto(); await A.w(200);
  n = await nivel();
  ok(n.nivel === "ligera", `baja a ligera (${n.nivel})`);
  ok(n.techo === "ligera", `recuerda el techo del aparato (${n.techo})`);
  mismo(e7, await estado(), "estado idéntico tras bajar");
  ok(n.vestidos.includes("alta"), "alta sigue en memoria (volver no baja nada de la red)");

  // -------------------------------------------------------------- 8 · contexto perdido
  console.log("== 8 · contexto gráfico perdido");
  await A.evalua(`localStorage.removeItem("cv-tlahcuilo-techo"); __tlahcuilo.poner("alta", "prueba", { inmediato: true }).then(() => true)`); await quieto();
  const e8 = await estado();
  await A.evalua(`(() => { const x = __demo.tres().renderer.getContext().getExtension("WEBGL_lose_context"); window.__ext = x; x.loseContext(); return true; })()`);
  await A.w(600);
  await A.evalua(`__ext.restoreContext(); true`);
  await hasta(`__tlahcuilo.historia.some((h) => h.que === "contexto devuelto")`, 8000); await A.w(600);
  n = await nivel();
  ok(n.historia.some((h) => h.que === "contexto perdido"), "la página se entera de la pérdida");
  ok(n.nivel === "ligera", `vuelve en ligera (${n.nivel})`);
  ok(!n.vestidos.includes("alta"), "suelta alta para no volver a quedarse sin memoria");
  mismo(e8, await estado(), "estado idéntico tras recuperar el contexto");
  ok(await A.evalua(`(() => { const s = __demo.sonda3d(); return !!s; })()`).catch(() => false), "la vista 3D vuelve a dibujar");
  await A.foto("tla-contexto.png");
  await A.evalua(`localStorage.removeItem("cv-tlahcuilo-techo"); true`);

  // -------------------------------------------------------------- 9 · selector visible
  console.log("== 9 · selector de nivel en pantalla");
  await abrir();
  const boton = (b) => j(`(() => { const e = document.querySelector('#nivel-sel [data-nivel="${b}"]'), r = e.getBoundingClientRect(); return JSON.stringify({ x: r.x + r.width / 2, y: r.y + r.height / 2, an: r.width, al: r.height, encima: document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2) === e, pulsado: e.getAttribute("aria-pressed") }); })()`);
  for (const b of ["auto", "ligera", "alta", ...(M.niveles.deluxe ? ["deluxe"] : [])]) { const r = await boton(b); ok(r.encima && r.an >= 44 && r.al >= 40 && r.x > 0 && r.x < ANCHO, `«${b}» visible y tocable en ${ANCHO} px (${Math.round(r.an)} × ${Math.round(r.al)})`); }
  ok((await boton("auto")).pulsado === "true", "empieza en Auto");
  let b = await boton("alta"); await A.toque(b.x, b.y, 300);
  await hasta(`__tlahcuilo.nivel === "alta" && !__tlahcuilo.cambiando`, 30000);
  ok((await nivel()).nivel === "alta" && (await boton("alta")).pulsado === "true", "tocar «Alta» sube a alta y queda marcado");
  ok((await A.evalua(`document.getElementById("nivel-estado").textContent`)) === "", "con un nivel elegido el nombre no se repite en el letrero");
  b = await boton("ligera"); await A.toque(b.x, b.y, 300); await quieto(); await A.w(300);
  ok((await nivel()).nivel === "ligera" && (await boton("ligera")).pulsado === "true", "tocar «Ligera» baja a ligera");
  b = await boton("auto"); await A.toque(b.x, b.y, 300); await quieto(); await A.w(600);
  n = await nivel();
  ok(n.eleccion === "auto" && n.nivel === n.meta && (await boton("auto")).pulsado === "true", `«Auto» vuelve a lo que diga el aparato (${n.nivel})`);
  ok(/^(Ligera|Alta|Deluxe)$/.test(await A.evalua(`document.getElementById("nivel-estado").textContent`)), "en Auto el letrero dice el nivel en uso");
  await A.evalua(`localStorage.clear(); true`);

  // -------------------------------------------------------------- 10 · la tinta
  console.log("== 10 · la tinta es un parámetro");
  // con la pintura suave la tinta es TINTA_SUAVE (kit/pintura-suave.js); sin ella, TINTA_FRIA (kit/pintura.js). Se busca en todo el kit: una sola línea la define
  const CUAL = M.pintura?.suave ? "TINTA_SUAVE" : "TINTA_FRIA", defs = [];
  for (const f of readdirSync(join(RAIZ, "kit")).filter((x) => x.endsWith(".js"))) for (const l of readFileSync(join(RAIZ, "kit", f), "utf8").split(/\r?\n/)) { const m = l.match(new RegExp(`^export const ${CUAL} = "(#[0-9A-Fa-f]{6})";`)); if (m) defs.push({ f, hex: m[1].toLowerCase() }); }
  const TINTA = defs[0]?.hex || "", DUENO = defs[0]?.f || "";
  ok(defs.length === 1, `${CUAL}: una sola línea del kit la define (${defs.map((d) => d.f + " " + d.hex).join(", ") || "ninguna"})`);
  const otros = [];
  for (const f of readdirSync(join(RAIZ, "kit")).filter((x) => x.endsWith(".js"))) if (f !== DUENO && TINTA && readFileSync(join(RAIZ, "kit", f), "utf8").toLowerCase().includes(TINTA + '"')) otros.push(f);
  for (const f of ["demo.js"]) if (TINTA && readFileSync(join(RAIZ, PIEZA, f), "utf8").toLowerCase().includes(TINTA)) otros.push(PIEZA + "/" + f);
  ok(!otros.length, `ningún otro módulo repite el color (${otros.join(", ") || "ninguno"})`);
  let ts = await j("__tla.tintas()");
  ok(ts.length === 1 && ts[0] === TINTA, `todos los contornos usan esa tinta (${ts.join(", ")})`);
  await A.evalua(`__tlahcuilo.tinta("#102a43")`); ts = await j("__tla.tintas()");
  ok(ts.length === 1 && ts[0] === "#102a43", `T.tinta() la cambia en vivo (${ts.join(", ")})`);
  await A.evalua(`__tlahcuilo.tinta("${TINTA}")`);

  // -------------------------------------------------------------- 11 · sin tinta fantasma
  console.log("== 11 · sin tinta fantasma sobre el metal (revólver y objetivos, 16 vistas)");
  for (const n of Object.keys(M.niveles)) {
    await A.evalua(`__tlahcuilo.eleccion = "${n}"; __tlahcuilo.poner("${n}", "prueba").then(() => true)`); await hasta(`__tlahcuilo.nivel === "${n}"`); await quieto(); await A.w(400);
    const f = await j("__tla.fantasma()");
    ok(f.metal > 20000, `${n}: la máscara encontró metal (${f.metal} pixeles en 16 vistas)`);
    ok(f.oscuros === 0, `${n}: ningún pixel de metal casi negro (${f.oscuros}${f.oscuros ? "; la peor vista, " + f.peorVista + ", con " + f.peor : ""})`);
  }

  // -------------------------------------------------------------- 13 · rótulos
  // Todo texto, escala o marca que viene en el .glb y la página tiene a la vista se ve desde afuera (22 dic: la escala
  // del vernier Y y la graduación de la perilla micrométrica venían con la cara volteada y el pintor las perdía).
  console.log("== 13 · los textos y escalas del paquete se ven en la página");
  const MIN_ROTULO = 0.5;
  for (const n of Object.keys(M.niveles)) {
    await A.evalua(`__tlahcuilo.eleccion = "${n}"; __tlahcuilo.poner("${n}", "prueba").then(() => true)`); await hasta(`__tlahcuilo.nivel === "${n}" && !__tlahcuilo.cambiando`, 60000); await quieto(); await A.w(400);
    const r = await j("__tla.rotulos()");
    const sinVista = r.res.filter((x) => x.parte < 0), perdidos = r.res.filter((x) => x.parte >= 0 && x.parte < MIN_ROTULO);
    ok(r.res.length >= 10, `${n}: la prueba encontró los rótulos del paquete (${r.res.length} a la vista, ${r.escondidos} guardados)`);
    ok(!perdidos.length, `${n}: ningún rótulo perdido (${perdidos.map((x) => `${x.de || x.malla} · ${x.material}: ${Math.round(x.parte * 100)} % de ${x.silueta} px desde ${x.dir}`).join("; ") || "ninguno"})`);
    if (sinVista.length) aviso(`${n}: ${sinVista.length} rótulos sin una vista libre para comprobarlos (${sinVista.map((x) => (x.de || x.malla) + " · " + x.material).join(", ")})`);
  }
  await A.evalua(`__tlahcuilo.eleccion = "auto"; 0`);

  // -------------------------------------------------------------- 12 · deluxe
  if (M.niveles.deluxe) {
    console.log("== 12 · deluxe: la tinta de alta, cono de luz y bajada sola");
    await abrir();
    await practicar();                                       // luz prendida, platina subida, revólver girado
    await A.evalua(`__tlahcuilo.eleccion = "alta"; __tlahcuilo.poner("alta", "prueba", { inmediato: true }).then(() => true)`); await quieto();
    const ea = await estado(), tintaAlta = (await j("__tla.deluxe()")).tinta;
    await A.evalua(`__tlahcuilo.eleccion = "deluxe"; __tlahcuilo.poner("deluxe", "prueba").then(() => true)`);
    await hasta(`__tlahcuilo.nivel === "deluxe" && !__tlahcuilo.cambiando`, 60000); await quieto(); await A.w(300);
    ok((await nivel()).nivel === "deluxe", "sube a deluxe sin recargar");
    mismo(ea, await estado(), "el estado de la práctica es idéntico en deluxe");
    ok((await j("__tla.aLaVista()")).join() === "deluxe", "un solo nivel a la vista");
    await revisarPaquete("deluxe");
    const d = await j("__tla.deluxe()");
    ok(d.cascos > 0 && !(await j("__tlahcuilo.tintaEnPantalla")), `deluxe lleva los cascos de contorno de alta (${d.cascos}), sin tinta en pantalla`);
    ok(tintaAlta > 50 && d.tinta > tintaAlta * 0.8 && d.tinta < tintaAlta * 1.25, `y se ven igual que en alta, en el color de la tinta (${d.tinta} pixeles; alta, ${tintaAlta})`);
    ok(d.cono > 0, `con la luz prendida el cono de luz se ve (fuerza ${d.cono})`);
    // en deluxe con la PC cargada (cientos de ms por cuadro) el toque tarda en llegar: se espera a que la luz cambie, no un tiempo fijo
    let p = await control("interruptor"); await A.toque(p.x, p.y, 500); const apago = await hasta("!__demo.E.luz", 6000); await A.w(300);
    ok(apago, "el toque al interruptor apaga la luz en deluxe (hasta 6 s)");
    ok((await j("__tla.deluxe()")).cono === 0, "con la luz apagada, el cono se apaga");
    p = await control("interruptor"); await A.toque(p.x, p.y, 500); const prendio = await hasta("__demo.E.luz && Math.abs(__tlahcuilo.nodos.micro_interruptor.rotation.y) > 0.2", 6000); await quieto(); await A.w(300);
    ok(prendio, "otro toque la prende y el balancín queda en su lugar (hasta 6 s)");
    const ed = await estado();
    await A.evalua(`__tlahcuilo.eleccion = "alta"; __tlahcuilo.poner("alta", "prueba").then(() => true)`); await quieto(); await A.w(200);
    mismo(ed, await estado(), "bajar de deluxe a alta no toca la práctica");
    ok((await j("__tla.deluxe()")).cascos > 0, "alta vuelve a sus cascos de contorno");
    // En automático, deluxe que no llega a 50 cuadros por segundo baja solo a alta y recuerda el techo
    await A.evalua(`localStorage.removeItem("cv-tlahcuilo-techo"); __tlahcuilo.eleccion = "auto"; __tlahcuilo.poner("deluxe", "prueba", { inmediato: true }).then(() => true)`);
    await A.w(600);
    const ms = await A.evalua(`new Promise((ok) => { const t = []; const f = (x) => { t.push(x); t.length < 40 ? requestAnimationFrame(f) : ok((t.at(-1) - t[0]) / 39); }; requestAnimationFrame(f); })`);
    if (ms > 24) {
      const bajo = await hasta(`__tlahcuilo.nivel === "alta" && !__tlahcuilo.cambiando`, 15000);
      ok(bajo, `deluxe lento (${ms.toFixed(0)} ms por cuadro) baja solo a alta`);
      ok((await nivel()).techo === "alta", "y recuerda el techo «alta»");
    } else aviso(`este equipo dibuja deluxe a ${ms.toFixed(0)} ms por cuadro: no se pudo probar la bajada sola (pasa sin tarjeta de video)`);
    await A.evalua(`localStorage.removeItem("cv-tlahcuilo-techo"); 0`);
  }

  const errores = A.consola.filter((x) => !/favicon|WebGL: CONTEXT_LOST|context lost|Context Lost|THREE.WebGLRenderer: Context/i.test(x));
  ok(!errores.length, `consola sin errores (${errores.slice(0, 3).join(" | ") || "limpia"})`);
} catch (err) { mal++; console.log("  MAL la prueba se cayó:", err.stack || err.message); } finally { A.cerrar(); }
console.log(mal ? `${mal} MAL · ${avisos} avisos` : `TODO BIEN · ${avisos} avisos`);
process.exit(mal ? 1 : 0);
