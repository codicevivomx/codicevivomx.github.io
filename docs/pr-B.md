# PR de B · `historia/tenochtitlan` → `main`

Para Gato. Se fusiona **después de C**. Título sugerido: **«B · qué trae · 19 dic 2026»**. **El PR no está abierto**:
lo abres tú cuando lo pruebes.

- **Commits:** la rama trae 66 commits propios sobre `main` (con el de este documento) (`git log --oneline --no-merges origin/main..origin/historia/tenochtitlan`).
- **Mezcla:** ya tiene mezclado `main` con el PR #75 de A.
- **`kit/ajustes.js`:** es idéntico al de `main`.

## Qué trae

| Tema | Qué es | Dónde |
|---|---|---|
| **Página «Tenochtitlan, 1519»** | Viaje al deslizar con 11 paradas pintadas. Entre paradas vecinas, la cámara se acerca con relieve 2.5D; en un tramo hay vuelo pintado (video). Luego: «Así creció el Templo Mayor» (8 etapas), corte del templo y «Antes y ahora» (foto del Zócalo CC BY-SA 2.0). Las etiquetas con flecha se calculan desde la maqueta. Tiene modo clase para proyector (`?clase`, flechas, F, B, Esc). Cada dato lleva su fuente con clave y página; lo que no tiene fuente se dice en pantalla. No usa el kit de instrumentos. | `historia/tenochtitlan/pagina/` (receta en su `LEEME.md`) |
| **Boceto de hoja** | Estilo «hoja de libro» para comparar, sin tocar la página. Usa tres paradas reales y botones para elegir disposición, papel (crema, amate, blanco), color de títulos y tamaño de proyector. | `historia/tenochtitlan/boceto-hoja.html` |
| **Pantalla de Ajustes** | Pantalla sobre el almacén `kit/ajustes.js` de A. Grupos Ver, Sonido y Laboratorio, más Avanzadas. Funciona en cel (pestañas), computadora y proyector. Incluye «Preparar para proyector» (con deshacer), «Restablecer todo», la tecla «,» para abrir y teclado o control de presentaciones. Guarda la ciudad, nunca la ubicación. Diseño en `docs/ajustes.md`; boceto viejo en `biblioteca/ajustes-boceto.html`. **Solo la usa su página de prueba**: ninguna pieza la abre todavía. | `kit/ajustes-pantalla.{js,css}`, `interactivos/ajustes/` |
| **Maqueta de Tenochtitlan** (experimental) | Script de Blender que arma la ciudad de 1519 desde `datos.json`, con 6.7 millones de caras y 305 objetos. Saca las vistas que se pintan (`color`, `guia`, `bordes`, profundidad) y la lista anti-IA por vista. Lo que no tiene fuente va en gris o marcado como supuesto. Pasó dos rondas de revisión de A. **Sin la etiqueta `maqueta-final-v3`** (la pone el coordinador). | `historia/tenochtitlan/maqueta.py`, `datos.json`, `fuentes/`, `docs/maqueta-revision.md` (las vistas que saca, `referencias/`, ya no van en el repo) |
| **Recorrido 3D por mosaicos** (experimental) | La ciudad entera en three.js, en tres niveles de detalle por distancia (cerca, medio, lejos). Se descarga lo que hace falta, con calidad Lite en el cel. **Los modelos no van en el repo**: se regeneran con la receta del `LEEME` (Blender + gltfpack). | `historia/tenochtitlan/prueba-3d/` |
| **Docs** | Tabla de fuentes y dudas de Tenochtitlan, bugs de la noche, revisión del sonido de A y de Maitl, inventario de limpieza y bitácora. | `docs/historia/`, `docs/bugs-noche-B.md`, `docs/revision-*-por-B.md`, `docs/revision-maitl.md`, `docs/carriles/B.md` |

## Qué probar (en tu cel, unos 15 min)

1. **Página** (`historia/tenochtitlan/pagina/`): baja con el dedo por las 11 paradas.
   - Entre paradas vecinas la cámara se acerca a la siguiente (de la entrada al frente, vuela en video); si saltas
     varias, entra con disolvencia.
   - Toca una tarjeta: debe traerla a su lugar.
   - Las etiquetas con flecha no deben taparse entre sí.
2. **«Así creció»**: «Ver crecer» y las flechas. **Corte**: el deslizador recorre las 8 etapas. **Antes y ahora**: el
   deslizador entre la pintada y la foto.
