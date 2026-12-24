# Laboratorio oscuro (prototipo de F)

Dos cosas en una carpeta:

1. **`escenario.js`**, reutilizable: la mesa de la portada, de noche, con una lámpara colgada que se lleva a donde se toca. Cómo usarlo está en su encabezado; `uso-minimo.html` lo hace con el mechero.
2. **`index.html`**, una muestra: «¿De qué color es?». Buscas tres matraces con luz verde, dices de qué color es el de en medio y lo compruebas con luz blanca. Solo los primeros 20 segundos y la sorpresa.

No es una pieza: no está en el catálogo ni tiene ficha de clase. En `curriculo.json` no hay hoy un contenido de luz y color.

## Qué es real y qué es modelo

- La luz multiplica al color de cada líquido en tres canales (rojo, verde y azul). **Es un modelo**, y se le dice al alumno. La luz real tiene muchos más tonos.
- **Verificar** con un libro de Física: los colores de los líquidos son de pantalla, no medidas de un colorante.
- El cordón es un péndulo de 0.62 m con gravedad 9.81. El roce con el aire está puesto al ojo.
- La lámpara está hecha con formas simples: no copia un modelo real. **Verificar** si se cambia por una lámpara de escritorio con ficha.

## Lo que le pido a cada motor (no toqué el kit)

- **Tlahcuilo:** materiales que acepten una lámpara con lugar y color. Hoy `materialNPR` solo conoce un sol; por eso el escenario trae los suyos.
- **Maitl:** agarrar algo colgado. Hoy la luz va a donde tocas la mesa y Maitl no interviene.
- **Ollin:** óptica (qué color deja pasar cada líquido) y péndulo.
- **Caquiztli:** eventos propios del escenario: interruptor de lámpara y cordón. Hoy se prestan dos del microscopio.
- **Tlamatini y Amatl:** guardar la predicción y la tabla luz contra color.

## Probar

- Sin navegador: `node pruebas/probar-datos.mjs`
- Con turno: `pruebas/captura-oscuro.mjs`
