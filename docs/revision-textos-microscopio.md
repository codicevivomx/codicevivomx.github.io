# Revisión de textos del microscopio

28 dic 2026, chat E. **Nada está cambiado: son propuestas para que Gato las vea.** Quien aplica lo aprobado es A.

- **Qué revisé:** `motores/ojos-y-manos`, commit `36efc3c5`: los ocho pasos, las explicaciones, los avisos, las 25 partes, las nueve muestras, las cinco preguntas, el cuaderno, la portada, las notas de las fotos y los ocho «¿Por qué?».
- **Cómo:** leí los textos en el código y, en cada fuente, el pasaje que cito, no la página completa. No jugué la pieza ni usé Chrome.
- **Cómo aprobar:** basta con decir los números. Ejemplo: «sí a 1, 2 y 4; la 3 no».

**Dónde se ve cada texto**
- **Hoy:** sale en la interfaz nueva, la de los ojos y las manos.
- **Antes:** sale en la interfaz anterior, que todavía usa la unidad «Lo vivo de cerca» y el enlace `?ojos=0`.
- **Guardado:** está escrito, pero aún no se conecta.

Los códigos como [OS-micro] llevan a la lista de fuentes del final.

## 1. Enseña algo equivocado

### 1. Las células «se acomodan como ladrillos» por una causa falsa · Hoy
- **Dónde:** último paso con la cebolla, al abrir «¡Ya se ven las células!» (`ojos.js`, paso `enfocar`).
- **Hoy dice:** «Cada cuadro alargado es una célula. Su pared la hace firme y por eso se acomodan como ladrillos.»
- **Qué falla:** la pared sí da firmeza y forma. Pero ser firme no es lo que las acomoda. Las células de una planta están pegadas por sus paredes y no cambian de lugar: el tejido toma su forma al crecer. Además, no son cuadros, son rectángulos.
- **Propuesta:** «Cada rectángulo largo es una célula. Las líneas que las separan son sus paredes, que les dan forma.»
- **Fuente:** [OS-célula] la pared le da soporte y forma a la célula. [Coen] las paredes pegadas impiden que las células migren, y no se reacomodan mientras crece la planta.

### 2. Pide buscar cosas que con el 4× no se pueden ver · Hoy
- **Dónde:** el mismo paso, con las otras ocho muestras. La práctica siempre se hace con el 4×, pero el texto sale de la guía de la muestra, escrita para el 10×, el 40× o el 100×.
- **Hoy dice, por ejemplo con el yogur:** «¡Ya se ve nítida!» y «Busca: bastoncitos (bacilos) y cadenas de bolitas (cocos), muy chiquitos.»
- **Qué falla:** la propia pieza dice que a 4× el yogur es «una mancha azul muy pálida» y que las bacterias se distinguen bien a 100×. El alumno va a buscar algo que no está y va a creer que lo hizo mal. Pasa también con mejilla, sangre, charco, diatomeas, raíz y hoja.
- **Propuesta:** decir lo que sí se ve con el 4× y qué sigue. Los textos parten de los que ya trae cada muestra (`ve[0]`, en `celulas.js`):

| Muestra | Texto propuesto |
|---|---|
| Mejilla | Con el 4× solo se ven puntitos azules. Cada uno es una célula o un grupito. Con el 10× se distinguen mejor. |
| Hoja | Con el 4× se ve una piel delgada con textura fina. Con el 10× aparecen sus células, como piezas de rompecabezas. |
| Raíz | Con el 4× es un puntito azul. Déjalo al centro y pasa al 10× para ver la rebanada completa. |
| Diatomeas | Con el 4× solo se ven puntitos y rayitas. Con el 10× se distinguen sus formas. |
| Charco | Con el 4× se ven puntitos e hilos verdes. Con el 10× se reconocen los paramecios y las algas. |
| Sangre | Con el 4× se ve una mancha rosada. Con el 10× aparecen muchísimos puntitos: los glóbulos rojos. |
| Yogur | Con el 4× se ve una mancha azul pálida. Las bacterias son tan chicas que se ven bien hasta el 100×, con aceite. |
| Maguey | Con el 4× se ve un mosaico morado. Los puntitos verdes son los estomas, los poros de la hoja. |

