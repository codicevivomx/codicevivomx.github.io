# Caquiztli · el motor de sonido

Sexto motor del kit, junto a Ollin (física), Maitl (agarre), la cámara, Guíame y Tlamatini. *Caquiztli*: «sonido» en
náhuatl. §1–§6 son el diseño del 16 dic; §0 es lo que se construyó el 17 dic, con un cambio de Gato que manda sobre el
diseño donde choquen.

## 0. Lo construido (17 dic) · el motor elige, Gato solo veta

Cambio de Gato sobre §3.2: **nadie elige archivos**. Cada evento declara de qué es y qué pasa (material · acción); cada
sonido del banco lleva las mismas dos etiquetas; el motor elige el mejor de forma fija.

| Archivo | Qué es |
|---|---|
| `kit/caquiztli-nucleo.js` | vocabulario (14 materiales en 5 familias, 25 acciones con clase y prioridad; «apagar» desde el 18 dic, para `cerillo.apaga` y `flama.apaga` de C: la sala aún no tiene sonido para ella y `revisar:sonido` lo avisa), la elección y la mezcla. Sin DOM: lo usan el navegador y la CI |
| `kit/caquiztli.js` | `crearSonido({ pieza })` → `S.suena(hecho, { fuerza })`, `S.mueve(hecho, delta, rapido)`, `S.registro()`; `vetarEnAparato(lista)`. Debajo sigue `kit/sonido.js` |
| `kit/sonidos/eventos.js` | **la única declaración**: `"microscopio/pinza.cierra": "metal · golpe"` |
| `kit/sonidos/banco.js` | GENERADO por `hacer-banco-sonidos.mjs` desde la sala (`candidatos.json`) y el catálogo viejo; las etiquetas de cada objeto de la sala están en ese script (`ETIQUETAS`) |
| `kit/sonidos/vetos.js` | archivos que Gato vetó para todos. Los de un solo aparato: `kit/ajustes.js` (`sonidosVetados`) |
| `kit/sonidos/guiones.js` | qué debe oírse en cada paso de Guíame, por pieza |
| `kit/caquiztli.d.ts` | sus tipos para el modo estricto (Ollin): si cambia la interfaz, se cambia ahí también |
| `fuentes/revisar-caquiztli.mjs` | la revisión de la CI (`npm run revisar:sonido`, en `revisar.yml`) |

**Cómo elige** (`elegir` en el núcleo):
1. Solo entran sonidos con la **misma acción**: un golpe nunca suena con un archivo de giro (cruce imposible por
   construcción, y la CI lo revisa igual).
2. Puntos: material igual 4, misma familia 2.
3. Empate: un número fijo sacado de `material|acción|archivo` (FNV-1a, «hash por cita»): mismos vetos → mismo sonido,
   en node y en cualquier navegador; barajar el banco no cambia nada.
4. **Mismas etiquetas, mismo sonido** (Gato, 17 dic: se retira la regla del 12 dic «cada objeto su sonido, sin
   reciclar»): «vidrio · golpe suave» suena igual en todos los instrumentos. La revisión lo informa, no falla.
5. Lo vetado no entra; el siguiente mejor con las mismas etiquetas toma su lugar (en todos los eventos que lo usaban).

Fuera del banco quedan los genéricos reciclados (`kit/sonidos/clic`, `vidrio`, `interruptor`, `agua`): un archivo para
objetos de distinta acción no puede garantizar que no se cruce.

**Mezcla** (§3.4, en el núcleo): volumen parejo (misma ganancia para todos; `sonido.js` ya iguala cada archivo por su
RMS), tono ±2 % en los golpes, hasta 4 efectos a la vez (uno de mayor prioridad corta al más débil; uno menor no
entra), el mismo efecto no se repite antes de su `cada`, avisos uno a la vez con cola de 2, continuos anotados al
empezar. Todo queda en el registro (anillo de 500, `window.__caquiztli.registro()`), con `motivo` si no sonó:
`apagado`, `sin_sonido`, `repetido`, `lleno`, `cortado`, `espera`, `cola_llena`, `no_declarado`.

