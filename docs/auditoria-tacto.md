# Auditoría de tacto real

## Nada aparece de la nada · carril C (propuesta, 18 dic; no se ha construido nada)

Regla de Gato: todo lo que la práctica usa está en la mesa **desde el inicio**, se **toma de su lugar**, se usa con un
**gesto real** y se **regresa** a su lugar o se **tira** al bote. Abajo: lo que hoy aparece, desaparece o salta solo en
las 9 piezas de C (con archivo:línea), y el inventario de mesa propuesto para cada práctica.

### Mesa común (misma disposición en todas las piezas)

Para que el alumno aprenda un solo acomodo, las piezas con mesa 3D lo comparten:

| Zona | Dónde | Qué va |
|---|---|---|
| **Limpieza** | orilla derecha, al frente | papel seda (lentes y vidrio), franela, rollo de papel absorbente, piseta con agua destilada, frasco gotero con alcohol, cepillo chico |
| **Consumibles** | fondo, al centro | cada uno en su caja o frasco cerrado: cerillos, papel para pesar, papel filtro, tiras de pH, hielo en hielera |
| **Protección** | orilla izquierda, al frente | lentes, guantes de nitrilo y pinzas (de crisol o de punta según la práctica) en su soporte; la bata en el perchero junto a la mesa |
| **Desecho** | debajo de la orilla derecha | bote de basura con tapa de pedal y una caja aparte para vidrio roto |
| **Trabajo** | centro | el instrumento y lo propio de la práctica, cada cosa con una marca de su lugar en la mesa |

Gestos comunes:
- **Tomar:** arrastrar desde su lugar. Lo que tiene tapa se abre con un toque antes.
- **Limpiar:** frotar con el dedo llevando el papel o la franela. Ya existe en la balanza (`pano.frota`).
- **Tirar:** llevar el objeto al bote y soltarlo; la tapa se abre al acercarlo.
- **Regresar:** soltar el objeto sobre la marca de su lugar. Soltarlo en otro lado lo deja ahí; no regresa solo.
- **Reiniciar:** «Empezar de nuevo» sí puede acomodar todo de golpe, porque es reiniciar la mesa y no un gesto. Es la única excepción.

### Mechero (`mechero.js`, `practicas.js`, `quemador.js`, `cerillo.js`)

**Prácticas:**
- **encender:** listo · manguera · aire · sacar · cerillo · boca · gas · azul · caliente · apagar · enfriar · cerrar.
- **combustion:** c_tomar … c_limpiar · c_apagar.
- **tubo:** t_tomar … t_apagar.

**Hoy aparece o salta solo:**
- **Cerillo después de prender el mechero:** 1.2 s después vuelve entero a la caja (`quemador.js:277` → `guardarCerillo` 119-123).
- **Cerillo consumido:** vuelve entero a la caja (`quemador.js:278`).
- **Cerillo caído:** vuelve a la caja después de 1.4 s (`quemador.js:226-227`, 336-342).
- **Manguera de repuesto:** sale de la nada; es la misma malla que vuelve a su lugar (`mechero.js:480`, 583-589).
- **Prepárate (bata, lentes, cabello):** son casillas de la tarjeta, sin objetos.
- **Al elegir combustión o tubo:** el alambre se oculta (`mechero.js:636`) y aparecen el azulejo, el papel, la cápsula, las pinzas, el tubo, la gradilla y la pinza de madera (`practicas.js:117`, 132, 152).
- **Pinzas de crisol y pinza de madera:** al soltarlas vuelven solas a su lugar (`practicas.js:226`, 241, 434-442).
- **Papel tiznado:** vuelve a su lugar y nunca se tira (`practicas.js:437`, 227).
- **Tubo:** empieza con 8 mL y al reiniciar se rellena solo (`practicas.js:26`, 40, 158).

**Inventario de mesa:**

