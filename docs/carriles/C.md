# Carril C

Solo el carril C edita este archivo. Índice y reglas: [../carriles.md](../carriles.md).

- **Rama:** `instrumentos/piezas` (desde main)
- **Carpeta:** `C:\Users\Gato\Documents\biblioteca-C`
- **Archivos que posee:** `plantilla/datos-instrumentos/` y, en `plantilla/modelos/`: `balanza/`, `probeta/`, `mechero/`, `vaso/`, `matraz/`, `embudo/`, `soporte/`, `agitador/`, `tiras-ph/`, `gotero/`, `termometro/`, `calorimetro/` · puerto 8003
- **Encargo actual:** tres encargos de noche terminados (6–7 dic): (1) balanza, probeta y mechero; (2) pulido + material de vidrio, separación de mezclas y pH; (3) termómetro y calorímetro
- **Estado:** 12 piezas con investigación, modelo, capturas y datos; lista de sustancias y 2 prácticas. Un commit por pieza, **sin push**. Falta la aprobación de Gato (capturas en cada `capturas/`) y confirmar lo marcado como pendiente. Nada se ha probado cargado en la página
- **Pedidos al núcleo:** ver «Lo que el kit tendrá que ofrecer». Ninguno bloquea

## Qué quedó listo

| Pieza | Modelo real de referencia | Fuente de las medidas | `.glb` | Partes |
|---|---|---|---|---|
| Balanza granataria | OHAUS Triple Beam 750-S0 | ficha y manual del fabricante, leídos | 56 KB | 11 |
| Probeta de 100 mL | PYREX 3022-100 | ficha del fabricante, ISO 4788 e ISO 384, leídas | 45 KB | 6 |
| Mechero de Bunsen | Humboldt H-5835 (gas LP) | ficha del fabricante, leída (base y largo del tubo no publicados) | 90 KB | 11 |
| Vaso de precipitados de 250 mL | PYREX 1000-250 | ficha del fabricante, leída | 28 KB | 4 |
| Matraz Erlenmeyer de 250 mL | PYREX 4980-250 | ficha del fabricante, leída | 23 KB | 2 |
| Embudo con papel filtro | PYREX 6180-75 y papel de 125 mm | embudo leído; papel en fragmento | 20 KB | 5 |
| Soporte universal | base 16 × 23 cm, varilla 60 cm | base y varilla leídas; anillo en fragmento; tela y pinza estimadas | 31 KB | 7 |
| Agitador de vidrio | Eisco CH0754, 200 × 6 mm | ficha leída | 4 KB | 1 |
| Tiras de pH con carta | papel indicador de 7 mm (Macherey-Nagel) | papel leído; **colores de la carta sin fuente** | 16 KB | 3 |
| Frasco gotero de 30 mL | frasco ámbar DIN 18 | frasco leído; gotero estimado | 28 KB | 5 |
| Termómetro −10 a 110 °C | Brannan LAB010, 305 × 6.5 mm | ficha del fabricante, leída | 28 KB | 4 |
| Calorímetro de doble vaso | Eisco PH0454A (sin resistencia) | ficha leída | 44 KB | 8 |

- **Por pieza:** `plantilla/modelos/<id>/` trae `datos.json` (investigación, cada dato con fuente y nivel de evidencia),
  `fuentes/<id>.py`, `<id>.glb`, `portada.webp` y `capturas/`; `plantilla/datos-instrumentos/<id>.json` trae los datos
  del estándar (§1–§10) y los movimientos. En las 12, ninguna pieza atraviesa a otra (prueba de choques en cada script).
- **Sustancias:** `plantilla/datos-instrumentos/sustancias.json` (agua, agua con arena, agua con sal, las tres juntas,
  vinagre, limón, agua jabonosa y ampliación), con color, turbidez, pH y fuente.
- **Prácticas:** `plantilla/datos-instrumentos/practicas/separar-mezcla.json` (SEP `qui-3`, `qui-4`, `qui-2`, p. 69) y
  `medir-ph.json` (SEP `qui-11`, p. 72, y `qui-2`). Los textos oficiales están copiados sin cambios de
  `plantilla/biblioteca/curriculo.json` del carril B.
