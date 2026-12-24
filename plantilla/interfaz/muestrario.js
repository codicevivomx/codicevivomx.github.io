// El muestrario: arma las cuatro pantallas y el catálogo con las piezas de piezas.js. Nada de esto se copia a los instrumentos.
const $ = (s, r = document) => r.querySelector(s), cuerpo = document.body, H = document.documentElement;
const S = { d: new URLSearchParams(location.search).get("d") || "b", p: +(new URLSearchParams(location.search).get("p") || 0), tema: "", nitido: false, proy: false };

// textos reales: portada (plantilla/pagina), Guíame y laminillas (microscopio y separación) y «¿Por qué?» (contenido/por-que)
const POR = {
  oscuro: { titulo: "¿Por qué se oscureció?", pasos: ["Subiste el aumento y la imagen se ve más oscura.", "La luz de un pedacito de la muestra ahora llena una imagen más grande. A cada parte le toca menos luz.", "Más aumento pide más luz. Súbele a la lámpara o abre un poco el diafragma, la pieza que regula la luz."] },
  papel: { titulo: "¿Por qué la sal pasó y la arena no?", pasos: ["La arena se quedó en el papel. La sal pasó con el agua.", "El papel tiene hoyitos muy pequeños, llamados poros. Un grano de arena no cabe. La sal disuelta sí: está en partes diminutas.", "Filtrar separa por tamaño: detiene lo que no se disolvió. Para sacar lo disuelto se usa otro método, como evaporar."] },
};
const PREG = { pregunta: "¿Con qué método recuperas la sal disuelta?", opciones: ["Filtración", "Evaporación", "Decantación"], correcta: 1, porque: "El agua se evapora y la sal se queda.", pista: "Piensa en qué pasó con la sal cuando cruzó el papel. Prueba con otra." };
const PASOS = {
  micro: [[2, "Objetivo 4×", "Gira el revólver, el disco que carga los objetivos, hasta que el 4× encaje sobre la laminilla."], [3, "Sube la platina", "Gira el tornillo grande y detente cuando el objetivo quede cerca de la laminilla."], [6, "Objetivo 10×", "Gira el revólver al objetivo que sigue, el 10×. Son 100 aumentos."]],
  mesa: [[24, "La tela al tripié", "Lleva la tela de alambre y déjala centrada sobre el tripié."], [25, "Filtrado a la cápsula", "Arrastra el vaso del filtrado hasta la cápsula."], [26, "Saca un cerillo", "Jala un cerillo con el dedo hacia afuera del cajón."]],
};
const guia = (cual, k, extra = {}) => { const [n, titulo, texto] = PASOS[cual][k]; return P.guia({ n, de: cual === "micro" ? 13 : 45, titulo, texto, ...extra }); };
const DIB = { d: "Distancia de caída, calculada con g = 9.78 m/s²", puntos: [[0, 0], [0.1, 4.9], [0.2, 19.6], [0.3, 44], [0.4, 78.2], [0.5, 122.3]] };
const graf = () => P.grafica({ titulo: DIB.d, x: "s", y: "cm", nomY: "Distancia (cm)", puntos: DIB.puntos, maxX: 0.5, maxY: 130, marcasY: [0, 40, 80, 120] });
const tabla = () => P.tabla(DIB.d, ["Tiempo (s)", "Distancia (cm)"], DIB.puntos.map(([a, b]) => [a.toFixed(1), b.toFixed(1)]));