| Práctica | Objeto · lugar | Gesto |
|---|---|---|
| todas | lentes y bata · protección / perchero | «Prepárate»: arrastrar los lentes a la cara y la bata al cuerpo (sustituyen las casillas); al final se regresan |
| todas | caja de cerillos · consumibles | sacar el cerillo, rasparlo, prenderlo; después se sacude para apagarlo y se tira al bote. El consumido o el caído se recoge de la mesa y va al bote |
| todas | bote · desecho | recibe los cerillos y los papeles |
| encender | manguera de repuesto · consumibles (en su bolsa) | la agrietada se arrastra a un lado y se toma la de repuesto |
| encender | alambre con su soporte · trabajo | ya funciona así |
| combustion | azulejo, cápsula de porcelana, pinzas de crisol · trabajo (ya en la mesa en «encender», sin ocultarse) | tomar las pinzas del soporte, llevar la cápsula y al final regresar las pinzas a su soporte |
| combustion | rollo de papel absorbente · limpieza | arrancar una hoja, frotar el hollín (ya existe el gesto) y tirarla al bote |
| tubo | gradilla con tubo vacío, pinza de madera · trabajo | ya funciona así |
| tubo | piseta · limpieza | llenar el tubo hasta un tercio antes de calentar (hoy ya trae 8 mL) |
| tubo | caja para vidrio roto · desecho | si el tubo se rompe |

### Separación de mezclas (`separacion.js`)

Ya está bien: en la mesa desde el inicio (`LUGAR` 64-67) están la balanza, los frascos de sal y arena, la probeta, la piseta, el azulejo, el papel filtro, los vasos, el soporte, el tripié, la tela y las pinzas. También hay **bote** (344-348) y **tarja** (349-360), y el filtro ya se tira al bote.

**Hoy aparece o salta solo:**
- **Papel para pesar:** se crea invisible (314), aparece en el platillo al echar la sal (746, 594) y desaparece al vaciar (760, 764).
- **Cuchara:** solo se ve mientras se usa (`cu.visible`, 639).
- **Mechero, tripié, cápsula y pinzas:** llegan unos segundos tarde (`DESPUES`, 49, `prepararFuego` 424).
- **Cápsula ladeada:** salta sola al azulejo (839).
- **Pedazos de la cápsula rota:** se quedan en la mesa y no hay cómo recogerlos (725, 733).
- **Pinzas, probeta, piseta y vasos:** al soltarlos vuelven solos a su lugar (622, 630, 636, 659, 695, 724).
- **Cerillo:** el mismo caso del mechero; hay bote, pero el cerillo nunca va ahí.
- **Charco:** existe, pero no hay con qué secarlo.

**Inventario de mesa:**

| Objeto · lugar | Gesto |
|---|---|
| caja de papel para pesar · consumibles | sacar una hoja, ponerla en el platillo y tarar; después de vaciarla va al bote, y para la arena se toma otra |
| cuchara (espátula) · dentro de cada frasco, visible | tomarla del frasco y devolverla a su frasco |
| mechero, tripié, cápsula · trabajo, desde el inicio (o con su silueta en la mesa mientras cargan) | — |
| franela · limpieza | secar el charco y regresarla |
| lentes · protección | ya los pide la práctica: ponérselos en «Prepárate» |
| pinzas · protección | tomarlas del soporte y regresarlas ahí; soltarlas lejos las deja donde caen |
| caja para vidrio roto, recogedor · desecho | juntar los pedazos con el recogedor y vaciarlos en la caja |
| cerillos · consumibles | apagar el cerillo y tirarlo al bote (el bote ya existe) |

### Balanza (`balanza.js`, `muestras.js`)

**Prácticas:**
- **solido:** cargar … limpiar · guardarla.
- **polvo:** vidrio … limpiar.
- **caliente:** esperar … limpiar.
- Además, los retos.

**Hoy aparece o salta solo:**
- **Paño:** se crea invisible (222-224), aparece bajo el dedo al frotar y se va al soltar (285-286, 889); con el botón `o-pano` gira y se esfuma (278-283, 412-416). Es el caso que señaló Gato.
- **Sal:** al quitarla vuelve entera a su casa aunque se riegue (271-276).
- **Crisol:** empieza caliente, sin fuego, y se toma «con la mano» (394-405, 666, 694).
- **Muestras:** toda muestra que no está en el platillo vuelve a su casa en cada cuadro (275).

**Inventario de mesa:**

| Práctica | Objeto · lugar | Gesto |
|---|---|---|
| todas | franela (paño) · limpieza | tomarla de la zona de limpieza, frotar el platillo y regresarla (el gesto FROTA ya existe; solo cambia de dónde sale y adónde vuelve) |
| todas | cepillo chico · limpieza | barrer el polvo del platillo («limpiar») |
| todas | caja de muestras con un hueco para cada una · trabajo | tomar la muestra y regresarla a su hueco; soltada en la mesa se queda ahí |
| polvo | frasco de sal con espátula · consumibles · papel para pesar o vidrio de reloj | sacar la sal con la espátula; la regada se barre con el cepillo y se tira al bote |
| caliente | placa de enfriamiento (o triángulo con el crisol) · trabajo; pinzas de crisol · protección | tomar el crisol con las pinzas, nunca con la mano; regresar las pinzas |
| todas | bote · desecho | sal regada, papel |

