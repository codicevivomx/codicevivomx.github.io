# Relevo · chat B (27 dic 2026)

Modelo: Opus. Nada corriendo. **Espera las decisiones de Gato (abajo).** Lo viejo está en `docs/relevo/archivo/B.md`: no se lee al empezar.

## Dónde trabajo
- **Carpeta:** `C:\Users\Gato\Documents\biblioteca-B`, rama `unidades/entrar-celula`: solo lleva este relevo al día.
- **Copias de trabajo:** en `C:\Users\Gato\AppData\Local\Temp\claude\s\676457683738\scratchpad\`. Todas sus ramas están subidas. Si ya no existen, crea otra con `git worktree add <carpeta> <rama>`.
- **Guiones y capturas viejas:** `respaldo-temporal\` (local, no se sube).

| Pieza | Rama · commit | Copia | Estado |
|---|---|---|---|
| Entrar a la célula, ya con ronda-4 | `unidades/entrar-celula-proyector` · `864fd897` | `wt-arr` | Aprobada el 26 dic; el aviso y la gota, sin su visto bueno |
| Su portada en proyector | `unidades/entrar-celula-proyector` · `a19380c4` (ya incluida) | `wt-arr` | Aprobada por Gato el 26 dic |
| Textos y fichas de maestros | `contenido/celular-escuela` · `ad95e4e6` | `wt-cel` | Sin unir; D avisado, va después de abrir la fábrica |
| El canal | `prototipos/b-el-canal-motores` · `99ceeeaf` | `wt-mot` | Sin unir. Aprobados: estilo «vivo», ajolote, troncos y la pregunta |
| Sal sobre foto real | `prueba/sal-sobre-foto` · `f82929d1` | `wt-sal` | Solo la dirección aprobada. No construir más |
| Estereoscopio «Luces», mesa de célula y paramecio | `4ba0b51b`, `397944b5`, `b24ca909` | – | Ya en ronda-4 |
| Ocular que sube · letra en proyector | `conectar/celula-sube-ocular` · `44c8a539`; `conectar/letra-proyector` · `cb9b4e48` | `wt-sub`, `wt-let` | No están en ronda-4: preguntar a D |

## Hecho el 27 dic (la fábrica está abierta)
- **«Entrar a la célula» ya trae ronda-4** (8c9bb6a3) y su aviso de carga (0c5e4554): `unidades/entrar-celula-proyector` · `864fd897`. No choca con `8ae79a2f`. Falta que D la una.
  - De `kit/` solo entra `cierre.js` (nuevo, la célula lo usa) y sus tres pruebas; lo demás queda igual a ronda-4.
  - La gota pasa por detrás de la pregunta. «Letra grande» se queda en 1.65 desde 1600 px en `comun/`.
  - La gota que regresa: era solo lentitud (0.55 s en la PC; de 2 a 5 s sin tarjeta gráfica). La prueba ya cuenta cuadros.
- **Estereoscopio a 360, paso «tubos»:** `arreglo/estereoscopio-360` · `069c5287`. No choca con ronda-4. Falta que Gato lo vea.
- **Esperan decisión de Gato, sin tocar:** «Seguir» fuera de la pantalla en los oculares (360 × 800 y 390 × 844), la tarjeta sobre placa, enfoque, dioptrías y luz de abajo a 360, y el arrastre de lado con mouse en Clasifica.
- **Sin ver:** iPhone o Safari, celular real, deluxe y alta ya unidas, «grabar-entrar» y «probar-movimiento».

Después: cuando Gato apruebe los textos, rehacer los PDF clase-microscopio, clase-probeta, clase-separacion-de-mezclas, dgest, maestros-borrador y piloto-*. Cuando entre `motores/blanco-frio` (de A), quitar en el mismo cambio `tono.js` y la línea de `P.tinta` del estereoscopio.

## Qué probé
- **Chrome, 26 dic:** Entrar a la célula con toques a 360 y 433, en verde; vista a 360, 433, 1366 y 1920, y en ligera, alta y deluxe. Modo proyector a 1024, 1366 y 1920: nada encimado. Las 41 fichas a 360.
- **Node:** agua, gota, enfoque, moverse y textos, en verde. Lint, tipos, armado y reglas pasan.
- **Sin ver:** celular de verdad, proyector del salón, sonido con el oído, la vibración al tope (la prueba Gato). Rendimiento sin medir en «El canal».
- **Capturas:** `C:\Users\Gato\Documents\amoxtli-reunion\entrar-celula\`.

## Decisiones de Gato vigentes
- Nadie une nada sin su sí. «Terminado» solo lo dice Gato.
- Entrar a la célula: no cambiar viaje, foto ni célula. Tlahcuilo no aplica (razón en `motores.json`). Su portada sin membrana la hace F.
- No cambiar el ajolote ni pulir más el corte de la mesa. Las orillas dentadas del microscopio en ligera: anotadas, no tocar.
- Tlahcuilo «cerca» y «mundo»: solo por escrito, hasta que vea el diseño de Yollotl.
- Textos: proyector del salón primero, celular personal opcional. Las piezas necesitan internet; sin él, solo el microscopio en USB.
- Celular acostado, después. En pausa hasta el 26 feb: personajes, laboratorios oscuros, la casa y la idea del mechero.
- El sistema de diseño no es de B. No borrar archivos: anotarlos. Sin uso: las copias viejas de Ollin en `sub-celula-vegetal/comun/` (esperan su permiso).

## Errores que ya costaron tiempo
- `?captura` detiene el tiempo: lo que se mueve sale congelado. Lo que se mueve se juzga en el recorrido real.
- `?fuente` no es lo que abre el alumno: probar también la versión armada.
- Las hojas de `comun/` son copias: un arreglo en `kit/` no les llega.
- Desde 1600 px la letra ya crece sola a 1.65.
- `npm run armar` toca `plantilla/pagina/armado`: regresarlo con `git checkout --` antes del commit.
- `revisar:motores` no sigue `import()`: el comentario `entrada="entrar.js"` de `index.html` lo declara. No quitarlo.
- El servidor de pruebas sirve desde `plantilla/`. No hay `python`: usar `uv run`.
- Las 12 capturas `plantilla/biblioteca/capturas/piloto-*` sin seguimiento no son de B: no agregarlas.

## Comandos
- Sin turno: `npm run lint`, `tipos`, `armar:revisar`, `revisar:reglas`, `revisar:motores`.
- Con Chrome: `CARRIL=B node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "<marca>" "<comando>"`; la fila, con `--estado`.
- Pruebas en `entrar-celula/pruebas/`: `probar-entrar.mjs <carpeta> 433 ligera`, `probar-proyector.mjs <carpeta>`, `captura-entrar.mjs`.
- Subir: `git push origin HEAD:unidades/entrar-celula`, con `[skip ci]`.

## Leer primero
1. `CLAUDE.md`  2. esta hoja  3. `docs/lecciones.md`  4. la última nota de `docs/carriles/B.md`  5. `plantilla/interactivos/entrar-celula/entrar.js`
