# PR de A · `motores/maitl-tacto` → `main` (etapa 1 del tacto real)

Para Gato. **El PR no está abierto**: lo abres tú cuando lo pruebes. **Se fusiona limpio con main** (20 dic, 19:50:
`origin/main` = `33c8b54`, con #82 de C y #83 de B; la rama no tiene nada atrás de main). Son 19 commits propios más
3 mezclas de main: pasa del tope de unos 15 porque main se movió dos veces mientras esperaba; conviene fusionarla ya.

**Mezclas de main:**

| Commit | Qué trae | Choques |
|---|---|---|
| `3378522` | #76 de C | solo armados, rehechos con `npm run armar`; tipos de `kit/gestos.js:195` arreglado en `d185a4a` |
| `5a9adbd` | PR de C (detalles del microscopio), 98 commits | `docs/tlahcuilo.md` (quedan las decisiones de Gato y se suma la sección de C con los valores de material) y 5 armados; `probar-ollin` anota la pantalla de Ajustes de B en `897c5ba` |
| `4f51908` | #82 de C y #83 de B (maqueta v3) | ninguno |

Con main ya trae `6bb54d15` (`ponerCamara` en las 5 piezas de C): `revisar:duenos` queda en verde.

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
| **Tras mezclar main** | Tipo JSDoc de `crearFrotar` (tipos en verde); `probar-ollin` acepta el quemador del mechero y la pantalla de Ajustes (lee `ollin/lugares.js`); `probar-sonido` cuenta las piezas de la sala desde `candidatos.json` (el mechero es la 13) | `kit/gestos.js`, `probar-ollin.mjs`, `probar-sonido.mjs` |
| **Semáforo · `pc-ocupada.txt`** | Mientras exista `C:\Users\Gato\Documents\pc-ocupada.txt`, `turno.mjs` no arranca ninguna suite ni medición; lo que corre termina su tanda. Lección 13 | `turno.mjs`, `probar-turno.mjs`, `docs/lecciones.md` |
| **Revisión de la maqueta de B, rondas 3 y 4** | Ronda 3: congelar `maqueta-final-v3` tras R1 y R2; peor caso del 3D con la CPU ×4: 35 fps de media, 20 en el 1 % más lento. Ronda 4 (`ecf431b`): R1 bien, R2 aceptable (el cambio cercano es modesto) | `docs/revision-maqueta-por-A.md` |
| **Decisiones de Gato del 20 dic** (`96d1464`, solo diseño) | Tinta sepia #3A2716, tope deluxe 250 k (se confirma en su cel), alcance del piloto (2 unidades por tema) y el estándar «Vivirlo» de la química, punto por punto con su motor y su prueba automática | `docs/tlahcuilo.md` §10, `docs/vivirlo.md` |
| **Prensa-jeringas** (`34014f9`) | Anotado para C que la falla del evento 3542 también está en main; no se arregla ahora | `docs/carriles/A.md` |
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
- **Mono viejo, semilla 1**: `probar-maitl-nucleo.mjs 60000 1` (semilla 1) reporta un brinco en el mono 7; también pasa en
  main limpio. Pendiente de investigar en la etapa 2.

## Pruebas

Etapa 1 (19 dic, antes de mezclar main): núcleo de Maitl con 7 semillas, Maitl, gestos, Ollin, referencias de calor,
cámara y microscopio (tandas 1 a 4) en verde.

Sobre `4f51908` (main con #82 y #83 mezclado; 20 dic, Chrome a 360 × 640 con el semáforo y `pc-ocupada.txt`, tandas
de menos de 30 min):

| Suite | Resultado |
|---|---|
| `probar-maitl-nucleo.mjs`, `probar-ollin.mjs`, `probar-referencias-calor.mjs`, `probar-turno.mjs` | TODO BIEN |
| `probar-maitl.mjs`, `probar-maitl-gestos.mjs`, `probar-ollin-pagina.mjs` | TODO BIEN |
| `captura-demo.mjs` tandas 1 a 4 | 118, 90, 106 y 7 ok, 0 fallas |
| `probar-camara.mjs`, `probar-sonido.mjs` (24), `captura-estereo.mjs` (70) | sin fallas |
| `revisar:sonido` (1336), `revisar:ajustes` (33), `revisar:duenos`, `armar:revisar`, tipos, lint | bien |
| `probar-mono.mjs`, las 16 piezas en 4 tandas (16, 20, 23 y 15 min) | ver abajo |

**El mono** (semilla 20261216, 3000 eventos), comparado con las corridas anteriores en main limpio:

| Pieza | Esta rama | Main limpio |
|---|---|---|
| maitl, ollin, estereoscopio (A) | bien | bien |
| microscopio (A) | «inservible» al final en el modo ocular (arrastrar el ocular no mueve la cámara) | la misma (`f996197`) |
| prensa-jeringas (C) | bien | 1 de 3 bien: «inservible» en e3542 (`a4df989`) |
| balanza (C) | «inservible» e3030 | — |
| mechero (C) | «zoom» e411 (un pellizco agranda la página) | — |
| probeta (C) | «inservible» e3896 | falla (cámara con NaN en e247) |
| termómetro (C) | «inservible» e3030 | «inservible» |
| vacunas (C) | un cuadro de 2.35 s dentro del iframe del microscopio («trabada» e1894) | — |
| ajustes, clasifica, dinamómetro, pH, sala de sonidos, separación (C) | bien | — |

«—»: no se corrió en main con esta semilla. Ninguna falla de las piezas de C toca código de esta rama; se repiten de una corrida a otra o salen según el tiempo,
igual que en main. «Vacunas» es nueva aquí y aislada: un solo cuadro lento, sin error; en la corrida anterior de la rama
pasó. Pendiente para la etapa 2: decidir si en el ocular del microscopio el mono debe esperar que el arrastre mueva
algo, y hacer estable el aviso «inservible».
