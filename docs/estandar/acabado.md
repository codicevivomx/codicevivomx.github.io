# Acabado común y como en la vida real (§14 y §15)

Parte de [docs/estandar-instrumentos.md](../estandar-instrumentos.md), que tiene el índice. Mandan las [reglas de Gato](../../CLAUDE.md).

## 14. Acabado común (9 dic)
Todos los modelos se ven hechos por la misma mano, y cada uno con los colores y las partes del objeto real. Un modelo «liso y plano»
(cajas y cilindros limpios, sin nada chico) no pasa, pero el detalle sale de la foto de referencia, no de una lista de adornos.

**Dónde vive cada cosa** (para no buscar la textura donde no está):
- La **textura pintada** (orilla de pincel en la sombra) está en los **renders de
  Blender**: portada y capturas de revisión, con los materiales de `plantilla/modelos/kit/npr.py`.
- El **3D en vivo** de la página usa `kit/npr.js`: 3 tonos sin textura, igual para todos. Ahí el acabado lo dan la
  geometría chica, los biseles, los grabados y el contorno. No se le pone textura a un solo instrumento: si
  se quiere grano en vivo, se cambia `npr.js` para todos (decisión de Gato).
- **Grano en vivo, a prueba** (9 dic): solo en el estereoscópico y solo con `?grano=1` (`usarGrano()` de `npr.js`,
  variante `GRANO` del sombreador: manchas suaves y orilla de pincel en lo mate, ruido por código, sin texturas; no
  toca el contorno ni el metal). Sin el parámetro el sombreador es el de siempre. Se queda o se quita según lo que
  Gato vea en su cel.

**Lo que debe tener todo modelo:**
1. **Materiales `cv_*`**: cada material del `.glb` lleva extras `cv_tipo`, `cv_hex` y `cv_gris`, y sale de la paleta
   de la familia. Sin texturas de imagen ni UV en el `.glb` (`export_texcoords=False`).

   La tabla registra lo que usan los modelos de hoy; no es la receta de los nuevos. El crema es el color real del microscopio y se queda ahí:
   otro objeto lleva el suyo. Los valores de `papel` y los materiales `*_gastado` ya no se piden; se quitan cuando se rehaga cada modelo.

   | Material | `cv_hex` | `cv_tipo` | En Blender (portada) |
   |---|---|---|---|
   | `crema_toon` (cuerpo) | FFF4D6 | toon | `papel=0.35, giro_sombra=0.08, sat_sombra=1.1` |
   | `crema_gastado` (cantos) | FFFAEE | toon | `papel=0.25`, lo demás igual |
   | `negro_mate` | 2B2D33 | toon | `papel=0.6, sombra=0.62, luz=1.45, borde=0.35` |
   | `negro_gastado` (crestas de perillas) | 4A4D55 | toon | `papel=0.5`, lo demás igual |
   | `hule_toon` (copas, patas, cable) | 1F2024 | toon | `papel=0.5, sombra=0.62, luz=1.35, borde=0.3` |
   | `coral_interruptor` (un solo acento) | D9694F | coral | `papel=0, giro_sombra=0, sombra=0.78` |
   | `metal_pintado` · `cromo_*` · `metal_carro` | ADAEB3 · C3C4C8 · 95969C | metal (`cv_gris` 0.42 · 0.55 · 0.30) | `material_metal_pintado` |
   | `grabado_negro` · `grabado_blanco` · `grabado_crema` | 1C1C21 · F1F0EA · CDBE98 | plano | emisión plana (nítidos) |
   | `lente` · `led` · vidrio · líquido | 16263D · FFE9B0 · … | plano · led · vidrio · liquido | — |

   Un color nuevo sale de la foto del objeto real y se agrega a esta tabla; no se inventa un negro o un metal parecido.
2. **Superficie del cuerpo**: metal, vidrio, plástico, hule y madera se distinguen entre sí por su brillo y su sombra. Sin grano de papel y sin
   cantos gastados de adorno: el desgaste va solo si el objeto real de la foto lo tiene.
3. **Contorno** (casco invertido, del color oscuro de la pieza, solo en `toon`, `metal` y `coral`):
   **1.1 mm** en el cuerpo (base, brazo o columna, cabeza), **0.8–1.0 mm** en las demás piezas, **0.6–0.7 mm** en
   vidrio delgado y piezas de menos de 2 cm. El realce de la guía va en 1.6–1.8 mm. Mismos números en la página
   (`contorno(o, GROSOR[o.name] || 0.0008)`) y en la portada (`npr.agregar_contorno`).