- **Cómo se regenera cualquiera:** `bash plantilla/modelos/balanza/fuentes/exportar.sh <id>` (Blender 5.2 en segundo
  plano + `gltfpack -cc -kn -km -ke`, igual que el microscopio). No hay `.blend` que guardar.
- **Código común** (en `plantilla/modelos/balanza/fuentes/`): `comun_c.py` (escena NPR, paleta, grabados, prueba de
  choques, exportación con extras `cv_*`), `vidrio_c.py` (recipientes de vidrio, graduaciones a la altura real de cada
  volumen, molde del líquido) y `ver-glb.mjs` (lista nodos y materiales). Usan el kit sin tocarlo.
- **Forma de los datos:** `plantilla/datos-instrumentos/README.md`.

## Pulido del segundo encargo

- **Balanza:** pesas corredizas metálicas con una placa blanca impresa para la flecha (se lee desde cualquier ángulo).
  Sombra suave del tono de la mesa en todas las capturas. Escalas verificadas contra OHAUS: 0–10 g cada 0.1 g,
  0–500 g cada 100 g, 0–100 g cada 10 g.
- **Monedas:** $10, $5, $2, $1 y 50 centavos con la masa oficial de las fichas de Banxico; ya no llevan «verificar».
- **Mechero:** base de 90 mm y pedestal alto (el tubo visible mide 71 mm), flama amarilla de 150 mm ondulada con
  núcleo claro, flama azul de 62 mm con cono interno de 27 mm, manguera de látex ámbar. La ficha de Humboldt ya abrió:
  altura 137 mm, tubo de 11 mm, entrada de 5/16 in y materiales quedan leídos.
- **Probeta:** rayas con el patrón de ISO 384 (larga cada 10 mL, media cada 5, cuatro cortas entre ellas, con sus
  largos). El menisco se lee en su punto más bajo (origen del nodo).

## Movimientos (resumen; el detalle con fórmulas está en `movimientos` de cada JSON)

Ejes en three.js (Y arriba). El pivote es el origen del nodo.

- **Balanza:** el brazo gira ± 1.3° por el desequilibrio; el soporte del platillo sube y baja ± 1.7 mm; pesas de 500 g
  y 100 g con muescas, la de 10 g libre; perilla de cero ± 5 mm.
- **Probeta:** el líquido se escala (mL ÷ 100) y el menisco sube 1.913 mm por mL; la cámara sube y baja (paralaje).
- **Mechero:** palanca de la llave y collarín giran 0–90°; las tres flamas se escalan y ondulan según gas y aire.
- **Vaso, matraz, gotero, calorímetro:** el líquido se recorta al nivel; el recipiente se inclina para verter.
- **Embudo:** el papel se quita y se pone; el residuo crece; la gota se repite.
- **Soporte:** anillo y pinza se deslizan por la varilla (solo con la mariposa floja); la tela se quita y se pone.
- **Tiras de pH:** la tira se arrastra junto a la carta; su zona cambia de color.
- **Gotero:** la tapa se desenrosca y sube; el bulbo se angosta al apretar; la gota crece y cae.
- **Termómetro:** la columna se escala (1.583 mm por grado); la cámara sube y baja (paralaje).
- **Calorímetro:** la tapa sale con tapón y agitador; el agitador sube y baja 45 mm; el vaso interior se saca para pesarlo.

## Decisiones tomadas sin preguntar (modo noche)

1. **Sin marcas** en ningún modelo, y **paleta del microscopio** con un acento coral por pieza.
2. **Balanza:** el soporte del platillo baja por una varilla con guía (la real usa un eslabón escondido); 451 × 161 mm
   de un distribuidor; sin pesas adicionales ni brazo de tara.
3. **Probeta:** graduada de 10 a 100 mL, leyenda «100 mL · TC 20 °C · ± 1 mL», pared de 1.6 mm, agua pintada de azul.
4. **Mechero:** modelo sencillo solo con collarín; llave de la mesa y manguera en el mismo `.glb`; se enciende con
   cerillo antes de abrir el gas, como dicen los manuales mexicanos leídos.
