# El mechero: una sola idea (propuesta de C, 24 dic 2026)

**Para que Gato decida.** No hay nada construido. El mechero sigue no aprobado.

## La pregunta
¿Qué puede hacer el alumno con el mechero que no logra solo entrando a la flama?

Entrar a la flama enseña **dónde** está el fuego. No deja **escoger qué flama usar para algo**. Eso solo se hace desde afuera, con las manos en la llave y en el collarín.

## La idea: «La flama que alumbra no es la que calienta»
El laboratorio está a oscuras y el mechero es la única luz.

1. **Empieza con la amarilla.** Es grande y alumbra toda la mesa: el tubo con agua, el termómetro, la gradilla.
2. **La pregunta:** «¿Cuál hierve el agua más pronto: la grande y amarilla, o una azul?». El alumno escoge antes de probar.
3. **La sorpresa:** abre el aire, la flama se encoge, se vuelve azul… y **el laboratorio se queda a oscuras**. Pero el agua empieza a subir más rápido.
4. **Lo que tiene que hacer:** hervir el agua y leer a cuántos grados hirvió. Para calentar le conviene la azul; para leer necesita la amarilla. Va y viene con el collarín hasta lograrlo.
5. **El porqué, en dos frases:** «Con poco aire, el gas no se quema completo y deja hollín al rojo: eso es lo que alumbra. Con más aire se quema mejor: calienta más y casi no da luz.»

Dura cerca de dos minutos. Es un solo mando (el aire) y una sola consecuencia que se ve en todo el cuarto.

## Por qué esta y no otra
- **Contradice lo que casi todos creen:** que la flama más grande y brillante calienta más.
- **La luz no es adorno:** el cuarto oscuro es la prueba. Sin él, la sorpresa no existe.
- **Se junta con «Dentro de la flama» sin repetirla.** Si no entiende por qué la azul casi no alumbra, desde ahí entra al cono.

## El fondo
El laboratorio oscuro de F (`escenario.js`, rama `prototipos/f-laboratorio-oscuro`). Ya trae el mechero encendido y deja que la flama dé la luz. F avisa que no lo ha medido en un celular de verdad.

## Qué ya existe y qué falta
| | Estado |
|---|---|
| Hervor del agua según el lugar | Ya está en Ollin y probado |
| Amarilla contra azul, con la misma llave | Ya está: con la llave a 70° hierve en 39 s con la amarilla y en 26 s con la azul |
| Que la flama alumbre el cuarto | Ya está en el escenario de F y en la luz del mechero |
| Cuánto alumbra cada flama | Falta. Se pide a Ollin |
| Quitar lo que sobra del mechero actual | Falta: es más quitar que agregar |

**Verificar:** la diferencia de calor entre las dos flamas es un número de prueba de Ollin, sin fuente. Que la azul calienta más sí es lo común en las guías de laboratorio; **cuánto** más, no se le dirá al alumno hasta tener fuente.

**Lo que no me convence todavía:** a oscuras, el termómetro tiene que dejar de leerse sin que la pantalla parezca descompuesta. Eso se resuelve viéndolo, no aquí.

## Lo que decide Gato
Mi recomendación es hacerla, después de que apruebe la probeta.

¿Se hace esta idea para el mechero, o prefieres que el mechero se quede solo como la puerta para «Dentro de la flama»?