const arriba = (nombre) => `<div class="arriba">${nombre ? P.icono("Regresar a la biblioteca", "regresar", { clase: "sobre fijo" }) + `<span class="nombre sobre">${nombre}</span>` : ""}<span class="hueco"></span>${P.icono("Sonido", "mudo", { clase: "sobre suena", "aria-pressed": "false" })}${P.icono("Ajustes", "ajustes", { clase: "sobre abre-ajustes" })}</div>`;
// senal y marco: fracción de la foto (PC, celular). marco es lo que debe quedar a la vista entre la barra de arriba y la guía
const vistas = (lista, k) => `<div class="mandos">${P.icono("Acercar a", "ocular", { clase: "sobre acerca" })}${P.pestanas("Acercar a", lista, k, "sobre")}</div>`;
const medida = (...a) => `<div class="medida superficie">${P.lectura(...a)}</div>`;
const PANTALLAS = [
  { id: "portada", nombre: "Portada", tema: "oscuro", fondo: "#0d1015", marco: [0.13, 0.6, 0.8], html: () => `<div class="velo"></div>${arriba("")}<div class="portada"><h1>Amoxtli</h1><p class="frase">El libro al que puedes entrar</p><p class="info">Gira, enfoca, mide y mezcla. Sin instalar nada y sin registro.</p><div class="filas"><button type="button" class="boton principal">Entrar al laboratorio${ic("siguiente")}</button><button type="button" class="boton sobre segundo">El salón</button></div></div>` },
  { id: "micro", nombre: "Microscopio", tema: "claro", lado: true, fondo: "#fafafa", senal: [[0.368, 0.492], [0.538, 0.451]], marco: [0.19, 0.86, 0.5], html: () => `${arriba("Microscopio")}${P.senal("Gira aquí", 0, 0, "der")}<div class="lado">${vistas(["Completo", "Objetivos", "Platina", "Luz"], 0)}${medida("Aumento", "40", "×")}${guia("micro", 2)}</div>` },
  { id: "mesa", nombre: "Mesa", tema: "claro", lado: true, fondo: "#fafafa", senal: [[0.345, 0.748], [0.572, 0.59]], marco: [0.36, 0.72, 1], html: () => `${arriba("Separar una mezcla")}<div class="avisos">${P.aviso("cuidado", "Antes de encender", "Lentes puestos y cabello recogido.")}</div>${P.senal("Arrastra el vaso", 0, 0)}<div class="lado">${vistas(["Todo", "Balanza", "Filtrar", "Evaporar"], 2)}${medida("Cápsula vacía", "40.0", "g")}${guia("mesa", 1)}</div>` },
  { id: "ocular", nombre: "Ocular", tema: "oscuro", lado: true, fondo: "#0f1014", marco: [0.02, 0.42, 1], html: () => `${arriba("Cebolla")}<div class="lado"><div class="mandos ocu">${P.pestanas("Objetivo", ["4×", "10×", "40×"], 1, "sobre")}${P.desliza("Enfoque", { v: 38, uni: " %", clase: "sobre ahora" })}</div>${medida("Aumento", "100", "×")}${P.guia({ n: 7, de: 13, titulo: "Enfoca a 10×", texto: "Gira despacio el tornillo chico hasta que las células se vean nítidas.", estado: "mini" })}</div>` },
];

const esc = $("#escenario"), angosta = () => esc.clientWidth < 900 || esc.clientWidth < esc.clientHeight;
const foto = (id, cel) => `fondos/${id}-${cel ? "cel" : "pc"}.webp`;
// encuadra la foto como lo haría la cámara del instrumento y pone la señal sobre su pieza
function encuadrar(caja, q) { const img = $(".escena img", caja), s = $(".senal", caja), E = $(".escena", caja), W = img.naturalWidth, H = img.naturalHeight, w = E.clientWidth, h = E.clientHeight; if (!W) return;
  let z = Math.max(w / W, h / H), y = (h - H * z) / 2; const cel = img.src.includes("-cel"), lado = $(".lado, .portada", caja);
  if (cel && q.marco) { const [a, b, min] = q.marco, arr = 70, alto = h - (lado ? lado.offsetHeight : 0) - arr; z = Math.max((w / W) * min, Math.min(w / W, alto / ((b - a) * H))); y = arr + alto / 2 - ((a + b) / 2) * H * z; if (min === 1) y = Math.min(0, Math.max(h - H * z, y)); }
  // en PC, si la franja de B deja la escena más baja que la foto, la foto entra completa en vez de recortarse
  if (!cel && h / H < (w / W) * 0.97 && !caja.classList.contains("con-panel")) { z = h / H; y = 0; }
  // en el proyector con A la tarjeta es ancha: la cámara se corre para que la pieza que se toca quede libre
  const x = caja.dataset.tamano === "proyector" && caja.dataset.direccion === "a" && q.lado ? -w * 0.02 : (w - W * z) / 2; img.classList.toggle("corta", W * z < w - 2); img.style.setProperty("--izq", x > 2 ? 0 : 1); img.style.transform = `translate(${x}px, ${y}px) scale(${z})`; if (s && q.senal) { const [fx, fy] = q.senal[cel ? 1 : 0]; s.style.left = `${x + fx * W * z}px`; s.style.top = `${y + fy * H * z}px`; } }
