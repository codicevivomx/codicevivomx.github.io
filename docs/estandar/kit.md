# El kit: armar un instrumento nuevo

Parte de [docs/estandar-instrumentos.md](../estandar-instrumentos.md), que tiene el índice. Mandan las [reglas de Gato](../../CLAUDE.md).

## El kit: cómo se arma un instrumento nuevo (modelo + archivo de datos)

Desde el estereoscópico (7 dic 2026) lo común vive en `plantilla/interactivos/kit/`, sacado del microscopio por la regla de
tres (lo que de verdad se repitió). El microscopio ya corre sobre el kit (misma suite en verde) y el estereoscópico
(`plantilla/interactivos/estereoscopio/`) es el primer instrumento hecho con él: es el ejemplo a copiar.

### Lo que pone cada instrumento

| Pieza | Dónde | Qué es |
|---|---|---|
| Modelo | `plantilla/modelos/<id>/fuentes/modelar.py` → `<id>.glb` | Blender por código; nodos `<prefijo>_<parte>` con el pivote en su eje; materiales simples con extras `cv_tipo`, `cv_hex`, `cv_gris` (los pinta `npr.js`) |
| Datos | `plantilla/interactivos/<id>/<id>.json` | la forma de `plantilla/datos-instrumentos/` (carril C, su `README.md`): partes, controles, guía, cuidado, errores, resultado, prueba, niveles, evidencia, fuentes |
| Página | `index.html` + `<id>.js` + `<id>.css` | la cáscara común (`../kit/demo.css`, `tema.css`, `tema.js`) con los mismos ids; el JS conecta modelo, datos y kit, y hace lo propio del instrumento (física, vista por el ocular, sonidos) |
| Pruebas | `plantilla/modelos/<id>/fuentes/captura-<id>.mjs`, `medir-<id>.mjs` | toques reales, Guíame completa, prueba, reto, evidencia; cps con GPU real y CPU ×4 |

### Los módulos del kit

