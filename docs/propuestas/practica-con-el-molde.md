# «La sal que ya no se ve» · la práctica que probará el molde

**Elegida por Gato el 25 dic 2026; orden y reparto aprobados a las 21:00. Sin construir.** D ya dio el commit (`8ae79a2f`, 27 dic); falta que Gato diga «empieza». Meta de la práctica: 6 de enero. Todo sale de leer fuentes y de cuentas en node; nada visto en Chrome.

**Adelantado el 25 dic, sin depender de D** (Gato: «avanza con todo lo que no dependa de D»): echar, revolver, los textos y la prueba de no decir la respuesta. Está en `la-sal/`, junto a esta hoja. No es la pieza: no dibuja nada.

**Los granos** (`granos.js`): 1200 dibujados, 500 en ligera. Al revolver se levantan, giran con el agua y adelgazan hasta que no se ven; si el alumno suelta antes, bajan y vuelven a hacer montón. Lo dibujado siempre suma lo que dice Ollin. Es un modelo: cada grano vale por más de cien y se ve unas tres veces más grande, y eso se avisa. Sin ver en Chrome.

Química 3.º · nivel impecable · lleva a Separación.
**Pregunta:** echas sal en agua, revuelves y desaparece. ¿La balanza también deja de notarla?

## Antes de empezar: conoce la balanza
Regla del molde desde el 25 dic: ninguna práctica pide usar un instrumento sin haberlo presentado (`docs/molde.md`, en `prueba/molde-presentacion`). El orden aprobado no cambia; esto va antes.

- **Una frase:** «Esta es una balanza. Mide la masa, en gramos.»
- **Un gesto libre:** desliza una pesita y la aguja se mueve. No hay respuesta correcta.
- **Los nombres,** uno a la vez, al moverlos o tocarlos: pesitas y platillo. La aguja se ve de cerca, en su círculo.
- Al seguir, las pesitas regresan solas y la balanza queda en 160.0 g, equilibrada.
- Unos 10 segundos, se puede saltar. Quien ya la conoció en «Peso y masa» no la vuelve a ver en ese aparato. El botón «Conocer» la enseña otra vez.
- **No dice nada de la sal,** ni antes ni al volver a verla.
- La cucharadita y el agitador no miden: solo se dice su nombre en el paso donde se toman. El agitador, además, cómo se mueve: «Llévalo en círculos».

## El camino (orden aprobado)
1. **Echa la sal.** El vaso, el agua y el agitador ya están equilibrados, con la pesita fina en 0. Dos cucharaditas, sin llenarlas: 4 g cada una. El brazo sube con la primera y la sal se queda en el fondo, a la vista.
2. **Equilibra y lee 8.0 g** con la pesita fina. La aguja empieza a moverse al pasar de 6.0.
3. **Pone su marca:** cuando ya no se vea la sal, ¿cuánto marcará?
4. **Revuelve** hasta que deja de verse. El paso avisa: «Mientras revuelves, el tiempo corre 15 veces más rápido.» El brazo puede temblar, porque la mano empuja.
5. **Suelta y mira la aguja.** Se queda en el centro. Una sola rayita de diferencia (0.1 g) la movería.
6. **Explica con sus palabras:** «¿Por qué la aguja no se movió?» Se puede saltar y no se califica.
7. **El porqué,** junto a lo que escribió: «Al revolver, la sal se separó en partes tan pequeñas que ya no se ven. Todas siguen en el vaso, por eso la balanza marca lo mismo.» Después: ¿cómo la sacas?

**No decir la respuesta antes:** hasta el paso 7, nada puede decir que la sal sigue ahí, que pesa igual o que no se pierde: títulos, avisos, menú, cuaderno ni textos para lector de pantalla. La prueba automática ya existe (`la-sal/probar-textos.mjs`): revisa pasos, avisos, menú, presentación y lo que se colecciona, y atrapa 9 formas de adelantarse. Falta repetirla en Chrome con lo que lee un lector de pantalla.

