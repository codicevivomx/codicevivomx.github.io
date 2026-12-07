# Ficha de diseño · Multímetro con circuito sencillo

Propuesta de `plantilla/biblioteca/propuestas.json` (`multimetro`). Solo diseño, sin código. Sigue
`docs/estandar-instrumentos.md` (los números entre paréntesis son sus secciones). Autor: carril B, 6 dic 2026.

**Por qué importa:** no suma contenidos nuevos por sí sola (los que atiende ya los toca otra propuesta), pero cubre
más procesos: la parte experimental de electricidad y la prueba de conductividad que distingue compuestos iónicos de
moleculares.

## El instrumento real

Un **multímetro digital** de laboratorio escolar, con un circuito sencillo de pila y foco para tener algo que medir.

| Pieza | Para qué sirve |
|---|---|
| Pantalla | Muestra la lectura |
| Perilla selectora | Elige qué se mide (voltaje, corriente, resistencia, continuidad) y la escala |
| Bornes | Donde se conectan las puntas; el común y el de medición |
| Puntas de prueba roja y negra | Tocan el circuito |
| Portapilas con pilas | La fuente del circuito |
| Foco con base (o led con resistencia) | Lo que el circuito enciende |
| Interruptor | Abre y cierra el circuito |
| Cables con caimanes | Unen las piezas |
| Vaso con dos electrodos | Para probar si una disolución conduce (agua, agua con sal, agua con azúcar) |

## Partes y su ficha en 3 líneas (1)

- **Perilla.** Para qué: elegir la magnitud y la escala. Cómo: se gira antes de tocar el circuito. Error común: medir
  voltaje con la perilla en corriente.
- **Bornes.** Para qué: conectar las puntas. Cómo: negra al común, roja al de la magnitud que se mide. Error común:
  dejar la roja en el borne de corriente.
- **Puntas.** Para qué: tocar dos puntos del circuito. Cómo: se sujetan por el mango aislado. Error común: tocar el
  metal con los dedos.
- **Pantalla.** Para qué: leer. Cómo: se espera a que el número se quede quieto y se lee con su unidad. Error común:
  olvidar el signo o el prefijo.
- **Interruptor.** Para qué: abrir el circuito. Cómo: abierto mientras se conecta. Error común: armar con el circuito
  cerrado.

## Qué se manipula con la mano (2)

1. Armar el circuito: arrastrar pila, interruptor y foco y unirlos con los cables.
2. Girar la perilla a la magnitud y escala.
3. Meter las puntas en sus bornes.
4. Voltaje: tocar con las puntas los dos extremos del foco (en paralelo).
5. Corriente: abrir el circuito y meter el multímetro en el camino (en serie).
6. Continuidad: probar un cable sano y uno roto.
7. Conductividad: meter los electrodos al vaso y ver si el foco prende con cada disolución.

Sonido y vibración: clic de la perilla en cada posición, pitido de continuidad, clic del interruptor.

## Qué mide o muestra (5)

- **Voltaje** entre dos puntos, **corriente** que pasa y **resistencia** de un componente (este último, sin pila).
- **Continuidad:** si el camino está completo.
- **Por dónde va la corriente:** el circuito se ilumina por tramos según esté abierto o cerrado.
- **Qué disolución conduce y cuál no,** y lo que eso dice del compuesto disuelto (iónico o molecular).
- Vista ilustrada (qué buscar) y vista real: fotos propias del multímetro de la escuela y sus posiciones.

## Errores con consecuencia (2 y 4)

| Error | Consecuencia que se ve |
|---|---|
| Medir corriente en paralelo | Corto: salta el fusible del multímetro y la pantalla queda en cero; hay que reponerlo |
| Escala muy chica | La pantalla marca fuera de rango |
| Puntas al revés | La lectura sale con signo negativo |
| Medir resistencia con la pila conectada | Lectura sin sentido |
| Circuito abierto | El foco no prende y la corriente marca cero |
| Dejar el multímetro prendido | La batería del aparato se acaba; la siguiente práctica no arranca |

## Cuidar y seguridad (4)

Antes: **solo pilas, nunca el contacto de la pared**; manos secas; revisar que los cables no estén pelados. Después:
apagar el multímetro, desconectar la pila y guardar las puntas enrolladas sin doblarlas. La pieza incluye una revisión
breve del protocolo de seguridad, porque el programa lo pide.

## Guíame (3)

1. Reconoce las partes. 2. Arma el circuito con el interruptor abierto. 3. Ciérralo: el foco prende. 4. Pon la perilla
en voltaje. 5. Conecta las puntas a sus bornes. 6. Mide el voltaje del foco. 7. Abre el circuito y mide la corriente
en serie. 8. Prueba la continuidad de un cable. 9. Prueba qué disolución conduce. 10. Di qué compuesto es iónico.
11. Apaga, desconecta y guarda.

## Ponte a prueba (6)

- Preguntas rápidas: dónde va cada punta, en serie o en paralelo, qué significa fuera de rango.
- **Reto práctico:** «El foco no prende: encuentra la falla con el multímetro sin quemar el fusible». Las fallas
  posibles (pila gastada, cable roto, foco fundido) salen al azar.

## Niveles (7)

Secundaria: armar, medir con cuidado, interpretar y revisar la seguridad. Prepa y examen: ley de Ohm, circuitos en
serie y en paralelo, potencia.

## Evidencia para el piloto (10)

Mediciones correctas, fusibles quemados, errores por tipo y tiempo del reto. Sin datos personales.

## Contenidos de la SEP que atiende

Programa Sintético de la Fase 6 (SEP, 2024). Textos completos en `plantilla/biblioteca/curriculo.json`.

| Contenido | Materia y página | Procesos (PDA) |
|---|---|---|
| Interacciones de la electricidad y el magnetismo. (`fis-8`) | Física, 2.°, p. 67 | 1 (manifestaciones y aplicaciones de la electricidad; cuidados y protocolos de seguridad) |
| Los compuestos iónicos y moleculares: propiedades y estructura, así como su importancia en diferentes ámbitos. (`qui-8`) | Química, 3.°, p. 71 | 1 (diferenciar compuestos iónicos y moleculares por sus propiedades en actividades experimentales) |

No atiende magnetismo, luz ni ondas electromagnéticas (procesos 2 a 4 de `fis-8`).

## Por verificar antes de construir (9)

- Modelo de multímetro que tiene la escuela: posiciones de la perilla, bornes y escalas, fotografiados.
- Voltaje de las pilas y datos del foco: leídos en las piezas reales.
- Lecturas reales del circuito armado: medirlas en el laboratorio; no se calculan de memoria.
- Protocolo de seguridad eléctrica que usa la escuela, para citarlo tal cual.
- Qué disoluciones conducen lo suficiente para prender el foco con esas pilas: probarlo.
