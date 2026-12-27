# Relevo de D (motores, molde e integración) · 27 dic 2026

Para un chat sin memoria. Lo anterior está en `docs/relevo/archivo/D.md`; no hace falta leerlo.

## Dónde
- **Rama:** `integracion/ronda-4`, la única a la que sube D. Lo último que se unió: `8c9bb6a3` (seis ramas, 27 dic). Después, la parte 2 para G.
- **Carpeta:** `%LOCALAPPDATA%\Temp\claude\s\973568055865\scratchpad\antes`, sin rama puesta y con node_modules. Si ya no está: `git worktree add --detach <carpeta nueva> origin/integracion/ronda-4` y `npm ci`.
- No se trabaja en `biblioteca-infografias` ni en carpetas de otros chats. Las otras carpetas de D en ese scratchpad son copias viejas: lo útil ya está en ronda-4. No se borran sin permiso.

## Terminado (Gato aprobó unirlo el 26 dic)
1. **Molde** (`dinamometro-molde`), con presentación y «La aguja, de cerca» con el modelo real. **Aprobado.** Quieto dibuja 0 veces; respeta Deluxe; sin raya bajo el círculo.
2. **Blanco frío** (9d418754 de A), con sombra en balanza y mechero y los colores del kit en el estereoscopio (ya no usa `tono.js`; el archivo sigue ahí).
3. **Balanza con sal** (db95a41f de C, incluye ef3398b8).
4. **Probeta «Mide 37 mL»** (f71ead25 de E), con el cambio del catálogo y la piedra pegada al dedo. La probeta vieja no se borra.
5. Antes: prensa, dinamómetro, pH, termómetro, estereoscopio con luces, límites de celular y caja para escribir.

## A medias
Nada a medio unir.

## Encargo vigente: la fábrica está ABIERTA (Gato, 27 dic)
- **Parte 1, hecha:** el coordinador repitió en la nube `probar-molde` (88), `probar-panel` (33) y `captura-dinamometro` (131) sobre `49e8ca8e`: en verde.
- **Unir seis ramas, hecho:** `8c9bb6a3`, con armados y las 12 revisiones. En Chrome solo se vio el dinamómetro (práctica completa y aguja a 433). Falta ver balanza, probeta, separación y mechero; la probeta f1c20b9a venía «SIN VER EN CHROME».
- **Parte 2, para G (entrega el 2 ene): escrita.** Cómo se usa: `docs/molde.md`, «Llevar, equilibrar y mezclar». Ejemplo: `kit/ejemplos/balanza-molde.html`.
  - Llevar a su lugar: `kit/pieza/lleva.js`, encima de `mano.js` de A.
  - La mano: `hueco()` aparta el lugar de «Soltar», y la calidad no sube sola mientras se lleva algo.
  - Equilibrar, también solo la fina: `kit/pieza/balanza.js`. Botón que espera: `boton_si` en `practica.js`.
  - La sal en Ollin: `termico.disolver` (opcional), `mesa.calibra`, `trae`, `vaso.masa_g` y el mundo «aparte» para la aguja, en `kit/pieza/ollin.js`.
  - Pruebas: `probar-sal-balanza.mjs` (sin Chrome) y `probar-balanza-molde.mjs` (con turno; pasó a 360, 433, 1366 y 1920). `probar-mano-molde`, `probar-lupa-aguja` y `probar-dinamometro-molde` a 433, en verde.
  - Sin ver: la sal dibujada (es de C y de G), deluxe en el ejemplo, celular real y Safari. Gato no lo ha usado.
- **Aviso de C para E:** `probar-por-que.mjs` da 1 falla de 16 en `arreglo/separacion-por-que` porque solo acepta el botón a la izquierda; a la derecha tampoco estorba. Lo decide E con Gato.
- `probar-ollin.mjs` marca 1 falla de antes: su lista de piezas conectadas no está al día. La física pasa.
- **No unir todavía:** `arreglo/fallas-conocidas`, el estereoscopio ni la célula.
- No editar `docs/estandar-instrumentos.md` (lo divide B) ni el bloque de proyector de `kit/demo.css` (E).

## Qué se probó, ya todo junto (PC, Chrome con turno, 26 dic)
- **Molde:** práctica completa a 360 y 433. «La aguja, de cerca», ya unida, a 433 en ligera, alta y deluxe.
- **Balanza:** sal a 360, 433 y 1366; brazos a 360 y 433; Guíame a 360.
- **Probeta:** práctica completa y «Mide 37 mL» a 360 y 433. Su prueba fallaba por tocar la flecha antes de que saliera; ahora la espera y falla si tarda más de 200 ms.
- **Estereoscopio y mechero:** una captura de cada uno, a 433.
- Las 12 revisiones sin Chrome.