- **Fuente:** los textos por aumento de la propia pieza. Para el yogur, [Wiki-Strep]: cada bolita mide de 0.7 a 0.9 milésimas de milímetro.

### 3. Señala una «membrana» que este microscopio no puede mostrar · Hoy y Antes
- **Dónde:** el letrero «Membrana» de la mejilla a 40×, con «Nombres» prendido (`laminillas/mejilla.js`). También en la ficha («membrana delgada») y en el final del reto («núcleo azul y membrana delgada»).
- **Qué falla:** la membrana mide de 5 a 10 millonésimas de milímetro. Un microscopio de luz separa, en el mejor caso, detalles de unas 250. Lo que se ve es **la orilla de la célula**. La membrana está ahí, pero no se distingue.
- **Propuesta, letrero:** «Orilla de la célula».
- **Propuesta, ficha a 40×:** «Núcleo azul oscuro y orilla delgada: no tienen pared celular (compáralas con la cebolla).»
- **Propuesta, reto:** «Mejilla enfocada a 40× (400× en total) sin tocar la laminilla: se ven el núcleo azul y la orilla de la célula.»
- **Fuente:** [OS-membrana] de 5 a 10 nm. [Nikon-resolución] unos 0.25 µm como máximo real.

### 4. «Solo tienen membrana» se entiende como que la cebolla no tiene · Antes
- **Dónde:** mini reto de la cebolla y error común de la mejilla.
- **Hoy dice:** «Las células de las plantas tienen pared celular; las de los animales, solo membrana.»
- **Qué falla:** las dos tienen membrana. Con esta frase, un alumno puede aprender que las plantas tienen pared **en lugar de** membrana.
- **Propuesta, cebolla:** «Las dos tienen membrana. La de cebolla tiene además una pared celular por fuera.»
- **Propuesta, mejilla:** «Buscar la pared celular: es una célula animal y no tiene.»
- **Fuente:** [OS-célula] toda célula con núcleo tiene membrana; la pared va por fuera de ella y las células animales no la tienen.

### 5. «Los seres vivos tienen forma regular» · Antes
- **Dónde:** error común del agua de charco (`laminillas/charco.js`).
- **Hoy dice:** «Confundir burbujas o restos con seres vivos: estos tienen forma regular.»
- **Qué falla:** es al revés de lo útil. La burbuja es lo más regular que hay: un círculo perfecto. Y hay seres vivos sin forma fija, como las amibas.
- **Propuesta:** «Confundir una burbuja con un ser vivo: la burbuja es un círculo de borde negro y grueso. Un paramecio nada solo.»
- **Fuente:** [Stern] las burbujas son «anillos perfectamente redondos con un borde negro grueso». [OS-protistas] las amibas sacan prolongaciones desde cualquier parte de su cuerpo.

### 6. El aviso de choque manda a hacer otra cosa · Hoy
- **Dónde:** `ojos.js`, lista `ERRORES`. Un solo texto responde a dos avisos distintos.
- **Hoy dice:** «Con este objetivo toca el vidrio. Gira al 4×.»
- **Qué falla:** si el alumno chocó con el 40×, la lección es usar solo el tornillo chico. Regresar al 4× no se lo enseña. En el segundo caso, la platina ya bajó sola y no hay nada que corregir.
- **Propuesta, cuando choca:** «El objetivo tocó el vidrio. Usa solo el tornillo chico.»
- **Propuesta, cuando la platina baja sola:** «La platina bajó sola para que el objetivo no choque.»
- **Fuente:** [OS-micro] no usar el tornillo grande con el 40× o más.

