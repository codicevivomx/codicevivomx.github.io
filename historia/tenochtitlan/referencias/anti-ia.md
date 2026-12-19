# Tenochtitlan · qué podría inventar la IA, vista por vista

Generado por `fuentes/tabla.mjs` desde `datos.json`. Es para el prompt de quien pinte sobre la maqueta: lo que **no** debe agregar ni cambiar.
Cada vista trae en su carpeta `color.png`, `guia.png` (un color por clase de cosa; leyenda en `leyenda.json`), `mascara.png`, `bordes.png`, `profundidad.png` e `info.json` (ahí va esta misma lista en `no_inventar`).
Después de pintar: `revisar-pintada.py` compara la pintada con `bordes.png` y `mascara.png` de su vista.

## En todas las vistas

- Nada europeo ni posterior a 1519: caballos, ruedas, carretas, velas de barco, vidrio, hierro, tejas, arcos de medio punto, letreros o escritura.
- Cada mancha magenta de guia.png es una persona y solo eso: ni más ni menos personas de las que hay, y ninguna convertida en bulto, poste o estatua.
- Lo gris de guia.png («sin_fuente») no tiene forma conocida: píntalo sobrio, sin relieves, esculturas ni adornos inventados.
- No muevas ni agregues edificios, calles, canales ni horizonte: los bordes de bordes.png mandan.
- Nada de chimeneas, balcones ni ventanas con vidrio en las casas.
- Las calles son de tierra apisonada: nada de pavimento, banquetas ni guarniciones.
- Los dos caños del acueducto son de argamasa (uno con agua): no son un camino, una carretera ni una muralla.
- Las escalinatas del Templo Mayor van estucadas como el cuerpo del templo: nada de piedra gris oscura.
- En el recinto sagrado, la plaza que no lleva edificio en la guía va vacía (piso de estuco): no agregues templos, altares ni esculturas. Los bloques grises chicos son adoratorios menores.
- Los pueblos de la orilla son casas bajas de un piso, en gris: nada de iglesias, torres ni murallas.
- Las cajas verdes altas y angostas son árboles (en las chinampas, ahuejotes: sauces altos y delgados), no torres ni pilares.

## Aérea desde el oeste (`referencias/1-aerea-oeste/`)

- Montañas o volcanes que no estén en la guía: el relieve (clase «relieve») es el del modelo de elevación (INEGI y SRTM); no se agregan ni se suben picos.
- Una isla redonda o amurallada: el contorno es el de la máscara.
- Más calzadas, puentes o islas de las que hay.
- Barcos grandes o de vela: solo canoas.

## A pie sobre la calzada de Iztapalapa (`referencias/2-calzada-iztapalapa/`)

- Barandales, postes, antorchas o estatuas a los lados de la calzada.
- Empedrado con dibujos: la calzada es lisa.
- Torres, cúpulas o murallas en la ciudad del fondo.
- Gente o animales que no están en la guía.

## Entrada al recinto sagrado por el poniente (`referencias/3-entrada-recinto/`)

- Relieves, mascarones o serpientes en el muro del recinto: su forma no tiene fuente (gris).
- Un portón con arco o dintel decorado.
- Otro techo para el templo redondo (Ehécatl): es cónico, como en la maqueta.
- Fuego, humo o braseros que no están.

## Frente al Templo Mayor (`referencias/4-frente-templo-mayor/`)

- Más de dos adoratorios o más de dos escaleras.
- Cambiar los colores de los adoratorios: el de la izquierda (Tláloc) es blanco con franjas azules; el de la derecha (Huitzilopochtli), rojo.
- Esculturas, cráneos, banderas o braseros en escaleras y terrazas: solo hay cuatro cabezas de serpiente al pie.
- Sangre o escenas de sacrificio.
- Vegetación o piedra rota sobre el templo: no es una ruina.

## Mercado de Tlatelolco (`referencias/5-mercado-tlatelolco/`)