// en el celular y en el proyector un aviso y la guía no compiten: mientras hay aviso, la guía se guarda en su renglón
const justa = (caja = esc) => caja.dataset.tamano === "proyector" || (caja === esc && angosta());
function minimizar(si, caja = esc) { const g = $(".guia", caja); g.dataset.estado = si ? "mini" : ""; $(".baja", g).setAttribute("aria-expanded", String(!si)); }
function montar(caja, q, cel) { caja.className = `ax pantalla p-${q.id}${q.lado ? " con-lado" : ""}`; caja.style.background = q.fondo; caja.innerHTML = `<div class="escena"><img alt="" src="${foto(q.id, cel)}"></div>${q.html()}`; if ((cel || justa(caja)) && $(".avisos .aviso", caja)) minimizar(true, caja); const img = $("img", caja); img.onload = () => { if (caja.contains(img)) encuadrar(caja, q); }; encuadrar(caja, q); }
function pintar() {
  const q = PANTALLAS[S.p], tema = S.tema || q.tema;
  Object.assign(cuerpo.dataset, { direccion: S.d, tema }); cuerpo.toggleAttribute("data-nitido", S.nitido);
  Object.assign(esc.dataset, { direccion: S.d, tema, tamano: S.proy ? "proyector" : "" }); esc.toggleAttribute("data-nitido", S.nitido);
  montar(esc, q, angosta()); cuerpo.style.setProperty("--foto", `url(${foto(q.id, innerWidth < 700)})`);
  for (const s of document.querySelectorAll(".sala .pantalla")) Object.assign(s.dataset, { direccion: S.d }), s.toggleAttribute("data-nitido", S.nitido), encuadrar(s, PANTALLAS[1]);
}