### 7. Avisa de un choque que con el 4× no puede pasar · Hoy
- **Dónde:** explicación de «Sube la platina sin tocar el vidrio».
- **Hoy dice:** «Se mira de lado para ver cuánto falta. Si el objetivo toca la laminilla, el vidrio se puede romper.»
- **Qué falla:** la costumbre es correcta. **Aquí matizo lo que escribí en la reunión:** la Universidad de Michigan-Dearborn enseña a mirar de lado también al empezar con el 4×. La frase grande se queda. Lo que falta es decir cuándo hay peligro: en esta pieza, al 4× le sobran unos 21 mm y nunca toca.
- **Propuesta:** «Se mira de lado para cuidar el vidrio. Con el 4× sobra espacio; con el 40× casi lo toca y lo puede romper.»
- **Fuente:** [Dearborn] mirar de lado para que el objetivo no pegue. [Nikon-E100] 25 mm libres con el 4× y 0.6 mm con el 40×. [Nikon-CFI] 30 mm con el 4×. Esos milímetros son de otra marca y no se le muestran al alumno.

### 8. «A 10× chocarías con la laminilla» · Antes
- **Dónde:** Guíame anterior, paso «Enfoca a 10×».
- **Hoy dice:** «Gira despacio solo el tornillo chico (el micrométrico) hasta que las células se vean nítidas. Con el grande, a 10× chocarías con la laminilla.»
- **Qué falla:** en esta pieza, el 10× tampoco alcanza a tocar. Y hay contradicción: la ficha del tornillo grande dice «Úsalo con 4× y 10×», y la del 10× dice que no lo uses. La razón verdadera es otra: la imagen ya quedó casi enfocada y con el grande se pierde.
- **Propuesta, paso:** «Gira despacio solo el tornillo chico hasta que las células se vean nítidas. Con el grande te pasas y pierdes la imagen.»
- **Propuesta, ficha del tornillo grande:** «Úsalo con el 4× para encontrar la imagen. Sube la platina mirando de lado.»
- **Fuente:** [UPRM] y [Dearborn] al cambiar de objetivo, solo el tornillo chico. [OS-micro] sí acepta el grande con 4× y 10×: por eso digo «te pasas» y no «está prohibido».

### 9. La raíz está cortada «de lado» · Antes
- **Dónde:** ficha de la raíz.
- **Hoy dice:** «Una rebanada muy delgada de raíz de jitomate, cortada de lado y teñida de azul.»
- **Qué falla:** es un corte transversal, a lo ancho. «De lado» se entiende como a lo largo, y entonces no se verían anillos.
- **Propuesta:** «Una rebanada muy delgada de raíz de jitomate, cortada a lo ancho como una rodaja, y teñida de azul.»
- **Fuente:** [Foto-raíz] el título de la foto original dice «Root Cross-Section» (corte transversal).

### 10. La «caja» de la diatomea no es de vidrio como el de una ventana · Antes
- **Dónde:** mini reto de las diatomeas.
- **Hoy dice:** «Las diatomeas fabrican su caja con sílice, el mismo material del vidrio.»
- **Qué falla:** el vidrio común trae cerca de 70 % de sílice y otras cosas. La comparación sirve, pero no son lo mismo.
- **Propuesta:** «Las diatomeas fabrican su caja con sílice, el material principal del vidrio.»
- **Además,** la ficha dice «que viven en el río»; lo que hay en la laminilla son sus cajas vacías. Propuesta: «Cajitas de vidrio natural que dejaron unas algas de una sola célula. Se juntaron en un río.»
- **Fuente:** [Diatomeas] pared de sílice opalina transparente. [Wiki-vidrio] cerca de 70 % de sílice. Que las cajas están vacías lo dice la propia ficha: «solo su caja de vidrio».