3. **Reducir movimiento** (en el sistema del cel): todo debe entrar con disolvencia, sin vuelos ni paralaje.
4. **Modo clase** en la PC con el proyector (`?clase`): flechas o Re Pág/Av Pág, F para pantalla completa y B para
   negro.
5. **Ajustes** (`plantilla/interactivos/ajustes/`):
   - Cambia la letra grande y el alto contraste: se ve al momento.
   - «Preparar para proyector» y luego deshacer.
   - Cierra, recarga: debe recordarse.
   - «Restablecer todo».
6. **Boceto de hoja** (`historia/tenochtitlan/boceto-hoja.html`): elige papel y disposición; es para decidir el estilo,
   no es la página.
7. **3D en tu cel** con el ZIP `Descargas\amoxtli-docs\ciudad-3d.zip`, servido por http (no abre como archivo suelto).
   Anota los fps que marca `?medir`.

## Riesgos

- **Peso en el repo público:** la rama agrega ahora **45.9 MB** en 362 archivos (antes 129 MB).
  - `referencias/` salió del índice el 19 dic (`a3aa685`, decisión de Gato): 329 archivos, 83.2 MB.
  - Sigue en el disco de B, en el historial de la rama y respaldada entera en `Descargas\amoxtli-docs\respaldo-referencias`.
  - Lo que queda y qué más propongo sacar está en «Qué más puede salir del repo», abajo.
- **Imágenes pintadas con IA:** las 12 imágenes pintadas de la página salieron de la maqueta con Higgsfield.
  `revisar-pintada.py` ayuda a comparar, pero no es juez: la revisión final es de ojo.
- **No medido en un cel real:**
  - que el video del vuelo arranque solo al deslizar en iPhone y Android;
  - la carga con datos móviles;
  - el 3D (en la PC: 180 fps, y 38 fps en la emulación de cel sin tarjeta).
- **Vuelos de maqueta entre pintadas:** donde las dos paradas están pintadas, el vuelo se cambia por un acercamiento
  con relieve 2.5D. Un vuelo pintado de verdad costaría créditos.
- **La maqueta cambió después de las pintadas:**
  - Lo que cambió: retícula deformada en las orillas, chinampas al poniente y al norte, adoratorios en el recinto, pueblos
    de la orilla y la orilla poniente movida.
  - Las 12 imágenes pintadas de la página son de la maqueta anterior. Se pintan de nuevo después de que A dé su segunda
    revisión y se ponga la etiqueta.
- **Pendientes de fuente:**
  - los templos con nombre del recinto (Tezcatlipoca, Coateocalli, Cihuacóatl), hasta encontrar fuente abierta;
  - la cita de Calnek 1972 para la retícula deformada, que no se verificó aquí;
  - las medidas que siguen marcadas «supuesto» en `datos.json → medidas_sin_fuente`.
- **Ajustes:**
  - `kit/ajustes.js` es de A y aquí es copia idéntica. Si A lo cambia otra vez, la pantalla lo sigue por nombres
    (`revisar:ajustes` lo cuida).
  - Arreglé 16 avisos de tipos en `kit/ajustes-pantalla.js` (anotaciones JSDoc, sin cambiar lo que hace), para que pase
    `npm run tipos` de la CI.
- **Conflictos con C:** si C fusiona antes, hay que volver a mezclar `main` y correr `npm run armar:revisar`. Archivos
  que podríamos tocar los dos:
  - `docs/carriles/*`;
  - `.gitignore`;
  - `docs/inventario-limpieza.md`.
- **Archivos viejos solo en el disco de B** (fuera del índice; no los borré, falta tu OK):
  - `pagina/relieve.js` y los mapas de profundidad viejos;
  - los mosaicos viejos de `prueba-3d/ciudad/`.

## Qué más puede salir del repo (propuesta; no saqué nada)

Lo que la rama agrega hoy, 45.9 MB:

