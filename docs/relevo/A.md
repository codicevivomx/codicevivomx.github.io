# Relevo · carril A (26 dic 2026, cierre antes de /clear)
Chat A: Maitl, Tlahcuilo, Caquiztli, microscopio y Yollotl. Manda `Documents/CLAUDE.md`, luego el último mensaje de Gato o del coordinador. Historia: `docs/relevo/archivo/A.md` (no leer al empezar).
**Espera:** el siguiente encargo lo da el coordinador nuevo. No empieces nada antes.

## Ramas y carpetas (todo subido)
| Rama | Commit | Carpeta |
|---|---|---|
| `motores/blanco-frio` (este relevo) | revisar y unir **`9d418754`**; lo posterior solo es relevo | `Documents/biblioteca-a-manos` |
| `motores/yollotl` | `abd56d3e` | carpeta temporal del chat (`…/788534637141/scratchpad/yol`). Si ya no está: `git worktree add` desde la rama |
| `motores/caquiztli-objetos` | `1ad928f2` | `Documents/biblioteca-caquiztli` |
| `motores/reposo-nitido` | `0eefc638` | `Documents/biblioteca-maitl-2` |

El `node_modules` de `a-manos`, `caquiztli` y `yol` es un enlace al de `biblioteca-infografias`: no borrarlo.
Nunca se suben: `css-prensa.txt` (`biblioteca-infografias`, ahí no se trabaja) ni `capturas-sonido/` (`biblioteca-maitl-2`).

## Terminado
- **Blanco frío**, sobre ronda-4 `536146f7`. Último arreglo: la tarjeta del fiel, blanca y con marco de tinta de 0.5 mm (`MARCO` en `kit/pintura.js`, `marcoTinta` en `kit/npr.js`, Tlahcuilo 1.11.1).
- **Yollotl, etapa 1** (0.1.0), sin conectar: `kit/yollotl.js`. Qué hace y qué falta: `docs/yollotl.md`.
- **Lista de cambios para los sonidos**, aceptada por D y E: `docs/propuestas/sonidos-cambios-por-dueno.md` en `motores/caquiztli-objetos`.

## A medias
1. **Blanco frío:** falta el visto bueno del coordinador. Después lo une D, que rehace los armados. No ponerlo al día otra vez salvo que D lo pida. D ya agregó en su copia las sombras de balanza y mechero y el color de grabados del estereoscopio: también hay que verlos.
2. **Sonidos calculados, del 4 al 10 ene (tope 17).** Orden: `piezas/probeta-mide` entra a ronda-4; A sube el motor y los eventos (`liga.raya`, `liga.encaja`, `boton.toca`, `boton.entra`); A pone el puente `kit/pieza/caquiztli.js` en su propio commit y lo revisa D; A pone los diez cambios de la probeta y los revisa E. El encargo completo está en el archivo, «Sonidos de la probeta».
3. **Yollotl, etapa 2:** no empezar. Se conecta después de abrir la fábrica.
4. **Cuadro nítido en reposo:** en espera. No juntarlo con «La aguja, de cerca»: falta repintar la pieza completa.
5. **Después de Yollotl:** pasar al kit la corrección de `grabado_crema` y `grabado_blanco`; pedidos de B y G a Tlahcuilo; que el microscopio quieto no dibuje. El paquete de la USB se rehace antes de entregar una.

## Probado
- **Blanco frío `9d418754`, Chrome de PC:** tarjeta del fiel en molde y balanza a 360, tres niveles, vista a tamaño completo; `probar-lupa-aguja` a 433, tres niveles, bien y 0 dibujos quieta. 12 revisiones sin Chrome bien.
- **`57620ba1`, en la nube (coordinador):** molde a 360 y 1366, prensa 9 de 9, brazos de la balanza 13 de 13. `revisar:lectura` da 279 fallas, las mismas que ronda-4 sin blanco frío.
- **Yollotl:** node, 44 de 44, y falla con cinco errores metidos a propósito. Chrome en la nube con la probeta: tapada 10 s, 0 dibujos y callada; 10 vueltas, 0 tarjetas vivas.
- **Sin ver:** celular real, proyector y Safari; con la tarjeta nueva, dinamómetro, separación y PC; memoria de la tarjeta gráfica con Yollotl; termómetro con el cuadro nítido.
- **Gato no ha oído** el tornillo, la llave, las monedas ni las dos piezas de «¿Cuál es de oro?».

## Decisiones de Gato vigentes
- Blanco frío y contorno de la balanza: aprobados. La tarjeta nueva del fiel, todavía no.
- Yollotl: diseño aprobado, sin cambiar cómo se ve ni cómo se usa nada.
- Sonidos: los seis calculados, solo en la probeta; un motor y un AudioContext; sin sonido de premio ni de error; «¿Cuál es de oro?» suena igual; de suave a fuerte, 12 a 18 dB en piedra y vidrio y 8 o más en liga y gota; las grabaciones quedan de respaldo.
- Fábrica: abre el 31 dic (margen 3 ene) y se prueba el 6 ene. En Chrome pasa primero D; luego C, E y B; luego G; A al final.
- En pausa hasta el 26 feb: personajes, laboratorios oscuros, idea nueva del mechero y la casa. Blender en pausa. Nadie borra archivos.
- Pruebas de Chrome que no midan velocidad: al coordinador. Reportes cortos, con «DECISIÓN PARA GATO» al final.
- No tocar: `kit/ollin/` (D), `kit/cuaderno.js` y `kit/guiame.js` (E), piezas ajenas, el candado de Chrome, `integracion/ronda-*` ni las ramas congeladas (`motores/maitl-2`, `motores/tlahcuilo-retoques`, `motores/microscopio-unidad`).

## Errores que costaron tiempo
- Retirar una ficha justo cuando arranca deja la prueba corriendo sin turno. Ya corregido en `ceder.mjs`.
- No editar una carpeta con ficha en la fila. Una sola espera viva.
- Pedir deluxe no es estar en deluxe: imprimir el nivel que se ve antes de dar por buena la captura.
- Agregar una línea a `kit/versiones.js` cambia el armado de tres piezas aunque no la usen.
- Antes de culpar a mi cambio, comparar con ronda-4 sin él.
- Archivos con CRLF: editar con node y exigir una sola aparición. Con `MSYS_NO_PATHCONV=1`, rutas `C:/…`.

## Comandos
- Fila: `node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs --estado`.
- Con turno, cediendo a D, C, E y B: `MSYS_NO_PATHCONV=1 node C:/Users/Gato/Documents/amoxtli-reunion/herramientas-A/ceder.mjs "<expresión>" "<comando>"`, desde la raíz de la carpeta.
- Al día con ronda-4, una vez y solo si lo piden: `bash …/herramientas-A/aldia.sh`.
- Sin turno, a la vez: `npm run -s lint`, `tipos`, `revisar:versiones`, `revisar:duenos`, `armar:revisar`. Yollotl: `revisar:yollotl`.
- Tarjeta del fiel: `captura-aguja.mjs <carpeta> ligera,alta,deluxe 360`.

## Leer primero
1. `Documents/CLAUDE.md` · 2. este relevo · 3. `docs/propuestas/sonidos-cambios-por-dueno.md` · 4. `amoxtli-reunion/guia-de-sonido.md` · 5. `docs/yollotl.md`
