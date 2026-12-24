# El lugar de la maqueta de Tenochtitlan

Para G. Mientras llega el modelo, la página usa una maqueta sencilla (`plantilla/pagina/templo.js`) con las medidas de `historia/tenochtitlan/datos.json`.

## Qué entregar

- Un archivo `plantilla/pagina/modelos/templo.glb`, de **3,000 triángulos como máximo** y sin texturas: el color va en los vértices o en el material.
- En **metros reales**, con la Y hacia arriba y el frente (las escalinatas) hacia +Z. El origen, al centro del basamento y al nivel del suelo.
- Ocho objetos con estos nombres, porque la maqueta se construye por etapas: `plataforma`, `cuerpo_1`, `cuerpo_2`, `cuerpo_3`, `cuerpo_4`, `escalinata`, `capilla_norte`, `capilla_sur`.
- Las mismas medidas de `datos.json`: 78 m de ancho más 2.4 m de pasillo por lado y 45 m de alto. La cámara entra por la puerta de la capilla del sur; si se mueve, se corrige `puerta` en `templo.js`.

La página le pone luz por bandas y contorno, igual que a lo demás. Las normales se calculan solas, una por cara.

## Cómo conectarlo

En `plantilla/pagina/elenco.js`, donde dice `archivo: null`, poner `archivo: "modelos/templo.glb"`. Luego `npm run -s armar -- ../pagina`.

Si el archivo falla, pasa del tope o le falta una etapa, la consola dice qué fue y sale la maqueta sencilla. `node plantilla/pagina/pruebas/probar-maqueta.mjs` comprueba el lugar con un modelo de relleno, sin abrir Chrome.