### Dinamómetro (`dinamometro.js`)

**Práctica:** «Peso y masa». Los cilindros y la pesa ya están en la mesa desde el inicio (171-178).

**Hoy aparece o salta solo:**
- Tocar un objeto lo regresa solo a la mesa (790, `aMesa` 267).
- El botón `todoAMesa` hace lo mismo (268).

**Inventario de mesa:**

| Objeto · lugar | Gesto |
|---|---|
| charola con un hueco para cada cilindro y la pesa · trabajo | arrastrar el cilindro del gancho o el platillo a su hueco (sustituye «tocar = regresa») |
| franela · limpieza | limpiar el platillo de la balanza antes de pesar |

Esta práctica no usa consumibles ni bote. El botón `todoAMesa` puede quedarse como «Ordenar la mesa», junto a «Empezar de nuevo».

### Termómetro (`termometro.js`; el mechero viene de `quemador.js`)

Ya están en la mesa el estuche, el soporte con la pinza, el vaso, el mechero y los cerillos.

**Hoy aparece o salta solo:**
- **Agua:** tocar el vaso le suma 50 mL (548-553, 888).
- **Menú «Vaso»:** llena 200 mL, pone hielo y vacía al instante (555-561); «cambiar el agua» trae un vaso limpio sin hollín ni estrelladura (557).
- **Hielos:** aparecen dentro del agua (269, 407).
- **Cerillo:** el mismo caso del mechero.
- **Termómetro estrellado:** se «repara» al guardarlo en el estuche (538), y el texto pide otro (609).

**Inventario de mesa:**

| Objeto · lugar | Gesto |
|---|---|
| jarra con agua de la llave · trabajo | inclinarla sobre el vaso (como el vaso de la probeta) |
| jarra con agua tibia · trabajo | igual que la de la llave (sustituye el menú) |
| hielera con pinzas para hielo · consumibles | tomar los hielos con las pinzas y soltarlos en el vaso |
| tarja o cubeta · desecho | vaciar el vaso inclinándolo |
| vaso de repuesto · trabajo | si el vaso se estrella: el estrellado va a la caja de vidrio roto y se toma el de repuesto |
| termómetro de repuesto en el estuche · trabajo | si se estrella: el roto va a la caja de vidrio roto y se toma el otro |
| cerillos, bote, caja de vidrio roto | como en el mechero |
| franela · limpieza | secar el termómetro antes de guardarlo («guardado») |

### Probeta (`probeta.js`)

**Guía:** verter … vaciar. Ya están en la mesa la probeta, el vaso, el gotero y la tina.

**Hoy aparece o salta solo:**
- **Sólidos:** solo se ve el elegido y se cambia con un botón (365, 911-913).
- **Sólido en la tina:** a los 500 ms vuela solo a su casa (381-388).
- **Vaso:** se rellena con el botón (914, 66, 595).
- **Charco:** se seca solo (452).
- **Protector:** cambia de lugar con un toque (502).
- **Probeta rota:** no hay dónde tirarla.

**Inventario de mesa:**

| Objeto · lugar | Gesto |
|---|---|
| charola con los 3 sólidos · trabajo | tomar uno, meterlo a la probeta y regresarlo a la charola |
| pinzas de punta · protección | sacar el sólido de la tina con las pinzas |
| papel absorbente · limpieza | secar el sólido y el charco, y tirar el papel al bote |
| garrafón o piseta · trabajo | llenar el vaso inclinándolo (sustituye «Llenar el vaso») |
| bote y caja de vidrio roto · desecho | papel y probeta rota |
| protector | arrastrarlo para ponerlo o quitarlo (sustituye el toque) |

### pH (`ph/`, práctica `medir-ph`)

Ya están en la mesa los 5 frascos gotero, el azulejo, el envase de tiras, la carta de colores, el vaso chico, el gotero y el bote. Es la pieza más cerca de la regla.

