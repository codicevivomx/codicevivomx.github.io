# Prototipo: adentro de una casa (Tenochtitlan, 1519)

Solo los primeros 20 segundos y su sorpresa. No está aprobado por Gato y no toca la pieza vieja ni el kit.

**Qué hace el alumno:** ve un patio desde el aire, dice cuántos cuartos cree que tiene una casa (1, 3 o 5), baja y entra. Adentro casi no se ve: quedan unas brasas. Les sopla con el dedo, prende la flama y descubre que toda la casa es ese cuarto. Al final sale y ve por qué: en el mismo patio hay otra, con la puerta hacia él.

**Cómo está hecho:** tres fotos del mismo cuarto hechas en Blender (luz de la puerta, brasas y fuego) que se suman en el navegador, así el fuego crece y parpadea casi sin costo. La bajada es un video corto. La flama se dibuja en vivo. Todo sale de `fuentes/casa.py`; no hay modelos, fotos ni imágenes de otros.

## De dónde sale cada dato
| Se dice | Fuente | Qué tan seguro |
|---|---|---|
| Una sola pieza; varias casas por solar; puerta al patio | Valero de García Lascurain 1990, p. 48 (cita a Calnek 1974) | Alto |
| 16, 40 y 58 m² | Smith, Heath-Smith y Montiel 1999, p. 145 a 149. Son de Yautepec, Morelos; los autores dicen que en Tenochtitlan eran parecidas | Medio |
| Adobe sobre cimiento de piedra, techo de paja | Smith y otros 1999 | Medio |
| Cocina reconocida por su *tlecuilli*; casa con patio y cinco habitaciones | INAH, en Crónica («vivienda mexica con ofrenda»), leída el 24 dic 2026. Dice que un cuarto fue cocina «por el registro de un tlecuilli o fogón» | Alto |
| Metate, comal, ollas, petate, canastas y mazorcas | **Verificar.** Se ven en el cuarto, pero no llevan letrero ni texto. Falta leer a Mazzetto (Noticonquista, UNAM): el 24 dic 2026 el sitio no respondía | Medio |
| Lugar de cada objeto, leña, colores, plantas, forma del barrio y de los cerros, qué tan oscuro era | Sin fuente | Supuesto, y se dice |

«La tercera parte de un salón de 6 por 8 metros» es cuenta: 16 ÷ 48 = 1/3.

## Lo que falta a los motores (pedido por escrito)
- **Caquiztli:** grabaciones reales de un soplido y de leña que truena. Aquí se hacen con ruido filtrado. La flama que ya existe es de estufa de gas y no sirve.
- **Tlahcuilo:** sumar capas de luz de una foto (día, brasas, fuego) con su hondura. Sirve para cualquier cuarto a oscuras.
- **Maitl:** el gesto «mantener para soplar».
- **Ollin y Tlamatini:** no se usan todavía. Ollin podría decidir cuánto aire necesita una brasa; hoy ese tiempo es de actuación, no de física.
- **Amatl:** falta guardar lo que dijo el alumno.

## Rehacerlo
1. `blender -b --factory-startup -P fuentes/casa.py -- <carpeta> capas:1600 aire:1600 bajada:1080:0:143` (unos 15 min, con turno exclusivo y menos de 4 GB de memoria).
2. `python fuentes/empaca.py <carpeta> img` (pide `pillow`, `numpy` y `ffmpeg`; usa `flama.py` para la imagen de respaldo).
3. `node fuentes/mira.mjs <carpeta de fotos> <raíz del repositorio>`: lo recorre como alumno en cinco pantallas y revisa que todo se lea, que nada tape nada y que nadie se quede atorado.
