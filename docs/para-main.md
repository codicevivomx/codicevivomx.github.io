# Lo que falta para llevar el microscopio a main

Lo escribió D el 31 dic 2026. Meta de Gato: domingo 3 de enero, antes de las 6 p. m. **Une Gato, nadie más.** Causas y corridas: `docs/rojos-de-github.md`.

## Qué se uniría
- `integracion/comodidad` ya contiene completa a `integracion/ronda-4`: basta unir esta.
- No entra solo el microscopio: son más de 1,100 archivos, con la célula, la página de F y las demás piezas. La portada pública (`index.html` de la raíz) no cambia. Solo se quitan 5 archivos `armado/` viejos.

## La unión final, preparada y sin hacer (31 dic, noche)
Ya están dentro: A hasta `99edccf3`, C hasta `f6e74778` (solo el medidor), F hasta `37948967`, la portada B y el cable. Con todo junto, la práctica completa da 80 de 80 a 360, 433 y 1920.

Ensayada otra vez el 1 ene, antes de las 00:01, en orden y con `git merge-tree`, sin tocar ninguna rama.

| Orden | Quién y rama | Último commit visto | Choques del ensayo |
|---|---|---|---|
| 1 | A · `motores/ver-por-dentro` | `57a63fce`; ya trae adentro a F `37948967` y a E `de0e4c86` | Solo `armado/demo.js` |
| 2 | B · `arreglo/que-encontrar` | `bfa547db` (las diatomeas y la hoja a 40×, que A y E todavía no tienen) | `armado/`, una línea de `modulepreload` en `index.html` (la pone `npm run armar`), `celulas.js` en tres lugares y `encontrar.mjs` en uno |
| 3 | F · `interfaz/ojos-y-manos` | Nada nuevo: faltan sus miniaturas | Sin ensayar |
| 4 | E · `arreglo/textos-morada` | Nada nuevo aparte de lo que trae A | Ninguno |
| 5 | `main` | `290eb263` | Ninguno |

- **`celulas.js`, choque de A con B:** se toma la de B (`centro`, `entradas` y sin foto a 4× y 10× en diatomeas) y se le conserva el `ve` que puso E: `ve: f.ve?.[fov]` en `fotoDe` y la frase de 40× en diatomeas. `encontrar.mjs`: la de B. Lo confirma B antes de subir.
- **Postura del diafragma: la nueva SÍ entra (Gato, 1 ene), con la condición de A:** solo si al tomarlo la platina está hasta abajo; en los demás casos, la de siempre. Ya viene así en la rama de A (`1894a67f`). Las dos, en la misma vista: `amoxtli-reunion\comodidad\D-diafragma-dos-posturas.png`.

- A ya partió del `ojos.js` de F. Aun así, `destino()` se mira a mano después de unir.
- Cada choque en `armado/`: `git checkout --ours`, y un solo `npm run armar` al final. Nunca a mano.
- Después de unir a A hay que comparar `llegas`, la mesa, el modelo y la tinta. Si algo cambió, se repiten las cuatro fotos de la entrada: `foto-entrada.mjs fotos`, y luego `foto-entrada.mjs prueba`.

**Renglones que tocó D en archivos de A:**
- `ojos.js` y `objetos.js`: nada. La portada vive en un archivo nuevo, `entrada.js`.
- `demo.js`: el `import` de `llega`; lo que sigue de cargar el modelo (`llega({…})`, la muestra del enlace y `sinModelo`); el final del archivo (`?directo=1`); la quinta sombra en `CUARTO.pies`; `CAJA`, `ponCaja` y su renglón en `alCambiar`; y `caja` en `__demo`.
- `cable.js`: la regla `esCable` y `crearCaja` (la caja del contacto, que no se ve en la portada).
- `mesa.js`: `uTono` y `M.tono`, para que la sombra de la caja aparezca con ella.
- `comodidad.json`: la pregunta de «llegas» con otra muestra.
- `kit/arranque.js`: la portada con `portada-espera` se queda puesta mientras carga.

**La cebolla morada entra al cajón en esta unión** (Gato aprobó Dibujo, Realista y textos). El dibujo y los textos ya llegan con A; conectarla es de la unión:
1. `celulas.js`: pasar `morada` a `MUESTRAS`, y a la lista `LAMS` de las pruebas que la tengan.
2. `interfaz.js`: su nombre y su miniatura. Las miniaturas de todas las laminillas ya están en `microscopio-demo/miniaturas/` y todavía nadie las usa: las conecta F.
3. `ojos.js`: `cebolla()` y `dato()` comparan con `"cebolla"`; la morada no debe decir «lugol».
4. `encontrada.js`: `AUMENTOS` no la incluye. `demo.js`: la mancha de la laminilla en 3D sale del material `muestra_<id>`; el modelo solo trae cebolla y mejilla, así que la morada llegaría con el vidrio vacío, como hoy las otras siete.
5. Aclarar el nucléolo de la célula abierta, sin quitarlo (Gato).
6. No tiene foto: con «Foto» usa Realista. Probarla a 360 (el botón va justo a 433), 1920 y 100×.

**No entran:** `piezas/quimica-completa`, `unidades/entrar-celula`, `conectar/ph`, `diseno/pagina`, `piezas/la-sal` ni los respaldos.

**Lo que falta para main, en orden:** las miniaturas de F y el cierre de A y B → unir y armar → conectar la morada → fotos de la entrada → práctica completa a 360, 433 y 1920 → subir sin `[skip ci]` y esperar a GitHub (cerca de 70 minutos) → Gato la juega en su celular → Gato acepta o no los rojos de otras piezas → Gato une.