**Hoy aparece o salta solo:**
- **Tira:** sale del envase sin pinzas; el envase se cierra aparte (426-441).
- **Tira en el bote:** al tirarla se cambia por otra malla (477-481).
- **Charco en el azulejo:** se borra solo (436, 484).
- **Gotero contaminado:** no hay cómo enjuagarlo (353-376).
- **Conocer:** la tira aparece en el azulejo (904).
- **Reinicio:** rellena los frascos y vacía el bote (712-726). Se acepta.

**Inventario de mesa:**

| Objeto · lugar | Gesto |
|---|---|
| pinzas de punta · protección | abrir el envase de tiras, sacar la tira con las pinzas y cerrarlo |
| servilleta o papel absorbente · limpieza | limpiar el azulejo (hoy se limpia solo) y tirar el papel al bote; la práctica ya la pide |
| piseta con agua destilada · limpieza | enjuagar la punta del gotero sobre el vaso chico |
| papel · limpieza | secar la punta del gotero |
| guantes y lentes · protección | ponérselos al inicio (jabón y bicarbonato) |
| toalla · limpieza | «lávate las manos» al final (o un lavabo en la orilla) |

### Clasifica y vacunas (2D)

No tienen mesa 3D, así que la estación de limpieza y el bote no aplican.
- **Clasifica:** la tarjeta de la euglena llega a mitad de la práctica (`clasifica.js:488`). Propuesta: que esté desde el inicio, volteada en un sobre de «casos difíciles», y se saque en el paso «caso».
- **Vacunas:** usa el microscopio de A en una capa (`vacunas.js:141-151`). De dónde salen la laminilla, el cubreobjetos, el gotero y el papel seda se audita en la pieza de A.

### Microscopio (inventario de mesa, 20 dic; según el equipo de la ficha de referencia)

El microscopio es de A; este es el inventario de la pieza, para que nada aparezca de la nada. Hoy la página solo
tiene el frasco de aceite (`microscopio-demo/demo.js:306-314`) y la laminilla ya puesta.

| Objeto | Dónde está al empezar | Gesto real | A dónde regresa | ¿Modelado? |
|---|---|---|---|---|
| **Funda** (cubierta de vinil contra el polvo) | puesta sobre el microscopio | jalarla hacia arriba y doblarla | doblada en la zona de protección; se vuelve a poner al terminar | no |
| **Laminillas preparadas** (cebolla con lugol, frotis de mejilla con azul de metileno) | en su caja, zona de trabajo | tomar una por las orillas, sin tocar el cubreobjetos | a su ranura en la caja | sí, en el deluxe (`micro_laminilla`, una muestra por material) |
| **Aceite de inmersión** (frasco gotero de 30 mL, vidrio ámbar, tapa de rosca con gotero de goma) | consumibles, adelante a la izquierda de la base (en el deluxe: −0.13, 0, 0.13 del glTF, fuera de toda vista del microscopio) | desenroscar la tapa y sacar el gotero; con el revólver a medio camino entre 40× y 100×, apretar la goma para una gota sobre el cubreobjetos; regresar el gotero y enroscar | su lugar | sí: en la página (`crearAceite`) y en el deluxe (`micro_aceite`, 20 dic) |
| **Filtro azul** | en el portafiltros, bajo el condensador | abrir el portafiltros de lado y poner o quitar el filtro | el portafiltros o su sobre | sí, en el deluxe (`micro_portafiltros`) |
| **Papel seda para lentes** | zona de limpieza | limpiar el ocular y los objetivos en círculos (el de 100× al terminar, para quitar el aceite) | al bote | no |
| **Paño** (franela) | zona de limpieza | limpiar la platina y la base | doblado a su lugar | no |

Al terminar: aceite limpio del 100×, revólver en 4×, platina abajo, luz apagada, cable enrollado y funda puesta.
Funda, papel seda y paño no se modelaron en esta tanda: el presupuesto del deluxe sí alcanza (quedan ≈ 135 k
triángulos y 144 KB), pero son objetos de la mesa y no del microscopio, y necesitan su lugar en la página (A).

### Decisiones de Gato (18 dic)

1. **Mesa común:** la misma disposición en todas las piezas (la tabla de «Mesa común»).
2. **«Empezar de nuevo»** es lo único que acomoda todo de golpe.
3. **Lo que se suelta se queda donde cae.** Solo si cae fuera de la mesa o fuera de vista regresa a su lugar, con un aviso.
4. **Lentes y bata** se arrastran al cuerpo con el gesto de ponérselos (ya no son casillas de la tarjeta).
5. **El cerillo usado** va a un vaso con agua y después al bote. El vaso con agua va en la zona de desecho, junto al bote.

