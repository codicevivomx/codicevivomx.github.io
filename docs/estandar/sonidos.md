# Sonidos (§17.6, §17.10 y «Sonidos para audífonos»)

Parte de [docs/estandar-instrumentos.md](../estandar-instrumentos.md), que tiene el índice. Mandan las [reglas de Gato](../../CLAUDE.md).

### 17.6 Cada objeto, su sonido (`kit/sonido.js`, `kit/sonidos/catalogo.json`)

- Ningún objeto recicla el sonido de otro. Cada pieza declara los suyos y los toca por nombre:
  `declararSonidos("microscopio", { macro: { archivo: "tornillo-macro", respaldo: "trinquete" }, … })` y
  `sonarObjeto("microscopio/macro", fuerza)`.
- El catálogo (`kit/sonidos/catalogo.json`) dice qué archivo es de qué objeto. Sonidos reales CC0, suaves y cortos
  (≤ 1.5 s, ≤ 40 KB), con su crédito en `kit/sonidos/creditos.json` (título, autor, enlace).
- Revisión: `node plantilla/modelos/kit-instrumentos/fuentes/revisar-sonidos.mjs`. Falla si dos objetos comparten
  archivo, si falta el archivo o su crédito, o si la página declara algo distinto del catálogo. Las piezas que aún
  usan los genéricos (`sonar.revolver()`, `sonar.trinquete()`…) salen como «pendientes»; con `--estricto`, fallan.

### 17.10 Sonidos: tomas, roce y sala (regla de Gato, 12 dic, ronda 2)

- **Nunca dos iguales seguidas.** Un archivo puede traer hasta 4 tomas del mismo gesto separadas por silencio
  (`hacer-sonido.mjs --tomas=a-b,c-d`); el kit las parte al bajar y `sonarObjeto` toca una distinta de la anterior,
  con tono y volumen un poco distintos cada vez.
- **Lo continuo suena de corrido.** Girar un tornillo o deslizar el carro no son clics repetidos: el objeto se
  declara con `continuo: true` y la página llama `roceMovido("pieza/objeto", delta, rapido)` cada vez que el mando
  se mueve (`rapido` = el cambio por segundo que ya cuenta como rápido). El kit mantiene un bucle sin costura cuyo
  volumen y tono siguen la velocidad del dedo y se apaga solo al soltar. Sin grabación continua (≥ 0.6 s), el roce
  se sintetiza con el `tono` del objeto.
- **Sala de sonidos** (`interactivos/sala-sonidos/`): por cada objeto, 3 o 4 candidatos CC0 que se oyen con el
  mismo motor de las piezas. Lo elegido se guarda en el aparato (se oye al momento en las piezas) y se descarga
  como `elecciones.json`, que va en `kit/sonidos/` y manda sobre el catálogo. Los candidatos se preparan con
  `preparar-sala.mjs` y los vigila `revisar-sonidos.mjs`.

### Sonidos para audífonos (8 dic)

- Una sola salida para todo: repisa −8 dB desde 2.5 kHz + paso bajo de 5 kHz + compresor-limitador + volumen.
- Cada sonido real se iguala al bajarlo (RMS máximo en ventanas de 30 ms → ≈ −14 dBFS); los sintetizados ya no usan
  ruido agudo (crujido y salpicadura en banda de 1–3.5 kHz).
- Sin ráfagas: cada sonido tiene su intervalo mínimo (`listo(nombre, ms)`: trinquete 45 ms, interruptor 90, vidrio 200…)
  y nunca suenan más de 8 a la vez.
- Volumen: empieza en 60 % y se recuerda (`localStorage` «codice-volumen»). Se cambia en Ajustes, y
  el botón de la pieza es el de Ajustes, que abre con el volumen a la vista (23 dic; antes había un botón «Sonido» con su
  panelito). En cel angosto (< 480 px) el botón va solo con su ícono; en el microscopio, una fila más abajo.
- Prueba: `probar-sonido.mjs` (`SITIO=…`): igualados (el más fuerte ≤ 2.5 × el más suave), nada pasa de RMS 0.35 a 100 %.