### 11. «Ojo», «miles» y «sube el agua» · Antes
| Dónde | Hoy | Qué falla | Propuesta | Fuente |
|---|---|---|---|---|
| Charco, alga | «Bolitas verdes que nadan con dos flagelos y tienen una mancha roja (ojo).» | No es un ojo: solo percibe la luz | «Bolitas verdes que nadan con dos colitas (flagelos). Su mancha roja las ayuda a percibir la luz.» | [Chlamy], [Wiki-mancha] |
| Charco, reto | «Miles de pelitos (cilios) baten como remos y lo empujan.» | «Miles» no lo encontré en ninguna fuente que leí | «Está cubierto de pelitos (cilios) que baten y lo empujan.» | [OS-protistas] |
| Raíz, reto | «¿Qué tejido sube el agua hacia el tallo?» | El xilema no la empuja: es el tubo por donde sube. La jala la evaporación en las hojas | «¿Por qué tejido sube el agua hacia el tallo?» y «Los vasos del xilema son tubos por donde suben el agua y las sales.» | [OS-agua] |

## 2. Cierto, pero le falta algo importante

### 12. «Su piel» se confunde con la cáscara café · Hoy y Antes
- **Dónde:** primer paso y ficha de la cebolla.
- **Hoy dice, paso 1:** «Su piel es tan delgada que la luz la atraviesa. Con el microscopio la vas a ver por dentro.» **Ficha:** «La capa delgada y transparente que separa las hojas de la cebolla, teñida con lugol.»
- **Qué falla:** «su piel» se entiende como la cáscara café. Y «separa las hojas» confunde, porque en la cebolla nadie ve hojas. No es falso: la guía de WJEC también dice «separa».
- **Propuesta, paso 1:** «Cada capa de la cebolla tiene una piel transparente, tan delgada que la luz la atraviesa. Vas a verla muy de cerca.»
- **Propuesta, ficha:** «La piel transparente que cubre cada capa de la cebolla, teñida con lugol, un líquido con yodo.»
- **Fuente:** [WJEC] la cebolla está hecha de bases de hojas hinchadas; la epidermis se despega de la cara de adentro de una capa. [Wiki-epidermis] suele ser transparente.

### 13. Lo que más resalta al enfocar es una burbuja, y nadie lo dice · Hoy
- **Dónde:** último paso con la cebolla. En las capturas de F a 360 y a 1920, casi al centro hay un círculo de borde negro.
- **Qué falla:** la pieza sabe que es el error más común (lo dice la ficha de la laminilla), pero no lo avisa cuando pasa.
- **Propuesta:** un solo renglón al tocar la burbuja, o en la explicación si Gato no quiere mover la vista: «El círculo de borde negro es una burbuja de aire, no una célula.»
- **Fuente:** [Stern].

### 14. La foto es de otra planta y ya no se avisa · Hoy
- **Dónde:** Muestras, «Foto». La pieza tiene notas como «Epidermis de otra planta», «Teñida con otro colorante (rosa)» o «El morado y el amarillo vienen de los filtros de luz». La interfaz nueva las calla: solo deja pasar los avisos de su lista (`ojos.js`, `aviso`).
- **Qué falla:** el alumno ve una foto que no coincide con el dibujo y nadie le dice por qué. Lo leí en el código; falta verlo en pantalla.
- **Propuesta:** que la nota salga una vez, corta. «Esta foto es de otra planta, parecida.» · «Esta foto usa otro colorante: por eso es rosa.» · «Es un molde de la hoja: por eso no tiene color.»
- **Fuente:** los créditos de cada foto (`fotos/creditos.json`).

### 15. El maguey morado no es un maguey · Antes
- **Hoy dice:** «La piel del envés del maguey morado, planta nativa de México común en jardines.»
- **Qué falla:** en México, maguey es el del pulque. Esta planta es de otra familia.
- **Propuesta:** «La piel de abajo de una hoja de maguey morado. No es un maguey de verdad: es una planta de jardín, nativa de México y Centroamérica.»
- **Fuente:** [UV-maguey] familia Commelinaceae; origen, México y Centroamérica. [NParks] precisa sur de México, Guatemala y Belice.

