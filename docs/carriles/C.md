# Carril C

Solo el carril C edita este archivo. Índice y reglas: [../carriles.md](../carriles.md).

- **Rama:** `instrumentos/piezas` (desde main)
- **Carpeta:** `C:\Users\Gato\Documents\biblioteca-C`
- **Archivos que posee:** `plantilla/modelos/balanza/`, `plantilla/modelos/probeta/`, `plantilla/modelos/mechero/` y `plantilla/datos-instrumentos/` · puerto 8003
- **Encargo actual:** Piezas listas para imprimir: balanza granataria de triple brazo, probeta graduada y mechero de Bunsen ✔ (investigación con fuente, modelo 3D, datos del estándar §1–§10 y movimientos), sin depender del kit que extrae A
- **Estado:** Los tres instrumentos terminados en modo noche (6 dic), un commit por instrumento, **sin push**. Falta la aprobación de Gato de los modelos (capturas en cada `capturas/`) y confirmar los datos marcados como pendientes
- **Pedidos al núcleo:** ver «Lo que el kit tendrá que ofrecer» (abajo). Ninguno bloquea: los tres `.glb` ya cargan con `npr.js` tal cual

## Qué quedó listo

| | Balanza | Probeta | Mechero |
|---|---|---|---|
| Modelo real de referencia | OHAUS Triple Beam 750-S0 | PYREX 3022-100 | Humboldt H-5835 (gas LP) |
| Investigación (`plantilla/modelos/<id>/datos.json`) | ficha y manual del fabricante, leídos | ficha del fabricante e ISO 4788, leídas | medidas solo en extractos de buscador; flama, encendido y seguridad leídos |
| Modelo (`<id>.glb`, gltfpack) | 55 KB · 11 partes · 9 334 tri | 43 KB · 6 partes · 7 809 tri | 74 KB · 11 partes · 16 685 tri |
| Piezas que se atraviesan | 0 | 0 | 0 |
| Datos del estándar (`plantilla/datos-instrumentos/<id>.json`) | 11 fichas, 9 pasos, 8 errores, 9 preguntas, 4 retos | 7 fichas, 8 pasos, 10 errores, 10 preguntas, 5 retos | 11 fichas, 9 pasos, 11 errores, 11 preguntas, 5 retos |
| Movimientos | 8 | 6 | 8 |
| Capturas (`capturas/`) | frente, isométrico, arriba, 4 de cerca, silueta | frente, isométrico, 3 de cerca, silueta | frente (2 flamas), isométrico, apagado, 4 de cerca, silueta |

