# Catálogo de arquitectura de Tenochtitlan (noviembre de 1519)

Las once construcciones que tiene que llevar la maqueta, cada una con:

- materiales
- techo
- medidas
- dónde se ubicaba
- fuente con página

Es la regla de `maqueta.py` (forma «barrio con detalle», elemento `barrios_detalle` de `datos.json`) para toda la ciudad. Se probó primero en una zona al oriente del recinto. Las claves de fuente son las de `datos.json → fuentes`, donde están el título completo y la liga.

**Cómo leerlo**

- **Medida directa:** la fuente da el número.
- **Supuesto:** el número es nuestro. Va en `medidas_sin_fuente` y, cuando es la forma entera, el elemento se pinta en gris.
- Las páginas son las del impreso, salvo que diga «p. del PDF».
- En Cortés (HC1520, ed. México 1870, en Wikisource), el índice del PDF es la página impresa + 11.
- En Smith 1999 (SM1999), la página impresa es la del PDF + 132.

**Ojo:** varias medidas de casas salen de Yautepec (Morelos), no de la isla. Smith y sus coautores dicen que en Tenochtitlan las casas eran pequeñas, «like those in Morelos» (SM1999, p. 148). Se usan con esa advertencia.

## 1 · Casa de adobe con techo de paja (macehualtin)

- **Materiales:** muros de adobe sobre un cimiento de piedra de dos hileras, de 0.60 m de ancho en promedio. Se encontraron restos de adobe disuelto junto a los muros (SM1999, p. 145, Yautepec).
- **Techo:** de paja, a dos o cuatro aguas. Sahagún menciona techos de paja en punta y techos planos de vigas (SM1999, p. 147). La Relación de Totolapan (1579) dice: «The houses are built of adobe bricks, covered with straw roofs. Some have flat roofs» (SM1999, p. 147). Lejos del centro, «lo usual serían los jacales», con techo de paja (VG1990, p. 22 del PDF).
- **Medidas:** una sola pieza. Las casas comunes medían 16, 40 y 58 m² (SM1999, tabla 1, p. 145), con una media de 26 m² (SM1999, p. 149). Las casas sobre plataforma baja tenían unos 0.40 m de alto (SM1999, p. 146).
  - Supuesto: de 4 a 7.5 m de frente y de 3 a 4.2 m de fondo, con muro de 2.0 a 2.4 m.
- **Dónde:** en toda la isla, cada vez más hacia las orillas (VG1990, p. 22 del PDF).
- **En la maqueta:** `casa_suelta(..., azotea=False)`. Tiene cimiento, muro, puerta hacia el patio y techo de paja a dos o a cuatro aguas al azar.

## 2 · Conjunto cercado: varias casas techadas alrededor de un patio

- **Materiales:** muro bajo de adobe alrededor del solar. Adentro, casas sueltas de una pieza y patio de tierra apisonada.
- **Techo:** el de cada casa, de paja o de azotea.
- **Medidas:** cada solar tenía «superficies que iban desde los 100 a los 500 metros cuadrados; cada área estaba ocupada por una o varias casitas en su interior que raras veces daban a la calle ya que por lo general, tenían la fachada hacia el patio»; las construcciones estaban «formadas de una sola pieza» (VG1990, p. 48 del PDF, citando a Calnek 1974). «Most of the commoner houses in Tenochtitlan were small structures arranged in walled compounds» (SM1999, p. 147).
  - Supuesto: solar de 17 × 17 m (289 m²), barda de 1.8 m y entrada de 1.4 m hacia la calle.
