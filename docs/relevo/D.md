# Relevo del chat D (motores e integración) · 24 dic 2026 · ronda 4

## Dónde está cada cosa

| Rama | Copia local | Qué lleva | Estado |
|---|---|---|---|
| `integracion/ronda-3` (`6a000242`) | `biblioteca-d-integra3` | La ronda 3 completa, PR #103 | No se le sube nada. Gato repite los trabajos en rojo |
| `integracion/ronda-4` | `biblioteca-d-ollin3` | La ronda 4, sale de `motores/panel` | En curso |
| `rescate/ronda-4` (`be0e69f9`) | `biblioteca-d` | Lo que dejó la sesión dañada, **sin probar** | Solo respaldo: no se fusiona ni se borra |

## Ronda 4: orden y avance

| Paso | Estado |
|---|---|
| Pedido 17 de C: las pruebas encuentran `/interfaz/`, `/pagina/` y `/contenido/` | Hecho: `kit-instrumentos/fuentes/ruta-servida.mjs`, dueño único |
| «Movimiento reducido» fijado una vez en `probador.mjs` | Hecho. Las suites con Chrome propio no lo heredan |
| E · `motores/por-que` `4eb2d88e` | Unida |
| B · `unidades/lo-vivo-motores` `b24d65e5` | Sigue |
| A · `motores/microscopio-seis`, solo hasta `58b69ada` | Pendiente. Lo que sigue es la interfaz del kit y espera a Gato |
| C · `piezas/quimica-completa` | Pendiente. Usar lo último que haya subido |
| F · `diseno/pagina` `2978b5e8` | Pendiente. En `plantilla/interfaz` gana F |
| G | No entra |

## Los cuatro rojos del PR #103

Ninguno se repitió en la PC, ni con el Chrome limitado a 2 núcleos. Las causas salen de leer el código; **falta verlas pasar en GitHub**.

| Trabajo | Causa probable | Arreglo |
|---|---|---|
| `demo-2` | La página abre el ocular cuando acaban de llegar las texturas; la suite esperaba 2 s fijos y tocaba «Controles alternativos» sin que estuviera a la vista | Espera a que el ocular esté a la vista |
| `mechero-2` | El aviso «Aquí está agrietada» dura 3 s y se leía después de soltar | Se mira mientras pasa el dedo |
| `separacion-2` | El papel tarda en volver al platillo y el dedo caía donde ya no estaba | Espera a que llegue y suelta cuando la sal cayó |
| `paramecio-1` | La etiqueta del macronúcleo llega tarde | La primera parte la corrige B (`c1447e57`); falta «y lo sigue mientras nada» |

## Qué falta del rescate

Panel de motores (reducir en el cel, unidad y prensa), pH (repetir la medida si la tira se vence), ajustes de pruebas y los 50 toques de
«Mi cuaderno». Cada parte se revisa y se prueba sola. Un ajuste de prueba entra solo si corrige la causa. La mezcla vieja de F (`a787f3b5`) no se trae.

## Después de las mezclas

1. Pedidos para D de A, C y E en sus `docs/carriles`.
2. «Mi cuaderno» de Clasifica: buscar la causa sin alargar la espera. En la versión de B el botón pasó a la barra de arriba.
3. Tabla de `revisar:motores`.
4. **El molde:** plan de una página para Gato. No se construye sin su visto bueno. Base: `pieza:nueva` y `plantilla-pieza/`.
5. Rendimiento sin medir; celular real y sonidos, sin probar.

## Para seguir sin tropezar

- Chrome y Blender, siempre por `turno.mjs`, con `CARRIL=D` y una sola ficha por chat; `--integracion` da prioridad. Tope: 15 min.
- Con menos de 20 GB libres no arranca ninguna prueba. El 24 dic Windows agrandó `C:\pagefile.sys` a 30 GB y el disco quedó en 20: solo se recupera reiniciando.
- Resultado de GitHub: `node plantilla/modelos/kit-instrumentos/fuentes/resultado-github.mjs <rama>`. Son 60 consultas por hora para todos los chats.
  Cada push cancela la corrida anterior de esa rama; una completa tarda cerca de 70 min.
- `npm run armar` después de cada mezcla, y agregar por nombre los `armado/parte-*.js` nuevos. `armado/` no se arregla a mano.
- Hay choques que git no marca: B sirve sus suites desde `plantilla/` y E mandaba `/interfaz/` un nivel arriba. Usar `rutaServida`.
- En la PC no hay Python ni `gh`: los arreglos por programa, con node.
