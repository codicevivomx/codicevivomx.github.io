# Ficha de diseño · Termómetro de laboratorio

Propuesta 2 de `plantilla/biblioteca/propuestas.json`. Solo diseño, sin código. Sigue `docs/estandar-instrumentos.md`
(los números entre paréntesis son sus secciones). Autor: carril B, 6 dic 2026.

**Por qué va segundo:** suma 3 contenidos de Física que hoy no tienen pieza y aprovecha el mechero que el carril C ya
modela.

## El instrumento real

**Termómetro de vidrio de líquido rojo** (alcohol teñido), el de varilla que hay en el laboratorio de secundaria. No
es el clínico ni el digital. Se usa montado, no en la mano:

| Pieza | Para qué sirve |
|---|---|
| Termómetro de vidrio | Mide la temperatura |
| Soporte universal con pinza | Lo sostiene derecho, con el bulbo dentro del líquido |
| Vaso de precipitados | Contiene el agua o el hielo |
| Tripié y tela de alambre | Sostienen el vaso sobre la flama |
| Mechero de Bunsen | Calienta (pieza del catálogo, carril C) |
| Cronómetro | Para anotar la temperatura cada minuto (pieza del catálogo) |

## Partes y su ficha en 3 líneas (1)

- **Bulbo.** Para qué: guarda el líquido que se dilata. Cómo: debe quedar todo dentro del agua, sin tocar el vaso.
  Error común: apoyarlo en el fondo; marca de más.
- **Columna de líquido.** Para qué: es lo que se lee. Cómo: se espera a que deje de moverse. Error común: leer
  mientras todavía sube.
- **Escala.** Para qué: da el valor en grados Celsius. Cómo: se lee la raya a la altura de la punta de la columna y
  se estima entre rayas. Error común: confundir cuánto vale cada raya.
- **Vástago.** Para qué: de ahí se sujeta. Cómo: la pinza lo aprieta por arriba, sin tapar la escala. Error común:
  apretar de más; el vidrio se estrella.
- **Pinza y nuez del soporte.** Para qué: suben y bajan el termómetro. Cómo: se afloja, se desliza y se aprieta.
  Error común: dejarla floja; el termómetro resbala hasta el fondo.

## Qué se manipula con la mano (2)

1. Aflojar la nuez, subir o bajar la pinza y apretar (arrastre vertical con tope).
2. Meter el bulbo al agua y ver cuánto queda sumergido.
3. Subir o bajar la vista (la cámara) hasta quedar a la altura de la punta de la columna.
4. Encender y regular el mechero (la pieza de C, tal cual).
5. Poner hielo en el vaso con las pinzas.
6. Arrancar el cronómetro y anotar la lectura de cada minuto en la tabla.

Sonido y vibración: clic de la nuez, hervor que crece, vidrio contra vidrio al tocar el vaso.

## Qué mide o muestra (5)

- **La temperatura,** leída en la escala, estimando entre rayas.
- **La curva de calentamiento,** que el alumno arma con sus lecturas: con hielo la temperatura se queda quieta
  mientras se funde; luego sube; al hervir se vuelve a quedar quieta aunque la flama siga.
- **El equilibrio térmico:** al juntar agua caliente y fría, la lectura se detiene en un valor intermedio.
- Vista ilustrada (qué buscar en la columna) y vista real: foto propia del termómetro de la escuela en cada momento.

## Errores con consecuencia (2 y 4)

| Error | Consecuencia que se ve |
|---|---|
| Bulbo apoyado en el fondo o en la pared | Marca más que el agua: está midiendo el vidrio caliente |
| Bulbo a medio sumergir | Marca menos; la curva sale chueca |
| Leer desde arriba o desde abajo | La lectura cambia según la altura de la vista (paralaje) |
| Leer antes de que la columna se detenga | Lectura baja; no coincide con la del compañero |
| Sacarlo del agua para leer | La columna baja mientras lo lees |
| Usarlo para agitar | El bulbo se rompe: vidrio y líquido rojo en el vaso, práctica detenida |
| Pasarlo de agua hirviendo a hielo | El vidrio se estrella |
| Dejarlo en la orilla de la mesa | Rueda y cae |

## Cuidar y seguridad (4)

Antes: revisar que la columna no esté cortada (con burbujas) y que el vidrio no tenga grietas. Después: dejarlo
enfriar al aire, secarlo y guardarlo acostado en su estuche. Si se rompe: no tocar el vidrio con la mano; avisar.

## Guíame (3)

1. Revisa el termómetro. 2. Sujétalo en la pinza. 3. Pon agua en el vaso. 4. Baja el termómetro hasta que el bulbo
quede dentro del agua, sin tocar el vaso. 5. Ponte a la altura de la columna. 6. Espera y lee. 7. Enciende el
mechero. 8. Anota la lectura cada minuto. 9. Sigue anotando cuando hierva. 10. Apaga, deja enfriar y guarda.

## Ponte a prueba (6)

- Preguntas rápidas: partes, cuánto vale cada raya, qué lectura marca esta imagen.
- **Reto práctico:** «Lleva el agua hasta que hierva, anota la temperatura cada minuto sin que el bulbo toque el
  vaso y di a qué temperatura hirvió, con un error de un grado o menos, en menos de 4 minutos».

## Niveles (7)

Secundaria: leer, curva de calentamiento, equilibrio térmico. Prepa y examen: escalas Kelvin y Fahrenheit, calor
específico, por qué el agua hierve a menor temperatura en lugares altos.

## Evidencia para el piloto (10)

Pasos completados, errores por tipo, diferencia entre la lectura del alumno y la real, y tiempo del reto. Sin datos
personales.

## Contenidos de la SEP que atiende

Programa Sintético de la Fase 6 (SEP, 2024). Física, 2.°. Textos completos en `plantilla/biblioteca/curriculo.json`.

| Contenido | Página | Procesos (PDA) |
|---|---|---|
| Estados de agregación de la materia. (`fis-4`) | 66 | 1 (temperatura de fusión y de ebullición) y 2 (temperatura y equilibrio térmico con el modelo de partículas) |
| Saberes y prácticas para el aprovechamiento de energías y la sustentabilidad. (`fis-7`) | 67 | 2 (el calor como forma de energía) y 4 (experimentos con la energía del Sol) |
| Fenómenos, procesos y factores asociados al cambio climático. (`fis-10`) | 68 | 1 y 2 (diferenciar calor, radiación y temperatura) |

## Por verificar antes de construir (9)

- Intervalo y división de la escala del termómetro de la escuela (medirlo y fotografiarlo).
- Líquido del termómetro escolar actual y su norma (los de mercurio se han ido retirando): citar la fuente.
- Temperatura de ebullición del agua a la altitud de la escuela: tomarla de una tabla con fuente y comprobarla con
  una lectura real.
- Velocidad real de calentamiento (grados por minuto con ese vaso y esa flama): medirla en el laboratorio.