- **Dónde:** en los barrios de casas, en manzanas entre calles de tierra y canales (HC1520, p. 143).
- **En la maqueta** (regla de realismo del 18 dic; todo es supuesto salvo lo que dice la fuente de arriba):
  - Cada solar lleva de 1 a 4 casas (pesos 10, 35, 35 y 20 %). Primero van en los lados que no dan a la calle; la cuarta, junto a la entrada.
  - Las casas tienen distinto frente (3.5 a 8.5 m) y fondo (2.8 a 4.8 m).
    - 30 % van giradas de 3 a 14°.
    - 30 % van despegadas de la barda hasta 1.6 m.
    - Ninguna se encima con otra ni tapa el paso de la entrada.
  - El cercado tiene retiro distinto en cada lado (0.3 a 2.2 m) y barda de 1.5 a 2.1 m.
    - 12 % de los solares tienen dos cercados angostos.
    - 7 % están vacíos: huerta o tierra con un árbol.
  - El patio es irregular: un piso recortado al azar en cada lado, más el paso desde la entrada.
  - Hay un altar en 15 % de los solares (gris) y un temazcal en 8 % (supuestos; antes 30 y 20 %, bajados por la revisión de A, A11: con 20 370 solares salían unos 4 000 temazcales).
  - Hay un sorteo por solar con semilla fija ([1519, barrio, manzana, solar]). Así ninguna manzana se repite, y una manzana sale igual se arme la zona de prueba o la ciudad entera.

## 3 · Casa de azotea de cal y canto (más cerca del centro)

- **Materiales:** muros de piedra y adobe encalados. Hacia el centro, las casas eran de «cal y canto» y «estaban constituidas por varias dependencias en torno a un patio» (SL1992, p. 27).
- **Techo:** plano (azotea), de vigas, con losa y pretil. «Si en verdad los techos planos predominaban en el centro de la ciudad, la construcción debe haber sido de relativa buena calidad» (VG1990, p. 22 del PDF). Cortés confirma que había azoteas en la ciudad: «las paredes de unas azoteas» (HC1520, p. 192). Las de los señores tenían «muy gentiles verjeles de flores […] así en los aposentamientos altos como bajos» (HC1520, p. 151-152).
- **Medidas:** sin medida en las fuentes.
  - Supuesto: el mismo tamaño que la casa común, con muro de 2.6 a 3.1 m, losa de 0.25 m y pretil de 0.35 m.
  - En los solares de nobles, crujías de 5 a 7 m de fondo y 3.6 a 4.4 m de alto, sobre una plataforma de 0.4 m. Todo en gris.
- **Dónde:** cuanto más cerca del centro, más azoteas (VG1990, p. 22 del PDF; SL1992, p. 27). La fuente no dice a qué distancia.
  - Supuesto, la proporción: la distancia se mide al templo mayor más cercano (Tenochtitlan o Tlatelolco).

    | Distancia | Casas de azotea | Casas de paja |
    |---|---|---|
    | hasta 300 m | 80 % | 20 % |
    | 800 m | 53 % | 47 % |
    | 1 300 m o más | 25 % | 75 % |

    Entre 300 y 1 300 m baja en línea recta. Las fuentes solo dicen que había más azoteas al centro y jacales lejos (VG1990, p. 22 del PDF; SL1992, p. 27), sin números.
  - El piso de 25 % (antes 5 %) sale de la revisión de A (A7): en la tercera carta, Cortés pelea calle por calle contra gente en las azoteas, lejos del centro. En la calle «habia infinitos dellos peleando con mucho corazon desde las azoteas» (HC1522, p. 338), y «dejamos puesto fuego á las más y mejores casas de aquella calle, porque cuando otra vez entrásemos, dende las azoteas no nos hiciesen daño» (HC1522, p. 341). La cifra sigue siendo supuesto. Las chinampas siguen con jacal (§9).
- **En la maqueta:**
  - `casa_suelta(..., azotea=True)`.
  - Los solares de nobles (`barrio_nobles`) tienen cuatro crujías con entrada a la calle, dos puertas por crujía al patio y árboles en el patio.

## 4 · Palacio

- **Materiales y techo:** Cortés no describe los materiales de las casas de Moctezuma: dice que no puede describirlas (HC1520, p. 155). De otra casa del señor dice: «Tenia una casa poco menos buena que esta, donde tenia un muy hermoso jardín con ciertos miradores […] En esta casa tenia diez estanques de agua» (HC1520, p. 156). En la casa de las aves de rapiña había «un gran patio losado de muy gentiles losas, todo él hecho á manera de un juego de ajedrez» (HC1520, p. 157).
- **Medidas:** el perímetro de las Casas Nuevas tiene fuente:
  - al norte, Moneda;
  - al sur, Corregidora;
  - al oriente, Correo Mayor;
  - al poniente, la Plaza de la Constitución.
  - «La extensión original era hasta la actual calle de Venustiano Carranza» (HP2016, pie de la fig. 2, p. 152-161).
  - Se extendía hasta el edificio de la Suprema Corte (INAH_PN, página web sin paginar).
  - Patios y crujías: sin medida.
