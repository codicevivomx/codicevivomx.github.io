# Hoja de tacto · controles del microscopio (5 minutos, en el cel)

Para Gato. Los números de fricción y muescas son **de prueba** hasta que firmes esta hoja. Viven en un solo lugar:
`plantilla/interactivos/kit/datos/materiales-tacto.json` («controles») y en `microscopio-demo/tacto.json` (la fricción
de cada control). Cambiarlos no toca código.

Abre `microscopio-demo` en tu cel, con vibración y sonido encendidos. Marca cada renglón: **bien**, **mucho** o **poco**.

| # | Haz esto | Debe sentirse | ¿Cómo quedó? |
|---|---|---|---|
| 1 | Gira el micrométrico (tornillo chico) y suelta de golpe | Se detiene en el instante en que sueltas. No sigue solo | |
| 2 | Gira el macrométrico hasta el tope y sigue empujando | Una sola vibración al llegar. El tornillo cede un poco y regresa al soltar. No vibra otra vez mientras sigas empujando | |
| 3 | Regresa un poco del tope y vuelve a llegar | Vibra otra vez: una por llegada | |
| 4 | Gira el revólver despacio, un objetivo | Cerca de cada objetivo se «pega»; al vencerlo hay un clic y una vibración | |
| 5 | Gira el revólver rápido, tres objetivos de un jalón | Tres clics, uno por objetivo. Ninguno se pierde ni se repite | |
| 6 | Suelta el revólver a medio camino entre dos objetivos | Cae solo en el más cercano | |
| 7 | Mueve la palanca del diafragma de tope a tope | Se detiene donde la sueltas; una vibración en cada tope | |
| 8 | Gira la perilla de intensidad y suelta | Se detiene donde la sueltas | |
| 9 | Mueve el carro (X y Y) hasta un tope | Una vibración; el carro no pasa del tope | |
| 10 | Abre la pinza hasta su tope y suéltala sin laminilla | Pasa un poquito del tope y regresa | |
| 11 | Repite 1, 4 y 7 con «Controles alternativos» | Mueven el mismo valor, con los mismos clics y topes | |

**Si algo quedó «mucho» o «poco»**, anota el número y cuál de estos sientes mal:

| Lo que sentiste | El dato que se mueve | Hoy |
|---|---|---|
| El control sigue girando de más (o de menos) al soltarlo | `friccion` del control (0 gira libre, 1 se detiene) | 1 en todos, 0 en la pinza |
| La muesca «pega» demasiado, o casi no se nota | `banda_muesca` | 0.22 del espacio entre muescas |
| La muesca jala muy lento o muy brusco al soltar | `atrapa_s` | 0.07 s |
| El control cede mucho o poco contra el tope | lo que la página pinta por `cede` | 2° |
| «Forzado» sale muy pronto o muy tarde | `forzado` | 25 % del recorrido |

Firma: ______ · Fecha: ______ · Cel: ______
