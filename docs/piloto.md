# Piloto en una secundaria técnica (propuesta, 8 dic 2026)

Propuesta del carril B. Lo que Gato debe decidir va como **[por definir]**. El material imprimible está en
`plantilla/biblioteca/piloto/` (lo arma `piloto.json`; prueba: `plantilla/biblioteca/pruebas/piloto.mjs`). El resumen
para la DGEST está en la sección «Piloto» de `plantilla/biblioteca/dgest/`.

## Qué se quiere saber

Si trabajar con Amoxtli **antes** de la práctica real de laboratorio hace que los alumnos:

1. aprendan más del contenido de la SEP de ese instrumento (prueba corta antes y después);
2. trabajen mejor en el laboratorio: menos tiempo para lograr la tarea, menos errores y menos equipo roto.

Es lo que la presentación a la DGEST dice que «el piloto debe medir» (sección «La solución»).

## Qué se prueba

Los 5 instrumentos del piloto (corrección de Gato, 14 dic: microscopio, estereoscópico, mechero, balanza y separación de
mezclas; antes decía termómetro y probeta en lugar de mechero y separación), cada uno con el contenido del programa que
el catálogo ya le liga (`plantilla/biblioteca/catalogo.json`; SEP, *Programa Sintético de la Fase 6*, 2024):

| Instrumento | Grado | Contenido (página) | Procesos que mide la prueba |
|---|---|---|---|
| Microscopio | Biología 1.° | bio-8, «Importancia del microscopio…» (p. 65) | 2 |
| Microscopio estereoscópico | Biología 1.° | bio-8 (p. 65) | el contenido en general |
| Balanza granataria | Química 3.° | qui-2, propiedades extensivas e intensivas (p. 69); fis-2, unidades y medidas (p. 66) | qui-2: 2 · fis-2: 3 |
| Mechero de Bunsen | Química 3.° | qui-10, las reacciones químicas y la energía en forma de calor (p. 71) | 1 y 3 |
| Separación de mezclas | Química 3.° | qui-3, mezclas y métodos de separación (p. 69) | 1 y 3 |

Los instrumentos son de dos grados distintos (1.° y 3.°), así que el piloto puede ser de uno solo (lo más sencillo: microscopio en
1.°) o de todos, con un par de grupos por grado. **[por definir]**

## Grupos

En cada grado del piloto, dos grupos del mismo grado y, de preferencia, con el mismo maestro:

- **Grupo A (con Amoxtli):** una sesión con el instrumento en Amoxtli antes de la práctica real (la actividad de la
  ficha para maestros, 50 min; o dos de 25). En el proyector del salón, con el maestro y por turnos; si la escuela
  tiene computadoras o tabletas, también en equipos. El celular personal es opcional: solo si el maestro lo programa y
  lo guía. Las piezas necesitan internet mientras se usan; sin internet, solo el microscopio, con su versión en USB.
- **Grupo B (sin Amoxtli):** su clase de siempre antes de la práctica real.

Qué grupo es A y cuál es B se decide antes de la prueba «antes», sin ver resultados (por ejemplo, con un volado).
Al terminar el piloto, el grupo B también usa Amoxtli.

**Con turnos, no todos manejan el instrumento.** En la semana del microscopio pasan 7 alumnos en dos sesiones de 25 min
(3 + 3 y 1 en el reto); los demás predicen, leen, anotan o deciden el siguiente paso desde su lugar. Por eso:

- en la hoja de registro se anota **cuántos alumnos manejaron el instrumento** y **cuántos participaron desde su lugar**
  (solo cantidades, sin nombres);
- al dar resultados se dicen esas dos cantidades. No se dice «el grupo practicó» si solo pasaron algunos;
- si un grupo trabajó en equipos con computadoras o tabletas y otro solo con el proyector, se reportan por separado.

Escuela, grados, grupos y maestros: **[por definir]**.

## Duración

Por instrumento, cuatro momentos en dos semanas como máximo:

| Momento | Grupo A | Grupo B | Tiempo |
|---|---|---|---|
| 1. Prueba «antes» | sí | sí | 15 min |
| 2. Preparación | Amoxtli (ficha docente; la de clase de 25 min está en `plantilla/biblioteca/maestros/clase.html`) | clase de siempre | 25 a 50 min |
| 3. Práctica real en el laboratorio | sí | sí | lo que dure la práctica |
| 4. Prueba «después» | sí | sí | 15 min |

Con los dos microscopios en la misma práctica de 1.° (y la balanza, el mechero y la separación en las de 3.°), el piloto completo (5 instrumentos) cabe en unas **2 a 3
semanas** si los grados avanzan en paralelo. Fechas: **[por definir]**.