- **Dónde:** al sur del recinto, bajo el Palacio Nacional.
- **En la maqueta:** `palacio_moctezuma` (plataforma con límites con fuente) y `palacio_moctezuma_patios`: la forma sin fuente (guía «sin_fuente»), el color supuesto (ver «Color supuesto»). La zona de prueba no lo toca.
- **Sin verificar:** el plano del palacio en el Códice Mendoza (f. 69r). No se encontró una fuente académica abierta con página.

## 5 · Templo (Templo Mayor)

- **Materiales:** núcleo de relleno con piedras gruesas en los cuerpos, cabezas de serpiente de basalto al pie de las alfardas (LL2019, p. 206 y 210). Pisos, muros y escalinatas iban aplanados: la arena y la cal «were used to make plaster and stucco coverings for floors, walls and staircases of all stages of the building» (LL2019, p. 209). El color de ese aplanado no lo da: solo el de las serpientes de la plataforma, «recubiertos de estuco», azul la del norte y ocre la del sur (LLA2011, p. 67).
- **Techo:** dos capillas con almenas (LL2019, tabla de la p. 220): Huitzilopochtli al sur y Tláloc al norte.
- **Medidas:** medía «exactamente 78 metros en su base de norte a sur y 83.6 metros de este a oeste», con unos 45 m de alto, en cuatro cuerpos superpuestos, con doble escalinata al poniente (LL2019, p. 206).
  - Otra medida: 84 × 77 m (BR2018, p. 32-35).
- **Dónde:** al centro del recinto, de 500 m por lado (BR2025, p. 10; GL1978, p. 23).
  - **Lados del recinto (revisión de A, A3):** en la maqueta miden 432, 335, 436 y 395 m. LLA2011 (p. 66) estima «unos 460 m» norte-sur y «cerca de 430» este-oeste. **Se quedan así**, y el porqué tiene fuente: las esquinas salen de las calles que BR2025 (p. 10) da como límites (González Obregón y San Ildefonso al norte, Correo Mayor y El Carmen al oriente, Brasil y Monte de Piedad al poniente, y al sur «la parte norte del Palacio Nacional»). El lado oriente es el corto porque el límite sur se tomó en Moneda, donde empieza el Palacio Nacional. Si se corriera al sur hasta los 460 m, la plataforma se metería en el palacio de Moctezuma, que la maqueta pone en todo el Palacio Nacional. Los 500 m de BR2025 y GL1978 son redondeo.
  - **Adoratorios menores (revisión de A, A8):** Cortés cuenta «bien cuarenta torres muy altas y bien obradas» dentro del circuito del templo (HC1520, p. 148), y A cita el apéndice del libro II de Sahagún (78 construcciones; sin verificar aquí). Se agregaron 8 adoratorios en gris (`adoratorio_recinto_1` a `_8`), de 14 × 14 × 4 m, donde la plaza queda libre, lejos de los edificios y de los pasos de cada puerta al Templo Mayor. Lugar, tamaño y forma son supuestos. Una regla anti-IA dice que el resto de la plaza va vacío. No se encontró en línea una fuente abierta con el lugar del templo de Tezcatlipoca, del Coateocalli ni del de Cihuacóatl: quedan pendientes.
- **En la maqueta:** `templo_mayor`, sin cambios.

## 6 · Adoratorio (templo de barrio y altar de patio)

- **Materiales y techo:** sin fuente abierta que los describa. Cortés: «Hay en esta gran ciudad muchas mezquitas ó casas de sus ídolos, de muy hermosos edificios, por las colaciones y barrios della» (HC1520, p. 147). Confirma que había templos en los barrios, pero no da medidas.
- **Medidas:** sin medida.
  - Supuesto del templo de barrio: dos cuerpos de 16 × 16 × 2.5 m y 11 × 11 × 2 m, escalinata al poniente y un adoratorio de 6 × 5 × 2.6 m con techo de paja, sobre una plaza que ocupa una manzana.
  - Supuesto del altar de patio: 1.1 × 1.1 × 0.9 m.
  - Todo en gris.
