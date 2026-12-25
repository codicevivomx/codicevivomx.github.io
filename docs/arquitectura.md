# Arquitectura de los instrumentos: un dueño por sistema

Regla (13 dic): **cada sistema tiene un solo dueño**, un módulo de `plantilla/interactivos/kit/`. La pieza le pide las
cosas al dueño; no las hace por su cuenta. Los bugs más caros del taller salieron de dos mandos sobre lo mismo: la cámara
del mechero hacía zoom y lo deshacía sin parar porque «Ver todo» de la pieza y el tope del kit se peleaban (12 dic).

`npm run revisar:duenos` lo vigila sin navegador y la integración continua lo corre en cada push.

| Sistema | Dueño (kit/) | Qué hace la pieza | Qué no hace |
|---|---|---|---|
| **Cámara** | `camara.js` (`crearCamara`) | da sus mallas, `lejos()`, `volver()`, `activo()`, `libre(ev)`; mueve la cámara solo por su cauce: `ponerCamara()`, `viajar()` y el paso del viaje en el cuadro (y `ponerCam()` para pruebas) | proyección (`setViewOffset`, `fov`, `zoom`), navegación (`zoomToCursor`, paneo, botones del mouse, toques), topes fuera de crear los controles o de `viajar()` |
| **Toques** | `toques.js` (`elegirToque`, `ordenarToques`, `crearRescate`); `toque-firme.js`, los botones fijos junto a una lista que se desliza | dice qué hay bajo el dedo | decidir por su cuenta entre varias piezas encimadas |
| **Gestos** | `gestos.js` (raspar, verter, pellizcar…) y `dedos.js` (dos dedos son de la cámara) | le pasa los eventos y lee el resultado | reconocer gestos a mano; agarrar un control con el segundo dedo |
| **Agarre** (llevar un objeto con la mano) | `maitl.js` (`crearMano`; la lógica, en `maitl-nucleo.js`) | da objetos, superficies, zonas, el plano de trabajo y la condición; lee los avisos (estándar §17.11) | soltar el objeto por su cuenta, regresarlo a su lugar, mover la cámara con dos dedos ni pintar su sombra o su aro |
| **Sonido** | `sonido.js` + `sonidos/catalogo.json` y `elecciones.json` | `declararSonidos(…)`, `sonarObjeto("<pieza>/<objeto>")` | crear su `AudioContext` ni reproducir archivos sueltos |
| **Paneles** | `paneles.js` (un panel a la vez en el cel) | usa la carcasa común | abrir dos paneles a la vez ni tapar la barra de estado |
| **Etiquetas** | `etiquetas.js` y `rotulos-auto.js` | pinta sus `<span class="rotulo">` en `#rotulos` | acomodar rótulos a mano |
| **Guíame** | `guiame.js`, `senal.js` (flecha), `condicion.js` | escribe los pasos en su `.json` con la gramática del kit | evaluar pasos a mano ni pintar su propia flecha |
| **Calidad** | `calidad.js` | nada: el kit baja lo que se ve en un cel débil | quitar controles, física, sonidos o Guíame (lecciones, regla 4) |
| **Chrome de las suites** | `kit-instrumentos/fuentes/chrome-temporal.mjs` (`abrirChrome`; no está en `kit/`: es del taller, no de la página) | `abrirChrome([...args])` sin `--user-data-dir` | abrir `chrome.exe` con su propio perfil (lo vigila `probar-perfiles.mjs`) |
| **Muestras** | carril A: `microscopio-demo/fotos/` y `estereoscopio/fotos/` (`mosaico.js`, `visor-mosaico.js`) | apunta a esas fotos | tener copia propia de una muestra |

## Cámara: lo que pone el kit (13 dic)

- **Ver todo:** `CAM.verTodo({ objetos, dir, evitar })` encuadra todas las piezas en la franja libre (sin barra, vistas,
  tarjeta de Guíame ni lo que diga `evitar`). Con `marco: true` centra en esa franja aunque `evitar` la achique.
- **Navegación, en todas las piezas sin tocar sus páginas:** la rueda acerca hacia el punto bajo el cursor; doble clic
  sobre un objeto lo encuadra (sobre un lugar libre, vista completa); clic derecho o Shift + arrastrar desplazan la vista;
  en el cel el pellizco acerca hacia el punto entre los dedos (dos dedos no desplazan). El punto que se mira nunca sale de
  la caja de toda la pieza (con 10 % de holgura). Prueba: `probar-navegacion.mjs`.
- **Agarrar con el dedo (14 dic):** el dedo que baja a 20 px o menos de algo que se agarra le llega a la página corrido
  hasta la pieza (y todo el gesto con la misma corrida); doble toque selecciona, y con algo seleccionado el arrastre que
  empieza donde sea lo mueve. Lo hace el kit en la fase de captura de la ventana; la página solo da `libre(ev)` y lee los
  eventos como siempre. Prueba: `probar-agarre.mjs`.
