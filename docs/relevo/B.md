# Relevo · chat B (1 ene 2027)

Nada corriendo. Lo anterior: `docs/relevo/archivo/B.md`, última parte; busca solo lo que necesites.

## EMPIEZA AQUÍ · Dos ajustes en Foto (31 dic)
Gato aprobó la miniatura de sangre y dijo que el espejo quedó bien. Pidió dos ajustes; están en `arreglo/que-encontrar` · `bfa547db`, subido. **Aprobados por Gato el 1 ene.** Antes y después: `amoxtli-reunion\comodidad\B-diatomeas-y-hoja-antes-despues.webp`.
- **Diatomeas:** 40× y 100× entran donde está el grupo de la miniatura. A 100× queda al centro; a 40×, arriba del centro, porque más allá se ve la orilla de la foto. A 4× y 10× no se distingue ninguna: sin Foto, se ve Realista.
- **Al girar entre 40× y 100×** el campo va a la entrada de cada uno; antes se quedaba en el mismo punto.
- **Hoja a 40×:** el recorrido pasó de 600 × 375 a 260 × 100 µm a cada lado, dentro de la franja nítida. Entra en el mismo lugar.
- **Dos preguntas de la hoja quedaron sin lugar** (`burbuja-foto-40` y `orilla-foto-40`): guardadas con `"fuera": "recorrido"`, sin cambiar su texto. Gato decidió (1 ene): se quedan guardadas, sin usarse.
- **Comprobado** a 433, arrastrando con mouse a las cuatro esquinas: todo llega a su tope, 0 pixeles repetidos.
- **Pruebas:** lint, tipos, armar:revisar, reglas, encontrar y probar-encontrar pasan. `captura-demo.mjs`: grupo muestras, 72 corridas y 2 fallas; señalar, 56 y 1. Las tres salen igual, con los mismos valores, en `5fb04413`, antes de este cambio: «realista: mejilla a 100×», «ocular cel: una sola fila» y «señalar yogur 40× medio». No están en `fallas-conocidas.json`.
- **Copia temporal `…\479480815948\scratchpad\wt-base`: NO borrada.** Gato dio permiso (1 ene), solo de esa y si no tenía cambios sin subir. Tiene uno: `captura-demo.mjs`, recortado para repetir solo las fallas (partes apagadas con `//` y tres listas más cortas; el intento que dio SyntaxError). Su commit `5fb04413` sí está subido. Falta que Gato diga si se descarta. Al borrarla, quitar primero el enlace `node_modules`: apunta al de `biblioteca-B`.
- **Sin probar:** 360, PC, proyector, con el dedo y cel de verdad.
- **Falta, de A (`demo.js`):** que el botón deje de decir «Foto» cuando se ve Realista, y el aviso al girar el objetivo. Ahora también pasa en diatomeas a 4× y 10×. Sin avisarle.
- **Al unir con E** (`arreglo/textos-morada`): los dos tocamos `celulas.js`, `comodidad.json` y `armado/`. Después de unir: `npm run armar` y `git checkout -- plantilla/pagina/armado`.
- Tabla de todas las fotos y notas para A y E: `docs/relevo/B-espejo-fotos.md`. Guion: `B-espejo-topes.mjs <copia> <salida>` (con turno; `TAREAS=hoja:2,…`).
- **Sin uso en el ocular:** mosaicos `sangre-4x` y `sangre-100x`; no se borran (salen en «Foto real» y en créditos).

**Copia de trabajo:** `C:\Users\Gato\AppData\Local\Temp\claude\s\860815287004\scratchpad\wt-cel` (`node_modules` es un enlace: no borrarlo recursivamente).

## Miniaturas de Muestras
Aprobadas por Gato, también la de sangre, y que mejilla, charco y yogur usen Realista en Foto. Falta que F las conecte (sin avisarle). Están en `microscopio-demo/miniaturas/`, con `LEEME.md` para F. Sin probar dentro del menú.

## Cebolla morada
Dibujo y Realista aprobados. Sigue fuera del cajón: Gato tiene que aprobar los textos de E (`docs/propuestas/textos-morada.md`, en `arreglo/textos-morada`). Al conectar la célula abierta, aclarar su nucléolo sin quitarlo (decidido por Gato). Qué falta, datos, fuentes y guiones: `docs/relevo/B-morada/LEEME.md`.

## Pendiente de antes (detalle en el archivo)
- Esperan el sí de Gato para unirse: `arreglo/vivo-noche` (`11a6327f`), `arreglo/estereoscopio-celular` (`9402f77a`), `arreglo/clasifica-mouse` (`a01beeb9`).
- Parches sin revisar en `docs/relevo/B-pendientes/`. Las 12 capturas `piloto-*` están en `amoxtli-reunion\capturas-piloto\`: no se suben ni se borran.