- **Dónde:** uno por barrio, según Cortés; el lugar es supuesto (en la zona de prueba, la manzana más cerca de x 600, y −30).
  - En toda la ciudad van 39, uno por celda de 450 m: **el número sale de la celda, no de la ciudad** (revisión de A, A9). Caso (1956, «Los barrios antiguos de Tenochtitlan y Tlatelolco») ubica los barrios con nombre y cada calpulli tenía su templo; ubicarlos así queda pendiente.
- **Sin verificar:** el momoztli (altar de cruce de calles) y los adoratorios de barrio con medidas del INAH. Hay placas en Tlatelolco que hablan de un «momoztli o altar de barrio», pero no son fuente académica.

## 7 · Temazcal

- **Materiales:** «de planta rectangular, de 5 m de largo por 2.98 m de ancho, aproximadamente, con una orientación norte-sur, constituido por un núcleo de tierra compacta o adobes con pequeñas […] piedras de tezontle, recubierto con una capa de estuco» (VA2021, p. 4-5).
- **Techo y forma:** adentro, «la banqueta oeste» y un ducto de desagüe; la pared sur «tenía una laja a manera de dintel» (VA2021, p. 5). El hornillo estaba «en la parte norte del temazcal, pero por fuera de la habitación» (VA2021, p. 5). La bóveda no tiene descripción en la fuente.
- **Medidas:** 5 × 2.98 m de planta (medida directa).
  - Supuesto: alto de 1.5 m, bóveda baja de 0.5 m y hornillo de 0.9 × 0.9 × 1.0 m.
- **Dónde:** se halló en Talavera 24, La Merced, en el antiguo barrio de Temazcaltitlan, parcialidad de Teopan (VA2021, p. 4). En la maqueta va dentro de los solares, junto a la barda de la calle.
- **Sin verificar:** la forma según Sahagún y el artículo «El temazcal arqueológico» (Arqueología Mexicana 74).

## 8 · Canal con embarcadero

- **Materiales:** muros de piedras careadas y escalinata. El embarcadero de Tlatelolco mide «4.8 metros por 3.1 metros», con «piedras careadas de mayor tamaño que constituyen los muros y una escalinata para descender al cuerpo de agua» (INAH_170, p. 2 del PDF). En Chapultepec hay un posible muelle de «40 pilotes de madera» (INAH_718, p. 2-3 del PDF), fuera de la isla.
- **Medidas:**
  - Canales de la ciudad: de 0.40 a 2.20 m, con 1.10 m de promedio (CF1997, p. 11).
  - Canales de Tlatelolco: de 1 a 8 m (INAH_170, p. 2 del PDF).
  - Embarcadero: 4.8 × 3.1 m (medida directa).
- **Dónde:** calles «la mitad de tierra, y por la otra mitad es agua, por la cual andan en sus canoas» (HC1520, p. 143). El embarcadero de la fuente está en Eje 2 Norte y Lerdo de Tejada (Tlatelolco).
  - Supuesto: uno al final de cada calle este-oeste, en la orilla de las chinampas. Va en gris.
- **En la maqueta:** el muelle es un bloque de piedra con cuatro escalones que baja al agua, con dos canoas amarradas.

## 9 · Chinampa

- **Materiales:** tierra de relleno contenida con piedras y estacas de ahuejote: «las cercaban con piedras y se plantaban estacas de ahuejote que también ayudaban a contener dichas piedras y el núcleo de las chinampas». Arriba había surcos de unos 10 cm (INAH_CHIN, página web sin paginar).
- **Techo:** la casa de la chinampa es un jacal de paja (casa 1). Hacia las orillas había casas «construidas dentro de las chinampas» (SL1992, p. 27).
- **Dónde (revisión de A, A6):** franjas en las orillas sur y oriente de Tenochtitlan, y desde el 19 dic también en la poniente (Moyotlan y Cuepopan, 300 m) y en la norte de Tlatelolco (300 m). A cita a Calnek 1972 («Settlement pattern and chinampa agriculture at Tenochtitlan», *American Antiquity* 37(1)), que pone chinampas alrededor de los barrios de toda la isla; no se verificó aquí. Los anchos son supuestos.
- **Medidas:** «oscilan entre los 6 y los 26 m de longitud, 2 a 2.50 m de ancho y una altura máxima de 90 cm», en cuadretes alternados norte-sur y este-oeste (AM184, p. 46-55; la página exacta dentro del artículo no está anotada). Otras chinampas miden de 26 a 36 m por 2 a 8 m (INAH_CHIN).
- **Dónde:**
  - Ateponazco, en Lorenzo Boturini 258 (col. Tránsito), dentro de la isla (AM184).
  - Hacia las orillas (SL1992, p. 27).
