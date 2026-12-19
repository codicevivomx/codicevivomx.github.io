# PR de A · `motores/maitl-tacto` → `main` (etapa 1 del tacto real)

Para Gato. **El PR no está abierto**: lo abres tú cuando lo pruebes. Rama corta, para fusionar seguido
(`git log --oneline origin/main..origin/motores/maitl-tacto`).

## Qué trae

| Tema | Qué es | Dónde |
|---|---|---|
| **Decisiones del 19 dic** | Vibración encendida por omisión, deluxe dentro de «Calidad», modelo deluxe de C, anillos con el código internacional, arranque el 4 de enero | `docs/maitl-tacto.md` §7, `docs/tlahcuilo.md` §9 |
| **`tacto.json`** | La pieza declara material, masa, forma y casa de cada objeto, sus estorbos fijos y sus controles; el kit lo valida al cargar y truena con el renglón malo | `kit/tacto.js`, `kit/datos/materiales-tacto.json` |
| **Lo soltado se queda donde cae** | Ya no vuelve solo a su lugar: cae, se apoya y ahí se queda. La página recibe la rapidez del golpe y decide con los umbrales del material | `kit/maitl-nucleo.js`, `kit/maitl.js` |
| **Nada atraviesa nada** | Ni al llevarlo, ni al caer, ni al acomodarse en una superficie. Si queda encimado sale subiendo a paso de mano, no de un brinco | `kit/maitl-nucleo.js` |
| **Peso que se siente** | Lo pesado tarda más en seguir al dedo (0 s a 10 g, 0.18 s a 1 kg) y se ladea hasta 4° al arrancar y frenar (no con «reducir movimiento») | `kit/maitl-nucleo.js`, `kit/maitl.js` |
| **Inventario y teletransportes** | Ningún objeto desaparece ni se duplica; un salto de lugar solo vale como «reinicio» o «rescate» declarado. El mono exige inventario conservado y cero teletransportes | `probar-maitl-nucleo.mjs` (§12–16), `probar-maitl.mjs` (§8) |
| **Página de prueba** | Cápsula (85 g), tubo (25 g) y una pesa de 1 kg para sentir la diferencia | `interactivos/maitl/` |
| **Microscopio** | Estrena `tacto.json` en sus controles: con fricción 1, el macro, el micro, el carro, el diafragma y la intensidad **se detienen al soltarlos** (antes seguían girando un momento) | `microscopio-demo/tacto.json`, `demo.js` |
| **Ajuste «vibración»** | Clave `vibracion` (encendida por omisión); `vibrar()` del kit ya la respeta | `kit/ajustes.js`, `kit/sonido.js` |
| **Ollin · flama** (hallazgo de C, f0852d9) | Ollin decide el tipo de flama y la pieza solo dibuja: con «sopla» la flama despega 2.5 s y se apaga; con «calada» da potencia baja; un solo par de cortes del collarín (0.25 / 0.85). Térmico 1.4.0 | `kit/ollin/termico.js`, `datos/calibracion.json`, `docs/motor.md` |

## Qué probar (en tu cel, unos 10 min)

1. **Maitl** (`interactivos/maitl/`): lleva la pesa y luego el tubo: la pesa debe sentirse más lenta y ladearse un
   poco al arrancar. Suelta la cápsula en el aire: cae y **se queda donde cayó**. Intenta pasar un objeto a través del
   mechero o de otro objeto: no debe poder. «Reiniciar» regresa todo a su lugar.
2. **Microscopio** (`microscopio-demo/`): gira el macro y suéltalo: se detiene en ese momento. Dime si prefieres que
   conserve algo de inercia (es un número en `tacto.json`: `friccion` de 1 a, por ejemplo, 0.6).
3. **Vibración**: los avisos de Maitl vibran en el cel (golpe al apoyar, «aquí no»).
4. **Ollin** (`interactivos/ollin/`): el mechero con el collarín muy abierto y poco gas: la flama dura unos 2.5 s y se
   apaga sola.

