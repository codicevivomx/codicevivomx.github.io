# Carril F

Solo el carril F edita este archivo. Índice y reglas: [../carriles.md](../carriles.md).

- **Rama:** `diseno/pagina` (desde `origin/main` en `480c941a`)
- **Carpeta:** `C:\Users\Gato\Documents\biblioteca-f` · **Puerto de pruebas:** 8056
- **Archivos que posee:** `plantilla/pagina/`, `docs/pagina/`
- **Encargo actual:** página de Amoxtli: botones, alumnos y salón (23 dic 2026). Plan: [../pagina/plan.md](../pagina/plan.md)
- **Estado:** inicio, botones, alumnos y salón construidos y probados en Chrome. Rendimiento sin medir: anotado en [../medidas-pendientes.md](../medidas-pendientes.md). Falta un celular sencillo de verdad.
- **Pruebas:** `plantilla/pagina/pruebas/`: `probar-ritmo.mjs` (node), `captura-pagina.mjs` (tiras y fotos), `probar-pagina.mjs` (inicio) y `probar-salon.mjs` (salón: viaje, uso, tamaños, 30 minutos y fluidez); las tres últimas, con el semáforo.
- **Modelos propios:** `plantilla/pagina/modelos/`. Los alumnos se modelan en código: `sh plantilla/pagina/modelos/fuentes/exportar.sh`.
- **Pedido al dueño de `suites-cambiadas.mjs`:** que GitHub corra `plantilla/pagina/pruebas/probar-pagina.mjs` y `probar-salon.mjs` cuando cambie `plantilla/pagina/`. Hoy no están en su lista: el verde de GitHub no las incluye.
- **Pedido al dueño de `armar.mjs`:** que `armar:revisar` también revise `plantilla/pagina`. Hoy solo recorre `plantilla/interactivos`; mientras tanto, después de cambiar la página hay que correr `npm run armar -- ../pagina`.