**La CI falla si:** un evento se queda sin sonido; un archivo suena para eventos de distinta acción (también tras vetar
cualquiera de los elegidos); la elección cambia al correrla otra vez o al barajar el banco; `banco.js` no está al día con
la sala; una pieza toca un evento que no declaró; o las reglas de la mezcla fallan. Avisa de eventos declarados que
nadie toca; informa cuáles suenan igual.

**Continuos que siguen a Ollin** (18 dic, §3.3). El sonido sale del mismo número que el dibujo:

```js
S.seguir("vaso.hierve", deOllin(M, "vaso", "burbujeo"));                                // hervor: qué tan fuerte hierve (0–1)
S.seguir("quemador.arde", deOllin(M, "quemador", "util_W"), { curva: [0, 0, 1200, 1] });   // flama: watts → nivel
S.seguir("bureta.gotea", () => gotasPorSegundo, { curva: [0, 0, 5, 5] });                  // goteo: golpes por segundo
```

- Continuo (girar, deslizar, burbujear, sisear, arder…): la curva `[x0, y0, x1, y1]` da el nivel 0…1; suena en bucle
  con ese volumen y se anota solo al entrar (con su nivel) y al salir (`termina`).
- Efecto (gotear, burbuja…): la curva da golpes por segundo; un acumulado fijo los reparte cuadro a cuadro (mismo
  número, mismos golpes) y una pausa larga no suelta ráfaga (tope de 4 por cuadro).
- Un solo `requestAnimationFrame` para todos; pestaña oculta o `callar(true)`: todo a 0. Ejemplo que corre: la página
  de Ollin (`interactivos/ollin/`, el hervor del vaso).
- Ollin ya da `burbujeo` (18 dic): qué tan fuerte hierve, 0–1, del vapor que sale (1 = 0.2 g/s, `BURBUJEO_G_S` en
  `kit/ollin/termico.js`; es una escala para el sonido, no física medida).
- Ollin ya da el gas del mechero (18 dic, térmico 1.2.0), en la vista del quemador: `gas_sale` 0–1 (lo que sale por la
  boca según la llave, prendido o no), `gas_g_s` y `gas_suelto_g` (lo que no ardió, junto a la boca). Recetas para C:

  ```js
  S.seguir("gas.sisea", deOllin(M, "mechero", "gas_sale"));                                  // siseo de la boquilla
  S.seguir("flama.arde", deOllin(M, "mechero", "potencia_W"), { curva: [0, 0, 250, 1] });     // flama (potencia útil)
  S.seguir("gas.suelto", deOllin(M, "mechero", "gas_suelto_g"), { curva: [0, 0, 0.09, 1] });  // olor/peligro: gas sin arder
  ```

  Llamarada (19 dic, térmico 1.3.0): `M.cuando("llamarada", "mechero", (e) => …)` llega una vez al prender con gas
  suelto inflamable (`e.dato` = fracción de gas, 0.021 a 0.095); `M.ver("mechero").gas_inflamable` lo anticipa.

  Calada y sopla (19 dic, térmico 1.4.0): ya no quedan mudas ni se cortan al momento. Con «calada» `potencia_W` es
  baja (15 % de la azul) y con «sopla» es la mitad durante 2.5 s; `se_apaga_en_s` dice cuánto le queda a la que sopla.

  El rugido de la flama azul es la misma potencia con `tipo_de_flama === "azul"`. El gasto máximo es de calibración
  («verificar», medición T8).

**Sonido por paso de Guíame** (§3.5). `crearSonido({ pieza, paso: () => título del paso })`: cada renglón del registro
lleva su paso. `kit/sonidos/guiones.js` dice qué debe oírse en cada paso (`espera`, `nunca`, `siempreNunca`) y
`revisarSonido(registro, guion, { pasos })` (núcleo) da las fallas con evento y paso. Lo que habría sonado con el sonido
apagado cuenta como sonado (las suites van sin audio). Ejemplo: grupo `guia` de `captura-demo.mjs` (6 pasos del
microscopio recorridos con el dedo). La CI revisa que los eventos de los guiones estén declarados.