## Condición para llegar a main: cinco fallas con dueño (Gato, 1 ene)
Las encontró D; Coordinación ya se las pasa. Mientras falte una, el microscopio no llega a main.
1. Con el dedo muy rápido, la laminilla roza el lente de 40× (A).
2. A 1920 pasa igual y peor: 15 a 17 mm del 40× y 7 a 8 del revólver (A).
3. A 1920 la pinza de la platina se ve, no se mueve y nada dice por qué (A).
4. «Sigue en tu mano» sale justo a los 2 s y a veces no se alcanza a ver (A).
5. A 433, «Ya está sobre la luz» se parte en tres renglones y el segundo queda sobre el tubo (F).

## Rojos del microscopio
| Qué falla | ¿De la pieza o de la prueba? | Dueño |
|---|---|---|
| A 360, «Letra grande» no agranda el título del paso (23 px) ni los botones de Calidad, Tus manos y Dibujo/Realista/Foto | Pieza: `kit/ojos-y-manos.css:45` y las reglas de los segmentos | F |
| A 360 con letra grande: la pregunta inicial ocupa 3 renglones; el círculo de cerca tapa el «+» de «Sube la platina»; a 40× la explicación tapa «Enfoca» y «Recorre» | Pieza | F, con A |
| La portada tenía 28 % de color crema | Ya no se ve en la práctica: entra la portada B. La crema sigue en las unidades y el catálogo | Cerrado en la práctica |
| `revolver.gira` suena con la grabación del collarín del mechero. Pone en rojo el trabajo «armado, dueños, tipos y linter»; sus otros pasos salen bien | Pieza: falta su grabación | A |
| micro-seis: con 40×, llegar al vidrio no cuenta choque ni avisa | Inestable: en GitHub falló a la primera y pasó al repetir | A |
| micro-seis: no sale la tarjeta del misterio | Prueba: la práctica nueva ya no la muestra | A |
| micro-objetos: un toque no toma papel ni laminilla; un objeto no queda en su frasco (9) | Sin confirmar. En la práctica nueva la laminilla sí se toma | A |
| micro-revolver: a 360 × 640 el revólver queda a 11 px de la orilla (pide 24). Dos veces | Sin confirmar | A |
| demo-1 (13) y demo-3 (5): enfocar a 10× con el tornillo chico, sonido por paso, cuidar las lentes, campo del ocular, señalar en yogur 40×, guía de cebolla y maguey | Sin confirmar: varias esperan la pantalla de antes | A |
| f-salon: con el modelo de G al tope serían 120,626 triángulos; el tope es 120,000 | Pieza: se pasa por 626 | F, con A |
| Si el dedo va muy rápido, la laminilla roza el lente de 40× (2 mm) | Pieza, de vez en cuando; despacio no toca. A 1920 es peor: 15 a 17 mm del 40× y 7 a 8 del revólver. Ya pasaba antes de F, la portada y el cable. Falta medirlo con la `57a63fce` de A | A |
| A 1920, la pinza de la platina se ve, no se mueve y nada dice por qué | Pieza; ya pasaba antes de F, la portada y el cable | A |
| Al levantar el dedo con la laminilla, «Sigue en tu mano» sale justo a los 2 s y a veces la prueba no lo alcanza | Inestable, desde antes de esta unión. Conviene que salga un poco antes | A |
| A 433, «Ya está sobre la luz» se parte en tres renglones y su segunda línea queda sobre el tubo | Pieza, visto en captura | F |

## Rojos de otras piezas, que entran juntas
| Trabajo | Qué falla | Dueño |
|---|---|---|
| balanza | «Pesas a cero» y «Pasar el paño» no caben enteros; a 360 × 800, en «altura» no se puede bajar la vista con el dedo | C |
| dinamometro | A 1920 se leen 3 de 4 nombres | C |
| separacion-1, separacion-2 | Sin detalle en GitHub. Antes: a 360 × 640 las etapas no caben completas | C |
| maitl-intencion | El dedo no mueve la llave ni el alambre del mechero (4) | A, con C |
| mechero-2 | En el paso del alambre, el dedo cerca del alambre mueve el collarín y cambia el aire | C |
| prensa | Sin detalle. Antes: la tarjeta de Guíame pasa de la mitad a 360 y 390 | Quien lleve las prensas |
| celula-2 | Quieto en la orilla, caen 3 gotas y se juntan | B |
| unidad-3, toque-firme | Sin detalle. Antes: dos acentos en proyector; Clasifica, toque firme | B |
| f-interfaz | En PC, la pantalla 4 tiene un acento de más | F |
| amatl | `cuaderno.css` con un color fijo (línea 68) | E |
| molde | La misma falla de «Letra grande» a 360 | F |

Corrida usada: #389, sobre `bf38a8c4`: 20 trabajos en rojo (sin contar el resumen) y 52 fallas nuevas contra main; 5,170 comprobaciones bien. La anterior, #388, tuvo 67. Ya en verde: `cuadro-vacio`, `minijuego` (D), demo-2 y paramecio-3.

## Nombre (regla 9)
Siete páginas todavía dicen «Códice Vivo»: amatl, clasifica, ollin, por-que, principio-de-arquimedes, unidad-lo-vivo-de-cerca y vacunas. En Mechero y Probeta lo arreglan `arreglo/reunion-c` y `arreglo/reunion-e`, que no están unidas.