| Módulo | Da | Ids que espera en la página |
|---|---|---|
| `datos.js` | `cargarDatos(url)` y `leerDatos(d, { hechos, cuando, formulas, nivel })` → fichas, orden, alias (`otros_nodos`), controles, pasos con `hecho(s)` ya compilado (y `cadaCuadro` si usa «durante», `pide` si pide respuesta), cuidado, **`guiame`** (cuidado y guía en el orden de `orden_guiame`), **`arranqueGuia`**, errores con **`f`** compilada y `resumenErrores`, preguntas y **retos con `condiciones[j].f`** (las de solo texto: `manual`), `derivar(s)`, `faltan` y `sinEntender` | — |
| `condicion.js` | `compilar(texto)` → función del estado, o `null` si no se entiende | — |
| `resaltado.js` | `crearResaltado({ partes, parteDe, parteEn, camara, lienzo, escena, zonaLibre, titulo, activo, cambio, grosor })` → seleccionar, quitar, colocar (etiqueta con línea), caja; `llenarFicha([nombre, para_que, como, error])` | `etiqueta`, `etiqueta-linea`, `ficha`, `ficha-titulo/sirve/uso/error` |
| `guiame.js` | `crearGuiame({ pasos, sesion, listo, alListo, alCambiarPaso, responder, arranque, aplicar })` → `G` (activa, paso), `reiniciar(v)` (aplica el arranque), `evaluar(s)` (marca sola los pasos en orden), `actual(s)` (control a resaltar, `cadaCuadro`), `llenarLista()`; un paso con `acciones: [[texto, f]]` muestra botones; con `pide` y `responder(variable, valor, paso)` muestra el campo para escribir el número | `pasos`, `paso-num`, `paso-texto`, `paso-acciones`, `pasos-lista`, `pasos-barra-txt`, `pasos-relleno`, `pasos-pastilla` |
| `prueba.js` | `crearPrueba({ preguntas, reto | retos, sesion, abrirResumen, perfecto, repaso, vibrar, aplicar, barajar })` → abrir, mostrarReto, empezarReto, terminarReto(ok), **`revisar(s, { final })`** (condiciones del reto), `irReto(i)`, `actual()`, `reto.activo`; **varios retos** se turnan («Otro reto», «Siguiente reto»); `retoDeDatos(L.retos[i], extras)` arma uno del archivo; `barajar: true` revuelve las opciones (`data-k` = índice del archivo) | `prueba`, `prueba-cuerpo`, `prueba-cerrar`, `reto-reloj` |
| `evidencia.js` | `crearSesion(clave, idsDeErrores)` (localStorage, sin datos personales) → pasos, error(id), pregunta, examen, reto (guarda el `id` del reto), **`anotar(lista, x)`** (datos propios, p. ej. respuestas), **`guardar()`**; **`vigilarErrores(L.errores, { sesion, alEntrar, alSalir })`** → `revisar(s)` cuenta cada error una vez por situación, `reiniciar()`; `filasResumen` + `llenarResumen` | `resumen`, `resumen-lista` |
| `perillas.js` | `crearPerilla(contenedor, { id, nombre, aria, continua }, { activo, mover(id, u), tocar? })`: arrastre vertical o en círculo, rueda, teclado (flechas, Enter); `girarPerilla(el, grados, valor, texto)` | un contenedor (p. ej. `consola`) |
| `respuesta.js` | `campoRespuesta(pide, alResponder)` → formulario con número y unidad (o un botón por opción); `leerNumero("12,4 g")` → 12.4. Lo usa Guíame; la página lo puede poner en un reto | — (clases `kit-respuesta*` en `demo.css`) |
| `movimiento.js` | `crearResorte({ frecuencia, amortiguamiento, min, max, alTope })` → `objetivo`, `paso(dt)`, `quieto()` (fiel, resorte, columna); `crearArrastre({ camara, lienzo, objetos, zonas, alSoltar, activo })` → `arrastrando()`, `poner(objeto, zona)` (para controles alternativos) | — |
| `mezcla.js` | sin three (se prueba en node): `crearContenido(S, { sustancia, mL, gramos })` → agregar, sacar (verter, filtrar), agitar/paso (turbio → se asienta en `reposo_s`), calentar(dt, W)/evaporar (deja la costra), `ph()`, `identificar()`, `apariencia()`, `sedimento()`, `costra()`; `alturaPorVolumen` / `volumenPorAltura` (tabla `nivel_por_volumen`), `phDeMezcla`, `colorDePH(ph, carta)`, `seguir(valor, objetivo, tau, dt)` | — |
| `liquido.js` | `crearLiquido(nodo, { contenido, tabla })` → recorte horizontal al nivel (calibrado con la tabla), tapa por las caras de atrás, `capacidad()`/`exceso()` al inclinar, pico, boca; `verter(origen, destinos, dt, { chorro, guia, piso })` (se conserva todo; derrame si no cae dentro; con `dt = 0` solo predice); `crearChorro(escena)`, `crearGota(nodo, { hasta, ritmo, alLlegar })`, `materialMancha` + `mojar` + `pasoMancha` (tira de pH), `solidoVisible`, `sedimentoAlFrente` | — |

También en `kit/` (desde el 7 dic, con OK de Gato):
- `npr.js`: materiales, contorno y realce; desde el kit v2 también `liquido` (translúcido hasta que `crearLiquido` lo toma), `flama` y `luz` (emisivas, aditivas; la llama ondula con `uTiempo`, que avanza la página);
- `sonido.js`: sonar, alternarSonido, vibrar y luzLED; kit v2: `sonar.pesa`, `tope(f)`, `gota(alto)`, `verter(f)`, `hervor`, `vertido`;
- `tema.css`: fuente, paleta y estilos A/B. La fuente sigue en `microscopio-demo/fuentes/`;
- `tema.js`;
- `demo.css`: la cáscara (portada, barra, vistas, ficha, Guíame, prueba, resumen, ocular).

Blindaje en celular (8 dic, §13):
- `arranque.js` (script normal, antes de `tema.js`): aviso de error desde el arranque y rellenos (`roundRect`, `Array.at`);
- `aviso-error.js`: `instalarAvisos(nombre)`, `reportar(err, donde)`, `proteger(fn, donde)`, `alFallarCarga(que)`; para las pruebas, `window.__avisosError`;
- `lienzo-seguro.js`: `lienzoBlando`, `lienzo` y `contexto2d` (según el modo seguro), `seguro`, `prenderSeguro`, `soltar`, `LADO_MAX`, `conFiltro()`, `medir`, `vigilarNegro`, `vigilarVista3d`;
- `mosaico.js` avisa si no carga la foto o un cuadro.

