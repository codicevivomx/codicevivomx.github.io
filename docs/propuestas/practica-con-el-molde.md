# «La sal que ya no se ve» · la práctica que probará el molde

**Elegida por Gato el 25 dic 2026; orden y reparto aprobados a las 21:00. Sin construir** hasta que D dé el commit (meta: 6 de enero; la práctica, 10 de enero). Todo sale de leer fuentes y de cuentas en node; nada visto en Chrome.

Química 3.º · nivel impecable · lleva a Separación.
**Pregunta:** echas sal en agua, revuelves y desaparece. ¿La balanza también deja de notarla?

## El camino (orden aprobado)
1. **Echa la sal.** El vaso, el agua y el agitador ya están equilibrados, con la pesita fina en 0. Dos cucharaditas, sin llenarlas: 4 g cada una. El brazo sube con la primera y la sal se queda en el fondo, a la vista.
2. **Equilibra y lee 8.0 g** con la pesita fina. La aguja empieza a moverse al pasar de 6.0.
3. **Pone su marca:** cuando ya no se vea la sal, ¿cuánto marcará?
4. **Revuelve** hasta que deja de verse. El paso avisa: «Mientras revuelves, el tiempo corre 15 veces más rápido.» El brazo puede temblar, porque la mano empuja.
5. **Suelta y mira la aguja.** Se queda en el centro. Una sola rayita de diferencia (0.1 g) la movería.
6. **Explica con sus palabras:** «¿Por qué la aguja no se movió?» Se puede saltar y no se califica.
7. **El porqué,** junto a lo que escribió: «Al revolver, la sal se separó en partes tan pequeñas que ya no se ven. Todas siguen en el vaso, por eso la balanza marca lo mismo.» Después: ¿cómo la sacas?

**No decir la respuesta antes:** hasta el paso 7, nada puede decir que la sal sigue ahí, que pesa igual o que no se pierde: títulos, avisos, menú, cuaderno ni textos para lector de pantalla. La prueba automática lo revisará paso por paso.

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
| Tiempo en disolverse, revolviendo | Unos 80 s; a 15 veces, unos 5 s | Es lo que da Ollin. No encontré una medición con estas cantidades |
| Qué tan rápido cae la sal | 4 g en 1.3 s muy ladeada; en 3.3 s a medio ladear | Son los números de Separación. El ángulo sí tiene fuente; el caudal no |
| Gramos por cucharadita | 4 g, dos tercios de una rasa | Se eligió para llegar a 8 g. Es dato de la pieza (`cucharadita_g`) |

La cuchara que dibuja Separación es de 2.8 mL. Para que sea una cucharadita de 5 mL, su radio pasa de 11 a 13.4 mm.

**Sin confirmar, no se usa:** estudios de la RSC y de la UNAM sobre cuántos alumnos creen que la masa baja. Sus páginas no se dejaron leer.

## Falla que hay que corregir en Ollin antes de construir
Con el nuevo orden, la sal espera en el agua mientras el alumno equilibra. En Ollin se disuelve casi sola: de 8 g quedan 2.4 a los 30 s y 0.9 al minuto. **No quedaría nada que revolver, y no es cierto:** en agua quieta tarda horas. Por difusión, en un minuto se irían unos 0.4 g (cuenta propia).
La causa: revolver solo duplica la velocidad. Hacen falta dos valores, agua quieta y revuelta. **D lo hace** en lo del 6 de enero, opcional, con prueba de que Separación, mechero y termómetro queden igual.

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

**Qué le faltó al molde hasta ahora:** llevar, equilibrar, echar, revolver, escribir con sus palabras, y la sal con la balanza en Ollin. Al motor: disolver distinto en agua quieta y revuelta.
