# La luz del laboratorio y el patio de la ventana

Las seis imágenes de `../horneado/` se hacen aquí, por código: sin fotos, sin IA y sin modelos ajenos. Rehazlas si mueves muebles, mesa, ventana o pizarrón. Son tres pasos; los dos primeros, con el semáforo:

1. `node plantilla/pagina/horno/volcar.mjs <carpeta>` saca de la página la geometría del salón y el dibujo del pizarrón.
2. `blender -b -P plantilla/pagina/horno/laboratorio.py -- <carpeta> <salida>` ilumina el cuarto y modela el patio. Con `cuarto` o `fuera` al final hace solo una parte; con `borrador`, rápido y con grano.
3. `node plantilla/pagina/horno/guardar.mjs <salida>` las pasa a webp y revisa el tope de 600 KB.

| Imagen | Qué lleva |
|---|---|
| `frente` | la pared con todo lo que cuelga de ella y el frente del mueble, sin sol directo |
| `luz` | cuánta luz le llega al piso, la mesa, la repisa y la cubierta |
| `sol` | dónde da el sol, en grises: arriba, en la pared; abajo, en lo acostado. Va aparte para poder apagarlo al atardecer. No lo guardes en canales de color: al comprimir se mezclan y salen garabatos en la pared |
| `cielo`, `arboles`, `patio` | lo que se ve por la ventana, en tres distancias |

Las medidas de `FRENTE`, `SUPERFICIES` y la ventana están en `../cuarto.js` y repetidas al principio de `laboratorio.py`: si cambias unas, cambia las otras.