### 16. Tres frases que exageran
| Hoy | Qué falla | Propuesta | Fuente |
|---|---|---|---|
| «Creer que el centro claro del glóbulo rojo es un núcleo: no tienen.» (Antes) | Vale para mamíferos; los de las aves sí tienen | «Creer que el centro claro es un núcleo: los glóbulos rojos de las personas no tienen.» | [OS-sangre] |
| Ficha del 4×: «Empezar directo en 40×: el campo es tan chico que no encuentras nada.» (Hoy) | Exagera | «Empezar directo con el 40×: ves un pedacito y cuesta mucho encontrar la muestra.» | [Dearborn] |
| Ficha del 40×: «el objetivo choca y rompe la laminilla.» (Hoy) | Puede pasar, no pasa siempre | «el objetivo puede chocar y romper la laminilla.» | [OS-micro] |

### 17. El 100×: el texto describe la interfaz de antes · Hoy
- **Dónde:** ficha del aceite y ficha del 100×.
- **Hoy dice:** «Enfoca a 40×, toca el frasco para poner una gota sobre la laminilla y gira el revólver al 100×.» y «Lleva una gota de aceite de inmersión sobre la laminilla (nivel prepa).»
- **Qué falla:** ahora la gota se lleva con la mano. Y «nivel prepa» le dice al alumno que eso no es para él.
- **Propuesta, aceite:** «Lleva el gotero sobre la laminilla y deja caer una gota. Después gira el revólver al 100×.»
- **Propuesta, 100×:** «Necesita una gota de aceite entre el vidrio y la lente.»
- **Fuente:** [OS-micro] y [FSU-aceite] para el porqué del aceite. El gesto sale del código (`objetos.js`).

## 3. Palabras que un alumno de 12 años no entiende

**Lo más urgente es de los ocho pasos (Hoy).** Usan «objetivo», «4×», «platina» y «ocular» sin decir qué son. La frase grande se queda; se explica al tocarla.

| Paso | Explicación de hoy | Explicación propuesta |
|---|---|---|
| Lleva la laminilla a la platina | «La laminilla es el vidrio donde va la muestra. Tiene que quedar sobre el hueco por donde pasa la luz.» | «La laminilla es el vidrio con la muestra. La platina es la mesita negra. Déjala sobre el hueco por donde pasa la luz.» |
| Gira hasta el objetivo de 4× | «Se empieza con el de menor aumento: enseña más muestra a la vez y así es fácil encontrarla.» | «Los objetivos son las lentes junto a la muestra. El de 4× agranda cuatro veces y enseña más muestra: así la encuentras fácil.» |
| Gira el tornillo chico | «El tornillo chico mueve la platina muy poquito. Gira despacio hasta que las orillas se vean bien marcadas.» | Se queda: se entiende. |

**En las partes (Hoy)**

| Parte | Hoy | Propuesta |
|---|---|---|
| Laminilla | «Vidrio delgado donde va la muestra.» | «Vidrio delgado donde va la muestra. También se llama portaobjetos.» |
| Pinza | «apoya la laminilla contra la mordaza» | «apoya la laminilla contra el tope» |
| Cremallera y piñón | «se barren los dientes y la platina ya no sube pareja» | «se gastan los dientes y la platina ya no sube pareja» |
| Guía de la platina | «Riel en cola de milano del brazo: la platina se desliza por él sin ladearse.» | «Es un riel en el brazo: la platina sube y baja por él sin ladearse.» |
| Diafragma | «(imagen lavada)» | «(imagen pálida)» |
| Diafragma, para qué sirve | «Regula cuánta luz pasa y el contraste.» | «Regula cuánta luz pasa y qué tan marcadas se ven las orillas.» |
| Perilla de intensidad | «la imagen se lava y cansa la vista» | «la imagen se ve pálida y cansa la vista» |
| Objetivo 40× y otros | «el campo» | «lo que alcanzas a ver» |

