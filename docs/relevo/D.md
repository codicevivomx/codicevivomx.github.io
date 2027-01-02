# Relevo de D (motores, molde e integración) · 1 ene 2027

Lo anterior, completo: `docs/relevo/archivo/D.md`. Búscalo solo si hace falta.

## Dónde
- **Copia:** `C:\Users\Gato\Documents\biblioteca-d-union`, rama `integracion/comodidad`. La vieja estaba en una carpeta temporal de Windows: no tenía nada sin subir, quedó suelta en `149e96e7` y no se borró.
- La rama contiene a `integracion/ronda-4` y a A `d736c275`, F `c16cd4c7`, B `bfa547db` y E `de0e4c86`.

## Encargo del 1 ene, segunda parte: hecho, sin aprobar por Gato
1. **F unido** (`c599ceeb`), con el choque de `demo.js` resuelto como pidió Coordinación.
2. **Diez laminillas con su nombre** (`47e63602`). Colores y nombres: `MANCHAS` en `demo.js`. Letras: `etiquetas.js`, que escribe `modelos/microscopio/fuentes/hacer-etiquetas.mjs`; si un nombre nuevo pide otra letra, se agrega ahí y se vuelve a correr.
   **Lo untado y lo que va en agua** (aprobado por Gato el 1 ene; cómo quedó, falta que lo vea): sangre y yogur llevan la capa extendida de la mejilla, delgada, clara y sin puntitos; charco y diatomeas, una gota casi transparente bajo el cubreobjetos. La gota es la malla `agua_laminilla`, que el modelo ya traía: no se modeló nada. Se ajusta en `MANCHAS` (`figura` y `deja`, cuánto tapa). Antes y después: `amoxtli-reunion\laminillas-1ene\`.
3. **Burbuja a 40× y 100×:** solo sale en la prueba, que pone la laminilla en el centro exacto. El alumno entra a 1,030 µm de ella. Sin cambios.
4. **Medidor de `pantalla.mjs`** (`d504582c`): contaba la pestaña vacía de antes de que la pieza pintara. Con la PC cargada, la pieza buena fallaba 6 de 10; ahora 0 de 10, y la falla puesta a propósito se detecta 3 de 3. Límite: con la PC muy cargada, Chrome avisa tarde que ya pintó (hasta 0.7 s), y algo que se asome menos que eso podría no verse.

**Pruebas finales:** práctica completa 82 de 82 a 360 y 433, y 80 de 80 a 1920; explorar 17 de 17 en los tres tamaños. Después del cambio de las cuatro laminillas solo se repitió la de muestras: 46 de 46 a 360 (Ligera), 433 (Alta) y 1920 (Deluxe). `revisar:comodidad` a 360, 433 y 1920: una falla, la ya conocida de `revolver.gira` (A); por ver, el revólver no respondió al arrastre «por su cuenta» (A); sin dato, las reglas 5, 7 (falta `portada.json`) y 9 (seis muestras sin mapa).

**Sin comprobar:** celular real, Safari, proyector y cómo se oye; ni las pruebas viejas del microscopio (demo-1 a 4, micro-*).

## Siguiente paso
Unir `motores/ver-por-dentro` de A cuando lo entregue (caja, gota y fallas de modo libre), armar, repetir la práctica y subir sin `[skip ci]`. A main une Gato. Lo que falta: `docs/para-main.md`.

**Visto y sin tocar:** en el viaje de la portada, unos cuadros muestran rayitas de tinta sueltas dentro del ocular (G). Con diez laminillas, a 1920 «Cómo se ve» queda abajo en Muestras (F).

## Después, sin empezar
- Regla 8 de Motor en `comodidad/pantalla.mjs`, y probar perillas girando alrededor de su centro.
- F21 de G (La sal), tope 17 de enero. `piezas/la-sal` no se une sin el sí de Gato.
- Pedidos de G al molde y mejoras del kit: en el archivo.

## Decisiones vigentes de Gato
- Nadie une nada sin su sí. Sin main, sin PR, sin forzar. No borrar archivos ni ramas.
- Acomodo ya probado: D lo sube y avisa. Aspecto, textos y formas nuevas: se preguntan.
- No tocar: `kit/cuaderno.js` y `kit/guiame.js` (E), `kit/tinta.js`, `kit/pieza/presenta.js` (G).

## Errores que costaron tiempo
- `suites-cambiadas.mjs` da la carpeta de capturas como primer dato: una prueba que espere ahí otra cosa falla solo en GitHub.
- `__demo.ponerEstilo` no apaga «Foto»: el modo se elige en Menú → Muestras, como el alumno. Y un aviso de la pieza se borra si cambia la frase del paso.
- La página usa `armado/`: sin `npm run armar` después de cada ajuste, las fotos de «después» salen iguales a las de antes.
- Una página armada trae su propia copia de `kit/ajustes.js`: se usa `ponAjuste` de `letra-grande.mjs`.
- Choques en `armado/`: `git checkout --ours` y `npm run armar`. Si armar no encuentra esbuild, falta `node_modules` en la copia.
- Abrir el menú desde el ocular regresa a la mesa. La prueba de muestras dio todo en verde con 120 imágenes iguales: se descubrió al mirar la hoja, no por el verde.
- `turno.mjs`: la marca debe salir en el comando, y es una ficha por chat.