- **En la maqueta:**
  - Cada solar de chinampa lleva un jacal con techo de paja en lugar de la caja gris. No van en fila:
    - se mueven hasta 4 m a lo largo de la orilla y hasta 1.5 m hacia adentro;
    - giran hasta 15°;
    - en 25 % de los solares son dos jacales y en 10 % ninguno.
  - Hay un temazcal en 8 % de los solares y un árbol en la mitad.
  - **Ahuejotes** en la orilla de las tiras (la fuente: estacas de ahuejote en la orilla, INAH_CHIN). Supuesto: en 18 % de las orillas, separados de 4 a 11 m, de 5.5 a 11 m de alto. Forma supuesta; el color es supuesto (ver «Color supuesto»).
  - Hay canoas o remeros en el canal de 4 m.

## 10 · Calzada con cortes y puentes

- **Materiales:** terraplén de tierra y piedra. En las aberturas por donde cruza el agua «hay sus puentes de muy anchas y muy grandes vigas juntas y recias y bien labradas; y tales, que por muchas dellas pueden pasar diez de caballo juntos á la par» (HC1520, p. 143).
- **Medidas** (CF1997, p. 6-7):

  | Calzada | Ancho | Espesor |
  |---|---|---|
  | Iztapalapa | unos 20 m | 1.6 m en total |
  | Tacuba | unos 22 m | sin dato |
  | Tepeyac | 10 a 11 m | 1.8 m |

  - Tlacopan medía media legua (de 2 100 a 2 500 m), «de trecho en trecho presentaba cortaduras, sobre las cuales estaban instalados puentes» (GL1978, p. 21).
  - **Largo de la de Tlacopan (revisión de A, A4, corregido el 19 dic):** de la puerta poniente del recinto a Popotla (OSM) hay 4.8 km, y GL1978 (p. 21) da media legua. Popotla queda donde está, así que la media legua se toma como el tramo sobre el agua: 1.2 km van sobre la isla, 2.3 km sobre el agua y 1.3 km sobre tierra firme. Para eso la orilla poniente se movió: su vértice ya no es Popotla sino el punto de la calzada a 2.3 km de la isla (supuesto; no verificado con Cortés ni con CF1997).
  - **Ancho de la de Iztapalapa (revisión de A, A10):** se deja el de CF1997 (unos 20 m, arqueología). La cita de Cortés que A recuerda («dos lanzas jinetas») no está verificada.
  - Cortadura de Xoloc, «casi a la salida de la ciudad» (GL1978, p. 22).
- **Dónde:** de las puertas del recinto a Iztapalapa (sur), Tlacopan (poniente) y Tepeyac (norte) (GL1978, p. 21-22).
- **En la maqueta:** `calzada_*`, `corte_xoloc` y `puentes_tlacopan`. El número, el lugar y las vigas de los puentes van en gris.

## 11 · Acueducto

- **Materiales:** dos caños de argamasa sobre la calzada. Por uno viene el agua y el otro va vacío para cuando limpian el primero. Los caños son «tan anchos como dos pasos cada uno» y «altos casi como un estado». En las cortaduras, el agua pasa «por unas canales tan gruesas como un buey» (HC1520, p. 152). El caño viene por la calzada «más grueso que el cuerpo de un hombre» (GL1978, p. 19-20, Conquistador Anónimo).
- **Medidas:**
  - Terraplén de Chapultepec: unos 12 m de ancho, rumbo noreste-suroeste (CF1997, p. 6-7).
  - Supuesto, en gris: los caños en metros («dos pasos» ≈ 1.4 m, «casi un estado» ≈ 1.6 m).