- Edificios, casetas, toldos o mesas donde hay petates: cada puesto es un petate en el suelo.
- Monedas, balanzas, animales de carga o frutas de otros continentes (plátano, naranja, trigo).
- Pintar el templo del fondo con los colores del de Tenochtitlan: es el Templo Mayor de Tlatelolco y sus adoratorios van sobrios (forma sin fuente).
- Convertir la mercancía (amarillo en la guía) en personas, o al revés.

## Aérea en diagonal sobre el recinto (`referencias/7-aerea-diagonal/`)

- Montañas o volcanes que no estén en la guía: el relieve (clase «relieve») es el del modelo de elevación (INEGI y SRTM); no se agregan ni se suben picos.
- Jardines, fuentes o plazas que no están.
- Calles curvas: la retícula es recta.
- Casas de varios pisos en los barrios.

## Chinampas desde una canoa (`referencias/6-chinampas-canoa/`)

- Convertir los árboles (cajas altas; verde en la guía) en torres o edificios.
- Palmeras o selva: son árboles de orilla (ahuejotes) y cultivos bajos.
- Casas sobre pilotes, muelles o cercas.
- Velas o remos de dos palas en las canoas.

## El encuadre de la foto de hoy del Zócalo (`referencias/8-zocalo-foto/`)

- Cualquier edificio de hoy (catedral, palacio, asta bandera): es el mismo encuadre de la foto, pero en 1519.
- Montañas o volcanes que no estén en la guía: el relieve (clase «relieve») es el del modelo de elevación (INEGI y SRTM); no se agregan ni se suben picos.
- Calles con trazo de hoy.

## Mercado de Tlatelolco: un pasillo de puestos (`referencias/cercanas/mercado/`)

- Edificios, casetas, toldos o mesas: los puestos son petates en el suelo con el vendedor sentado detrás.
- Otra mercancía que la de la guía (ollas, montones de grano, esteras enrolladas, mantas, cestos).
- Monedas, balanzas o animales de carga.
- Dar al templo del fondo los colores del de Tenochtitlan: es el de Tlatelolco.

## Chinampas a ras de agua, desde el canal (`referencias/cercanas/chinampas-agua/`)

- Convertir los árboles (cajas altas; verde en la guía) en torres o edificios.
- Palmeras o selva: ahuejotes y cultivos bajos.
- Quitar el remo o al remero de pie, o poner velas.
- Casas sobre pilotes o muelles.

## Calzada de Tlacopan: el primer puente de vigas (`referencias/cercanas/puente/`)

- Barandales o arcos de piedra: el puente son vigas de madera sobre la cortadura.
- Convertir el muro largo en muralla con almenas: son los dos caños del acueducto.
- Caballos o carretas en la calzada.
- Quitar la carga a los cargadores (amarillo en la guía).

## Un canal de barrio con canoas (`referencias/cercanas/canal/`)

- Ventanas con vidrio, balcones, tejas o segundo piso: casas de un piso con azotea plana.
- Puentes de arco sobre el canal.
- Góndolas o lanchas: son canoas de un tronco con su remero de pie.
- Macetas, faroles o toldos en la calle.

## Una casa de adobe con patio (`referencias/cercanas/casa/`)

- Tejas, chimeneas, ventanas o puertas con herrajes: muros lisos, azotea plana y vanos de puerta.
- Muebles: mesas, sillas o camas altas. Se trabaja en el suelo: metate, comal sobre tres piedras, ollas, cesto y petate.
- Animales de corral europeos (gallinas, cerdos, caballos).
- Convertir el metate o el comal (cian en la guía) en otra cosa.

## El tzompantli y el juego de pelota, desde la plaza (`referencias/cercanas/juego-tzompantli/`)

- Cráneos en primer plano o sangre: el tzompantli se ve de lejos, como postes con varas.
- Aros, marcadores o gradas con público en el juego de pelota: no tienen fuente en la maqueta.
- Relieves o pintura en los muros grises.
- Más templos de los que hay.