**En las muestras (Antes, y los letreros también Hoy)**

| Palabra | Propuesta |
|---|---|
| Mucosa de la mejilla | Interior de la mejilla |
| Envés | La cara de abajo de la hoja |
| Frotis de sangre / de yogur | Gota de sangre extendida / Gota de yogur extendida |
| Célula oclusiva | Célula que abre y cierra el poro |
| Poro (ostiolo) | Poro |
| Célula anexa | Célula vecina del estoma |
| Mesófilo verde con rafidios | Interior verde de la hoja, con agujas de cristal (rafidios) |
| Macronúcleo | Núcleo grande |
| Surco oral | Boca del paramecio |
| Vacuola contráctil | Bolsita que saca el agua |
| Bacilos, cocos | Bastoncitos (bacilos), bolitas (cocos) |

**En las fotos (Antes):** «iluminación de Rheinberg», «contraste diferencial (DIC)», «luz polarizada a medias» y «hematoxilina y eosina» son para quien toma la foto. Al alumno le basta «luz de colores», «luz especial» o «teñida de rosa y morado». El dato completo se queda en los créditos.

## 4. Las cinco preguntas

| Pregunta | Veredicto |
|---|---|
| ¿Con qué objetivo se empieza? | Bien. [Dearborn] |
| Con 40×, ¿con qué tornillo enfocas? | Bien. [OS-micro] |
| ¿Qué cambia el diafragma? | La respuesta «La luz» es correcta. Está incompleta: también cambia qué tan marcada se ve la imagen. Propuesta de porqué, en 10 palabras: «Más abierto, más luz. Más cerrado, orillas más marcadas.» [FSU-condensador]. La explicación de Antes dice «profundidad de foco»; lo correcto es «profundidad de campo», y a esta edad conviene quitarlo. |
| Mueves la laminilla a la derecha. ¿A dónde va la imagen? | Bien. [UPRM] trae el mismo ejercicio |
| ¿Qué empuja la platina hacia arriba? «El piñón» | Es cierto, pero pregunta el nombre de una pieza escondida que el alumno nunca toca. Propuesta: «¿Qué hace subir y bajar la platina?», con «Los tornillos», «El revólver» y «La pinza». Porqué: «El grande la mueve mucho; el chico, muy poquito.» [Dearborn] |

## 5. El cuaderno y los ocho «¿Por qué?»

- **«El objetivo de 100× necesita una gota de aceite»** (Hoy, en «Por descubrir») da la respuesta. Lo vio G. Propuesta: «Al 100× le falta algo para verse nítido. ¿Qué será?»
- **Los ocho «¿Por qué?» (Guardado)** los comparé con pasajes de ocho de sus nueve fuentes, y no encontré nada falso. Me faltó abrir la de Duke. El de «se mueve al revés» está bien, aunque su regla se lee dos veces. No los cambiaría.
- **La predicción** «El campo que ves mide 18 mm entre el aumento del objetivo» (Antes) es cierta. Más claro: «Divide 18 mm entre el aumento del objetivo: con 4× ves 4.5 mm; con 10×, 1.8 mm.» [Velab]

## 6. Todavía sin fuente leída

No encontré que fueran falsos. Tampoco los pude respaldar, así que según la regla 5 quedan por verificar:

| Texto | Qué falta |
|---|---|
| «Bastoncito de 2 a 7 µm» (yogur, Antes) | Un buscador da de 2 a 9, pero no pude abrir la página. Propongo quitar la medida: «Bastoncito, solo o en cadenitas.» |
| «Glóbulos de grasa que flotan» (yogur, Antes) | En una gota extendida y seca ya nada flota. Propongo «Glóbulos de grasa, un poco más arriba.» |
| Soltar la pinza de golpe rompe la laminilla | Fuente del fabricante o de un manual |
| Cargarlo por el tubo lo desajusta | Igual |
| Empezar con la luz baja y bajarla antes de apagar | Igual |
| Forzar el tornillo gasta los dientes | Igual |
| Las muestras de sangre y mejilla: qué permite la escuela | Lo decide el maestro; solo hay que revisar que no se invite a hacerlo en casa |

