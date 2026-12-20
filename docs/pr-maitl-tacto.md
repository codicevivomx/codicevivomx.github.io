# PR de A · `motores/maitl-tacto` → `main` (etapa 1 del tacto real)

Para Gato. **El PR no está abierto**: lo abres tú cuando lo pruebes, **después de fusionar a B**. Rama corta, para
fusionar seguido (`git log --oneline origin/main..origin/motores/maitl-tacto`: 14 commits más la mezcla de main).

**Ya trae main con C (#76) mezclado** (`3378522`): los conflictos eran solo de armados y se rehicieron con
`npm run armar`. Al fusionar, main queda en verde en «tipos» (el error de `kit/gestos.js:195` que llegó con #76 está
arreglado aquí, `d185a4a`).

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
| **Microscopio** | Estrena `tacto.json` en sus controles: con fricción 1, el macro, el micro, el carro, el diafragma y la intensidad **se detienen al soltarlos**, como los reales (decisión de Gato del 20 dic: se queda así) | `microscopio-demo/tacto.json`, `demo.js` |
| **Ajuste «vibración»** | Clave `vibracion` (encendida por omisión); `vibrar()` del kit ya la respeta | `kit/ajustes.js`, `kit/sonido.js` |
| **Tras mezclar main** | Tipo JSDoc de `crearFrotar` (tipos en verde); `probar-ollin` acepta el quemador del mechero conectado a Ollin; `probar-sonido` cuenta las piezas de la sala desde `candidatos.json` (el mechero es la 13) | `kit/gestos.js`, `probar-ollin.mjs`, `probar-sonido.mjs` |
| **Semáforo · `pc-ocupada.txt`** | Mientras exista `C:\Users\Gato\Documents\pc-ocupada.txt`, `turno.mjs` no arranca ninguna suite ni medición; lo que corre termina su tanda. Lección 13 | `turno.mjs`, `probar-turno.mjs`, `docs/lecciones.md` |
| **Revisión de la maqueta de B, ronda 3** | Se puede congelar `maqueta-final-v3` tras R1 y R2; peor caso del 3D con la CPU ×4: 35 fps de media, 20 en el 1 % más lento | `docs/revision-maqueta-por-A.md` |
| **Ollin · flama** (hallazgo de C, f0852d9) | Ollin decide el tipo de flama y la pieza solo dibuja: con «sopla» la flama despega 2.5 s y se apaga; con «calada» da potencia baja; un solo par de cortes del collarín (0.25 / 0.85). Térmico 1.4.0 | `kit/ollin/termico.js`, `datos/calibracion.json`, `docs/motor.md` |

## Qué probar (en tu cel, unos 10 min)

1. **Maitl** (`interactivos/maitl/`): lleva la pesa y luego el tubo: la pesa debe sentirse más lenta y ladearse un
   poco al arrancar. Suelta la cápsula en el aire: cae y **se queda donde cayó**. Intenta pasar un objeto a través del
   mechero o de otro objeto: no debe poder. «Reiniciar» regresa todo a su lugar.
2. **Microscopio** (`microscopio-demo/`): gira el macro y suéltalo: se detiene en ese momento.
3. **Vibración**: los avisos de Maitl vibran en el cel (golpe al apoyar, «aquí no»).
4. **Ollin** (`interactivos/ollin/`): el mechero con el collarín muy abierto y poco gas: la flama dura unos 2.5 s y se
   apaga sola.

## Riesgos y pendientes

- **La laminilla del microscopio aún no es un objeto de Maitl** (la pone la pinza de la pieza). Por eso el mono de
  inventario y teletransportes corre en el núcleo y en la página de prueba; en el microscopio entra con la etapa 4.
- **Falta el interruptor de «Vibración» en la pantalla de Ajustes** (es de B): la clave ya existe y funciona.
- **Números de la flama marcados «verificar»** (2.5 s de despegue, 15 % de potencia con calada, 50 % con sopla, cortes
  0.25 / 0.85): salen de la pieza de C, sin fuente todavía. Aviso a C en `docs/carriles/A.md`.
- **Las piezas de C aún no usan `tacto.json`**: siguen como estaban. Migran en el orden de `docs/maitl-tacto.md` §5.
- **Prueba inestable en main**: «selector en el ocular: animación y te quedas en el ocular» mide tiempo (límite
  2600 ms) y falló una vez en main limpio con 2903 ms; dos repeticiones pasaron (1227 y 1348 ms). No es de esta rama.
- **`revisar:duenos` da MAL (5) desde #76**: el piso de la cámara (C2) está escrito en cinco piezas de C y le toca al
  kit. Ya estaba así en main; aviso a C en `docs/carriles/A.md`.
- **Mono viejo, semilla 1**: `probar-maitl-nucleo.mjs 60000 1` (semilla 1) reporta un brinco en el mono 7; también pasa en
  main limpio. Pendiente de investigar en la etapa 2.

## Pruebas

Etapa 1 (19 dic, antes de mezclar main): núcleo de Maitl con 7 semillas, Maitl, gestos, Ollin, referencias de calor,
cámara y microscopio (tandas 1 a 4) en verde.

Con main mezclado (20 dic, Chrome a 360 × 640 con el semáforo, tandas de menos de 30 min):

| Suite | Resultado |
|---|---|
| `probar-maitl-nucleo.mjs`, `probar-ollin.mjs`, `probar-referencias-calor.mjs` (43), `probar-turno.mjs` | TODO BIEN |
| `probar-maitl.mjs`, `probar-maitl-gestos.mjs`, `probar-ollin-pagina.mjs` | TODO BIEN |
| `captura-demo.mjs` tandas 1 a 4, `probar-camara.mjs`, `captura-estereo.mjs` | sin fallas |
| `probar-sonido.mjs` | TODO BIEN (24), tras contar las piezas de la sala desde los datos |
| `revisar:sonido` (1336), `revisar:ajustes` (33), `armar:revisar`, tipos, lint | bien |
| `revisar:duenos` | MAL (5), viene de main (ver riesgos) |
| `probar-mono.mjs`, partido en 3 tandas (15, 27 y 18 min) | Maitl, Ollin y estereoscopio bien; ver abajo |

**Prensa-jeringas: no es de esta rama.** Con la misma semilla (20261216, 3000 eventos) corrí la pieza 3 veces en cada
lado:

| Dónde | Resultado |
|---|---|
| main limpio (`a4df989`) | 1 bien, 2 «inservible» en el evento 3542 |
| esta rama con main mezclado | 3 bien |

Es la misma falla con los mismos gestos: a veces el panel «Controles alternativos» queda encima del lienzo y a veces no.
Depende del tiempo, no del código.

**El resto del mono** (misma semilla): fallaron balanza, mechero (zoom de la página en e411), probeta y separación,
todas de C y sin código de esta rama; aviso a C. El **microscopio** da «inservible» al final en el modo ocular (arrastrar
el ocular no mueve la cámara), igual que en main limpio antes de empezar; a veces se suma un cuadro de 2 s («trabada»).
Queda pendiente para la etapa 2: decidir si en el ocular el mono debe esperar que el arrastre mueva algo.