4. **Nivel de detalle**, lo que tiene el objeto real y se ve a un palmo:
   - tornillos y uniones **donde el objeto real los tiene**, con su forma real; sin mínimo y nunca de adorno;
   - hule donde el real lo trae: patas, copas de ocular, anillos antiderrapantes, cable **si el real se enchufa**
     (el estereoscópico es de pilas: no lleva);
   - grabados reales y nítidos, hechos malla: aumentos, escalas, «WF10X/20», marcas de + y −;
   - logo «amoxtli» grabado al frente de la base, en un color que se lea sobre ella;
   - biseles en todo (ningún filo de 90°) y solo lo que se toca al ~120 %;
   - nada de esto cambia nombres de nodos ni pivotes, ni rompe §11 (nada se traspasa).
   Presupuesto: instrumento grande ≤ 30 000 triángulos y ≤ 170 KB el `.glb` comprimido; material de vidrio ≤ 60 KB.
5. **Portada** = render de Blender en 3/4 (`revision.DIR_TALLER`), fondo transparente, 720 px de ancho, webp, con
   los materiales pintados y los contornos. Nunca una captura de la página (sale plana).
6. **Encuadre**: en la vista completa el instrumento ocupa al menos dos tercios del alto de la franja libre del
   celular (390 × 844).

**Cómo se revisa con captura** (antes de cerrar un modelo o de cambiarlo):
1. `node plantilla/modelos/kit-instrumentos/fuentes/captura-acabado.mjs <carpeta>`: abre todos los instrumentos en
   390 × 844 y deja `acabado-todo.png` y `acabado-cerca.png`, uno junto al otro.
2. Se pone la portada nueva junto a la del microscopio.
3. Se responde, mirando las tres: ¿el contorno se ve del mismo grosor que el del microscopio? ¿los colores y
   las partes son los de la foto real? ¿se distingue cada material? ¿de cerca hay detalle del objeto real? ¿el instrumento llena el cuadro como
   los demás? ¿la captura sola da ganas de abrirla? Si alguna es «no», no pasa.

Estado al 9 dic (con la regla de entonces; los cantos gastados y los tornillos que «faltan» ya no se piden): microscopio (referencia) y estereoscópico cumplen. Las piezas del carril C (balanza, termómetro,
probeta, dinamómetro, tiras de pH) cumplen 1 y 5 (materiales `cv_*` y portada pintada de Blender). Les falta: en la
página, el contorno va parejo en 0.7 mm (punto 3); la balanza no tiene cantos gastados, tornillos a la vista ni logo
(2 y 4); y el soporte y el mechero del termómetro, cantos gastados. El vidrio (termómetro, probeta, vaso) no lleva
desgaste. Pendiente concreto en `docs/carriles/C.md`.

## 15. Como en la vida real (regla de Gato, 9 dic)

El alumno debe poder ir al laboratorio de su escuela y reconocer el instrumento y saber usarlo. Por eso:

1. **Un modelo real concreto, con foto.** Cada pieza (y cada accesorio) parte de un producto de laboratorio escolar
   con marca y modelo, su ficha del fabricante y 2 o 3 fotos de referencia de licencia libre (con crédito). Si no hay
   foto libre de ese modelo exacto, se usa una del mismo diseño y se dice. Proporciones, partes, escalas, materiales
   y datos salen de ahí; lo que no se pudo leer se marca «verificar» (lección 9).
2. **Todo con el mismo detalle, aunque sea accesorio.** El mechero, el soporte, el vaso, los cilindros, el gotero o
   las tiras llevan el mismo cuidado que el instrumento principal: las partes y los colores del objeto real, grabados,
   materiales `cv_*` y contorno del §14. Un accesorio pobre hace que todo se vea de juguete.
3. **Cada control funciona como el real**, con su gesto y su consecuencia:
   - el mechero se abre con su llave de gas, se enciende con el cerillo y se regula con el anillo del aire: llama
     amarilla y temblorosa con el aire cerrado, azul con cono interior con el aire abierto;
   - el agua se calienta poco a poco: primero burbujitas en el fondo, luego hierve, echa vapor y baja de nivel;
     en un tubo o probeta forma menisco;
   - la perilla gira, el fiel oscila y se asienta, el resorte se estira lo que dicta su constante, la tira cambia de
     color al mojarse.
4. **Sin botones que en la vida real no existen.** Nada de «Encender», «Calentar», «Pesar» o «Medir» en la pantalla
   principal: se hace con el control del instrumento. El botón equivalente vive **solo** en «Controles alternativos»
   (§8, para quien no puede hacer el gesto). Los botones de la página (Guíame, Conocer, Ponte a prueba, Ver todo) sí
   van: son de la lección, no del instrumento.
5. **Detalle ligero, medido en el peor caso.** El detalle fino va en normales y texturas pequeñas (atlas de 256–512
   px, KTX2), no en millones de triángulos. Se mide con GPU por software y CPU ×4 (lección 4) antes y después: si el
   detalle baja de 60 cuadros o sube el arranque más de 0.3 s, se aligera.

**Cómo se revisa:** una hoja lado a lado (render contra foto) por pieza y la calificación de 1 a 5 en diseño, detalle
y fidelidad de `docs/fidelidad.md`. No pasa con fidelidad menor a 4.