Todavía no se construye nada de esta sección.

## Tacto real · carril C y microscopio (auditoría, 18 dic; no se ha arreglado nada)

Lista de revisión:
- **a)** peso e inercia;
- **b)** agarre por donde se agarra, con su postura de mano;
- **c)** choques y apoyo;
- **d)** controles con resistencia y topes;
- **e)** encajes;
- **f)** respuesta (sonido por material, vibración, temblor);
- **g)** cuidado (vidrio golpeado, lo caliente solo con pinza).

**Gravedad:**
- **alta:** se nota en cada uso o rompe la ilusión;
- **media:** se nota al fijarse;
- **baja:** detalle.

**Quién lo arregla:**
- **Maitl:** agarre, choques, apoyo, inercia y encajes genéricos;
- **Ollin:** física (masa, calor, rapidez del golpe);
- **pieza:** un dato o código de la pieza.

**Punto de partida:** ninguna de las 9 piezas ni el microscopio usa todavía Maitl ni Ollin. Cada una arrastra con `position.copy` sobre un plano, y por eso a, b y c fallan casi en todo: se arreglan al migrar a Maitl, no pieza por pieza. Probeta, pH, clasifica y vacunas siguen con el sonido viejo (`sonar.*`), no con Caquiztli. La mano (`manos.js`) solo está en el mechero, la separación y la balanza.

### Mechero (y sus prácticas combustión y tubo)

| Objeto | Qué falla | Grav. | Quién |
|---|---|---|---|
| cápsula | **c** soltada lejos se queda en el aire (`practicas.js:435`); solo topa con la boca del mechero y atraviesa la base y el azulejo (380) | alta | Maitl |
| cápsula | **f g** `capsula.asienta` igual a cualquier rapidez, sin vibrar ni aviso si se azota la porcelana (434) | media | Ollin (rapidez) + pieza (aviso) |
| pinzas de crisol | **c** al soltarlas brincan a su lugar (226) · **e** cierran a 1.8 cm en cualquier ángulo (372) | alta · media | Maitl · pieza |
| pinza de madera | **c** brinca a su lugar (241, 438) · **e** cierra a 2 cm en cualquier ángulo (394) | alta · media | Maitl · pieza |
| tubo de ensayo | **c** soltado fuera de la gradilla queda en el aire; atraviesa la gradilla y el cañón (403-404, 439-444) · **f** `tubo.asienta` sin vibrar | alta · baja | Maitl · pieza |
| papel | **c** brinca a su lugar (227) | media | Maitl |
| manguera de repuesto | **c** malla rígida que atraviesa la base (`mechero.js:559-564`) · **e** entra a 30 px sin alinear la boquilla (586-588) | media | Maitl · pieza |
| alambre (nuez) | **d f** deslizador sin sonido, sin tope ni vibrar en sus extremos, sin tornillo (294-297, 896) | media | pieza |
| llave y collarín | **d** muescas cada 15° y tope con sonido (bien), pero sin fricción; en el tope vibra dos veces (kit + `quemador.js:157/166`) | media · baja | kit `crearGiro` · pieza |
| cerillo encendido | **c** atraviesa el cuerpo del mechero; solo rodea la flama (`quemador.js:203-211`) | media | Maitl |

**Ya está bien:**
- **Cerillo:** el raspado (rapidez mínima, chispas, vibrar, «muy despacio»), su caída y el encaje en la boca.
- **Llave:** cae a su tope al soltarla.
- **Manguera:** se hunde bajo el dedo.
- **Posturas:** aros, puño en el mango, pellizco.
- **Calor:** la mano roja; lo caliente no se toma con la mano.
- **Tubo:** entra a la gradilla solo con un ángulo menor a 25°.

### Separación de mezclas

