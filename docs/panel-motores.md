# Panel de motores (modo técnico)

Para nosotros, no para el alumno: ninguna página lo enlaza y no hay botón que lo prenda. Se enciende escribiendo `?panel` en la
dirección de cualquier pieza (`…/microscopio-demo/?panel`; si ya hay parámetros, `&panel`). Recargar sin eso lo quita.

## Qué enseña

- **Motores conectados y su versión.** La versión la dice el motor; si no declara ninguna, sale «sin versión» y un aviso.
- **Milisegundos por cuadro** de cada motor, de la página y del total contra 16: media y peor de los últimos 60 cuadros.
- **Últimos eventos**, con los nombres que declara la pieza: «Maitl: tomó macro», «Ollin: vaso: 63 °C», «Caquiztli: sonó pinza cierra».
- **Avisos:** pasar de 16 ms, errores de la página o de un motor, sonidos sin declarar, fallas de Ollin, motores sin versión.

- **Motores que no aplican**, con la razón que la pieza declara en su `motores.json`.

En celular empieza **reducido a un renglón** («Motores 3 de 3 · 9.8 ms · 0 avisos»); un toque lo abre y «Reducir» lo regresa. Los dos
tamaños se acomodan solos donde menos tapan: esquivan botones, la guía y cualquier texto.

## Qué mide y qué no

- Mide **procesador en el hilo de la página**. El tiempo de la **tarjeta gráfica no** se ve desde aquí: una pieza puede ir lenta con
  este total bajo. Por eso también dice cuántos ms pasan entre un cuadro y otro.
- Lo que un motor le pide a otro se le cuenta al otro, y lo que el motor le avisa a la pieza se le cuenta a «Página».
- Lo que un motor hace después de una espera (`await`, por ejemplo al bajar un modelo) no se le cuenta a nadie.
- Con el panel la página corre su **código fuente**, no el armado: abre más lento y los números sirven para comparar motores entre
  sí, no como medida oficial de la pieza.
- La temperatura de Ollin sale cuando la pieza la lee; el panel no le pregunta nada al mundo.

## Cómo está hecho

`kit/panel/panel.js`, un solo archivo. `kit/arranque.js` lo pide solo con `?panel`; un mapa de importación cambia la puerta de cada motor
por la misma función con cronómetro. **Ningún motor ni ninguna pieza trae código del panel.** Apagado cuesta una comparación de texto al
abrir. No guarda ni envía nada.

- Un motor nuevo, o un evento nuevo que se quiera leer: un renglón en `PUERTAS`.
- Necesita un navegador que junte dos mapas de importación (Chrome 133 o posterior). En otro, la pieza con `?panel` puede no abrir.
- Prueba: `probar-panel.mjs` (microscopio, Ollin, Amatl, la célula, la unidad y la prensa; el cronómetro se compara con un gasto conocido de 12 ms).

## Dónde no abre todavía

- **Páginas que no cargan `kit/arranque.js`:** las de ejemplo `amatl`, `ollin`, `maitl`, `por-que`, `sala-sonidos` y `ajustes`. Basta esta línea en el `<head>`, **antes** de cualquier `modulepreload` o módulo:
  `<script src="../kit/arranque.js"></script>`. Si la página no tiene portada ni `aviso-error.js` (la unidad, la prensa), con
  `data-solo-panel`: así solo trae el panel.
- **`arranque.js` después de los `modulepreload` del kit:** el navegador ya resolvió los motores y el panel los da por no conectados.
  Así estaba la célula final; se movió su línea arriba.
- Un motor sale como conectado cuando la pieza lo crea: en algunas, hasta tocar «Empezar».