5. **Graduaciones del vidrio:** cada raya va a la altura donde el interior modelado contiene ese volumen. Por eso en
   el matraz las rayas de arriba quedan más separadas, como en uno real.
6. **Vaso:** la segunda escala va numerada como 250 menos el volumen. La ficha solo dice «doble escala».
7. **Embudo:** liso por dentro (el 6180 real es estriado) y de 133 mm de alto: con boca de 75 mm, 60° y tallo de 75 mm
   la geometría no da los 139 mm «aprox.» de la ficha.
8. **Soporte:** incluye tela de alambre y una pinza sencilla para el termómetro, que nadie pidió pero el montaje
   necesita. Anillo de 60 mm de interior: el embudo de 75 mm asienta en él.
9. **Evaporar en vaso, no en cápsula.** La propuesta del carril B usa cápsula de porcelana, tripié y pinzas para
   crisol; no estaban en el encargo y no se modelaron.
10. **Tiras de pH:** papel de un solo color por lectura (el escolar típico), no tiras de cuatro zonas. La carta trae
    los 14 números aunque la del fabricante consultado no trae 4, 11 ni 13.
11. **Termómetro:** de inmersión parcial (76 mm), que es el modelo de la ficha con ese intervalo exacto. Números
    impresos «de pie» a lo largo del vástago, como en los reales.
12. **Calorímetro:** doble vaso de aluminio (el que pide la práctica de la Universidad de Sonora), sin resistencia
    eléctrica y con cámara de aire en lugar de forro de unicel. No existe ficha de diseño del carril B para esta pieza.
13. **Capturas en JPG** y **`docs/temas.md` sin tocar** (se marca al integrar).

## Dudas y pendientes para Gato

- **Aprobar los 12 modelos** con sus capturas (máximo 3 vueltas por pieza).
- **Colores de la carta de pH: no son reales.** Ningún fabricante los publica por valor; solo hay intervalos con fuente
  (rojo ≤ 3, naranja-amarillo 4–6, verde 7, azul 8–10, violeta ≥ 11). Los 14 del modelo son una interpolación propia,
  marcada `"verificar": true`. Hay que copiar la carta del envase que use la escuela.
- **Medir en la escuela:** balanza (ancho y alto); probeta (marca más baja, milímetros entre 10 y 100 mL, protector);
  mechero (base, largo del tubo, collarín); vaso y matraz (qué rayas llevan número, escala inversa, cuello); embudo y
  papel (¿tallo corto o largo?, ¿papel de 11 o 12.5 cm?); soporte, anillo y tela; termómetro (dónde empieza la escala,
  bulbo); calorímetro (¿de aluminio o de unicel?, masa del vaso interior).
- **Preguntar en la escuela:** gas LP o natural; cerillo o encendedor; anillo o tripié; cápsula o vaso para evaporar;
  papel indicador o tiras de cuatro zonas.
- **Valores de ejemplo** con `"verificar": true`: piedra, sal, canicas, tornillo; pH del jabón y del bicarbonato;
  cantidades de la práctica de separación (10 g de sal, 10 g de arena, 50 mL de agua); masa del vaso del calorímetro y
  de las piezas de metal; ebullición del agua a la altitud de la escuela.
- **Sin cita textual:** numeración de la probeta cada 10 mL (inferida de ISO 384); «no agitar con el termómetro» y
  choque térmico; tolerancia del vaso y del matraz.
- **Fotos reales** para la vista «real» de cada resultado.
- **Sin probar en la página:** los `.glb` se revisaron en Blender y por su estructura, no cargados en three.js.
- **Detalle visual por revisar:** la arena bajo el agua se ve gris en las capturas del vaso (es el azul del líquido
  encima); en la página dependerá de cómo se dibuje el líquido.

## Lo que el kit tendrá que ofrecer

**Para todas las piezas** (además de Conocer, Guíame, Ponte a prueba, sonido y controles alternativos):

1. **Estado declarado:** variables con mínimo, máximo, paso e inicial, y derivadas calculadas, leídas del JSON.
2. **Tres gestos genéricos** atados a un nodo: deslizar con topes y encajes, girar con topes, y arrastrar un objeto
   suelto hasta una zona.