// ---------------------------------------------------------------- catálogo
const EST = [["Normal", "", {}], ["Encima", "es-encima", {}], ["Presionada", "es-presionada", {}], ["Elegida", "", { "aria-pressed": "true" }], ["Apagada", "", { disabled: true }], ["Cargando", "", { "aria-busy": "true" }], ["Con teclado", "es-foco", {}]];
const estados = (f, min = 150, quitar = []) => `<div class="estados" style="--min:${min}px">${EST.filter(([n]) => !quitar.includes(n)).map(([n, c, o]) => `<div>${f(c, o, n)}<span class="nom">${n}</span></div>`).join("")}</div>`;
const muestra = (t, h, viva = false) => `<div class="muestra ${viva === true ? "viva" : viva || ""}">${t ? `<h3>${t}</h3>` : ""}${h}</div>`;
const seccion = (id, t, p, h) => `<section id="${id}"><h2>${t}</h2><p>${p}</p>${h}</section>`;
const color = (v, n, tinta = "var(--tinta)") => `<div style="background:var(${v});color:${tinta}">${n}</div>`;
$("#catalogo").innerHTML = [
  seccion("botones", "Botones", "El acento marca lo único que toca hacer ahora, así que hay uno por pantalla. Lo elegido va en tinta. Todos miden 48 px o más y se comprimen al tocarlos.",
    muestra("Principal", estados((c, o) => P.boton(o["aria-busy"] ? "Abriendo…" : "Entrar", { clase: `principal ${c}`, ...o }), 200, ["Elegida"])) +
    muestra("Secundario, sobre la escena", estados((c, o) => P.boton("El salón", { clase: `sobre ${c}`, ...o })), true) + muestra("Secundario, dentro de una hoja", estados((c, o) => P.boton("¿Por\u00a0qué?", { icono: "porque", clase: c, ...o }), 160), "lisa") +
    muestra("De ícono", estados((c, o) => P.icono("Ajustes", "ajustes", { clase: `sobre ${c}`, ...o }), 110), true) + muestra("De regresar", estados((c, o) => P.boton("Biblioteca", { icono: "regresar", clase: `sobre regresar ${c}`, ...o }), 160, ["Elegida"]), true)),
  seccion("guiame", "Guíame", "El paso, cuánto falta y qué hacer. La flecha de color no está en la tarjeta: está sobre el instrumento, donde se toca. Al cumplirse, el paso se marca solo. La tarjeta se guarda en un renglón.",
    `<div class="rejas">${muestra("En curso", guia("micro", 2), true)}${muestra("Hecho", guia("micro", 1, { estado: "hecho" }), true)}${muestra("Con una nota", guia("mesa", 1, { nota: "Vas bien: ahora inclina el vaso despacio." }), true)}${muestra("Guardada", guia("mesa", 0, { estado: "mini" }), true)}</div>` +
    muestra("La señal", `<div style="position:relative;height:120px">${P.senal("Gira aquí", 0, 0).replace('class="senal "', 'class="senal " style="left:90px;top:80px"')}</div>`, true)),
  seccion("avisos", "Avisos", "Cada uno tiene figura, palabra y trazo propios. El de peligro lleva una franja rayada y se entiende en blanco y negro.",
    `<div style="display:grid;gap:12px;max-width:560px">${P.aviso("logro", "Paso 24 completo", "La tela quedó centrada sobre el tripié.")}${P.aviso("cuidado", "Cuidado: está caliente", "La cápsula se toma con las pinzas para crisol.")}${P.aviso("peligro", "Peligro: cierra el gas", "Hay gas abierto y ninguna flama.", P.boton("Cerrar el gas"))}</div>`),
  seccion("por-que", "¿Por qué?", "Tres escalones que se abren uno por uno: qué pasó, por qué, y lo que sirve para siempre.", `<div class="rejas">${muestra("Al abrir", P.porque(POR.papel, 1), true)}${muestra("Completo", P.porque(POR.oscuro, 3), true)}</div>`),
  seccion("pregunta", "Pregunta", "Equivocarse no lleva rojo ni tache: dice «Todavía no», da una pista y deja intentar otra vez.", `<div class="rejas">${muestra("Tócala", P.pregunta(PREG), true)}${muestra("Todavía no", P.pregunta(PREG, 0), true)}${muestra("Correcto", P.pregunta(PREG, 1), true)}</div>` + muestra("Una opción", `<div data-quieta>${estados((c, o, n) => P.opcion("Evaporación", { clase: c, ...o, "aria-pressed": null, elegida: n === "Elegida" }), 220)}</div>`, "lisa")),
  seccion("controles", "Controles", "Deslizador, interruptor, pestañas y calidad. Lo prendido se nota por posición y palabra, además del tono.",
    muestra("Deslizador, sobre la escena", estados((c, o, n) => P.desliza("Luz", { v: n === "Elegida" ? 70 : 40, uni: " %", clase: `sobre ${n === "Elegida" ? "ahora" : ""} ${c === "es-foco" ? "" : c}`, foco: c === "es-foco" ? c : "", disabled: o.disabled, "aria-busy": o["aria-busy"] }), 230, ["Cargando"]), true) +
    muestra("Interruptor", estados((c, o, n) => P.interruptor("Sonido", { clase: c === "es-foco" ? "" : c, foco: c === "es-foco" ? c : "", checked: n === "Elegida", disabled: o.disabled, "aria-busy": o["aria-busy"] }), 200)) +
    muestra("Pestaña", estados((c, o, n) => P.pestanas("Ejemplo", ["Balanza", "Filtrar"], n === "Elegida" ? 0 : 1, "sobre", { 0: { clase: c, disabled: o.disabled, "aria-busy": o["aria-busy"] } }), 210), true) + `<div class="rejas" style="margin-top:18px">${muestra("Selector de calidad", P.calidad(0))}</div>`),
  seccion("datos", "Medidas, tabla y gráfica", "La cifra se lee a tres metros. La gráfica se recorre con el dedo o con las flechas, y siempre tiene su tabla.",
    `<div class="rejas">${muestra("Lectura", P.lectura("Masa en el platillo", "49.2", "g", `${ic("bien")}Quieta: ya puedes anotarla`))}${muestra("Lectura cambiando", P.lectura("Masa en el platillo", "48.7", "g", `<span class="girando" style="width:16px;height:16px"></span>Espera a que se quede quieta`))}${muestra("Sin dato", P.lectura("Masa en el platillo", "—", "g", `${ic("otra")}Pon algo en el platillo`))}</div><div class="rejas" style="margin-top:18px">${muestra("", graf())}${muestra("", tabla())}</div>`),
  seccion("cuaderno", "Cuaderno y reporte", "El cuaderno junta lo observado y lo medido. El reporte está al final de esta página y se imprime en blanco, sin fondos ni color.",
    `<div class="rejas"><div class="superficie cuaderno densa"><h2 class="tit">Mi cuaderno</h2><div><div class="entrada"><img alt="Células de cebolla en el ocular" src="fondos/ocular-cel.webp"><h3>Cebolla a 100×</h3><p>Se ven paredes y núcleos.</p></div><div class="entrada"><span class="cifra">92 %</span><h3>Sal recuperada</h3><p>9.2 g de 10.0 g · ejemplo</p></div></div><div class="barra-pie">${P.boton("Escribir", { icono: "lapiz" })}${P.boton("Ver el reporte", { icono: "imprimir", clase: "ve-reporte" })}</div></div><div class="superficie densa">${panelAjustes()}</div></div>`),
  seccion("sistema", "Confirmar, esperar y fallar", "Una confirmación dice qué se pierde, y el botón repite la acción. Un error dice qué pasó y qué hacer, sin culpar a nadie.",
    `<div class="rejas">${muestra("Confirmación", `<div class="superficie densa dialogo">${dialogo()}</div>${P.boton("Abrirla de verdad", { clase: "abre-confirma", style: "margin-top:16px" })}`, true)}${muestra("Carga", P.estado("carga", "Preparando el microscopio", "Ya casi: faltan las lentes.", `<div class="avance" role="progressbar" aria-label="Carga" aria-valuenow="64" aria-valuemin="0" aria-valuemax="100" style="--v:.64"><i></i></div>`), true)}${muestra("Error", P.estado("error", "No llegó el microscopio", "Se cortó la conexión. Lo que hiciste sigue guardado en este aparato.", P.boton("Volver a intentar", { icono: "otra" })), true)}</div>`),
  seccion("proyector", "Proyector", "Una sola perilla agranda letra, botones y trazos. En una imagen de 1.5 m de ancho, las mayúsculas del texto miden 2.5 cm y las cifras, 9 cm. Las flechas de la tarjeta se guardan: el paso se cambia con el teclado o el control de presentaciones.", `<div class="sala"><div class="pantalla ax" data-tamano="proyector" data-tema="claro"></div></div>`),
  seccion("fundamentos", "Fundamentos", "Todo sale de variables en fundamentos.css. Cambiar una cambia todas las piezas.",
    muestra("Color", `<div class="colores">${color("--acento", "Acento", "#fff")}${color("--tinta", "Tinta", "var(--tinta-reves)")}${color("--hoja", "Hoja")}${color("--hoja-2", "Hoja 2")}${color("--hoja-3", "Hoja 3")}${color("--bien-suave", "Bien", "var(--bien)")}${color("--ojo", "Cuidado", "#0d1015")}${color("--peligro-suave", "Peligro", "var(--peligro)")}${color("--otra-suave", "Todavía no", "var(--otra)")}</div>`) +
    muestra("Letra: Inter en cinco tamaños", `<div class="letras"><p style="font-size:var(--t-cifra);font-weight:750;letter-spacing:-.05em;line-height:1.1">49.2 g</p><p style="font-size:var(--t-grande);font-weight:800;letter-spacing:-.04em">Encabezado 36</p><p class="tit">Título 23</p><p>Texto 18, para todo lo que se lee.</p><p style="font-size:var(--t-chica);font-weight:600">Rótulo 15, solo para nombres cortos</p></div>`) +
    `<div class="rejas" style="margin-top:18px">${muestra("Espacios", `<div class="medidas">${[4, 8, 12, 18, 28, 44].map((v) => `<div><i style="width:${v}px;height:${v}px"></i>${v}</div>`).join("")}</div>`)}${muestra("Radios", `<div class="medidas">${[["--r-control", "Control"], ["--r-chico", "Chico"], ["--r-tarjeta", "Tarjeta"]].map(([v, n]) => `<div><i class="rad" style="border-top-left-radius:min(var(${v}),76px)"></i>${n}</div>`).join("")}</div>`)}</div>` +
    muestra("Íconos: un trazo y un punto. El punto es lo que se toca o a donde se llega", `<div class="iconos">${Object.keys(ICONOS).map((n) => `<div>${ic(n)}${{ guia: "guía", mas: "más", grafica: "gráfica", lapiz: "lápiz", porque: "por qué", mudo: "sin sonido", otra: "repetir" }[n] || n}</div>`).join("")}</div>`)),
].join("");
function panelAjustes() { return `<div class="panel-cabeza"><h2 class="tit">Ajustes</h2>${P.icono("Cerrar ajustes", "cerrar", { clase: "cierra" })}</div><div class="ajustes"><div class="renglon"><span><b>Letra</b></span>${P.pestanas("Letra", ["Normal", "Grande", "Muy grande"], 0)}</div>${P.desliza("Volumen", { v: 40, uni: " %" }).replace('class="desliza "', 'class="desliza " style="padding:0"')}${P.interruptor("Menos movimiento", { nota: "La física no cambia." })}${P.interruptor("Contraste alto")}<div class="renglon"><span><b>Calidad</b><small>Automática elige la mejor para este aparato.</small></span>${P.calidad(0)}</div></div>`; }
function dialogo() { return `<h2 class="tit" id="confirma-t">¿Empezar de nuevo?</h2><p style="margin-top:8px">Se vacía la mesa y regresas al paso 1. Lo que anotaste en el cuaderno se queda.</p><div class="barra-pie">${P.boton("Seguir donde voy", { clase: "no" })}${P.boton("Empezar de nuevo", { icono: "otra", clase: "si-va" })}</div>`; }