**Qué falta de §3:** la sala por evento (ahora la sala sirve para escuchar y vetar) y el reloj acelerado de Ollin
(los continuos no bajan a la mitad arriba de ×4).

**Para C** (pasar una pieza): agregar sus eventos a `kit/sonidos/eventos.js`; `const S = crearSonido({ pieza })`;
cambiar cada `sonarObjeto("p/x")` por `S.suena("x.hecho")` y cada `roceMovido("p/x", d, r)` por
`S.mueve("x.hecho", d, r)`; quitar su `declararSonidos`; `npm run revisar:sonido`. Ejemplo: microscopio y estereoscopio.

Fuente del diseño: el texto del encargo (cuatro reglas, §2). No encontré un plan aparte en `Descargas\amoxtli-docs`
(busqué «Caquiztli», «sexto motor» y «sala de sonidos»): si existe con otro nombre, hay que cotejarlo con esto.

## 0.1 Primero el objeto (25 dic, Caquiztli 2.1.0) · **sin aprobar: Gato decide de oído**

Encargo de Gato: «siento que no estamos logrando los sonidos». Por ahora solo cambia la probeta (`probeta-modelo`).

- **El evento dice su objeto** en `kit/sonidos/objetos.js` (`PEDIDOS`): objeto, contra qué y tamaño. La fuerza va en `S.suena(…, { fuerza })`, que
  también acepta `objeto`, `contra` y `tamano_cm` en el momento. Sin toma de ese objeto, o mientras baja, suena «material · acción» (§0).
- **Tomas** (`GRUPOS`): cada una en su archivo, empieza en su golpe y nunca sale dos veces seguidas. Se cortan con `hacer-objetos.mjs`.
- **Fuerza:** suave se oye apagado; fuerte, brillante. **Tamaño:** más chico que lo grabado, más agudo.
- **Verter:** `S.seguir("agua.vierte", () => caudal, { aire: () => cm })`. `aire` son los cm que quedan arriba del agua; la nota es la de un tubo
  cerrado de ese largo y sube al llenarse. Sin `aire`, la nota queda fija.
- **Interfaz:** un solo toque, con otra nota para elegir, bien, todavía no y aviso (`INTERFAZ`).
- **Salida clara:** estos sonidos no pasan por el filtro general (−8 dB desde 2.5 kHz y paso bajo de 5 kHz), que apagaba el vidrio y las gotas.
  Las demás piezas siguen con él.
- **Revisión:** `npm run revisar:objetos` falla si un golpe tarda más de 30 ms, si dos objetos comparten archivo o si falta un crédito CC0.
- **Para oírlos:** `interactivos/oir-probeta/`, o un solo archivo con `empaquetar-oir.mjs`. La liga no tiene grabación: la que suena está calculada.
- **Al conectar la probeta (E, si Gato aprueba):** pasar `aire` en `vierte.js` y usar un evento de interfaz para la respuesta equivocada de
  `practica.js`, que hoy toca `vidrio.toca`.
- **De dónde bajar más:** freesound y BigSoundBank piden que los programas no bajen sus audios; los baja una persona.

## 1. Qué hay hoy y por qué no alcanza

Hoy el sonido vive en `kit/sonido.js` y cada pieza lo llama a mano:

| Qué existe | Dónde | Cómo se usa |
|---|---|---|
| Salida única con limitador, volumen recordado | `kit/sonido.js` | automático |
| Sonido por objeto | `sonarObjeto("pieza/objeto", fuerza)` + `kit/sonidos/catalogo.json` | la pieza lo llama donde quiere |
| Roce de mandos continuos | `roce()`, `roceMovido()` | la pieza le pasa la velocidad |
| Bucles (flama, hervor) | `bucle(nombre, on, vol)` | la pieza decide cuándo prende y apaga |
| Lo que Gato elige | `interactivos/sala-sonidos/` → `kit/sonidos/elecciones.json` (hoy vacío) | manda sobre el catálogo |
| Revisión | `revisar-sonidos.mjs` | falla si dos objetos comparten archivo o falta crédito |

Problemas que esto deja:

1. **La pieza decide cuándo suena.** El mismo hecho («la pinza cierra») suena en tres lugares del código del
   microscopio; si se agrega un cuarto camino, se olvida el sonido o suena dos veces.