3. **Movimiento que resulta, no que se agarra** (brazo de la balanza, columna del termómetro), con retardo y oscilación.
4. **Condiciones** para pasos, errores y retos, con «durante N segundos» y «en este orden».
5. **Respuesta escrita** con tolerancia (± 0.1 g, ± 0.5 mL, ± 0.5 °C).
6. **Muestras con valor real** y **objetos auxiliares** (cerillo, cuchara, piseta, paño, pinzas, bote).
7. **Cámara como control** (altura de los ojos en probeta y termómetro).
8. **Tipos de material nuevos en `npr.js`:** `liquido` (translúcido) y `flama` (emisivo, aditivo, ondulante). Hoy se
   pintan opacos.
9. **Efectos de consecuencia reutilizables:** llamarada, nube de gas, tubo al rojo, grieta en vidrio, hollín, mancha,
   derrame, vidrio roto.
10. **Tiempo acelerado** para esperas y **arranques alternos** por reto.
11. **Evidencia por `id` de error**, igual para todos.

**Para prácticas con varias piezas**

12. **Escena con varios `.glb`** y un sistema de colocación: cada pieza declara su eje y su punto de apoyo (el eje del
    anillo del soporte es el origen común; el embudo asienta donde su diámetro iguala al del anillo).
13. **Estado compartido de la práctica** (gramos de sal, filtrado turbio, sal recuperada) que pasa de una pieza a otra.
14. **Pasos por etapas** que apuntan a nodos de piezas distintas, y **errores que remiten** al error de otra pieza
    (`"ver": "embudo.rebasar_el_papel"`).
15. **Tabla de resultados** que el alumno llena y un cálculo final (porcentaje de recuperación, orden de pH).

**Para líquidos que se vierten y cambian de color**

16. **Líquido recortable:** cada recipiente trae `<id>_liquido` con su interior completo. El kit lo corta con un plano
    horizontal a la altura del nivel y tapa el corte con un disco. Sirve igual para cilindro, cono, embudo y frasco.
17. **Tabla volumen → altura** por recipiente (`contenido.nivel_por_volumen`): el kit interpola. En el matraz la
    relación no es pareja.
18. **Verter:** al inclinar, el plano sigue horizontal y pasa por la altura que conserva el volumen. Sale líquido
    cuando el plano alcanza el labio, por el pico. Lo que sale de un recipiente entra al otro (se conserva), con un
    chorro dibujado entre los dos; si el chorro no cae dentro, es derrame.
19. **Chorro guiado:** con el agitador de guía, el chorro baja pegado a la varilla.
20. **Sustancia como dato:** color, opacidad, turbidez, pH y sólidos salen de `sustancias.json`. Cambiar de sustancia
    cambia el material del líquido, no el modelo.
21. **Turbidez que cambia con el tiempo:** turbio al agitar, se aclara al reposar; el sedimento (`<id>_arena`) aparece
    de abajo arriba.
22. **Filtrar:** el líquido baja en el papel según un caudal, el residuo crece (`embudo_residuo`) y el filtrado sube en
    el recipiente de abajo con la sustancia que corresponde (transparente o turbio según los errores).
23. **Evaporar:** el nivel baja con el calor, hay burbujas y vapor, y al final aparece el sólido disuelto (`<id>_sal`).
24. **Gotas:** una gota que se repite con ritmo variable (embudo, gotero), que crece, cae y desaparece al llegar.
25. **Cambiar de color por contacto:** la zona de la tira toma el color del campo de la carta según el pH de la
    sustancia, en 1 a 2 segundos y avanzando desde donde cayó la gota. Los colores viven en los materiales `ph_<n>`.
26. **Contaminación:** si un gotero toca otra sustancia, el pH del frasco cambia. Para el reto de neutralizar hace
    falta calcular el pH de una mezcla (aunque sea con una tabla sencilla).
27. **Temperatura del líquido** como variable compartida con el termómetro y el calorímetro (calentar, mezclar,
    equilibrio), con el retardo de la lectura.
28. **Color a través de vidrio de color:** el líquido del gotero se ve por el ámbar del frasco.
