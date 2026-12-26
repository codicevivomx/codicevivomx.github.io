# «La sal que ya no se ve» · la práctica que probará el molde

**Elegida por Gato el 25 dic 2026. Sin construir:** espera a que D una el molde con sus dos cambios. Todo lo de aquí sale de leer fuentes y de hacer cuentas en node; nada visto en Chrome.

Química 3.º · nivel impecable · lleva a Separación.
**Pregunta:** echas sal en agua, revuelves y desaparece. ¿La balanza también deja de notarla?

## El camino
1. El vaso, el agua y el agitador ya están equilibrados, con la pesita fina en 0. Echa dos cucharaditas de sal, sin llenarlas: 4 g cada una. El brazo sube con la primera.
2. Pone su marca: cuando ya no se vea la sal, ¿cuánto marcará?
3. Revuelve hasta que deja de verse, y suelta. La aguja no regresa.
4. Equilibra con la pesita fina y lee 8.0 g.
5. **Explica con sus palabras** por qué la aguja no regresó. La pieza no lo califica.
6. Hasta entonces sale el porqué, junto a lo que escribió: «Al revolver, la sal se separó en partes tan pequeñas que ya no se ven. Todas siguen en el vaso, por eso la balanza marca lo mismo.» Después: ¿cómo la sacas?

**Por decidir (Gato): equilibrar antes de revolver.** El brazo de esta balanza llega a su tope con solo 2 g de diferencia. Con 8 g de sal se queda arriba aunque faltara una parte, así que «no regresó» no prueba que siga toda. Si primero equilibra y lee 8.0, y luego revuelve, la aguja está en el centro y se movería con una sola rayita (0.1 g). Son los mismos pasos en otro orden, y se mide antes y después.

