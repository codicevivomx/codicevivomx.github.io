# Ficha de diseño · Tabla periódica interactiva

Propuesta 3 de `plantilla/biblioteca/propuestas.json`. Solo diseño, sin código. Sigue `docs/estandar-instrumentos.md`
(los números entre paréntesis son sus secciones) hasta donde aplica. Autor: carril B, 6 dic 2026.

**Por qué va tercera:** suma 3 contenidos de Química que hoy no tienen pieza. **No reutiliza** piezas del carril C.

**Advertencia:** no es un instrumento. Es la **lámina mural** que cuelga en el laboratorio y la que viene en la
libreta. El estándar pide que la pieza se use «como la real»; aquí lo real es leer la lámina, y lo que se agrega
(armar el átomo, colorear por propiedad) es un modelo. Por eso en el catálogo su tipo sería «herramienta», no
«instrumento», y las secciones de cuidado y de física del 3D no aplican.

## El objeto real

Tabla periódica mural de 18 grupos y 7 periodos, con los lantánidos y actínidos abajo. Cada casilla trae símbolo,
nombre, número atómico y masa atómica. La versión de la libreta es la misma, en chico.

## Partes y su ficha en 3 líneas (1)

- **Casilla.** Para qué: reúne los datos de un elemento. Cómo: el número entero es el atómico; el decimal, la masa
  atómica. Error común: confundir uno con otro.
- **Grupo (columna).** Para qué: junta elementos que se comportan parecido. Cómo: se lee de arriba abajo. Error
  común: llamarle periodo.
- **Periodo (renglón).** Para qué: indica cuántas órbitas ocupadas tiene el átomo. Cómo: se lee de izquierda a
  derecha. Error común: creer que los vecinos de renglón se parecen.
- **Escalera de metales y no metales.** Para qué: separa metales, no metales y semimetales. Cómo: metales a la
  izquierda, no metales a la derecha. Error común: poner al hidrógeno entre los metales por su lugar.
- **Lantánidos y actínidos.** Para qué: completan los periodos 6 y 7. Cómo: se leen como parte del renglón. Error
  común: tomarlos por una tabla aparte.

## Qué se manipula con la mano (2)

1. **Tocar una casilla** para verla en grande (modo «Conocer»).
2. **Armar el átomo de Bohr** de los primeros elementos: arrastrar electrones a cada órbita; el núcleo ya muestra
   sus protones y neutrones.
3. **Poner los puntos de Lewis:** arrastrar los electrones de valencia alrededor del símbolo.
4. **Colorear la tabla por propiedad** con un selector: electronegatividad, energía de ionización o radio atómico.
5. **Recorrer un grupo o un periodo** con el dedo para ver cómo cambia la propiedad elegida.
6. **Juntar dos elementos** arrastrando una casilla sobre otra para ver si forman un compuesto iónico o molecular.

Sonido y vibración: un clic al encajar cada electrón; un rebote cuando no cabe.

## Qué mide o muestra (5)

- **Lectura de la casilla:** número atómico, masa atómica, grupo, periodo y tipo de elemento.
- **Modelo de Bohr:** protones, neutrones y electrones por órbita.
- **Diagrama de Lewis:** electrones de valencia, ligados al grupo.
- **Tendencias:** cómo cambian el radio atómico, la electronegatividad y la energía de ionización a lo largo de un
  grupo y de un periodo.
- **Dónde está cada elemento:** cuáles predominan en los seres vivos, en la Tierra y en el Universo.
- Vista real: foto de la lámina mural de la escuela y fotos con licencia libre de los elementos que se pueden ver.

## Errores con consecuencia (2)

| Error | Consecuencia que se ve |
|---|---|
| Meter un electrón de más en una órbita llena | Rebota y regresa; no cabe |
| Poner menos o más electrones que protones | El átomo queda con carga y se marca como ion |
| Poner puntos de Lewis de más | El diagrama deja de coincidir con su grupo y la casilla del grupo se apaga |
| Juntar elementos en una proporción que deja carga | El compuesto no se forma; se ve la carga que sobra |
| Leer la masa como número atómico | El átomo armado no coincide con la casilla |

## Cuidar y seguridad (4)

No aplica: no hay nada que limpiar, apagar ni guardar. En su lugar, la ficha de cada elemento peligroso dice por qué
no se maneja en la escuela.

## Guíame (3)

1. Toca una casilla y encuentra su número atómico. 2. Di su grupo y su periodo. 3. Arma su átomo: llena la primera
órbita. 4. Llena la segunda. 5. Cuenta los electrones de la última órbita. 6. Pon sus puntos de Lewis. 7. Colorea la
tabla por electronegatividad. 8. Recorre su periodo y di hacia dónde aumenta. 9. Recorre su grupo y di hacia dónde
aumenta.

## Ponte a prueba (6)

- Preguntas rápidas: ¿metal, no metal o semimetal?, ¿cuántos electrones de valencia?, ¿cuál es más electronegativo?
- **Reto práctico:** «Arma el átomo de un elemento sorpresa de los primeros 18, con sus electrones en la órbita
  correcta, y di su grupo y sus electrones de valencia, en menos de 1 minuto y sin que rebote ninguno».

## Niveles (7)

Secundaria: lectura de la casilla, Bohr, Lewis y tendencias. Prepa y examen: número de oxidación, tipo de enlace por
diferencia de electronegatividad, configuración electrónica.

## Evidencia para el piloto (10)

Pasos completados, electrones mal colocados, aciertos en tendencias y tiempo del reto. Sin datos personales.

## Contenidos de la SEP que atiende

Programa Sintético de la Fase 6 (SEP, 2024). Química, 3.°. Textos completos en `plantilla/biblioteca/curriculo.json`.

| Contenido | Página | Procesos (PDA) |
|---|---|---|
| La Tabla periódica: criterios de clasificación de los elementos químicos y sus propiedades (electronegatividad, energía de ionización y radio atómico). (`qui-7`) | 70 | 1 (elementos predominantes y su ubicación), 2 (grupos, periodos y propiedades periódicas), 3 (modelos de Bohr) y 4 (diagramas de Lewis) |
| Los compuestos iónicos y moleculares: propiedades y estructura, así como su importancia en diferentes ámbitos. (`qui-8`) | 71 | 2 (formación y estructura a partir de las propiedades de la Tabla periódica) |
| Las reacciones de óxido-reducción (redox): identificación del número de oxidación y de agentes oxidantes y reductores. (`qui-12`) | 72 | 2 (transferencia de electrones y cambio del número de oxidación) |

## Por verificar antes de construir (9)

- Todos los valores (masas atómicas, electronegatividad, energía de ionización, radio atómico): tomarlos de una
  fuente única y citarla; ninguno de memoria.
- Hasta qué elemento se arma el átomo de Bohr: el programa dice «los primeros elementos químicos»; fijar el límite
  con el maestro de Química.
- Qué elementos predominan en seres vivos, Tierra y Universo: con fuente.
- Cuál tabla mural usa la escuela (edición y año), para que la de la pantalla sea la misma.
