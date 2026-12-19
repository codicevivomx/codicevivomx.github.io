# PR de C · `instrumentos/piezas` → `main`

Para Gato, antes de abrir el PR. **El PR no está abierto**: lo abres tú cuando lo pruebes, con el título
«C · piezas con manos, prácticas del mechero y sonido Caquiztli · 19 dic».
La rama ya trae `main` mezclado (con el PR #75 de A) y 71 commits propios del 14 al 19 dic
(`git log --oneline --no-merges origin/main..origin/instrumentos/piezas`).

## Qué trae

| Tema | Qué es | Dónde |
|---|---|---|
| **Mechero: prácticas nuevas** | «Combustión completa e incompleta» y «Calentar un tubo de ensayo» con gestos reales, Guíame con demostración y prueba. Tubo de ensayo 16×150 con pinza de madera y gradilla | `mechero/practicas.js`, `modelos/tubo-ensayo/` |
| **Mechero: realismo** | Flama con shader; metal al rojo según su temperatura; aire que tiembla sobre lo caliente; manguera con hule estriado y abrazaderas; collarín que gira igual que el dedo; llave con LLAVE_0 grados sin gas; llamarada, gas suelto, flama calada y despegada | `mechero/quemador.js`, `mechero/flama.js`, `mechero/mechero.js` |
| **Manos holograma** | Mano 3D de 16 KB con 4 poses que sigue al dedo y enseña la técnica segura: alambre por la nuez, cerillo de costado, pinzas por los aros, tubo por la pinza de madera. Se quita con «Modo clase» y su estilo se guarda en Ajustes | `interactivos/manos/`, `modelos/manos/` |
| **Calor** | Tocar lo caliente quema desde 49 °C y avisa desde 44 °C; un solo valor (`CALOR`) para mechero, separación y la mano | `mechero/quemador.js` |
| **Balanza: técnica real** | Limpiar frotando, de la pesa grande a la chica, ojos a la altura del fiel, no recargarse; perilla del cero con tope (±1.5 g); «ya casi» en cada práctica; se guarda arrastrándola de la base (un toque ya no la guarda) | `balanza/` |
| **Separación** | El cerillo del mechero en una sola copia (`mechero/cerillo.js`); manos en decantar, filtrar y evaporar; arreglos de «Empezar de nuevo» y de la física al cargar | `separacion/` |
| **Dinamómetro** | Arrastrar desde la argolla descuelga lo colgado (antes jalaba el resorte); el reto 1 ya no truena a 390 px | `dinamometro/` |
| **Sonido Caquiztli en las 9 piezas** | Todas dicen qué pasó (`S.suena("cosa.hecho")`) y el motor elige el sonido por material · acción. Ya nada de C suena a metal por error: tarjetas a papel, botones a pantalla. 152 eventos de C en `kit/sonidos/eventos.js` | las 9 piezas, `kit/sonidos/eventos.js` |
| **Continuos del mechero** | El siseo del gas, el gas suelto y la flama siguen a Ollin (gasto de la llave y potencia útil), cuadro a cuadro, con `S.seguir`; el alambre al rojo chasquea mientras brilla | `mechero/quemador.js`, `mechero/mechero.js` |
| **Cámara y paneles** | La cámara nunca baja de la mesa; un panel a la vez en el mechero («Prepárate», «Controles alternativos», Conocer) | mechero, balanza, separación, termómetro, dinamómetro |
| **Docs** | Auditoría de tacto real (a–g) con los 10 arreglos que más cambian la sensación; «nada aparece de la nada» con las decisiones de Gato; bitácoras de bugs | `docs/auditoria-tacto.md`, `docs/bugs-noche-C.md`, `docs/carriles/C.md` |

## Qué probar (en tu cel, unos 15 min)

Prende el sonido al entrar a cada pieza.

1. **Mechero** (`mechero/`, 5 min): saca un cerillo y ráspalo; acércalo a la boca y abre la llave. Debe oírse el
   siseo del gas, y al prender, la flama. Abre el collarín: la flama se pone azul y ruge más. Cierra la llave: callan
   los dos. Ahora abre la llave **sin** cerillo unos segundos: el siseo se oye y al cerrarla tarda un poco en callar
   (el gas suelto se ventila).
2. **Llamarada**: abre la llave sin flama más de 3 s y luego acerca el cerillo: llamarada con aviso.
3. **Práctica del tubo de ensayo**: toma el tubo con la pinza de madera, caliéntalo inclinado y con la boca lejos.
   La mano holograma debe enseñar cada toma.
4. **Balanza** (`balanza/`): «Ajustar el cero» y la perilla hasta su tope; pon y quita pesas; arrastra la balanza de
   la base para guardarla (un toque no la guarda).
5. **Probeta y pH**: el agua vierte y gotea con sonido de agua; la probeta suena a vidrio; en pH, la tira y la carta
   suenan a papel y la mezcla con bicarbonato burbujea mientras se ven las burbujas.
6. **Clasifica y vacunas**: las tarjetas suenan a papel y los botones con un toque suave, no a metal.
7. **Modo clase**: actívalo en Ajustes; la mano desaparece en el mechero y vuelve al quitarlo.
8. **Volumen**: ¿algún sonido de C se oye mucho más fuerte o más débil que los demás?

## Riesgos

- **Flama: el sonido y el dibujo usan reglas distintas.** El sonido sale de Ollin, pero la flama que se ve sale de
  las reglas propias del mechero. Hasta que A las iguale en Ollin: con «sopla» (mucho aire y mucho gas) la flama se
  ve 2.5 s y no suena; con «calada» no suena (antes tenía un nivel fijo); y en los bordes del collarín
  (0.25–0.3 y 0.8–0.85) el tipo de flama del sonido puede no ser el que se ve. Cuando A lo iguale, el mechero solo
  dibujará lo que decide Ollin.
- **Peso**: el mechero, la separación y el termómetro crecen ≈ 55 KB sin comprimir por traer Ollin (solo para el
  sonido por ahora).
- **«apagar» sin sonido**: `cerillo.apaga` y `flama.apaga` no están declarados; se declaran cuando la sala tenga un
  sonido de «apagar» (si no, la CI falla).
- **Sonidos que nadie ha oído en un cel**: las suites revisan qué evento suena, no cómo se oye. Muchos eventos
  comparten sonido por llevar las mismas etiquetas (regla de Gato); si uno no te gusta, se veta en
  `kit/sonidos/vetos.js`.
- **Nada de tacto real todavía**: lo soltado aún brinca a su lugar, se atraviesa y no pesa (auditoría, arreglos 1 a 3).
  Eso llega con Maitl cuando A entregue la etapa 1.
- **`sonidos-piezas/sonidos.js`** ya no lo usa ninguna pieza de C; no se borró.
- **Capturas**: las suites regeneran imágenes en `docs/carriles/C-capturas/` y `docs/pulido/`; esas no van en el PR.

## Pruebas corridas (19 dic, con `main` ya mezclado)

Chrome, por tandas de menos de 30 min con `turno.mjs`. Node: `revisar:sonido` TODO BIEN (1336 revisiones; solo el
aviso de «apagar»).

| Suite | Resultado |
|---|---|
| `captura-mechero.mjs` (3 tandas) | 92 + 125 + 134 ok; 1 falla de la prueba, no de la pieza (ver abajo) |
| `captura-balanza.mjs` (grupos · técnica de 412 a 1280 px) | 129 + 122 ok, 0 fallas |
| `captura-separacion.mjs` (2 tandas) · `captura-gestos.mjs` | 88 + 27 · 49 ok, 0 fallas |
| `captura-termometro.mjs` | 97 ok, 0 fallas |
| `captura-dinamometro.mjs` | 104 ok, 0 fallas |
| `captura-probeta.mjs` | 103 ok, 0 fallas |
| `captura-ph.mjs` | 154 ok, 0 fallas |
| `captura-clasifica.mjs` · `captura-vacunas.mjs` | 88 · 84 ok, 0 fallas |

En total 1396 ok. La única falla, «la flecha apunta a los aros» de las pinzas, salía a la suerte: la flecha estaba
en el mismo lugar y la prueba la medía contra un punto que cambia 2 px. Se corrigió la prueba (0836e08) y se repitió
dos veces: 8 ok, 0 fallas.
