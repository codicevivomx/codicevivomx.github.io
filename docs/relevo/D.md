# Relevo del chat D (motores e integración) · 23 dic 2026

## Dónde está cada cosa

| Rama | Copia local | Qué lleva | Estado |
|---|---|---|---|
| `integracion/ronda-3` (`6a000242`) | `biblioteca-d-integra3` | La ronda 3 completa | Verde en GitHub (corrida #344, 64 min). Lista para el PR |
| `motores/panel` | `biblioteca-d-ollin3` | Panel de motores y «quieto» de Ollin, sobre la ronda 3 | Va en la ronda 4 |

El PR lo abre Gato. Título y descripción: `docs/pr-D.md`.

## Qué entró en la ronda 3

- main con el PR #102 y las ramas `unidades/lo-vivo-motores` (B), `motores/por-que` (E) y `diseno/pagina` (F), en los commits pedidos.
- `revisar:motores` lee la célula final y el código que va dentro del HTML.
- Pruebas nuevas en GitHub: unidad, célula, paramecio, microscopio (`micro-enlace`) y página de F. `micro-seis` entra sola con la rama de A.
- Con PR abierto a main, las pruebas largas corren una sola vez.
- `armar:revisar` cubre la página de Amoxtli.

## Qué falló y cómo quedó

- **`f-pagina` y `f-salon`:** la máquina de GitHub pide «reducir movimiento» y la página abría en pausa. Las pruebas lo fijan al empezar
  y esperan en tiempo de la página. Comprobado repitiendo la falla en la PC.
- **`clasifica`, «Mi cuaderno»:** espera a ver las páginas, no 600 ms.
- **Vidrio de la página:** al ponerle el kit al día se rompió dos veces (nombre repetido `uCentro`; el vidrio del kit ahora son dos capas).
  La segunda **no la vio ninguna prueba, se vio en la captura**. Ya hay una comprobación. Moraleja: tras rearmar, mirar las capturas.
- **`demo-2` y `paramecio-2` (corrida #341):** plazos cortos para una máquina lenta. Ahora esperan la carga y cuentan el reloj de la página.
- No se agregó ninguna falla conocida.

## Qué falta

1. **Ronda 4:** lo nuevo de A (`motores/microscopio-seis`), C (`piezas/quimica-completa`) y B, y `motores/panel`.
2. **Movimiento reducido en GitHub:** las suites que no lo fijan pueden estar corriendo sin animaciones. Fijarlo una vez en
   `probador.mjs` y ver qué aparece. Puede sacar fallas nuevas: hacerlo al principio de una ronda, no al cierre.
3. **Panel:** falta la línea de `arranque.js` en la unidad y la prensa (pedida a B para la unidad), y `VERSION` en Maitl, Tlahcuilo y Caquiztli (pedida a A).
4. **Rendimiento sin medir.** Una sola corrida de todo `docs/medidas-pendientes.md`, con la PC libre.
5. **Reloj controlado:** en pausa. Lo sabido está en `docs/carriles/D.md`, «Punto 6».
6. Sin celular de verdad y sin oír los sonidos.

## Para seguir sin tropezar

- Chrome y Blender, siempre por `turno.mjs`, con `CARRIL=D` y una sola ficha por chat. El turno normal dura 15 min: `clasifica` va sola.
- Resultado de GitHub: `node plantilla/modelos/kit-instrumentos/fuentes/resultado-github.mjs <rama>`. Revisar que el commit sea el último: si aún
  no hay corrida, enseña la anterior. Cada push cancela la que corre; una completa tarda cerca de 70 min.
- `npm run armar` después de cada mezcla, y agregar por nombre los `armado/parte-*.js` nuevos.
- En la PC no hay Python: los arreglos por programa, con node.
- F tiene cambios sin subir en la página: su `armado/` va a chocar. Que traiga la ronda 3 y corra `npm run armar`.

## Inestables en la #344 (fallaron una vez y pasaron al repetir, no ponen en rojo)

- **`clasifica`, «Mi cuaderno»:** volvió a fallar a la primera, con el cuaderno sin abrir. Esperar más **no** era la causa completa: falta ver por qué
  a veces el toque no lo abre (C, con D).
- `paramecio-3` (latidos y vacuola), `demo-1` («Poner laminilla» regresa solo), `ph` (pasos 27 y 28) y `probeta` («justo_37»).