| Qué | Archivos | MB | ¿Lo usa el sitio? | Propuesta |
|---|---|---|---|---|
| `docs/historia/capturas/` (capturas de la suite de la página) | 127 | 15.4 | No. La suite las rehace en cada corrida. | **Sale.** Que la suite las deje fuera del repo. |
| `pagina/vuelos/` de maqueta (`<parada>-ida/vuelta-960/1280.mp4`) | 40 | 15.2 | **No, hoy no.** Las 11 paradas del viaje están pintadas y entre pintadas la página usa el relieve o el vuelo pintado. Solo vuelven a usarse si una vista regresa a «maqueta». | **Sale.** Se regeneran con `maqueta.py` + `pagina/fuentes/construir.mjs`. Hay que ajustar la suite, que hoy exige que existan. |
| `revision/` (antes, después y 3D, para la revisión de A) | 34 | 1.7 | No. | **Sale después de la segunda revisión de A**, que todavía las necesita. |
| `prueba-3d/` vieja (`index.html`, `prueba-3d.js`, `recinto.glb`, `edificios.webp`, `suelo.webp`, `*-falta.png`) | 7 | 1.5 | No. Es la prueba 3D del 16 dic, que reemplazó `ciudad.html`. | **Sale** (o se queda como muestra; decides tú). |
| `zona-prueba/` (`comparar.html` y `img/`) | 8 | 1.5 | No. Es la comparación de la zona de prueba para pintar. | **Sale.** |
| `pagina/fuentes/originales/zocalo.jpg` (foto original, CC BY-SA 2.0) | 1 | 1.1 | No. La página usa el WebP que sale de ella; el crédito y la licencia van en la página. | **Sale.** |
| Imágenes de maqueta de las 12 vistas ya pintadas (`pagina/img/<vista>-960/1920.webp`) | 24 | 1.0 | No, salvo que se rechace una pintada. | **Se queda**: es el respaldo inmediato y pesa poco. |
| Lo que sí usa la página: imágenes pintadas, relieves, etapas, corte, foto y vuelo pintado | ≈ 60 | ≈ 7 | Sí. | **Se queda.** |
| Código, datos y docs (`maqueta.py`, `datos.json`, `fuentes/`, `docs/`, Ajustes, boceto) | ≈ 50 | ≈ 1.5 | Son la fuente. | **Se queda.** |

**Si sale todo lo propuesto**, la rama agrega unos **9.6 MB** (sale 36.3 MB). En los dos casos de los vuelos y las
capturas hay que tocar la suite de la página: es un commit aparte, cuando lo apruebes.

## Pruebas corridas (19 dic, después de mezclar `main`)

Lo mismo que corre la CI, en node: `armar:revisar` (todo al día), `revisar:duenos`, `revisar:sonido` (520 revisiones),
`revisar:ajustes` (33), `tipos` y `lint`. Todo limpio.

| Suite (Chrome, con el semáforo) | Resultado |
|---|---|
| `probar-ajustes-pantalla.mjs` | sin fallas ni errores en consola; «Preparar para proyector» quita la mano |
| `probar-pagina.mjs` (360, 390, 412 con toques; 1280 y 1920 con mouse; modo clase y «reducir movimiento») | **TODO BIEN**, 240 revisiones (13:18) |
| `probar-ciudad.mjs` (3D) | sin errores en las tres pasadas; ver la tabla de abajo |

| Pasada del 3D | fps (media / 1 % más lento) | Triángulos visibles (máximo) | Llamadas de dibujo (máximo) | Descargado |
|---|---|---|---|---|
| PC, calidad alta | 180 / 172 | 169 k | 16 | 9.2 MB |
| Tamaño de cel, Lite | 179 / 175 | 106 k | 14 | 8.5 MB |
| Cel Lite sin tarjeta | 39 / 26 | 114 k | 14 | 8.5 MB |

**Ojo: la suite de la página es sensible a una PC cargada.** Las dos primeras corridas (11:50 y 12:33) se hicieron con
juegos y Discord abiertos en la PC; el 3D de la PC bajó a 97 fps en la primera.

- **Primera corrida:** se cayó en el modo clase.
- **Segunda:** falló en 3 revisiones de tiempos, a 390 px y en PC:
  - con el dedo, un solo arrastre saltó dos paradas;
  - un acercamiento no se alcanzó a ver;
  - la revisión de la etiqueta.

La página no cambió desde el 17 dic ni carga nada del kit. La tercera, sola, pasó entera. Si la CI la marca en rojo,
primero repetirla.

**Después de sacar `referencias/` (19 dic, 16:54).** Corrí `probar-pagina.mjs` en una copia limpia de la rama
(`git worktree`, sin `referencias/`), como la vería la CI. Resultado: **TODO BIEN**, 240 revisiones. Sin
`referencias/`, la revisión de las etiquetas compara la cuenta aparte con `viaje.json` en lugar de caerse.