**Sin ver ya junto:** celular real, Safari, sonido con oído, deluxe a 360 y su costo en un celular lento, Deluxe elegido desde Ajustes, prácticas completas de mechero y estereoscopio con el blanco frío, y computadora y proyector (salvo la sal). Gato no ha jugado la balanza y la probeta ya unidas.

**Siguiente paso exacto:** G arma «La sal que ya no se ve» con esto. Lo que le falte al molde lo pide aquí.

## Después de abrir, en este orden
- Pestañas del kit: «Ver todo» y la tocada se ven elegidas a la vez; solo una. Guíame trae letra de 11 px.
- Balanza: contorno punteado en ligera (ya estaba) y sus pesitas aún algo cremas (color de A, en `kit/pintura.js`).
- `probador.mjs`: densidad real como opción de `arrancar()` (lo pidió F, por sus bordes finos).
- Fichas a 360 de B (`contenido/celular-escuela`, ad95e4e6). «Entrar a la célula» de B, cuando traiga ronda-4.
- Sonidos de A, 4 al 10 ene: en su rama, un puente opcional en `kit/pieza/caquiztli.js`; D lo revisa.
- `motores/reposo-nitido` (0eefc638): no juntarlo con «La aguja, de cerca» hasta que A lo resuelva.
- Letra: pH (162 avisos) y termómetro (85), los revisa E.
- Sin unir; se enseñan primero a Gato: `conectar/celula-sube-ocular` 44c8a539, `conectar/letra-proyector` cb9b4e48, `conectar/mechero-separacion-manos` 399e6746.
- La memoria sube unos 2 MB por apertura: anotado, no detiene.

## Decisiones vigentes de Gato
- Una pieza a la vez. Nadie une nada sin su sí. Nada nuevo en las cinco piezas del encargo: solo arreglos.
- Arreglos de acomodo ya probados: D los sube y avisa. Aspecto, textos y formas nuevas de usar algo: se preguntan.
- «Listo» = visto en Chrome, sin nada escondido trabajando y jugado por él.
- En pausa hasta el 26 feb: personajes, la casa, laboratorios oscuros e idea del mechero. `diseno/muestra` no va en la fábrica.
- Nombres: junto a su objeto; si no caben, al tocar. Nunca se esconde el que pide el paso.
- No borrar archivos ni ramas (falta su lista). Blender, en pausa. Sin main, sin PR, sin forzar, con `[skip ci]`.
- No tocar: `kit/cuaderno.js`, `kit/guiame.js` y la caja de escribir (E), `kit/tinta.js`, `kit/pieza/presenta.js` (G).

## Errores que costaron tiempo
- Unir algo al molde sin repetir `probar-lupa-aguja`: dibujaba quieto y nadie lo vio. Siempre correrla.
- −0.0000 y 0.0000 son textos distintos: comparar números, no textos.
- Los choques en `armado/` no se arreglan a mano: `git checkout --ours <archivo>` y `npm run armar`.
- No armar ni editar mientras corre una prueba propia.
- Una prueba nueva debe fallar con el código viejo; si no, no prueba nada.
- Antes de quitar una carpeta de trabajo: `cmd //c "rmdir <carpeta>\node_modules"` (es un enlace; si no, borra el original).

## Comandos
```
npm run armar
npm run tipos && npm run lint && npm run armar:revisar && npm run revisar:piezas
node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs --estado
CARRIL=D node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "probar-lupa-aguja" "node plantilla/modelos/dinamometro-molde/fuentes/probar-lupa-aguja.mjs <carpeta> 433"
git push origin HEAD:refs/heads/integracion/ronda-4
```
Las demás revisiones: `revisar:` niveles, duenos, manifiesto, sonido, motores, reglas, versiones y ajustes. Chrome, siempre con turno, uno a la vez y menos de 10 minutos. Lo que no mide velocidad lo corre el coordinador en la nube: dale rama, commit y comando.

## Leer primero
1. `docs/molde.md`
2. `plantilla/interactivos/kit/pieza.js`
3. `plantilla/interactivos/dinamometro-molde/dinamometro-molde.json`
4. `docs/lecciones.md`
5. `amoxtli-reunion/FABRICA.md` (en Documentos, fuera del repo)
