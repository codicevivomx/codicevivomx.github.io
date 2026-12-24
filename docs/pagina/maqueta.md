# La maqueta de Tenochtitlan

**Conectada el 24 dic 2026.** Es la de G (`historia/tenochtitlan/maqueta-minima/templo.glb`, rama `historia/estilos-3d`), copiada sin cambios a `plantilla/pagina/modelos/templo.glb`: 2,398 triángulos y 71 KB. La página le pone luz por bandas y contorno, igual que a lo demás.

- **45 m son el total**, de la plaza a la punta de las capillas (antes la maqueta sencilla tenía 45 m solo de basamento). La sencilla de respaldo (`templo.js`) mide ya lo mismo y tiene su puerta en el mismo lugar, así que la cámara entra igual con las dos.
- Se elige en `plantilla/pagina/elenco.js`, renglón `maqueta`. Los bloques sobre los que cae la manta (`cuerpos`) también son de esa medida.
- Si el archivo falla, pasa de 3,000 triángulos o le falta una etapa, la consola dice qué fue y sale la sencilla.

## Si G entrega otra

Mismo nombre y mismas reglas: metros reales, Y hacia arriba, escalinatas hacia +Z, origen al centro del basamento y al nivel del suelo, sin texturas, y ocho objetos: `plataforma`, `cuerpo_1` a `cuerpo_4`, `escalinata`, `capilla_norte`, `capilla_sur`. Después: `node plantilla/pagina/pruebas/probar-maqueta.mjs` (sin Chrome; revisa medidas, tope y puerta) y `npm run -s armar -- ../pagina`.
