# PR de A · `motores/tlahcuilo-2` → `main` (Tlahcuilo etapa 2)

Para Gato y el coordinador. **El PR no está abierto**: se abre cuando el coordinador lo apruebe. Título:
«A · tlahcuilo etapa 2 · 23 dic 2026». La rama ya trae main hasta `d41f0b3`. Estado, pruebas, pendientes y propuesta
de carga: `docs/tlahcuilo.md` §12.

## Qué trae

| Commit | Qué es |
|---|---|
| `285a84d` | La pieza baja los paquetes de C con grabados (#88); manifiesto al día |
| `7d3dcc6` | Arreglos de la revisión: sin óvalos de tinta en ligera, cromo de ligera con las bandas del modelo, LED en blanco frío y visible por las dos caras; prueba de tinta fantasma |
| `088c19f` | Armados |
| `d8a7fa8` | El medidor desglosa la carga archivo por archivo |
| `db04616` | Deluxe en el motor: `kit/tinta.js` (tinta en pantalla y cono de luz), subida y bajada solas |
| `f101d1f` | Deluxe en la página: paquete, manifiesto con la luz, botón Deluxe |
| `de78247` | Pruebas: parte 12 (deluxe), tinta fantasma en los tres niveles, el mono recorre tres niveles |
| `a74f735` | Hoja de cuatro columnas en `docs/fidelidad/tlahcuilo-hoja/` |
| `fa242a3` | Paquetes de C con moleteado y 14 bits (`piezas/microscopio-moleteado` `71f4165`), topes a 190 y 280 KB, «célula encontrada» conectada |
| `81739d3` | Documentos (borrador) |
| `dd7d704` | Se trae main |
| `0c7eb9a` | Arreglos de revisar la hoja nueva: alta sin facetado, «calcas» en deluxe, la hoja no dibuja el cono donde no va; `probar-camara` y el mono al día; hoja rehecha |
| `65372de` | Un nivel recién compilado ya no se queda a la vista (`conSolo`); documentos |
| `5c378d9` | Se trae main (microscopio, mechero, separación, balanza y Ollin 2) |
| el último | Segunda revisión: las bandas del cromo ya no hacen anillos sobre «4×» y «0.10», la funda doblada y lo guardado de la mesa llevan contorno, la prueba del tubo ya no falla a ratos; hoja rehecha |

## Cómo probarlo

1. Abre `plantilla/interactivos/microscopio-demo/`. En la barra: **Auto · Ligera · Alta · Deluxe**.
2. Elige Deluxe y prende la luz: bajo la platina se ve el cono rayado. Mueve la intensidad y el diafragma: el cono cambia.
3. Cambia de nivel a media práctica: el paso, la laminilla y el enfoque no cambian.
4. En el ocular, encuentra una célula: aparece el aviso de «célula encontrada» de C.
5. Hoja comparativa (26 cuadros, Blender · ligera · alta · deluxe): `docs/fidelidad/tlahcuilo-hoja/index.html`.

## Pruebas (22 dic)

- En verde sobre el último código: `probar-tlahcuilo` (0 avisos), mono al azar del microscopio con tarjeta de video
  (3 392 eventos, 23 cambios de nivel), lint, tipos y `armar:revisar`.
- Suite del microscopio: ligera 321 ok y 0 fallas; alta 319 ok y 2 fallas; deluxe 319 ok y 2 fallas.
- **Fallas que quedan**:
  - Mono al azar sin tarjeta de video: un cuadro de 2.5 a 3.6 s dentro del ocular (la «trabada» de §11). También sale
    en main dentro de «vacunas» y en la rama de Maitl. Con tarjeta no salió en tres corridas.
  - Con tarjeta, en alta y en deluxe: «Conocer: tocar el tubo» y «planos diatomeas 10×». Ya estaban en la etapa 1
    (`docs/tlahcuilo.md` §11, también en main); no se buscó más su causa. «realista: hoja a 100×» falló una vez en
    deluxe y pasó al repetir la tanda.
- El detalle, prueba por prueba, está en la tabla «Pruebas» de `docs/tlahcuilo.md` §12.

## Lo que hay que saber antes de fusionar

- **La carga no se cambió.** Ligera queda lista a los 9.0 s en 4G lenta (meta 3.5 s). La propuesta con números está en
  `docs/tlahcuilo.md` §12 y se decide con el coordinador.
- **Tres archivos son de C y vienen de su rama sin fusionar**: `microscopio-demo/encontrada.js`,
  `probar-encontrada.mjs` y `revisar-niveles.mjs`. Si `piezas/microscopio-moleteado` entra después, gana su versión.
- **Cromo**: los anillos tipo diana eran un error del sombreado (tomaba mal el «arriba» con la cámara inclinada). Ya
  corregido: el revólver y los objetivos salen con las bandas de la hoja de Blender (cuadros 03, 04 y 07 a 10).
- **Funda doblada**: lleva contorno completo en deluxe y alta; en ligera, solo en las orillas de abajo.
- **Cambios que no estaban en el plan**: en automático, tres cuadros seguidos de más de 250 ms en deluxe bajan a
  alta; alta ya no pinta por cara; en deluxe los grabados planos y la laminilla no reciben tinta de pantalla
  («calcas»). Las calcas suman algunas llamadas de dibujo en deluxe: no se midió cuántas.
- **La tinta de deluxe no quedó limpia**: óvalo sobre el frasco de aceite, anillo en el hueco de la platina,
  moleteado casi negro, contornos dobles y puntos sueltos. Faltan el rebote cálido y el resplandor del diseño.
- **Diferencias con Blender en los tres niveles** (pintor o modelo, no de esta etapa): lista en §12.
- **«Deluxe» no está en Ajustes «Calidad»** (`kit/ajustes.js` no se tocó). Se elige en el selector de la página.
- **No se midió en un cel real**, y la subida sola a deluxe no se probó en un aparato.
- La rama de Maitl (`motores/maitl-2`) también toca `microscopio-demo/demo.js` y su `armado/`: la que entre segunda
  necesita traer main y volver a armar.
- Salió del repo `docs/fidelidad/tlahcuilo-etapa1-hoja.webp`: la reemplaza la carpeta de la hoja.
- No se tocaron las piezas de C, `kit/ollin/`, `kit/cuaderno.js`, `kit/guiame.js`, `kit/ajustes.js` ni `kit/gestos.js`.