- **Cómo se regenera:** `bash plantilla/modelos/balanza/fuentes/exportar.sh <balanza|probeta|mechero>` (Blender 5.2 en
  segundo plano + `gltfpack -cc -kn -km -ke`, igual que el microscopio). Escribe el `.glb`, `portada.webp` y `capturas/`.
  Los modelos se construyen completos desde el script: no hay `.blend` que guardar (queda una copia en `%TEMP%\carril-C\`).
- **Código común:** `plantilla/modelos/balanza/fuentes/comun_c.py` (escena NPR, paleta del microscopio, grabados
  nítidos, prueba de choques entre partes, exportación con extras `cv_tipo`, `cv_hex`, `cv_gris`). Usa el kit sin tocarlo.
  `ver-glb.mjs` lista nodos, pivotes y materiales de un `.glb`.
- **Forma de los datos:** una sola para los tres, explicada en `plantilla/datos-instrumentos/README.md`.
- **Estado inicial de cada `.glb`:** balanza con las tres pesas en cero; probeta con el líquido a escala 1 (= 100 mL);
  mechero con collarín cerrado, llave cerrada y las tres flamas presentes (la página las oculta).

## Movimientos de cada pieza (resumen; el detalle con fórmulas está en `movimientos` de cada JSON)

Ejes en three.js (Y arriba). El pivote es el origen del nodo.

**Balanza**
- `balanza_brazo`: gira en Z sobre la cuchilla central, ± 1.3° (topes: dos pernos junto al fiel). Lo mueve el
  desequilibrio, nunca la mano. Arrastra fiel, pesas y perilla de cero.
- `balanza_soporte_platillo`: sube y baja ± 1.7 mm sin inclinarse, al contrario del fiel.
- `balanza_jinete_500g` y `balanza_jinete_100g`: se deslizan en X del brazo, 180 mm, con encaje en muescas (6 cada
  36 mm y 11 cada 18 mm); para salir de la muesca suben 1.3 mm.
- `balanza_jinete_10g`: se desliza libre, 1.8 mm por 0.1 g.
- `balanza_tornillo_cero`: gira y avanza ± 5 mm sobre su rosca.
- `balanza_platillo`: se quita y se pone (limpieza). Toda la balanza: se carga (bien de la base, mal del platillo).

**Probeta**
- `probeta_liquido`: escala en Y = mL ÷ 100. `probeta_menisco`: sube 1.913 mm por mL.
- Cámara: sube y baja ± 120 mm respecto al menisco (la paralaje se ve sola por la perspectiva).
- Raíz: se inclina hasta 110° hacia el pico (meter un sólido, vaciar) y puede caer de lado.
- `probeta_protector`: se desliza por el cuerpo y sale por la boca.

**Mechero**
- `mechero_llave_palanca`: gira 0–90° (cruzada = cerrada). `mechero_collarin`: gira 0–90° (ventanas sobre los orificios = abierto).
- `mechero_flama_azul`, `mechero_flama_cono`, `mechero_flama_amarilla`: se escalan desde la boca del tubo y ondulan;
  se muestran según gas y aire.
- `mechero_manguera`: la punta se desliza 26 mm (floja o puesta).

## Decisiones tomadas sin preguntar (modo noche)

1. **Sin marcas.** Los tres siguen un modelo real, pero no llevan logotipo ni nombre del fabricante (regla de la skill).
2. **Paleta del microscopio** (crema, negro mate, metal pintado y un solo acento coral): coral en la punta del fiel,
   en el protector de la probeta y en la palanca de la llave del gas. Los reales son grises o azules.
3. **Balanza:** brazos en aluminio mate claro y pesas en negro con flecha blanca. Con metal pintado la escala y la flecha
   se perdían al girar la cámara. Las pesas reales son metálicas.
4. **Balanza:** el soporte del platillo baja por una varilla dentro de una guía de la base. La real usa un eslabón
   articulado escondido; la varilla hace lo mismo a la vista y sin piezas que se crucen.
5. **Balanza:** 451 × 161 mm (dato de un distribuidor). La ficha de OHAUS da una sola medida para toda la serie.
6. **Balanza:** sin pesas adicionales ni brazo de tara. El modelo sí tiene los pivotes donde se cuelgan (nivel prepa).
7. **Probeta:** graduada de 10 a 100 mL y con leyenda «100 mL · TC 20 °C · ± 1 mL». La ficha dice «para contener»
   y ± 1 mL; ninguna fuente describe el texto impreso ni la marca más baja.
8. **Probeta:** pared de 1.6 mm, así que 1 mL sube 1.913 mm. Es una deducción dentro de los límites de ISO 4788.
9. **Probeta:** agua pintada de azul claro, para que el menisco se vea en el cel.
10. **Mechero:** modelo sencillo, solo con collarín, como los de las escuelas. La llave de la mesa y la manguera van
    en el mismo `.glb` porque el encendido y el apagado se hacen ahí.
11. **Mechero:** se enciende con cerillo antes de abrir el gas, como dicen los manuales mexicanos leídos (UAEH, UABC).
    Tres universidades de EE. UU. piden chispero; queda anotado en `datos.json`.
12. **Mechero:** los orificios de aire del tubo van dibujados; las ventanas del collarín sí son huecos reales.
13. **Capturas en JPG** (≈ 0.7 MB por instrumento) para no cargar el repo público.
14. **`docs/temas.md` no se tocó**: la regla es marcar al integrar, no antes.

## Dudas y pendientes para Gato

- **Aprobar los modelos** con las capturas (método pieza por pieza: máximo 3 vueltas por pieza).
- **Mechero: sus medidas no están confirmadas.** Altura, tubo, oliva y materiales vienen de extractos de buscador
  (las fichas no abrieron). Hay que abrir las dos URL de `datos.json` o medir un mechero de la escuela.
- **Medir en la escuela:** ancho y alto de la balanza; en la probeta, marca más baja, milímetros entre 10 y 100 mL,
  base y lugar del protector; en el mechero, base, collarín y tipo de ventanas.
- **Preguntar en la escuela:** ¿gas LP o natural?, ¿la llave de la mesa es de palanca?, ¿cerillo o encendedor?
- **Valores de ejemplo** marcados `"verificar": true`: masas de las monedas (confirmar en Banxico), piedra, sal,
  canicas, tornillo. No se publican sin confirmar.
- **Fotos reales** para la vista «real» de cada resultado: una lectura de la balanza, el menisco de frente y desde
  arriba, las dos flamas.
- **No se probó en la página:** los `.glb` se revisaron en Blender y por su estructura, no cargados en three.js.

## Lo que el kit tendrá que ofrecer para estos tres

Además de lo ya previsto (Conocer, Guíame, Ponte a prueba, sonido, controles alternativos):

1. **Estado declarado.** Variables con mínimo, máximo, paso e inicial, y derivadas calculadas. El microscopio las
   tiene escritas en `demo.js`; aquí vienen en el JSON.
2. **Tres gestos genéricos** atados a un nodo: deslizar sobre un eje con topes y encajes (pesas), girar con topes
   (collarín, llave, perilla de cero) y arrastrar un objeto suelto hasta una zona (muestra al platillo, cerillo a la boca).
3. **Movimiento que resulta, no que se agarra:** el brazo de la balanza con oscilación amortiguada, el nivel del líquido.
4. **Condiciones** para pasos, errores y retos sobre esas variables, con «durante N segundos» y «en este orden».
5. **Respuesta escrita** con tolerancia (± 0.1 g, ± 0.5 mL): el microscopio no la necesitó.
6. **Muestras con valor real** (masa, volumen, «caliente», «en polvo»): el equivalente del cajón de laminillas.
7. **Objetos auxiliares** que no son del instrumento: cerillo, gotero, vaso, vidrio de reloj, paño, alambre, pinzas.
8. **Cámara como control** (altura de los ojos en la probeta) y acercamientos por parte, como en el microscopio.
9. **Dos tipos de material nuevos en `npr.js`:** `liquido` (translúcido, sin escribir profundidad) y `flama`
   (emisivo, aditivo, con ondulación). Hoy se pintan opacos.
10. **Líquido que se inclina:** al ladear la probeta, la superficie debe seguir horizontal (recorte con un plano).
11. **Efectos de consecuencia reutilizables:** llamarada, nube de gas, tubo al rojo, grieta en vidrio, hollín,
    mancha en el platillo, derrame.
12. **Varios instrumentos en una escena:** el reto de densidad usa balanza y probeta; el de «no calentar la probeta», mechero.
13. **Tiempo acelerado** para esperas (el tubo se enfría en 2 min) y **arranques alternos** por reto (balanza
    desajustada, manguera agrietada).
14. **Evidencia por `id` de error**, igual para todos.

## Segundo encargo de noche (7 dic) · avance y lo que falta

Se cortó por límite de uso. Todo lo hecho tiene commit; nada con push.

**Hecho**
- Balanza: pesas corredizas metálicas con placa índice, sombra suave del tono de la mesa, escalas verificadas contra OHAUS, masas de monedas oficiales de Banxico (sin «verificar»).
- Mechero: base ancha y pedestal alto, flama amarilla alta y ondulada, flama azul corta con cono marcado, manguera de látex. La ficha de Humboldt ya abrió: altura, tubo, entrada de gas y materiales quedan leídos. Base y largo del tubo no están publicados (Gato los medirá).
- Probeta: patrón de rayas según ISO 384 (largas, medias, cortas). Numeración cada 10 mL: inferida, sin cita textual. El menisco se lee en su punto más bajo.
- Nuevos, con modelo, capturas y datos: vaso de precipitados de 250 mL, matraz Erlenmeyer de 250 mL y embudo con papel filtro. Carpetas nuevas del carril: `plantilla/modelos/vaso/`, `matraz/`, `embudo/`.
- `plantilla/modelos/balanza/fuentes/vidrio_c.py`: recipientes de vidrio, graduaciones a la altura real de cada volumen y contrato del líquido.

**Falta**
- Soporte universal con anillo (y tela de alambre), agitador de vidrio, tiras de pH con su carta, frasco gotero. La investigación ya está hecha (medidas con fuente en el informe de la sesión; hay que pasarla a `datos.json`). Carpetas vacías creadas: `soporte/`, `agitador/`, `tiras-ph/`, `gotero/`.
- `plantilla/datos-instrumentos/sustancias.json` (agua, agua con arena, agua con sal, vinagre, limón, jabón): los JSON de vaso, matraz y embudo ya lo citan y todavía no existe.
- Las dos prácticas («Separar una mezcla» y «Medir el pH»), con contenidos SEP `qui-3` (p. 69) y `qui-11` (p. 72).
- Termómetro y calorímetro (tercer encargo): solo se leyó la propuesta de B y se lanzó la investigación.
- Tabla de colores de pH: ningún fabricante la publica por valor; solo hay intervalos (rojo ≤ 3, naranja-amarillo 4–6, verde 7, azul 8–10, violeta ≥ 11). Habrá que copiar la carta del envase real.

## Lo que el kit tendrá que ofrecer para líquidos que se vierten y cambian de color

1. **Líquido recortable:** cada recipiente trae `<id>_liquido` con su interior completo. El kit lo corta con un plano horizontal a la altura del nivel y tapa el corte con un disco. Sirve igual para cilindro, cono y embudo.
2. **Tabla volumen → altura** por recipiente (`contenido.nivel_por_volumen` en cada JSON): el kit interpola.
3. **Verter:** al inclinar, el plano sigue horizontal; sale líquido cuando el plano alcanza el labio. El volumen que sale de uno entra al otro (se conserva), con chorro dibujado entre los dos.
4. **Sustancia como dato:** color, opacidad, turbidez y sólidos salen de una lista común; cambiar de sustancia cambia el color del material sin cambiar de modelo.
5. **Mezclar colores y estados:** turbio al agitar, se aclara al reposar; el sedimento (`<id>_arena`) y la costra (`<id>_sal`) aparecen, se escalan y se ocultan.
6. **Cambiar de color por reacción:** la zona de la tira de pH toma el color de la carta según el pH de la sustancia, con una transición de 1 a 2 segundos.
7. **Gotas y goteo:** una gota que se repite (embudo, gotero) con ritmo variable.
8. **Evaporar:** el nivel baja con el calor, aparece vapor y al final queda el sólido disuelto.
