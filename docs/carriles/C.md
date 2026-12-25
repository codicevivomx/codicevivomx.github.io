# Carril C

Solo el carril C edita este archivo. Índice y reglas: [../carriles.md](../carriles.md).

- **Rama:** `instrumentos/piezas` (desde main)
- **Carpeta:** `C:\Users\Gato\Documents\biblioteca-C`
- **Archivos que posee:** `plantilla/datos-instrumentos/` y, en `plantilla/modelos/`: `balanza/`, `probeta/`, `mechero/`, `vaso/`, `matraz/`, `embudo/`, `soporte/`, `agitador/`, `tiras-ph/`, `gotero/`, `termometro/`, `calorimetro/`, `capsula/`, `tripie/`, `pinzas/`, `prensa-jeringas/`, `dinamometro/`, `prisma/`, `espectroscopio/`, `multimetro/`, `circuito/`, `calorimetro-lata/`, `clavo-cobre/`, `calentador-solar/`, `clasifica/`; y, por encargo, las páginas `plantilla/interactivos/balanza/` y `plantilla/interactivos/termometro/` · puerto 8003
- **Encargo actual:** decimoséptimo encargo (11–12 dic): «Pulido C», lo que Gato encontró en su cel en las 9 piezas
  (prensa, separación, mechero, pH, dinamómetro, vacunas, sonidos propios y revisión de uso real). Detalle en
  «Decimoséptimo encargo»
- **Estado:** 24 piezas con investigación, modelo, capturas y datos; lista de sustancias y 2 prácticas; **10 páginas
  armadas con el kit (balanza, termómetro, probeta, pH, peso y masa, Clasifica y discute, Las vacunas, el mechero, la
  separación de mezclas y la prensa hidráulica)**. Falta la aprobación de Gato y confirmar lo marcado como pendiente
- **Kit:** main ya trae el kit (PR #28), unido a esta rama el 7 dic. La balanza importa `../kit/` (npr, sonido, tema
  y estilos se mudaron ahí) y `../microscopio-demo/vendor/`; la suite pasa 62 de 62 sobre la rama unida
- **Pedidos al núcleo:** ver «Qué le faltó al kit» y «Lo que el kit tendrá que ofrecer». Ninguno bloquea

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
| Cápsula de porcelana de 80 mL | Eisco CH0071C, Ø 80 × 30 mm | ficha leída; espesor de pared ajustado a la masa | 29 KB | 5 |
| Tripié con tela de alambre | Eisco CH0645A (120 × 210 mm) y tela CH0525A de 125 mm | fichas leídas | 14 KB | 5 |
| Pinzas para crisol | Eisco CH0729B, 241 mm, con arco | ficha leída (solo el largo; el resto, de la foto) | 33 KB | 6 |
| Prensa hidráulica de jeringas | montaje escolar; jeringas Norm-Ject de 5 y 20 mL | carta de diámetros del fabricante, leída; soporte y manguera propios | 56 KB | 11 |
| Dinamómetro de 5 N | Eisco PH0033C, división 0.1 N / 10 g | ficha de distribuidor leída; **medidas estimadas** (la ficha no las da) | 48 KB | 6 |
| Prisma con caja de luz | Eisco PH0556B, equilátero de 38 mm | ficha de distribuidor leída; índices del vidrio de tabla; dispersión calculada | 29 KB | 8 |
| Espectroscopio escolar | tubo de cartón, rendija de 0.2 mm, rejilla de 600 líneas/mm | dos guías abiertas leídas (rendija); rejilla del Eisco PH0595 | 54 KB | 8 |
| Multímetro digital | Steren MUL-005 (disposición) y DT830 (tamaño 139 × 78 × 40 mm) | manuales leídos; posición de perilla y bornes, de la foto | 42 KB | 10 |
| Circuito sencillo | pila E91, portapilas Keystone 2462, foco #14, interruptor PASCO EM-8815, caimanes Adafruit 1008 | fichas leídas; formas finas estimadas; electrodos de diseño propio | 58 KB | 10 |
| Calorímetro de lata con alimento | lata de refresco de 355 mL (Crown 12 oz), corcho con aguja, cacahuate, nuez, pantalla de cartón | lata y prácticas (K-State, Flinn, RSC) en fragmento; corcho, aguja y pantalla estimados | 52 KB | 7 |
| El clavo y el cobre | tubo PYREX 9800-18 (18 × 150 mm), clavo común 6d (ASTM F1667), gradilla propia, lija | tubo y clavo en fragmento; **color del sulfato calculado** (Beer-Lambert, `color-sulfato.mjs`) | 44 KB | 8 |
| Calentador solar | dos latas de conserva No. 300 (300 × 407), negra y blanca mate, plástico con liga y agujero; usa el termómetro (otro .glb) | lata (SFCR, USDA) y prácticas (NOAA, UWSP, UCF) en fragmento; liga y costillas estimadas | 73 KB | 6 |
- **Por pieza:** `plantilla/modelos/<id>/` trae `datos.json` (investigación, cada dato con fuente y nivel de evidencia),
  `fuentes/<id>.py`, `<id>.glb`, `portada.webp` y `capturas/`; `plantilla/datos-instrumentos/<id>.json` trae los datos
  del estándar (§1–§10) y los movimientos. En todas, ninguna pieza atraviesa a otra (prueba de choques en cada script).
- **Sustancias:** `plantilla/datos-instrumentos/sustancias.json` (agua, agua con arena, agua con sal, las tres juntas,
  vinagre, limón, agua jabonosa y ampliación), con color, turbidez, pH y fuente.
- **Prácticas:** `plantilla/datos-instrumentos/practicas/separar-mezcla.json` (SEP `qui-3`, `qui-4`, `qui-2`, p. 69, y
  `qui-6`, p. 70; ya evapora en cápsula sobre tripié y la toma con pinzas, con `variante_sin_capsula`) y
  `medir-ph.json` (SEP `qui-11`, p. 72, y `qui-2`). Los textos oficiales están copiados sin cambios de
  `plantilla/biblioteca/curriculo.json` del carril B.
- **Cómo se regenera cualquiera:** `bash plantilla/modelos/balanza/fuentes/exportar.sh <id>` (Blender 5.2 en segundo
  plano + `gltfpack -cc -kn -km -ke`, igual que el microscopio). No hay `.blend` que guardar.
- **Código común** (en `plantilla/modelos/balanza/fuentes/`): `comun_c.py` (escena NPR, paleta, grabados, prueba de
  choques, exportación con extras `cv_*`), `vidrio_c.py` (recipientes de vidrio, graduaciones a la altura real de cada
  volumen, molde del líquido, cápsula ajustada a su volumen, vidrio y agua que dejan ver el sedimento) y `ver-glb.mjs` (lista nodos y materiales). Usan el kit sin tocarlo.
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

## Cuarto encargo (7 dic)

- **Arena gris bajo el agua: corregida.** No era la arena: el azul del agua y el velo del vidrio se pintaban encima.
  Ahora el agua y el vidrio se vuelven casi transparentes justo donde la vista cruza el sedimento
  (`sobre_sedimento` y `molde_sobre` en `vidrio_c.py`) y la sombra de la arena es más clara. Solo cambian las
  capturas del vaso; el `.glb` es el mismo. En la página habrá que aplicar la misma regla (ver pedido 29).
- **Práctica de separación:** se filtra al segundo vaso, se pasa el filtrado a la cápsula, se evapora sobre el tripié
  con tela y la cápsula caliente solo se mueve con pinzas. Errores nuevos: tomarla con la mano, descentrarla,
  evaporar a sequedad con flama alta (salpica), ponerla caliente en la balanza.
- **Tres agentes en paralelo** investigaron y construyeron óptica, electricidad y fuerza; yo revisé capturas,
  estructura del `.glb` y datos antes de cada commit.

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
- **Cápsula:** se coloca en mesa, tripié o balanza; se inclina hacia el pico; el líquido se recorta y la sal aparece.
- **Tripié:** la tela se quita y se pone (se centra sola); el mechero entra entre dos patas; la cápsula apoya en y = 0.2125.
- **Pinzas:** los dos brazos giran en el remache, cada uno la mitad de la apertura (0–37°) en sentidos opuestos.
- **Prensa de jeringas:** los dos émbolos se deslizan ligados por el volumen (el grande sube ≈ 1/3.6 de lo que baja el
  chico); el agua de cada barril se escala; la pesa se pone y se quita del platillo.
- **Dinamómetro:** el indicador baja 20 mm por newton y el resorte se estira; el ajuste de cero gira (± 3 mm); el
  cilindro de aluminio se cuelga y se sumerge.
- **Prisma:** la rendija se abre de 0 a 12 mm; el prisma gira sobre su eje; la pantalla se acerca y se aleja; el interruptor enciende; el abanico y la
  mancha se colocan con los ángulos de la tabla calculada (rojo–violeta: 1.59°).
- **Espectroscopio:** el tubo se toma y se apunta a una de tres lámparas; la tapa de la rendija gira ± 90°.
- **Multímetro:** la perilla gira en 20 encajes de 18°; las clavijas entran y salen de los tres bornes; las puntas
  van libres; la pantalla la pinta la página (no hay dígitos en el `.glb`).
- **Circuito:** la navaja del interruptor gira 0–90°; el foco se desenrosca; las pilas salen y se voltean; los
  caimanes muerden las 8 terminales; los electrodos se cuelgan del vaso. Los cables los dibuja la página.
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
9. **Evaporar en cápsula** (desde el cuarto encargo), como la ficha del carril B. La variante en vaso quedó como
   `variante_sin_capsula` en la práctica, por si la escuela no tiene cápsula.
10. **Tiras de pH:** papel de un solo color por lectura (el escolar típico), no tiras de cuatro zonas. La carta trae
    los 14 números aunque la del fabricante consultado no trae 4, 11 ni 13.
11. **Termómetro:** de inmersión parcial (76 mm), que es el modelo de la ficha con ese intervalo exacto. Números
    impresos «de pie» a lo largo del vástago, como en los reales.
12. **Calorímetro:** doble vaso de aluminio (el que pide la práctica de la Universidad de Sonora), sin resistencia
    eléctrica y con cámara de aire en lugar de forro de unicel. No existe ficha de diseño del carril B para esta pieza.
13. **Capturas en JPG** y **`docs/temas.md` sin tocar** (se marca al integrar).
14. **Cápsula:** la ficha da 80 mL, Ø 80 y 30 mm de alto; el perfil interior se ajusta por script hasta dar 80 mL al
    ras. Se dibuja blanca vidriada por dentro y por fuera, con pico.
15. **Tripié triangular con tela aparte** (no el redondo): es el que tiene ficha con medidas leída.
16. **Pinzas:** proporciones del arco, las asas y el remache tomadas de la foto del producto; la ficha solo da el largo.
17. **Prensa de jeringas:** 5 mL contra 20 mL (ventaja ≈ 2.6 con los diámetros leídos, no el 4 «de libro»); el
    rozamiento de los émbolos va como constante estimada. Se añadió una pesa de 100 g, regla y burbuja de aire como error.
18. **Dinamómetro:** no estaba en el encargo; se hizo porque la ficha de la prensa lo usa para medir la fuerza. Trae
    el cilindro de aluminio para Arquímedes.
19. **Prisma:** va con su caja de luz, rendija corrediza y pantalla en un solo `.glb`; seis colores (sin añil) y el
    abanico exagerado no: los ángulos son los calculados, por eso la mancha es angosta.
20. **Espectroscopio:** el casero de tubo de cartón con rejilla de 600 líneas/mm (la variante con CD queda
    documentada en sus datos), con foco, ahorradora y LED para comparar. El espectro que se ve lo dibuja la página.
21. **Multímetro:** disposición del modelo escolar más común en México con manual leído; sale con la perilla en OFF
    y sin tapa de la pila (queda contra la mesa). Cables y dígitos no van en el `.glb`.
22. **Circuito:** todas las piezas en un solo `.glb`, sueltas; el circuito armado y el foco encendido solo existen
    en las capturas. Los datos lo describen como grafo (terminales, componentes con su resistencia, dos armados).
    Se añadieron electrodos para la prueba de conductividad en el vaso de 250 mL.
23. **La corriente se mide por el borne de 10 A:** con 2 pilas AA y el foco #14 salen ≈ 0.34 A, arriba de la escala
    de 200 mA (fundiría el fusible). Así quedó la guía.
## Dudas y pendientes para Gato

- **Aprobar los 21 modelos** con sus capturas (máximo 3 vueltas por pieza).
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
- **Sin fuente abierta en lo nuevo:** medidas del dinamómetro (largo, diámetro, carrera de 20 mm por newton);
  rozamiento de los émbolos de la prensa (5.5 N, visto solo en un resumen); proporciones de las pinzas; tipo de
  vidrio del prisma (se supuso crown); medidas del tubo del espectroscopio, de las lámparas y de la caja de luz.
- **Electricidad, por decidir o probar:** (a) todas las lecturas esperadas son calculadas, ninguna medida (3.00 V
  abierto, 2.82 V en el foco, 0.34 A); (b) el foco probablemente **no brilla** con agua con sal (≈ 0.1 A): la
  conductividad se leería con el multímetro, o se cambia el foco por un led; (c) dos pilas dan ≈ 2.8 V a un foco
  de 2.47 V: brilla de más; (d) resistencia del filamento en frío y conductividad del agua con sal, sin fuente;
  (e) solo el aviso de 127 V tiene cita (PROFECO); falta el protocolo de seguridad de la escuela.
- **Detalles visuales por revisar:** los caimanes quedan 2 mm antes del metal (no «muerden») y no tienen dientes;
  los rótulos del multímetro no se leen a 400 px; el prisma se ve chico en la vista general.
- **Medir en la escuela (nuevo):** cápsula (capacidad y diámetro), tripié (alto: el mechero debe caber debajo con su
  flama), prisma (lado), dinamómetros que haya (capacidad y división), jeringas que se consigan (diámetro interior).
- **Prensa de jeringas (11 dic), medir en la escuela:** Ø interior y exterior y largo del cilindro de las jeringas de
  5, 10, 20 y 50 mL que usen (marca; casi siempre de 3 piezas, con goma), con eso salen las áreas y los mm por mL de la
  página (`JER` en `prensa-jeringas.js`); largo y Ø interior de la manguera; masa del platillo; qué carga usan (100 g,
  500 g o 1 kg) y la fuerza para mover el émbolo sin carga (fricción); cilindro para Arquímedes (material y volumen).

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
29. **Sedimento visible:** el líquido y el vidrio no deben teñir el sólido del fondo (arena). En las capturas se
    resolvió bajando su opacidad donde la vista cruza el sedimento; la página necesita una regla equivalente
    (dibujar el sedimento después, o líquido menos opaco cerca del fondo).

**Para las piezas del cuarto encargo**

30. **Tipos de material nuevos:** `luz` (haz y colores: emisivo, sin sombra, aditivo), `pantalla` (recibe la mancha)
    y `rejilla` (película tornasol). Hoy se pintarían opacos.
31. **`kit/manos.js`: la mano «der» es una izquierda (24 dic; lo encontró F). DECIDIDO por Gato el 24 dic: lo corrige A en el kit, D lo une y C revisa sus agarres. Nadie más voltea manos.**
    comparten la apertura) y **objetos que se toman con otra pieza** (cápsula con pinzas).
32. **Resultado dibujado en 2D** junto al 3D: lo que se ve por el espectroscopio (espectro continuo o de líneas) y la
    pantalla del multímetro, generados con los datos del JSON.
33. **Clave `constantes`** en los datos (diámetros, índices, ángulos calculados): valores fijos que usan las fórmulas.
34. **Cables entre nodos:** curvas que la página dibuja de una terminal a otra (caimanes, puntas del multímetro,
    manguera de la prensa) y que siguen a las piezas al moverlas.
35. **Circuito como grafo:** saber si el lazo está cerrado y calcular voltaje y corriente en cada componente
    (ley de Ohm en serie) a partir de `circuito.json`; el multímetro lee de ahí según perilla y bornes.
36. **Trazo de rayos en 2D** (Snell en las dos caras del prisma y reflexión total) para redibujar haz, abanico y mancha.
## Quinto encargo (7 dic)

### Fase 1 · pasos que el kit evalúa
- El encargo decía 30 pasos; en texto libre había 104, en las 21 piezas. Ya están los 242 pasos (`guia.pasos`,
  `cuidado.antes`, `cuidado.despues`) en la gramática de `kit/condicion.js`, con las variables y derivadas que usan
  declaradas y con `lo_cambia` (qué control o acción las mueve).
- **Revisor:** `node plantilla/datos-instrumentos/revisar-condiciones.mjs <carpeta del kit> [ids]` compila cada
  condición con el kit y comprueba que solo use ids declarados. Hoy: 242 pasos, 0 fallas.
- **Sigue en texto libre** (lo pone cada página): 112 de 153 `errores.cuando`, 89 de 123 condiciones de retos y 89 de
  163 derivadas. También los pasos de `practicas/*.json`.
- **Por confirmar:** algunas `opciones` de pasos con respuesta las redacté yo (distractores), marcadas `verificar`.

