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

### Decisiones de Gato (18 dic)

1. **Mesa común:** la misma disposición en todas las piezas (la tabla de «Mesa común»).
2. **«Empezar de nuevo»** es lo único que acomoda todo de golpe.
3. **Lo que se suelta se queda donde cae.** Solo si cae fuera de la mesa o fuera de vista regresa a su lugar, con un aviso.
4. **Lentes y bata** se arrastran al cuerpo con el gesto de ponérselos (ya no son casillas de la tarjeta).
5. **El cerillo usado** va a un vaso con agua y después al bote. El vaso con agua va en la zona de desecho, junto al bote.

Todavía no se construye nada de esta sección.