- **Dónde:** de Chapultepec a la ciudad, sobre el terraplén que se une a la calzada de Tlacopan (GL1978, p. 21).
- **En la maqueta:** `acueducto_chapultepec` y `acueducto_chapultepec_canos`.
  - Los caños van en blanco de cal como supuesto (revisión de A, B4: en gris se leían como carretera). La regla común anti-IA dice que son caños de argamasa, no un camino.
  - **Ronda 4 (revisión de A, R2):** seguían leyéndose como carretera, porque eran dos canales abiertos con piso de 30 cm sobre un terraplén gris violeta de 12 m. Ahora el cuerpo es macizo, de argamasa blanca: 3.1 m de ancho (dos caños de «dos pasos» y la separación) hasta 0.9 m. Encima van los dos canales, de 0.7 m de hondo, con paredes hasta 1.6 m («casi un estado»); uno lleva agua. El terraplén va en el color de tierra de las calzadas (CF1997 lo llama terraplén). Las medidas en metros siguen siendo supuesto.
  - **Cerro de Chapultepec** (`cerro_chapultepec`, revisión de A, A2): el acueducto nace al pie de una colina (GL1978, p. 19-20). El relieve de INEGI de 250 m no lo distingue: lo deja a unos 30 m sobre el lago y pegado a las lomas del poniente. Supuesto: un domo redondo de 520 m de ancho y 45 m de alto, 260 m al suroeste del nacimiento del acueducto. Va con el color y la clase del relieve.
  - El Tepeyac y el cerro de la Estrella sí salen en el relieve: unos 180 m sobre el lago, junto al Tepeyac (sierra de Guadalupe), y 185 m en la Estrella.

## Retícula deformada lejos del centro (revisión de A, A5)

- Hasta 800 m del templo mayor más cercano (Tenochtitlan o Tlatelolco), la retícula es la del Templo Mayor (SP2000). Desde ahí, calles, canales, manzanas, chinampas y el suelo de la isla se mueven poco a poco, hasta ±14 m a partir de 1 400 m, en ondas de 540 a 620 m. Así las calles se tuercen hasta unos 8°. Junto a las calzadas (menos de 30 m, creciendo hasta 110 m) no se mueve nada.
- **Supuesto.** A cita a Calnek 1972: hacia las orillas el trazo seguía chinampas y canales; no se verificó aquí. El mismo campo se aplica en `maqueta.py` (`deformar_xy`) y en el nivel medio del 3D (`mosaicos.py`).

## Pueblos de la orilla (revisión de A, C4)

- Iztapalapa, Tlacopan (Tacuba), Tepeyacac y Coyoacán llevan cada uno una mancha de 55 casas bajas en gris, en un radio de 380 m y solo en tierra firme (`pueblo_*`). Así la orilla no se ve vacía desde la parada calzada ni en los vuelos.
- Los tres primeros existen por GL1978 (p. 21-23), donde llegan las calzadas y el albarradón. Coyoacán lo pide A, sin cita verificada en la lista. El lugar sale de OSM; el número, el tamaño y la forma de las casas son supuestos.
- En el 3D van en los niveles medio y lejos.

## Color supuesto (palacios, casas de nobles y árboles)

Antes salían en gris (gris = forma sin fuente), y en el recorrido 3D se veían como bloques sin color. La forma sigue
sin fuente y la guía (`guia.png`) la sigue marcando «sin_fuente» para que la IA no invente relieves. Pero en
`color.png` y en el 3D llevan este color (`maqueta.py → COLOR_SUPUESTO`):