$("#reporte").innerHTML = `<p class="ejemplo">Ejemplo con datos inventados</p><h1>Separación de mezclas</h1><p>Reporte de práctica</p><div class="a-mano"><span>Nombre (se escribe a mano)</span><span>Grupo</span><span>Fecha</span></div>
  <h2>Qué se quería saber</h2><p>Cuánta sal se puede recuperar de una mezcla de sal, arena y agua.</p><div class="dos"><div><h2>Qué se midió</h2>${P.tabla("Masas en gramos", ["Medida", "Masa (g)"], [["Sal al inicio", "10.0"], ["Cápsula vacía", "40.0"], ["Cápsula con sal seca", "49.2"], ["Sal recuperada", "9.2"]])}</div><div><h2>Resultado</h2>${P.lectura("Sal recuperada", "92", "%")}<p>9.2 g ÷ 10.0 g × 100</p></div></div><h2>Gráfica de otra práctica, caída libre</h2><div style="max-width:420px">${graf()}</div><h2>Qué concluyo</h2><div class="renglones"></div><p class="imprime" style="margin-top:28px"></p>`;
$("#reporte .imprime").innerHTML = `<span class="ax" data-direccion="b" data-tema="claro">${P.boton("Imprimir", { icono: "imprimir", clase: "imp" })}</span>`;
$("#confirma").innerHTML = dialogo();

