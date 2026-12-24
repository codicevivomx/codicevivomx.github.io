// Kit · evidencia para el piloto (docs/estandar-instrumentos.md §10). Contador local por instrumento: pasos de Guíame,
// errores (por id, los de `errores` del archivo de datos), preguntas, exámenes y retos. Sin nombre ni datos personales;
// solo en localStorage de este equipo. Nació en el microscopio (demo.js) y ahora lo usan todos los instrumentos.

export const mmss = (ms) => { const s = Math.ceil(ms / 1000); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; };

// clave: p. ej. "microscopio-sesion-v1" · errores: ids que arrancan en 0 (los demás se suman al aparecer)
export function crearSesion(clave, errores = []) {
  const nueva = () => ({ inicio: Date.now(), pasos: 0, errores: Object.fromEntries(errores.map((e) => [e, 0])), preguntas: { bien: 0, total: 0 },
    examenes: [], retos: [] });
  let d = null;
  try { d = JSON.parse(localStorage.getItem(clave)); } catch { /* sin almacenamiento: solo en memoria */ }
  if (!d || typeof d !== "object" || !d.errores) d = nueva();
  const guardar = () => { try { localStorage.setItem(clave, JSON.stringify(d)); } catch { /* lleno o bloqueado */ } };
  return {
    datos: () => d,
    pasos(n) { d.pasos += n; guardar(); },
    error(tipo) { d.errores[tipo] = (d.errores[tipo] || 0) + 1; guardar(); },
    pregunta(bien) { d.preguntas.total++; if (bien) d.preguntas.bien++; guardar(); },
    examen(bien, de) { d.examenes.push({ bien, de }); guardar(); },
    reto(r) { d.retos.push(r); guardar(); },
    // datos propios del instrumento (p. ej. «respuestas»: diferencia con la masa real): una lista por clave
    anotar(lista, x) { (d[lista] ||= []).push(x); guardar(); },
    // un valor suelto que se recuerda entre visitas (p. ej. en qué paso va una unidad): poner("paso", 5) · leer("paso", 0)
    poner(nota, valor) { (d.notas ||= {})[nota] = valor; guardar(); },
    leer: (nota, omision = null) => d.notas?.[nota] ?? omision,
    guardar,
    reiniciar() { d = nueva(); guardar(); },
  };
}

// filas del resumen para el maestro: tiempo, pasos, cada error con su etiqueta, preguntas, examen y retos
// errores: [[id, etiqueta], …] · preguntas: cuántas trae el examen
export function filasResumen(d, errores, preguntas) {
  const min = Math.max(0, Math.round((Date.now() - d.inicio) / 60000));
  const logrados = d.retos.filter((r) => r.ok), mejor = logrados.length ? Math.min(...logrados.map((r) => r.ms)) : null;
  const ult = d.examenes[d.examenes.length - 1];
  return [
    ["Tiempo de la sesión", min < 1 ? "menos de 1 min" : `${min} min`],
    ["Pasos de Guíame completados", String(d.pasos)],
    ...errores.map(([id, t]) => [t, String(d.errores[id] || 0)]),
    ["Preguntas contestadas bien", `${d.preguntas.bien} de ${d.preguntas.total}`],
    [`Último examen (${preguntas} preguntas)`, ult ? `${ult.bien} de ${ult.de}` : "—"],
    ["Retos: intentos / logrados", `${d.retos.length} / ${logrados.length}`],
    ["Mejor tiempo del reto", mejor === null ? "—" : mmss(mejor)],
  ];
}

export function llenarResumen(dl, filas) {
  dl.replaceChildren(...filas.map(([t, v]) => {
    const div = document.createElement("div"), dt = document.createElement("dt"), dd = document.createElement("dd");
    dt.textContent = t; dd.textContent = v; div.append(dt, dd); return div;
  }));
}

// Errores del archivo de datos (`L.errores`, con `f` ya compilada): cada uno se cuenta una vez por situación (cuando
// empieza a cumplirse) y la evidencia lo guarda por `id`. alEntrar(e, s): aviso, sonido, consecuencia en la escena.
// revisar(s) en cada cambio · reiniciar() al empezar Guíame o un reto · activos() ids que se cumplen ahora.
export function vigilarErrores(errores, { sesion, alEntrar, alSalir } = /** @type {Record<string, any>} */ ({})) {
  const lista = errores.filter((e) => e.f).map((e) => ({ e, activo: false }));
  return {
    revisar(s) {
      const nuevos = [];
      for (const x of lista) {
        const pasa = !!x.e.f(s);
        if (pasa && !x.activo) { if (x.e.cuenta) sesion?.error(x.e.id); nuevos.push(x.e); alEntrar?.(x.e, s); }
        else if (!pasa && x.activo) alSalir?.(x.e, s);
        x.activo = pasa;
      }
      return nuevos;
    },
    reiniciar() { for (const x of lista) x.activo = false; },
    activos: () => lista.filter((x) => x.activo).map((x) => x.e.id),
  };
}