- **Viaje del kit:** `CAM.ir({ p, t }, ms)` mueve la cámara con salida suave; lo corta cualquier gesto. Hoy lo usa el doble
  clic; el siguiente paso es que el `viajar()` de cada pieza sea este (un solo viaje en todo el taller).

## Excepciones documentadas

Cada una está también en `EXCEPCIONES` de `revisar-duenos.mjs`; si deja de hacer falta, el revisor falla para que se quite.

| Regla | Archivo | Por qué |
|---|---|---|
| C5 | `prensa-jeringas/prensa-jeringas.js` | **La prensa.** Su `viajar()` no pide el tope al kit: su tope es `lejos × 1.6`, el doble de «Ver todo», y no entra en la pelea; con `CAM.limites()` en cada viaje se rompía la prueba de doblar la manguera (C, 12 dic). |
| C3 | `microscopio-demo/demo.js` | Marco propio (`setViewOffset` en `proyectar()`): es el original del que salió el marco del kit. Pendiente: pasarlo a `marco: true` (correr la suite completa del microscopio). |
| C2 | `encuadre-piezas/encuadre.js` | Sonda: prueba una pose y regresa la cámara como estaba. Se quita cuando C use `CAM.verTodo`. |

## Reglas del revisor (`revisar-duenos.mjs`)

C1 toda pieza con OrbitControls usa `crearCamara` · C2 la pose solo en el cauce · C3 proyección y navegación solo en el
kit · C4 topes solo al crear los controles o en `viajar()` · C5 con «Ver todo» que se recalcula (`crearEncuadre`),
`viajar()` llama antes a `CAM.limites()` · S1 ninguna pieza crea su `AudioContext`. Revisa los `.js` de las piezas que
importan el kit (las láminas y la prensa hidráulica 2D no lo usan y quedan fuera).

## Ollin, el motor de física (16 dic)

- **Dueño: A.** Vive en `plantilla/interactivos/kit/ollin/`: `nucleo.js` (sin física), `termico.js`, `mates.js`,
  `ambiente.js`, `datos/`. Diseño en `docs/motor.md`; guía para piezas en `docs/ollin-piezas.md`.
- **Un solo dueño del calor:** cuando una pieza use Ollin, su página solo escribe lo que hace la mano (`M.poner`,
  `M.mover`, `M.flama`…) y solo lee (`M.ver`, `M.estado`, `M.cuando`). Ninguna pieza calcula temperaturas ni tiempos de hervor.
- **Hoy ninguna pieza lo usa.** Conectar el mechero y la separación es de C (motor.md §6, fases 2 y 3).
- **Suite:** `probar-ollin.mjs` (node, sin Chrome ni semáforo). Corre en la CI cuando cambia `kit/ollin/`.

## Calidad del kit: tipos y linter (16 dic)

- **`npm run tipos`** — TypeScript revisa el JavaScript del kit **sin cambiarlo de lenguaje** (`tsc --checkJs`, con
  los tipos escritos en comentarios JSDoc). Dos pasadas: `tsconfig.json` (todo `kit/` y la página de prueba de Ollin,
  modo normal) y `tsconfig.estricto.json` (`kit/ollin/`, modo estricto: ningún `any` implícito).
  `tipos/three.d.ts` declara three como «cualquier cosa» (llega por importmap, sin tipos) y `tipos/globales.d.ts`
  los ganchos `window.__…` de las suites.
- **`npm run lint`** — ESLint (`eslint.config.js`) sobre el kit, sus páginas de prueba y sus herramientas
  (`modelos/kit-instrumentos/fuentes/`). Reglas que encuentran fallas: variables sin definir o sin usar, `==`, `var`,
  arreglos con huecos. Las de puro estilo están apagadas.
- **Las dos corren en la CI** en cada push, junto al armado y los dueños. Si fallan, el push sale con ❌.
- **Alcance:** lo del carril A. Las piezas (`interactivos/<pieza>/`) no entran: tienen dueño. Cuando C quiera sumarlas,
  es agregar su carpeta a `include` y a `files`.
- **Al escribir código del kit:** las opciones con valores por omisión se anotan
  `} = /** @type {Record<string, any>} */ ({})`; lo que venga del DOM como `e.target` se anota con su tipo antes de usarlo.
  Código nuevo de Ollin va en estricto: cada parámetro con su `@param`.

## Integración continua (`.github/workflows/revisar.yml`)

- **Cada push:** `npm ci`, `npm run armar:revisar`, `npm run revisar:duenos`, `npm run tipos`, `npm run lint` y las suites de lo que cambió
  (`suites-cambiadas.mjs`: la pieza que cambió → su suite; el kit o three → las del kit; `kit/ollin/` → `probar-ollin.mjs`).
- **Cada PR a main:** lo mismo y **todas** las suites.
- Corre en Windows, como la PC de Gato. En GitHub no hay semáforo: la máquina es solo para eso. En la PC se sigue usando
  `turno.mjs` (lecciones, regla 13).
