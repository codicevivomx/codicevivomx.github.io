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

(se llena al final)

## Bugs

(se llena conforme salen)
