# PR de A · `motores/tlahcuilo-2` → `main` (Tlahcuilo etapa 2)

Para Gato. **El PR no está abierto**: lo abres tú. Título: «A · tlahcuilo etapa 2 · 23 dic 2026».
Sale de main `54804bc`. Estado, pendientes y propuesta de carga: `docs/tlahcuilo.md` §12.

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
| el último | Documentos |

## Cómo probarlo

1. Abre `plantilla/interactivos/microscopio-demo/`. En la barra: **Auto · Ligera · Alta · Deluxe**.
2. Elige Deluxe y prende la luz: bajo la platina se ve el cono rayado. Mueve la intensidad y el diafragma: el cono cambia.
3. Cambia de nivel a media práctica: el paso, la laminilla y el enfoque no cambian.
4. Hoja comparativa (26 cuadros, Blender · ligera · alta · deluxe): `docs/fidelidad/tlahcuilo-hoja/index.html`.

## Lo que hay que saber antes de fusionar

- **La carga no se cambió.** Ligera sigue lista a los 8.9 s en 4G lenta (meta 3.5 s). La propuesta está en
  `docs/tlahcuilo.md` §12 y se decide con el coordinador.
- **El cromo en manchas (punto 1b) está en pausa**: ligera ya lee las bandas, pero ondulan en los objetivos. Se espera
  la versión corregida de C (`piezas/microscopio-moleteado`).
- **Medidas con deluxe y cadena completa de pruebas: pendientes.** La PC estuvo en uso; lo medido ese rato no cuenta.
- **«Deluxe» no está en Ajustes «Calidad»** (`kit/ajustes.js` no se tocó). Se elige en el selector de la página.
- **La tinta de deluxe deja algunos puntos sueltos** en caras planas. Faltan el rebote cálido y el resplandor del diseño.
- **Cambio que no estaba en el plan**: en automático, tres cuadros seguidos de más de 250 ms en deluxe bajan a alta.
  Sin eso, un equipo muy lento nunca bajaba.
- **No se midió en un cel real**, y la subida sola a deluxe no se probó en un aparato.
- Salió del repo `docs/fidelidad/tlahcuilo-etapa1-hoja.webp`: la reemplaza la carpeta de la hoja.
- No se tocaron las piezas de C, `kit/ollin/`, `kit/cuaderno.js`, `kit/guiame.js` ni `kit/ajustes.js`.
