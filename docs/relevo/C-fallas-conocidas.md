# Fallas conocidas de C: clasificación (26 dic 2026)

Lista: `plantilla/modelos/kit-instrumentos/fuentes/fallas-conocidas.json`. Arreglos en `arreglo/fallas-conocidas`. La fecha sigue en 10 ene 2027.

**Evidencia:** 11 corridas de GitHub del 24 dic (329 a 380). Son anteriores a los arreglos del 25 dic, que fueron con [skip ci]. **El código de hoy no tiene corrida en la nube**, así que «no volvió a salir» no basta para quitar una falla intermitente.

De 52: **1 quitada, 51 siguen.** «Causa vista» = medida o leída en el código. «Probable» = falta comprobarla.

| Pieza y falla | Clase | Causa y estado |
|---|---|---|
| pH: copias idénticas (1) | pieza | **Quitada.** Las 6 copias son iguales byte por byte; no depende del tiempo |
| Separación: Guíame y lo que cuelga de él (8): paso «…», completo, pieza y flecha, esperar sin flecha, vista 3D, cámara quieta, pasos contados, 90–100 % de sal | pieza y prueba | Causa vista: es casi todo una sola falla; Guíame se atora en un paso (cambia de una corrida a otra) y las otras siete caen con él. Arreglos del 25 dic: agua `e093d54b`, arena `92235025`, pruebas `a44f9e51`, `4c9d3b1e`. Falta la corrida |
| Separación: pesar la cápsula caliente; errores contados (2) | tiempo | Probable: suelta, la cápsula baja de 180 a 40 °C en 22.5 s (medido en Node) y en la nube llegaba fría. La prueba ya la calienta tomada. Falta la corrida |
| Balanza: «la suite terminó con» (1) | tiempo | Probable: se cortaba a los 15 min y su aviso no llegaba al resumen. Ahora 25 min, como las demás, y lo dice. Falta la corrida |
| Balanza: 46 °C (1) | tiempo | La prueba se corrigió en `ef3398b8`. Falta la corrida |
| Balanza: perilla de cero en el tope; tocar_caliente (2) | probable tiempo | Sin causa comprobada. En la perilla el cero quedó en 1.33 y no en 1.5: el giro llegó incompleto |
| Mechero: el alambre se enfría (1) | prueba | Causa vista: esas corridas usaban la prueba vieja, de dos lecturas fijas; la de hoy sigue toda la bajada. Falta la corrida |
| Mechero: punto caliente; apagar bien (2) | por comprobar | Hay arreglos del 25 dic (`164a76f0`, `7d49b1c3`). Falta la corrida |
| Mechero: Guíame y combustión (5): pasos contados, se ve lo que toca, cámara quieta, vista 3D, combustión completa | por comprobar | Caen juntas cuando Guíame no acaba o se cuenta una fuga al apagar. Falta la corrida |
| Mechero: manguera, la grieta (1) | probable tiempo | Sin causa comprobada; salió en 4 corridas |
| Mechero: tubo (5), paso 9, dentro del cono (7) | por comprobar | «Tubo sin errores» salió en la 365; las otras 6 no salieron en 10 corridas |
| Prensa: manguera de lado y enderezar (2) | por comprobar | El dedo sí cae en la manguera y no se dobla. Es la más frecuente después de separación. La pieza hoy la trabaja G |
| Prensa: cada error una vez; Conocer la pesa; empujar de golpe (3) | por comprobar | La última no salió en 8 corridas |
| Probeta (6) | por comprobar | Solo volvió «el campo para escribir» (329). La probeta aprobada el 26 dic es otra pieza: falta ver si esta suite sigue haciendo falta |
| Termómetro (7), dinamómetro (2) | por comprobar | No salieron en 10 y 8 corridas |
| Demo: «la suite terminó con» (1) | máquina | En la 380 se cayeron a la vez demo, pH, mechero, dinamómetro y balanza: apunta a la máquina, no a la pieza |

**Para poder quitar más,** pedir al coordinador (no miden velocidad): rama `arreglo/fallas-conocidas`, tres corridas completas a mano,

`gh workflow run revisar.yml --ref arreglo/fallas-conocidas`

Se lanza la siguiente cuando acaba la anterior: en la misma rama, una nueva cancela la que va. Para una sola pieza: `node plantilla/modelos/kit-instrumentos/fuentes/suites-cambiadas.mjs --trabajo separacion --correr`.
