# Microscopio · tutorial interactivo (inicio 3 dic 2026)

Primera pieza del **piloto escolar** (material gratis en la secundaria de Gato, propuesto vía el representante de
un diputado). Es la puerta al «libro de química/biología» por niveles. Se trabaja con el método de
`docs/metodo-piezas.md`: una pieza a la vez en el laboratorio, aprobación de Gato y luego integración.

## Rumbo (decisiones de Gato, 3 dic)
- Microscopio **óptico compuesto, monocular, con luz LED**, como los de secundaria. Todas las partes funcionan.
- Tutorial paso a paso **con reacción en cada paso y con errores que tienen consecuencia**.
- Sonidos (siempre apagados al inicio; ninguna información depende solo del audio).
- Catálogo de muestras en un «cajón de laminillas»: cada una en **versión ilustrada animada** (enseña qué buscar)
  y **versión real** (foto por el ocular), con un deslizador entre las dos. Empezar con 3; el catálogo crece después;
  idea a futuro: paquetes temáticos de pago.
- Estilo: misma familia que el taller (render ilustrado NPR), ver «Estilo» abajo.

## Estilo
- **El aparato:** NPR del taller (3 tonos, metal pintado, contorno en lo tocable), **pero con proporciones
  reales**: aquí se enseña a reconocer las partes, así que no se deforma la silueta. Lo único que se agranda
  (~120 %) son los controles que se tocan (tornillos, revólver, perillas del carro, interruptor) para que sean
  fáciles de usar con el dedo en el cel.
- **Grabados y textos** (aumentos 4×/10×/40×/100×, escalas del carro): nítidos, como lo impreso del taller.
- **Vista por el ocular:** otro lenguaje a propósito: círculo de luz con viñeta, desenfoque real según el foco,
  brillo según el diafragma. Versión ilustrada = dibujo científico limpio con etiquetas; versión real = foto.
- Sin imágenes de IA para las muestras reales.

## Partes (todas modeladas y nombradas; cada una se puede tocar para ver su ficha)
| Parte | Qué hace | Interacción |
|---|---|---|
| Ocular (10×) y tubo | Amplía la imagen del objetivo | Mirar (abre la vista por el ocular) |
| Revólver | Cambia de objetivo | Tocar/girar; clic al quedar en posición |
| Objetivos 4×, 10×, 40×, 100× | Primera ampliación; aumento total = ocular × objetivo (40×, 100×, 400×, 1000×) | — |
| Platina con pinzas | Sostiene la laminilla | Colocar laminilla (vista desde arriba) |
| Carro (perillas X/Y) | Mueve la laminilla | Arrastrar perillas; la imagen se mueve al **revés** |
| Condensador | Concentra la luz en la muestra | Subir/bajar |
| Diafragma | Regula cuánta luz y el contraste | Palanca |
| Tornillo macrométrico | Enfoque grueso (sube/baja la platina) | Girar |
| Tornillo micrométrico | Enfoque fino | Girar |
| Fuente de luz LED + perilla de intensidad | Ilumina desde abajo | Interruptor + perilla |
| Brazo y base | Estructura; por donde se carga | Paso 1 |

## Guion del tutorial (cadena: algo funciona → aparece un problema → se resuelve)
1. **Cargarlo:** una mano en el brazo y la otra bajo la base. *Error:* cargarlo de un lado → se ladea, aviso.
2. **Ponerlo en la mesa y prender la luz** con la intensidad baja. *Error:* luz al máximo → al mirar, todo blanco.
3. **Revólver a 4×** (el objetivo más corto). Clic.
4. **Colocar la laminilla** (vista desde arriba) con la muestra centrada sobre el orificio y sujetarla con las pinzas.
5. **Subir la platina mirando de lado** con el macrométrico, hasta que el objetivo quede cerca sin tocar.
6. **Mirar por el ocular y bajar despacio** con el macrométrico hasta que aparezca la imagen; afinar con el
   micrométrico.
7. **Ajustar el diafragma** hasta que se vean bordes y contraste. *Problema:* muy abierto → lavado; muy cerrado → oscuro.
8. **Buscar con el carro:** mover la laminilla a la derecha → la imagen va a la izquierda (la imagen está invertida).
   Momento de «¡ah!».
9. **Cambiar a 10×:** casi queda enfocado (objetivos parfocales); solo micrométrico.
10. **Cambiar a 40×:** solo micrométrico. *Error:* usar el macrométrico aquí → el objetivo choca y la laminilla se
    estrella (crujido, grieta en el vidrio, se reinicia el paso).
11. **Al terminar:** bajar la platina, regresar a 4×, quitar la laminilla, bajar la luz y apagar.
- 100× con aceite de inmersión: fuera del piloto (nivel prepa/examen, después).
- Otros errores con consecuencia: empezar directo en 40× → no se encuentra nada; tocar la lente con el dedo →
  mancha borrosa que hay que limpiar con papel para lentes.

## Muestras del piloto (3)
| Muestra | Tinción | Qué se ve | Por aumento |
|---|---|---|---|
| Epidermis de cebolla | Lugol (yodo) | Células rectangulares tipo ladrillo, pared celular, núcleo | 4×: capa; 10×: «ladrillos»; 40×: núcleo |
| Mucosa de la mejilla | Azul de metileno | Células planas irregulares sueltas, núcleo, membrana | 10×: manchitas; 40×: núcleo; comparar con cebolla (sin pared) |
| Epidermis de hoja (envés) | Sin tinción o ligera | Estomas y células oclusivas | 10×: patrón; 40×: estoma abierto/cerrado |
- Versión real: fotos por el ocular de un microscopio de la escuela (si se puede) o colecciones con licencia libre,
  siempre con crédito.

## Sonidos
Clic del revólver, trinquete suave de los tornillos, perillas del carro, laminilla sobre la platina (vidrio con
metal), pinzas, interruptor y zumbido muy bajo del LED, crujido del vidrio en el error de 40×.

## Niveles (después del piloto)
Cada muestra con nivel secundaria / prepa / examen de admisión (más partes, cálculo de aumento y campo visual,
100× con aceite, células procariotas).

## Orden de producción
1. Este guion (✔ borrador 3 dic, espera aprobación de Gato).
2. **Microscopio en el laboratorio** (Claude Code + skill): capturas NPR en 3/4 y desde arriba; fotos de un
   microscopio real de la secundaria como referencia, si se consiguen.
3. Laminilla + cajón de laminillas.
4. Vista por el ocular (página): enfoque, diafragma, carro invertido, aumentos.
5. Las 3 muestras (ilustrada + real).
6. Tutorial completo con sonidos; prueba en el cel; presentación para el piloto.
