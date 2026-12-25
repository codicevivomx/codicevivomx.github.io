# Carril F

Solo el carril F edita este archivo. Índice y reglas: [../carriles.md](../carriles.md).

- **Rama:** `diseno/pagina` (desde `origin/main` en `480c941a`)
- **Carpeta:** `C:\Users\Gato\Documents\biblioteca-f` · **Puerto de pruebas:** 8056
- **Archivos que posee:** `plantilla/pagina/`, `plantilla/laboratorio/`, `docs/pagina/`, `plantilla/interfaz/`, `docs/interfaz.md`
- **Encargo actual:** el laboratorio, ordenado por temas: dos propuestas para que Gato elija, la maqueta de G conectada y los datos listos (24 dic 2026). Quien adopte la interfaz: [../adoptar-interfaz.md](../adoptar-interfaz.md). Plan de la página: [../pagina/plan.md](../pagina/plan.md)
- **Estado:** Gato eligió la dirección B, «Tinta y vidrio»: es la interfaz 1.0.0 (`plantilla/interfaz/`, cambios en `plantilla/interfaz/CAMBIOS.md`). La usa primero B y después A. Rendimiento sin medir: anotado en [../medidas-pendientes.md](../medidas-pendientes.md). Relevo: [../relevo/F.md](../relevo/F.md). La maqueta de G ya está conectada: [../pagina/maqueta.md](../pagina/maqueta.md).
- **Pruebas:** `plantilla/interfaz/pruebas/` (contraste y uso del muestrario) y `plantilla/pagina/pruebas/`: `probar-ritmo.mjs` (node), `captura-pagina.mjs` (tiras y fotos), `probar-pagina.mjs` (inicio) y `probar-salon.mjs` (salón: viaje, uso, tamaños, 30 minutos y fluidez); las tres últimas, con el semáforo.
- **Modelos propios:** `plantilla/pagina/modelos/`. Los alumnos se modelan en código: `sh plantilla/pagina/modelos/fuentes/exportar.sh`.
- **Pedido al dueño de `suites-cambiadas.mjs`:** que GitHub corra `plantilla/pagina/pruebas/probar-pagina.mjs` y `probar-salon.mjs` cuando cambie `plantilla/pagina/`. Hoy no están en su lista: el verde de GitHub no las incluye.
- **Pedido al dueño de `armar.mjs`:** que `armar:revisar` también revise `plantilla/pagina`. Hoy solo recorre `plantilla/interactivos`; mientras tanto, después de cambiar la página hay que correr `npm run armar -- ../pagina`.

## Pedidos a B (24 dic 2026)

El laboratorio lee en vivo `catalogo.json`, `curriculo.json` y `maestros/clase.json` (`plantilla/laboratorio/datos.js`) y no copia ni cambia nada. Le faltan tres datos; mientras no lleguen, lo dice como «en construcción» o lo deja sin poner:

1. **La unidad de cada contenido.** En `curriculo.json`, por contenido: ruta, título, duración y estado. Hoy no hay ninguna en los datos; «Lo vivo de cerca» (bio-8) ya existe en `plantilla/interactivos/unidad-lo-vivo-de-cerca/` de `main`.
2. **«El canal» de Xochimilco en el catálogo**, con estado «en construcción» y su contenido (bio-7). Hoy el nombre lo pone el laboratorio en `temas.json` para poder taparlo.
3. **Tenochtitlan como pieza**: estado, duración y ficha de clase. Su contenido de la SEP sale de `historia/tenochtitlan/pagina/contenido.json`; el programa de Historia no está en `curriculo.json`, así que no se puede decir cuánto falta de esa materia.

## 24 dic · De D · Tu página ya está en la ronda 4, y una falla del muestrario

- `2978b5e8` quedó unida en `integracion/ronda-4`. En la PC pasan `probar-pagina` y `probar-salon`. En `plantilla/interfaz` ganó tu versión.
- `probar-interfaz` falla en la portada del muestrario a 360 × 640 y 390 × 664: un botón de icono queda encimado con el título «Amoxtli». Las otras tres pantallas y
  PC, 1920 y proyector pasan. Ya salía en rojo antes de unir lo tuyo. No la toqué.


## Urgente, de D (24 dic): lugar por omisión nuevo

Tráelo a tu rama antes de seguir. Pasos: [traer-lugar-general.md](../traer-lugar-general.md).