2. **El catálogo es por objeto, no por lo que pasó.** «mechero/cerillo» suena igual al sacarlo, al rasparlo sin prender
   y al prender (cambiando solo el volumen).
3. **Los continuos los lleva la pieza.** El hervor de separación suena cuando la página dice, no cuando Ollin dice que
   hierve: pueden no coincidir (hierve en la gráfica y no se oye, o al revés).
4. **Nada revisa que los sonidos no se encimen.** El limitador evita que truene, pero dos avisos a la vez se oyen como
   ruido, y ninguna suite lo ve.

## 2. Las cuatro reglas del encargo

1. Las piezas **declaran eventos con nombre**; no eligen archivo ni deciden volumen.
2. **Un solo catálogo** evento → sonido, y el sonido lo elige Gato en la sala de sonidos.
3. Los **sonidos continuos** (flama, hervor) salen del **estado de Ollin**, no de la pieza.
4. La **suite registra los eventos por paso** y falla si un sonido **se cruza** con otro.

## 3. Diseño

### 3.1 Eventos con nombre

Un evento es algo que pasó y que se oiría en la mesa real. Nombre: `pieza/cosa.hecho`, en minúsculas y sin acentos.

```
mechero/cerillo.sale        mechero/cerillo.raspa        mechero/cerillo.prende
microscopio/pinza.cierra    microscopio/revolver.encaja  balanza/pesa.asienta
kit/aviso.error             kit/paso.hecho               maitl/objeto.cae
```

La pieza solo hace esto, en el único lugar donde el hecho ocurre (donde cambia el estado, no donde se dibuja):

```js
const S = crearSonido({ pieza: "mechero", eventos: ["cerillo.sale", "cerillo.raspa", "cerillo.prende", "llave.tope"] });
S.suena("cerillo.prende");                    // pasó
S.suena("llave.tope", { fuerza: 0.4 });       // fuerza 0…1: qué tan fuerte fue el golpe (opcional)
```

- `eventos` es la **declaración**: lo que la pieza puede emitir. Emitir uno no declarado es un error en pruebas y un
  silencio en producción (nunca truena).
- La pieza **no** pasa archivo, volumen, tono ni duración: eso es del catálogo.
- Los motores emiten los suyos sin que la pieza intervenga: Maitl (`maitl/objeto.toma`, `.pone`, `.cae`,
  `maitl/control.suelta`), Ollin (§3.3), Guíame (`kit/paso.hecho`), los avisos (`kit/aviso.error`).
- `vibrar()` se queda donde está: la vibración es del gesto (la mano), no del catálogo. Queda abierta la pregunta de si
  un evento debe poder traer su vibración (§6).

### 3.2 El catálogo: evento → sonido

Un archivo, `kit/sonidos/eventos.json`, que reemplaza a `catalogo.json` y absorbe `elecciones.json`:

```json
{
  "mechero/cerillo.prende": { "sonido": "cerillo-prende-2", "gan": 0.8, "clase": "efecto", "elegido": "2026-12-20" },
  "mechero/cerillo.raspa":  { "sonido": "lija-corta",       "gan": 0.5, "clase": "efecto", "varia": 0.06 },
  "kit/aviso.error":        { "sonido": "aviso-suave",      "gan": 0.7, "clase": "aviso" },
  "ollin/hierve":           { "sonido": "hervor",           "clase": "continuo", "de": "burbujeo", "curva": [0, 0.15, 1, 0.9] },
  "balanza/pesa.asienta":   { "sonido": null, "pendiente": "falta grabarlo" }
}
```

- `sonido`: archivo de `kit/sonidos/` (o `<pieza>/sonidos/`), sin extensión. `null` = todavía no hay: no suena y la
  revisión lo lista como pendiente (no falla, salvo con `--estricto`).
- `elegido`: la fecha en que **Gato** lo eligió en la sala. Sin `elegido`, el sonido es provisional (lo puso un carril).
  Regla: **ningún carril cambia un sonido con `elegido`**; se propone en la sala y Gato decide.
