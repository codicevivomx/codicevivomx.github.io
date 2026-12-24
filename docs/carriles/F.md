# Carril F

Solo el carril F edita este archivo. Índice y reglas: [../carriles.md](../carriles.md).

- **Rama:** `diseno/pagina` (desde `origin/main` en `480c941a`)
- **Carpeta:** `C:\Users\Gato\Documents\biblioteca-f` · **Puerto de pruebas:** 8056
- **Archivos que posee:** `plantilla/pagina/`, `docs/pagina/`, `plantilla/interfaz/`, `docs/interfaz.md`
- **Encargo actual:** interfaz 1.0 congelada, entradas que no se traban, ventana con profundidad y laboratorio con luz (23 dic 2026). Quien adopte la interfaz: [../adoptar-interfaz.md](../adoptar-interfaz.md). Plan de la página: [../pagina/plan.md](../pagina/plan.md)
- **Estado:** Gato eligió la dirección B, «Tinta y vidrio»: es la interfaz 1.0.0 (`plantilla/interfaz/`, cambios en `plantilla/interfaz/CAMBIOS.md`). La usa primero B y después A. Rendimiento sin medir: anotado en [../medidas-pendientes.md](../medidas-pendientes.md). Relevo: [../relevo/F.md](../relevo/F.md). La maqueta de G se conecta como dice [../pagina/maqueta.md](../pagina/maqueta.md).
- **Pruebas:** `plantilla/interfaz/pruebas/` (contraste y uso del muestrario) y `plantilla/pagina/pruebas/`: `probar-ritmo.mjs` (node), `captura-pagina.mjs` (tiras y fotos), `probar-pagina.mjs` (inicio) y `probar-salon.mjs` (salón: viaje, uso, tamaños, 30 minutos y fluidez); las tres últimas, con el semáforo.
- **Modelos propios:** `plantilla/pagina/modelos/`. Los alumnos se modelan en código: `sh plantilla/pagina/modelos/fuentes/exportar.sh`.
- **Pedido al dueño de `suites-cambiadas.mjs`:** que GitHub corra `plantilla/pagina/pruebas/probar-pagina.mjs` y `probar-salon.mjs` cuando cambie `plantilla/pagina/`. Hoy no están en su lista: el verde de GitHub no las incluye.
- **Pedido al dueño de `armar.mjs`:** que `armar:revisar` también revise `plantilla/pagina`. Hoy solo recorre `plantilla/interactivos`; mientras tanto, después de cambiar la página hay que correr `npm run armar -- ../pagina`.