### Fase 2 · circuito
- **Foco #1533** (2.7 V, 0.15 A, rosca E10; ficha de McMaster-Carr, leída): ≈ 154 mA con el multímetro en serie, cabe
  en A⎓ 200m (antes, el #14 de 0.30 A no cabía). Mismo bulbo: la malla no cambió.
- **LED rojo de 5 mm** (Kingbright WP7113ID, ficha leída) con resistencia de 100 Ω en una base con dos postes: nodos
  `circuito_led` y `circuito_led_luz`. La prueba de conductividad es pilas → electrodos → LED, sin foco.
- **Calculado, no medido:** todas las lecturas de la tabla. **Riesgo:** con dos pilas, tras el LED sobra ≈ 1.1 V para
  el líquido; si con agua salada no prende en el laboratorio, hay que pasar a tres pilas y recalcular la resistencia.
- `multimetro.json`: la corriente vuelve a medirse por VΩmA en A⎓ 200m; la clavija `10a` ahora es `diez_a` (el kit no
  admite ids que empiecen con número).

### Fase 3 · la balanza con el kit (`plantilla/interactivos/balanza/`)
- Misma cáscara que el estereoscópico (ids, diálogos, tema). El kit lee `balanza.json`: partes, 13 pasos de Guíame
  (`orden_guiame` mezcla cuidado y guía), errores con su `cuando`, preguntas por nivel, dos retos y la evidencia.
- **Lo propio de la página:** el fiel (resorte amortiguado, topes), las muestras en la mesa (se arrastran o se tocan),
  el vidrio de reloj, el polvo y el paño, cargarla bien o mal, la lectura de cerca dibujada con lupa del brazo de 10 g
  y la respuesta escrita.
- **Suite:** `node plantilla/modelos/balanza/fuentes/captura-balanza.mjs` (env `SITIO` solo si el kit está en otra
  carpeta). **62 pruebas, 0 fallas**, cel y compu, sin errores en consola.
  Capturas en `plantilla/modelos/balanza/fuentes/capturas-pagina/` (44, webp a la mitad) con `resultado.json`.
- **Arranque** (cel simulado: CPU 4× lenta, 4G lenta, gzip, mediana de 3): portada 2.4 s, Empezar → lista 0.5 s,
  458 KB en 27 archivos, sin bloqueos largos. Medido con una copia de `medir-arranque.mjs` (ver punto 7 abajo).
- **Datos:** la página usa copias de `balanza.json` y `balanza.glb`; tras cambiarlos,
  `node plantilla/modelos/balanza/fuentes/copiar-a-la-pagina.mjs` (la suite falla si difieren).
- **Sin probar:** en un teléfono real, con lector de pantalla real y el sonido (la suite corre en silencio).
- **Por confirmar:** masa de la botella de 1 L (1030 g) y del vidrio de reloj (18.4 g), marcadas `verificar`.

### Qué le faltó al kit
1. **Respuesta escrita en Guíame:** un paso con `pide_respuesta` no tiene cómo pedir un número; la página puso su
   propio diálogo y la variable `respuesta`.
2. **Varios retos:** `crearPrueba` maneja uno; la página los turna (moneda → desajustada) por fuera.
3. **`errores.cuando` y condiciones de retos:** `leerDatos` no los compila; la página llama a `condicion` para cada
   uno. Convendría que devolviera `errores[i].f` y `retos[i].condiciones[j].f`.
4. **Guíame con cuidado intercalado:** el kit da `pasos`, `cuidado.antes` y `cuidado.despues` por separado; para el
   orden real hizo falta la clave `orden_guiame` y unirlos en la página.
5. **Estado inicial de Guíame y de cada reto** (`arranque_guia`, `retos[].arranque`): lo aplica la página.
6. **Evidencia:** no hay «guardar» suelto ni lugar para datos propios (diferencia de la respuesta con la masa real);
   se usó `sesion.datos()` y `sesion.pasos(0)` para forzar el guardado.
7. **`medir-arranque.mjs`** tiene la tabla de páginas escrita a mano (evento y gancho): falta
   `balanza: { evento: "balanza-listo", gancho: "__balanza" }` o que se pasen por env.
8. **Sonidos:** `sonido.js` trae los del microscopio; la balanza reutiliza trinquete, pinza, interruptor y vidrio.
   Faltan los suyos (pesa que cae en la muesca, fiel contra el tope).
9. **Gramática:** `35.1 == 35 (± 0.1)` da falso por redondeo de punto flotante; `no X durante N s` se lee como
   `no (X durante N s)`; `null` se lee como palabra (usar un valor con nombre, p. ej. `nada`); los ids no pueden
   empezar con número.
10. **Opciones sin barajar:** el kit las muestra en el orden del archivo; hubo que repartir a mano la correcta.
11. **Datos junto a la página:** el servidor de pruebas sirve `plantilla/interactivos/`, así que el JSON y el `.glb`
    se copian a la carpeta de la página. Falta una ruta común o un paso de copia del kit.
12. **Movimiento que resulta** (el fiel) y **objetos que se arrastran a un lugar** (muestras al platillo): los hizo la
    página; servirán igual al dinamómetro, al termómetro y a los recipientes.

## Sexto encargo (7 dic) · el termómetro con el kit (`plantilla/interactivos/termometro/`)
**Tardó:** unos 50 min de trabajo (11:27 → 12:20), en una sola sesión, sin agentes.

- **Misma cáscara que la balanza** (ids, diálogos, tema, `../kit/`, three desde `../microscopio-demo/vendor/`).
  Usa los cuatro `.glb` ya hechos (termómetro, soporte, vaso, mechero) montados en la página sobre el eje del anillo.
- **Lo propio de la página:** agua que se calienta (τ 5 min hacia la flama, tope en `ebullicion` = 93 °C de CDMX,
  marcado `verificar`), se enfría sin flama (τ 25 min) y se queda en 0 °C con hielo; tiempo simulado 8 s = 1 min
  solo con la flama encendida; columna que sigue al bulbo (media vida 3 s); «estable» = cambió < 0.2 °C en 3 s.
  Gestos: arrastrar el termómetro o la pinza para subir/bajar (▲▼ en compu), tocar para sujetar (mesa → pinza →
  mano → estuche), tocar el vaso para servir 50 mL, el mechero para encender. La lectura de cerca (`lectura.js`) se
  dibuja en 2D: escala ±8 °C, menisco con corrimiento por paralaje (ojos arriba/abajo con ▲▼), columna cortada y la
  tabla del alumno.
- **Errores con consecuencia:** leer de lado (paralaje), sacarlo del agua para leer, tocar el bulbo con los dedos
  (sube a 34 °C), leer con el bulbo casi fuera, leer con la columna moviéndose, bulbo que toca el vaso (+6 °C),
  choque térmico, dejarlo en la orilla y medir con la columna cortada (+4 °C). Los de lectura bloquean la respuesta
  y dicen por qué. `agitar`, `apretar_de_mas` y `pinza_floja` quedan `en_esta_pagina: false`.
- **Guíame:** 12 pasos (`orden_guiame`: cuidado + guía + guardado). **Retos:** leer tres vasos (17, 46, 83 °C),
  hervir (responder la temperatura de ebullición ± 1 °C) y la columna cortada (avisar en vez de medir).
- **Suite:** `node plantilla/modelos/termometro/fuentes/captura-termometro.mjs plantilla/modelos/termometro/fuentes/capturas-pagina`
  (env `SOLO=<grupo>` para correr un grupo). **65 pruebas, 0 fallas**, cel y compu, consola limpia. Capturas webp a
  la mitad con `resultado.json`.
- **Arranque** (cel simulado: CPU 4× lenta, 4G lenta, gzip, mediana de 3): portada 2.4 s, Empezar → lista 1.0 s,
  560 KB en 29 archivos (378 KB antes de la portada), sin bloqueos largos.
- **Datos:** la página usa copias del JSON, la portada y los cuatro `.glb`; tras cambiarlos,
  `node plantilla/modelos/termometro/fuentes/copiar-a-la-pagina.mjs`.
- **Decisiones:** la marca de inmersión de 76 mm no cabe en un vaso de 250 mL; se usan 200 mL (62 mm) y bajar pide
  ≥ 40 mm; el pequeño error por inmersión parcial se calcula y está en `fisica`. La columna cortada solo se ve en la
  lectura de cerca, no en 3D. El reto «columna» se bajó de prepa a secundaria.
- **Sin probar:** teléfono real, lector de pantalla real y sonido.

### Qué le faltó al kit (termómetro)
1. **Montaje de varios `.glb`:** colocar soporte, anillo, vaso y mechero en su sitio lo hizo la página a mano.
2. **Materiales de flama y líquido:** el NPR no trae flama (aditiva) ni líquido translúcido; tampoco recortar el
   nivel del líquido según los mL.
3. **Fichas por nodo:** Conocer usa el nombre del nodo; tres fichas del mismo cuerpo (escala, inmersión, vástago)
   necesitaron `id_ficha` y `punto`, que el kit no entiende.
4. **Tiempo acelerado:** no hay reloj del kit; la página lleva su propio «8 s = 1 min».
5. **Respuesta escrita en Guíame y varios retos:** igual que en la balanza (puntos 1 y 2).
6. **Errores con `durante`:** necesitan evaluarse en cada cuadro; los de lectura (`respondio`) solo deben evaluarse
   al responder, si no cuentan de más. Convendría un `cuando_al_responder` o un tipo de error «de lectura».
7. **`medir-arranque.mjs`:** sigue con la tabla escrita a mano; falta
   `termometro: { evento: "termometro-listo", gancho: "__termometro" }`.
8. **Sonidos:** faltan vidrio contra vidrio, agua que se sirve y que hierve.
9. **Zonas de toque para piezas delgadas:** el vástago mide 6 mm; la página agregó cilindros invisibles más gruesos.
10. **Datos junto a la página:** igual que la balanza (punto 11): copias del JSON y los `.glb`.

## Séptimo encargo (7 dic) · ácido neto y portadas
- **`acido_neto_mol_L`** en `sustancias.json` para vinagre (0.83), limón (0.76), agua con bicarbonato (−0.23) y agua jabonosa
  (−0.034): mol/L de H⁺ que cede (+) o acepta (−) al neutralizarse; cada uno con `acido_neto_calculo`, fuente y URL.
  Vinagre, bicarbonato y jabón quedan `verificar` (acidez de la etiqueta, peso de la cucharadita, receta del jabón).
- **Portadas:** las 24 de `comun_c.portada` ya tenían fondo transparente (como la balanza); la única con fondo
  opaco era la del estereoscópico. Se rehízo desde la página con `?captura=portada` guardando el canvas con alfa:
  `plantilla/modelos/estereoscopio/fuentes/portada-estereo.mjs`. No se tocaron `kit/` ni el código de las páginas.

## Octavo encargo (7 dic) · piezas para las prácticas nuevas
Fichas: `docs/propuestas/calorimetro.md`, `clavo-cobre` y `fisica-fis-7.md` (carril B). Un commit por pieza; revisor
sin fallas en las tres (16, 15 y 18 pasos). No se tocaron `kit/` ni las páginas.
- **Calorímetro de lata** (`calorimetro-lata`): lata de 355 mL con boca abierta y lengüeta levantada, corcho con aguja,
  cacahuate y nuez, pantalla de cartón con puerta. La lata cuelga 3 cm sobre la muestra (pinza del soporte). Lata de
  metal en toon mate: el reflejo se leía como agujero.
- **El clavo y el cobre** (`clavo-cobre`): tubo PYREX 18 × 150 mm en gradilla, clavo 6d con capas de óxido y de cobre
  (hijas del clavo, se muestran según el avance), polvo de cobre, lija. **Color del sulfato calculado** con
  Beer-Lambert y CIE (`color-sulfato.mjs`): 0.5 M en el tubo = `00CEF2`; tabla por concentración y para vaso en
  `sustancias.json`. Fórmulas CIE de memoria (fuente «sin_abrir»): comparar con una foto real.
- **Calentador solar** (`calentador-solar`): dos latas No. 300 (negra y blanca mate, con «NEGRA» y «BLANCA» para no
  depender del color), agua, plástico con liga y agujero de 4 mm de radio para el termómetro (la pieza `termometro`,
  uno por lata). El plástico no lleva contorno (lo volvía opaco). La física de la página es de ejemplo: la ficha pide
  medir en el patio.
- **Pendientes:** abrir las fuentes (todas en fragmento), medir el material real, termosifón con fuente de la CONUEE,
  foto real del sulfato de cobre.

## Noveno encargo (8 dic) · bug de la balanza, la probeta con el kit y las fuentes en fragmento
- **Balanza (commit aparte, `e65e698`):** cada muestra se apoya en el platillo a su escala real (sin flotar ni
  atravesarlo) y se mueve con él; la sal va dentro del vidrio de reloj (se ven los dos). Prueba nueva `visibles` en
  `captura-balanza.mjs`: cada muestra visible en el platillo en 360, 390 y 412.
- **Probeta con el kit** (`plantilla/interactivos/probeta/`): probeta PYREX de 100 mL, vaso de 250 mL con agua,
  gotero de plástico, piedra / canicas / tornillo y una tina para vaciar. Se usa con la mano: dedo en el vaso → sube,
  se inclina y vierte (el primer segundo despacio, luego chorro); toque al gotero → una gota de 0.05 mL (sostenido,
  cada vez más seguidas); arrastrarlo hacia abajo → lo mete y saca agua; arrastrar la boca de la probeta → se
  inclina sobre la arista de su base (boca abajo sobre la tina se vacía y sale el sólido); arrastrar el sólido a la
  boca → resbala si está inclinada, cae de golpe si está de pie. Tocar la probeta de pie abre la escala de cerca
  (`lectura.js`, 2D): menisco, paralaje calculada (la escala está 12.9 mm delante del centro del menisco), ojos que
  se arrastran, gotero tocable, lectura real del archivo.
- **Errores con consecuencia:** leer de lado (los ojos bajan solos a nivel y se ve cómo cambia), leer en la orilla
  del menisco (dos líneas: «Leíste aquí» y «Aquí se lee»), leer inclinada, pasarse de la raya (flecha al gotero y
  cómo sacar el agua), contestar pasado, derramar por el pico (pasa de 112 mL; charco), sólido de golpe (salpica y
  estrella el fondo: el agua se sale), el agua no cubre el sólido.
- **Guíame:** 13 pasos (revisar, verter, de cerca, ojos, gotas, leer, inclinar, piedra, de pie, leer el volumen,
  vaciar, escurrir, guardar), con el campo para escribir dentro de la escala de cerca. **Retos:** 37 mL exactos y el
  volumen de la piedra por desplazamiento (se agregó «ojos a la altura del agua al leer»).
- **Prueba del alumno nuevo:** cada paso nombra la pieza y dónde está; la suite recorre Guíame con toques reales en
  360, 390 y 412 y revisa en cada paso que la flecha se vea sin que la tape la tarjeta y que el texto no se corte.
- **Suite:** `node plantilla/modelos/probeta/fuentes/captura-probeta.mjs plantilla/modelos/probeta/fuentes/capturas-pagina`
  (`SOLO=arranque|toques|errores|guia|anchos|lectura|conocer|prueba|extras`). **97 pruebas, 0 fallas**
  (cel 360, 390 y 412 y compu; consola limpia). Corrida final de las tres: balanza 95/95, termómetro 67/67, probeta 97/97.
- **Balanza tras unir el kit v3:** con el «marco» de la cámara del kit la vista completa en cel quedaba lejos y la
  moneda de 50 centavos no se veía en 360/390; se acercó (`cel` 0.335 → 0.27).
- **Arreglos que salieron al probar:** clic fantasma (al tocar la probeta se abría la escala y el clic caía en
  «Lectura real»; ahora se ignoran los clics del primer instante); el agua al vaciar caía en la orilla de la tina;
  los ojos no bajaban con el diálogo abierto.
- **Datos:** copias en la página con `node plantilla/modelos/probeta/fuentes/copiar-a-la-pagina.mjs`.
- **Sin probar:** teléfono real, lector de pantalla real, sonido; arranque en cel lento no medido.

### Fuentes en fragmento (revisadas el 8 dic)
57 citas en `plantilla/modelos/*/datos.json`; cada una lleva ahora `revision` con lo encontrado.
- **Confirmadas (pasan a `leido`):** SFCR (398 mL = 300 × 407, versión 2019), Shopena (300 × 407 = 76.2 × 112.7 mm),
  NOAA (latas blanca y negra mate), Crown (355 mL, Ø 66 mm, alto 122.22 mm), Sencon (211 = 2 11/16 in ≅ 68 mm,
  nominal), K-State (100 mL en la lata chica; dice «nueces sin cáscara»), MDPI (0.45–0.59 g por grano), USDA 172430
  (567 kcal/100 g, en espejo), McMaster #14 (2.47 V, 0.7 W, E10), Adafruit 1008 (12 caimanes, 381 mm), Corning
  9800-18 (27 mL, Ø 18 mm), IIBEC (6d = 2 × 0.113 in, cabeza 0.266 in), SERC (el clavo lijado se cubre de cobre),
  BD 303172 (es la jeringa de 1 mL: solo sirve de ejemplo de graduación), USP <1101> (gota de 45–55 mg ≈ 0.05 mL).
- **Corregidas:** SERC/MnSTEP usa **cloruro** de cobre II sin concentración, no sulfato 0.5 M → el 0.5 mol/L del
  sulfato queda como valor de diseño (`concentracion_verificar` en `sustancias.json`); LibreTexts no dice que el
  Cu²⁺ absorba en el rojo, solo mide a 620 nm; los 66 mm de la lata son de Crown, no de Sencon.
- **No legibles (PDF comprimido; abrir a mano):** USDA tabla 2, UCF, guía de calentadores (iter.es), UCM, Flinn,
  Anchorage, guía estructural (ASTM F1667), divulgameteo.
- **No abrieron:** Fisher (11 páginas: no responde a lecturas automáticas), Sigma-Aldrich, Zoro, Eisco, Ward's,
  Thomas, Avantor/VWR, Chewy, Questacon, DOAJ, RSC (2), SLU (404), UWSP (el PDF ya no está), Ecotec UNAM
  (certificado), manual MADO-13 de la UNAM (la dirección ya da la portada). Siguen en `fragmento`.

### Qué le faltó al kit (probeta)
1. **Texto literal en las condiciones:** `pregunta == nivel` compara con la *variable* `nivel`; no hay comillas para
   decir «el texto nivel». Se rodeó con `no pregunta == volumen`.
2. **Campo para escribir fuera de la tarjeta:** en la escala de cerca la tarjeta de Guíame no se ve; la página puso
   el `campoRespuesta` del paso bajo la pista (`#o-campo`). Convendría que Guíame lo ofrezca.
3. **Clic fantasma** al cambiar de vista con un toque (cel): cualquier página con «tocar para abrir» lo tendrá.
4. **Montaje de varios `.glb` y piezas propias** (gotero, sólidos, tina): igual que en el termómetro, a mano.
5. **Arrastrar un objeto a un destino** (el sólido a la boca) y **sostener para verter**: la página los hizo a mano
   (`crearArrastre` de `movimiento.js` no da «soltar sobre» con radio en pantalla).
6. **`medir-arranque.mjs`:** falta `probeta: { evento: "probeta-listo", gancho: "__probeta" }`.

## Décimo encargo (8 dic) · medir el pH de sustancias de casa con el kit (`plantilla/interactivos/ph/`)
- **Mesa:** cinco frascos gotero (copias de `gotero.glb`, con etiqueta escrita y rótulo): vinagre, jugo de limón,
  agua, agua con jabón y agua con bicarbonato; envase de tiras (tapa roja que se quita y se pone), tira de
  `tiras-ph.glb` sobre un azulejo blanco, carta de colores, vaso chico con su gotero de plástico y bote.
- **Se usa con la mano:** tocar el envase saca una tira; tocar un frasco saca su gotero (sobre la tira seca o, si no
  hay, sobre el vaso chico) y tocarlo otra vez lo regresa; un toque al gotero = una gota (sostenido, gotas seguidas);
  arrastrarlo lo lleva a la tira, al vaso o a otro frasco; tocar la tira abre la **carta de cerca** (`carta.js`, 2D):
  la tira se arrastra junto al color (o se toca un campo, o ← →) y se anota «Ácido / Neutro / Básico»; arrastrar la
  tira al bote la tira; la tapa roja cierra el envase. El gotero de plástico toma del vaso y deja una gota en la tira.
- **Química (`quimica.js`):** el pH sale de un balance de cargas: vinagre y limón como ácidos débiles con Ka efectiva
  calibrada a la tabla (2.9 y 2.2), jabón calibrado a 10, bicarbonato con el sistema del carbonato (pKa 6.35 y
  10.33 → 8.3). Con ácido se hace CO₂: arriba de 0.033 mol/L sale en burbujas (se ven en el vaso). 10 gotas de
  vinagre marcan 7 hacia las 40 gotas de bicarbonato; no se puede pasar de 8.3 (el bicarbonato solo es 8.3).
  `sustancias.json`: el bicarbonato pasa de 8.5 a 8.3 (calculado; sigue `ph_verificar`).
- **Errores con consecuencia y conteo:** meter la tira al frasco (se pinta y el rótulo dice «contaminado»), reusar la
  tira (colores mezclados), chorro (se empapa y escurre), dedos en la zona (mancha naranja), tocar con la punta del
  gotero (el frasco se contamina al regresarlo), gotero en otro frasco, comparar después de 30 s (no se anota),
  elegir otro color («Elegiste» y «Aquí va», lado a lado) y ácido/básico al revés (la escala se ilumina). «Probar»
  queda fuera de esta página.
- **Guíame:** 16 pasos (tira nueva, gotero, una gota, regresarlo, comparar, anotar, al bote, el jabón, anotar, al
  bote, 10 gotas de vinagre al vaso, 20 de bicarbonato, medir la mezcla con el gotero de plástico, leerla, hasta 7 y
  terminar limpio). **Retos:** las cinco en orden (una tira cada una, ordenadas en la tabla) y neutralizar el
  vinagre hasta 7 (máximo 6 tiras). **Tabla** con escala 1–14 y ordenar; 12 preguntas (8 de secundaria).
- **Suite:** `node plantilla/modelos/tiras-ph/fuentes/captura-ph.mjs plantilla/modelos/tiras-ph/fuentes/capturas-pagina`
  (`SOLO=arranque|toques|errores|guia|anchos|carta|conocer|prueba|extras`). **104 pruebas: 101 bien en la corrida única**; las 3 que fallaron eran «Guíame completa» en 360, 390 y 412, y fallaron por la condición de la prueba (pedía la lista de errores vacía y trae los 9 contadores en 0). Los datos de esa corrida muestran el paso 16 de 16 y 0 errores en los tres anchos. La condición ya está corregida, pero no se volvió a correr. Consola limpia; la neutralización llegó a 7 con 48 gotas en Guíame (6, 6, 6, 7) y con 43 en el reto.
- **Arreglos que salieron al probar:** las piezas internas del gotero se llaman `gotero_frasco`, `gotero_bulbo`… y
  se confundían con los goteros de la mesa (los toques ahora solo reconocen nombres de la mesa); el gesto guardaba el
  id del dedo encima del id del frasco; esperar a que acabaran las burbujas hacía leer la tira pasados 30 s; el bote
  tapaba el vaso chico; los rótulos de los frascos se encimaban; el reloj de la tira tapaba los números de la carta.
- **Datos:** copias en la página con `node plantilla/modelos/tiras-ph/fuentes/copiar-a-la-pagina.mjs`.
- **Sin probar:** teléfono real, lector de pantalla real, sonido; arranque en cel lento no medido. Los colores de la
  carta siguen sin ser los de un envase real.

### Qué le faltó al kit (pH)
1. **`phDeMezcla` falla con ácidos débiles:** el vinagre solo da pH 0.08 (lo trata como fuerte). La página usa su
   propio `quimica.js` (balance de cargas, Ka efectiva, carbonato y CO₂); convendría que el kit lo absorba.
2. **Texto literal en las condiciones (otra vez):** `gotero_sobre == tira` compara con la variable `tira`; se usaron
   los valores `la_tira` y `el_vaso`.
3. **Varias copias de la misma pieza en Conocer:** cinco frascos del mismo `.glb` comparten nombres de nodo; la
   página mapea cada copia a la ficha a mano.
4. **Botones de respuesta fuera de la tarjeta de Guíame** (Ácido / Neutro / Básico bajo la carta de cerca): la
   página los marca como guiados; igual que el campo para escribir de la probeta.
5. **Arrastrar a un destino** (tira al bote o a un frasco, gotero a la tira, al vaso o a otro frasco): hecho a mano.
6. **`medir-arranque.mjs`:** falta `ph: { evento: "ph-listo", gancho: "__ph" }`.

## Undécimo encargo (9 dic) · peso y masa con el kit: dinamómetro y balanza (`plantilla/interactivos/dinamometro/`)
- **Datos propios:** `plantilla/datos-instrumentos/peso-y-masa.json` (el `dinamometro.json` de la ficha sigue igual
  para Arquímedes). Mesa: dinamómetro de 5 N colgado de la pinza del soporte, balanza de triple brazo girada 90° (el
  platillo al frente; las escalas se leen de lado) y cuatro objetos: cilindros de aluminio, hierro y latón (copias
  del cilindro del `.glb`, recoloreadas) y una pesa de 100 g dibujada por la página. El anillo del soporte va oculto.
- **Se usa con la mano:** arrastrar de lado sobre la tuerca pone el cero (45 px por mm); arrastrar un objeto lo lleva
  al gancho, al platillo o a la mesa; tocarlo colgado o en el platillo lo regresa; jalar el gancho hacia abajo (más de
  5 N deforma el resorte: el cero se corre 1 mm); las pesitas de 500 g y 100 g se arrastran por su brazo y caen en la
  muesca; la de 10 g se ajusta en una **lupa 2D** (a 0.1 g) que aparece en la vista de la balanza.
- **Errores con consecuencia y conteo:** sin cero, escala equivocada (los gramos de la derecha), leer con el disco
  moviéndose, masa sin equilibrio, pesita entre muescas, leer con el fiel moviéndose y sobrecarga.
- **Guíame:** 12 pasos (cero, colgar el aluminio, verlo de cerca, leer el peso, al platillo, equilibrar, leer la
  masa, N/kg, colgar el latón, su peso, su masa, guardar todo en cero). **Retos:** pesar el hierro (el cero empieza
  corrido) y la masa sin balanza (peso ÷ 9.8). **Tabla** de peso, masa y N/kg con gráfica; 10 preguntas (8 de secundaria).
- **Suite:** `node plantilla/modelos/dinamometro/fuentes/captura-dinamometro.mjs plantilla/modelos/dinamometro/fuentes/capturas-pagina`
  (`SOLO=arranque|toques|errores|tarjetas|guia|anchos|conocer|prueba|extras`). **81 de 81** en la corrida final
  (Guíame completa con toques reales y respuestas escritas en 390×844 DPR 3, 360 y 412; consola limpia). Hubo dos
  corridas completas antes (76 y 78 de 81): los fallos eran tiempos de la prueba con la máquina cargada por otra
  suite; la prueba ahora espera a la cámara, al marco, al fiel quieto y reintenta el campo.
- **Arreglos que salieron al probar:** la balanza se cortaba en el cel (se giró); la pista tapaba la escala de cerca;
  arrastrar un objeto colgado contaba como jalón (sobrecarga falsa); a 360 px la tarjeta con campo pasaba de la mitad
  del lienzo y el marco del kit dejaba de encuadrar (campo y «Listo» en una fila, letra de 14 px y textos más cortos;
  prueba nueva `tarjetas`); en Conocer, soltar el dedo tronaba antes de abrir la ficha; el campo del reto tapaba la
  tuerca (ahora es la primera fila de la barra de acciones, que el marco sí respeta, y el reloj sube lo que mide).
- **Datos:** copias en la página con `node plantilla/modelos/dinamometro/fuentes/copiar-a-la-pagina.mjs`.
- **Verificar en la escuela:** masas de los cilindros (66.3, 192.9 y 207.1 g son de catálogo), escala de 20 mm por
  newton y alcance de 5 N (500 g en la escala de la derecha), cuánto se corre el cero tras una sobrecarga, y el
  contenido de la SEP (secundaria) para peso y masa.

### Qué le faltó al kit (dinamómetro)
1. **Varios `.glb` en una mesa** (dinamómetro, balanza y soporte): la página los carga y acomoda a mano.
2. **Arrastrar a un destino** (objeto al gancho, al platillo o a la mesa): hecho a mano otra vez (también en pH).
3. **Lectura de cerca en 2D** (la lupa de la pesita de 10 g): sin pieza del kit.
4. **Campo para escribir en los retos:** `retoDeDatos` no lo trae; la página lo pone en la barra de acciones y
   mueve el reloj (`--reto-alto`). Convendría que el kit lo traiga y que el marco lo tome en cuenta.
5. **El marco se apaga si la tarjeta cruza la mitad:** `medirMarco` cuenta `#pasos` arriba y abajo a la vez y, si la
   franja queda en menos del 30 %, encuadra con el lienzo entero (a 360 px tapó el disco). Conviene que el kit
   tome la tarjeta solo de un lado.
6. **Texto literal en las condiciones (otra vez):** se usó `nada` como valor.
7. **`medir-arranque.mjs`:** falta `dinamometro: { evento: "dinamometro-listo", gancho: "__dinamometro" }`.

## Pendientes anotados por A · auditoría contra el estándar (9 dic)

Los escribió el carril A (encargo de Gato: auditar los 5 instrumentos de `main` en 390 × 844 contra los 13 puntos y
el §14 nuevo). A no tocó páginas ni modelos de C. Herramientas para repetir la revisión:
`node plantilla/modelos/kit-instrumentos/fuentes/auditar-estandar.mjs <carpeta>` (tabla y capturas) y
`captura-acabado.mjs <carpeta>` (todos lado a lado).

1. ✅ **Hecho por C (commit fba7501, 9 dic):** blindaje de la probeta con el Guíame en 390 × 844 @3 y `crearRevisor` (98/98). ~~**Probeta · §13 blindaje (falta todo):** `index.html` sin `<script src="../kit/arranque.js"></script>` antes de
   `tema.js`; `probeta.js` sin `instalarAvisos("probeta")`, sin `vigilarVista3d` tras `renderer.render` y sin los
   ganchos `sonda3d` y `campoDebe` en `__probeta`; su suite sin el recorrido de Guíame en 390 × 844 @3 con
   `crearRevisor`. Los 5 pasos están en `docs/carriles/A.md` («blindaje en celular»). El 9 dic C tenía `probeta.js`
   e `index.html` modificados sin commit: si ya es esto, solo falta subirlo.~~
2. ✅ **Hecho por C (10 dic, decimotercer encargo).** ~~**Termómetro · §12 palabra partida:** en 390 de ancho el botón «Escribir la temperatura» sale en tres renglones
   con la palabra cortada («temperatur / a»). Acortar el texto (p. ej. «Escribir lectura» o «Escribir °C»); en 360 y
   412 revisar igual. La auditoría lo detecta como «palabra partida».~~
3. ✅ **Probeta hecha por C (10 dic, opacidad del vidrio 0.42); el vaso queda pendiente** (y su borde lechoso de `docs/fidelidad.md`). ~~**Probeta y vaso · §8 contraste:** el vidrio casi no se distingue del fondo claro en la vista completa (el
   cuerpo de la probeta se pierde; solo se ve el aro naranja). Subir un poco la opacidad o el contorno del vidrio, o
   oscurecer la mesa detrás.~~
4. ✅ **Hecho por C (10 dic, decimotercer encargo).** ~~**Balanza, termómetro y probeta · §14 contorno:** en la página va parejo en 0.7 mm (`contorno(o, 0.0007)`); el
   estándar pide 1.1 mm en el cuerpo (base de la balanza, soporte y mechero del termómetro) y 0.8–1.0 mm en las
   demás piezas; el vidrio se queda en 0.6–0.7. En las portadas de Blender ya va bien (`c.parte(..., 0.0014)`).~~
5. ✅ **Hecho por C (10 dic, decimotercer encargo).** ~~**Balanza · §14 acabado del cuerpo:** sin cantos gastados (`crema_gastado` en el filo de arriba de la base), sin
   tornillos a la vista y sin logo «amoxtli» al frente. La función `gastar` y `tornillo` están en
   `plantilla/modelos/estereoscopio/fuentes/modelar.py` (en mm; en `comun_c.py` irían en metros). Lo mismo para el
   soporte universal y la base del mechero. Dinamómetro y tiras de pH: revisar con la lista del §14 cuando tengan
   página.~~
6. **Balanza y termómetro · §14 encuadre:** con Guíame abierto en el paso 1 la balanza guardada ocupa menos de un
   tercio de la franja libre, y el montaje del termómetro, la mitad. Meta: dos tercios del alto de la franja.
7. **Vistas de cerca (balanza, termómetro, probeta):** entre los botones y el mensaje queda una franja blanca vacía
   de unos 100 px en 390 × 844. No rompe nada; se ve como hueco.
8. **Niveles (§7), hecho por A en el kit:** `leerDatos` toma el nivel de la dirección (`?nivel=prepa`,
   `?nivel=examen`) si la página no lo pasa. Probado en balanza, termómetro y probeta (6/7/9, 6/7/8 y 7/9/11
   preguntas). Falta decidir con Gato si lleva selector a la vista.
9. ✅ **Hecho por C (10 dic, decimotercer encargo).** ~~**Balanza · §12 cámara:** `probar-camara.mjs` falla en «alejar tiene tope» (3.005 m contra 1.623 m de la vista
   completa: 1.85 veces; el tope es 1.25). Viene de acercar la vista completa en cel (`cel` 0.335 → 0.27) sin tocar
   `lejos`, que toma la vista más lejana («guardada»). El 8 dic pasaba. Las demás pruebas de cámara de la balanza pasan.~~

## Duodécimo encargo (9 dic) · blindaje de probeta, pH y dinamómetro; «Clasifica y discute» (bio-5) con el kit

### Blindaje (pedido de 5 pasos de `docs/carriles/A.md`)
- `kit/arranque.js`, `kit/aviso-error.js` y `kit/lienzo-seguro.js` no estaban en main: se unió `origin/demo/microscopio`
  (rama del carril A) a `instrumentos/piezas` (commit 7af6007), además de `origin/main`.
- Probeta, pH y dinamómetro: `arranque.js` antes de `tema.js`; `instalarAvisos` y `reportar` en lugar del registro
  propio de errores; vigía de campo negro (el ocular de la probeta y del pH, la lupa del dinamómetro) y de vista 3D
  vacía; ganchos `sonda3d` y `campoDebe`. Cada suite recorre Guíame en 390 × 844 @3 con `crearRevisor`
  (`plantilla/modelos/kit-instrumentos/fuentes/blindaje.mjs`): **probeta 98/98, pH 105/105, dinamómetro 82/82**, sin fallas
  del blindaje (commit fba7501).

### «Clasifica y discute» (`plantilla/interactivos/clasifica/`)
- **Primer mini-encargo de `docs/siguientes-piezas.md`** (bio-5, Biología 1.°). Actividad 2D con el kit, sin modelo
  3D: las fotos reales del microscopio y del estereoscópico, en el visor de mosaicos dentro de la página (decisión de
  Gato: «Visor dentro»), y **tarjetas 2D pintadas** (decisión de Gato) con el mismo acabado del microscopio:
  `plantilla/modelos/clasifica/fuentes/pintar-tarjetas.mjs` (Kuwahara, línea de tinta, grano de papel y borde de
  acuarela, a partir de la foto real) → `tarjetas/<id>.webp`, 360 px, 13 tarjetas, ≈ 200 KB.
- **Doce organismos:** hormiga, ser humano (mejilla), levadura, moho del pan, cebolla, maguey morado, chía, nopal, alga
  verde del charco, diatomea, paramecio y bacteria del yogur; más la **euglena** como caso difícil. Cuatro fotos nuevas
  de Wikimedia (decisión de Gato: hongos y un protista con licencia y ≥ 2500 px): levadura (~delta, CC BY-SA 4.0),
  *Rhizopus* y *Euglena* (J. Reischig, CC BY-SA 3.0) y diatomeas *Navicula* (MarekMiś, CC BY 4.0). Créditos en
  `clasifica/fotos/creditos.json`; mosaicos con `hacer-mosaico.mjs`.
- **Tres vistas:** *Tarjetas* (observar con zoom y contestar con qué se nutre, se relaciona y se reproduce: 3 opciones
  revueltas, la buena es la primera del archivo); *Grupos* (charolas con criterio de nutrición y de reproducción;
  tocar y «Poner aquí» o arrastrar; hasta 6 grupos; «No cabe en ningún grupo» aparece con la euglena); *Árbol*
  (unir de dos en dos, separar, comparar con el árbol de consulta: ✓/✗ por **pariente más cercano**, el grupo más
  chico que contiene a cada organismo; ver el árbol de consulta con sus grupos y la fuente).
- **Errores con consecuencia y conteo:** agrupar por el aspecto (la tarjeta se voltea y muestra la estructura que la
  distingue), poner una tarjeta en un grupo cuyo criterio no cumple (motivo en la tarjeta) y forzar el caso difícil.
- **Guíame:** 12 pasos (observar la levadura, contestar levadura, nopal y hormiga, primer criterio, agrupar los 12,
  predecir si los hongos son parientes de plantas o animales, unir hormiga y humano, completar el árbol, comparar,
  acomodar la euglena, y «toda clasificación tiene alcances y límites»). **Reto** «los doce y su árbol» (600 s);
  **11 preguntas** (10 de secundaria). Evidencia: fichas, predicción y árbol en el resumen.
- **Flecha 2D:** la página reusa la clase `kit-senal` sobre la mesa (la del kit es solo 3D); la mesa se desplaza sola
  hacia lo señalado cuando cambia el paso o algo lo movió, y no jala la lista si el alumno la desplazó.
- **Suite:** `node plantilla/modelos/clasifica/fuentes/captura-clasifica.mjs plantilla/modelos/clasifica/fuentes/capturas-pagina`
  (`SOLO=arranque|fichas|grupos|errores|arbol|guia|anchos|prueba|extras`). **87 de 87** y consola limpia: Guíame
  completa con toques reales en **390 × 844 DPR 3**, 360 y 412 (flecha y contorno visibles, texto completo, árbol 12 de
  12, sin errores) y blindaje en 390 (la foto real no queda en negro; 14 revisiones del visor, 0 fallas); las 13 fotos
  cargan; compu con mouse. Los `<select>` de criterio se tocan y se eligen por script (Chrome sin ventana no abre
  la lista nativa).
- **Arreglos que salieron al probar:** el aviso arriba tapaba las pestañas que señala la flecha (en cel va abajo y
  encoge la mesa); al terminar de cargar, la foto empujaba las preguntas fuera de la vista (la flecha se reacomoda);
  el paso «completar» jalaba la lista a la primera rama (ahora señala una que se ve); «Comparar con el de consulta» no
  cabía en el botón («Comparar»); en compu la foto quedaba con una franja negra (la fila se estiraba).
- **Datos:** `plantilla/datos-instrumentos/clasifica.json`; copias en la página con
  `node plantilla/modelos/clasifica/fuentes/copiar-a-la-pagina.mjs` (datos y portada).
- **Verificar:** ~~las 4 referencias del árbol~~ (Woese 1990, Adl 2019, APG IV 2016, Wickett 2014: verificadas por Gato
  el 9 dic; APG IV con su título completo en el archivo de datos); estructuras y árbol simplificado con el maestro de Biología; otros casos difíciles además de la
  euglena; **Gato puede tomar fotos propias de moho del pan y levadura con el microscopio de la escuela** para
  reemplazar las de Wikimedia; las fotos son de especies parecidas (hormiga sin identificar, *Rhizopus* sp.,
  *Euglena* sp.); «maguey morado» es *Tradescantia spathacea*, no un agave: confirmar el nombre en la escuela.

### Qué le faltó al kit (clasifica)
1. **Flecha y contorno en 2D:** `crearSenal` es solo 3D; la página posiciona `.kit-senal` sobre elementos del DOM y
   decide cuándo desplazar la mesa.
2. **Blancos de Guíame en el DOM:** `control` apunta a nodos 3D; aquí cada control es una función que elige el
   elemento según la vista (pestaña, tarjeta, pregunta, charola, rama, botón).
3. **Arrastrar y soltar en 2D** (tarjeta → charola, tocar y «Poner aquí»): hecho a mano (como en pH y dinamómetro, en 3D).
4. **El visor de mosaicos dentro de una ficha:** funciona, pero su `width` usa `56vh` y en una cuadrícula de dos
   columnas el lienzo se estira; hubo que fijar la fila (`align-content: start`).
5. **`medir-arranque.mjs`:** falta `clasifica: { evento: "clasifica-listo", gancho: "__clasifica" }`.
6. **Sin vista 3D:** `crearRevisor` cuenta `vistas` 0; la suite pide solo `campos ≥ 1` y 0 fallas.

## Decimotercer encargo (9–10 dic, cola de la noche) · como en la vida real: termómetro, balanza y probeta; las vacunas (bio-9) y el mechero (qui-10)

### 1 · Clasifica y pendientes (da8c02f)
- APG IV con su título completo; las 4 referencias sin «verificar» (verificadas por Gato). Pendiente 1 de A marcado como hecho.

### 2 · Carta de pH (e25fbe2)
- Rótulo visible sobre el campo: «Carta ilustrativa: usa la de tu envase» (los colores son inventados); también en la
  descripción del lienzo. Cuando llegue la foto de la carta de la escuela se reemplaza. Suite **107/108**: la falla es
  «dedos» (tirón con el dedo en la zona sin aviso, intermitente); repetida sola dos veces: 14/14 y 14/14 (el aviso ya se había cerrado cuando la prueba lo leyó).

### 3 · Pedidos de A por impacto (§15 «como en la vida real»)
- **Mechero compartido** `plantilla/interactivos/mechero/quemador.js` (lo usan el termómetro y la página del mechero):
  llave de gas con palanca que gira con el dedo, cerillo que se raspa en la caja y se arrastra a la boca, collarín que
  pasa la flama de amarilla y temblorosa a azul con cono, apagado con la llave. Errores con consecuencia: gas antes del
  cerillo (llamarada), gas suelto (huele a gas y no deja encender), cerillo consumido, flama calada, flama que sopla,
  tocar el tubo caliente. Sonidos CC0 suaves (`mechero/sonidos/`, créditos en `sonidos/creditos.json`).
- **Agua del termómetro:** burbujitas desde 80 °C, ebullición, vapor sobre el vaso, el nivel baja al hervir
  (`EVAPORA` 8 mL/min, ilustrativo, «verificar»; aviso con poca agua) y menisco visible.
- **Soporte, vaso y mechero con el detalle del §14:** soporte con brida de cuatro tornillos, logo y cantos gastados;
  mechero con logo bajo «GAS LP», llave de mesa con brida atornillada y caja de cerillos con lija y cantos gastados
  (colores nuevos: cartón F2E3B3, madera E3C48E, cabeza del cerillo B5523B); el vaso ya tenía graduaciones, zona para
  escribir y leyenda. Pendientes de `docs/fidelidad.md`: el tubo del mechero se ve corto y delgado para la base, y el
  borde del vaso sale lechoso.
- **Balanza:** base color arena (antes crema; tono «verificar») y platillo de acero inoxidable claro (material `inox`),
  cantos gastados, seis tornillos y logo; la forma de marco abierto y angosto de la OHAUS real queda pendiente (es
  remodelar la base); en la lectura de cerca los −/+, «Pesas a cero» y la consola pasan a «Controles alternativos» (las pesas se
  corren con el dedo en el dibujo); tope de cámara al alejar: `probar-camara.mjs` pasa (2.029 m contra 1.623 m de la vista completa; el tope sigue a la vista a la que regresa «Ver todo»).
- **Botones solo en alternativos:** termómetro (cerillo, llevarlo a la boca, gas, aire, servir, ▲ ▼; en la lectura de
  cerca «Ojos a nivel» y −/+), balanza y probeta. «Ojos a nivel» se hace arrastrando en el dibujo. Con Guíame abierto,
  «Controles alternativos» baja junto a los botones de abajo y abre hacia arriba (la tarjeta del paso lo tapaba).
- **Contorno §14** por pieza (cuerpo 1.1 mm, piezas 0.8, chicas 0.6) en balanza, termómetro y probeta (`grosorDe`).
- **Vidrio de la probeta** más visible (opacidad 0.42). **«temperatur/a»:** el botón dice «Escribir lectura».
- **Portadas:** todas limpias con `limpiar-portada.mjs` (0 píxeles de raya en balanza, probeta, dinamómetro, pH,
  termómetro, mechero y clasifica).
- **Rendimiento (GPU por software, CPU ×4, termómetro, dos corridas):** antes 12.8 / 10.5 cuadros/s girando, 25.4 /
  19.3 hirviendo, 59.1 / 62.5 ms por cuadro, 4.9 MB; después 11.3 / 11.0, 21.5 / 25.2, 63.7 / 61.2 ms, 5.7 MB. Dentro
  del ruido; ≈ +5 % ms por cuadro y +0.8 MB. No llega a 60 cuadros con GPU por software (tampoco antes).
- **Arranque (CPU ×4, 4G lenta, gzip, 2 vueltas, mediana):** balanza 2.97 → 3.04 s (+10 KB); termómetro 3.61 → 3.84 s
  (+0.23 s: el mechero con cerillos y collarín, 104 KB; los sonidos no se bajan al arrancar). Ambos debajo del límite de
  +0.3 s del §15.5.
- **Suites (Guíame en 360, 390 y 412 con DPR 3 y el revisor en los tres):** termómetro **93/93**, balanza **109/109**,
  probeta **100/100** (su «390 @3» abría con DPR 2.625: corregido), dinamómetro **82/82** (usa el balanza.glb nuevo); `probar-camara.mjs` balanza y termómetro: todo bien.
- **Arreglos que salieron al probar:** en la vista «Mechero» del termómetro la llave del gas quedaba fuera de la
  pantalla (ahora entran el mechero, la manguera y la llave); `mechero(true/false)` de Controles alternativos prende y
  apaga en el acto (antes la página leía el estado viejo hasta el siguiente cuadro y el agua no se calentaba); con
  Guíame abierto «Controles alternativos» tapaba la tarjeta del paso y, con una ficha abierta, la ficha. Al hervir
  6 minutos el agua baja ≈ 48 mL y el bulbo queda medio sumergido: es lo real; la suite espera solo hasta que hierva.

### 4 · Las vacunas (bio-9) (`plantilla/interactivos/vacunas/`)
- Actividad 2D con el kit en tres pestañas: **agentes** (bacteria y virus; la foto real del yogur en el visor de
  mosaicos y el virus que no se ve con el microscopio escolar), **brote** (patio de 150 personas con 6 bebés; barra de
  vacunados con el dedo, predicción antes de soltar, tabla de corridas, «¿por qué?») y **balanza de decisión** (8
  tarjetas de beneficio y riesgo con fuente; la conclusión no se guarda).
- Modelo `brote.js` determinista (semilla): 0 % → casi todos, 30 % → 72 %, 70 % → 35 %, 80 % → 21 %, 90 % → 4 % (se
  detiene). En pantalla: «Modelo simplificado: no es una predicción real»; el umbral ≈ 90 % es del modelo, no real.
- Errores: buscar el virus en el microscopio (no se cuenta), antibiótico contra un virus, bajar la vacunación después
  de una corrida mejor con bebés enfermos, tarjeta del lado equivocado. Guíame de 11 pasos, 10 preguntas, reto
  «menos corridas». Fuentes SSA/OMS marcadas «verificar».
- Portada: el patio a media epidemia (30 % vacunados), hecha desde la página (`SOLO=portada` de la suite).
- Suite `captura-vacunas.mjs`: **69/69**, Guíame de 11 pasos con toques reales en 360, 390 y 412 @3 y el revisor (la
  foto y el patio nunca en negro; 0 fallas), compu con mouse, consola limpia.
- **Arreglos que salieron al probar:** el error del virus sí se contaba (el campo es `cuenta_como_error`, no `cuenta`);
  con Guíame, abrir la ficha de un agente desplazaba la mesa y la flecha lo tomaba como desplazamiento del alumno (la
  tarjeta quedaba bajo el recuadro del paso y el botón del microscopio fuera de la pantalla).
- Estado para `docs/siguientes-piezas.md` (no es archivo de C): bio-9 **hecho (10 dic)**.

### 5 · El mechero de Bunsen (qui-10) como pieza propia (`plantilla/interactivos/mechero/`)
- Reutiliza `quemador.js` del termómetro y añade lo propio de la práctica: tarjeta **«Prepárate»** (cabello, bata,
  lentes, mesa; raspar sin prepararse chamusca y no prende), **manguera** que se revisa tocándola (en el reto puede
  venir agrietada y se cambia con la llave cerrada), **alambre de nicromo con pinzas** que se arrastra sobre la flama
  (dentro del cono casi no calienta; justo arriba de la punta del cono se pone al rojo; en la flama amarilla se tizna),
  «nunca solo» (60 s sin tocar nada encendido, o salir de la página) y el enfriado (en Guíame el tiempo corre ×12).
- `mechero.json` modernizado a la gramática del kit: 9 pasos de Guíame, 10 errores con consecuencia (2 declarados sin
  simular: manguera mala al abrir y terminar con la llave abierta), 11 preguntas, 4 retos (encender, algo anda mal,
  punto caliente, apagar bien); `se_calo` queda en retos pendientes.
- Curva de temperatura del alambre ilustrativa (las zonas salen de datos.json: punta del cono ≈ 27 mm a gas lleno,
  1200–1500 °C según la fuente). El alambre empieza a 170 mm, fuera de la flama amarilla (si no, la Guíame lo tiznaba).
- Suite `captura-mechero.mjs`: **65/65**, Guíame 9 de 9 con toques reales en 360, 390 y 412 @3 y el revisor (8 vistas
  por ancho, 0 fallas), 4 retos logrados, compu con mouse, consola limpia. Arranque (CPU ×4, 4G lenta, gzip):
  3.23 s, 513 KB.
- Con Guíame abierto, «Prepárate» y «Controles alternativos» bajan junto a los botones y abren hacia arriba.
- Estado para `docs/siguientes-piezas.md` (no es archivo de C): qui-10 **hecho (10 dic)**.

### Decisiones tomadas sin preguntar
- Encendido con **cerillo** (no chispa): es lo que hay en las escuelas; la chispa queda para otra versión.
- Sonidos en un módulo propio (`mechero/sonidos.js`); pedido a A abajo.
- Sin patas de hule en la balanza (la foto de referencia no las muestra).
- `VIDA_CERILLO` 18 s, `CALOR` y `EVAPORA` ilustrativos, «verificar».
- `limpiar-portada.mjs` se usó desde la rama de A antes de que llegara a main; la portada de modelos del soporte quedó
  con 30 px de raya (no la usa ninguna página).
- Vacunas: la balanza de decisión se usa con tocar y tocar (tarjeta → platillo), no con arrastre; buscar el virus en el
  microscopio no cuenta como error (es parte de la indagación).

### Pedidos (a A)
1. Mover `mechero/sonidos.js` y sus archivos al kit (`kit/sonidos/`) si otra pieza los va a usar.
2. `probar-camara.mjs` no conoce la probeta: agregarla (y el mechero cuando esté su página).
3. `crearRevisor` con `campos: []` cuenta solo vistas; el mechero lo usa así (no tiene campo 2D).

## Decimocuarto encargo (10 dic) · calidad automática, base de la balanza, tubo del mechero y vaso

### 1 · Calidad automática y precargas (estándar §16)
- `crearCalidad` de `kit/calidad.js` en las 6 piezas con 3D: balanza, termómetro, probeta, dinamómetro, pH y mechero
  (vacunas no tiene 3D). Antes del renderer (antialias por nivel), `Q.dpr()` en el lienzo 3D, `Q.dprCampo()` en la
  lectura de cerca o la lupa, `limitarTexturas` y `contornosChicos` al quedar lista, y `Q.cuadro(t)` en cada dibujo
  real. `alCambiar` cambia la resolución y quita los contornos chicos sin recargar.
- Precargas: `revisar-precargas.mjs --escribir` (balanza, termómetro, probeta, pH, dinamómetro y Clasifica). El
  mechero no está en ese script: sus 5 precargas que faltaban se agregaron a mano.
- Suites: `CALIDAD=ligera|media|alta` en las 6 (`conCalidad`, como en la del estereoscópico). **El Guíame completo
  pasa en las tres:** balanza 109/109, termómetro 93/93, probeta 100/100, dinamómetro 82/82, pH 108/108, mechero
  65/65 (18 corridas, 390 × 844 @3 más 360 y 412).
- La prueba «dedo 2.5 s en el gotero» de la probeta fallaba también sin estos cambios: sostenía el gotero mientras
  regresaba a su lugar. Ahora espera a que llegue y lo vuelve a buscar (lección 2).
- **Medida** (`medir-arranque.mjs` con el mechero agregado en una copia local, CPU ×6, GPU por software, 3G, 390 × 844
  @3; antes → después):

| Pieza | Cuadros/s al girar, ligera | media | alta | Llamadas, ligera | Arranque, ligera |
|---|---|---|---|---|---|
| balanza | 19 → 47 | 22 → 28 | 22 → 22 | 71 → 70 | 6.1 → 6.1 s |
| termómetro | 20 → 48 | 19 → 23 | 20 → 20 | 89 → 87 | 7.3 → 7.2 s |
| probeta | 19 → 56 | 20 → 27 | 20 → 20 | 27 → 27 | 6.2 → 6.4 s |
| pH | 12 → 33 | 12 → 15 | 12 → 12 | 99 → 96 | 6.4 → 6.6 s |
| dinamómetro | 16 → 41 | 15 → 19 | 15 → 16 | 101 → 96 | 6.4 → 6.6 s |
| mechero | 21 → 55 | 20 → 29 | 22 → 23 | 45 → 43 | 6.2 → 6.3 s |

  Con GPU por software la calidad detectada es ligera, así que ahora las 6 pasan el tope de 30 cps. **El arranque sigue
  arriba de 5 s**: las precargas no lo movieron (dentro del ruido, ±0.2 s). Lo que falta es lo que dice
  `docs/rendimiento.md`: mostrar portada y controles mientras baja el 3D y bajar el GLB en paralelo con el JS. No venía
  en este encargo. Sin medir en un cel real (lección 4).
- **Llamadas de dibujo del pH y el dinamómetro (~100):** se midió de dónde salen (sonda en la escena). Son unas 60
  mallas y unos 40 contornos. Juntarlas desde la página no ayuda: casi cada parte tiene su propio material (y color de
  contorno), y las piezas que comparten material se mueven por separado (frascos, objetos, pesas). Juntando todo lo que
  comparte material y nodo se ahorran 2 de 69 (pH) y 0 de 59 (dinamómetro). Para bajar de verdad hace falta que el
  sombreador del kit acepte color por vértice: pedido abajo.

### 2 · Base de la balanza como la real
- `balanza.py`: marco abierto y angosto en lugar del bloque. Dos rieles de 11 × 20 mm con un hueco de 48 mm (se ve
  la mesa), travesaños bajo la torre y bajo el poste del fiel, y el plato redondo bajo el platillo (Ø 96 mm, antes
  124). Ancho 70 mm (antes 80, macizo). Torre y poste bajan hasta los rieles; tornillos, leyenda y logo en los rieles.
  Con 26 mm de alto y 26 de hueco, desde la cámara de la página el riel de atrás tapaba el hueco y seguía viéndose
  maciza: por eso quedaron más bajos. Proporciones a ojo contra las fotos de `docs/fidelidad.md` (verificar con una
  balanza real).
- `.glb` 62 → 65 KB, sin choques; portada limpia (2 px de raya). Copiado a balanza y dinamómetro.

### 3 · Tubo del mechero y vaso (`docs/fidelidad.md`)
- **Tubo:** el alto total de 137 mm es dato y no se movió (así el termómetro no cambia: anillo, vaso y bulbo quedan
  igual). El cubo de la base baja de 46 a 34 mm y el tubo pasa de 91 a 103 mm. Diámetro de 11 a 12.5 mm, estimado
  (verificar): el dato de 11 mm es de nivel fragmento y contra las fotos se veía delgado. Collarín, ventanas, esprea y
  flamas siguen al tubo. Copiado al termómetro y al mechero; portada limpia.
- **Vaso:** el blanco lechoso de arriba salía de encimar dos paredes de vidrio con la opacidad del kit (0.32; en la
  probeta, 0.42, que el vaso heredaba porque el material es uno por nombre). En termómetro y probeta, el vaso lleva su
  propio material (opacidad 0.14) que sigue compartiendo la luz y el atenuado del kit. En Blender, `vaso.py` baja su
  vidrio de 0.26 a 0.12. El `.glb` no cambió; queda una mancha pintada en el render de Blender, que no usa la página.

### Decisiones tomadas sin preguntar
- La tabla de rendimiento va aquí y no en `docs/rendimiento.md` (es de A; regla 11).
- Tubo del mechero: más largo bajando la base, no subiendo el alto (dato), y diámetro estimado.
- `medir-arranque.mjs` es de A: se midió con una copia que agrega el mechero, borrada al terminar.

### Pedidos (a A)
1. **Color por vértice en `kit/npr.js`** (material toon y contorno) y una función `juntar(raiz)` que una las mallas de
   cada cuerpo rígido. Es lo único que baja las ~100 llamadas del pH y el dinamómetro (meta < 60).
2. Agregar el mechero a `medir-arranque.mjs` (`mechero-listo`) y a `revisar-precargas.mjs`.
3. Arranque arriba de 5 s en todas: si la portada mientras baja el 3D se va a resolver en el kit (`arranque.js`), C lo
   adopta; si no, C lo hace pieza por pieza en otro encargo.

## Decimoquinto encargo (10 dic) · Guíame «un paso, una acción» en las 7 piezas; separación de mezclas (qui-3)

### 1 · Guíame con la regla nueva del §3 (balanza, termómetro, probeta, dinamómetro, pH, mechero, vacunas)
- **Un paso, una acción:** se partieron los pasos dobles. Pasos antes → ahora: balanza 13 → 15 (acercarse / leer;
  quitar la muestra / guardar las pesas), termómetro 14 → 18 (acercarse / ojos a la altura; sacar cerillo / a la boca;
  anotar al hervir / concluir; apagar / sacar), probeta 13 → 15 (acercarse / ojos / leer en la segunda lectura),
  dinamómetro 12 → 20 (cada «colgar y leer», «llevar y equilibrar» y «acercarse y leer» separados), pH 16 → 29 (cada
  sustancia: tira, gotero, gota, regresar, acercarse, comparar, anotar), mechero 9 → 11 (cerillo / boca; enfriar /
  cerrar el collarín), vacunas 11 (sin cambio de pasos; los textos piden una sola cosa).
- **Nunca pedir lo ya hecho:** `textos: [{si, texto}]` en el JSON (o función `texto(s)` en la página cuando depende de
  algo que no es variable: «hasta 7» del pH, pestaña/tarjeta de vacunas). Si el cerillo se apaga, el texto y la flecha
  piden otro cerillo (termómetro, mechero); si el tubo ya está frío al apagar, «enfriar» se marca solo.
- **Cámara y flecha:** `VISTA_PASO` por id en cada página; la cámara viaja al cambiar de paso (o si el alumno giró) y
  cierra la ficha abierta (a 360 tapaba la llave). La flecha apunta a la malla propia del paso (`mallasFlecha`).
- **Pruebas:** gancho `aLaVista()` en cada página (pieza dentro de la vista, tocable, sin nada encima y flecha sobre
  ella) revisado en cada paso a 360/390/412 DPR 3. Guíame: balanza 24/24, termómetro 32/32, probeta 52/52,
  dinamómetro, pH y vacunas pasan en los tres anchos, mechero 23/23. Suites completas: balanza 112/112, termómetro
  96/96, mechero 68/68, probeta 103/103, pH 153/153, dinamómetro 107 (el grupo «errores» saltaba a índices de paso
  viejos; corregido, 10/10) y vacunas 47/47 en tres corridas seguidas.
- **Vacunas, bug real encontrado por la prueba:** la mesa se desplazaba sola hacia lo que señala la flecha mientras el
  dedo seguía abajo, y el toque en una predicción caía en la barra de «Vacunados» (la primera corrida salía con 80 %;
  fallaba 3 de 5 veces). Ahora la mesa no se mueve con el dedo abajo ni 400 ms después; prueba nueva «la primera
  corrida sale con nadie vacunado».
- Aviso de A atendido: flecha con caja propia (las pruebas ya la miden), `a.texto` resuelto, botón solo en `.o-barra`.

### 2 · Separación de mezclas (qui-3) (`plantilla/interactivos/separacion/`)
- **Qué hace el alumno:** pesa 10 g de sal y 10 g de arena en la balanza de triple brazo, mide agua con la probeta,
  disuelve con el agitador, dobla el papel filtro, filtra en el embudo del soporte (sin rebasar el papel, enjuagando con
  la piseta), evapora el filtrado en la cápsula sobre tela, tripié y mechero (flama baja al final), deja enfriar en el
  azulejo, pesa y calcula el porcentaje recuperado; tira el papel con la arena al bote, no a la tarja.
- **Como en la vida real:** 13 errores con consecuencia visible y conteo (no disolver, rebasar o romper el papel,
  salpicar, evaporar turbio, flama alta al final, cápsula sin tela, tomarla con la mano, agarre flojo de las pinzas,
  llenarla de más, pesar caliente, dejarla sola, arena al lavabo), más los del mechero. Guíame de 43 pasos con la regla
  del §3 desde el inicio (`aLaVista` en los 37 pasos de tocar), un reto y Conocer.
- **Calidad automática y §16 desde el inicio:** `crearCalidad` antes del renderer; 10 modelos reutilizados (377 KB en
  total, el mayor 106 KB), página 863 KB, ~106 k triángulos y ~175 llamadas (dentro de 120 k y 200).
- **Pruebas:** `captura-separacion.mjs` (puerto 8023), con el semáforo. Ligera 50/50 y media 50/50 completas; alta,
  Guíame 20/20 en los tres anchos. «tirar» fallaba si el papel aún goteaba: la prueba espera y reintenta como el alumno.
  Variables de estado con `valores` y `carga` declarada: `revisar-condiciones.mjs` pasa.
- **Dos bugs reales de toque, arreglados en la página:** (1) la tela sobre la mesa queda casi en el mismo plano que otra
  malla sin control y el rayo elegía al azar entre las dos (el toque en «tela» fallaba 1 de cada 3 veces a 360/390);
  ahora gana la malla con control si está a menos de 4 mm. (2) Un toque que al bajar no cae en pieza (la cámara aún se
  acomodaba) vale si al soltar sí hay una bajo el dedo.
- **Medidas de arranque y cuadros, no válidas:** 8.4–8.8 s con 3G y 5–6 cps, tomadas con la PC ocupada por suites de
  A. Hay que repetirlas con el semáforo libre.
- **Datos «verificar»:** cápsula de 51 g (ficha Eisco CH0071C); la arena retiene 4 mL de agua; 250 W llegan a la cápsula;
  goteo del papel 0.6·√h mL/s (ilustrativo, de `embudo.json`); densidad aparente de la arena 1.6 g/mL; cantidades de la
  práctica, tara del papel y el equipo de la escuela.

### Decisiones tomadas sin preguntar (separación)
- Balanza simplificada: la lectura sale en una tarjeta de la página, no en el modelo.
- Tiempo acelerado al esperar: goteo ×4; calentar ×30 (×8 con menos de 15 mL). Vertido con tope de 12 mL/s.
- Paso «secar» antes de pesar; acción automática «Filtrar otra vez»; azulejo, bote y tarja en la mesa; vista desde
  arriba para leer los brazos; la portada sin la probeta; un gesto que lleva 1.5 s sin terminar se reinicia.

### Pedidos (a A)
1. Agregar separación (`separacion-listo`) a `medir-arranque.mjs` y a `revisar-precargas.mjs`; medí con una copia en el
   scratchpad que no subí.
2. La medición de arranque y cuadros de la separación queda por repetir con la PC libre; si A mide antes, que la anote
   en `docs/rendimiento.md`.
3. `docs/siguientes-piezas.md` (de A): la separación pasa de «en desarrollo» a «armada con el kit, falta verificar en la
   escuela».

## Decimosexto encargo (11 dic) · prensa hidráulica de jeringas (fis-6) con el kit; portada de la separación

### 1 · Prensa hidráulica (`plantilla/interactivos/prensa-jeringas/`)
- **Pregunta de ciencia (portada):** «Con un dedo empujas poquito una jeringa chica y la grande levanta una pesa. ¿De
  dónde sale esa fuerza, y qué se pierde a cambio?». **Proceso SEP:** fis-6, p. 67, los dos procesos (Pascal y
  Arquímedes con aparatos cotidianos), copiados sin cambios.
- **Qué hace el alumno, con la mano:** arrastra el trapo al frente, la punta suelta de la manguera al vaso con agua azul,
  jala el émbolo chico (entra primero el aire de la manguera, 3 mL), lo vacía con la punta en el agua (burbujas) y lo
  vuelve a llenar; arrastra la punta a la boquilla de la grande y hacia arriba hasta el tope; pone la pesa al centro del
  platillo; lee los dos sellos en la regla (la arrastra entre las dos jeringas), empuja despacio y vuelve a leer;
  compara; regresa, cambia la de 20 por la de 50 mL (arrastrándola a la abrazadera), repite; Arquímedes con el
  dinamómetro colgado del soporte: cuelga el cilindro, lee, baja la pinza por la varilla hasta meterlo en el agua sin
  tocar el fondo, lee, resta; clasifica 6 aparatos (Pascal o Arquímedes); vacía la de salida sobre el vaso, seca con el
  trapo y saca los dos émbolos para guardar. Botones solo en «Controles alternativos» (22 mandos).
- **§3 desde el inicio:** los 12 pasos del encargo quedaron en **40 pasos de una acción**; el texto cambia según lo
  hecho (te pasaste de 5, ya salió el aire, la pesa en la orilla, la de 10 o la de 50, tu tabla dice…), la cámara va a
  la pieza de cada paso y `aLaVista()` se revisa en los 40 a 360, 390 y 412 @3.
- **8 errores con consecuencia y conteo:** aire (se aplasta antes de mover el agua, ley de Boyle: el grande sube tarde
  y menos), manguera floja (se zafa con la pesa: charco y la pesa cae), de golpe (más de 60 mm/s: la pesa brinca y cae),
  manguera doblada (no pasa el agua), pesa en la orilla (el émbolo se atora), un solo recorrido (comparar sin las cuatro
  lecturas), jalar el grande con la manguera floja (entra aire), el cilindro toca el fondo (marca menos).
- **Retos:** «la menor fuerza» y «predice el recorrido» (secundaria), «calcula la fuerza» (prepa, `?nivel=prepa`).
- **Modelo:** `prensa-jeringas.py` exportado de nuevo: **jeringas de 10 y 50 mL modeladas** (no escaladas: cada una con
  su escala impresa; los largos de la de 50 son estimados), acostadas al frente; abrazadera de la grande como nodo
  aparte (la página la ajusta al ancho de la de 10 o 50); trapo de franela amarilla con orilla roja; dos tornillos por
  abrazadera, logo y cantos gastados (§14). 101 KB, 17.7 k triángulos, 36 llamadas; choques 0 (el taco de la abrazadera
  grande con el respaldo, permitido: va atornillado). Portada limpia (0 px con `--revisar`).
- **Página:** 455 KB en total (4 .glb: prensa, dinamómetro, soporte y vaso, reutilizados); en la vista completa 59 k
  triángulos y 108 llamadas. Calidad automática (`crearCalidad`) desde el inicio. La manguera la dibuja la página como
  tubo flexible con el agua adentro.
- **Pruebas:** `fuentes/captura-prensa.mjs` (puerto 8003, con el semáforo): completa **163 de 163** (arranque,
  toques reales, los 8 errores, tarjetas, Guíame completa a 390 con blindaje en cada paso, 360 y 412, Conocer con las
  18 fichas, examen y los 3 retos, compu, controles alternativos y sonido). Calidad ligera y alta: arranque y Guíame
  completa 48 de 48 cada una. `SONDA="expr"` evalúa en la página y toma una foto (para depurar). Copias: `fuentes/copiar-a-la-pagina.mjs`.
- **Bugs que salieron y se arreglaron:** el vaso de Arquímedes flotaba a 0.61 m (la caja de `soporte_base` incluye la
  varilla); el vaso azul estaba encima del trapo; la punta dentro del vaso no se podía agarrar (el vidrio la tapa: ahora
  se agarra por donde cruza el borde); la pesa quedaba descentrada al soltarla (ahora se mueve rígida con el dedo); el
  texto de tres pasos se rompía (cierre sobre `p.texto`); la cámara no iba a la pieza si el paso cambiaba con el dedo
  puesto (ahora encuadra al soltar).

### Decisiones tomadas sin preguntar (prensa)
- 10 y 50 mL modeladas, no escaladas (ver arriba). Llenado y purga como la ficha DEMO 113 de la Universitat de València.
- Arquímedes en la misma mesa con el dinamómetro de «Peso y masa» (reutilizado). «Sin aguja» no es paso (seguridad).
- Carga: 100 g + platillo de 10 g (verificar el platillo); con la fricción de 5.5 N se siente poco la multiplicación;
  si la escuela usa 500 g o 1 kg, se cambia `MASA_CARGA`. Pinza del soporte de 0.24 a 0.46 m, arranca arriba.
- Al cambiar de jeringa, la de 20 queda acostada donde estaba la nueva y el platillo en la mesa. Base de madera sin
  patas de hule. Al sacar el émbolo chico con agua, las gotas caen en el trapo.
- Textos de cinco pasos y las opciones de «comparar» acortados para que la tarjeta no pase de la mitad del lienzo a 360.
- Sin artículos citados (fuentes: carta del fabricante, fichas universitarias y OpenStax, leídas): no hay DOI que abrir.

### «Verificar» (prensa)
Fricción del émbolo de salida 5.5 N; manguera de 24 cm = 3.0 mL; rapidez máxima 60 mm/s para «de golpe»; descentrada
a más de 8 mm; masa del platillo (10 g); largos de la jeringa de 50 mL; graduación y aletas de las de 10 y 50; cilindro
de aluminio 66.3 g / 24.54 cm³ (de `dinamometro.json`); vaso de Arquímedes con 200 mL; diámetros de las jeringas de la
escuela (en «Dudas y pendientes para Gato»).

### 2 · Portada de la separación (9d44f7f)
`limpiar-portada.mjs` normal dejaba 7 → 7: libwebp vuelve a llenar de color el área transparente junto a la silueta.
Se arregló con un anillo de alfa 1/255 en negro alrededor de la silueta (24 px); `--revisar` da 0 y la imagen se ve
igual. La de la prensa salió con 14 px y se limpió igual (0).

### Pedidos (a A)
1. Agregar a `plantilla/modelos/kit/limpiar-portada.mjs` el anillo de alfa 1/255 (o `-exact` de libwebp) para que el
   modo normal llegue a 0; el script que usé está descrito arriba.
2. Agregar la prensa (`prensa-jeringas-listo`) a `medir-arranque.mjs` y `revisar-precargas.mjs`, y medir su arranque
   con la PC libre (no medí: lo mide A).
3. Tabla del §14: colores nuevos `madera_gastada` (EBD3AE), `franela_amarilla` (E8C25A) y `franela_orilla` (B5523B).
4. `docs/siguientes-piezas.md` §5: la prensa pasa a «armada con el kit, falta verificar en la escuela».
5. El Blender de la prensa se exportó con prioridad baja mientras A tenía el semáforo (no es suite ni medición); si
   alguna medición de A de ~15:48 salió rara, puede ser eso.

## Decimoséptimo encargo (11–12 dic) · Pulido C: lo que Gato encontró en su cel en las 9 piezas

Regla del pulido: cada instrumento se usa libre, sin depender del Guíame, y cómodo en un cel de 360 px. Todo se probó
con toques reales a 360 × 800, DPR 3 (sonda propia por CDP y las suites). Capturas antes y después:
`docs/carriles/C-capturas/pulido-*.jpg`.

### 1 · Prensa (`prensa-jeringas/`)
- **La jeringa chica se zafaba y no se podía volver a agarrar.** El émbolo ahora se detiene en un tope y avisa («Tope.
  Para sacar el émbolo, suéltalo y vuelve a jalar»): solo sale con un segundo jalón que empieza en el tope. Ya fuera,
  se arrastra como cualquier objeto y entra al soltarlo en la boca de su jeringa (igual el de salida). Los pasos
  `sacar_chico` y `sacar_salida_embolo` lo dicen.
- **Zonas de toque encimadas.** Las piezas chicas (punta, apoyos de los émbolos, pesa, platillo, cilindro) ganan el
  toque si el dedo cae a menos de 28 px (blanco de 56 px), aunque debajo haya una pieza grande (trapo, vaso, base);
  las grandes se agarran si no hay nada más cerca. La manguera se sigue agarrando para doblarla (ahí lo chico solo
  gana a 12 px).
- **Flecha del paso 3.** No se reprodujo: a 360, 390 y 412 px cae sobre el apoyo coral (`aLaVista` verdadero). Lo que sí
  pasaba es que el dedo sobre la flecha agarraba el vaso; con el punto anterior ya agarra el émbolo.
- **Aviso sobre la barra de estado.** En el cel el aviso de la pieza sale abajo, sobre los botones.
- **«Ver todo».** Ya no es una distancia fija: se busca la más corta desde la que todo cabe en la franja libre del lienzo
  (`encuadre-piezas/encuadre.js`) y se vuelve a ajustar si la franja cambia (Guíame, giro del cel). El émbolo grande, el
  soporte y las jeringas de repuesto salen completos. «Arquímedes» encuadra el soporte entero. Los rótulos ya no se
  enciman ni se salen del lienzo ni caen sobre los botones.
- **De la revisión (parte 8):** margen sobre «Controles alternativos», el aviso no intercepta toques y la manguera se
  dobla aunque su punta quede detrás.
- **Sonidos propios:** émbolo que corre, burbuja y manguera que se conecta o se zafa; el trapo, su roce.

### 2 · Separación (`separacion/`)
- **Dedo sostenido sobre el frasco.** En la sonda no se traba (47 cuadros por segundo, sin `pointercancel`). Dos causas
  probables que sí se corrigieron: de 8 a 10 g la sal caía a 0.32 g/s (seis segundos «sin que pase nada»): ahora 0.8 g/s
  y solo afina desde 9.6 g; y el lienzo ya no deja que el cel abra su menú ni seleccione texto con el dedo sostenido
  (`contextmenu` y `user-select`). **Verificar en el cel de Gato.**
- **Tapa negra.** Queda al frente del frasco, sin tocarlo ni tocar al de junto.
- **Etiquetas** rotuladas «Sal» y «Arena».
- **«Ver todo»** con el mismo ajuste de la prensa: la mesa mide más de 1 m, así que en vertical se ve chica, pero entra
  completa (la balanza ya no se corta) y más grande que antes (3.1 m de distancia en lugar de 4).
- La lectura de los brazos ya no se encima con la pista. Sonidos propios: la sal o la arena que cae, el papel filtro.
- La copia de la portada en `modelos/separacion/` no era la corregida (falla vieja de la suite): igualada.

### 3 · Mechero (`mechero/`)
- **Cerillo.** La caja pasó al frente del mechero, en la mesa libre (antes quedaba encima de la manguera). Zona de toque
  de 72 × 56 px en «Ver todo» (antes 40 × 20) y otra alrededor del cerillo en la mano. Al tomarlo, la cámara se acerca a
  la caja y a la boca del tubo; con el cerillo en la boca vuelve a «Ver todo» para que se vea la llave.
- **«Ver todo»** con el ajuste a la franja libre: bastante más cerca.
- **El alambre que flotaba** ahora lo sostiene un soporte apoyado en la mesa (base, varilla y nuez que sube y baja con
  el alambre), del lado izquierdo, lejos de la manguera. Tocar el soporte también mueve el alambre.

### 4 · pH (`ph/`)
- Los nombres de los frascos, el vaso, las tiras y el bote se acomodan de arriba abajo sin encimarse y sin salirse del
  lienzo (mismo acomodo que en la prensa), a cualquier ancho. Se quita cuando llegue el acomodador del kit.
- Sonidos propios: la gota del gotero y la tira que sale del envase.

### 5 · Dinamómetro (`dinamometro/`)
- **Un panel a la vez.** Guíame cierra «Conocer» y «Conocer» cierra Guíame; con una ficha abierta se quita la banda
  «Toca una pieza» (vuelve al cerrarla) y, en el cel, la etiqueta flotante (la ficha ya dice el nombre y la pieza sigue
  resaltada).
- Los nombres de los cilindros («Aluminio», «Latón», «Hierro», «100 g») ya no se enciman ni caen sobre los botones.
- Sonido propio: el resorte al colgar un cilindro.

### 6 · Vacunas (`vacunas/`)
- **Microscopio 3D real.** «Laminilla de yogur» y «Muestra de saliva» abren el microscopio de A en una capa a pantalla
  completa (`microscopio-demo/?captura=incrustado&m=yogur|mejilla`), con una pista de una línea arriba que dice qué
  falta (laminilla, luz, ocular, enfoque, objetivo) y el botón «Volver». Con luz, por el ocular y enfocado con el
  objetivo de 40×: en el yogur aparecen las bacterias (y al volver se abre la foto real a 1000×); en la mejilla se ven
  las células pero el virus no aparece, por más que se enfoque. La saliva usa la laminilla de mejilla de A, no un dibujo.
- **Fotos de microscopio electrónico.** Después de fallar con el óptico aparece «Verlo con microscopio electrónico»:
  dos fotos reales en blanco y negro del virus del sarampión (CDC PHIL 8429 y 12733, dominio público), con su crédito
  y enlace. Paso nuevo en Guíame (12 pasos).
- **Bacteria y virus pintados** (`img/bacteria.svg`, `img/virus.svg`: sombreado, contorno, corte del virus con su ARN).
- **Textos cortos.** Opciones de una línea («Cada enfermo contagia a varios», «El microbio se multiplica rápido», «La
  gente está muy junta»; «El virus no encontró a quién pasar», «Los bebés son más fuertes»), pasos de una o dos líneas,
  aviso del contraste de 7 s en lugar del párrafo. Lo del virus se dice una vez (antes: aviso, nota y pie).

### 7 · Sonidos propios (`sonidos-piezas/`, CC0 de freesound.org; `creditos.json` con autor, enlace y recorte)
No los pude oír (no hay salida de audio en la sonda): **Gato, escúchalos en el cel**; cada uno tiene alternativas CC0.

| Objeto | Sonido | Archivo | Fuente (CC0) | Pieza |
|---|---|---|---|---|
| Émbolo de jeringa | émbolo que corre | `embolo.mp3` | «Syringe with Air», RICHERlandTV · freesound 856236 | prensa |
| Burbujas en la jeringa | ráfaga de burbujas | `burbuja.mp3` | «Bubbles_Short_1», SilentStrikeZ · 389626 | prensa |
| Manguera | pop al conectar o zafarse | `manguera.mp3` | «Suction Pop», JoBot__ · 523687 | prensa |
| Trapo | tela que frota | `trapo.mp3` | «wipe and scrub», polyn · 540972 | prensa |
| Sal y arena | granos que caen | `polvo.mp3` | «Salt pour», xenognosis · 137259 | separación |
| Papel filtro | papel que se dobla | `papel.mp3` | «paper - folding 01», Anthousai · 398896 | separación |
| Gotero | una gota | `gotero.mp3` | «Water Drip Free», AardsReal · 842164 | pH |
| Tira de pH | papel que se desliza | `tira.mp3` | «55_Coger_Foto», Atrius1 · 470189 | pH |
| Dinamómetro | resorte chico | `resorte.mp3` | «battery compartment spring 02», denalwa · 472477 | dinamómetro |
| Termómetro | vidrio delgado contra vidrio | `termometro.mp3` | «Glass_tink_8», NikitaGusev · 509381 | termómetro |
| Cerillo, gas, encendido, collarín | (ya propios desde el 9 dic) | `mechero/sonidos/` | freesound, CC0 | mechero |
| Frasco (tapa de rosca) | listo, sin conectar | `frasco.mp3` | «Opening & closing the lid on a glass jar 4», randbsoundbites · 845079 | — |
| Pesa en platillo | listo, sin conectar | `pesa.mp3` | «various items being placed on a metal desk», Johnmode · 861132 | — |

Siguen con el sonido del kit porque es el suyo: pesas de la balanza (`pesa`), vidrio contra vidrio (`vidrio`), verter y
servir (probeta, vasos), hervor. **Faltan** (hoy reciclan uno del kit): tapa del envase de tiras y pinza del soporte
(`pinza`), llave de la piseta, cápsula sobre la tela, el alambre del mechero al moverse (`interruptor`).

### 8 · Revisión de uso real
Las 9 piezas se abrieron en «Usar», sin Guíame, a 360 × 800 DPR 3 con toques reales (sonda propia), además de sus suites
(que recorren cada pieza completa con toques a 360, 390 y 412 px). Capturas: `C-capturas/pulido-*.jpg`. Lo que salió:

- **Prensa · «Controles alternativos» le robaba el toque al cilindro** (Guíame, paso «colgar»): el navegador ajusta el
  dedo al botón más cercano y el cilindro quedaba 5 px arriba del botón; no se podía agarrar. El encuadre ahora deja
  margen sobre ese botón, también con Guíame abierto.
- **Prensa · el aviso de abajo tapaba y bloqueaba** unos segundos las piezas de la mesa: ya no intercepta toques (solo
  su ×).
- **Prensa · la manguera no se doblaba** si su punta quedaba detrás del punto tocado (la punta ganaba el toque).
- **Dinamómetro · «Aluminio» y «Latón» se encimaban** en «Ver todo»: mismo acomodo que pH y prensa; ningún rótulo cae
  sobre los botones de abajo.
- **Mechero:** con el cerillo acercado la llave quedaba fuera de vista; al llevar el cerillo a la boca la cámara regresa.
- **Vacunas:** el aviso del virus tapaba el botón del microscopio electrónico y repetía el texto: quitado.
- Sin hallazgos en balanza, termómetro, probeta, pH y separación (nada encimado, traspasado ni flotando en las vistas).
- **Menos de 40 px (son del kit, pedido 9):** las fichas «Material», «Muestra: ninguna» y «Vaso: 200 mL» miden 31 px de
  alto; «Controles alternativos», 30 a 36 px; «Prepárate 0 de 4», 36 px. Todo lo demás mide 40 px o más.

### Suites (12 dic, una a la vez con el semáforo, sobre lo armado)

| Pieza | Resultado |
|---|---|
| Prensa | 163 de 163 |
| Vacunas | 83 de 83 |
| Mechero | 70 de 70 |
| Separación | 50 de 50 |
| Dinamómetro | 102 de 102 |
| pH | 153 de 153 |
| Termómetro | 96 de 96 |
| Balanza | 112 de 112 |
| Probeta | 103 de 103 |

`revisar-condiciones.mjs` (vacunas y prensa): 52 pasos, 0 fallas. `npm run armar:revisar`: al día.

### Decisiones tomadas sin preguntar
- **Bacterias a 400×, no a 100×.** El encargo decía «yogur a 100×», pero en el microscopio de A el objetivo de 10× (100×
  en total) todavía dice «las bacterias no se distinguen» y el de 100× pide aceite. Se piden con el de 40×.
- **Alambre del mechero:** se apoyó en un soporte en lugar de quitarlo (el paso «el punto más caliente» lo usa).
- **Vista «Regla» de la prensa:** sigue cortando arriba el émbolo grande a propósito (es un acercamiento a la escala).
- **Módulos compartidos del carril C** fuera de `kit/`: `sonidos-piezas/sonidos.js` (mismo trato que
  `mechero/sonidos.js`) y `encuadre-piezas/encuadre.js`. Cuando el kit traiga su catálogo de sonidos y su «Ver todo»,
  se quitan.
- **Foto EM de bacterias:** no hay ninguna de las bacterias del yogur con dominio público confirmado; se dejan solo las
  del virus. La segunda trae rótulos en inglés incrustados (se avisa en el pie).
- **Capturas del reporte** en `docs/carriles/C-capturas/` (JPG de 50 a 115 KB, carpeta nueva del carril).
- **Sonido del frasco:** en la separación los frascos ya están destapados y no hay acción de abrirlos; su sonido es el
  de los granos al caer. `frasco.mp3` y `pesa.mp3` quedan listos sin conectar.
- **Suite de la prensa:** el segundo jalón del émbolo de 50 mL pide 80 mL (sale pasando 75.3); era error de la suite.
- Hice `npm ci` en esta carpeta (faltaba esbuild para `npm run armar`).
- Pedidos de A atendidos de paso: `armado-al-dia.mjs` en las 9 suites armadas; `viajando` duplicado en `balanza.js`;
  portada de la probeta de 152 a 53 KB (el peso era el canal alfa; se cuantizó a 16 niveles, sin cambio visible).

### «Verificar»
- Fotos EM: aumento y año (las fichas de PHIL no los dan). Tamaño del virus «100 a 200 nm»: de la ficha PHIL 8429.
- Dedo sostenido en los frascos de la separación: no se reprodujo en la sonda; probar en el cel de Gato.
- Los 10 sonidos nuevos, sin escuchar.

### Pedidos (a A)
1. **Microscopio incrustable.** Vacunas lo abre con `?captura=incrustado&m=yogur|mejilla` y lee `__demo.E` (ganchos de
   prueba). Pido una interfaz estable: un parámetro propio (p. ej. `?incrustado=1&m=`) que arranque sin portada ni
   bienvenida, y `window.__microscopio.estado()` → `{ muestra, laminilla, luz, ocular, aumento, enfocado }` (o el mismo
   objeto por `postMessage` al cambiar). `vacunas.js` ya prueba primero `__microscopio.estado()`.
2. **Texto del yogur a 10×** («las bacterias todavía no se distinguen»): si Gato quiere verlas a 100×, es del microscopio.
3. **Kit · toques:** `contextmenu` y selección de texto con el dedo sostenido en el lienzo (lo puse solo en la
   separación); respaldo «lo chico gana a 28 px» (`cercanoEnPantalla` en la prensa) por si sirve para el kit.
4. **Kit · avisos:** el aviso (`aviso()` del kit) tapa la barra de estado en el cel (mechero, separación) y a veces el
   botón siguiente (vacunas). En la prensa lo bajé con CSS de la pieza.
5. **Kit · etiquetas y «Ver todo»:** cuando estén el acomodador y el encuadre del kit, quito `colocarRotulos` propio
   (prensa, pH) y `encuadre-piezas/`. Un panel a la vez: lo hice solo en el dinamómetro, como pidió el encargo; las
   demás piezas tienen el mismo patrón (banda «Toca una pieza» + ficha + etiqueta).
6. **Sonidos al catálogo:** los 12 de `sonidos-piezas/` (con `creditos.json`) y los 4 de `mechero/sonidos/`.
7. Sigue pendiente del encargo anterior: la prensa en `medir-arranque.mjs`, `revisar-precargas.mjs` y el armado.
8. Pendientes de A que no atendí: `kit/dedos.js` (dos dedos) en mis piezas, y bajar la separación de 6.3 s y 377 KB.
9. **Kit · blancos de menos de 40 px a 360 px:** fichas «Material», «Muestra: ninguna», «Vaso: 200 mL» (31 px de alto),
   «Controles alternativos» (30 a 36 px) y «Prepárate 0 de 4» (36 px, mechero).
10. **Kit · el navegador ajusta el dedo al botón más cercano:** un botón HTML pegado a una pieza chica del lienzo le
    roba el toque (pasó con «Controles alternativos» y el cilindro de la prensa). Conviene que el encuadre del kit deje
    unos 30 px libres alrededor de los botones flotantes, y que `aviso()` no intercepte toques (solo su ×).


## Decimoctavo encargo (12 dic) · Gestos reales (`kit/gestos.js`) y su estreno en la separación

Gato: «tocar y mantener el dedo es práctico pero quita puntos; debemos buscar mecánicas más profesionales para todas».
Regla: el gesto copia el movimiento real de la mano. Solo en la separación; las demás piezas esperan a que Gato los apruebe.

### 1 · `plantilla/interactivos/kit/gestos.js` (excepción acordada: lo crea C; no toqué otro archivo del kit)
Reconocen el gesto en px y ms de pantalla (sin 3D): la página decide qué pieza quedó bajo el dedo y les pasa los eventos.
Vibran con `vibrar()` de `kit/sonido.js` (si el cel tiene `navigator.vibrate`). Los «Controles alternativos» no pasan por aquí.
- `crearInclinar`: dos tiempos con el mismo dedo. Llevar (la pieza sigue al dedo por su camino y al llegar se asienta, vibra)
  e inclinar (deslizar de lado; el flujo sale del ángulo; regresar el dedo endereza). Pasar el umbral muy rápido es «de golpe».
- `crearGiro`: el dedo da vuelta alrededor del eje; topes que vibran y no se pasan; una muesca cada 15°.
- `crearRaspar`: jalón de al menos 26 px a 0.55 px/ms o más; lento o corto no cuenta y dice por qué.
- `crearPellizco`: dos dedos que se cierran; apriete 0…1 con histéresis: flojo (≥ 0.25) y firme (≥ 0.7, clic). Flojo, se resbala
  a los 70 px. Se mide una vez por cuadro (los eventos de los dos dedos llegan uno tras otro).
- `crearFino`: cerca de una marca el avance baja (aquí a 0.12) y sale una lupa redonda sobre la escala.
- La velocidad se mide con la hora del evento (`timeStamp`, `getCoalescedEvents`), no con la del cuadro: en un cel lento los
  movimientos llegan juntos y tarde.

### 2 · Qué gesto quedó en cada acción (separación)
| Acción | Gesto | Cómo se siente |
|---|---|---|
| Sal y arena al papel | Llevar la cuchara del frasco al platillo e inclinarla de lado | Llega cargada (4 g) y vibra; poco ángulo, cae un hilito (0.3 g/s); mucho, 1.7 g/s; de golpe se vacía toda. Vacía, hay que ir por otra cucharada |
| Agua a la probeta | Llevar la piseta a la probeta y «apretarla» deslizando hacia abajo | Más apretón, más chorro (2 a 7 mL/s); de golpe, 6 mL de más |
| Llegar a 50 mL | Modo fino | A menos de 6 mL de la marca el chorro baja a la octava parte y sale la lupa con las rayas |
| Agua al vaso | Llevar la probeta al vaso e inclinarla | No sale hasta pasar el ángulo; de golpe salpica (se pierden 4 mL) |
| Verter al embudo y a la cápsula | Llevar el vaso e inclinarlo | El chorro sigue al ángulo; quieto no sale; de golpe rebasa el papel (y se cuenta) |
| Cerillo | Raspar sobre la caja | Un jalón rápido prende (vibra); despacio, «Muy despacio: así no prende» |
| Llave del gas | Giro alrededor de su eje | La palanca sigue al dedo; tope a 90° que vibra |
| Collarín | Giro alrededor del tubo | Media vuelta de dedo ≈ 50°; pasarse de aire apaga la flama (física de siempre) |
| Cápsula caliente | Pinzas al borde y pellizco de dos dedos; llevarla sin soltar; abrir sobre el azulejo | Clic al quedar firme; flojo avisa y, si se mueve, resbala y se rompe |
Un toque suelto (o el dedo quieto) ya no hace nada: da la pista del gesto. `kit/sostener.js` ya no se usa en la separación.
Guíame: 44 pasos (nuevo «Apretar las pinzas»); textos, `controles[].gesto` y variables al día en `separacion.json`.

### 3 · Prueba de uso real (360 × 800, DPR 3, toques multitoque por CDP)
`plantilla/modelos/separacion/fuentes/captura-gestos.mjs` (dedos en `dedos-separacion.mjs`): 48 de 48. Capturas y
`resultado-gestos.json` en `docs/carriles/C-capturas/gestos/`; ahí mismo quedan 11 videos `.mp4`, uno por gesto, que no se
suben (`*.mp4` está en `.gitignore`). `captura-separacion.mjs` usa los mismos dedos: 50 de 50, con el Guíame de 44 pasos completo a 360, 390 y 412 @3.

### Decisiones tomadas sin preguntar
- La piseta se «aprieta» deslizando hacia abajo (un dedo no puede apretar de verdad); la probeta también se lleva e inclina.
- Cucharada de 4 g: 10 g piden tres viajes, el último con cuidado.
- El agarre flojo ya depende solo de la presión del pellizco (antes, de dónde se ponían las pinzas). El error se sigue contando.
- Con las pinzas en el borde, todo toque a 80 px de la cápsula es para pellizcar (menos llave, collarín y cerillo): en la vista
  del paso la cápsula mide unos 30 px y los dedos caen alrededor.
- El modo fino solo en la probeta (no en las pesas de la balanza, que no se pidieron).
- `mechero/quemador.js`: solo dos salidas nuevas (`ponerLlave`, `ponerAire`); mechero y termómetro se comportan igual (se
  rearmaron por compartir el archivo).
- La cuchara ahora se ve al llevarla; con el material de metal salía negra por delgada: quedó mate.

### «Verificar»
- Todo se probó con toques sintéticos: falta el cel de Gato (sobre todo el pellizco y la velocidad del raspón, 0.55 px/ms).
- Vibración: iOS Safari no tiene `navigator.vibrate`; ahí los gestos funcionan sin ella.
- Cucharada de 4 g y caudales de la piseta y la probeta: valores de juego, no medidos.
- En la vista «llevar» a 360 px la cápsula se ve chica para pellizcar; si a Gato le estorba, conviene acercar el paso «apretar».

### Pedidos (a A)
1. Registrar `kit/gestos.js` en el estándar (§ del kit) y decidir si `sostener.js` se retira cuando Gato apruebe los gestos.
2. «Ver todo» queda marcado cuando la vista es una que no tiene botón (p. ej. `llevar`); es del patrón de vistas.
3. `kit/camara.js`: el doble toque y el pellizco conviven, pero no hay prueba del kit con dos dedos sobre un control.

## Arreglo (12 dic) · la cámara del mechero hacía zoom y lo deshacía sin parar
- **Causa** (también en main: `mechero.js` era idéntico): dos mandos sobre la cámara. «Ver todo» (`encuadre-piezas`) se
  aleja para caber en la franja libre, que se achica al abrir Guíame; el tope de alejar del kit (`CAM.limites()` →
  `maxDistance`) se había calculado antes, sin la tarjeta. OrbitControls la jalaba al tope (1.24 m contra 1.41 m a
  412 px), el reajuste veía «no cabe» y la volvía a alejar: unos 3 viajes por segundo en cada paso con «Ver todo».
- **Arreglo** (mechero y separación): `viajar()` pone el tope antes de cada
  viaje (`CAM.limites()` y nunca menos que la pose de destino), y no arranca un viaje si la cámara ya está ahí.
  La prensa usa el mismo encuadre pero su tope es el doble de «Ver todo» (`lejos × 1.6`): no entra en la pelea y se
  queda como estaba (con `CAM.limites()` en cada viaje se le rompía la prueba de doblar la manguera; sin causa clara).
- **Prueba nueva:** sin tocar nada, 5 s de cámara quieta en cada paso del Guíame (2.5 s con el cerillo prendido, que
  dura 8 s): mechero a 360/390/412, separación a 360.
- **Paso 4 del mechero:** la caja quedaba medio tapada por el chip «Prepárate»; ahora `zonaLibre()` cuenta el renglón
  de los chips y «Ver todo» queda arriba de ellos. La flecha caía en la base por la oscilación (la escena se movía).
- **Decisión sin preguntar:** el cerillo del mechero ahora se raspa (como en la separación: misma caja y mismo
  `quemador.js`); un toque solo da la pista. Texto del paso 4, el `gesto` del control y los dos avisos de «otro
  cerillo» al día. Es el único gesto nuevo fuera de la separación; si Gato prefiere el toque, se regresa en 3 líneas.
- **Ya fallaba antes (sin relación con la cámara):** prensa a 360 px, paso «aparatos»: la tarjeta de Guíame baja 7 px
  más allá de la mitad del lienzo (sale igual con la prensa sin este cambio).

## Encargo (13 dic) · Gestos en el piloto (mechero y balanza), kit de toques y «Ver todo», bug del paso 7
- **Bug del paso 7 del mechero** (causa raíz en `mechero/quemador.js`, compartido con termómetro y separación): con
  `tubo_caliente` (20 s de flama) `ponerAire`, `aire()` y `empezar("aire")` llamaban a `quemarse()` y el collarín no se
  movía: el Guíame se quedaba sin salida en «flama azul». Ahora el collarín se gira siempre; solo el cañón quema.
  Textos de `mechero.json` al día (las dos copias). **Regresión:** Guíame a 412 espera 30 s con la flama y abre el
  collarín girando hasta flama azul, sin quemadura; y en «errores», collarín caliente se gira / cañón caliente quema.
- **Mechero:** la llave y el collarín con `crearGiro` (como la separación); un toque solo da la pista. Toque con
  `elegirToque` (el cuerpo del mechero tapa). «Ver todo» con `CAM.verTodo` (sin `encuadre-piezas`), margen 0.85.
- **Balanza:** perilla de cero con giro (una vuelta del dedo = 0.3 g), las tres pesas con `crearFino` cerca de cada
  muesca / raya de 1 g (lupa), toque con `elegirToque` (brazo y base tapan salvo en su paso), «Ver todo» con
  `CAM.verTodo` dejando el espacio de la botella de 1 L sobre el platillo y evitando `#b-laminilla` y `#aviso`.
- **Separación:** «Ver todo» con `CAM.verTodo`; `elegirToque` donde el dedo no cae en pieza (las reglas propias de
  toque directo se quedan); «Apretar las pinzas» va a la vista de la cápsula (prueba: radio ≥ 45 px).
- **`crearRescate` no se adoptó:** en las tres piezas todo lo suelto se recoloca desde el estado cada cuadro y el
  cerillo ya regresa solo a la mano (`quemador.js`, a más de 20 cm). Prueba nueva del cerillo perdido.
- **Zona de 40 px:** llega con `elegirToque` (`MIN_PX`); no había un 28 en el código de C.
- **Sonidos (`declararSonidos`):** en main no había pedido de A sobre «la sala»; se hizo el 14 dic (abajo).
- `encuadre-piezas/encuadre.js` sigue: la prensa lo usa.
- **Suites:** mechero 81/81, balanza 115/115, termómetro 96/96 (usa `quemador.js`), separación 70/70 en partes (arranque 15,
  Guíame 360/390/412 9+9+9, resto 28); a 412 el paso «agua» falló una vez (el toque de la piseta cayó en el papel) y pasó al
  repetir: intermitente, sin aislar.

## Encargo (14 dic) · Sonidos de la sala y lista de realismo
- **Sonidos (pedido de A, 13 dic):** mechero, balanza y separación declaran sus objetos con `declararSonidos` y suenan
  con `sonarObjeto` / `roce` / `roceMovido` (claves de `sala-sonidos/candidatos.json`). Lo de quemador (cerillo,
  encendido, collarín, llave del gas, gas, flama) se declara en `quemador.js`, así suena igual en termómetro y separación.
  Decisiones: sin elección suena lo de antes (el archivo propio o el `respaldo` de `sonar`); los objetos que la sala marca
  `continuo` (collarín, llave, pesa que corre, tornillo del cero, gas, flama, polvo, agitador, verter, hervor) van con
  `continuo: true`; sin grabación continua el kit sintetiza el roce (cambia el «tic» de antes por un roce suave).
  `mechero/sonidos.js` ya no lo usa nadie (no lo borré). Quedan con genérico: el clic de la llave en su tope, la tarjeta
  «Prepárate» y la llegada de piseta, probeta y vasos (no son objetos de la sala). No entran al catálogo (es de A).
- **Arreglo (salió al traer main):** la palanca del gas se quedaba en 1–12° al cerrarla (casi cerrada apunta a la cámara:
  40° mueven la punta 5 px, menos que la zona muerta) y la flama seguía viva. Ahora cae en su tope a menos de 3°; la
  prueba barre de más sin salir del lienzo y deja de medir la cámara cuando «enfriar» acaba solo. Mechero 80/80 +
  Guíame 28/28, balanza 115/115, termómetro 96/96, separación solo arranque 7/7 (no corrí su Guíame).

### Realismo: pasos del Guíame que hoy son un toque y en la realidad son un movimiento (SOLO LISTA, sin programar)
Reglas: acción real, no toque · revisar es buscar · el objeto reacciona · nada de usos extra en esta ronda.

**Mechero**
| Paso | Antes | Gesto propuesto | Después |
|---|---|---|---|
| 2 manguera | Toca la manguera para revisarla de punta a punta: sin grietas y bien metida. | Recorrer: deslizar el dedo a lo largo de la manguera, de la llave al mechero (cuenta lo recorrido, no el toque). | Recorre la manguera con el dedo, de la llave al mechero: busca grietas y revisa que entre hasta el tope en las dos puntas. |
| 2b cambiarla | (si está agrietada) Tócala otra vez para cambiarla por una buena. | Jalar: arrastrar la manguera vieja fuera de la boquilla y llevar la nueva hasta meterla. | Jala la manguera agrietada para sacarla y mete la nueva hasta el tope en las dos boquillas. |

**Balanza**
| Paso | Antes | Gesto propuesto | Después |
|---|---|---|---|
| 1 mesa | Déjala en una mesa plana y firme: al cargarla bien, llega sola. | Llevar: arrastrar desde la base hasta la mesa y soltar despacio (si se suelta rápido, golpea: el fiel se mueve). | Llévala tomada de la base hasta la mesa plana y bájala despacio. |
| 4 poner | Toca una de las muestras que están en la mesa: pasa al centro del platillo. El fiel sube. | Llevar: arrastrar la muestra hasta el centro del platillo y soltarla; lejos del centro, se acomoda mal. | Lleva una muestra con el dedo hasta el centro del platillo y suéltala. El fiel sube. |
| 10 quitar | Toca la muestra del platillo: regresa a la mesa. | Llevar: arrastrarla del platillo a la mesa. | Arrastra la muestra del platillo de regreso a la mesa. |

**Separación**
| Paso | Antes | Gesto propuesto | Después |
|---|---|---|---|
| 3 vaciar_sal | Toca el papel con la sal: la vacías en el vaso de la mezcla. | Llevar e inclinar (`crearInclinar`, como la cuchara): el papel al vaso y ladearlo; de golpe se tira fuera. | Lleva el papel con la sal hasta el vaso de la mezcla y ládealo despacio para vaciarla. |
| 5 vaciar_arena | Toca el papel con la arena: la vacías en el mismo vaso. | El mismo de la sal. | Lleva el papel con la arena hasta el mismo vaso y ládealo despacio. |
| 10 doblar | Toca el papel filtro, junto al soporte: se dobla a la mitad. | Doblar: deslizar el dedo de una orilla a la opuesta (mitad), otra vez (cuarto) y abrir en cono con dos dedos que se separan. | Dobla el papel filtro: desliza el dedo de una orilla a la otra para doblarlo a la mitad y otra vez en cuatro; luego ábrelo en cono separando dos dedos. |
| 11 asentar | Toca el embudo, en el anillo del soporte: el cono de papel entra en él. | Llevar: arrastrar el cono hasta el embudo y soltarlo dentro. | Lleva el cono de papel hasta el embudo y suéltalo adentro. |
| 12 mojar | Toca la piseta: unas gotas de agua pegan el papel al embudo. | Apretar: el mismo de la probeta (llevar la piseta y deslizar hacia abajo); de golpe, chorro que rompe el papel. | Lleva la piseta sobre el papel y apriétala poco: unas gotas lo pegan al embudo. |
| 14 guia | Toca el agitador: lo sacas de la mezcla y lo apoyas en el pico del vaso, con la punta sobre el papel. | Llevar: arrastrar el agitador del vaso al pico. | Saca el agitador de la mezcla y llévalo al pico del vaso, con la punta sobre el papel. |
| 19 capsula_platillo | Toca la cápsula vacía: pasa al platillo de la balanza. El fiel sube. | Llevar: arrastrarla al centro del platillo. | Lleva la cápsula vacía hasta el centro del platillo. El fiel sube. |
| 23 tela | Toca la tela de alambre, en la mesa: va sobre el triángulo del tripié. | Llevar: arrastrar la tela y soltarla centrada sobre el tripié. | Lleva la tela de alambre y déjala centrada sobre el tripié. |
| 24 capsula_tripie | Toca la cápsula: va del platillo al centro de la tela. | Llevar: del platillo al centro de la tela (fría se puede con la mano). | Lleva la cápsula del platillo al centro de la tela. |
| 38 capsula_platillo2 | Toca la cápsula fría: pasa al platillo de la balanza. | Llevar: del azulejo al platillo (caliente quema, como hoy). | Lleva la cápsula fría del azulejo al centro del platillo. |
| 44 tirar | (ya es arrastrar) | — | — |

**«Revisar» que podría esconder algo que se encuentra (solo con lo que ya existe en el estado):**
- Mechero, paso 2: la grieta (`manguera_agrietada`) no se ve hasta que el dedo pasa sobre ella; al pasar, se abre y
  sisea si hay gas. Si el dedo no llega a la punta, no cuenta como revisada.
- Separación, paso 17 «revisar»: el filtrado turbio (`filtrado_turbio`) solo se nota con el vaso levantado frente a la
  luz: arrastrar el vaso hacia arriba lo pone a contraluz y ahí se ve la nube. El papel roto (`papel_roto`) se encuentra
  al mirar el cono por arriba.
- Balanza (sin paso «revisar» en el Guíame; ojo, sería agregar uno): el polvo del platillo (`platillo_limpio`) solo se
  ve de cerca. Queda anotado, no propuesto para esta ronda.

**Objetos que deberían reaccionar físicamente:**
- Balanza: el platillo baja y oscila al soltar la muestra (hoy solo se mueve el fiel); la balanza se cimbra si se baja
  rápido a la mesa.
- Separación: el platillo oscila con el papel, la cuchara y la cápsula; la tela se hunde un poco con la cápsula; el
  papel mojado se pega y se oscurece; el agitador tintinea y empuja la arena; el vaso choca con el agitador al verter.
- Mechero: la manguera se dobla al recorrerla y sigue al mechero; la flama se mueve con el aire del collarín (ya).

## Encargo (14 dic, ronda 3) · La lista de realismo, programada
Cada paso de la lista de arriba ya es el movimiento real; un toque solo avisa el gesto. Los «Controles alternativos»
siguen llamando a las mismas acciones (`tocarManguera`, `tocarPapelPesar`, `tocarPapelFiltro`, `tocarEmbudo`,
`tocarCapsula`, …), así que no cambian. Textos del Guíame (y `gesto` de cada control) cambiados en las dos copias del
JSON (`datos-instrumentos/` y la de la página), con el texto «después» de la lista.
- **Mechero:** recorrer la manguera con el dedo (cuenta el tramo recorrido sobre su eje en pantalla, 9 puntos porque es
  curva; ≥ 80 % la revisa). La grieta (junto al mechero) sale al pasar el dedo y sisea si hay gas. Agrietada: jalarla
  (≥ 50 px) la saca y luego se lleva la nueva hasta las boquillas. Decisión: 80 % y no 100 % porque en la punta de la
  llave el dedo agarra la palanca.
- **Balanza:** a la mesa se lleva arrastrando desde la base; soltarla a medio camino la regresa; bajarla rápido
  (> 0.8 px/ms al soltar) la deja pero el fiel brinca y avisa «bájala despacio». Muestras y vidrio de reloj: solo
  arrastrando (ya existía); el toque avisa. Tocar el platillo vacío sigue pasando el paño.
- **Separación:** papel de pesar con `crearInclinar` (llevar al vaso y ladear; de golpe se tira fuera y no cuenta hasta
  enderezarlo); doblar = deslizar de orilla a orilla (dos veces) y abrir en cono con dos dedos que se separan; el cono se
  lleva al embudo; la piseta, con el papel puesto, va sobre el papel (de golpe rompe el papel: `e_roto`); el agitador se
  saca del vaso y se lleva al pico; cápsula fría, tela: arrastrar (sin tela se ladea, como antes). Vistas por paso:
  vaciar sal/arena «agua_vaso» y dos vistas nuevas, «asentar» y «platillo_tela» (a 360 px el cono quedaba bajo «Controles
  alternativos» y la cápsula en la orilla): se ven origen y destino.
- **Revisar es buscar:** mechero (la grieta), separación «revisar»: la nube del filtrado turbio solo se ve con el vaso
  levantado a contraluz (arrastrarlo hacia arriba). Papel roto: ya se ve en el cono; no programé nada.
- **Reaccionan:** la balanza al bajarla de golpe (fiel), la tela se hunde 1.5 mm con la cápsula, la manguera sigue al
  dedo al jalarla. Quedan sin programar: el agitador que tintinea, el vaso que choca al verter, el papel mojado que se
  oscurece, la manguera que se dobla al recorrerla (piden material o modelo nuevo).
- **Pruebas de regresión por paso:** separación, grupo nuevo `SOLO=realismo` (toque no lo hace / gesto sí / lo que sale
  mal); balanza en `toques` y `errores`; mechero en `toques` y `errores`. El Guíame de las tres usa los gestos.
- `mechero/sonidos.js` borrado (nadie lo importaba).
- Suites completas: mechero 86/86, balanza 120/120, separación 80/80 (con `realismo` 26/26). Termómetro no se corrió
  (no cambió nada suyo).

## Encargo (15 dic) · Manos holograma (mechero y piseta) y manguera con detalle
- **Mano:** `plantilla/modelos/manos/fuentes/mano.py` (Blender, por código) → `interactivos/manos/mano.glb`, 16 KB: una mano
  derecha de 470 vértices con 4 poses (shape keys: pellizcar, recorrer, girar, apretar) y el punto de agarre de cada
  pose en extras (`cv_<pose>`). Módulo `interactivos/manos/manos.js` (`crearManos`): fresnel aditivo, líneas de escáner,
  se dibuja de la muñeca a las puntas en 0.25 s, se deshace en chispas (120; 50 en calidad ligera), hueco de 36 px
  donde está el dedo (en el shader), `demo()` para el Guíame, `orientar(camara, giro)`.
- **Decisiones sin preguntar:** (1) no hay menú «Calidad» para el alumno (el kit decide solo), así que el interruptor
  va en «Controles alternativos» bajo un título «Calidad» (casilla «Manos holograma», se guarda en `localStorage`
  `cv-manos`; `?manos=0` la apaga). (2) El módulo vive en `interactivos/manos/` y no en `kit/` (es de A): pedido abajo.
  (3) La mano se carga 0.8 s después de «listo»: el arranque no cambia. (4) Soltar el cerillo justo después de
  rasparlo no lo tira (la mano lo sigue sosteniendo arriba de la caja); soltarlo mientras se lleva y lejos de la boca
  sí: cae a la mesa, se apaga, avisa y vuelve a la caja (`quemador.js`, vale también en termómetro y separación).
  (5) Intensidad: raspado (vMax / vMín), distancia del cerillo a la boca, flama (`MQ.calor()`), agua saliendo
  (`flujo`), cercanía a la grieta. Nunca la fuerza del toque. (6) La mano llega de abajo a la derecha de la pantalla
  con el dorso al frente; con el giro rota de frente.
- **Manguera (parte 2):** `hacer_manguera()` nueva: curva Hermite con tangente de la oliva en las puntas (sin quiebre
  donde acaba la boquilla), remuestreada a arco igual; estrías de 0.28 mm cada 4 mm (lisa en los 3 mm del corte);
  abrazadera de tornillo sinfín en cada boquilla; la grieta es el nodo `mechero_manguera_grieta` (hendidura oscura,
  borde irregular, dos labios de hule levantados), oculto por defecto: sustituye al toro coral que ponía la página.
  Al recorrerla, el hule baja hasta 2.5 mm bajo el dedo (campana de ~2 cm, cero en las boquillas) y la grieta baja con él.

## Encargo · Manos holograma, ronda 2 (prueba de Gato en su cel)

### Cómo lo hace una persona real (regla de gestos: se copia al 100 %)
**Encender un cerillo de caja (cajetilla de cajón, lija en los dos costados largos).**
- **Mano izquierda:** toma la caja con el pulgar arriba y los otros cuatro dedos abajo, por el extremo izquierdo, y la
  levanta de la mesa a la altura del pecho (unos 5 cm sobre la mesa en la escala de la pieza). El cajón queda abierto
  hacia la derecha y un costado con lija mira a la mano derecha. La caja no se mueve mientras se raspa: la izquierda
  la sostiene firme.
- **Mano derecha, sacar:** pellizca un cerillo por la cola entre el pulgar y el índice y lo jala hacia afuera del cajón,
  a lo largo de la caja (hacia la derecha), despacio (no hay prisa). Sin sacarlo del todo no se puede raspar.
- **Mano derecha, raspar:** apoya la cabeza del cerillo en la lija con el palito inclinado hacia ella y la desliza de un
  jalón corto y rápido (≈ 3–5 cm en menos de 0.2 s) **a lo largo de la lija**, alejándose del cuerpo. Mira la cabeza
  del cerillo y la lija. Presión: firme pero sin quebrar el palito (aquí no se mide: el dedo no da fuerza).
- **Si lo hace mal:** despacio → la cabeza se gasta y no prende; fuera de la lija (sobre el cartón o en el aire) → no
  prende; sin sacarlo del cajón → no hay cómo rasparlo. Nunca prende de un toque.
- **Después:** con el cerillo prendido en la derecha, la izquierda deja la caja en la mesa (lejos del mechero) y la suelta;
  la derecha lleva el cerillo, sin soltarlo, a la boca del tubo. La vista se abre para ver la caja y el tubo.
- **Qué ve el alumno:** la cámara se acerca a la caja (vista «Raspar»); al prender se aleja a la vista «Cerillo» (caja y boca).

**La mano sigue al dedo.** El dedo del alumno es la punta de los dedos de la mano: mientras arrastra, la mano va donde va
el dedo en cada momento (la palanca y el collarín se toman por donde el dedo los toca, no por el eje), sin saltos: la
posición y el giro se suavizan en ≈ 40 ms. Tamaño real: mano adulta de 19 cm (muñeca a punta del medio) junto al
mechero de 15 cm.

### Lo que en la vida real se hace con dos manos (lista para la siguiente ronda; en esta solo el cerillo)
**Mechero**
- Meter la manguera en la boquilla (cambiarla): una mano sostiene el mechero por la base, la otra empuja la manguera
  girándola un poco hasta el tope.
- Girar el collarín con el mechero encendido: una mano sujeta la base para que no se ladee; la otra gira el collarín
  (con el tubo caliente, solo el collarín).
- Abrir la llave del gas con el cerillo ya en la boca: la derecha sostiene el cerillo en la boca y la izquierda abre la
  palanca (hoy es un solo dedo: el cerillo queda solo en la boca).
- Meter el alambre (sonda) en la flama: una mano lo sostiene con pinzas, la otra apoya el codo o la base.

**Separación**
- Verter la mezcla al embudo: una mano inclina el vaso, la otra sostiene el agitador contra el pico (agitador guía).
- Leer la probeta: una mano la sostiene por la base sobre la mesa a la altura de los ojos; la otra vierte con el vaso.
- Pesar con papel: una mano sostiene la cuchara y la otra golpea suave el mango para que caiga poco polvo.
- Doblar el papel filtro: las dos manos (sostener la orilla y doblar); abrir el cono con dos dedos de una mano mientras la
  otra lo sostiene.
- Piseta: una mano aprieta la piseta y la otra sostiene el embudo o el vaso que recibe.
- Pinzas con la cápsula caliente: una mano con las pinzas, la otra sostiene el azulejo o la tela.
- Tapar y agitar (si se agita la mezcla en el vaso): una mano sostiene el vaso, la otra mueve el agitador.


### Qué quedó (ronda 2)
- **Bug urgente del contorno (ee05720):** al recorrer la manguera el realce rojo se estiraba hasta arriba de la pantalla.
  Causa: la manguera viene cuantizada (enteros de 16 bits); el doblez escribía ahí, el entero se desbordaba y el vértice
  saltaba ~1 m. La malla visible (junta, en flotantes) se veía bien; el contorno comparte la geometría de la original.
  Ahora la posición pasa a flotantes antes del primer doblez. Prueba `SOLO=contorno`: antes 1022 mm, ahora 2.4 mm.
- **La mano sigue al dedo** (`manos.js`): `colocar()` da la meta y `paso()` lleva posición y giro hacia ella (≈ 40 ms);
  al aparecer y en la demo va directo. Palanca y collarín: la mano toma la pieza donde está el dedo (plano de frente a la
  cámara por el eje), no en el eje. **Escala:** el modelo ya estaba en metros: mano 18.4 cm (muñeca a punta del medio,
  medida vértice por vértice), mechero 13.7 cm (mesa a la boca).
- **Cerillo a dos manos (mechero):** `crearManos({ lado: "izq" })` es la misma malla en espejo. Pasos del Guíame nuevos:
  «Saca un cerillo» (`cerillo_afuera`) y «Ráspalo en la lija» (un paso, una acción); 12 pasos. Vista «Raspar» (de cerca, sin
  botón). La izquierda levanta la caja 5 cm al llegar a esos pasos (o al tocar el cerillo) y la baja y suelta al prender.
  Sacar = jalar ≥ 35 mm a lo largo de la caja; raspar = `crearRaspar` (rápido) **y** ≥ 14 px con la cabeza sobre la lija del
  costado que se ve (plano de la lija, 52 × 13 mm). Prende en la mano (`encenderCerillo({ enMano: true })`, sin animación)
  y la cámara se aleja a «Cerillo». El botón de «Controles alternativos» sigue prendiendo con animación, que ahora pasa por
  la lija (`quemador.js`, vale en termómetro y separación).
- **Estilos** (`manos.js` → `ESTILOS`): Suave, Cristal, Holograma (este a la mitad y escáner 1.5 en vez de 4); destello =
  pulso de 0.9 s a 0.35. Selector «Estilo de manos» en «Controles alternativos → Calidad» (mechero y separación),
  `localStorage` `cv-manos-estilo`. Capturas: `docs/pulido/manos/estilo-{suave,cristal,holograma}.webp`, `ronda2-*.webp`.

- **Arreglo heredado de 95b7c45 (salió al correr el termómetro):** la grieta de la manguera es un nodo del modelo que solo
  ocultaba el mechero: en la separación (con el modelo nuevo) se veía siempre. Ahora la oculta `quemador.js` al arrancar
  (vale en las tres páginas) y el termómetro recibe la copia nueva de `mechero.glb` (su suite revisa que sean idénticas).

### Decisiones tomadas sin preguntar (ronda 2)
- Estilo por defecto: **Holograma** (el que Gato ya probó); Suave y Cristal se eligen.
- Con el cerillo afuera, la caja en alto queda frente al mechero y se quedaba con el toque: un dedo a menos de 60 px de la
  lija o 48 px de la cabeza es para raspar. Al soltar tras sacarlo, la cámara va a «Raspar» (en «Ver todo» la lija mide
  38 px: un jalón rápido no alcanza 0.55 px/ms).
- Soltar a medio sacar regresa el cerillo al cajón; soltar ya afuera lo deja en la mano (se raspa con otro jalón).
- La prueba «se recuerda al volver a abrir» no se puede hacer con recarga (la suite borra `localStorage` en cada carga): se
  revisa que el estilo quede guardado en el teléfono y que la página lo lea al arrancar.

### Riesgos para Gato
- A escala real la mano se ve **muy grande** en primer plano (sale hacia la cámara desde abajo, como la de uno): tapa buena
  parte de la escena aunque deja libre el punto del dedo. Si estorba, se acorta lo que se ve del antebrazo o se aleja.
- En las capturas (swiftshader, fondo claro) los tres estilos se distinguen poco: hay que verlos en el cel.

## Encargo · Bugs de la prueba de Gato (mechero, 12:40) y calidad de la mano

### Cómo lo hace una persona real (regla de gestos)
**Raspar un cerillo.** La izquierda sostiene la caja quieta, con un costado de lija hacia la derecha. La derecha tiene el
cerillo pellizcado entre pulgar e índice (el medio lo apoya por abajo), cerca de la cola. Apoya la cabeza contra la lija
con el palito inclinado ~30–45° y da **un trazo rápido y corto** (2–4 cm, en ~0.1–0.2 s) a lo largo de la lija. La
dirección no es fija: hacia afuera (alejándose del cuerpo, lo más seguro), hacia uno mismo, de una punta a otra o en
diagonal sobre la lija; lo que importa es que la cabeza **pase rozando la lija rápido**. Mira la cabeza. Si va despacio, la
cabeza se gasta y a veces suelta una **chispa sin prender**; entonces se repite más rápido. Fuera de la lija (cartón o
aire) no pasa nada. Presión firme (aquí no se mide).
**Girar el collarín.** Con el pulgar y el índice se toma el anillo moleteado y se gira un poco (un cuarto de vuelta lo abre
del todo), mirando la flama; o con la yema se empuja su costado. Es un giro corto y controlado: **nunca brinca** de cerrado
a abierto. Si se abre de más la flama se despega y se apaga (error real), pero eso pasa porque la mano giró de más, no
porque el anillo saltó.
**Dejar la caja.** Prendido el cerillo, la izquierda baja la caja a la mesa **a un lado, lejos del mechero** (nunca encima
de la base ni junto al tubo) y la suelta; el cerillo prendido se queda en la derecha, fuera de la caja.

### Parte 1 · causas encontradas
- **(a) Página más ancha:** con «Controles alternativos» cerrado, su panel (`.mandos`, 331 px) seguía maquetado y salía
  ~150 px por la derecha (de 185 a 516 en 360 px). En el Chrome de prueba no crea desplazamiento, pero sí en el navegador
  de Gato al abrir y cerrar el panel (para apagar las manos hay que abrirlo). Arreglo: cerrado, el panel no se maqueta
  (`display: none`), en mechero, separación y prensa. Pedido a A para `.alternativos` del kit.
- **(b) La flama se apaga sola:** reproducido: `crearGiro` (kit/gestos.js) aceptaba cualquier salto de ángulo en un
  movimiento; si el dedo (o varios movimientos que el cel junta en uno) pasa junto al eje, el ángulo brinca hasta 180° y el
  collarín pasa de 59° a 90°: la flama «sopla» y a los 2.5 s se apaga con el gas saliendo. El aviso de «demasiado aire»
  quedaba tapado 2 s después por «Se oye el gas salir». Lo mismo podía pasar con la palanca (gas a 0 y de regreso).
  Arreglo: `crearGiro` ignora saltos de más de 90° en un movimiento y limita cada paso a 30°; con el gas saliendo, el
  aviso de «demasiado aire» ya no se pisa. **(c) no era la causa de (b)**: la caja nunca tocó la flama ni el aire del tubo.
- **(c) Caja sobre el mechero:** la izquierda subía la caja hacia el centro (frente al tubo) y al prender no la apartaba.
  Ahora sube y se aparta a un lado (3.5 cm a la derecha, 1.5 cm al frente) y al prender la baja a la mesa ahí; el cerillo
  sale de la caja en la derecha. Prueba: sin cruce entre la caja y la base, en todo el gesto.
- **(d) Raspar natural no prendía** (varias causas):
  1. La franja de la lija medía de 6 a 10 px en 360. Ahora mide al menos 40 px (20 por lado), con 10 px más allá de cada
     punta.
  2. Solo valía un trazo a lo largo y con cierta dirección. Ahora vale cualquier dirección o ángulo que pase la cabeza
     por la franja rápido: se mide el tramo dentro de la franja, no el trazo entero.
  3. Tras fallar, `acomodarAviso` bajaba el aviso encima de la lija y el siguiente trazo lo tocaba a él. Ahora el
     cuerpo del aviso deja pasar los toques.
  4. Al empezar de nuevo (reto, Guíame), el aviso viejo se quedaba con su «×» encima de la escena y se comía el
     primer toque. Ahora `empezarDe` lo cierra. Esto también rompía «recorrer la manguera».

  Si el trazo fue casi bueno (pasó por la lija al 60 % o más de la velocidad), sale una chispa sin prender y la mano
  enseña el trazo. La velocidad mínima (`VMIN` = 0.45 px/ms) es provisional: **verificar** con trazos reales. Para
  calibrarla, abrir `?trazos=1` en el cel, raspar unas 10 veces normal y unas 5 despacio, y mandarme la tabla
  (px/ms, px en la lija, si prendió). Aquí solo hay eventos simulados.

### Parte 2 · mano nueva (decisiones)
- **Modelo:** `modelos/manos/fuentes/mano2.py` usa las mismas proporciones, poses y agarres de `mano.py` (que ahora se
  importa sin exportar).
  - **Cómo se arma:** cuerpos de alta resolución → remesh de vóxeles de 0.6 mm (una sola piel) → 30 pasadas de suavizado
    → uñas (placa de 0.5 mm con su pliegue), pliegues de las falanges y arrugas del dorso como desplazamiento → decimado
    a 6 501 vértices.
  - **Tenar e hipotenar:** son relieves del mismo perfil de la palma, porque como cuerpos pegados dejaban un escalón.
    El metacarpiano del pulgar se ensancha hacia la palma.
  - **Peso:** 71 KB con meshopt (`mano2.glb`).
- **Esqueleto:** 16 huesos (palma, más 3 por dedo y 3 en el pulgar).
  - **Pesos:** calculados a lo largo de cada dedo; lejos del eje del dedo, la piel es de la palma (si no, la membrana
    del pulgar se rasgaba).
  - **Poses:** no van como animación. Van como giros por hueso en los extras, y `manos.js` los mezcla con los mismos
    pesos suavizados (transición suave). La mano 1 sigue con sus morphs.
  - **Límite:** al pellizcar queda un pliegue chico en la membrana del pulgar (casi no se ve en holograma).
- **Holograma:**
  - Borde fresnel que se apaga en el último tramo (sin pixelado, haya o no antialias). Probé `fwidth(ndv)` y apagaba
    los pliegues interiores.
  - Halo: la piel inflada 2.2 mm, de espaldas, con brillo suave solo alrededor de la mano.
  - Interior degradado: más hacia los bordes y las puntas de los dedos.
  - Escáner: líneas de ≈1 px cada 6 mm que bajan a 6 mm/s; se apagan cuando quedarían más juntas que los pixeles.
  - Suave y Cristal usan el mismo modelo; Cristal va sin halo.
- **Rendimiento:** la calidad «ligera» (dibujo por software, poca memoria, tarjeta débil) usa la mano 1.
  - En swiftshader (CPU), con la mano llenando una pantalla de 390 px: mano 1 = 8 ms por cuadro, mano 2 = 26 ms
    (5.5 ms son del halo). Con la CPU 6× más lenta: 10 y 30 ms.
  - En la GPU de un cel, 13 000 triángulos con esqueleto son poca carga, pero **verificar** los 30 cps en el cel
    barato (`manos/vista.html?una=base&medir=1`).
  - Si la calidad baja a «ligera» con la página abierta, la mano ya cargada no cambia.
  - La mano 1 (ligera) conserva el shader de la ronda 2 (define `SIMPLE`). Con el shader nuevo bajaba de 27 a 18 cps
    en swiftshader; con `SIMPLE` volvió a 27–28.
  - La prueba «no baja de 30 cps» (swiftshader) falla hoy también con el código anterior: la máquina va más lenta
    (sin mano mide de 19 a 34 cps, según la corrida). Es ambiental; volver a correrla con la máquina libre.
  - Con `CALIDAD=media` en swiftshader la mano 2 baja la página de 12 a 4 cps, y a ese ritmo fallan dos pruebas de
    tiempo (soltar y «al irse deja chispas»: esperan 120 ms y no alcanza a dibujarse un cuadro). Separación con la
    mano 2: 7/7.
- **Visor:** `interactivos/manos/vista.html` muestra las dos manos en las 5 poses (`?estilo`, `?fondo=claro`, `?una=pose`,
  `?medir=1`). Capturas `docs/pulido/manos/mano2-*.webp`.
- **Disco lleno (14 dic):** las suites `captura-*.mjs` crean un perfil de Chrome `cdp-*` por corrida y no lo borran.
  Llegaron a 1 595 carpetas y 101 GB en Temp; se borraron con OK de Gato. Las de mechero y separación ya borran su perfil; para las demás, ver pedido a A.

## Encargo · Bugs de la prueba de Gato (mechero, 18:25), flama nueva y realismo ronda 2
(`docs/arquitectura.md` no existe en el repo ni en main: no se pudo leer.)

### Cómo lo hace una persona real (regla de gestos: se copia al 100 %)
**Raspar un cerillo.** Primero lo saca del cajón y **lo vuelve a tomar** entre pulgar e índice, cerca de la cola: el jalón
que lo saca no lo raspa. Apoya la cabeza en una punta de la lija y da **un solo trazo rápido** de 2–4 cm que pasa la cabeza
**por encima de la lija**. Lo que cuenta es la cabeza sobre la lija, rápido. Frotar despacio no «carga» nada: la cabeza se
gasta y no prende. Un jalón rápido en el aire o sobre el cartón tampoco prende. Tocar la lija con el dedo no es raspar.
**El alambre en la flama.** La mano toma la pinza de madera por el mango y baja el alambre en vertical, despacio, mirando
la flama, hasta que queda **justo arriba de la punta del cono azul claro de adentro**: ahí se pone al rojo. La otra mano
no toca nada; el collarín no se toca mientras se mueve el alambre.
**Girar el collarín.** Se toma con pulgar e índice **tocándolo**, nunca «cerca de él»; un dedo que baja junto al tubo no
lo gira.
**Avisos y mano.** Quien enseña habla desde arriba, sin poner la mano encima de lo que hace el alumno. La mano del alumno se
ve, pero no tapa la caja ni la lija: en la vista «Raspar» ocupa a lo más un tercio de la pantalla.

### Parte 1 · causas y arreglos
- **(a) Prendía sin raspar.** Reproducido (`SOLO=prende`): `CER.sobre` acumulaba todo lo frotado sobre la lija durante el
  gesto y `crearRaspar` prendía con cualquier tramo rápido. Frotar despacio y luego un jalón rápido **lejos** de la lija lo
  prendía. Además `cercaDeLaLija` empezaba el raspado con tocar a 60 px de la lija (sin tomar el cerillo).
  - **Arreglo (`mechero.js`):** sacarlo no lo raspa. Raspar empieza **tomando el cerillo** (el dedo sobre él: 36 px de
    holgura). La cabeza sigue a la mano, y solo cuenta lo que **la cabeza** recorre sobre la lija en el trazo en curso, sin
    pausas: al menos 30 px (o el 30 % de la lija en pantalla) a 0.45 px/ms o más. Tocar la caja o la lija sin tomar el
    cerillo no hace nada. El trazo lento da «Muy despacio»; el rápido fuera, «Fuera de la lija no prende».
  - **Demos de la mano:** ninguna deja el cerillo prendido (las 4 demos y la del Guíame; la mano nunca cambia el estado).
  - **Calibración:** `?trazos=1` ahora anota la velocidad de la cabeza **sobre la lija**. Velocidad mínima = verificar,
    como antes.
- **(b) Paso 9 (alambre).** Reproducido (`SOLO=zonas`): en el cel la tarjeta del Guíame está **arriba** (y 202–354 a 360
  px) y la vista «flama» dejaba el alambre (a 170 mm) justo debajo de ella. La flecha iba al centro de pinza, resorte,
  nuez y alambre juntos.
  - **Arreglo:** la vista «flama» encuadra de la boca hasta donde está el alambre, dentro de la franja que no tapa nada
    (abajo de la tarjeta y las vistas, arriba de los chips y botones; `franjaLibre`/`enFranja`). La flecha va solo al
    alambre. Un anillo azul claro tenue marca la altura de la punta del cono (en el paso 9 y al mover el alambre, con
    flama azul). La mano toma la pinza y enseña el gesto una vez.
- **(c) El aire bajó solo.** Reproducido (`SOLO=alambre`): junto al alambre o su soporte, en «Ver todo», la zona mínima
  del kit (`kit/toques.js`: 20 px alrededor de una pieza chica) le da el dedo al collarín **sin tocarlo**. El dedo que baja
  (para bajar el alambre) da vuelta alrededor del collarín: el aire pasó de 55° a 90° en la prueba.
  - **Mitigación en la pieza:** en el paso del alambre (y mientras se arrastra), el collarín y la llave solo se agarran
    tocándolos de verdad. Pedido a A abajo.
- **(d) Avisos y mano.** Reproducido (`SOLO=zonas`): `acomodarAviso` (kit) bajaba el aviso a y ≈ 446, encima de la caja,
  y en «Raspar» la mano ocupaba el 45 % de la pantalla.
  - **Arreglo:** en el cel (vertical) el aviso va en la franja de arriba, entre el título y las vistas (encima de la
    barra de estado mientras dura); `!important` porque el kit lo movía.
  - La vista «Raspar» se alejó (0.075 → 0.1 m): la mano ocupa ≤ 1/3 y la lija sigue con su franja de 40 px.
- **Pruebas nuevas:** `prende` (11), `zonas` (3 anchos × 7), `alambre` (reproducción y arreglo de (c)).
  - `rejilla(paso)` dice qué agarra el dedo en cada punto (`*` = por zona).
  - La suite borra su perfil de Chrome también si truena.

### Parte 2 · cómo se ve una flama real de mechero (antes de dibujarla)
- **Collarín cerrado (sin aire):** flama **amarilla** luminosa, alta (≈ 15 cm con la llave abierta), angosta, con la punta
  que ondula y se mueve con cualquier corriente. Tiene orilla suave, no zigzag; abajo, junto a la boca, una franja azul
  muy delgada. Ilumina la mesa y tizna lo que se le acerca. Casi no suena: un soplido suave.
- **Abriendo el collarín:** el amarillo se recorre hacia arriba y se apaga poco a poco; crece un **manto azul** casi
  transparente (se ve más en la orilla que en el centro). Se acorta y deja de ondular; aparece dentro un **cono azul
  claro**, cada vez más marcado y con filo. No hay salto: es continuo.
- **Abierto (flama azul):** ≈ 6 cm, firme, casi no parpadea; el cono interior de ≈ 2.7 cm, la parte más caliente justo
  arriba de su punta. Suena un **zumbido** parejo (ruge).
- **Demasiado aire:** ruge fuerte, tiembla, se **separa de la boca** (queda flotando un poco arriba) y se apaga.
- **La llave** cambia el tamaño: con poco gas la flama es chiquita (de la misma forma); la palanca no da gas en sus primeros
  grados y solo se ve cruzada cerrada (en 0).
- **Arreglo (`flama.js`, nuevo):** la flama es un plano que mira a la cámara con un shader transparente (`depthWrite` en
  falso): manto azul con orilla, lengua amarilla que sube con el aire, cono interior con filo, ruido para la orilla y un
  parpadeo que baja con el aire. Todo depende de una sola mezcla continua (`smoothstep` del aire); la llave escala alto y
  ancho; «sopla» la despega de la boca. La usan la flama del mechero, la calada (en la esprea) y la del cerillo.
  Las flamas del GLB quedan ocultas. Sonido: el soplido baja y el **rugido** (ruido filtrado, `kit/sonido.js`) sube con el aire.

### Parte 3 · realismo ronda 2 (cómo lo hace una persona real)
- **Sal o arena de más:** con la cuchara se recoge la sobra del papel y se regresa al frasco. Nunca «toca para quitar».
- **Agua de más:** se lleva la probeta a la tarja y se inclina hasta que baja a 50 mL.
- **Inclinar y verter:** se inclina igual desde cualquier lado; volcar la cuchara de golpe sí se puede, pero se tira de más
  y cuenta como error.
- **Piseta (paso 6):** se apunta sobre la boca y se **aprieta**; si te quedas quieto, la mano te enseña a apretar.
- **Llave:** cuarto de vuelta; los primeros 8° no dejan pasar gas (verificar) y al soltarla ahí cae a 0.

### Parte 3 · qué quedó
- **Sal o arena de más:** el toque al papel solo dice cómo. La cuchara sale vacía del frasco y va al papel; al ladearla
  recoge lo que sobra (≤ 0.4 g) y, al volver, avisa «Regresaste X g». «Controles alternativos» regresa una pizca.
- **Agua de más:** el toque solo dice cómo. Con más de 50.5 mL, la probeta va a la tarja (no al vaso); ladeada, tira el
  agua poco a poco (de golpe, hasta 8 mL) y avisa al llegar a 50.
- **Cualquier ángulo:** la probeta y los vasos se inclinan hacia cualquier lado (`SENTIDOS` = 0). La cuchara de golpe
  sí vacía, tira el 15 % fuera y cuenta el error nuevo `cuchara_de_golpe`.
- **Llave:** sin gas los primeros 8° (`LLAVE_0`, verificar); flama = 0.12 + 0.88 × gas (a 20°, 39 px contra 148 abierta);
  al soltar la palanca bajo 8° cae a 0. En mechero, separación y los dos JSON del mechero (`gas` la calcula la página).
- **Paso 6 (piseta):** quieta sobre la boca 0.7 s, la mano aprieta y afloja y el aviso dice «Ahora apriétala…». Si se
  suelta ahí, la piseta se queda 6 s y la mano enseña el gesto una vez.
- **Arranque (pedido de A):** la mesa se arma en dos etapas. Mechero, tripié, cápsula y pinzas (225 KB) se piden
  **después** del «listo», en cuanto la mesa ya se puede usar (no se usan hasta el paso 10). Antes del «listo» bajan
  ≈ 200 KB de GLB. Quité sus 4 precargas del index (`revisar-precargas` avisará de esos .glb: es a propósito).
- **Medido** (`medir-arranque`, ligera, 3G): arranque 6.5 → **5.8 s** (tope 5: aún fuera), GLB antes del «listo» 377 → **196 KB**
  (dentro). Lo que falta es red: el JS armado (256 KB) acaba de llegar a los 4.9 s, junto con la portada y los 6 GLB. Para
  bajar de 5 s: diferir también embudo y soporte (56 KB) o partir el JS. Queda para la siguiente ronda.
- **Pruebas:** separación completa 94/94 (con `ronda2` 11/11); mechero `llave` 5/5 y `errores` ok; termómetro 96/96 con la flama y la llave nuevas.
- **Pendiente:** el cerillo de la **separación** todavía usa el raspado viejo (`crearRaspar`: un jalón rápido sobre la
  caja). Hay que pasarle el de la Parte 1 (tomar el cerillo y pasar la cabeza por la lija).

## Encargo (16 dic) · Manos con técnica segura y dos prácticas nuevas del mechero (prueba de la estructura)
(`docs/arquitectura.md` no está en main: se leyó de `demo/microscopio`.)

### Parte 0 · Diseño antes de programar
Las dos prácticas viven en la página del mechero (`interactivos/mechero/`), en un módulo nuevo `practicas.js`; se eligen
en la barra («Práctica»). Empiezan con el mechero ya encendido y preparado (encender ya es la práctica 1 y su Guíame);
así cada Guíame pide solo lo nuevo. Datos con fuente al final de esta sección; lo que no se leyó dice «verificar».

**Práctica 2 · Combustión completa e incompleta**
- **Pregunta que solo se responde haciéndola:** ¿por qué la flama amarilla ensucia lo que toca y la azul no? Al poner la
  misma cápsula fría en las dos flamas, el hollín (carbono) solo aparece con la amarilla: al gas le faltó oxígeno.
- **SEP:** qui-10 «Las reacciones químicas…» (Química 3.°, p. 71), proceso 1 (reconoce reacciones por sus manifestaciones:
  color de flama y hollín) y proceso 3 (energía: la combustión completa desprende más calor). Apoyo de nivel prepa
  (`niveles.prepa`: combustión completa e incompleta).
- **Guíame (un paso, una acción):** 1 Lleva las pinzas al borde de la cápsula (se cierran sobre él) · 2 Pon la cápsula en
  la flama azul y cuenta hasta cinco · 3 Déjala en el azulejo y mírala · 4 Cierra el collarín: flama amarilla · 5 Toma otra
  vez la cápsula con las pinzas · 6 Ponla en la flama amarilla unos segundos · 7 Déjala en el azulejo y mírala · 8 ¿Por qué
  la amarilla dejó hollín? (respuesta en la tarjeta) · 9 Espera a que la cápsula se enfríe · 10 Limpia el hollín: frota el
  papel sobre la cápsula · 11 Apaga: cierra la llave.
- **La persona real:**
  - *Tomar la cápsula con pinzas:* mano derecha, las pinzas de crisol tomadas por los mangos como tijeras (pulgar en un
    brazo, índice y medio en el otro), llega **por un costado** al borde de la cápsula, abre un poco y cierra las puntas
    estriadas sobre el borde. Mira las puntas. Si toma la cápsula con los dedos cuando está caliente: se quema.
  - *Ponerla en la flama:* la levanta despacio con las pinzas horizontales y el brazo de lado; la cápsula entra por
    arriba de la flama, el brazo y la mano quedan fuera de la columna de aire caliente, nunca encima. La sostiene quieta
    unos segundos (5–10 s) mirando el fondo. Si suelta las pinzas sobre la flama: la cápsula cae sobre el mechero.
  - *Dejarla en el azulejo:* la baja con las pinzas sobre el azulejo blanco (no sobre la mesa ni el papel) y abre.
  - *Limpiar:* espera a que se enfríe (porcelana caliente quema aunque no se vea roja); toma la cápsula fría con la
    izquierda y frota el hollín con un papel doblado, de ida y vuelta, con presión (3–6 pasadas), mirando el fondo.
    Si frota caliente: se quema. Un toque no limpia.
- **Errores y lo que se ve:** soltar sobre la flama → la cápsula cae, se despostilla y suena; frotar caliente → la mano
  roja y el aviso de quemadura; tomar la cápsula caliente con los dedos → lo mismo; mano o pinzas por encima de la flama →
  la mano rodea, se pone roja y el aviso dice por qué.
- **Objetos nuevos:** pinzas para crisol (ya existen: Eisco CH0729B, `modelos/pinzas/`), cápsula de porcelana (ya existe:
  Eisco CH0071C, `modelos/capsula/`), azulejo blanco (el de la separación) y una toalla de papel interdoblada (código,
  como el alambre; verificar medidas).
- **Datos:** hollín = carbono de la combustión incompleta (fuente al final); tiempo para que se vea: **verificar** (aquí
  crece hasta negro en ≈ 6 s de flama amarilla, ilustrativo); temperatura a la que se puede tocar: 45 °C (el mismo
  límite que la separación, verificar); enfriado de la porcelana: curva ilustrativa (verificar).

**Práctica 3 · Calentar un tubo de ensayo**
- **Pregunta:** ¿por qué el agua brinca fuera del tubo si calientas solo el fondo y sin mover, y cómo se evita? Solo se
  ve calentando: quieto, el fondo se sobrecalienta y forma una burbuja grande que avienta el líquido; moviéndolo, el calor
  se reparte y hierve tranquilo.
- **SEP:** qui-10, proceso 3 (el agua absorbe la energía de la combustión y cambia de estado; manejo seguro del calor).
- **Guíame:** 1 Toma el tubo con la pinza de madera: llévala al tubo, cerca de la boca · 2 Sácalo de la gradilla: súbelo ·
  3 Inclínalo: lleva el fondo hacia la flama hasta unos 45°, con la boca hacia la pared · 4 Lleva el fondo del tubo a la
  flama · 5 Muévelo de lado a lado en la flama hasta que hierva · 6 Regrésalo a la gradilla · 7 Apaga: cierra la llave.
- **La persona real:**
  - *Tomar con la pinza:* mano derecha aprieta los mangos de la pinza de madera (se abre la boca), la pone en el tubo a
    unos 2–3 cm de la boca y suelta: el resorte la cierra. La pinza queda de lado, el mango apuntando hacia uno.
  - *Inclinar:* con la muñeca, el tubo queda a unos 45°; la boca apunta a la pared o a donde no hay nadie, **nunca a sí
    mismo ni a un compañero**. Mira la boca y el líquido.
  - *Calentar:* el fondo (la parte con líquido) entra a la flama azul, por arriba del cono; la mano queda lejos y de lado
    (la pinza mide ≈ 18 cm, verificar). Mueve el tubo de lado a lado sin parar (y agita un poco). Nunca lo deja quieto con
    la flama en un solo punto.
  - *Si lo hace mal:* quieto en el fondo → a los pocos segundos de estar caliente, el agua **brinca** y salpica por la
    boca (error y peligro: la mano roja); con la boca hacia la cámara (una persona) → aviso de peligro y mano roja; casi
    vertical → el aviso pide inclinarlo.
- **Errores:** `tubo_quieto` (salpica), `boca_hacia_alguien`, `tubo_sin_inclinar` (aviso), `mano_sobre_flama` (Parte 1).
- **Objetos nuevos (modelo Blender nuevo `modelos/tubo-ensayo/`):** tubo de ensayo de borosilicato con borde (verificar
  modelo y medidas), pinza de madera para tubo con resorte de alambre (verificar modelo y medidas), gradilla de madera
  (verificar). Fotos de referencia: abajo, cuando se leyeron.
- **Datos:** ángulo ≈ 45°, boca lejos de personas, mover de lado a lado, llenar a lo más 1/3: fuente al final. El agua
  del tubo: 1/3 de su capacidad. Ritmo de calentamiento y momento del brinco: ilustrativos (verificar).

**Parte 1 · Manos con técnica segura (el mechero)**
- *El alambre:* la mano derecha toma **la nuez de la pinza del soporte** (en la varilla, a 12 cm de la flama) con
  pulgar e índice, **de lado**, y la baja despacio por la varilla; nunca toma el alambre ni la pinza encima de la flama.
  Tocar el alambre encima de la flama → la mano roja y el aviso «se mueve desde la pinza del soporte».
- *El cerillo:* se acerca a la boca **desde un costado**, horizontal, con la mano fuera de la columna de la flama; la
  muñeca queda abajo y afuera.
- *Ningún agarre por encima de la flama:* la mano se orienta desde un lado (la muñeca hacia afuera de la flama, del lado
  del alumno). Si el dedo del alumno pasa por encima de la flama encendida, la mano y lo que lleva **rodean** la columna
  caliente (se quedan en su orilla), la mano se pone **roja** y el aviso dice por qué («arriba de la flama sube aire a
  cientos de grados»). Columna caliente: radio 3.5 cm y hasta 20 cm sobre la boca (verificar).
- *Mano roja:* cualquier peligro (quemadura, salpicadura, boca hacia alguien, mano sobre la flama) la pinta de rojo
  1.5 s con el aviso que explica por qué.

### Fuentes de la Parte 0 (leídas por un agente; las citas, en `modelos/tubo-ensayo/datos.json`)
- **Hollín y cápsula:** xaktly, https://xaktly.com/LabBurner.html: «holding a clean white ceramic evaporating dish or
  crucible over the top of the flame (in the yellow area)… Black soot will accumulate on the white surface»; «Soot like
  that can be burned back off by holding the ceramic in a well-adjusted (hot) flame». Flinn DC10512 (combustión
  incompleta → carbono). Esperar a que enfríe: Flinn SN030.
- **Tubo:** UW–Madison (boca lejos de personas, mover el tubo), Flinn SN030, Manitoba Appendix F (el brinco: «large bubbles
  of steam erupting violently»), Wikipedia «Test tube holder» (la pinza a ≈ 3 cm de la boca), Kimble 65042-16150
  (16 × 150 mm, 24 mL), Eisco CH0726A (pinza de madera 7.5", tubos de 11–19 mm). Fotos de referencia: CC0 de Commons.
- **Verificar (sin fuente):** tiempo del hollín (xaktly dice ≈ 1 min, paráfrasis; aquí 6 s), limpiar con papel, el 45°
  (solo en resúmenes), llenar a 1/3, ritmo de calentamiento (aquí ≈ 7 °C/s), momento del brinco, 45 °C para tocar,
  columna caliente (3.5 cm de radio y 20 cm de alto), medidas de la pinza, el borde del tubo y la gradilla.

### Qué quedó (16 dic)
- **Parte 1:** la mano toma el alambre por la nuez del soporte, de lado (`orientarDesde` en `manos.js`); el cerillo llega
  de costado y la mano rodea la columna caliente (`rodear` en `quemador.js` y `mechero.js`); tomar el alambre encima de
  la flama → mano roja (`MANO.peligro`), aviso con el porqué y error `mano_sobre_flama`.
- **Partes 2 y 3** (`interactivos/mechero/practicas.js`, «Práctica» en la barra; modelos y sonidos se piden al elegirla):
  todo con gestos; un toque solo dice cómo. Pinzas por el mango → las puntas al borde → se cierran y, sin soltar, se lleva
  la cápsula; azul = limpia (6 s quema el hollín), amarilla = el hollín crece y se ve en la pared de afuera; soltar sobre
  la flama = cae. Papel: frotar de ida y vuelta (`kit/gestos.js` → `crearFrotar`, el kit cuenta las pasadas). Tubo: la
  pinza se cierra cerca de la boca y el mismo arrastre lo saca; el dedo lleva el fondo a un lado (inclinar); quieto en la
  flama → brinca y salpica; con vaivén → hierve; la boca hacia quien mira (al rodearlo con la vista) → aviso y mano roja.
- **Guíame** de cada práctica con su demostración de la mano en cada gesto nuevo; completo con toques reales a 360, 390 y
  412 @3 (`SOLO=guia2`). Pruebas: `seguro`, `combustion`, `tubo`, `practicas` en `captura-mechero.mjs`.
- **Arranque:** 4.3 s (ligera), 4.5 s (media y alta), +13 KB; los modelos nuevos no cargan al abrir.

### Causas encontradas (cada una con su prueba)
- El contorno se recorría a sí mismo (agregaba hijos mientras recorría): pila desbordada al elegir la práctica.
- Variables que no existían: `condicion.js` lee un nombre que falta como texto (verdadero) y los 5 errores nuevos se
  contaban solos al elegir la práctica → el estado de las prácticas va en la página desde el inicio (prueba «elegirla no
  cuenta ningún error»).
- Las pinzas y la pinza de madera saltaban bajo el dedo (las puntas al dedo): ahora se toman por el mango.
- Lo que se lleva a la flama iba en el plano de frente a la cámara: en pantalla «en la flama», en 3D adelante o atrás.
  Ahora va en el plano vertical de la flama y su lugar (azulejo o gradilla).
- La cámara se reencuadraba al cambiar de paso con algo en la mano: el tubo salía de la flama. Con el dedo puesto la cámara
  no se mueve; la demostración del paso espera a que suelte (antes se perdía).
- Inclinar con una esfera: visto desde arriba, «derecho» quedaba del lado de atrás y no se podía enderezar. Ahora se
  inclina en el plano de frente (la boca a un lado); la boca hacia la persona sale al rodear el tubo con la vista.
- El hollín no se veía (debajo) y salía en rayas (perfil con la pared de adentro): envolvente de afuera, 3 % más ancha.
- Suite completa: el Guíame de «encender» contaba `mano_sobre_flama` (la prueba tomaba el alambre junto a la flama y la mano
  del cerillo pasaba sobre la boca con el gas abierto y sin flama). La columna caliente empieza 1 cm arriba de la boca y la
  mano solo se pone roja con un gesto en curso; las pruebas toman el alambre por la nuez (prueba: `guia` cuenta el error por paso).
- La suite completa pasa de 25 min: la corro en dos mitades (`SOLO=…`); el tope global se ajusta con `TOPE_MS`.
- Con la máquina cargada, la prueba del hollín fallaba: acercar la cápsula tardaba y la espera fija lo llenaba antes de medir. Ahora mide al llegar y 1 s después.

### Hoja lado a lado (§15): `modelos/tubo-ensayo/capturas/lado-a-lado.webp` — mi calificación 4 · 3 · 4
- Coinciden: la pinza de madera tipo pinza de ropa con resorte de alambre, tomada a ≈ 3 cm de la boca; el tubo de 16 ×
  150 mm; la postura (tubo inclinado, la boca a un lado, nunca hacia una persona) es la de la foto «bien».
- Diferencias: en la portada el vidrio sale gris azulado y casi opaco (en la página sí es transparente); la gradilla no
  sale en las fotos (diseño de gradilla de madera de 6 huecos, verificar).

### Decisiones tomadas sin preguntar
- Las prácticas 2 y 3 empiezan con el mechero prendido y preparado (encender es la práctica 1).
- Mangos hacia la derecha del alumno (hacia la cámara se veían cortos y la mano tapaba la cápsula y el tubo).
- Papel, azulejo y vaivén hechos en código; el tubo, la pinza y la gradilla en Blender (`modelos/tubo-ensayo/`).
- Ritmos ilustrativos (hollín 6 s, agua ≈ 7 °C/s) para que la práctica quepa en un minuto; quedan en «verificar».
- Sonidos: declarados con respaldo; Gato elige entre los 3 candidatos de la sala (ninguno entra sin oírlo).

## Encargo (17 dic) · Paso de las pinzas y «física visible»

### Parte 1 · cómo toma una persona real las pinzas para crisol (regla de gestos)
- **Qué mira:** los aros de los mangos (las pinzas Eisco tienen un aro en cada mango); la cápsula está en el azulejo.
- **Mano y dedos:** la derecha mete el pulgar en un aro y el índice o el medio en el otro, como unas tijeras. La
  izquierda no hace nada (o detiene el azulejo).
- **Movimiento:** separa los aros (las puntas se abren unos 3 cm), lleva las puntas al borde de la cápsula, por el lado
  más cercano a ella, a la altura del borde. Junta los aros: las puntas muerden el borde. Sin soltar, levanta despacio
  (la cápsula pesa unos 40 g y se ladea si se toma muy cerca de la punta).
- **Velocidad y fuerza:** lenta al acercar (1–2 s), firme al cerrar; si aprieta poco, la cápsula resbala.
- **Si lo hace mal:** toma la cápsula con los dedos (si está caliente, quema); cierra las pinzas lejos del borde y no la
  agarra; abre los aros sobre la flama y la cápsula cae.
- **En la pieza:** la flecha apunta al aro (lo que se agarra), no al hueco entre los brazos. La mano holograma lo enseña
  una vez: llega a los aros, las pinzas se abren y viajan con ella hasta el borde, se cierran. El texto nombra lo que se
  ve: «toma las pinzas por los aros». Lo mismo en cada paso nuevo: la flecha va a lo que la mano agarra (aros de las pinzas,
  mango de la pinza de madera, fondo del tubo para inclinarlo) y el texto nombra esa parte.

### Parte 1 · qué quedó y causas encontradas (cada una con su prueba)
- La flecha va a lo que la mano agarra: el aro de las pinzas (antes al centro de toda la pieza, que es el hueco entre los
  brazos), el mango de la pinza de madera y la mitad de abajo del tubo para inclinarlo (`PR.flecha`; prueba: en cada paso
  del Guíame la punta de la flecha queda a < 45 px del ancla).
- La demostración mueve lo que la mano lleva: las pinzas se abren, viajan con la mano hasta el borde y se cierran; en los
  demás pasos viajan la cápsula o el tubo; al terminar (o si el dedo la corta) todo regresa y el estado no cambia.
- Los textos nombran la parte: «toma las pinzas por los aros», «por el mango de la pinza».
- **Causa (nueva, salió al tomarlas por el aro):** con las puntas en el borde, los aros quedaban fuera de la pantalla y un
  dedo real no puede salirse. «Ver todo» encuadraba las piezas donde están, no donde quedan al usarlas. Ahora la práctica da
  marcas fijas (reposo y uso de aros, mango, fondo inclinado, orillas de azulejo, papel y gradilla) y lo que se mueve ya no
  decide el encuadre. Prueba: «el dedo nunca tiene que salir de la pantalla» en todo el Guíame.
- **Causa:** «Ver todo» se recalculaba con las pinzas movidas por la demostración y la cámara viajaba justo cuando el dedo
  bajaba (el arrastre nunca llegaba al borde). Se arregla con lo mismo (las marcas fijas).
- **Causa (prueba):** la punta de las pinzas se medía 6 mm arriba; en una vista baja eso la corría 3 cm en profundidad.

### Parte 2 · física visible: cómo se ve cada fenómeno real (fuentes abiertas por un agente)
- **Metal al rojo** (Wikipedia «Red heat», escala Chapman y Stirling; «Draper point»): nada abajo de ≈ 525 °C; rojo
  apagado ≈ 600–700, rojo oscuro 700–815, cereza 815–980, naranja 980–1090, amarillo 1090–1260, blanco > 1300.
  Flinn: el asa de nicromo se calienta «al rojo cereza» en la flama azul. Al sacarlo, el alambre delgado deja de brillar
  en pocos segundos (verificar: 1–3 s). Las puntas de las pinzas de acero junto a la cápsula en la flama: rojo apagado
  solo si pasan de 525 °C (verificar).
- **Aire que tiembla** (Wikipedia «Heat haze», «Schlieren»): una distorsión que ondula sobre la flama y lo caliente; basta
  ≈ 10 °C de diferencia; la pluma sube lisa y luego se rompe. Altura y cómo se apaga al enfriarse: verificar (la pongo
  proporcional a la temperatura, de 2 a 4 veces el alto de lo caliente).
- **Agua en el tubo** (Wikipedia «Nucleate boiling»): primero burbujitas de aire pegadas a la pared y al fondo (verificar:
  desde ≈ 45 °C), crecen y se sueltan; cerca de 100 °C, burbujas de vapor que revientan al subir (el zumbido); luego
  hierve. El vapor sale por la boca; la parte de arriba del vidrio, más fría, se empaña con gotitas (verificar).
- **Cerillo** (U. de Bristol «The chemistry of matches»; Wikipedia «Match»): al raspar, chispa y destello; la cabeza
  humea; la llama baja por el palito, que se ennegrece desde la cabeza y se consume; arde 10–15 s; al apagarse sale un
  hilo de humo gris (verificar).
- **Flama amarilla** (xaktly «Lab burner»; Wikipedia «Luminous flame»): brilla por hollín al rojo; deja hollín en lo que
  toca (el plato blanco queda negro en ≈ 1 min) y la azul lo quema. Humo oscuro que sube: verificar (lo pongo solo con
  algo frío metido en la amarilla, donde el hollín no alcanza a quemarse).
- **Porcelana**: brilla solo arriba de 525 °C (verificar que llegue); «parece fría y sigue peligrosa» (proveedores).
- No hallé fotos o videos libres concretos de cada fenómeno: la descripción sale de las fuentes de texto (pendiente para
  la hoja lado a lado).

### Parte 2 · cómo lo hago (todo sale de la temperatura de cada objeto)
- Cada objeto guarda su temperatura (alambre `sonda_c`, cápsula `capsula_c`, puntas `pinzas_c`, agua `tubo_c`, vaho
  `tubo_vaho`, cerillo `cerillo_quemado`) y se enfría con la ley de Newton. El color al rojo, el temblor, el humo, el
  vapor y las burbujas se leen de ahí cada cuadro; no hay animaciones sueltas.
- Temblor del aire: con algo caliente, la escena se pinta en una textura, se pasa a la pantalla y se vuelve a pintar solo
  encima de lo caliente con un corrimiento ondulado. En calidad ligera no se pinta; las partículas bajan a la mitad.

### Parte 2 · qué quedó y causas encontradas (cada una con su prueba, grupo `fisica`)
- Alambre al rojo con su color de temperatura (cereza en la flama azul); afuera deja de brillar en ≈ 1–2 s y el aire deja de
  temblar ya frío (< 120 °C). Flama: tiembla más la azul que la amarilla; apagada, nada. La amarilla echa humo oscuro, la azul no.
- Cerillo: chispas al raspar, humo mientras arde, la madera se ennegrece desde la cabeza; al apagarse, un hilo de humo que se va.
- Pinzas: las puntas se ponen al rojo con la cápsula en la flama; afuera se enfrían (brillo y temblor bajan). Tubo: a 60 °C
  burbujitas pegadas sin vapor; cerca de hervir suben burbujas, sale vapor y el vidrio de arriba se empaña; frío, se seca.
- **Causa 1 · el hilo de humo nunca se acababa**: al apagarse, el disparo «estaba prendido y ya no» se repetía cada cuadro
  porque el estado anterior no se actualizaba durante el hilo. Ahora se guarda dónde se apagó y el estado avanza siempre.
- **Causa 2 · la funda negra del cerillo era una placa de 3 cm**: la caja que mide el palito incluía la esfera invisible de
  toque (2.4 cm de radio). Ahora solo mide la madera visible.
- **Causa 3 · la captura de la flama amarilla salía en blanco**: copiar la pantalla para el temblor
  (`copyFramebufferToTexture`) hacía que Chrome a veces presentara el lienzo vacío (la primera captura tras una espera; con
  `readPixels` o en ligera no pasaba). Ahora la escena se pinta en una textura propia. Para que salga idéntica (lo traslúcido
  se mezcla en sRGB como en la pantalla) el destino se marca `isXRRenderTarget` con RGBA8: en three r17x eso solo cambia el
  espacio de color de salida. Prueba: 81 puntos iguales a `renderer.render` (diferencia 0) y la primera captura trae la escena.
- Puntas de las pinzas (decisión, verificar): solo con el calor del borde (≈ 560 °C) apenas llegaban a 525 °C y no se
  veían. Son delgadas y quedan en el gas de la flama que rodea la cápsula: van al 85 % del calor que recibe el fondo.
- Pruebas que estaban mal: leían el vapor después del paso a 97 °C, y esperaban el brillo del alambre más de lo que dura.
- Capturas: `docs/pulido/fisica/` (alambre-al-rojo, flama-amarilla-humo, cerillo-humo-y-madera-quemada,
  pinzas-puntas-al-rojo, tubo-vapor-y-vidrio-empanado).
- Falta: «tocarlo antes quema» de las puntas (la cápsula, el alambre y el tubo ya lo tienen), temblor sobre el cañón del
  mechero, sonidos nuevos (siguen los de antes) y fotos o videos de referencia libres.

## Encargo (18 dic) · mechero: errores de la prueba de Gato

**Gestos reales, antes de programar (lección 14):**
- **Pinzas de crisol.** Se toman como tijeras: el pulgar entra en un aro y el dedo medio (con el anular junto) en el otro;
  el índice va estirado sobre el brazo, cerca del perno, y guía la punta. La palma queda hacia abajo y los dedos apuntan a
  las puntas. Se abren y cierran separando pulgar y medio. Se mira la punta, no la mano. Mal hecho (tomarlas por los
  brazos, cerca del perno): no cierran con fuerza y la cápsula se resbala.
- **Pinza de madera del tubo.** El tubo va en la quijada, cerca de la boca (el cuello). La mano toma el extremo del mango
  con el puño cerrado, el pulgar hacia el tubo y el dorso arriba; la muñeca gira para inclinar el tubo. Mal hecho (apretar
  junto al resorte): la quijada se abre y el tubo se cae.
- **Cerillo.** Va atravesado entre las yemas del pulgar, el índice y el medio, tomado por la cola; la cabeza queda libre y
  lejos de los dedos. La muñeca queda del lado de afuera de la flama. Mal hecho (tomarlo cerca de la cabeza): quema.
- **Mano junto a la flama.** El aire sube a cientos de grados encima de la boca; a un lado de la boca no quema (por ahí
  se acerca el cerillo). La mano real se retira sola al sentir el calor: en la pieza se pone roja mientras esté ahí.

**Qué quedó y causas encontradas:**
1. **«Cannot read properties of undefined (reading 'userData')».** Causa: `elegir("combustion")` pide la cápsula y las
   pinzas a la vez; en cuanto llegaba la cápsula ya estaba en `raices` y el ciclo (`paso`, `colocar`) usaba
   `raices.pinzas.userData` sin tener las pinzas. En el cel casi siempre llegaban juntas; en la PC de Gato, no.
   Reproducido retrasando 1.5 s `pinzas.glb` (grupo `carrera`: 4 fallas antes del arreglo). Arreglo de raíz: los modelos
   de una práctica se publican juntos, cuando ya llegaron todos (`traidos` → `raices`).
   Los tres Guíame (mechero, combustión y tubo) ahora se recorren completos también en PC (1552 × 762, con ratón):
   `TAMANOS` en la suite.
   **Segundo error de PC, encontrado por esa prueba:** en Guíame de las prácticas la cámara no paraba. Con la tarjeta arriba a
   la izquierda, «Ver todo» pedía una mira debajo de la mesa; `kit/camara.js` no deja que la mira salga de la caja de la
   pieza y la regresaba; el reajuste la volvía a pedir cada 0.6 s. El clic que caía en el viaje no agarraba las pinzas.
   Arreglo: `alcanzable()` recorre la pose entera (cámara y mira) para que la mira quede dentro de esa caja.
   Además, con ratón no se atinaba al hueco de los aros ni al de la pinza de madera: zonas de toque invisibles en ambos.
   De paso: al cambiar de práctica se quedaban en la mesa el tubo y la pinza de madera de la anterior (ya se quitan).
2. **Peligro en rojo.** Un solo lugar: `decidirPeligro()` en `mechero.js`, cada cuadro. Mide a cuánto está lo que la
   mano tiene cerca (`aireEn`, lo caliente de la práctica con `PR.calorCerca`, y lo que la alcanzó de golpe con
   `foco()`) o la punta de lo que lleva (`PR.herramienta`), y la tabla `PELIGROSO` dice desde cuántos grados es
   peligroso (mano 49 °C con aviso desde 44 °C —Gato, 16 dic: `docs/referencias/calor.md`, que sube A—; pinza de madera
   250 °C y papel 230 °C: **verificar**). Nadie más llama a
   `MANO.peligro()`. Antes, junto a la flama el rojo duraba 1.5 s y se renovaba cada 2.5 s: a ratos se apagaba.
   Segunda causa (la prueba la sacó): con el dedo quieto en el alambre sobre la flama, un cuadro lento vencía el reloj del
   rojo y la mano se deshacía con el dedo todavía ahí. Ahora la mano se queda —y roja— mientras el dedo siga donde quema
   y se va al soltar. Prueba (grupo `seguro`): 20 de 20 muestras rojas en 3 s; al soltar, ni roja ni visible.
   Con la flama prendida la mano solo llega junto a ella por el alambre: el cerillo ya se guardó y los aros de las pinzas
   quedan 10 cm hacia el alumno (ahí el aire no quema y la mano no se pone roja: correcto).
3. **Aire caliente.** El corrimiento bajó de 2.5 a 1.1 px (en un cel de 900 px de alto) y lo que se sostiene (tubo, pinza
   de madera, cápsula, pinzas, cerillo, alambre) no se deforma: su silueta se pinta aparte (`TEMBLOR.firme`, capa 1, a
   media resolución) y el temblor no corre sus pixeles ni trae pixeles suyos a los de junto.
4. **Una postura por objeto.** `mano.py`: posturas `aros`, `mango` y `cerillo` (mano 1 con shape keys y mano 2 con
   huesos), cada una con su punto de agarre y su eje (`cv_<pose>_eje`). `manos.js`: `orientarEje` acomoda la mano a la
   pieza (no a la cámara). El punto de agarre de las pinzas pasó del hueco entre los brazos al punto medio de los aros.
5. **Celular.** La franja libre de la escena ahora descuenta el texto de ayuda y la fila de botones de abajo
   (`franjaLibre`): «Ver todo» acomoda el mechero y la caja de cerillos en lo que queda.
6. **Agarre del kit.** El carril A no lo ha subido a main (15 dic, 21:30): queda pendiente; ver «Pedidos».

## Encargo (16 dic) · Balanza y separación al nivel del mechero

### Parte 2 · balanza de triple brazo con técnica real (camino A; la de dos platillos con pesas queda como instrumento aparte)

- **Cero y platillo limpio:** el platillo vacío se limpia frotando con el paño (`crearFrotar` del kit, 3 pasadas de ida y
  vuelta; el paño sigue al dedo y la mancha se desvanece). Un toque ya no limpia: avisa que se frota. Alternativo: «Pasar
  el paño» en «Controles alternativos».
- **De la pesa grande a la chica:** al soltar una pesa chica (arriba de cero) sin que las grandes estén en su muesca se
  cuenta el error `orden_pesas`. La flecha del Guíame ya señalaba la que sigue.
- **Ojos a la altura del fiel:** variable `a_la_altura` (cámara a 15° o menos de la altura del fiel y de frente, o la
  lectura de cerca). Paso nuevo «altura» en el Guíame (arrastrar hacia arriba en un espacio vacío); responder viendo desde
  arriba no se acepta y cuenta `paralaje`. 15° es criterio mío: verificar.
- **No recargarse:** un dedo quieto 0.7 s sobre la mesa junto a la balanza hace brincar el fiel y no lo deja parar
  (`recargarse`); al quitarlo se detiene.
- **Nada caliente:** el crisol tiene temperatura (`crisol_c`, 600 °C de ejemplo: verificar) y se enfría solo desde que
  se toca o se pone. Usa `CALOR` y `TIBIO` de `mechero/quemador.js`: desde 49 °C no se deja tomar (mano roja,
  `tocar_caliente`), de 44 a 49 °C avisa, y abajo de 44 °C ya no mueve el fiel. Física visible: el fondo al rojo arriba
  de 525 °C y el aire que tiembla encima (`crearTemblor` de `mechero/fisica.js`; en calidad ligera no se pinta).
- **Manos holograma** (`interactivos/manos/`): una postura por objeto con las poses que ya existen (pesas, monedas,
  vidrio y crisol se pellizcan; el tornillo se gira; piedra y botella a mano llena; el paño con la palma; la base con las
  dos manos). En cada paso del Guíame la mano hace sola el gesto una vez. Interruptor y estilo en «Controles alternativos».
- **Prácticas** (`practicas` en balanza.json, selector arriba): «Pesar un sólido» (la de siempre, 16 pasos), «Pesar un
  polvo» (por diferencia con el vidrio de reloj, 10 pasos) y «Pesar algo que estuvo al fuego» (8 pasos). Retos nuevos:
  «el crisol» (secundaria) y «pesar sal» (prepa); 3 preguntas nuevas.
- **Causas encontradas con las capturas:** la botella de 1 L, al frente, tapaba el fiel visto a su altura → su lugar pasó
  atrás a la derecha (`muestras.js`). El aviso «todavía caliente» lo pisaba el de «llévala con el dedo» → se queda el
  primero. La prueba «bajarla de golpe» dependía de la velocidad de la máquina → ahora manda la hora del dedo.
- **Suite:** `captura-balanza.mjs` 231 ok, 0 fallas; grupo nuevo `tecnica` en 360, 390, 412 y PC; Guíame en 360/390/412.
- **Página de prueba:** `plantilla/interactivos/balanza/prueba-gato.html`.
- **Sin verificar:** nada probado con un dedo real en un celular; el panel «Controles alternativos» de la lectura de
  cerca se ve cortado a la derecha en la captura de 412 px (no revisé si ya pasaba antes).

### Parte 3 · separación: el cerillo del mechero y manos en decantar, filtrar y evaporar

- **Una sola copia del raspado:** `interactivos/mechero/cerillo.js` (`crearCerillo`) lleva sacar el cerillo de la caja,
  rasparlo en la lija (velocidad, chispas, trazos), las dos manos y sus demostraciones. Lo usan `mechero.js` (que bajó
  de 1518 a 1336 líneas, sin cambio de comportamiento) y `separacion.js` (se quitó su raspado simple, `crearRaspar`).
- **Separación, Guíame de 44 a 45 pasos:** paso nuevo «Saca un cerillo» antes de «Ráspalo en la lija»; variable
  `cerillo_afuera`; vista «raspar» (la cámara se acerca a la caja; la izquierda la sostiene). Despacio o fuera de la lija
  no prende; con el jalón rápido sí. Alternativo: «Raspar un cerillo».
- **Postura por objeto** (`posturaDe`): vasos, probeta, anillo y cápsula a mano llena; cuchara, papel, pesas, agitador,
  papel filtro y tela pellizcados; llave y collarín girando; pinzas por los aros. Tomar la cápsula caliente con el dedo:
  mano roja (mismo `CALOR` de `quemador.js`).
- **La mano enseña el gesto** una vez en cada paso del Guíame (`demoDelPaso`, `demoPieza`); la piseta conserva la suya.
- **Causas encontradas:** al reducir lo que `mechero.js` toma del módulo dejé fuera `qCerillo` (dos usos de la mano):
  `node --check` y el armado no lo ven; lo encontró la suite del mechero («qCerillo is not defined» en el paso «sacar»).
  Dos pruebas de `captura-gestos.mjs` estaban viejas: la cuchara de golpe deja 3.4 g en el papel (15 % se tira, ronda 2)
  y un toque a la caja ahora pide sacar el cerillo.
- **Semáforo (error mío):** la marca de `turno.mjs` debe coincidir con el proceso propio (`captura-separacion`). Con
  otra marca el semáforo ve mi suite como «otro carril» y la mata a los 8 s: perdí dos esperas así (12:10 y 14:07).
- **Suite:** `captura-separacion.mjs` 113 ok, 0 fallas (85 sin el Guíame + Guíame de 45 pasos a 360, 390 y 412);
  `captura-gestos.mjs` 46 ok y las 2 viejas corregidas (su grupo repetido: 10 ok); `captura-mechero.mjs` completa tras
  el módulo: 342 ok, 0 fallas, en tres tandas. Cada tanda con su turno, la más larga de 19 min.
- **Página de prueba:** `plantilla/interactivos/separacion/prueba-gato.html`.
- **Sin verificar:** nada probado con un dedo real en un celular.

### Pendientes que anotó A (mono y fallas previas, 16 dic) · qué quedó

- **5 · Dinamómetro a 360 px, paso «Comparar» (razon):** la tarjeta bajaba a 417 px (mitad en 400) y la etiqueta «Cada
  kilogramo pesa» salía cortada. En `dinamometro.css` (solo ≤ 374 px): el campo usa el ancho bajo los botones − y ×, y
  se aprietan los huecos de la tarjeta. Grupo `tarjetas`: 4 de 4. No cambié el texto.
- **6 · Vacunas a 360 y 390 px, paso «vacunar» sin flecha:** causa: `kit/paneles.js` le pone `top` en línea al aviso y
  la página le pone `bottom`; con los dos, el aviso se estiraba, tapaba el patio y dejaba la barra «Vacunados» fuera de
  la franja (por eso la flecha se escondía). Arreglo: `top: auto !important` en `vacunas.css` (cel). Eso destapó otra
  falla real: al irse un aviso la mesa crecía, el tope del scroll bajaba y lo de abajo se recorría bajo el dedo (un toque
  a la predicción movía la barra a 80 %); ahora `acomodarMesa` espera a que no haya dedo. Suite: 83 de 83.
- **1 · Probeta, cámara en NaN:** reproducido con el guion de A (`repro-mono-probeta.mjs`, copia en mi scratchpad): si
  la lectura de cerca se abre con un giro de dos dedos a medias, el lienzo queda en 0 × 0 y OrbitControls divide entre
  cero. Aquí **no** se recuperaba sola: seguía en NaN al volver a la mesa. Arreglo en `probeta.js`: los controles se
  apagan mientras la lectura de cerca está abierta. Guion dos veces sin NaN; suite 103 ok, 0 fallas.
- **2 · Separación a 360 px, lista de pasos encimada:** en cel la lista va de nueve por fila (5 filas, no 8) y la
  tarjeta desplegada queda por encima de la lectura de brazos y de «Controles alternativos» (`separacion.css`). Prueba
  nueva en `extras` (360 × 640: los 45 pasos visibles, la tarjeta no llega a los botones): 7 ok.
- **3 · Pellizcar sobre un panel agranda la página:** no lo arreglé pieza por pieza, como pidió A. Va como pedido abajo.
- **Encontrado de paso, sin arreglar:** `captura-dinamometro.mjs`, grupo `prueba` (390 px): truena en el reto 1 porque
  `pantalla("cero")` da null (el tornillo de cero no se puede tocar en «Ver todo»: queda arriba, tras la barra de vistas
  y el aviso). Sale igual dos veces. Mi cambio de hoy solo aplica a ≤ 374 px, así que no viene de él; no busqué desde
  qué commit pasa. El resto de la suite: 93 ok antes del tronido y `extras` 6 de 6.

### Parte 4 · suites de las tres piezas (360, 390, 412 y PC)

| Suite | Resultado | Notas |
|---|---|---|
| `captura-balanza.mjs` | 231 ok, 0 fallas | corrida con el commit 9edaf7c; la balanza no cambió después |
| `captura-mechero.mjs` (completa) | 342 ok, 0 fallas | tres tandas, ya con `cerillo.js` |
| `captura-separacion.mjs` | 113 ok, 0 fallas | Guíame de 45 pasos a 360, 390 y 412; tras el arreglo de la lista solo se repitió `extras` (7 ok) |
| `captura-gestos.mjs` (separación) | 46 ok + 2 pruebas viejas corregidas | su grupo repetido: 10 ok |
| `captura-termometro.mjs` | 96 ok, 0 fallas | corrida hoy antes de la parte 3; no cambió después |

Cada tanda con su turno del semáforo; la más larga duró 19 min.

## Encargo (16 dic, tarde) · bisect del dinamómetro, pedidos de la balanza y rediseño de manos

### Parte 2 · pedidos de Gato de la balanza (16 dic; los pasó el coordinador y Gato confirmó la lectura)

1. **Perilla del cero con tope:** ±1.5 g (unas 5 vueltas por lado). Al llegar se siente y avisa; no gira en vacío.
2. **«Ajustar el cero»:** la cámara encuadra la perilla y el fiel juntos.
3. **Paso de la pesa de 10 g:** aviso «ya casi» cuando el fiel se acerca a la raya.

**Cómo quedó (programado el 16 dic; falta correrlo: espera turno del semáforo):**
- Tope: la perilla ya paraba en ±1.5 g y el kit vibra al llegar; faltaba decirlo. Al seguir girando en el tope sale «La
  perilla llegó a su tope…» una vez por gesto (`balanza.js`, junto a `GIRO_CERO.mover`).
- Encuadre: vista nueva «ajuste» (`CAM.verTodo` con la perilla y el fiel); la usa el paso `ajustar` en `VISTA_PASO`.
- «Ya casi»: en el paso `p10`, al mover la pesa de 10 g con el desequilibrio entre 0.05 y 0.5 g; se rearma al alejarse
  más de 1 g (`yaCasi`). El 0.5 g es criterio mío: verificar con Gato.
- Pruebas nuevas en el grupo `tecnica` de `captura-balanza.mjs` (tope, encuadre, «ya casi»), sin correr todavía.

### Parte 3 · rediseño de manos: tres variantes para que Gato elija

- **Página de prueba:** `plantilla/interactivos/manos/variantes.html`. La mano de hoy y tres propuestas, lado a lado,
  sobre un vaso claro y una pieza oscura. Control «Qué tan cerca estás del lugar correcto» (0 a 100 %), cuatro posturas,
  fondo oscuro, dar vuelta y peligro (rojo). «Usar en las piezas» guarda la variante en el aparato (`cv-manos-estilo`) y
  las piezas la usan al abrirlas; no cambia lo que ve nadie más.
- **Las tres** (estilos nuevos en `ESTILOS` de `manos.js`; los tres de antes no cambian): **A · Contorno** (línea azul
  en el borde, nada adentro), **B · Bruma** (borde ancho y suave, relleno leve y halo), **C · Tinta** (añil del Códice,
  relleno leve). Ninguna suma luz (mezcla normal): se leen igual en fondo claro, que es el de las piezas.
- **Fresnel sin pliegues:** el borde se calcula con normales alisadas (`alisar`, 14 pasadas al cargar la mano 2) y la
  mano escribe antes su profundidad (`solido`), así no se ve el borde de un dedo a través de otro.
- **Antes de la muñeca:** la opacidad baja a cero de la palma hacia la muñeca (`muneca`); ya no se ve el corte.
- **Cercanía:** `MANO.intensidad(0…1)` ya existía; en las variantes lo lejano queda casi invisible (`kmin` 0.12 a 0.18,
  antes 0.45). **Falta** (cuando Gato elija): que cada pieza mande la cercanía real al lugar correcto; hoy mandan
  valores fijos en casi todos los gestos.
- **Comprobado:** los seis estilos cargan sin errores con la mano 1 (ligera) y la mano 2 en `manos/vista.html`.
  **Sin correr:** las suites de las piezas con el `manos.js` nuevo (esperan turno del semáforo).

## Encargo (16 dic, noche) · pedidos de Gato del mechero (lo probó en su cel; los pasó el coordinador)

1. **Collarín:** girarlo es tedioso por el límite de movimiento. Que una vuelta del dedo lo gire más y se pueda girar
   seguido sin soltar; de cerrado a abierto en uno o dos gestos.
2. **Sonidos cruzados:** al sacar el cerillo suena a cerillo encendiéndose y al terminar de abrir la llave del gas suena
   algo del microscopio. Corregirlos y agregar una prueba que registre qué suena en cada paso del Guíame.
3. **No tocar:** la mano que se queda pegada a la palanca (va en Maitl, de A; llega con la migración).

**Cómo quedó (programado el 16 dic; falta correrlo: espera turno del semáforo):**
- **Collarín** (`mechero.js` y `separacion.js`): el dedo y el collarín giran igual (antes el collarín giraba la mitad):
  un cuarto de vuelta lo abre del todo. El giro ya era continuo; junto al eje (22 px, antes 14) el dedo no cuenta, para
  que no brinque y apague la flama. Ojo: la flama azul queda en 54° de dedo (antes 108°); si a Gato le resulta brusco, se
  baja la ganancia a 0.75.
- **Sacar el cerillo** (`cerillo.js`): sonaba `mechero/cerillo` (el de encender). Ahora `mechero/caja-cerillos`.
- **Tope de la llave** (`quemador.js`): sonaba `sonar.interruptor()`, el clic genérico de interruptor (el del
  microscopio). Ahora `mechero/llave-tope`. Los dos objetos nuevos no tienen archivo: suena un respaldo sintetizado
  (un diente y un golpe sordo) hasta que Gato elija en la sala de sonidos.
- **Prueba** (`captura-mechero.mjs`, grupo `guia`, a 412 px): prende el sonido, guarda lo que el kit registra en cada
  paso y falla si suena algo que no es de ese paso o falta lo que debe sonar (tablas `SUYOS` y `DEBE`).
- **Siguen con respaldo prestado** (no los cambié; la prueba los deja pasar en su paso): la manguera suena a vidrio, el
  alambre y las casillas de «Prepárate» al clic de interruptor. Se quitan cuando la sala les dé archivo.

## Pedidos
- **C → A · pellizcar sobre un panel agranda la página (punto 3 del mono):** de acuerdo en resolverlo una vez en el
  kit. Sugerencia: `touch-action: pan-x pan-y` en la carcasa (`.escena`, paneles y tarjetas de `demo.css`), que deja
  el scroll y quita el zoom de dos dedos; el lienzo ya tiene `none`. Ojo: quita el zoom a quien lo usa para leer.
  **Verificar en un cel real** (yo no lo medí en uno).
- **C → A · `kit/paneles.js` mueve el aviso con `top` en línea:** si la pieza lo ancla con `bottom`, el aviso se
  estira (vacunas, 16 dic; lo resolví en la página con `top: auto !important`). Sugiero que `acomodarAviso` no toque
  avisos anclados por abajo, o que mueva `bottom`.
- **C → A · `CAM.verTodo` puede pedir una mira fuera de la caja de la pieza (PC, tarjeta de Guíame alta):** el mismo
  kit la regresa en `revisar()` (`controles.target.clamp`) y quien reajusta «Ver todo» entra en un ciclo. En el mechero lo
  resuelvo con `alcanzable()`; sugiero que `verTodo` devuelva ya la pose recorrida. Separación y termómetro usan el mismo
  reajuste: no lo vi en ellos, pero no los probé a 1552 × 762.
- **C ← A · agarre del kit (encargo de Gato, 18 dic):** cuando esté en main, conecto el mechero a él y quito lo propio
  (`PR.mano()`, `PR.postura()`, `qCerillo` y `seguirMano` en `mechero.js`). Lo que el kit necesita de la mano: postura
  por objeto (`aros`, `mango`, `cerillo`), su punto de agarre y su eje; ya están en `manos/mano*.glb`.
- **C → A · `kit/condicion.js` lee una variable que no existe como su propio nombre (verdadero):** un error con
  `cuando` de una variable que la página aún no tiene se cuenta solo (mechero, 16 dic). Sugiero que el kit avise en la consola
  (o la lea como falso) cuando falta la variable.
- **C → A · `docs/fidelidad.md`:** agregar el tubo de ensayo con su hoja (`modelos/tubo-ensayo/capturas/lado-a-lado.webp`,
  fotos CC0 de B.Lachner) y mi calificación 4 · 3 · 4; no lo escribo porque el archivo no es de mi carril.
- **C → A · `npm run revisar:duenos` no está en main** (solo en `demo/microscopio`); lo corrí desde esa rama: todo bien.
- **C → A · un giro no se da por zona (`kit/toques.js`):** la zona mínima de 40 px (20 px alrededor de una pieza chica) le
  da el dedo a una perilla o collarín que el dedo no tocó. Para arrastres está bien; para un **giro** es peligroso: el dedo
  que pasa junto a la pieza la gira sin querer (mechero, 18:25: el aire bajó de 61 % a 21 % al mover el alambre). Sugiero
  una bandera `soloDirecto` por pieza en `candidatosDe`. En el mechero lo mitigo en el paso del alambre.
- **C → A · avisos en la franja de arriba (`kit/paneles.js` → `acomodarAviso`):** Gato pide que los avisos vayan arriba y
  nunca encima de la pieza que se usa. En el mechero lo fijo con CSS `!important`; sugiero que el kit los ponga arriba en el
  cel en vez de bajarlos al primer hueco.
- **C → A · perfiles de Chrome de las suites:** cada `captura-*.mjs` abre Chrome con `--user-data-dir=mkdtempSync("cdp-")` y
  nunca lo borra (≈200 MB por corrida; el 14 dic llenaron el disco). Sugiero que el bloque común borre el perfil al cerrar Chrome
  (`rmSync(perfil, { recursive: true, force: true })` tras `ch.kill()`), como `captura-gestos.mjs`. No lo toco porque son
  suites de todos los carriles.
- **C → A · avisos sobre la pieza que se usa (`kit/paneles.js` → `acomodarAviso`):** en el cel baja el aviso al primer hueco sin
  botones, que suele ser el centro de la escena 3D; en el mechero quedaba sobre la lija y se quedaba con el siguiente trazo.
  En mis páginas el cuerpo del aviso ya deja pasar los toques (solo el × los recibe) y la vista «Raspar» deja la caja a la
  derecha. Sugiero que el kit le pida a la pieza una zona a evitar (lo que se está tocando).
- **C → A · `.alternativos` cerrado del kit (`kit/demo.css`):** cerrado, `.mandos` sigue maquetado y sale de la pantalla
  por la derecha; en mechero, separación y prensa lo oculto con `.m-alternativos:not([open]) .mandos { display: none; }`. Sugiero
  lo mismo en el kit para las demás piezas.
- **C → A · `CAM.verTodo` con `marco: true` y `evitar`:** mide la pieza para la franja sin lo de `evitar`, pero la centra
  en el marco del kit, que no lo cuenta (solo mira el 40 % del centro). A 360 px la caja de cerillos quedaba bajo el chip
  «Prepárate». Mechero y separación corren la mira la mitad de la diferencia (`verTodo()` con comentario `shortcut:`);
  en cuanto el kit lo corrija, se quita.
- **C → A · mover `interactivos/manos/` al kit:** `manos.js` es reutilizable (solo pide escena, renderer, cargador y
  url); vive fuera de `kit/` porque el kit es de A. Al moverlo, mechero y separación solo cambian el import.

## Noche del 16 al 17 dic (encargo de noche)

Commits: `8fe8170` (bitácora de bugs y revisión de los choques de A), `1bb9e6c` (balanza: 3 pedidos y encaje tras reto), `de43efd` (cerillo: #2, #3, #4 de A), `1dc64d1` (dinamómetro: aviso del reto), `a36788e` (mechero, separación y termómetro: collarín,
sonidos, llave del gas, cerillo afuera, pinzas y platillo, cámara con el dedo puesto, llave del termómetro, columna cortada).

| Suite | Resultado | Notas |
|---|---|---|
| `captura-mechero.mjs` (completa, 3 tandas) | 346 ok, 0 fallas | con `a36788e` |
| `captura-separacion.mjs` sin Guíame | 86 ok, 0 fallas | con `a36788e` y el `manos.js` nuevo |
| `captura-separacion.mjs` `guia` | 23 ok, 1 falla | recuperación 100.1 % a 412 px: la prueba no daba margen a las dos lecturas de ±0.05 g; corregida (≤ 101 %) |
| `captura-gestos.mjs` | 19 ok, 0 fallas | `pinzas,collarin,llave,cerillo`, con la prueba nueva de la cápsula del platillo |
| `captura-termometro.mjs` (completa) | 97 ok, 0 fallas | con la prueba nueva de la llave casi cerrada |
| `captura-dinamometro.mjs` | 7 de 7 (`prueba`) + 96 de 96 (resto) | el tronido del reto 1 era el aviso «¡Reto!» encima de la tuerca del cero: ya no sale si la tarjeta del reto trae el texto |
| `captura-balanza.mjs` | 126 ok (resto) + 135 ok (`tecnica,errores` repetidos), 0 fallas | las 2 fallas de la primera corrida eran de pruebas mías; corregidas |
| `captura-mechero.mjs` `prende` | 15 ok, 0 fallas | con los arreglos #2, #3 y #4 de la revisión de A |

Turno: desde las 23:38 uso el `turno.mjs` de A (fila justa) encima del mío, sin commit (A lo fusiona).
## Pendientes anotados por A · prueba del «mono» en todas las piezas del kit (16 dic)

Los escribió el carril A por encargo expreso de Gato (encargo A del 16 dic, parte 6: «reporta cada falla que encuentres
en piezas de C como pedido en docs/carriles/C.md, sin arreglarla tú»). A no tocó páginas ni modelos de C.

**La prueba:** `plantilla/modelos/kit-instrumentos/fuentes/probar-mono.mjs`: miles de gestos al azar por pieza (toques,
dobles, largos, arrastres de 1 a 3 dedos, pellizcos, cancelaciones a medias, texto en los campos) a 360 × 640 con DPR 3,
y tras cada gesto revisa que nada truene, se trabe o salga de pantalla. Para repetir una pieza:
`node turno.mjs "probar-mono" "PIEZAS=probeta MONO=3000 node probar-mono.mjs"` (con `FUENTE=1` los errores salen con
nombre y línea; `TRAZA=1` imprime cada gesto). Capturas y bitácoras de esta corrida: `%TEMP%\carril-A\mono\`.

**Resultado en piezas de C (≈ 3000 gestos cada una, semilla 20261216):** balanza, clasifica, dinamómetro,
prensa-jeringas, sala-sonidos, mechero, ph, termómetro, separación, vacunas y probeta: **ningún error de JavaScript, ningún
aviso de error y ninguna página trabada**. Lo que sí salió:

1. **Probeta · la cámara da NaN (por confirmar la causa).** En las dos corridas, en el gesto 247: tras «Volver a Usar»,
   con la lectura de cerca encima, un giro de dos dedos (231,225 y 274,351 → 256,222 y 249,354) deja `cam()` y
   `objetivo()` del gancho en NaN durante 177 revisiones seguidas; después se recupera sola y el 3D se ve bien. No hay
   error en consola. Salió igual dos veces, pero el guion que lo aísla (`plantilla/modelos/kit-instrumentos/fuentes/repro-mono-probeta.mjs`) no
   alcanzó turno del semáforo: **verificar** con él antes de buscar la causa. Captura: `mono-probeta-e247-nan.png`.
2. **Separación a 360 px · la lista de pasos de Guíame se encima.** Con la lista de los 44 pasos abierta, el letrero
   «BRAZOS 0 + 0 + 0.00 g» y «Controles alternativos» quedan encima de la lista (tapan los pasos 31 a 42) y la tarjeta
   tapa media fila de abajo («Ponte a prueba» sale cortado). Es de diseño, no un error del código. Captura:
   `mono-separacion-e3289-inservible.png`.
3. **Todas las piezas · pellizcar sobre un panel agranda toda la página.** Dos dedos sobre la bienvenida, «Ponte a
   prueba», una respuesta, la tabla o un botón (no sobre el lienzo 3D) hacen el zoom del navegador y los controles fijos
   se salen de pantalla hasta que el alumno des-pellizca. Pasó 63 veces en clasifica, 32 en dinamómetro y 25 en balanza.
   Medido en Chrome con toques por CDP; **verificar en un cel real** antes de cambiar nada. Si se confirma, lo natural es
   resolverlo una vez en el kit (lo vería A): díganlo aquí y no lo arreglen pieza por pieza.
4. **Separación y termómetro · «tras el mono, arrastrar ya no gira la cámara» (probablemente NO es falla).** El mono
   terminó con el Guíame abierto (separación) o con la lectura de cerca y sus controles alternativos abiertos
   (termómetro) y no supo cerrarlos; con eso encima el arrastre no llega al lienzo. Se anota solo para que no
   sorprenda si lo repiten.

**Además, al correr las suites de las piezas tras la parte 5 (16 dic) salieron tres fallas que ya estaban antes de los
cambios de A** (salen igual con el código anterior, commit bfcc7c0, y al repetirlas):

5. **Dinamómetro a 360 px · `captura-dinamometro.mjs`:** «la tarjeta de Guíame no pasa de la mitad del lienzo en ningún
   paso» falla en el paso «razon»: la tarjeta baja a 417 px y la mitad está en 400.
6. **Vacunas a 360 y 390 px · `captura-vacunas.mjs`:** «paso 8 «vacunar» — flecha y contorno visibles» falla en los dos
   anchos: hay contorno pero no flecha (`"flecha": false`) en «Sube «Vacunados» a 50 % o más».

**No es de C (lo ve A, está en `docs/carriles/A.md`):** con seis pellizcos de abrir cerca de la orilla de abajo del lienzo
la cámara del kit queda bajo la mesa y la pantalla sin nada (salió en maitl, mechero, ph, termómetro y balanza; «Ver
todo» la regresa). Es de `kit/camara.js`, toca a todas las piezas 3D y no hay que arreglarlo en las páginas. **Arreglado por A el 16 dic (commit 44a9983); las piezas quedaron rearmadas.**

**Qué no cubre el mono (para no leer de más el «ningún error»):** no apunta a perillas ni objetos del 3D (les pega por
azar), pasa buena parte del tiempo dentro de paneles, en vacunas estuvo casi siempre dentro del iframe del microscopio,
y solo revisa la cámara donde la pieza da el gancho `cam()` (clasifica, vacunas y sala-sonidos no lo tienen). Corre con
GPU por software: los tiempos no valen como medida.

## Pedidos de A a C · noche del 16 al 17 dic (por orden del coordinador)

1. **Mechero · soltar al alejarse (bug de Gato).** El kit ya lo resuelve en Maitl: declara la palanca del gas y el
   collarín como `fijos: () => [{ id, x, y, z, radio }]` (ver la cabecera de `kit/maitl.js`). Si el dedo se aleja más de
   un radio de la orilla del control, Maitl lo suelta con `alSoltarControl(c, "alejado")` y `estado().postura` vuelve
   a "neutra": ahí regresa la mano a su postura de descanso. Ejemplo que corre: el collarín de `interactivos/maitl/`.
   El mechero todavía no usa Maitl, así que hasta que lo conecten el bug sigue en la pieza.
2. **Revisión de código** de `9edaf7c..origin/instrumentos/piezas`: `docs/revision-C-por-A.md` (19 hallazgos; el más
   serio: en el mechero, con el cerillo afuera ningún otro control responde, ni la llave del gas).
3. **Bugs del mono de la noche** que son de piezas: `docs/bugs-noche-A.md` (cada uno con semilla, pantalla y pasos).
   El que más importa: **bug 3**, un pellizco sobre el 3D agranda la página entera (vacunas y probeta). En la probeta se
   repite exacto con `PIEZAS=probeta PANTALLA=412x915 SEMILLA=7 MONO=1000` (evento 199), justo después de «Leer de cerca».

## Pedidos de A a C · 17 dic · sonido (Caquiztli) y ajustes del aparato

Ejemplo que corre: `microscopio-demo/demo.js` y `estereoscopio/estereo.js` (commit «Microscopio y estereoscopio con
Caquiztli y ajustes.js»). Manual corto en `docs/sonido.md` §0. Cuando pases cada pieza (una por commit):

1. **Sonido.** Agrega sus eventos a `kit/sonidos/eventos.js` como `"mechero/cerillo.raspa": "cerillo · raspar"`
   (material y acción del vocabulario de `kit/caquiztli-nucleo.js`; mismas etiquetas = mismo sonido en todas las
   piezas, decisión de Gato del 17 dic). En la pieza: `const S = crearSonido({ pieza: "mechero" })`;
   cada `sonarObjeto("p/x")` → `S.suena("x.hecho")`; cada `roceMovido("p/x", d, r)` → `S.mueve("x.hecho", d, r)`;
   cada `sonar.*` genérico → su evento; quita `declararSonidos`. **No escribas archivos:** el motor elige. Corre
   `npm run revisar:sonido` (falla si un evento se queda sin sonido o si un archivo se cruza entre acciones).
   Si un evento tuyo no tiene en el banco ningún sonido con su acción, avísame: se agrega a la sala, no a la pieza.
2. **Ajustes.** `manos/manos.js`: lee y guarda el estilo con `kit/ajustes.js` (`leer("estiloMano")`,
   `poner("estiloMano", e)`, y `alCambiar(fn, "estiloMano")` para cambiarlo en vivo). La clave vieja `cv-manos-estilo`
   se sigue escribiendo, así que nada se rompe mientras tanto. En cada pieza, `reflejarEnPagina()` (deja
   `data-letra-grande`, `data-alto-contraste`, `data-movimiento-reducido`, `data-modo-clase` en `<html>` para el CSS de B).
   **Modo clase / «Preparar para proyector»** (un solo ajuste, `modoClase`): con `manoVisible()` en falso (y
   `alCambiar(fn, "modoClase")`),
   `manos.js` esconde la mano. Si una pieza tiene animaciones largas, que las acorte con `movimientoReducido()`. La altitud del aparato
   (`leer("altitud")`) y la ciudad (`leer("ciudad")`) ya las usa «¿Dónde estás?» (`kit/ollin/donde.js`): la ciudad
   elegida se recuerda solo en el aparato.
3. **Paneles sin pellizco (bug 3):** si quieres que un panel de pantalla completa no agrande la página, ponle
   `data-sin-pellizco` a su `.ocular` (`kit/demo.css`). Es opcional porque quita el zoom de accesibilidad ahí.

## C → A · 18 dic · Caquiztli y suites con el armado nuevo

- **Hecho:** las 9 piezas suenan con `S.suena`/`S.mueve` (mechero 5f281fe, separación 71a5207, balanza 101e0b6, termómetro a6ba028, dinamómetro 1583f8a; armados dcf654e). manos.js lee el estilo con kit/ajustes.js y no sale con «Preparar para proyector» (540a799). revisar:sonido TODO BIEN (1006).
- **Faltan en el vocabulario** (no los inventé): una acción «apagar» para `mechero/cerillo.apaga` y `mechero/flama.apaga`, y los continuos de Ollin (§3.3) para el gas, la flama, el rugido y el alambre al rojo. Mientras tanto el mechero los deja con `declararSonidos` + roce.
- **Regresión del kit (pido a A):** la línea `caja.min.y = suelo;` de `kit/camara.js` (16 dic, «hacia abajo no hay holgura») tumba 66 pruebas del mechero (prácticas tubo y combustión no pasan de «tomar» a 360–412 px; el dedo sale de la pantalla; «cámara quieta» en Guíame; retos «punto caliente» y «apagar bien»), y 2 de la técnica de balanza (fuego a 390, «Ajustar el cero» a 1280). Con esa sola línea quitada (prueba local, sin commit), pasan todas: mechero 107 + 25 sin fallas y balanza técnica 62 sin fallas. Parece que el punto que miran las vistas de esas piezas queda abajo de lo más bajo de `mallas()` (las mallas tocables no incluyen la mesa). No toqué el kit.

## C → A · 19 dic · el mono en probeta y termómetro (`docs/pr-maitl-tacto.md`)

**Probeta (NaN de cámara en e247): ya estaba arreglada; tu «main limpio» era anterior al arreglo.** La causa era un
giro de dos dedos que seguía con la lectura de cerca abierta (lienzo oculto, 0 × 0: OrbitControls dividía entre cero).
El arreglo (`controles.enabled = false` al abrir el ocular) es `af9344a` del 16 dic y entró a main con el PR #76;
f996197 no lo traía. El `[error]` de e813 (PointerEvent con `clientX` no finito) es consecuencia del mismo NaN.
Repetido sobre main de hoy (a4df989): `PIEZAS=probeta SEMILLA=20261216 MONO=3000` → **ok**, 3016 eventos, sin fallas.

**Termómetro («inservible»): es medición del mono; no cambié la pieza.** Con la misma semilla sale en tres formas
distintas, las tres del lado de la prueba:

| Corrida | Dónde quedó | Por qué falla el mono |
|---|---|---|
| A, 16 dic (1.ª) | modo normal, capa `alternativos` | al cerrar capas elige el primer candidato de `SALIDAS`, que casi siempre es un `summary`: abre y cierra «Controles alternativos» las 14 vueltas |
| A, 16 dic (2.ª) | modo ocular, capa `o-alternativos` | lo mismo: `#o-alternativos` va antes que «Volver al montaje» en el DOM, así que nunca sale del ocular (ahí no hay lienzo) |
| C, 19 dic, main a4df989 | modo normal, capa lienzo; arrastre 180,320 → 270,320 | la cámara quedó en el cenit (ángulo polar ≈ 0; captura `mono-termometro-e3535-inservible.png`, mesa vista desde arriba y girada). Ahí un arrastre horizontal **sí gira la vista**, pero solo cambia la orientación: la posición se mueve menos de 1e-5 m y `retrato()` compara `cam()` redondeada a 5 decimales |

Propuesta para `probar-mono.mjs` (es tuyo, no lo toqué):
1. En `M.retrato()`, sumar la orientación de la cámara (p. ej. `camara.quaternion` o la dirección de vista) además
   de `cam()`; o, si la cámara está en el cenit, probar con un arrastre vertical.
2. Al cerrar capas, preferir `volver|cerrar|«×»` sobre `summary`, y no tocar dos veces seguidas el mismo `summary`.

La «cámara bajo la mesa» de e1964 (16 dic) no salió hoy. Todas las piezas del kit dejan `minPolarAngle` en 0, así que
el cenit es alcanzable en todas; si prefieres que el kit lo impida (p. ej. `minPolarAngle: 0.05`), dímelo y lo pongo en
las mías.

## C → A · 20 dic · microscopio deluxe: nodos nuevos y lo que Tlahcuilo y Maitl necesitan (`piezas/deluxe-microscopio`)

Los 26 nodos `micro_*` y sus pivotes no cambian (`revisar()` del armado). **Nodos nuevos (5):**

| Nodo | Padre | Para qué |
|---|---|---|
| `micro_objetivo_40x_punta`, `micro_objetivo_100x_punta` | su objetivo | punta retráctil (cono y lente frontal). Su eje +Y local (glTF) va a lo largo del objetivo, hacia arriba. **Tacto (Maitl):** al tocar la laminilla, la punta se hunde moviendo `position` en +Y local hasta **1.5 mm (0.0015)** antes de que se rompa la laminilla. La manga entra en el cañón: no se abre hueco |
| `micro_objetivo_40x_resorte`, `micro_objetivo_100x_resorte` | su objetivo | resorte dentro del cañón; origen en su extremo de arriba. Para que acompañe a la punta: `scale.y = (5.5 − hundido_mm) / 5.5` |
| `micro_iris` | `micro_condensador` | laminillas del iris con un morph target «cerrado» (peso 0 = abierto). La página: `morphTargetInfluences[0] = 1 − E.diafragma` (o la curva que prefieras); el guion lo usa en el paso 7. La palanca sigue en `micro_diafragma_palanca` |

Materiales y extras nuevos (para Tlahcuilo / `kit/npr.js`):
- `cv_parejo: 1` en `banda_*`: el anillo de color sin giro de tono en la sombra ni luz de borde (el rojo se iba a rosa).
- `negro_mate_moleteado` ahora es `cv_tipo: metal` con las bandas de `metal_carro` (crestas del macro, el micro, la perilla de luz y el tornillo del condensador): así se lee como el carro.
- `vidrio_lente` (lente del foco) y `vidrio_canto` (canto verde de la laminilla): `vidrio`.
- `esmerilado` (toon) y `muestra` (toon, `cv_hex` lugol para cebolla; `cv_hex_azul` azul de metileno para mejilla: la página escoge según la práctica).
- La lente de arriba del condensador sigue siendo `led` (se enciende con la luz, como antes).

Cuidado al cargarlo: el cubreobjetos (0.17 mm) sube la cara de arriba de la laminilla en el centro a **1.37 mm** del
nodo; la `gotaAceite` de la página está en y 0.0012 y quedaría dentro del cubreobjetos: subirla a 0.0014. Las orillas
tocables (x ±0.031) no cambian. Presupuesto: 106.9 k triángulos, 422 KB.

## C → A · 20 dic · detalles del microscopio deluxe (`piezas/laminilla`)

Siguen los 26 nodos con sus pivotes. **Nodo nuevo:** `micro_portafiltros` (hijo de `micro_condensador`, con el
origen en el perno): es el aro del iris con el filtro azul y se abre de lado con `rotation.y = −1.6`.

Lo que te toca:
1. **Puntero del ocular:** la flechita que se ve al mirar por el ocular (para señalar en clase) es de la vista del
   ocular (tuya). En el modelo no hay nada que cambiar.
2. **Tope de la platina** (dato para Maitl): `micro_platina` trae en sus extras `cv_tope_alto: 0.004` y
   `cv_tope_bajo: −0.02` (m desde donde está en el modelo). El 0.004 coincide con el `max` del 4× en `OBJ` de
   la página. Se ve como tornillo con contratuerca en una oreja de la platina, que topa con una ceja del brazo (lado
   derecho). Al bajar la platina más de ≈ 18 mm, la oreja roza el cubo del macro.
3. **Anillo de tensión del macro** (dato de fricción para Maitl): `micro_tornillo_macro` trae `cv_tension: 0.5`
   (0 suelto, 1 duro). El anillo está del lado izquierdo, entre el brazo y la perilla, y no se mueve.
4. **Muestras:** la laminilla trae las dos muestras en la misma malla, cada una con su material:
   - `muestra_cebolla`;
   - `muestra_mejilla` y `muestra_mejilla_puntos`.

   La página debe enseñar solo la de la práctica (`material.visible`). Ya no está el material `muestra` con
   `cv_hex_azul`.
5. **`cv_opacidad`** (0–1) en los vidrios (`vidrio_laminilla` 0.12, `vidrio_canto` 0.75, `filtro_azul` 0.8) y en
   las muestras. Hoy `kit/npr.js` solo lo lee en `liquido`; en `vidrio` usa 0.32 fijo, así que la laminilla se
   seguiría viendo azulada.
6. **LED blanco frío:** el `led` del modelo es `EEF4FF`, pero la página lo pinta con `LED_ON`/`LED_OFF` de
   `kit/npr.js`, y el halo de `demo.js:296` es `0xfff1c0` (amarillo). Hay que pasarlos a un blanco un poco frío.

Presupuesto: 114.9 k triángulos, 456 KB.

## C → A · 20 dic · acabado del microscopio deluxe (`piezas/deluxe-acabado`)

Cambios que tocan lo que te avisé en `piezas/laminilla`:
- **`micro_portafiltros` ahora abre con `rotation.y = +1.6`** (hacia atrás), ya no con −1.6. Hacia la izquierda, el
  filtro quedaba bajo la perilla del condensador y se veía a través de ella.
- **`muestra_cebolla` ahora es `cv_tipo: vidrio`** (membrana translúcida, `cv_opacidad` 0.7). Con la opacidad fija
  de 0.32 que hoy usa la página para el vidrio se vería muy tenue: otra razón para leer `cv_opacidad`.
- **Grabados:** el «WF10×/18» del ocular y la marca de la base son material `grabado_*` (plano). Si Tlahcuilo les
  pone contorno de tinta, las letras se pierden: van sin aristas, como el moleteado.

Los nodos y pivotes no cambian. El tope de la platina se rehízo; sus extras (`cv_tope_alto`, `cv_tope_bajo`) siguen
igual.

## C → A · 20 dic · vidrio, lentes y frasco de aceite del deluxe (`piezas/deluxe-vidrio`)

**Frasco de aceite:** el deluxe trae el nodo nuevo `micro_aceite` (vacío con la malla `frasco_aceite`). Es un frasco
gotero de 30 mL de vidrio ámbar, con tapa de rosca moleteada, gotero de goma, pipeta por dentro y etiqueta «ACEITE DE
INMERSIÓN · n = 1.515 · 30 mL». Está en el mismo lugar que `ACEITE_POS` (0.14, 0, −0.07): cuando cargues el deluxe,
`crearAceite()` sobra (deja solo la gota). Materiales nuevos: `vidrio_ambar` (vidrio, `cv_opacidad` 0.75),
`etiqueta_aceite` (toon) y `coral_aceite` (coral).

**La gota nunca aparece sola; se pone con el gotero** (para Maitl):
1. Enfocar a 40×. Girar el revólver **a medio camino** entre 40× y 100×, para dejar libre el centro.
2. Tomar el frasco, desenroscar la tapa y sacar el gotero. Apretar la goma: cae **una gota sobre el cubreobjetos**,
   en el centro de la luz. Regresar el gotero y enroscar.
3. Girar el revólver al 100× hasta que la punta **toque la gota**.
4. Enfocar **solo con el micrométrico**: el macro con el 100× rompe la laminilla, y la punta retráctil se hunde antes.
5. Al terminar, **limpiar el 100× con papel seda** (y la laminilla); el papel va al bote.

Lo demás:
- **Lente frontal** de los cuatro objetivos: ahora es un disco centrado del radio real; antes era una media luna
  descentrada.
- **`FILTRO_OPACO`** (en `armar-deluxe.py`) está preparado sin aplicar; lo decide Gato.
- En la hoja, el vidrio transmite teñido con su color (`cv_hex`) y solo una capa leve se pinta encima. Para la página
  sugiero lo mismo: el color de lo de atrás multiplicado por el tinte, más reflejos, en vez de mezclar con 0.32.

## C → A · 20 dic · detalles del deluxe (`piezas/deluxe-detalles`)

- **El frasco de aceite se movió.** `micro_aceite` ahora está adelante a la izquierda de la base, en (−0.13, 0, 0.13)
  del glTF. A la derecha, en la vista de lado, tapaba la base, el interruptor y el brazo. `ACEITE_POS` de `demo.js`
  (0.14, 0, −0.07) ya no coincide: cuando cargues el deluxe, usa el nodo tal como viene y quita `crearAceite()`.
- **Franja de la etiqueta** (`coral_aceite`): lleva `cv_parejo` 1, igual que los anillos de los objetivos. Es rojo
  parejo, sin girar a rosa en la sombra.
- **Metal sin punto de sol:** Gato pidió que el metal brille solo en bandas. En el 4× y el 100× el brillo del sol salía
  como un punto blanco redondo. Si Tlahcuilo le pone ese brillo a `cv_bandas_*`, conviene quitarlo.
- **Aristas duras:** solo las puntas retráctiles del 40× y el 100× traen aristas duras a 40°; con ellas desapareció
  la media luna oscura de la punta vista de lado. La llamada vieja no existe en Blender 5.2 y se saltaba sin avisar.
  En el resto del modelo, el cromo saca sus bandas de las normales suaves.
- **Brazo y base:** en la hoja se pintan sin sombras proyectadas, porque de cerca salían como manchas cafés. En la
  página no cambia nada.

## C → A · 20 dic · deluxe completo (`piezas/deluxe-completo`): nodos nuevos y para qué sirven en Maitl

Los 26 nodos `micro_*` y sus pivotes no cambian. Lo nuevo (resumen también en `docs/fidelidad/microscopio-deluxe.md`):

- **`micro_condensador_tornillo`** (hijo de `micro_condensador`): la perilla del elevador, con el origen en su eje y
  +Y local a lo largo del eje. En Maitl: girarla en su Y sube y baja el condensador. Extras: `cv_recorrido_alto` 0 (está
  arriba), `cv_recorrido_bajo` −0.015 m y `cv_avance_por_vuelta` 0.0025 m. Con el condensador se mueven el iris, la
  palanca y el portafiltros.
- **`micro_aceite_tapa`** y **`micro_aceite_gotero`** (hijos de `micro_aceite`, origen en el eje): desenroscar = girar
  la tapa en su Y (≈ 2 vueltas) mientras sube; luego tapa y gotero salen juntos hacia arriba (la pipeta sale de la
  boca a los ≈ 45 mm). La gota se pone con el gotero, como ya está anotado; al terminar, el gotero entra y la tapa se
  enrosca.
- **`micro_caja_laminillas`** (en la mesa, a la derecha al frente): estuche de 5 con 4 laminillas y la ranura de en
  medio vacía. En Maitl: la laminilla de la práctica sale de ahí (no aparece en la platina de la nada) y regresa ahí.
- **`micro_papel_seda`** (en la mesa, al frente): el librito para limpiar el 100× al terminar; el papel usado va al
  bote. Reemplaza al botón suelto de papel.
- **`micro_funda`** (hijo de `microscopio`, origen en el de él): dos mallas, `funda_puesta` (bolsa lechosa con pliegues
  sobre todo el microscopio) y `funda_doblada` (quitada: doblada en la mesa a la derecha, sin tapar nada en frente, lado
  ni 3/4). Extras `cv_puesta`/`cv_quitada` con sus nombres. En Maitl: la práctica empieza con la puesta; «quitar la
  funda» la sube y la esconde y enseña la doblada (al terminar, al revés). Material `plastico_funda`, vidrio con
  `cv_opacidad` 0.55 y `cv_brillo` 0.
- **Etiqueta a lápiz** en el esmerilado de la laminilla: materiales `muestra_cebolla_etiqueta` y
  `muestra_mejilla_etiqueta`. Con la misma regla de prefijo que las muestras (`muestra_<cual>*`) se ve solo la de la
  práctica.
- **Vernier:** `vernier_x` (malla de la platina, grabado al ras frente a la barra del carro) y `vernier_y` (lengüeta del
  carro sobre el riel izquierdo). Son solo forma: 10 divisiones en 9 mm, se leen de cerca. Si la página quiere leer la
  posición del carro en mm, la escala X empieza en 0 a x = −35 mm y el cero del vernier X está en x = 0.
- **Vidrio de la pipeta** (`vidrio_pipeta`) lleva `cv_brillo` 0: sin el punto de sol que se encimaba con el del hombro
  del frasco. Si Tlahcuilo pinta un brillo puntual en el vidrio, que respete `cv_brillo`.
- **Hoja:** el 100× de cerca va sin brazo ni guía de la platina; la «línea que baja de la punta» era el contorno del
  brazo (crema sobre el papel), no una pieza.

## C → A · 20 dic · mono de balanza, mechero, probeta y separación (`piezas/deluxe-completo`, commit 1)

Reproducido en main (semilla 20261216, 360 × 640) y con trazas por toque. Una causa en la probeta y dos en tu prueba:
- **Probeta (pieza):** `acomodar` de las canicas recorría todos los hijos del grupo y la zona invisible del dedo (6.º
  hijo) quedaba con x = NaN. Si el mono terminaba con las canicas elegidas, todo rayo «chocaba» con esa zona: `bajo` decía
  pieza en cualquier punto y la cámara del kit no dejaba girar. Por eso parecía intermitente (dependía del sólido
  elegido al final).
- **Mechero (tu prueba, no la pieza):** el zoom «con todos los dedos sobre el lienzo» fue sobre el panel «Controles
  alternativos». El gesto anterior terminó con un dedo en su summary y el clic lo abrió justo después de que la prueba
  anotara dónde iban a bajar los dedos. La traza por toque lo enseña: el touchstart cayó en `DETAILS#alternativos` y en un
  botón, donde el pellizco de la página está permitido. La prueba ahora toma el `target` real de cada touchstart
  (`__mono.bajaron`); el muestreo de antes queda solo de respaldo.
- **probar-mono.mjs, salidas (tu prueba, una línea):** al cerrar capas en el chequeo final siempre tocaba la primera salida.
  En la balanza, en el ocular, abría y cerraba el summary «Controles alternativos» 14 veces y nunca llegaba a «Volver
  a la balanza». En la probeta tocaba «Cerrar el aviso» 14 veces y nunca «Ver todo». Ahora se turnan (`orden[v % n]`),
  con la misma preferencia en la primera vuelta. Revísalo cuando puedas.
- **Separación:** su falla (capa «pasos») no volvió a salir en tres corridas, ya con la prueba nueva.

## C → A · 21 dic · revisión del coordinador y niveles del microscopio (`piezas/microscopio-niveles`)

Lo que cambia para Maitl y Tlahcuilo (los 26 `micro_*` y sus pivotes no cambian; `npm run revisar:niveles` compara los
tres niveles):

- **Estado inicial:** con la funda puesta, la laminilla está guardada en su caja. Es la malla
  `caja_laminilla_guardada` dentro de `micro_caja_laminillas`, nombrada en su extra `cv_guardada`. Al sacar la laminilla,
  esa malla se esconde y aparece `micro_laminilla` en la platina; al guardarla, al revés.
- **Funda doblada:** ahora son tres capas delgadas con su propio material `plastico_funda_doblada` (toon lechoso,
  `cv_opacidad` 0.85). Ya no es vidrio: en vidrio plano no se leían los pliegues. Está en (270, −110) mm, girada −15°.
- **Agua bajo el cubreobjetos:** material `agua_laminilla` (tipo `liquido`, `cv_opacidad` 0.06), en su nodo
  `micro_laminilla_agua` (22 dic, ver abajo).
- **Pipeta del gotero:** es un tubo hueco de vidrio (`vidrio_pipeta`, `cv_opacidad` 0.3) con aceite en la punta
  (`aceite_inmersion`, vidrio ámbar claro).
- **Clavija:** malla `clavija` en `micro_base` (no es nodo).
- **Luz por el agujero de la platina:** en la hoja, la lente del condensador encendida se pinta del centro hacia
  afuera (blanco → azul de la lente) para que no salga un círculo blanco de orilla dura bajo el cubreobjetos. En la
  página es el material `led`; si Tlahcuilo quiere lo mismo, es un degradado radial en el eje del condensador.
- **Capas de la laminilla (22 dic, medido):** gltfpack cuantiza con una cuadrícula para toda la escena, paso de
  0.130 mm (ligera y alta) y 0.033 mm (deluxe); las capas, a 2–15 µm, quedaban en un plano. Ahora cada una es un nodo
  hijo de `micro_laminilla` con la malla en z = 0: `micro_laminilla_vidrio` (1.2 mm, con el cubreobjetos),
  `_esmerilado` (+5 µm), `_agua` (+10), `_lapiz` (+15), `_cebolla` y `_mejilla` (+20), `_mejilla_puntos` (+30).
  Por nodo, three.js las ordena de abajo arriba sin `renderOrder`; si `juntar` las mezcla en una malla, el agua se
  pinta encima de la muestra (eso tostaba la cebolla en la hoja). Las rayas de los vernier suben 1.25 pasos (0.163 mm
  en ligera y alta, 0.041 en deluxe).
- **Ligera traía los extras del modelo de detalle** (LED FFE9B0, metal sin `cv_bandas_*`, sin `cv_grano`): el
  exportador, con Decimate, leía una copia de los materiales sin los cambios. Arreglado; `revisar:niveles` compara ya
  los extras de los materiales.

## C → A · 22 dic · arreglo del microscopio (primer commit de `piezas/balanza-deluxe`)

- Letras de uso en los tres niveles, pintura `grabado*` a ≥ 1.8 pasos de su superficie, mesa en z −3.5 mm con los
  objetos de la mesa bajados (ver la ficha, «Letras de uso…», y el aviso en A.md).
- `revisar:niveles` sin cambios; la hoja de niveles dibuja desde los `.glb` todos los cuadros con texto o escala.
- La hoja pinta la mesa en las vistas completas (sombras de contacto). La página tiene la suya: si su suelo está en
  z 0, la base y el cable quedan 3.5 mm hundidos.

## C → A y B · 21 dic · «célula encontrada» en el microscopio (`piezas/microscopio-moleteado`)

`microscopio-demo/encontrada.js` avisa cuando el alumno deja una célula centrada (a menos de ¼ del radio del campo),
enfocada, con luz y quieta 0.6 s: cebolla 40×, yogur 40×, paramecio 10× y 40×. No toqué `demo.js`.

**B:** escucha `celula-encontrada` en `document`. `detail = { muestra, celula, x, y, aumento }`: `muestra` es el id de la
laminilla (`cebolla`, `yogur`, `charco`); `celula` es `cebolla`, `bacilo`, `coco` o `paramecio`; `x`, `y` son µm de la
imagen (las de `senalar.js`). `detail = null` cuando deja de estar encontrada: ahí se quita el botón.

**A, para conectarlo en `demo.js` (dos lugares):**

1. Justo antes de `let guiaActual = { control: null };`:

```js
// «célula encontrada» (encontrada.js): evento «celula-encontrada» en document para abrir el sub-simulador
const ENC = { mod: null, p: null };
function actualizarEncontrada(s) {
  const toca = E.modo === "ocular" && E.laminilla && E.luz && s.desalineado === 0 && !CAMBIO.id && !animandoRev();
  if (toca) ENC.p ||= import("./encontrada.js").then((mod) => { ENC.mod = mod; cambio(); }).catch((err) => reportar(err, "célula encontrada"));
  const estilo = esFoto() ? "foto" : ESTILO.v >= 0.5 ? "realista" : "dibujo";
  ENC.mod?.avisarEncontrada(toca ? { m: muestra(E.muestra), datos: LAM_DATOS[E.muestra], aum: s.o.aum, fov: s.o.fov, dx: E.carroX * 1e6, dy: E.carroY * 1e6,
    estilo, focoT: s.seco ? undefined : s.foco / s.o.tol, dof: s.dof, capas: s.o.fov <= 1800 && estilo !== "foto", b: s.b, manchado: s.manchado } : null);
}
```

2. En `pintarOculares()`, en la línea que sigue a `actualizarSenales(s);`:

```js
  actualizarEncontrada(s);
```

Después, `npm run armar`. Prueba sin Chrome: `node plantilla/modelos/kit-instrumentos/fuentes/probar-encontrada.mjs`.

- **Foto real:** con «Foto» no avisa: la foto no tiene las células dibujadas y su lugar no se conoce.
- **Yogur (B, decide):** quedó a 40×, como lo pediste, pero la ficha de la laminilla dice que ahí las bacterias están
  «apenas visibles» y que se ven bien a 100× con aceite. Para sumar el 100× basta `yogur: [40, 100]` en `AUMENTOS`.

## C → A · 21 dic · balanza en tres niveles (`piezas/balanza-deluxe`)

- `plantilla/modelos/balanza/balanza-{ligera,alta,deluxe}.glb` (96 / 119 / 158 KB) salen del mismo `balanza.py` con
  `NIVEL` (`bash plantilla/modelos/balanza/fuentes/exportar-niveles.sh`); `revisar:niveles` revisa ya los dos
  instrumentos. `balanza.glb` de la página **no cambió**: el manifiesto de la balanza es tuyo, cámbialo cuando quieras.
- **16 nodos:** los 11 `balanza_*` de la página (mismos nombres y pivotes) más `balanza_vidrio_reloj`,
  `balanza_espatula`, `balanza_frasco_sal` y su hija `balanza_frasco_tapa` (pivote en el borde de la boca).
- **Extras del tacto:** jinetes `cv_recorrido` (0.18 m), `cv_max_g`, `cv_paso_g` (100, 10 y 0 = sin muescas); brazo
  `cv_giro_max` (1.3°); `balanza_tornillo_cero` `cv_avance_por_vuelta` (1 mm).
- **Moleteado:** `negro_mate_moleteado` (`cv_moleteado: 1`) viene en los tres niveles, con 40 crestas de
  verdad (desde el 22 dic también en ligera y alta). El del microscopio va en otra rama.
- **Colores de la ficha** (solo en los niveles): cuerpo `gris_cuerpo` C6C8C9, bastidor y fiel `bastidor_oscuro`,
  logo `grabado_gris_oscuro`. Tabla en `docs/fidelidad/balanza-deluxe.md`, «Colores».
- Posiciones a 14 bits en los tres (paso 0.0283 mm): escalas, números y flechas de los jinetes se leen desde los
  `.glb` en ligera, alta y deluxe (`docs/fidelidad/balanza-niveles-hoja-1/2.webp`, filas «· .glb»).
- `hoja-niveles.sh` del microscopio sirve para la balanza con `INSTR=balanza`. Si `hoja-tlahcuilo.mjs` corta la hoja
  de la balanza, son 19 cuadros en el orden de `balanza/fuentes/cuadros-hoja.py`.
- **Arreglos de la revisión del 21 dic:** metales en bandas neutras (`cv_bandas_*`, tres juegos: platillo, cromo y acero;
  `npr.js` admite cuatro por página, y cromo y acero son los del microscopio); `negro_mate_moleteado` pasa a
  `cv_tipo: metal`; sal con `sal_grano` (`cv_moleteado: 1`: caras planas, sin tinta) y `vidrio_frasco`
  (`cv_opacidad` 0.2). El frasco está ahora en x 0.150. Para abrirlo, la tapa va a la mesa boca arriba: giro de 180°
  en x y pivote a 13.8 mm de la mesa (`con_tapa_en_la_mesa` en `cuadros-hoja.py`).
- Flechas de los jinetes: en los tres `.glb` van en el nodo de su jinete. Se quedaban en el 0 solo en la hoja deluxe.

## C → A · 22 dic · mechero en tres niveles (`piezas/mechero-deluxe`)

- `mechero-{ligera,alta,deluxe}.glb`: 125, 159 y 191 KB (normales a 10 bits). Mismos nodos y pivotes que `mechero.glb`, que no cambia.
- Extras nuevos: `cv_giro_max` (π/2) en `mechero_collarin` y `mechero_llave_palanca`. Collarín en 0° = aire cerrado
  (flama amarilla); en 90° = ventanas alineadas (flama azul). Palanca en 0° = gas cerrado; en 90° = abierto.
- Las ventanas de aire son reales: al girar el collarín se ve la esprea.
- Medidas distintas a las de la página: tubo Ø 11 (antes 12.5) y base Ø 85 (antes 90). Revisa pinzas y manos si se apoyan ahí.
- Las tres flamas y la grieta vienen en el `.glb`: la página decide cuál se ve. Ficha: `docs/fidelidad/mechero-deluxe.md`.

## C → A · 22 dic · separación en tres niveles (`piezas/separacion-deluxe`)

- `separacion-{ligera,alta,deluxe}.glb`: 169, 246 y 299 KB. Un solo paquete con las siete piezas (`embudo`, `soporte`, `vaso`,
  `capsula`, `tripie`, `agitador`, `pinzas`). Los siete `.glb` sueltos de la página no cambian.
- **Cada pieza está en su propio origen, así que en el paquete salen encimadas:** toma cada nodo por su nombre y ponlo en
  su lugar, como hoy con los sueltos. Nombres, padres y pivotes son los mismos (`revisar-piezas.mjs` los compara).
- Extra nuevo: `cv_giro_max` (37°) en `pinzas_brazo_a` y `pinzas_brazo_b`.
- **Bandas de metal:** usa tres juegos (los de la balanza). `npr.js` admite cuatro por página: con balanza y mechero en la
  misma escena, cuenta los juegos distintos; el quinto se pinta como metal de siempre y avisa en consola.
- **Para revisar en la página (no lo toqué):** en `separacion.js`, el vaso del filtrado se pone a 0.033 m del tallo del
  embudo. Con radio interior de 32.2 mm y tallo de Ø 8, la pared del vaso atraviesa el tallo. A 0.0282 lo toca sin cruzarlo.
- **Agua (retoque del 22 dic, `piezas/separacion-retoques`):** el material `agua` de los tres `.glb` pasa a `E9F3F6` con `cv_opacidad`
  0.10, para que la arena se vea café. En la página ya se
  nota: C cambió los cuatro renglones de agua en `sustancias.json` (`piezas/fichas-y-torreta`). El nivel se
  perdía, porque la raya del menisco de `kit/liquido.js` es blanca: `conOrilla` (`separacion.js`) la marca en gris azulado. Si prefieres
  tenerla en el kit, son las dos líneas que agrega esa función. La página de pH sigue con el azul de antes, a propósito.
- Ficha: `docs/fidelidad/separacion-deluxe.md`.

## D → C · 22 dic · toqué `captura-mechero.mjs` y `captura-separacion.mjs` (con visto bueno del coordinador)

Rama `motores/ollin-3`. No cambié ningún tope ni ninguna comprobación de lo que revisan.

- **`TANDA=1|2`** en las dos suites: la 1 son `guia, manos, sonda, guia2` (mechero) y `guia` (separación); la 2, todos
  los demás grupos (uno nuevo cae en la 2 sin tocar nada). Sin `TANDA` corren completas, como siempre; `SOLO` sigue igual.
- **Pulso:** al abrir la primera página de cada grupo se mide qué tan rápida va la máquina (cuenta fija, cuadros por
  segundo, memoria) y se escribe `pulso.json` junto a `resultado.json`. Cuesta ≈ 1 s por grupo y no decide nada.
- **Una carrera corregida** en mechero, grupo `fisica` («el alambre en la flama se pone al rojo»): se leía el color justo
  al cruzar el brillo. Ahora espera, dentro de los mismos 8 s, a que brillo, color y temblor se cumplan a la vez.
- Lo demás que falló a ratos (Guíame atorado a 412 px, `cps` en `manos`) **no lo toqué**: espero al pulso para saber si
  es la máquina o la prueba.

## C → A · 22 dic · estereoscopio en dos niveles (`piezas/estereoscopio-niveles`)

- `estereoscopio-{ligera,alta}.glb`: 170 y 229 KB. El `estereoscopio.glb` de la página no cambia y no toqué ningún archivo de la página.
- **Los 20 nodos de siempre** conservan nombre, padre, pivote y giro. El deluxe usará el mismo esqueleto.
- **Nodos nuevos** (los que giran traen el eje en +Y local): `prisionero_izq/der`, `copa_izq/der`, `tornillo_columna`,
  `tornillo_cabezal`; y sobre la mesa, `placa_cristal`, `tapa_objetivos` y `funda` (todos con prefijo `estereo_`).
- **Al cargar, oculta `funda_puesta`**, como en el microscopio: trae las dos formas, puesta y doblada.
- `estereo_platina` conserva el material `placa_blanca`; por abajo lleva `placa_negra`, lista para cuando se pueda voltear.
- La torreta gira 90° entre 2× y 4× (corregido el 22 dic, aviso de abajo).
- Ficha y lista de partes: `docs/fidelidad/estereoscopio-deluxe.md`.

## 21 dic · De A · `manos.js` pasará al kit en la etapa 4 de Maitl (aviso con tiempo)

Decisión del coordinador (21 dic): en la etapa 4 de Maitl (agarres) `manos.js` se muda a `kit/manos.js`. **A queda de
dueño del archivo y C del estilo** (cómo se ven los dedos y las posturas). Todavía no se mueve nada: hoy sigue donde
está y en tus tres piezas.

- Lo que cambia para ti cuando llegue: las piezas dejan de importar su copia y leen la del kit; la mano toma de Maitl
  `estado().postura`, el agarre y la herramienta. El dibujo sigue siendo tuyo.
- Si vas a tocar `manos.js` antes de eso, avísame aquí para no cruzarnos.
- La etapa 4 trae su plan corto antes de empezar; te lo paso para que lo revises.

## 21 dic · De A · Guía corta: pasar los controles de una pieza a Maitl (balanza, mechero, separación)

Maitl etapa 2 (rama `motores/maitl-2`) trae `kit/maitl-controles.js`. **`crearGiro` no se tocó**: tus piezas siguen
funcionando igual. Cuando quieras migrarlas, el modelo es el microscopio (`microscopio-demo/demo.js`, busca «Controles
(Maitl etapa 2»). Una pieza por commit.

**1. Declara los controles en el `tacto.json` de la pieza**

```json
{ "id": "llave", "tipo": "giro", "min": 0, "max": 90, "topes": "duros", "muescas": { "cada": 15 }, "friccion": 0.8 }
```

- `tipo`: `giro`, `desliza` o `palanca`. `topes`: `duros`, `blandos` o `sin` (vuelta continua).
- `friccion`: 1 se detiene al soltarlo, 0 sigue girando. Sustituye a las listas tipo `CON_INERCIA`.
- `muescas`: `{ "cada": n }` o `{ "en": [valores] }`. Solo si el control real las tiene.
- Opcionales: `forzado` (cuánto empujar contra el tope para avisar, en unidades del control), `seguro` (id de otro
  control: traba este mientras el otro esté apretado en su máximo) y `rosca: { "paso_mm": 1 }`.

**2. Crea los controles y di qué pasa cuando cambian**

```js
const CT = crearControles(TACTO.controles, {
  alCambiar(id, valor) { E[id] = valor; cambio(); },   // lo único que mueve tu estado
  alTope(id, lado) { vibrar(10); },                    // UN aviso por llegada: quita los tuyos
  alMuesca(id, posicion) { S.suena("llave.clic"); vibrar(8); },
  alForzado(id, lado) { /* la consecuencia la decide la pieza */ },
});
```

**3. El dedo solo dice cuánto avanzó**

- Al tomar: `CT.tomar(id)`. Al mover: `CT.empujar(id, delta)`, con `delta` en unidades del control (tú conviertes los
  px o el ángulo del dedo). Al soltar: `CT.soltar(id)`. En cada cuadro: `CT.paso(segundos)`.
- Con `crearGiro`: en su `poner(v)` llama `CT.empujar(id, v - CT.valor(id))` y quítale `min`, `max`, `muesca` y
  `alTope`: los topes y las muescas ya son de Maitl.
- «Controles alternativos», teclado y reinicio: `CT.poner(id, valor)`. Con `{ motivo: "reinicio" }` no avisa nada.
- Topes que cambian con el estado de la pieza: `CT.limites(id, min, max)`.
- Para pintar el control cediendo contra su tope: suma `CT.estado(id).cede × 2°` a su giro.

**4. Borra lo viejo** en el mismo commit: la inercia propia, las vibraciones de tope de la pieza (la doble vibración de
la llave del mechero sale de ahí) y los trinquetes que el control real no tiene.

**5. Prueba**

- `node plantilla/modelos/kit-instrumentos/fuentes/probar-maitl-controles.mjs` (el núcleo; sin semáforo).
- `probar-maitl-intencion.mjs` con `PIEZA=<tu pieza>` (por el semáforo): lleva cada control declarado a sus topes y por
  sus muescas solo con el dedo, a 360 × 640. Agrega tu pieza a su tabla `PIEZAS`: desde qué vista se ve cada control y
  hacia dónde lo mueve el dedo.
- La suite y el mono de la pieza, como siempre.

**Ojo:** los números de sensación (`kit/datos/materiales-tacto.json`, «controles») son **de prueba** hasta que Gato
firme la hoja de tacto (`docs/maitl-controles-hoja.md`). No los copies a la pieza: se leen del kit.

## C → A · 22 dic · la torreta del estereoscopio gira 90° (`piezas/fichas-y-torreta`)

Ya está cambiado en la página y en los modelos; no tienes que hacer nada en el estereoscopio de hoy.

- **Giro:** 2× en 0° y 4× en +90° (`GIRO_4X` en `estereo.js`). Antes eran 180° y abajo quedaba el mismo par.
- **`estereoscopio.glb` (el de la página) cambió:** ahora trae los dos pares de lentes. Las etiquetas 2X y 4X van en blanco sobre el
  hule, a la derecha de la lámpara; antes quedaban tapadas. Los 20 nodos y sus pivotes son los mismos.
- **Ligera y alta:** `cv_giro_4x` vale 90°. Al conectar los niveles, lee ese dato en vez de escribir el ángulo.
- **Luz:** la ficha del VE-S1 dice LED, no halógeno. Los focos pasan a blanco neutro. Los colores viven en `estereo.js`; no toqué
  `LED_ON` de `kit/npr.js`, que también usa el microscopio.
- **Prueba nueva** en `captura-estereo.mjs`: mide en las mallas que el par sobre la muestra es el que dice la etiqueta.

## C → D · 22 dic · fichas para Ollin (misma rama)

- **`datos-instrumentos/microscopio.json`:** `M.optico("micro", ficha.optica)` la acepta tal cual (probado en seco con
  `motores/ollin-3`: 40, 100, 400 y 1000 aumentos; el 100× con aceite resuelve 0.298 µm). Los tornillos van en `tornillos`.
- **De dónde sale cada dato:** está en `origen`. Con la ficha del VE-M5: ocular, aumentos, inmersión y condensador. **Lo demás es del
  Nikon E100**, porque la ficha del VE-M5 no lo da: va con `verificar: true` y no se le muestra al alumno.
- **Ojo con el tornillo grande:** el Nikon avanza 37.7 mm por vuelta y la pieza usa 10. El chico coincide: 0.2 mm.
- **Ojo con el 100×:** su distancia de trabajo es de 0.14 mm. En la pieza el tope está hoy a 0.2 mm del foco.
- **`datos-instrumentos/balanza.json` → `constantes`:** sensibilidad 0.65 °/g, tope ±1.3° y brazo 0.075 m (supuesto). El manual y la
  ficha de OHAUS no traen ninguno de los tres: todos van con `verificar: true`.

## Aviso de D · 23 dic 2026 · toqué `separacion/separacion.js` y tres suites tuyas (rama `motores/fallas-fijas`, con permiso del coordinador)
- **`separacion.js`:** dos líneas. En el `pointerdown`, `if (CAM?.pasando()) return;`, y en `crearCamara`, `dosDedosDePieza` deja el pellizco a la pieza solo con las pinzas de la cápsula y al doblar el cono de papel. Con eso el pellizco sobre la balanza acerca la cámara. Detalle del cambio del kit en `carriles/A.md`.
- **Tarjeta de Guíame de la prensa a 360 px:** en `prensa-jeringas.css`, dentro de `@media (max-width: 374px)`, le quité 13 px de aire a la tarjeta (relleno de 8 a 6 px arriba y abajo, sin margen bajo el texto ni bajo las opciones, y 2 px entre aparatos). La letra no cambió.
- **«Guíame atorado» en mechero y balanza no era del producto:** al terminar, la tarjeta se cierra sola a los `AVISO_MS` y `guia()` vuelve a paso 0; en la máquina lenta de GitHub la prueba la leía ya cerrada. Prueba: en la corrida #238 «Guíame completa» falló con `{"activa":false,"paso":0}` y «pasos contados en la evidencia» pasó. `captura-mechero`, `captura-separacion`, `captura-balanza` y `captura-ph` (misma causa, corrida #245) aceptan ahora también «cerrada y con el paso contado en la evidencia».
- **Separación, paso «boca»:** el cerillo dura 8 s y en GitHub se apagaba antes de llegar. La suite saca otro, como ya hacía `captura-mechero`.
- **Te toca (no lo arreglé):** `interactivos/ph/sustancias.json` quedó distinto de `datos-instrumentos/sustancias.json` desde `11cbaec7`; y en la práctica del tubo del mechero el Guíame se queda en «t_inclinar» a 1552 × 762 (1 de 5 corridas de GitHub).

## Aviso de D · 23 dic 2026 · el pellizco sobre una pieza falla en mechero, pH y probeta
Sonda `sonda-pellizco-d.mjs` (PC, 390 × 844, 23 dic 04:23): pellizco de 40 a 200 px centrado en una pieza que se agarra.
- **Bien (la cámara se acerca y el estado no cambia):** balanza, dinamómetro, estereoscopio, prensa, termómetro y microscopio.
- **Mechero:** el kit reconoce el pellizco (`pellizcos` 0 → 1) pero la cámara no se mueve. Falta en su `pointerdown` la línea `if (CAM?.pasando()) return;` (la que ya tiene separación).
- **pH:** la cámara se acerca, pero además sale el gotero del vinagre (`gotero_fuera: nada → vinagre`): el primer dedo actúa sobre la pieza.
- **Probeta:** la cámara no se mueve y se prende «ver de cerca» (`de_cerca: false → true`).
- **Separación:** bien; solo aparece el campo `revolviendo` en el estado.
- No las toqué (sin permiso). Para repetir: `node sonda-pellizco-d.mjs` en `kit-instrumentos/fuentes` (con `SOLO=ph,probeta,mechero`).
## C → A · 22 dic · flama y mechero en tres niveles (`piezas/mechero-niveles`)

### Pedidos (a A)
1. **`kit/liquido.js`: que la orilla del agua sea una opción de `crearLiquido`**, con su color. Hoy `conOrilla`
   (`separacion/orilla.js`, la usan separación y pH) cambia dos líneas del texto del sombreador. Si ese texto cambia, la página ya no se cae: avisa en la consola y dibuja
   el agua sin orilla. Las suites de separación y de pH lo detectan (`orilla()` debe dar 0 faltantes).
2. **Aire que tiembla en deluxe.** Tlahcuilo dibuja la tinta en una pasada propia y el temblor es otra. Hoy está encendido en ligera y alta
   y apagado en deluxe. Hace falta que Tlahcuilo lo reciba como una pasada más; no hice una segunda pasada mía.
3. **`kit/tinta.js`: lo traslúcido sale deslavado en deluxe.** La textura de la pasada es sRGB y mezcla en luz lineal, así que la flama azul
   se veía casi blanca. `crearTemblor` ya lo resuelve en su textura: `isXRRenderTarget = true` e `internalFormat = "RGBA8"`.
   Mientras, `flama.js` corrige solo su color (`uLineal`, se apaga sola si cambias la textura); humo, vapor y brillos siguen más claros.
   En separación, la arena vista a través del vidrio sale rosada en deluxe (ocre en ligera y alta), por lo mismo.
4. **`kit/tinta.js`: lo delgado y brillante.** La línea tapa un alambre al rojo. En la página lo saco de la profundidad mientras brilla.
5. **`kit/ajustes.js`: `calidad` no acepta «deluxe».** Al elegirlo sale un aviso en la consola y no se recuerda al recargar. También le pasa al
   microscopio.
6. **`kit/tinta.js`: puntitos sueltos sobre la mesa en deluxe.** Se ven tenues en las capturas del mechero, hechas sin tarjeta de video;
   falta ver si también salen en un celular.

7. **Los pedidos 3 y 6 ya tienen arreglo probado** (23 dic, `piezas/separacion-rapida`). Está en `separacion/tinta-deluxe.js` y lo usan
   separación y mechero. Para pasarlo al kit son tres cambios en `kit/tinta.js`:
   - en `textura()`: `rt.isXRRenderTarget = true; rt.texture.internalFormat = "RGBA8";`
   - al leer el color en el sombreador: pasarlo de color de pantalla a luz lineal (la línea está en `CAMBIOS`);
   - en `quiebre()`: `vec2 q = floor(dir * r + 0.5) * uPx;` y leer en `vUv + q` y `vUv - q`.
   Al integrarlo, `tinta-deluxe.js` lo nota, avisa en la consola y deja de actuar: entonces se quita. `flama.js` (`uLineal`) ya se apaga sola.
8. **`kit/npr.js`: la trama del cambio de nivel solo durante el cambio.** Cada pixel revisa `uVela` siempre, y en un celular eso impide
   descartar lo que queda atrás. Separación la quita en ligera (`soloLigera`). Lo mejor sería encenderla solo mientras dura el cambio.
9. **`kit/toques.js`: `elegirToque` mide todas las piezas en cada punto.** El kit pregunta por 48 puntos en cada toque. Separación ahora
   le pasa solo las piezas chicas y cercanas al dedo, medidas una vez por cuadro.

10. **`medir-arranque.mjs`: comprimir también los `.glb`.** GitHub Pages sí los manda comprimidos: `balanza.glb` del sitio publicado pesa 65 KB y
    viajan 30 (revisado el 23 dic). El medidor los manda enteros y a separación le suma cerca de medio segundo que no existe. Es agregar
    `glb` a la lista de extensiones de `atender`. Cambia los números de todas las piezas; por eso no lo toqué y reporto las dos medidas.

11. **A D, `suites-cambiadas.mjs`:** `probar-maitl-intencion.mjs` ya prueba también el mechero. Falta que corra cuando cambien
    `mechero/tacto.json` o `mechero/mandos.js`; hoy solo corre si cambia la prueba. No lo toqué porque ese cambio dispara todas las suites.
    Lo mismo para `mechero/probar-gas.mjs` (node) cuando cambien `quemador.js`, `valores.js` o la calibración del gas.

12. **A D, Ollin (`termico.js`): llamarada también por arriba de 9.5 %.** Hoy el evento sale solo entre 2.1 % y 9.5 %. Con más gas no pasa
    nada, y eso enseña mal: la orilla de la nube se mezcla con aire y sí puede prender. Pedido del coordinador: que por arriba del límite
    inferior siempre haya llamarada, y que `gas_inflamable` (o un campo nuevo) lo diga igual. Mientras, `quemador.js` conserva ahí la
    regla de antes; está marcado con `shortcut:` y se quita cuando esto llegue.

13. **A D, Ollin: una acción para derramar a la mesa.** Cuando el agua brinca del tubo, la masa y su calor deben salir de la mesa simulada.
    Hoy `mechero/tubo.js` la vierte en un objeto «salpicadura», marcado con `shortcut:`. Pedido: `derramar(objeto, { masa_g })`, con su
    renglón en los libros de masa y energía. También: `probar-tubo.mjs` (node) debe correr cuando cambien `tubo.js` o `quemador.js`.

14. **A E, «¿Por qué?» del mechero y de separación.** Ya está conectado, solo donde el texto cuenta algo que el alumno acaba de ver. Pedidos:
    - **Gas (`huele_a_gas`): resuelto el 24 dic.** El texto de E ya dice «Avisa a tu maestro y sal»; se trajo sin cambios y el error `fuga` lo abre.
    - **`dentro_del_cono`:** su texto cuenta también que arriba de la punta se puso al rojo, y al cometer el error eso todavía no pasó. No está conectado.
    - **Los que salen al terminar un paso del mechero** (gas, aire, azul, caliente, t_mover, t_inclinar) cuentan el error, no lo que se hizo bien.
      Solo salen con su error. En separación, igual con `guia`, `verter`, `hervir`, `bajar` y con el error `no_disolvio`.
    - Marcar `"conectado": true` en `contenido/por-que/mechero.json` y `separacion.json`.
    - En `probar-por-que.mjs` cambié un renglón: antes exigía que ninguna pieza estuviera conectada; ahora permite mechero y separación.
15. **A E, Amatl: `hallazgo()` con un lienzo 3D sale en blanco.** Espera a la base antes de copiar la imagen, y para entonces el lienzo ya se borró. La receta
    dice que basta llamarlo en el mismo cuadro. `mechero/hallazgos.js` copia el lienzo antes; lo mejor sería que `hallazgo()` lo copie al entrar.
16. **A E, Tlamatini: una predicción se salta sola** si la condición del paso `compara_tras` ya se cumplía desde antes (algo que pasó en un paso
    anterior). En mis dos piezas lo arreglé en la condición del paso; conviene que la receta lo avise.
17. **Resuelto por D el 24 dic (`d9c2d996`); C lo trajo a su rama tal cual.** Era: **que las pruebas del kit vean la interfaz 1.0.** Mechero, separación y balanza ya enlazan `../../interfaz/fundamentos.css`, que está
    fuera de `plantilla/interactivos`. Las pruebas que sirven esa carpeta responden 404 y revisan la página sin sus colores ni medidas. En
    `probador.mjs` (`arrancar`): si la ruta empieza con `/interfaz/` o `/pagina/`, buscarla en `join(raiz, "..")`. Lo mismo en las que tienen
    servidor propio y abren mis páginas: `medir-arranque`, `revision-uso`, `probar-kit`, `probar-por-que`. En mis cuatro capturas ya está.
18. **A A, al pasar el kit a la interfaz 1.0:** en mis tres páginas ya están `fundamentos.css`, `puente.css` y `<body class="ax" data-tema="claro">`. Si el
    kit los enlaza, avísame y los quito. `piezas.css` no se puede enlazar todavía: el HTML del kit usa `.sobre`, `.aviso`, `.boton`, `.principal` y `.estado`
    con otro sentido.
19. **A A, Maitl (`kit/tacto.js`): falta un material para polvos.** La tabla tiene vidrio, porcelana, metal, madera, papel, plástico, hule y piedra. En
    `balanza/tacto.json` la sal va como «piedra», con su nota «verificar». Afecta cómo suena y cómo se siente al apoyarla, no su peso.
20. **Aviso a A · toqué `probar-ollin.mjs` (24 dic, con permiso de Gato).** Agregué `mechero/tubo.js` a `CONECTADAS`: el agua del tubo ya sale de Ollin y por eso
    salía rojo `ollin-node`. `probar-ollin.mjs` pasa. Te toca revisar que la pieza no escriba números propios; su prueba es `probar-tubo.mjs`.
21. **Aviso a E · toqué `probar-por-que.mjs` (24 dic, con permiso de Gato).** En las piezas reales, si la página ya trae su «¿Por qué?» (`__mechero.porque()` o
    `__separacion.porque()`), la prueba usa ese y no pone un segundo. No cambia ninguna comprobación. Se sube cuando pase en Chrome.

### Para saber
- **`flama.js` y `quemador.js` tienen un dato nuevo, `obstaculo`:** la altura de lo que está sobre la flama. La usan mechero, separación y
  termómetro. Quien no lo pase ve la flama de siempre. Balanza también incluye `quemador.js`, así que su armado cambió, no su conducta.
- **La página del mechero ya no pide `mechero.glb`**, sino los tres niveles de `niveles.json`. El archivo sigue ahí.

**De D (integración ronda 1, 24 dic):** en `integracion/ronda-1` toqué `mechero.js` (no toma piezas mientras `CAM.pasando()`;
el temblor del aire queda apagado en ligera por orden del coordinador), `ph.js` (lo mismo del pellizco) y
`captura-mechero.mjs` (espera temblor solo en alta). Detalle en `docs/carriles/D.md`.
Además anoté como intermitentes (solo GitHub, 3 de 5, dueño C) tres fallas del Guíame de separación que se queda en un paso
aunque la acción ocurrió («gas», «sal», «masa2»): evidencia en `fallas-conocidas.json` y en `docs/carriles/D.md`.
También quedaron como intermitentes de máquina lenta (solo GitHub): «pesar la cápsula caliente: el fiel tiembla», «errores quedan
contados en la evidencia» (separación) y «fuera de la flama el alambre se enfría poco a poco» (mechero). Evidencia en la lista.
22. **Aviso a A y a quien lleve las pruebas del kit · el mechero cambió de entrada (24 dic, etapa 1 de la pieza modelo).** Ya no abre con tarjetas: abre con la flama
    amarilla y el collarín, y «Controles alternativos», «Prepárate», Conocer y Ponte a prueba viven dentro de `#mas`. Las pruebas que buscan `#alternativos > summary`
    a la vista (`probar-alternativos.mjs`, `probar-navegacion.mjs`, `revision-uso.mjs`) tienen que abrir antes «Más»; con `?captura=1` la entrada se salta. En deluxe
    ya no hay contornos de tinta: `probar-tlahcuilo.mjs` no debe buscarlos en esta página. No corrí esas suites; no las doy por buenas.
23. **Aviso a F · la pared del laboratorio del mechero sale de tu portada (`diseno/pagina`, 7cd8bb28).** Es `mechero/laboratorio.webp`, desenfocada y a 1024 px. El crédito es tuyo.
24. **A D, Ollin: la temperatura en un punto de la flama** (del prototipo «Dentro de la flama», rama `prototipos/C-flama`). Hoy la flama es una sola zona caliente y
    dentro del cono también calentaría. Hace falta separar dentro del cono (300 a 350 °C), punta (1200 a 1500 °C) y envoltura, y dar el alto del cono según el gas.
    Fuentes en el `LEEME.md` del prototipo.
25. **A quien lleve Tlahcuilo: volúmenes que la cámara atraviese** (flama, vapor, humo). El prototipo trae su propio dibujo porque el motor pinta superficies.
26. **A quien lleve Caquiztli: un sonido «desde adentro».** El mismo rugido, apagado, cuando la cámara cruza una pared. Hoy solo se puede bajar el volumen.
27. **A D, Ollin: el fiel de la balanza tarda más con cargas altas.** Con 250 g se queda quieto en 5 a 6 s y con 610 g en 9 a 11 s; con una moneda, en 3.3 s
   (`plantilla/interactivos/balanza/probar-mesa.mjs` y la práctica en Chrome, 24 dic). Las balanzas de tres brazos traen freno magnético: conviene más freno cuando hay más carga. No bloquea.
28. **A quien lleve `interfaz/`: el desenfoque de los paneles sobre un lienzo que se mueve.** Sin tarjeta de video cuesta tanto como el dibujo de la flama
   (43 contra 65 ms por cuadro). `data-nitido` ya lo quita; convendría que el kit lo pusiera solo cuando baja la calidad automática, para todas las piezas.
29. **A D, al unir `conectar/separacion` y `conectar/balanza`:** anotar `separacion/mesa.js` y `balanza/mesa.js` en `CONECTADAS` de `probar-ollin.mjs`. Sin eso marca 1 MAL
   en cada rama (visto en separación, 24 dic; lo demás de esa prueba pasa). Las dos ramas también cambian la misma línea de `contenido/misterios/LEER.md`: se rehace con
   `node contenido/misterios/revisar.mjs --pagina`.
30. **A D, `kit/demo.css` y la interfaz, vistos en separación en celular (24 dic):** tres cosas que se repiten en toda pieza que use esas clases.
   a) `.cajon .cerrar`: al bajar en un cajón largo (Resumen), la cruz queda encima de los números de la derecha.
   b) `.vistas button[data-vista="completa"]`: siempre lleva fondo, y con la interfaz clara «Ver todo» parece elegida junto con la vista que sí lo está.
   c) El título de la pieza va sin fondo: una pieza alta (la varilla del soporte) pasa por detrás de las letras.