`microscopio-demo/npr.js` quedó como reenvío de una línea para `plantilla/biblioteca/direcciones/giro.js`, del carril B.
Se borra cuando B cambie su import.

### Pasos para uno nuevo

1. **Modelo** con el instrumento real de referencia (ficha técnica con medidas) en `fuentes/modelar.py`; exportar con
   gltfpack (`-cc -kn -km -ke`) y copiar el `.glb` a la carpeta de la página.
2. **Datos**: copiar la forma de un JSON del carril C. Las condiciones van en texto con los `id` de `variables` y
   `derivadas`; correr `leerDatos` y dejar `faltan` vacío. Lo que quede en `sinEntender` lo da la página en `hechos`.
3. **Página**: copiar `estereoscopio/index.html` (mismos ids) y su JS como base:
   - modelo → `materialNPR`;
   - mapa nodo → control;
   - zonas de toque para lo chico;
   - gestos en el 3D con la cámara quieta mientras el dedo está en un control;
   - un `estado()` con las variables y lo que calcula la página;
   - cada cuadro: `GUIAME.evaluar(estado())`, `ERRORES.revisar(estado())` (`vigilarErrores`) y `PRUEBA.revisar(estado())`;
   - blindaje (§13): `<script src="../kit/arranque.js"></script>` antes de `tema.js`; `instalarAvisos("<nombre>")` al
     inicio del JS; `registrarError` → `reportar`; `vigilarNegro` tras pintar el campo y `vigilarVista3d` tras
     `renderer.render`; ganchos de prueba `sonda3d` y `campoDebe`.
4. **Conocer**: `crearResaltado` + recorrido por `L.orden`; la ficha sale de `L.fichas`.
5. **Pruebas y medidas**: copiar `captura-estereo.mjs` (trae el recorrido de Guíame en 390 × 844 @3 con
   `crearRevisor`) y `medir-estereo.mjs`; medir arranque con `medir-arranque.mjs`
   (`PAGINA=<carpeta>`; si el evento y el gancho no son `<carpeta>-listo` y `__<carpeta>`, `EVENTO=` y `GANCHO=`).

### Condiciones que entiende el kit (para el carril C)

- `y`, `o`, `no`, paréntesis, `== != < > <= >=`, `+ − * × /`, `abs min max piso limitar`, `verdadero/falso/true/false`, `null/nulo`.
- Ids que empiezan con número si los sigue letra o «_» (`10_pesos`); «10 g» y «10g» son números con unidad (g, mg, kg, mL, L, mm, cm, °C, N).
- Las comparaciones aguantan el redondeo: `35.1 == 35 (± 0.1)` es verdadero (kit v2).
- `x entre a y b`; `A == B (± t)`; números con unidad (`10 mm`, `± 0.5 mL`, `°C`).
- `… durante N s` (o `Ns`): la página debe evaluarla en cada cuadro mientras el paso esté activo (el paso trae `cadaCuadro`). `no X durante N s` es «(no X) durante N s».
- Un id que no es variable vale como texto (`placa != cristal`).
- **No entiende** texto libre («platillo limpio», «papel en el bote», «dentro de ± 0.5 °C de t_final», «sin romper»,
  «mientras se vierte»). Dos salidas:
  - volverlo variable (`platillo_limpio`, `papel_en_bote`) y escribirlo con la gramática;
  - o dejarlo como paso que la página marca en `hechos`.
- Errores (`cuando`) y condiciones de retos se compilan igual (kit v2). Lo que no se entiende queda en `sinEntender` con su tipo (`paso`, `error`, `reto`, `derivada`); una derivada con `la_calcula: "pagina"` no cuenta, ni un error con `en_esta_pagina: false` (declarado, pero la página aún no lo simula: queda con `f: null`).
- Revisión de todo el carril C: `node plantilla/datos-instrumentos/revisar-condiciones.mjs <kit>` (carril C) y `node plantilla/modelos/kit-instrumentos/fuentes/probar-kit.mjs` (kit).