## Los textos (a revisión de Gato)
| Pantalla | Título | Texto | Botón |
|---|---|---|---|
| La pregunta | Echas sal en agua, revuelves y ya no la ves | ¿La balanza también deja de notarla? | Averiguarlo |
| Echa | Echa una cucharadita de sal | Llévala sobre el vaso y ladéala. | — |
| Equilibra | Equilibra la balanza | Desliza la pesita fina hasta que la aguja quede en el centro. | — |
| Lee | ¿Cuánta sal echaste? | La flecha de la pesita señala los gramos. Cada rayita vale 0.1 g. | Eso marca |
| Predice | Cuando no la veas, ¿cuánto marcará? | Ahora marcó {sal_leida:1} g. Deja aquí tu marca. | Aquí |
| Revuelve | Revuelve hasta que no la veas | Lleva el agitador en círculos. Mientras revuelves, el tiempo corre 15 veces más rápido. | — |
| Mira | Mira la aguja | Espera a que pare. | Ya la vi |
| Compara | Marca {salio_masa:1} g | Creíste {lejos_masa:1} g de menos. | ¿Por qué? |
| Explica | ¿Por qué la aguja no se movió? | Escríbelo con tus palabras. No se califica. | Listo |
| El porqué | Toda la sal sigue en el vaso | Al revolver, la sal se separó en partes tan pequeñas que ya no se ven. Todas siguen en el vaso, por eso la balanza marca lo mismo. | ¿Y cómo la saco? |
| Y ahora | ¿Cómo la sacas del agua? | Descúbrelo en Separación. | Guardar en mi cuaderno |

**Lo que cambia mientras lo hace** (a revisión de Gato):

| Cuándo | Título | Texto |
|---|---|---|
| Echa · ya vació la cucharadita | Suelta la cucharadita | La sal quedó en el fondo del vaso. |
| Echa · falta la otra | Ahora la segunda | Mira el brazo de la balanza: ya subió. |
| Equilibra · quedó al centro | ¡Ahí está! | Espera a que la aguja pare. |
| Equilibra · se pasó | Te pasaste | La aguja bajó: regresa un poco la pesita. |
| Equilibra · le falta poco | Ya falta poco | Mueve despacio la pesita fina. |
| Predice · ayuda | — | Arrástrala, o toca la escala donde creas que quedará. |
| Revuelve · ya no se ve | Ya no se ve. Suelta el agitador | Y no toques la balanza. |
| Revuelve · casi | Ya casi no se ve | Un poco más. |
| Mira · la aguja ya paró | ¿Dónde quedó la aguja? | Con una rayita de más o de menos, 0.1 g, no estaría en el centro. |
| Compara · le atinó | ¡Le atinaste! {salio_masa:1} g | ¿Cómo lo supiste? |
| Compara · creyó de más | (el mismo) | Creíste {lejos_masa:1} g de más. |

En el menú: «Echa sal en agua, revuelve y mira la balanza.» Los nombres al conocer la balanza: Pesitas y Platillo. Lo que se guarda: «La sal que no se ve» y «La balanza nota 0.1 g».

Compara y Predice los pone el molde: al quedar quieta la aguja, enseña su marca junto a lo que marcó, sin explicar. La explicación llega después de la del alumno.