// ---------------------------------------------------------------- la tira
$("#direccion").outerHTML = P.pestanas("Dirección", ["A", "B"], S.d === "a" ? 0 : 1).replace('class="pestanas "', 'class="pestanas" id="direccion"'); $("#pantalla").outerHTML = P.pestanas("Pantalla", PANTALLAS.map((q) => q.nombre), S.p).replace('class="pestanas "', 'class="pestanas" id="pantalla"');
$("#direccion").children[0].setAttribute("aria-label", "A, vidrio líquido"); $("#direccion").children[1].setAttribute("aria-label", "B, tinta y vidrio");
$("#opciones").innerHTML = P.interruptor("Cambiar claro y oscuro", { id: "o-tema" }) + P.interruptor("Sin desenfoque", { id: "o-nitido", nota: "Para equipos lentos" }) + P.interruptor("Tamaño de proyector", { id: "o-proy" });
const medirSala = () => $(".sala").style.setProperty("--zoom", $(".sala").clientWidth / 1280);
addEventListener("elegida", (e) => { const t = e.target.parentElement; if (t.id === "direccion") { S.d = "ab"[e.detail]; pintar(); } if (t.id === "pantalla") { S.p = e.detail; pintar(); scrollTo(0, 0); } if (t.closest("#escenario .mandos:not(.ocu)")) t.parentElement.classList.remove("abierto"); });
addEventListener("change", (e) => { if (e.target.id === "o-tema") S.tema = e.target.checked ? (PANTALLAS[S.p].tema === "claro" ? "oscuro" : "claro") : ""; else if (e.target.id === "o-nitido") S.nitido = e.target.checked; else if (e.target.id === "o-proy") S.proy = e.target.checked; else return; pintar(); });
let antes = angosta(); addEventListener("resize", () => { medirSala(); if (antes !== angosta()) { antes = angosta(); pintar(); } else encuadrar(esc, PANTALLAS[S.p]); });

