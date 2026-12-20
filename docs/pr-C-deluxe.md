# C · microscopio deluxe · 20 dic 2026

Rama `piezas/deluxe-microscopio` → `main`. La abre y la fusiona Gato.

## Qué trae

1. **`revisar:duenos` en verde** (`6bb54d1`, va primero): el tope de la cámara sobre la mesa de balanza, dinamómetro,
   mechero, separación y termómetro pasa por `ponerCamara()`. `probar-camara` en termómetro y balanza: TODO BIEN.
2. **Modelo deluxe del microscopio** (`plantilla/modelos/microscopio/microscopio-deluxe.glb`, Tlahcuilo):
   - Objetivos y revólver torneados finos, anillos de color con el código internacional (parejos), grabado legible
     (aumento, apertura, «160/0.17», «Oil») y moleteado en rombos en revólver, macro, micro, carro y luz.
   - Comparado contra un monocular educativo de referencia (`docs/fidelidad/microscopio-deluxe.md`): foco LED bajo
     lente con portafiltros, condensador Abbe con tornillo elevador, iris con laminillas que se cierran, laminilla real
     con cubreobjetos y muestra teñida, y puntas retráctiles con resorte en el 40× y el 100×.
   - Mismos 26 nodos y pivotes; 5 nodos nuevos avisados a A (`docs/carriles/C.md`, 20 dic).
     106.9 k triángulos y 422 KB (tope deluxe: 250 k y 600 KB).
   - **La página todavía no lo carga**: entra con `kit/tlahcuilo.js` (A).
3. **Hoja de render** para aprobar: `docs/fidelidad/microscopio-deluxe-hoja.webp` (12 cuadros).
4. Valores de material para A en `docs/tlahcuilo.md` («Para A»).

## Qué revisar (≈ 5 min, sin celular)

- Abre la hoja: anillo rojo del 4× parejo; moleteado del macro y el micro tan claro como el del carro; zona de la luz,
  iris y las dos laminillas.
- `npm run revisar:duenos` → TODO BIEN.

## Riesgos

- Nada de la página cambia con el modelo (no lo carga aún). El arreglo de la cámara sí toca cinco piezas: solo se
  probó con `probar-camara` en termómetro y balanza; mechero, dinamómetro y separación llevan la misma línea.
- La gota de aceite de la página quedará 0.17 mm dentro del cubreobjetos cuando se cargue el deluxe (aviso a A).

## Commits

`3d3e451` aviso del mono · `1c68c12` modelo deluxe · `ce65aaa` primera hoja · `07abf13` arreglos de Gato ·
`ff820fe` valores para A · `3aa7746` hoja rehecha · `0a53c9a` medidas contra la referencia · `6bb54d1` revisar:duenos ·
`a7c450a` modelo contra la referencia · `b1aad22` hoja de 12 cuadros · `94ffa49` iris abierto por omisión ·
y el de este documento.