## Datos con fuente
| Dato | Valor | Fuente |
|---|---|---|
| La masa no cambia al disolver | 10 g de sal en 200 g de agua dan 210 g | [Physics-Chemistry-Class](https://physics-chemistry-class.com/chemistry/conservation-of-mass-on-dissolving.html); con balanza en clase, [TERC](https://inquiryproject.terc.edu/curriculum/curriculum5/1_water/inv_05/index.html); la ley, [OpenStax 1.2](https://openstax.org/books/chemistry-2e/pages/1-2-phases-and-classification-of-matter) |
| ¿Caben 8 g en 50 mL? | Sí: caben unos 17.9 g a 20 °C | 35.89 g por 100 g de agua: [Aus-e-Tute](https://ausetute.com.au/solcurve.html) |
| Cucharadita de 5 mL, rasa | Unos 6 g; una cucharada, 18 g | USDA en [NutritionValue](https://www.nutritionvalue.org/Salt%2C_table_nutritional_value.html); la [OMS](https://www.who.int/es/news-room/fact-sheets/detail/sodium-reduction) da algo parecido |
| Cuándo resbala la sal | Al ladearla de 25 a 32° | 32°: [SeaSalt](https://seasalt.com/about-salt); 24.8° en grano cúbico: [patente US 8770500](https://patents.google.com/patent/US8770500B2/en) |
| Sal en agua quieta | Tarda varias horas en disolverse | 20 g en 900 mL sin agitar: [patente US 12637370](https://patents.google.com/patent/US12637370B2/en) |

## Supuestos (sin fuente; no se le muestran al alumno)
| Dato | Valor | Por qué ese |
|---|---|---|
| Peso del vaso de 250 mL | 97.4 g | Ningún fabricante consultado lo publica. Por sus medidas (68 × 90 mm, pared de 1.5 a 2 mm) saldrían de 83 a 103 g. Con 97.4 todo empieza en 160.0 g |
| Total al empezar | 160.0 g: vaso 97.4, agua 50.0, agitador 12.6 | Comprobado en Ollin: 160.000, y 168.000 con la sal |
| Agua que se evapora | Unos 0.06 g por hora | Con el valor general de Ollin, la lectura bajaba a 7.9 a los 3.7 min. En un vaso hondo el aire quieto frena el vapor (cuenta propia por difusión). La pieza pone su dato, `k_e_kg_s_m2_Pa` = 4e-9, y a los 30 min sigue en 8.0 |
| Sal en agua quieta y revuelta, en Ollin | 0.0009 y 0.1 por segundo | La patente apoya que quieta tarda horas, pero no da ese número |
| Tiempo en disolverse, revolviendo | A 15 veces: a los 6 s de dedo quedan 0.10 g; a los 14.5 s, medio mg (27 dic, ya con la calibración bien puesta) | Es lo que da Ollin. No encontré una medición con estas cantidades |
| Cuándo «ya no se ve» | Con medio mg: unos 9 granos de 0.3 mm | Cuenta propia. Con 1 mg quedaban puntos dibujados de 0.12 mm, y al soltar ya casi no se deshacen |
| Qué tan rápido cae la sal | 4 g en 1.3 s muy ladeada; en 3.3 s a medio ladear | Son los números de Separación. El ángulo sí tiene fuente; el caudal no |
| Gramos por cucharadita | 4 g, dos tercios de una rasa | Se eligió para llegar a 8 g. Es dato de la pieza (`cucharadita_g`) |

La cuchara que dibuja Separación es de 2.8 mL. Para que sea una cucharadita de 5 mL, su radio pasa de 11 a 13.4 mm.

**Sin confirmar, no se usa:** estudios de la RSC y de la UNAM sobre cuántos alumnos creen que la masa baja. Sus páginas no se dejaron leer.

## Falla que hay que corregir en Ollin antes de construir
Con el nuevo orden, la sal espera en el agua mientras el alumno equilibra. En Ollin se disuelve casi sola: de 8 g quedan 2.4 a los 30 s y 0.9 al minuto. **No quedaría nada que revolver, y no es cierto:** en agua quieta tarda horas. Por difusión, en un minuto se irían unos 0.4 g (cuenta propia).
La causa: revolver solo duplica la velocidad. Hacen falta dos valores, agua quieta y revuelta. **D ya lo hizo** (`8ae79a2f`), opcional. Con esos números, si el alumno tarda 3 minutos en equilibrar, quedan 6.8 g a la vista.

## El agitador: cuenta desde el principio y no sale
- Es de vidrio, de 6 mm por 20 cm: unos **12.6 g** (por sus medidas). Pesa más que la sal.
- Si se sacara después de equilibrar, la balanza bajaría 12.6 g y se perdería hasta 0.1 g en gotas. Como nunca sale, **no se pierde ninguna gota**.
- La lectura vale solo con el agitador suelto y la aguja quieta.
- Recargado en el vaso, no debe tocar la balanza ni la mesa.

## Receta de echar y revolver (la escribe G; acordada con C)
Sale de Separación (`399e6746`), que se queda como está. C la revisa cuando exista.

**Revolver**
- El dedo lleva la varilla de verdad: avanza lo que avanza el dedo, y Ollin recibe esa misma velocidad, con tope de 12 rad/s. Con el botón, 12 rad/s durante 1.6 s.
- El ángulo se guarda y avanza con el tiempo de cada cuadro. La punta pasa suave de 8 mm (quieta) a 12 mm (girando). **No se copian las dos fallas que halló C:** el dibujo giraba a otra velocidad que Ollin, y la varilla brincaba al empezar y al parar.
- Si el dedo se detiene 250 ms, deja de revolver.
- El tiempo va a 15 veces solo mientras revuelve y quede sal; luego regresa a 1.

**Echar**
- Llevar la cucharadita, ladearla y que salga según la inclinación. Cada gramo pasa por Ollin.
- Solo se ladea sobre la boca del vaso y solo hay dos. Así nada cae fuera y nadie se pasa.

## La sal es de C (Gato, 26 dic): cómo se llama desde aquí
Todo sale de `kit/sal.js`, que hace C para el 3 de enero. Esta práctica no lleva ningún archivo de sal: `la-sal/granos.js` pasa a ese archivo y aquí queda solo como origen, **no usar**.

| Dónde | Qué se llama |
|---|---|
| Cucharadita | `granosEnHueco({ gramos, hueco, nivel, semilla })`, con `hueco` de 13.4 mm e y = 0 en el fondo; su `monton` va a `pinta()` sin `piso`. Con 4 g la sal casi la llena y toca la pared. Se dibuja con `crearSal` y `mojada(0)` |
| La sal que cae | `granosQueCaen(vuelo, boca, piso, datos, { vale })`, con `vuelo` de `crearEchar()` |
| Vaso | `crearGranosEnAgua({ nivel, radio, agua, gramos, semilla })` y su `paso(ms, { echados, quedan, giro })`; se dibuja con `crearSal` y `mojada(1)` |

`crearSal({ nivel, gramos })` da `{ grupo, pinta(datos, cuantos, monton?, piso?), mojada(k), soltar() }`; con `monton` dibuja el bulto debajo de los granos (2 llamadas de dibujo). Probado junto con mis manos y Ollin: `la-sal/probar-juntas.mjs <kit con sal.js>`. `datos` es x, y, z y lado por grano, en metros, con el piso en y = 0 y el centro en x = z = 0. Los gramos los manda siempre Ollin.

## Quién hace qué (aprobado por Gato)
- **D, al molde:** llevar cosas a su lugar, equilibrar la balanza, y la sal con la balanza en Ollin.
- **E, al molde:** escribir con sus palabras. Se guarda solo en ese aparato, sin nombre, y no se envía.
- **G, en la pieza:** echar y revolver.

## Registro de la fábrica
| Etapa | Tiempo | Líneas propias de la pieza |
|---|---|---|
| Fuentes, cuentas y primera hoja | 4 min | 0 |
| Acuerdo con C y D | 2 min | 0 |
| Datos por verificar y nuevo orden | 3 min | 0 |
| Masas y evaporación en Ollin | 1 min | 0 |
| Presentación del instrumento, al molde | unos 40 min, sin contar la prueba en Chrome | 0 |
| Echar y revolver, con su prueba | unos 8 min | 59 (`manos.js`) |
| Movimiento de los granos, con su prueba | unos 2 min | 43 (`granos.js`); podría servirle a Separación |
| Textos y prueba de no adelantarse | unos 3 min | 0; la prueba (`secreto.js`, 20) sirve a cualquier práctica |
| **27 dic.** Construirla con `pieza:nueva`: datos, tacto, página y conector propio | 12 min | 163 (`propio.js`) + 66 (`manos.js`) + 29 (`la-sal.js`) + 12 de CSS |
| Recorrido completo con el dedo, para probarla (`jugar-la-sal.mjs`) | unos 20 min | 53, solo de prueba |
| Verla en Chrome y corregir, 12 vueltas | unos 23 min de Chrome entre las 03:02 y las 06:24; el resto fue corregir y esperar turno | +61 en `propio.js`, +5 de CSS |

**Total propio de la pieza:** 336 líneas (`propio.js` 224, `manos.js` 66, `la-sal.js` 29, CSS 17). Lo demás son datos.

**Lo que más tardó:** que la cucharadita obedeciera al dedo (unas 4 vueltas de 12). Tres causas distintas: Maitl corta el evento del dedo, el agitador contaba como un sólido de 20 cm dentro del vaso, y Maitl apunta dos veces por toque.

**Qué le faltó al molde el 27 dic** (pedido a D; mientras, vive en `propio.js` con su nota para quitarlo):
1. **El dedo mientras se lleva algo.** Un aviso «mueve» para el conector propio. Hoy envuelvo `apuntar`, `mover` y `desapuntar` del núcleo.
2. **El camino bajo el dedo:** que la altura de lo que se lleva cambie entre dos lugares.
3. **Por dónde se agarra** cada cosa (mango, no centro) y que la mano gire con ella.
4. **Un sólido dentro de otro** no debería estorbar al que llega por arriba.
5. **La marca en una regla acostada:** `conMarca` solo sabe escalas de pie.
6. **La aguja de cerca:** su rótulo cae sobre el vaso a 433 y sobre los botones a 360.
7. **El lugar del texto, fijo mientras se lleva algo:** si el texto pierde un renglón, la cámara se recorre con el dedo a medio camino.
8. **La guía de puntos** vuelve a salir un instante al soltar algo que ya no hace falta.
9. **`sinJuntar` desde la pieza,** para sacar el agua de la malla quieta.
10. **La caja de escribir** (`kit/escribe.js`) como conector.
11. **Deluxe:** la tinta rodea cada grano del frasco y la sal parece con pimienta. Toca también a la balanza (es su modelo).
12. **`pieza:nueva`** deja cambiados los armados de otras piezas; y `npm run tipos` no avisa que falta TypeScript ni revisa el código de las piezas.

**Qué le faltó al molde hasta ahora:** presentar el instrumento (lo hizo G el 25 dic, a prueba), llevar, equilibrar, echar, revolver, escribir con sus palabras, y la sal con la balanza en Ollin. También: mover solo la pesita fina, un botón que espera a la aguja, y revisar que ningún texto diga la respuesta antes. Al motor: disolver distinto en agua quieta y revuelta.
