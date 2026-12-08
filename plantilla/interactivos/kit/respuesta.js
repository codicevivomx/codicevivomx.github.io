// Kit · respuesta escrita (un número con su unidad, o una opción): «suma los tres brazos», «lee el nivel de la probeta»,
// «escribe la temperatura». Lo usan Guíame (pasos con `pide_respuesta`) y los retos; la página decide qué hacer con el
// valor (lo pone en su estado, p. ej. `respuesta` y `respondio`) y puede rechazarlo con un texto.

// «12,4 g» → 12.4 · «-3» → -3 · texto sin número → NaN
export function leerNumero(texto) {
  const m = /-?\d+(?:[.,]\d+)?|-?[.,]\d+/.exec(String(texto).replace(/\s+/g, ""));
  return m ? parseFloat(m[0].replace(",", ".")) : NaN;
}

// Devuelve un <form class="kit-respuesta">. pide: { etiqueta, unidad, opciones?, boton? } · alResponder(valor) → true o
// nada (aceptada: se vacía) | texto (se muestra debajo y el campo sigue abierto) | false (sigue abierto, sin texto).
// Con `opciones` pone un botón por opción en lugar del campo.
export function campoRespuesta(pide, alResponder) {
  const f = document.createElement("form");
  f.className = "kit-respuesta"; f.noValidate = true;
  const nota = document.createElement("p"); nota.className = "kit-respuesta-nota"; nota.setAttribute("role", "alert"); nota.hidden = true;
  const avisar = (t) => { nota.textContent = t || ""; nota.hidden = !t; };
  const enviar = (v) => {
    const r = alResponder(v);
    if (typeof r === "string") avisar(r);
    else if (r !== false) { avisar(""); f.reset(); }
    return r;
  };
  if (pide.opciones?.length) {
    const g = document.createElement("div"); g.className = "kit-respuesta-ops"; g.setAttribute("role", "group"); g.setAttribute("aria-label", pide.etiqueta);
    for (const o of pide.opciones) {
      const b = document.createElement("button"); b.type = "button"; b.className = "boton"; b.textContent = String(o); b.dataset.valor = String(o);
      b.addEventListener("click", () => enviar(o));
      g.append(b);
    }
    f.append(g, nota);
    f.addEventListener("submit", (e) => e.preventDefault());
    return f;
  }
  const l = document.createElement("label"); l.className = "kit-respuesta-campo";
  const t = document.createElement("span"); t.className = "kit-respuesta-etiqueta"; t.textContent = pide.etiqueta;
  const i = document.createElement("input"); i.type = "text"; i.inputMode = "decimal"; i.autocomplete = "off"; i.placeholder = "0.0";
  i.setAttribute("aria-label", pide.unidad ? `${pide.etiqueta} en ${pide.unidad}` : pide.etiqueta); i.className = "kit-respuesta-valor";
  const u = document.createElement("span"); u.className = "kit-respuesta-unidad"; u.textContent = pide.unidad || "";
  l.append(t, i, u);
  const b = document.createElement("button"); b.type = "submit"; b.className = "boton principal"; b.textContent = pide.boton || "Responder";
  f.append(l, b, nota);
  f.addEventListener("submit", (e) => {
    e.preventDefault();
    const v = leerNumero(i.value);
    if (!Number.isFinite(v)) { avisar(`Escribe el número${pide.unidad ? ` en ${pide.unidad}` : ""}, por ejemplo 12.4`); i.focus(); return; }
    enviar(v);
  });
  return f;
}