## Riesgos y pendientes

- **El microscopio se siente distinto**: sin inercia en los mandos. Su prueba cambió de «el macro sigue por inercia» a
  «el macro se detiene al soltarlo».
- **La laminilla del microscopio aún no es un objeto de Maitl** (la pone la pinza de la pieza). Por eso el mono de
  inventario y teletransportes corre en el núcleo y en la página de prueba; en el microscopio entra con la etapa 4.
- **Falta el interruptor de «Vibración» en la pantalla de Ajustes** (es de B): la clave ya existe y funciona.
- **Números de la flama marcados «verificar»** (2.5 s de despegue, 15 % de potencia con calada, 50 % con sopla, cortes
  0.25 / 0.85): salen de la pieza de C, sin fuente todavía. Aviso a C en `docs/carriles/A.md`.
- **Las piezas de C aún no usan `tacto.json`**: siguen como estaban. Migran en el orden de `docs/maitl-tacto.md` §5.
- **Prueba inestable en main**: «selector en el ocular: animación y te quedas en el ocular» mide tiempo (límite
  2600 ms) y falló una vez en main limpio con 2903 ms; dos repeticiones pasaron (1227 y 1348 ms). No es de esta rama.
- **Mono viejo, semilla 1**: `probar-maitl-nucleo.mjs 60000 1` (semilla 1) reporta un brinco en el mono 7; también pasa en
  main limpio. Pendiente de investigar en la etapa 2.

## Pruebas

Main limpio (f996197) antes de empezar: Ollin, Maitl núcleo, referencias de calor, cámara, Ollin en página, estereoscopio
(70 ok), sonido (24) y microscopio (tandas 2 a 4) en verde; la tanda 1 del microscopio con la falla de tiempo de arriba.

En la rama (19 dic, Chrome a 360 × 640 con el semáforo):

| Suite | Resultado |
|---|---|
| `probar-maitl-nucleo.mjs` (semillas 20261215, 7, 99, 1234, 5, 42, 2027) | TODO BIEN |
| `probar-maitl.mjs`, `probar-maitl-gestos.mjs` | TODO BIEN |
| `probar-ollin.mjs`, `probar-ollin-pagina.mjs`, `probar-referencias-calor.mjs` | TODO BIEN |
| `captura-demo.mjs` tandas 1 a 4 | 118, 90, 106 y 7 ok, 0 fallas |
| `probar-camara.mjs` | TODO BIEN |
| `revisar:sonido`, `revisar:ajustes`, `revisar:duenos`, `armar:revisar`, tipos, lint | bien |
| `probar-mono.mjs` (todas las piezas, 3000 eventos) | Maitl bien; ver abajo |

No se corrieron en la rama: `captura-estereo.mjs` y `probar-sonido.mjs` (pasaron en main; el estereoscopio solo cambia
por el armado).

**El mono y su aviso «inservible».** Comparado con la misma semilla en main limpio:

| Pieza | main limpio | rama |
|---|---|---|
| probeta (C) | falla: cámara con NaN en el evento 247 | la misma falla |
| termómetro (C) | «inservible» | «inservible» |
| microscopio | «inservible» (1 de 1) | pasa 1 de 3 |
| separación (C) | pasa | pasa 1 de 2 |
| prensa-jeringas (C) | pasa (1 de 1) | «inservible» 2 de 2 |

El aviso «inservible» (tras el mono, arrastrar el lienzo no mueve nada) sale o no sale con la misma semilla: no es
estable, y casi siempre es un panel que quedó encima del lienzo. A la prensa lo único que le llega de esta rama es un
renglón en `vibrar()` que no cambia nada con el ajuste encendido. Pendientes que ya estaban en main: la cámara con NaN
de la probeta (repetir: `PIEZAS=probeta node probar-mono.mjs`) y hacer estable el aviso «inservible» del mono.

La corrida completa del mono tardó 52 min con el semáforo (tope: 30). Desde ahora se corre partida por piezas.