## 7. Revisado y bien

- Los aumentos (10 × 4 = 40 y los demás) y los 4.5 mm que se ven con el 4×. [Velab] [Nikon-campo]
- La imagen volteada, el 40× «seco», el papel para lentes y cargar con dos manos. [UPRM] [Pecos] [FSU-limpieza]
- «El rayo es un dibujo: en el aire no se ve.» Es honesto y claro.
- El azul de metileno resalta el núcleo. [Wiki-metileno]
- Las células que abren y cierran el poro son las únicas de esa piel con cloroplastos. [OS-hoja] El estoma del maguey morado lleva cuatro células vecinas. [Bercu]
- La raíz: la epidermis protege y absorbe, la corteza guarda reservas y la endodermis revisa lo que entra. [OS-raíz]
- El rafe y la baba con que se deslizan las diatomeas. [Diatomeas]
- Las bacterias hacen ácido láctico y eso espesa la leche. [OS-fermentación]

## Lo que no revisé
- Los libros de la SEP: no comprobé qué palabra usan, «laminilla», «preparación» o «portaobjetos».
- Si los textos propuestos caben a 360 px. Conté palabras: ninguna explicación de los ocho pasos pasa de 25 y ningún aviso pasa de 10. Falta verlos en pantalla.
- Ningún alumno los ha leído.

## Fuentes, abiertas el 28 dic 2026

