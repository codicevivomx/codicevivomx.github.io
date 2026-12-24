// Arreglos de la pasada de tinta de deluxe (kit/tinta.js) mientras A los pasa al kit (docs/carriles/C.md, pedidos 3 y 6).
// La usan separación y mechero: crearTlahcuilo({ renderer: conTintaLimpia(renderer), … })
//  · color: la textura de la pasada mezclaba en luz lineal y lo translúcido salía deslavado (la arena tras el vidrio, rosada).
//    Ahora guarda el color ya codificado, como el lienzo, y la pasada lo lee como tal.
//  · puntos sueltos: la profundidad se leía a una distancia que no era de pixeles enteros. Si caía justo a la mitad, un lado se
//    redondeaba distinto del otro y un plano visto de canto parecía tener un borde.
// Si el kit cambia su sombreador, avisa en la consola y deja la pasada como venga.
const CAMBIOS = [
  ["vec4 c = texture2D(tColor, vUv);", "vec4 c = texture2D(tColor, vUv); c.rgb = mix(c.rgb / 12.92, pow((c.rgb + 0.055) / 1.055, vec3(2.4)), step(0.04045, c.rgb));"],
  ["return abs(prof(vUv + dir * r * uPx) + prof(vUv - dir * r * uPx) - 2.0 * dc);", "vec2 q = floor(dir * r + 0.5) * uPx; return abs(prof(vUv + q) + prof(vUv - q) - 2.0 * dc);"],
];
/** El mismo renderer, que prepara la textura y el sombreador de la tinta la primera vez que pasan por él. @param {any} renderer */
export function conTintaLimpia(renderer) {
  let destino = null, lista = false, avisado = false; const vistos = new WeakSet();     // si se pierde el contexto, el kit crea otra pasada
  const R = Object.create(renderer);
  // el material de la pasada se conoce hasta que se dibuja; por eso el primer cuadro de deluxe se repite ya corregido
  R.setRenderTarget = (t, ...mas) => {
    if (t?.depthTexture && lista && !t.isXRRenderTarget) { t.isXRRenderTarget = true; t.texture.internalFormat = "RGBA8"; }   // como crearTemblor (mechero/fisica.js)
    if (t?.depthTexture) destino = t;
    renderer.setRenderTarget(t, ...mas);
  };
  let escena = null, camara = null;
  R.render = (e, c) => {
    const m = e.material;
    if (!m?.uniforms?.tProf) { escena = e; camara = c; renderer.render(e, c); return; }
    if (!vistos.has(m) && !avisado) {
      if (CAMBIOS.every(([a]) => m.fragmentShader.includes(a))) {
        for (const [a, b] of CAMBIOS) m.fragmentShader = m.fragmentShader.replace(a, b);
        m.needsUpdate = true; vistos.add(m); lista = true;
        if (!destino.isXRRenderTarget) { const antes = renderer.getRenderTarget(); destino.dispose(); R.setRenderTarget(destino); renderer.clear(); renderer.render(escena, camara); renderer.setRenderTarget(antes); }
      } else { avisado = true; console.warn("tinta-deluxe: kit/tinta.js cambió; revisa si todavía hacen falta estos arreglos"); }
    }
    renderer.render(e, c);
  };
  /** (pruebas) true si la pasada ya va corregida */
  R.tintaLimpia = () => lista;
  return R;
}
