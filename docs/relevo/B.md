# Relevo · carril B · unidad, célula, Clasifica, Vacunas y «El canal» (23 dic 2026)

**Quién soy:** chat B. **Carpeta:** `C:\Users\Gato\Documents\biblioteca-B`. **Rama:** `unidades/lo-vivo-motores` (única a la que se sube; sin main,
sin force, sin PR). Todo desde la raíz de esa carpeta.

## Hecho
1. **Unidad «Lo vivo, de cerca», célula, Clasifica y Vacunas** con Tlamatini, Amatl y Caquiztli. Los que no aplican, con su razón, en
   `<pieza>/motores.json`. `npm run revisar:motores`: unidad, Clasifica y Vacunas 3 de 3; célula 3 de 5 (faltan Maitl y Ollin).
2. **Al día** con `origin/integracion/ronda-3` (Tlamatini y Amatl 1.1.0). La unidad y la célula cargan `kit/tlamatini.css`.
3. **«El canal»**: `docs/el-canal.md`, investigación y diseño. Sin código ni modelos.

## Falta, en orden
1. **Interfaz de F.** `docs/adoptar-interfaz.md` no existe todavía en `origin/diseno/pagina` (último commit visto: cc6938f4). Cuando esté:
   primero la unidad, con capturas a 360, 390, PC y proyector. Las otras tres, solo cuando Gato apruebe la unidad.
2. **«El canal»**: esperar las tres decisiones de Gato (sección 11). Luego comprobar la lista de la sección 12. No programar antes.
3. **Célula:** Ollin espera a D (pedido 15). Maitl, a que sirva para una mesa 2D (A).
4. **Paramecio** (`sub-paramecio/`): 0 de 6 motores. D pide declarar los que no aplican. Nadie lo ha encargado todavía.

## Decisiones vigentes de Gato
- No inventar una paleta. Nada nuevo en crema, beige, amarillo pálido, papel, café ni sepia. Los colores de estas piezas ya están en un bloque
  por pieza (`--u-…` en la unidad, `--cl-…` en Clasifica, `--va-…` en Vacunas y el inicio de `comun/interfaz.css` en la célula): cambiar la interfaz es cambiar esos bloques.
- No tocar `plantilla/interactivos/kit/`, el microscopio ni archivos de otros carriles. Lo que haga falta va en «Pedidos» de `docs/carriles/B.md`.
- No borrar archivos sin su OK. Repo público: sin datos personales, sin el nombre de la escuela, solo muestras.
- Dato sin fuente = «verificar». Las piezas no se marcan en `docs/temas.md` hasta integrar.
- Mediciones pospuestas: se anotan en `docs/medidas-pendientes.md` y se reporta «rendimiento sin medir».
- Semáforo: una ficha por chat, turnos de 10 minutos, solo lo que cambió. Suites completas, en GitHub.

## Decisiones que esperan a Gato
- «El canal»: qué pasa al quitar un eslabón, qué canal se muestra y qué se hace con la ficha «Red trófica y carbono».
- ¿`sub-celula-vegetal/index.html` puede abrir ya la versión final (`c/`)?

## Sin probar
Celular de verdad, sonido con el oído, proyector, y el recorrido completo de la unidad a 390 (a 360 pasó, antes de Tlamatini 1.1.0).

## Pedidos abiertos (detalle en `docs/carriles/B.md`)
- **A:** el revólver no gira con el dedo por el ocular (d); a 360, `demo.css` corta el texto del botón negro (18); «unir A con B» (21).
- **D:** ósmosis para Ollin (15); módulo de redes (19).
- **E:** predicción que se repite en Vacunas (17); comparación «no se sabe» y página de red (20).
- **G:** agua vista desde abajo y medidas del canal de hoy (22).

## Errores que ya costaron tiempo
- La marca del turno debe nombrar solo mis pruebas (`probar-motores`, `captura-clasifica`). `captura-` a secas alcanza las de otros.
- `gh` no está instalado: usar `npm run -s github`, y `-- --detalle <trabajo>` para un fallo. Pocas consultas: el cupo es de todos.
- `kit/paneles.js` pone `top` en línea a los avisos: por eso `.aviso` lleva `top: auto !important` en Clasifica.
- La biblioteca de tesis `ru.dgb.unam.mx` no responde; la misma tesis abre en `tesiunamdocumentos.dgb.unam.mx`.
- Las capturas `plantilla/biblioteca/capturas/piloto-*` sin seguimiento no son mías: no agregarlas.

## Comandos (desde la raíz)
- Tablero de motores: `npm run revisar:motores` (sin turno). También `revisar:sonido`, `revisar:duenos`, `revisar:ajustes`, `armar:revisar`.
- Con Chrome: `CARRIL=B node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "<marca>" "<comando>"`; `--estado` muestra la fila.
- Pruebas de motores: `probar-motores.mjs`, en `unidad-lo-vivo-de-cerca/pruebas/` y en `sub-celula-vegetal/pruebas/`; ancho con `ANCHOS=360,390`.

## Qué leer
Esta hoja, `docs/lecciones.md`, `docs/el-canal.md` y las dos últimas notas de `docs/carriles/B.md`. Para la interfaz, el documento de F cuando exista.

## Siguiente paso exacto
`git fetch origin && git ls-tree -r --name-only origin/diseno/pagina docs | grep adoptar-interfaz`. Si aparece, leerlo y aplicarlo a la unidad.
Si no, esperar las tres decisiones de «El canal».