## Qué se mide

1. **Prueba corta, antes y después** (`piloto/prueba.html?i=<instrumento>`). La misma prueba las dos veces: 9 o 10
   preguntas de opción múltiple (3 opciones) por instrumento, 15 minutos. Cada pregunta dice en la clave de qué
   contenido y página del programa es y de dónde sale el dato (archivo de datos del instrumento o texto del
   programa); nada está supuesto. La clave va en otra hoja, solo para el maestro.
2. **Práctica real** (hoja de registro, sección 2), por equipo:
   - **tiempo**: desde que el equipo recibe el instrumento hasta que logra la tarea (la tarea y cuándo termina están en
     la hoja; por ejemplo, microscopio: la muestra enfocada a 40×);
   - **errores**: de 6 a 7 errores por instrumento, tomados de los que el propio instrumento cuenta (por ejemplo,
     mechero: abrir el gas antes del cerillo, calentar con la flama amarilla, tocar el tubo caliente); una raya cada vez que pasa;
   - **equipo dañado**: qué se rompió o quedó mal, por equipo y en total.
3. **Lo que registra Amoxtli** (solo grupo A, sección 3): cuántos alumnos lo manejaron y cuántos participaron desde su
   lugar, y el resumen del instrumento (pasos de Guíame, errores,
   preguntas bien, reto logrado y su tiempo), copiado a mano por el maestro.
4. **Opinión del maestro** (sección 4): cuatro afirmaciones de 1 a 5 y dos preguntas abiertas.

Cómo se compara: el promedio de aciertos de cada grupo antes y después, y cuánto subió cada uno; minutos, errores y
equipo dañado por equipo, en cada grupo. Con dos grupos los resultados son **descriptivos**: muestran una
tendencia, no prueban un efecto. Para afirmarlo harían falta más grupos o más escuelas.

**Límite que conviene decir a la DGEST:** varias preguntas tratan temas que el grupo A ve en Amoxtli (con otras
palabras; ninguna es copia, lo revisa la prueba automática). Por eso la prueba no basta: la práctica real y el equipo
dañado son la medida principal.

## Cómo se protegen los datos

- **Ningún dato personal de menores.** La prueba no lleva nombre: el alumno solo marca grupo (A o B) y momento
  (antes o después). La hoja de registro solo lleva números por grupo y por equipo. No se toman fotos ni videos de
  los alumnos.
- **Amoxtli no pide ni manda nada.** Su evidencia (kit, `plantilla/interactivos/kit/evidencia.js`) es un contador de
  pasos, errores, preguntas y retos guardado solo en el aparato, sin nombre; el maestro copia el resumen a la hoja.
- **Las hojas de los alumnos se quedan en la escuela.** La página no envía nada: la escuela solo entrega al equipo de Amoxtli los conteos por grupo (hoja de
  registro), y así se reportan a la DGEST.
- No se comparan alumnos ni se califica con la prueba: solo cuenta el total de aciertos por pregunta y por grupo.
- Aviso a las familias y permiso de la escuela según lo pida la DGEST: **[por definir]**.

## Lo que falta decidir (Gato)

- Escuela, grados y grupos; qué grupo es A.
- Fechas y quién aplica (el maestro de la materia u otra persona).
- Si se hace con los 5 instrumentos o solo con el microscopio.
- Si hay proyector con computadora e internet en el salón, o se lleva la versión USB del microscopio; y si además hay
  computadoras o tabletas para trabajar en equipos. (Decidido el 25 dic: la forma principal es el proyector.)
- Contacto para la DGEST y a quién se entregan los resultados.

## Material

| Archivo | Qué es |
|---|---|
| `plantilla/biblioteca/piloto/index.html` | cómo se aplica y enlaces a todo |
| `plantilla/biblioteca/piloto/prueba.html?i=<id>` | prueba del alumno (1 hoja carta) y clave del maestro (otra hoja) |
| `plantilla/biblioteca/piloto/registro.html?i=<id>` | hoja de registro del maestro por grupo (2 hojas carta) |
| `plantilla/biblioteca/piloto/piloto.json` | preguntas, clave, origen de cada dato, tarea y errores de la práctica |

`<id>`: `microscopio`, `microscopio-estereoscopico`, `balanza`, `mechero`, `separacion-de-mezclas`. Cada uno enlaza también su
ficha de clase de 25 min (`plantilla/biblioteca/maestros/clase.html?pieza=<id>`: duración, uso en clase y procesos de la SEP).