| Qué | Color | De dónde |
|---|---|---|
| Muros de palacios (`palacio_*`) y casas de nobles (`barrio_nobles`, `barrios_detalle_nobles`) | el de la azotea encalada (232, 224, 204) | Hacia el centro las casas eran de «cal y canto» (SL1992, p. 27). **Supuesto:** que los palacios y las casas de nobles llevaran el mismo aplanado de cal; ninguna fuente de la lista lo dice del palacio (Cortés no describe sus materiales, HC1520, p. 155). |
| Plataformas, cimientos, patios, azoteas y altares de esos mismos conjuntos | el de su tipo | Supuesto: el mismo color que esas partes tienen en las casas con fuente. |
| Calles (`*_calles`) | tierra apisonada (178, 156, 118), el color del tipo `calle` | **Supuesto** (revisión de A, B3): en gris se pintaban como asfalto. |
| Muros de las casas de azotea en toda la ciudad (`*_casas_azotea_casa`) | el de la azotea encalada | Hacia el centro las casas eran de «cal y canto» (SL1992, p. 27), y la maqueta pone la azotea donde va la cal y canto (§3). **Supuesto** (revisión de A, B6): que esos muros fueran encalados; los jacales de paja siguen en color de adobe. |
| Caños del acueducto (`acueducto_*`) | blanco de cal, el de la azotea | Cortés dice que eran «de argamasa» (HC1520, p. 152), sin color. **Supuesto** (revisión de A, B4): en gris se leían como carretera. Desde la ronda 4 (R2) el cuerpo es macizo y los canales van arriba; ver §11. |
| Recinto ceremonial: plataforma y alfardas del Templo Mayor, coatepantli, Ehécatl, calmécac, juego de pelota, cuauhxicalco, edificios A y B y los 8 adoratorios | el crema del cuerpo del Templo Mayor (226, 214, 190) | El Templo Mayor iba aplanado de cal en pisos, muros y escalinatas (LL2019, p. 209); el límite del recinto eran «cercas de cal y canto» según Bernal Díaz, citado en LLA2011, p. 69. **Supuesto:** el color crema (ninguna fuente abierta da el color del aplanado) y que lo demás del recinto iba aplanado igual (revisión de A, R1). Buscado sin hallarlo (20 dic): Cortés solo dice que las torres eran «bien obradas» y «labradas» de cantería y madera, sin cal ni color (HC1520, p. 148); el estudio de los aplanados de cal del Templo Mayor (Miriello et al., *Archaeometry* 53, 2011) no es de acceso abierto. En gris la IA lo pintaba como concreto. La forma sigue sin fuente (guía «sin_fuente»). |
| Templos Rojos norte y sur (`templo_rojo_*`) | el rojo de la capilla de Huitzilopochtli | Su nombre viene de su pintura roja (LL1993, p. 79-80). **Supuesto:** el tono. |
| Postes del tzompantli (`tzompantli_postes`) | madera, el color de los puentes | Postes de madera (INAH). **Supuesto:** el tono. |
| Escalinatas de los templos (`*_escalinata`) | el del cuerpo del templo | **Supuesto** (revisión de A, B8): iban estucadas como el resto. Las medidas siguen sin fuente. |
| Árboles de patio y de huerta, ahuejotes | verde de copa (70, 110, 60) | El ahuejote está en INAH_CHIN (estacas en la orilla de las chinampas, página web sin paginar), sin color. **Supuesto:** el verde de su follaje. |

## Relieve del horizonte (sierras y volcanes)

No es una construcción, pero sale en las guías y en el 3D:

- **De dónde:** Terrain Tiles en AWS (Mapzen/Tilezen, formato terrarium, zoom 10, unos 145 m por píxel), https://registry.opendata.aws/terrain-tiles/. Según la tabla de fuentes de Tilezen (docs/data-sources.md, zoom 10), en México los datos de tierra son del **relieve continental de INEGI (2016)**; en general, de **SRTM** (USGS).
- **Licencia:**
  - INEGI: licencia de libre uso de la información del INEGI.
  - SRTM: dominio público (USGS pide dar crédito).
  - Atribución que pide Tilezen: «Mapzen»; «Mexico terrain data source: INEGI, Continental relief, 2016»; «SRTM terrain data courtesy of the U.S. Geological Survey» (https://github.com/tilezen/joerd/blob/master/docs/attribution.md).
- **Cómo se hizo:** `fuentes/relieve.mjs` lo pasa a una rejilla de 250 m en metros de la maqueta, de la sierra de las Cruces al Popocatépetl (115 × 95 km), en `relieve/relieve.png` (16 bits, metros sobre el nivel del mar) y `relieve/relieve.json`.
- **Comprobación:** en el modelo, el Popocatépetl llega a 5 370 m, el Iztaccíhuatl a 5 180 y el Ajusco a 3 863. La rejilla suaviza las cimas: las alturas oficiales son unas decenas de metros más.
- **Supuestos:**
  - el lago a 2 240 m (la maqueta pone el agua en 0);
  - dentro del rectángulo del lago de la maqueta no se dibuja lo que queda a menos de 15 m sobre el lago (el fondo del valle, hoy ciudad);
  - el color, verde grisáceo con bruma hacia lo lejos;
  - el relieve es el de hoy, sin quitar presas, minas ni cortes de carretera (a 250 m casi no se notan).

## Vida en los patios (para la guía)

Se marca en `guia.png` para que quien pinte no invente dónde va. Todo es supuesto y va en gris en `color.png`.

| Qué | Clase en la guía | Dónde | Cuánto |
|---|---|---|---|
| Personas (de pie o sentadas) | persona (magenta) | en el patio, lejos de las casas | 45 % de los solares, de 1 a 3 |
| Ollas | mercancía (amarillo) | sueltas en el patio | de 0 a 3 por solar |
| Metate | objeto (cian) | junto a una puerta | 55 % de los solares |
| Comal sobre tres piedras | objeto | junto a una puerta | 35 % |
| Leña apilada | objeto | contra la barda del fondo | 50 % |
| Canoas y remeros | canoa (guinda) | en el canal de cada manzana | de 0 a 2 por manzana |

## Detalle cercano (11 paradas del recorrido 3D)

A menos de 300 m de la cámara de una parada (`datos.json → viaje`, el nivel «cerca» de `prueba-3d/RECORRIDO.md`), las casas llevan más forma. Lejos se quedan simples: una caja con su techo y una placa oscura de puerta.

| Pieza | Cerca | Fuente |
|---|---|---|
| Muro | cuatro muros de 0.4 m de grueso | supuesto: cabe en el cimiento de 0.6 m (SM1999, p. 145) |
| Puerta | vano abierto de 0.9 × 1.7 m con dintel y el cuarto oscuro detrás | tamaño supuesto |
| Escalón | piedra de 0.45 × 0.2 m al pie de la puerta | supuesto |
| Alero de paja | orilla gruesa de 0.22 m todo alrededor | supuesto |
| Azotea | vigas (morillos) que asoman 0.35 m bajo la losa, cada 0.75 m | techo «de vigas»: SM1999, p. 147; medidas supuestas |
| Cercado | jambas en la entrada | supuesto |
| Nobles | dos escalones para subir a la plataforma de 0.4 m | plataforma: SM1999, p. 146 |

## Templo de barrio y embarcaderos (regla para toda la ciudad)

- **Templo de barrio:** uno por celda de 450 m. Va en la manzana completa de casas más cerca del centro de la celda. Cortés dice que los había por los barrios (HC1520, p. 147), no cuántos: supuesto, en gris.
- **Embarcadero:** al final de cada calle este-oeste, si más allá hay agua o chinampas. Supuesto, en gris (medidas de INAH_170).

## Lo que se probó en la maqueta (zona de prueba)

**Zona:** lo que ve la cámara `zona-prueba-oriente`, desde el oriente a 45 m de altura, hasta las casas de los nobles junto al recinto. Tiene 538 solares de casas comunes, 28 de nobles y 46 de chinampas.

**Cómo se arma:** en las manzanas cuyo centro cae en la zona, `barrio_detalle()` quita el contenido de los solares del patrón (casas, bardas, puertas y jacales) y pone lo de este catálogo. No cambian:

- las calles, los canales, los puentes ni las canoas de los barrios;
- el sorteo del resto de la ciudad.

**Comandos**

- Guías para pintar:

  ```
  blender -b -P maqueta.py -- --solo=ninguna --sin-guardar --extra=zona-prueba/vista.json
  ```

  Las deja en `referencias/nuevas/zona-prueba-oriente/`.
- Render con aspecto pintado: `zona-prueba/pintado.py` (ver `zona-prueba/LEEME.md`).

**Tipos nuevos de la guía:**

- `techo_paja`: rosa en `guia.png`.
- `azotea`, `cimiento`, `altar` y `temazcal`: se pintan como muro.
- `patio` y `embarcadero`: se pintan como suelo.

**Aplicado a toda la ciudad (18 dic):** el elemento se llama ahora `barrios_detalle` y su zona cubre las dos islas y las chinampas: 20 370 solares (Tenochtitlan, Tlatelolco, nobles y chinampas del oriente y del sur), 39 templos de barrio y 2 108 solares con detalle cercano. La maqueta pasa de 2.2 a 6.65 millones de caras y se arma en 19 s. El trapecio de la prueba queda en `zona_prueba` y su vista sigue en `zona-prueba/`.