31. **A D, `kit/manos.js`: la mano «der» es una izquierda (24 dic; lo encontró F). No cambiar hasta que Gato decida.**
    El error es de C y viene de `mano.py`: dedos a +Y, palma a −Z y pulgar a +X, con el letrero de «mano derecha». Una derecha así lleva el pulgar a −X.
    `mano2.glb`, `personaje.glb` y `personaje-ligera.glb` lo heredaron. Con `lado: "izq"` sale el espejo, que es una derecha.
    Propuesta: no tocar las mallas; invertir el signo de `raiz.scale` en `crearManos`, un solo lugar. El punto de agarre ya sigue ese signo; los ejes de las posturas (`cv_*_eje`) y `LADO`, en `orientarEje`, no lo siguen: hay que reflejarlos.
    Después hay que volver a ver cada pieza con mano, porque el pulgar cambia de lado en todos los agarres. F ya intercambió los lados en su prototipo: si se corrige el kit, F quita su intercambio.
32. **A D, `kit/paneles.js`: un aviso tapa la instrucción de Guíame (24 dic, visto en la balanza a 412).** `acomodarAviso` solo respeta `.paso-texto` cuando la tarjeta trae `data-tlamatini`; en los demás pasos el aviso cae sobre el texto.
    En la balanza se resolvió con la clase `lectura` en `#paso-texto`, sin tocar el kit. Si se confirma en Chrome, conviene quitar esa condición en el kit para todas las piezas.