- `clase` decide cómo convive con los demás (§3.4): `efecto`, `aviso`, `continuo`, `voz`.
- La regla de hoy se conserva: dos eventos distintos no comparten archivo, salvo que el catálogo diga
  `"igual_que": "otro/evento"` (el mismo hecho en dos piezas: el cerillo del mechero y el de separación).
- La **sala de sonidos** cambia de «objeto → candidato» a «evento → candidato»: lista los eventos declarados por cada
  pieza, deja oír cada candidato **en su contexto** (reproduce el paso de la práctica que lo dispara, no el archivo
  suelto) y descarga `eventos.json` completo. Lo que Gato eligió ahí es lo único que entra con `elegido`.

### 3.3 Los continuos salen del estado de Ollin

Un sonido continuo no se «prende»: **sigue a un número** del estado, cuadro a cuadro.

```json
"ollin/flama":  { "sonido": "flama-gas", "clase": "continuo", "de": "potencia_W",  "curva": [0, 0, 1200, 1], "tono": [0, 0.9, 1200, 1.1] },
"ollin/hierve": { "sonido": "hervor",    "clase": "continuo", "de": "burbujeo",    "curva": [0, 0.15, 1, 0.9] },
"ollin/gas":    { "sonido": "siseo-gas", "clase": "continuo", "de": "gas_suelto",  "curva": [0, 0, 1, 0.6] }
```

- `de` es un campo de la **vista** que Ollin ya publica para cada objeto (`M.ver(id)`); `curva` convierte su valor
  en volumen, y `tono` (opcional) en velocidad de reproducción.
- Caquiztli lee la vista una vez por cuadro, igual que el dibujo. Así lo que se oye y lo que
  se ve son el mismo número: si la flama se ve azul y fuerte, se oye fuerte; si Ollin dice que dejó de hervir (con su
  histéresis de 1 s, `docs/motor.md` §4.3), el hervor se va en ese momento, no cuando la página se acuerde.
- Entrada y salida con rampa (150 ms por omisión) para que no haga clic; volumen 0 sostenido 2 s → el nodo se apaga.
- Reloj acelerado (×4, ×16): los continuos **no** se aceleran; por arriba de ×4 bajan a la mitad y los efectos de un
  solo golpe se agrupan (uno por tipo cada 250 ms de reloj real). Si no, evaporar a ×16 es una ráfaga.
- Pausa, pestaña oculta o pieza en «Conocer»: todos los continuos a 0 con rampa.
- Lo que se pedía a Ollin ya está (18 dic): `burbujeo` del contenido, y `gas_sale`, `gas_g_s` y `gas_suelto_g` del
  quemador; `potencia_W` ya estaba.
- Los eventos de Ollin de una sola vez (`se_agrieta`, `proyecta`, `ebullicion_violenta`, `alambre_rojo`) pasan por el
  mismo camino que los de la pieza: Caquiztli se suscribe a `M.eventos()` y los busca como `ollin/<evento>`.

### 3.4 Qué pasa cuando dos sonidos coinciden

Esto es lo que hoy nadie decide. La regla va por `clase`:

| Clase | Qué es | A la vez | Si llega otro |
|---|---|---|---|
| `continuo` | flama, hervor, gas, roce | uno por fuente | se mezclan; bajan 6 dB mientras suena un `aviso` o `voz` |
| `efecto` | un golpe, un clic, una gota | hasta 4 | el mismo evento no se repite en menos de su `cada` (120 ms por omisión) |
| `aviso` | error, logro, paso hecho | **uno** | el nuevo espera a que acabe el anterior (cola de 2; el tercero se descarta y se anota) |
| `voz` | narración (cuando exista) | **una** | la nueva corta a la anterior con rampa de 80 ms |

**Cruce** (lo que la suite castiga): dos sonidos de clase `aviso` o `voz` sonando a la vez, o el mismo `efecto` dos
veces dentro de su `cada`. Que un efecto suene sobre un continuo **no** es cruce: así suena una mesa.

### 3.5 El registro y la suite

Caquiztli lleva una bitácora en memoria (anillo de 500 entradas), encendida siempre y barata:

