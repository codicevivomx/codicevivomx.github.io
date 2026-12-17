# Bugs de la noche · carril A (16 al 17 dic)

Caza con el mono (`probar-mono.mjs`) en todas las piezas del kit, a 360 × 640, 390 × 844, 412 × 915 y «pc»
(1280 × 800 a DPR 1 **con dedos**: el mono solo sabe tocar; el mouse no se prueba aquí).

Para repetir cualquiera (siempre con el semáforo):

```
node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "probar-mono" "PIEZAS=<pieza> PANTALLA=<pantalla> SEMILLA=<semilla> MONO=3000 node plantilla/modelos/kit-instrumentos/fuentes/probar-mono.mjs"
```

La misma `SEMILLA` + `PIEZAS` + `MONO` + `PANTALLA` repite los mismos gestos. `TRAZA=1` imprime cada gesto y `FUENTE=1`
carga el código fuente para que los errores salgan con línea.

Gravedad: **A** el alumno queda atorado o ve algo falso · **M** se nota y se recupera · **B** detalle.

## Corridas

| Semilla | Pantalla | Piezas | Eventos | Duración | Resultado |
|---|---|---|---|---|---|
| 1 | 360 × 640 | 15 (todas) | 45 538 | 54 min | 4 piezas con falla: microscopio-demo (bug 1), vacunas (bug 2), balanza y separación (nota 1) |

## Bugs

### 1 · [A · arreglado] Microscopio: cerrar el ocular a medio arrastre deja el carro y la cámara en NaN

- **Semilla 1 · 360 × 640 · microscopio-demo · eventos 2162–2172.** Primero `E.carroY` = NaN; 26 eventos después,
  la cámara y `objetivo()` en NaN: la vista 3D queda vacía y no regresa sola.
- **Pasos:** abrir el ocular, poner el dedo en el campo y arrastrar; sin levantarlo, tocar «Volver al microscopio» con
  otro dedo (o que el ocular se cierre por otra vía) y seguir moviendo el primero.
- **Causa:** el campo conserva la captura del puntero; ya oculto mide 0 px y el arrastre calcula
  `um = fov / 0 = ∞`, `0 × ∞ = NaN`. `limitar()` deja pasar NaN, el carro lo guarda y su malla lo pasa a la cámara.
- **Arreglo** (`microscopio-demo/demo.js`): sin campo a la vista, el arrastre termina; `limitarCarro()` regresa a 0
  cualquier número roto. **Prueba:** `captura-demo.mjs`, grupo `urgente`, «cerrar el ocular a medio arrastre…».

### 2 · [B · sin arreglar, dudoso] Vacunas: un cuadro de 2.7 s dentro del microscopio del iframe

- **Semilla 1 · 360 × 640 · vacunas · evento 1919.** «un cuadro tardó 2734 ms», dentro del iframe `micro-marco`.
- **Pasos (los últimos del mono):** «Volver al microscopio», vista «Platina», abrir y cerrar «Controles alternativos»,
  tocar «Conocer».
- **Por qué dudoso:** las corridas usan GPU por software, y en un cambio de vista el microscopio arma texturas y
  contornos. Repetir con la misma semilla; si sale otra vez en el mismo evento, medir en un cel real antes de tocar nada.
  Es de vacunas (C) por el iframe y del microscopio (A) por lo que corre dentro.

## Notas (no son bugs)

1. **Balanza y separación «inservible» al final (semilla 1, 360):** el mono terminó con un panel encima del lienzo (el
   ocular en la balanza, la lista de pasos de Guíame en separación) y no supo cerrarlo. Ya estaba en
   `docs/carriles/C.md` (punto 4 de los pedidos del mono). El mono debería cerrar paneles antes de esa revisión final.
2. **Zoom del navegador al pellizcar sobre un panel:** 34 veces en balanza, 60 en clasifica, 27 en el mechero y 17 en
   separación. Mismo caso que el punto 3 de C.md: verificar en un cel real.