| Objeto | Qué falla | Grav. | Quién |
|---|---|---|---|
| vasos, probeta, piseta, cuchara, papel de pesar | **a c** van en un riel de→a (`crearInclinar`, `separacion.js:1130-1153`); un vaso lleno responde igual que la piseta (1607); al soltarlos regresan solos (1617, 1499) | alta | Maitl (+ Ollin: masa del contenido) |
| vasos y probeta | **g** `asienta` igual siempre; sin aviso de vidrio golpeado | media | Ollin + pieza |
| cápsula | **c** se lleva en un plano fijo a 8 cm y atraviesa vasos y soporte (1322-1327); soltada fuera, `regresarCapsula` la teletransporta (1003, 1233) · **f** asienta sin vibrar | alta · baja | Maitl · pieza |
| pinzas de crisol | **c** soltadas lejos vuelven a su lugar (1369) · **e** «en el borde» hasta a 5.8 cm (1368) | alta · media | Maitl · pieza |
| jinetes de la balanza | **d f** la muesca solo al soltar (737): ni clic ni vibrar por muesca mientras se arrastran; sin tope en los extremos; `pesa.encaja` sin vibrar | media | pieza |
| anillo del soporte | **d** deslizador con topes, sin tornillo ni sonido o vibrar en el tope (1311) | media | pieza |
| tela, papel filtro, agitador | **c e** encajan a 60-70 px; soltados lejos regresan con aviso (1353-1356, 608, 663) | media | Maitl |
| frascos | **e** la cuchara entra sin destapar: no hay tapón | media | pieza |

**Ya está bien:**
- **Pellizco con dos dedos (`crearPellizco`):** el agarre firme o flojo; flojo, se resbala y se rompe.
- **Fiel:** resorte que tiembla con la cápsula caliente.
- **Verter:** de golpe, salpica.
- **Cápsula caliente:** tomada con la mano se rompe.
- **Papel filtro:** se dobla con dos dedos.
- **Jinetes:** fuera de la muesca se ven levantados.

### Termómetro

| Objeto | Qué falla | Grav. | Quién |
|---|---|---|---|
| termómetro | **a b** no se arrastra: un toque lo pasa de pose (estuche → pinza → mano) con una animación (`termometro.js:528-535`, 369); no hay mano ni postura | alta | Maitl + pieza |
| termómetro en la pinza | **d f** `pinza.diente` cada 5 mm sin vibrar (519); sin tope arriba | baja | pieza |
| llave y collarín | **d** sin `crearGiro` (863): el collarín es lineal, sin muescas ni zona muerta (`quemador.js:202`) | media | pieza (usar el giro del mechero) |
| cerillo | **b d** prende con un toque (`quemador.js:234`), sin sacarlo ni rasparlo | media | pieza (usar `cerillo.js`) |
| vaso y agua | **e** el agua aparece al tocar (548-561); no hay de dónde verter | media | pieza |

**Ya está bien:**
- **Bulbo:** topa con el fondo, suena y vibra, y marca el error.
- **Orilla:** si lo dejas ahí, rueda y cae.
- **Calor:** el choque térmico; no se guarda caliente; el vaso vacío se estrella en la flama.

### Balanza

| Objeto | Qué falla | Grav. | Quién |
|---|---|---|---|
| muestras (piedra, monedas, sal, crisol, botella de 1 L) | **a c** siguen al dedo 1:1 (`balanza.js:917`): la botella de 1 L pesa lo mismo que una moneda, y atraviesan la balanza y entre sí | alta | Maitl + Ollin (masa) |
| muestras al soltar | **c** fuera del platillo vuelven de golpe a su sitio (275, 931); poner otra hace saltar la primera (376) | alta | Maitl + pieza |
| muestras | **e** el platillo acepta en un círculo amplio en pantalla (929-930) · **f** el mismo `muestra.pone` de metal para piedra, porcelana, sal y botella (379) · **b** postura por tabla; el crisol no tiene pose de pinzas (956) | media | Maitl · pieza · pieza |
| crisol caliente | **g** muy caliente no se toma (mano roja, vibra; bien), pero tibio se toma con la mano y solo avisa (405); no hay pinzas de crisol | alta | pieza |
| vidrio de reloj | **f g** se pone y se quita con un toque, sin rapidez ni aviso de vidrio golpeado (388) | media | pieza + Ollin |
| base (traerla a la mesa) | **a** sigue al dedo 1:1 (452-453); la bajada brusca sí se detecta y avisa (445, bien) | media | Maitl |
| perilla de cero | **d** topes ±1.5 con sonido y aviso, y vibrar cada 0.1 g (bien); le falta fricción | baja | kit `crearGiro` |