```js
S.registro() → [{ t: 12.34, evento: "mechero/cerillo.prende", clase: "efecto", sonido: "cerillo-prende-2",
                  dura: 0.42, paso: "cerillo", sono: true, motivo: null }, …]
// motivo si no sonó: "apagado" | "sin_sonido" | "repetido" | "cola_llena" | "no_declarado"
```

- `t` es el reloj de la práctica (el de Ollin), no el de la pared: la bitácora es **determinista** y se puede comparar
  entre corridas aunque el sonido esté apagado (en las suites no hay audio: se registra lo que **habría** sonado, con
  la duración que el catálogo guarda de cada archivo).
- `paso` es el paso de Guíame vigente cuando ocurrió.

Qué revisa la suite de cada pieza, con una función común `revisarSonido(registro, guion)`:

1. **Por paso, los eventos esperados.** El guion de la pieza dice qué debe oírse en cada paso
   (`{ paso: "cerillo", espera: ["mechero/cerillo.sale", "mechero/cerillo.prende"], nunca: ["kit/aviso.error"] }`).
   Falla si falta uno, y dice cuál y en qué paso.
2. **Ningún cruce** (§3.4): falla con los dos eventos, sus tiempos y el paso.
3. **Ningún evento no declarado** y ninguno declarado que jamás se emitió en toda la suite (sonido muerto).
4. **Continuos coherentes:** en cada muestra del registro, el volumen del continuo es el que la curva da para el valor
   de Ollin en ese instante (tolerancia 5 %). Atrapa el «hierve pero no se oye».
5. **Nada suena con el sonido apagado** ni en «Conocer» (el registro lo marca con `motivo: "apagado"`).

`revisar-sonidos.mjs` (sin navegador) se queda con lo estático: archivos que existen, créditos CC0, eventos sin sonido,
eventos declarados por una pieza que no están en el catálogo, y `elegido` sin tocar por nadie que no sea Gato (compara
contra `main`).

## 4. Interfaz propuesta (resumen)

```js
// kit/caquiztli.js  (kit/sonido.js queda debajo: es quien de verdad toca el AudioContext)
crearSonido({ pieza, eventos, ollin?, guiame? }) → S
S.suena(evento, { fuerza? })     // pasó algo
S.cuadro(dt)                     // una vez por cuadro: sigue los continuos de Ollin
S.registro() · S.vaciarRegistro()
S.callar(on)                     // pausa, «Conocer», pestaña oculta
S.quitar()
```

Reglas de la casa que se heredan: obedece solo al volumen de Ajustes (con 0, silencio; con más, suena desde el primer toque; 23 dic); ninguna información depende solo del sonido; una sola salida con
limitador; nada truena si falta un archivo, un evento o el AudioContext.

## 5. Cómo se llegaría (cuando se apruebe; nada de esto está hecho)

1. `kit/caquiztli.js` + `eventos.json` generado desde `catalogo.json` (cada `pieza/objeto` → `pieza/objeto.suena`, sin
   cambiar un solo sonido). Prueba en node del registro y de las reglas de cruce.
2. Una pieza piloto: **mechero** (tiene efectos, avisos y dos continuos). Su suite estrena `revisarSonido`.
3. Los campos que faltan en la vista de Ollin (§3.3) y los continuos del mechero y de separación.
4. La sala de sonidos por evento y en contexto. Gato elige; entra `elegido`.
5. Las demás piezas, una por commit; al final `sonarObjeto` y `bucle` dejan de exportarse a las piezas.

## 6. Preguntas abiertas para Gato

1. ¿Un evento puede traer su vibración en el catálogo, o la vibración sigue siendo solo del gesto?
2. Con el reloj acelerado, ¿prefieres continuos más bajos (lo propuesto) o silencio total arriba de ×4?
3. ¿La cola de avisos (esperar al anterior) te suena bien, o un error debe cortar a un «paso hecho»?
4. ¿Los sonidos de Maitl (tomar, poner, caer) son uno por material del objeto (vidrio, porcelana, metal) o uno solo?
   Por material pide que cada objeto declare de qué es; Ollin ya lo sabe para los que tienen física.