| Código | Qué es |
|---|---|
| [OS-micro] | OpenStax, Microbiology, [2.3 Instruments of Microscopy](https://openstax.org/books/microbiology/pages/2-3-instruments-of-microscopy) |
| [OS-célula] | OpenStax, Biology 2e, [4.3 Eukaryotic Cells](https://openstax.org/books/biology-2e/pages/4-3-eukaryotic-cells) |
| [OS-membrana] | OpenStax, Biology 2e, [5.1 Components and Structure](https://openstax.org/books/biology-2e/pages/5-1-components-and-structure) |
| [OS-protistas] | OpenStax, Biology 2e, [23.3 Groups of Protists](https://openstax.org/books/biology-2e/pages/23-3-groups-of-protists) |
| [OS-raíz] | OpenStax, Biology 2e, [30.3 Roots](https://openstax.org/books/biology-2e/pages/30-3-roots) |
| [OS-hoja] | OpenStax, Biology 2e, [30.4 Leaves](https://openstax.org/books/biology-2e/pages/30-4-leaves) |
| [OS-agua] | OpenStax, Biology 2e, [30.5 Transport of Water](https://openstax.org/books/biology-2e/pages/30-5-transport-of-water-and-solutes-in-plants) |
| [OS-sangre] | OpenStax, Biology 2e, [40.2 Components of the Blood](https://openstax.org/books/biology-2e/pages/40-2-components-of-the-blood) |
| [OS-fermentación] | OpenStax, Microbiology, [8.4 Fermentation](https://openstax.org/books/microbiology/pages/8-4-fermentation) |
| [Coen] | Coen y Cosgrove, 2023, [The mechanics of plant morphogenesis](https://rico-coen.jic.ac.uk/wp-content/uploads/2023/02/Coen-and-Cosgrove-Mechanics-Morphogenesis-2023.pdf) (leí el resumen y los pasajes sobre migración) |
| [Dearborn] | Universidad de Michigan-Dearborn, [Use of the Binocular Microscope](https://umdearborn.edu/sites/default/files/unmanaged/pdf/science-learning/use-of-binocular-microscope.pdf) |
| [UPRM] | Universidad de Puerto Rico en Mayagüez, [El microscopio y la célula vegetal](https://www.uprm.edu/labs3417/wp-content/uploads/sites/176/2019/09/El-microscopio-y-la-c%C3%A9lula-vegetal.pdf), en español |
| [Pecos] | Maricopa Open, [The Microscope](https://open.maricopa.edu/myfirstbook/chapter/the-microscope-pecos/) |
| [WJEC] | WJEC, guías de laboratorio escolar: [células de cebolla y mejilla](https://resource.download.wjec.co.uk/vtc/2016-17/Eduqas%20roundup/Biology/student%20sheets/Examination%20of%20animal%20and%20plant%20cells%20using%20a%20light%20microscope.pdf) y [preparación de una laminilla](https://www.wjec.co.uk/media/qyrbrvbt/tg-03-preparation-and-scientific-drawing-of-a-slide-of-living-cells.pdf) |
| [Stern] | Sterngucker, [Qué ver al microscopio](https://www.sterngucker.de/es/microscopios/que-ver-al-microscopio/). Es una página de aficionados y vende equipo: solo la uso para describir la burbuja |
| [Nikon-resolución] | Nikon MicroscopyU, [Resolution](https://www.microscopyu.com/microscopy-basics/resolution) |
| [Nikon-campo] | Nikon MicroscopyU, [Field of View](https://www.microscopyu.com/microscopy-basics/field-of-view) |
| [Nikon-E100] | Nikon, [Eclipse E100, especificaciones](https://www.microscope.healthcare.nikon.com/en_AOM/products/upright-microscopes/eclipse-e100/specifications) |
| [Nikon-CFI] | Nikon, [serie CFI Achromat](https://www.microscope.healthcare.nikon.com/de_EU/products/optics/cfi-achromat-series) |
| [Velab] | Velab, [ficha del VE-M5](https://cdn.shopify.com/s/files/1/0258/6866/4931/files/VE-M5_ENG.pdf) |
| [FSU-condensador] | Florida State University, [Substage Condensers](https://micro.magnet.fsu.edu/primer/anatomy/condensers.html) |
| [FSU-aceite] | Florida State University, [Immersion Media](https://micro.magnet.fsu.edu/primer/anatomy/immersion.html) |
| [FSU-limpieza] | Florida State University, [Microscope Cleaning](https://micro.magnet.fsu.edu/primer/anatomy/cleaning.html) |
| [Diatomeas] | Diatoms of North America: [What are diatoms?](https://diatoms.org/what-are-diatoms) y [Raphe](https://diatoms.org/glossary/raphe) |
| [Chlamy] | Chlamydomonas Resource Center, [About Chlamydomonas](https://www.chlamycollection.org/resources/about-chlamydomonas/) |
| [Bercu] | Bercu, 2013, [anatomía de *Tradescantia spathacea*](https://cpb.bio.bg.ac.rs/arhiva/pdf/2013_37_2_585_full.pdf) |
| [UV-maguey] | Universidad Veracruzana, [Maguey morado](https://www.uv.mx/orizaba/cba/files/2023/03/15.-MAGUEY-MORADO.pdf) |
| [NParks] | NParks de Singapur, [*Tradescantia spathacea*](https://www.nparks.gov.sg/florafaunaweb/flora/2/5/2524) |
| [Foto-raíz] | D'Agostino, [Tomato Root Cross-Section Images](https://doi.org/10.5281/zenodo.20677866), según el crédito que ya trae la pieza |
| [Wiki-…] | Wikipedia en inglés, como apoyo: [vidrio](https://en.wikipedia.org/wiki/Glass), [epidermis](https://en.wikipedia.org/wiki/Epidermis_(botany)), [mancha ocular](https://en.wikipedia.org/wiki/Eyespot_apparatus), [azul de metileno](https://en.wikipedia.org/wiki/Methylene_blue), [*S. thermophilus*](https://en.wikipedia.org/wiki/Streptococcus_thermophilus) |