**Ya está bien:**
- **Pesas:** dientes con sonido y vibración, encaje al soltar y chuecas entre dos muescas.
- **Fiel:** resorte con tope.
- **Base:** la bajada brusca.
- **Crisol:** muy caliente, bloqueado.

### Dinamómetro

| Objeto | Qué falla | Grav. | Quién |
|---|---|---|---|
| cilindros y pesa de 100 g | **a c** `position.copy` (745): el hierro y el aluminio se arrastran igual y atraviesan el soporte y la balanza · **b** la pieza no tiene mano ni agarre por la argolla | alta | Maitl |
| ídem | **e** se cuelga en un radio de 46 px (771-777), sin pasar la argolla por el gancho · **f** `cuelga`, `platillo` y `mesa` suenan igual en aluminio, hierro y latón (261) · **c** tocarlo lo regresa a la mesa en arco (785, 340) | media | Maitl + pieza · pieza · pieza |
| tuerca de cero | **d** clic y vibrar cada 0.2 mm (bien), pero en ±4 mm frena sin aviso, sonido ni vibrar (273); arrastre lineal, no `crearGiro` (741) | media | pieza |
| pesas de la balanza | **d** dientes solo al soltar, no mientras se arrastran (301) | media | pieza |
| gancho (jalar) | **f** forzado de más no tiembla; solo se deforma | baja | Maitl (temblor) |

**Ya está bien:** los resortes con tope sonoro y vibración; jalado de más, el resorte se deforma.

### Probeta

| Objeto | Qué falla | Grav. | Quién |
|---|---|---|---|
| probeta (inclinar) | **a d** el ángulo sigue al dedo; suena un «trinquete» cada 15° que una probeta real no tiene (`probeta.js:493`); a 110° frena sin aviso (491) | alta | pieza (quitar el trinquete) + Maitl |
| probeta | **b g** sin mano; ponerla de pie es un toque, sin rapidez ni aviso de golpe (496); solo se rompe si cae un sólido de golpe (537-540) | alta | Maitl + pieza |
| vaso de precipitados | **a b** con el dedo encima sube y se inclina solo (322-327) | alta | pieza (`crearInclinar`) + Maitl |
| protector | **b e** un toque lo teletransporta (502, 317-318); no hay que alinearlo ni deslizarlo | media | pieza |
| gotero | **b c** viaja solo a la boca (515-518) y regresa solo (432); no se aprieta la perilla | media | pieza |
| sólidos | **a c** `position.copy` (791); atraviesan el vidrio | media | Maitl |
| todos | **f** sin Caquiztli y casi sin vibrar (428, 438, 541) | media | pieza (migrar a `crearSonido`) |

**Ya está bien:** distingue entre resbalar y caer de golpe; al caer de golpe, el vidrio se agrieta.

### pH

| Objeto | Qué falla | Grav. | Quién |
|---|---|---|---|
| tira | **c** se arrastra plana a una altura fija de 2.5 cm y atraviesa frascos, vaso y envase (`ph.js:1006, 1013`); soltada fuera, vuela al azulejo (1058) | alta | Maitl · pieza |
| tira | **b** se toma por cualquier punto (tocar la zona reactiva la mancha, bien) · **f** sin sonido al arrastrar; en la carta suena `sonar.pinza` (metal) en vez de papel (1120) | media | Maitl + pieza · pieza |
| gotero de frasco | **b** sale solo al tocar el frasco (340-347) · **c** altura fija de 10 cm, atraviesa todo; soltado fuera regresa con aviso (1002, 1050) | alta · media | Maitl + pieza · Maitl |
| tapa del envase | **b d e** se abre sola y se cierra con un toque (431, 441, 600); no se enrosca, no tiene tope ni hay que alinearla · **f** suena a metal | alta · baja | pieza (`crearGiro` con `alTope`) |
| pipeta de plástico | **b c** secuencia automática (526, 538, 605); la gota aparece en la tira | alta | pieza |
| frascos, vaso, envase, bote, carta | **a c** fijos: nada se levanta | media | pieza |

**Ya está bien:** la tira en el frasco lo contamina y vibra; el gotero vibra al tocar.

### Microscopio (de A; anotado aquí por el encargo)

