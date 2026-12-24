# Laboratorio oscuro (prototipo de F)

Dos cosas en una carpeta:

1. **`escenario.js`**, reutilizable: la mesa de la portada, de noche, con una lámpara colgada que se lleva a donde se toca. Cómo usarlo está en su encabezado; `uso-minimo.html` lo hace con el mechero.
2. **`index.html`**, una muestra: «¿De qué color es?». Buscas tres matraces con luz verde, dices de qué color es el de en medio y lo compruebas con luz blanca. Solo los primeros 20 segundos y la sorpresa.

**Estado (24 dic, tarde):** el escenario está listo para usarse. El juego de colores (`index.html`) se guarda tal cual: nadie lo sigue por ahora.

## Para usarlo de fondo (C, mechero)

- Trae solo dos archivos de `prototipos/f-laboratorio-oscuro`: `escenario.js` y `uso-minimo.html`, que ya trae el mechero con su flama encendida. Lo demás del escenario (la mesa, las texturas) ya vive en `plantilla/pagina/`.
- La luz la da la flama: `encender(false, true)` apaga la lámpara, `vestir(objeto)` pinta un modelo para esta luz, `brillo()` da el halo y `avanzar(dt)` lo mueve todo.
- En PC, a 433 px: unos 12,000 triángulos y menos de 1 ms por cuadro. En un celular de verdad no se ha medido.
- Pide three.js. «Dentro de la flama» dibuja sin three.js, así que ahí no entra directo: usa una imagen fija del escenario, como hoy usa `laboratorio.webp`.

No es una pieza: no está en el catálogo ni tiene ficha de clase. En `curriculo.json` no hay hoy un contenido de luz y color; la SEP sí lo tuvo en Física de 2.º (plan 2017).

## Qué es real y qué es modelo

- La luz multiplica al color de cada líquido en tres canales (rojo, verde y azul). **Es un modelo**, y se le dice al alumno. La luz real tiene muchos más tonos.
- **Fuentes del porqué:** [OpenStax, College Physics, 26.3](https://openstax.org/books/college-physics/pages/26-3-color-and-color-vision) y [SEP, «¿Por qué vemos el color?», secundaria 2.º](https://nuevaescuelamexicana.sep.gob.mx/contenido/coleccion/por-que-vemos-el-color/). Hablan de objetos; que valga igual para un líquido transparente queda por **verificar**.
- **Verificar:** los colores de los líquidos son de pantalla, no medidas de un colorante.
- El cordón es un péndulo de 0.62 m con gravedad 9.81. El roce con el aire está puesto al ojo.
- La lámpara está hecha con formas simples: no copia un modelo real. **Verificar** si se cambia por una lámpara de escritorio con ficha.

## Lo que le pido a cada motor (no toqué el kit)

- **Tlahcuilo:** materiales que acepten una lámpara con lugar y color. Hoy `materialNPR` solo conoce un sol; por eso el escenario trae los suyos.
- **Maitl:** agarrar algo colgado. Hoy la luz va a donde tocas la mesa y Maitl no interviene.
- **Ollin:** óptica (qué color deja pasar cada líquido) y péndulo.
- **Caquiztli:** eventos propios del escenario: interruptor de lámpara y cordón. Hoy se prestan dos del microscopio.
- **Tlamatini y Amatl:** guardar la predicción y la tabla luz contra color.

## Las cinco vueltas, como alumno

1. No estaba oscuro y el rojo se adivinaba desde el inicio. Se quitó la luz de relleno.
2. Los tres matraces se veían sin buscar y el rojo salía café. Se cerró la luz y la sorpresa ahora llega de golpe, después de un instante a oscuras. Se quitó un párrafo.
3. La lámpara ya estaba prendida: el alumno no hacía nada. Ahora la prende donde toca. Al mecerse dejaba fuera un matraz: el cono se abre más.
4. Los contornos delataban a los matraces y el de en medio tenía la orilla muy verde. Se bajaron las dos cosas.
5. Revisión final de todo lo anterior.

**Nadie se queda atorado:** si no toca, la lámpara se prende sola a los 3.5 segundos y busca los tres.

## Probar

- Sin navegador: `node pruebas/probar-datos.mjs`
- Con turno: `pruebas/captura-oscuro.mjs`