// ---------------------------------------------------------------- la pantalla responde como lo haría el instrumento
let volver;
const abrir = (html) => { volver = document.activeElement; esc.insertAdjacentHTML("beforeend", html); esc.lastElementChild.classList.add("panel"); esc.classList.add("con-panel"); encuadrar(esc, PANTALLAS[S.p]); $(".panel .cierra", esc)?.focus({ preventScroll: true }); };
const cerrar = () => { $(".panel", esc)?.remove(); esc.classList.remove("con-panel"); encuadrar(esc, PANTALLAS[S.p]); volver?.focus?.({ preventScroll: true }); };
function paso(dir, hecho) { const id = PANTALLAS[S.p].id, lista = PASOS[id], g = $(".guia", esc); if (!lista || !g) return; const n = +g.dataset.n, k = lista.findIndex((x) => x[0] === n), pon = (j) => { g.outerHTML = guia(id, (j + lista.length) % lista.length); };
  if (!hecho) return pon(k + dir); g.dataset.estado = "hecho"; $(".senal", esc).hidden = true; setTimeout(() => { if (!g.isConnected) return; pon(k + 1); $(".senal", esc).hidden = false; }, 1100); }
esc.addEventListener("click", (e) => {
  const c = (s) => e.target.closest(s);
  if (c(".baja")) requestAnimationFrame(() => encuadrar(esc, PANTALLAS[S.p])); if (c(".panel .cierra")) return cerrar(); if (c(".avisos .cierra")) { c(".aviso").remove(); if (justa()) minimizar(false); return encuadrar(esc, PANTALLAS[S.p]); } if (c(".senal")) return paso(1, true); if (c(".antes")) return paso(-1); if (c(".sigue")) return paso(1);
  if (c(".porque-abre")) return abrir(P.porque(PANTALLAS[S.p].id === "mesa" ? POR.papel : POR.oscuro)); if (c(".abre-ajustes")) return abrir(`<section class="superficie densa" aria-label="Ajustes">${panelAjustes()}</section>`);
  if (c(".acerca")) { c(".mandos").classList.add("abierto"); $(".mandos .pestana[tabindex='0']", esc).focus(); return; }
  const s = c(".suena"); if (s) { const si = s.getAttribute("aria-pressed") !== "true"; s.setAttribute("aria-pressed", si); s.innerHTML = ic(si ? "sonido" : "mudo"); }
  if (c(".portada .boton")) $("#pantalla").children[1].click();
});
addEventListener("keydown", (e) => { if (e.key === "Escape" && $(".panel", esc)) cerrar(); const d = { PageDown: 1, PageUp: -1 }[e.key]; if (d && S.proy) { e.preventDefault(); paso(d); } });
for (const [t, si] of [["pointerdown", true], ["pointerup", false], ["pointercancel", false]]) addEventListener(t, (e) => { if (!si || e.target.closest?.("#escenario .escena")) esc.classList.toggle("apartada", si); });
addEventListener("click", (e) => { if (e.target.closest(".abre-confirma")) $("#confirma").showModal(); if (e.target.closest("#confirma .boton")) $("#confirma").close(); if (e.target.closest(".ve-reporte")) $("#reporte").scrollIntoView(); if (e.target.closest(".imp")) print(); });
montar($(".sala .pantalla"), PANTALLAS[1], false); medirSala(); pintar();
