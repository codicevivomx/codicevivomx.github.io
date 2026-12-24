# Prototipo: adentro de una casa (Tenochtitlan, 1519)

Solo los primeros 20 segundos y su sorpresa. No está aprobado por Gato y no toca la pieza vieja ni el kit.

> **SIN VER (24 dic 2026).** Las tres mejoras (amanecer, vida y final) están escritas, pero faltan sus imágenes de Blender y nadie las ha visto en un navegador (tampoco se ha oído el viento de afuera). **Esta versión no se abre bien todavía:** la página espera `img/aire-h.webp` y un `bajada.webm` nuevos. La última que sí funciona es el commit `917bd21c`.

**Qué hace el alumno:** amanece. De todos los techos sale humo, menos del suyo. Dice cuántos cuartos cree que tiene esa casa (1, 3 o 5), baja y entra. Adentro casi no se ve: quedan unas brasas. Les sopla con el dedo, prende la flama y descubre que toda la casa es ese cuarto. Al final sale por la luz de la puerta y ve la ciudad: de su techo empieza a subir humo, como de los demás. Cada humo sale de un cuarto con su fogón, y varios cuartos compartían un patio.

**Cómo está hecho:** tres fotos del mismo cuarto hechas en Blender (luz de la puerta, brasas y fuego) que se suman en el navegador, así el fuego crece y parpadea casi sin costo. La bajada es un video corto; cada cuadro trae abajo, en chico, qué tan lejos está cada punto y dónde hay agua. Con eso `afuera.js` dibuja en vivo la bruma, el brillo del agua, el humo y las garzas, y el humo pasa por detrás de los árboles. La flama también se dibuja en vivo. Todo sale de `fuentes/casa.py`; no hay modelos, fotos ni imágenes de otros.

## De dónde sale cada dato
| Se dice | Fuente | Qué tan seguro |
|---|---|---|
| Una sola pieza; varias casas por solar; puerta al patio | Valero de García Lascurain 1990, p. 48 (cita a Calnek 1974) | Alto |
| 16, 40 y 58 m² | Smith, Heath-Smith y Montiel 1999, p. 145 a 149. Son de Yautepec, Morelos; los autores dicen que en Tenochtitlan eran parecidas | Medio |
| Adobe sobre cimiento de piedra, techo de paja | Smith y otros 1999 | Medio |
| Cocina reconocida por su *tlecuilli*; casa con patio y cinco habitaciones | INAH, en Crónica («vivienda mexica con ofrenda»), leída el 24 dic 2026. Dice que un cuarto fue cocina «por el registro de un tlecuilli o fogón» | Alto |
| Metate, comal, ollas, petate, canastas y mazorcas | **Verificar.** Se ven en el cuarto, pero no llevan letrero ni texto. Falta leer a Mazzetto (Noticonquista, UNAM): el 24 dic 2026 el sitio no respondía | Medio |
| Lugar de cada objeto, leña, colores, plantas, forma del barrio y de los cerros, qué tan oscuro era | Sin fuente | Supuesto, y se dice |
| Hora y día (amanecer de octubre), nubes, humo en cada techo, lumbre en las puertas, milpas, flores, tules, maíz secándose, canoas con carga y garzas | Sin fuente | Supuesto, y se dice |
| Por dónde sale el sol | Cuenta, no dato: sol a 105° del norte y 12° de altura desde 19.4° N; corresponde a mediados de octubre o a fines de febrero | Alto |

«La tercera parte de un salón de 6 por 8 metros» es cuenta: 16 ÷ 48 = 1/3.

## Lo que falta a los motores (pedido por escrito)
- **Caquiztli:** grabaciones reales de un soplido y de leña que truena. Aquí se hacen con ruido filtrado. La flama que ya existe es de estufa de gas y no sirve.
- **Tlahcuilo:** sumar capas de luz de una foto (día, brasas, fuego) con su hondura. Sirve para cualquier cuarto a oscuras.
- **Maitl:** el gesto «mantener para soplar».
- **Ollin y Tlamatini:** no se usan todavía. Ollin podría decidir cuánto aire necesita una brasa; hoy ese tiempo es de actuación, no de física.
- **Amatl:** falta guardar lo que dijo el alumno.

## Rehacerlo
1. `blender -b --factory-startup -P fuentes/casa.py -- <carpeta> capas:1600 aire:1600 bajada:1080:0:143` (unos 15 min antes de las mejoras; falta medirlo ahora). Con turno exclusivo y dentro de `pesado.py`. Para comparar amaneceres: `sol:octubre ver:800` (también `octubre_alto` y `octubre_bajo`).
2. `python fuentes/empaca.py <carpeta> img` (pide `pillow`, `numpy` y `ffmpeg`; usa `flama.py` para la imagen de respaldo).
3. `node fuentes/mira.mjs <carpeta de fotos> <raíz del repositorio>`: lo recorre como alumno en cinco pantallas y revisa que todo se lea, que nada tape nada y que nadie se quede atorado.
