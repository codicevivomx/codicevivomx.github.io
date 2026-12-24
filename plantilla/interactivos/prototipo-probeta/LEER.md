# Prototipo · la probeta en nivel impecable

Solo los primeros 20 segundos y la sorpresa. **No es la pieza:** la probeta de hoy no se tocó. Rama `prototipos/e-probeta`.

**Verlo:** abrir `plantilla/interactivos/prototipo-probeta/index.html` con el servidor del repositorio.
**Probarlo:** `node plantilla/modelos/kit-instrumentos/fuentes/revisar-lectura.mjs prototipo-probeta`, con turno.

## Qué pasa
1. Una piedra cuelga sobre la probeta, con agua hasta 50. El alumno pone una liga donde cree que llegará el agua.
2. Baja la piedra con el dedo. El agua sube a 59: la piedra ocupa 9 mL.
3. Pone otra liga para un tornillo que pesa más. El agua sube menos, a 54, y las dos probetas quedan juntas.

## De dónde salen los datos
- **Piedra, 9 mL y 24 g; tornillo, 4 mL y 31 g:** los ejemplos que ya usa la probeta. Sus densidades (2.7 y 7.8 g/mL) son las de una roca común y del acero. No son objetos medidos: son un ejemplo.
- **El dibujo ocupa lo que dice:** el volumen de las figuras, calculado, da 9.0 y 4.0 mL.
- **Agua y vidrio:** cada rayo se desvía con la ley de Snell, con índices 1.33 y 1.50. Por eso la piedra se ve más ancha dentro del agua.
- **Simplificado:** las burbujas suben más despacio que las reales, para que se alcancen a ver. El vaivén del agua es un modelo, no una medición.
- **Verificar:** los índices y el menisco no tienen todavía su cita en `contenido/`. No se le muestran al alumno.

## Motores
| Motor | Qué hace aquí | Qué le falta, pedido por escrito |
|---|---|---|
| Ollin | Nada: el cálculo está en `prototipo.js` | Cuánto volumen lleva sumergido un objeto según su forma; ola y burbujas según lo que cae |
| Maitl | Nada: el arrastre es propio, con peso e hilo que se balancea | Que se sienta el freno al entrar al agua |
| Tlahcuilo | Nada: el agua se dibuja con su propio programa (`agua.js`) | Agua con refracción que cualquier pieza pueda usar |
| Caquiztli | Gota, vidrio y chapuzón. El chapuzón es prestado del termómetro | Un sonido propio: `probeta/solido.entra` |
| Tlamatini | Nada: la predicción con la liga es propia | Predecir poniendo una marca sobre el instrumento |
| Amatl | Nada: no guarda | Guardar el dibujo de los dos niveles y la resta |

**La regla 2 no se cumple todavía.** El prototipo prueba si se antoja y si se lee; conectar los motores es de la pieza, si Gato lo aprueba.
La brasa de la curiosidad tampoco está: falta que Gato apruebe cómo se ve.

## Las cinco vueltas
| | Lo que se veía mal, mirando como alumno | Lo que cambió |
|---|---|---|
| 1 | El agua no se distinguía del aire; la piedra parecía camuflaje; a 360 la cifra de la liga se salía; la liga borraba el «60»; una lámpara se veía como columna detrás del texto | Agua con cuerpo y superficie, piedra de río, la piedra cuelga sobre la boca, las cifras van encima de la liga |
| 2 | El borde del agua parecía llegar a 60 y el texto decía 59 | Menisco más bajo y el ojo a la altura del agua |
| 3 | Al final, los letreros tapaban la piedra y el tornillo | Los dos caben enteros |
| 4 | Lo primero que uno jala es la piedra, y no pasaba nada | La piedra se mueve tantito y la pantalla pide la liga; basta tocar el tubo para ponerla |
| 5 | El tornillo se perdía bajo el agua; quien acertaba no recibía respuesta | Acero más claro; «Lo viste venir: subió menos» |