## Los datos
| Dato | Valor | De dónde sale |
|---|---|---|
| La masa no cambia al disolver | 10 g de sal en 200 g de agua dan 210 g | [Physics-Chemistry-Class](https://physics-chemistry-class.com/chemistry/conservation-of-mass-on-dissolving.html). Con balanza en clase: [TERC, Inquiry Project](https://inquiryproject.terc.edu/curriculum/curriculum5/1_water/inv_05/index.html). La ley: [OpenStax, Chemistry 2e, 1.2](https://openstax.org/books/chemistry-2e/pages/1-2-phases-and-classification-of-matter) |
| ¿Se disuelven 8 g en 50 mL? | Sí. Caben unos 17.9 g a 20 °C; 8 g es el 45 % | 35.89 g por cada 100 g de agua: [Aus-e-Tute](https://ausetute.com.au/solcurve.html) |
| Cucharadita de 5 mL, rasa | Unos 6 g; una cucharada, 18 g | Datos del USDA en [NutritionValue](https://www.nutritionvalue.org/Salt%2C_table_nutritional_value.html). La [OMS](https://www.who.int/es/news-room/fact-sheets/detail/sodium-reduction) dice que 5 g es poco menos de una cucharadita |
| `cucharadita_g` | 4 g: dos tercios de una rasa | Es dato de la pieza. Dos rasas serían 12 g |
| Tiempo en disolverse | Unos 80 s revolviendo; unos 160 s sin revolver | Ollin, con la mesa de Separación. A 15 veces, unos 5 s, y se avisa. Tiempo de modelo: «verificar» |
| Agua que se evapora | 0.02 g en ese rato: no llega a una rayita | Ollin. El tiempo rápido se apaga al disolverse la sal |
| Vaso de 250 mL | 97.4 g, para empezar en 160.0 g exactos | Supuesto: «verificar» con uno real |

La cuchara que dibuja Separación es de 2.8 mL: rasa lleva 3.4 g. Para que sea una cucharadita de 5 mL, su radio pasa de 11 a 13.4 mm.

**Sin confirmar, no se le muestra al alumno:** estudios de la RSC y de la UNAM sobre cuántos alumnos creen que la masa baja. Sus páginas no se dejaron leer.

## El agitador: cuenta desde el principio y no sale
- Es de vidrio, de 6 mm por 20 cm: unos **12.6 g**. Pesa más que la sal.
- Si se mete solo para revolver, la balanza marca 20.6 g. Si se saca después de equilibrar, baja 12.6 g.
- Al sacarlo se lleva una película y una gota: hasta 0.1 g, una rayita. Como nunca sale, **no se pierde ninguna gota**.
- Mientras la mano lo mueve también empuja el vaso. **La lectura vale solo después de soltarlo** y con la aguja quieta. El brazo puede temblar mientras tanto.
- Recargado en el vaso, no debe tocar la balanza ni la mesa.

## No decir la respuesta antes
Hasta que el alumno explique, nada puede decir que la sal sigue ahí, que pesa igual o que no se pierde: títulos, avisos, menú, cuaderno ni textos para lector de pantalla. La prueba automática revisará esas palabras paso por paso.
Lo que escribe se queda en su cuaderno, en su dispositivo. No se manda a ningún lado ni se le pide su nombre.

## Qué le falta al molde
1. **Llevar cosas a su lugar.** Hoy: `propio.js` de la copia (lugares, tomar, soltar, regresar, teclado).
2. **Equilibrar la balanza.** Hoy: `propio.js` (tres pesitas, cuál toca mover, su dibujo).
3. **Echar.** Una cucharita que carga gramos, cae grano por grano y suma masa a la balanza conforme cae.
4. **Revolver.** Separación ya lo resolvió.
5. **Escribir con sus palabras.** El molde solo tiene marca y opciones.
6. **La sal y la balanza juntas en Ollin.** Separación ya las une en su mesa y las cuentas de arriba salieron de ahí; falta conectarlas en el molde.

**Reparto que propone D (25 dic; falta el sí de Gato):** D sube al molde 1, 2, 5 y 6, porque las usarían varias piezas. G escribe 3 y 4 en `propio.js`, para medir la fábrica; si salen bien, D las pasa al molde. D empieza después de las piezas, los límites y la aguja de cerca.

**La aguja y su tope:** el círculo con la aguja real sirve para el fiel, pero solo distingue dentro de ±2 g. Mientras cae la sal, la aguja estará casi siempre arriba. Con 8 g en el platillo, empieza a moverse cuando la pesita fina pasa de 6.0; de ahí se afina de poco en poco hasta 8.0. Falta verlo en Chrome.

## Receta de echar y revolver (acordada con C el 25 dic)
Sale de Separación (`399e6746`), que se queda como está. C la revisa cuando exista.

**Revolver**
- El dedo lleva la varilla: avanza lo que avanza el dedo, y Ollin recibe esa misma velocidad, con tope de 12 rad/s. Más rápido disuelve antes: 129 s a media vuelta por segundo, 81 s a dos vueltas (node). Con el botón, 12 rad/s durante 1.6 s.
- El ángulo se guarda y avanza con el tiempo de cada cuadro. La punta pasa suave de 8 mm (quieta) a 12 mm (girando). **No se copia de Separación:** ahí el dibujo gira a otra velocidad que Ollin y la varilla brinca al empezar y al parar; C lo anotó en su lista.
- Si el dedo se detiene 250 ms, deja de revolver.
- El tiempo va a 15 veces solo mientras revuelve y quede sal; luego regresa a 1. Se dice en el paso.

**Echar**
- Se copia el gesto: llevar la cucharadita, ladearla y que salga según la inclinación.
- No se copian las cuentas: cada gramo pasa por Ollin.
- Solo se ladea sobre la boca del vaso, y solo hay dos cucharaditas. Así nada cae fuera y nadie se pasa; la sal disuelta ya no se podría recoger.
- El caudal no tiene fuente: «verificar».

## Registro de la fábrica
| Etapa | Tiempo | Líneas propias de la pieza | Subió al kit |
|---|---|---|---|
| Fuentes, cuentas y esta hoja | 4 min | 0 | 0 |