| Objeto | Qué falla | Grav. | Quién |
|---|---|---|---|
| tornillos macro y micro | **d** al soltarlos siguen girando (inercia τ≈90 ms, `demo.js:146, 1585, 1906`): uno real tiene fricción y se detiene al instante, sobre todo el micro; misma ganancia a cualquier velocidad | alta | pieza (quitarlos de `CON_INERCIA`) + kit (fricción) |
| revólver | **d** gira libre mientras se arrastra (158): ni clic ni vibración en cada objetivo que pasa; solo suena al encajar (456-460) | alta | kit (`muesca` de `crearGiro`) |
| carro X/Y, diafragma, perilla de luz | **d** topes sin sonido ni vibrar; también tienen inercia (146) | media | pieza |
| pinza de la platina | **f g** `pinza.cierra` igual siempre (1936); la ficha dice «soltarla de golpe la puede romper» (62), pero no se mide (893-896) | media | pieza |
| laminilla | **e** va en un riel sin holgura (143, 168, 393): nunca queda desalineada · **c** soltada a medio camino se va sola a un extremo (888-891) | media | Maitl + pieza |
| laminilla del cajón | **c** al cambiarla, la nueva aparece a media animación (872-879): rompe «nada aparece de la nada» | alta | pieza |
| frasco de aceite, papel para lentes | **b** un toque pone la gota (475-480); el papel es un botón (826, 920) | media | pieza |
| objetivo contra la laminilla | **g** con 40× y 100× hay aviso, crujido y error (440-444, bien); con 10× o con la laminilla bajada rápido, nada (661, 850) | baja | pieza |

**Ya está bien:**
- **Sonido:** continuo por mando con `S.mueve`.
- **Pinza de la platina:** con resorte.
- **Laminilla:** tomarla por el centro deja huella; sigue al dedo, como lo ligero.
- **Revólver:** encaja con rebote.
- **Platina:** baja sola para no chocar.

### Clasifica y vacunas (2D)

Solo aplican c y f, con gravedad baja; las dos las arregla la pieza:
- **c:** en clasifica, una tarjeta soltada fuera de un grupo desaparece de golpe (`clasifica.js:267, 270`). Debería regresar animada.
- **f:** las tarjetas de papel suenan a metal (`sonar.pesa`: clasifica 174 y 241; vacunas 220 y 324).

### Los 10 arreglos que más cambian la sensación (en orden)

1. **Lo soltado se queda donde cae y se apoya** (Maitl). Hoy brinca a su lugar o se queda en el aire en casi todas las piezas: mechero, separación, balanza, dinamómetro, pH y probeta. También es la decisión 3 de Gato.
2. **Nada atraviesa nada al llevarlo** (Maitl, con los sólidos de `formas.js`): cápsula, tubo, cerillo, muestras, cilindros y tira.
3. **Peso que se siente** (Maitl + Ollin): la botella de 1 L, un vaso lleno o el hierro tardan en arrancar y frenar; la tira y la moneda siguen al dedo.
4. **Cargar libre en vez de rieles y toques** (Maitl + pieza): los vasos, la probeta y la piseta de la separación; el termómetro (hoy un toque cambia su pose); el vaso de la probeta.
5. **Mano y postura en todas las piezas** (Maitl): termómetro, dinamómetro, probeta, pH y microscopio no tienen mano.
6. **Tornillos con fricción, sin inercia** (pieza + kit): el macro y el micro del microscopio se detienen al soltarlos; el revólver da un clic por objetivo.
7. **Lo caliente solo con pinzas** (pieza): el crisol de la balanza, aunque esté tibio. Con las pinzas en la mesa, según la decisión 1 de Gato.
8. **Encajes de milímetros y con orientación** (pieza, con las zonas de Maitl), en lugar de 30-70 px: pinzas en el borde, argolla en el gancho, manguera en la boquilla, tapa del envase de pH (enroscar con tope), protector de la probeta.
9. **Respuesta por rapidez y material** (Ollin + pieza):
   - el sonido de asentar según la rapidez;
   - aviso de vidrio golpeado en vasos, probeta, vidrio de reloj y laminilla;
   - material correcto: las muestras y las tarjetas no suenan a metal;
   - pasar probeta, pH, clasifica y vacunas a Caquiztli.
10. **Topes y muescas que se sienten mientras se arrastra** (pieza):
    - los jinetes de la separación y las pesas del dinamómetro dan un clic por muesca mientras se arrastran, no solo al soltar;
    - tope con sonido y vibración en la tuerca del dinamómetro, el anillo y la nuez del alambre;
    - quitar el trinquete falso de la probeta;
    - un solo vibrar por tope en la llave del mechero.
