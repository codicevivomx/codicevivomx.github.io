# Revisión de código de A, hecha por C (noche del 16 dic)

Diff leído: `c0da4b2` («Maitl · parte 2: choques») con `87dc1aa` (parte 1) de contexto, en `origin/demo/microscopio`.
**Sin semáforo y sin correr nada**: todo sale de leer el código (`git show`); las líneas son de esa rama. No toqué código
de A: son pedidos. Archivos: `kit/formas.js`, `kit/maitl-nucleo.js`, `kit/maitl.js`, `kit/camara.js` y
`modelos/kit-instrumentos/fuentes/probar-maitl-nucleo.mjs`.

Gravedad: **A** puede atorar al alumno o dar un resultado falso · **M** se nota · **B** limpieza.

## Hallazgos

1. **[A/M · seguro en el código; que ocurra depende de la malla] Caída fantasma tras `sincronizar`** (`maitl-nucleo.js`
   316-320, `maitl.js` 446-447). `sincronizar` pone `sobre` si la base queda a menos de 3 mm del apoyo, pero `paso()` tira
   el objeto si está a más de 0.1 mm: pasa a «cae», se reacomoda y dispara `alCaer` (vibración, `E.caidas++`, pista «aquí
   no»). Caso: un reinicio deja la cápsula 1 mm arriba del azulejo; al siguiente cuadro «se cae». Arreglo: una sola
   tolerancia, o que `sincronizar` pase `y: ap.y` cuando está dentro de ella.
2. **[A/M · seguro] Apoyo que se mueve** (`maitl-nucleo.js` 316-320, 369). Un objeto con forma y `sobre` se compara cada
   cuadro con su apoyo: si la superficie baja más de 0.1 mm «cae» y llama `alCaer` cada vez; si sube, queda hundido (solo
   se reacomoda lo que va en la mano). Caso: pesas o muestra sobre el platillo de la balanza que oscila. Arreglo: una
   bandera `fijo`/`sigue` que salte esa revisión; mientras, esos objetos van sin `forma`.
3. **[M · seguro] «Bajar hasta tocar» no deja el objeto si el destino es inalcanzable** (`maitl-nucleo.js` 378). Poner
   exige `d <= 1e-7` al destino del dedo; contra un sólido más alto que `yMax`, `d` nunca llega a 0: no hay `poner` ni
   aviso, `m.pone` queda en `true` y `paso()` regresa `movio = true` siempre (el render no se duerme). Caso: empujar el
   tubo contra un soporte alto, levantar el dedo y bajar con la flecha. Arreglo: aceptar también «no avanzó en planta
   este cuadro».
4. **[M · seguro] `sinApoyo()` reporta altura de caída 0** (`maitl-nucleo.js` 150). Pone `q.desde = 0`: `alCaer` recibe
   `altura: 0` aunque cayó desde lo alto del apoyo que le quitaron (la ruta de la línea 319 sí la calcula). Caso: cápsula
   sobre el vaso, tomas el vaso; cae 8 cm y la página (umbral 3 cm) no la rompe. Además cae a través del vaso que va en
   la mano. Arreglo: guardar la `y` al empezar a caer.
5. **[M · seguro] `sobre` nace `null` y no se entera de las tapas** (`maitl-nucleo.js` 67, 316, 427; `maitl.js` 93, 447).
   `crearMano` no pasa `sobre`; con `null` el objeto no cae si le quitan lo de abajo y `revisar()` lo salta.
   `sincronizar` solo mira superficies y mesa, nunca la tapa de un sólido. Caso: pila inicial; tomas el de abajo y el de
   arriba flota. Arreglo: `sobre` inicial con `soporte()` y `N.soporte(id)` en `sincronizar`.
6. **[M · seguro] Se apoya con 1 µm de huella** (`maitl-nucleo.js` 116-121, `formas.js` 52). Basta que la huella pise la
   del sólido para quedar sobre su tapa: sin centro de masa ni volteo. Caso: soltar la cápsula con 1 mm sobre la base
   del mechero: queda a 16 mm con casi todo en el aire y `revisar()` no la marca. Arreglo: exigir que el centro caiga
   dentro de la huella; si no, el siguiente apoyo.
7. **[M · seguro] Formas siempre de pie, paralelas a los ejes y medidas una sola vez** (`maitl.js` 89, 443-447;
   `formas.js` 4-7). La forma por nombre sale de la caja alineada a los ejes al crear la mano; `sincronizar` vuelve a
   medir la posición, no la forma. Casos: cerillo o agitador acostado = disco del largo del objeto; tubo inclinado con
   pinza = cápsula gorda de pie; azulejo girado = caja más grande. Si el nodo aún no tiene malla (alto 0), `solido()` da
   `null` y el objeto queda sin choques en silencio. Arreglo: recalcular en `sincronizar` y `console.warn` cuando da null.
8. **[M · seguro] Obstáculo con posición rota aparece en el origen** (`formas.js` 30): `s.x = fin(def.x) ? def.x : 0`.
   Con `x` NaN o sin definir queda un sólido fantasma en (0, 0, 0), donde suele estar el mechero. Arreglo: regresar null.
9. **[M · seguro] `forma: "cilindro"` por nombre no sirve en `obstaculos` ni en el núcleo** (`formas.js` 24): no hay
   choque ni aviso. Arreglo: un warn, una vez.
10. **[M · seguro, poco frecuente] Brinco hacia arriba al soltar algo metido en un sólido** (`maitl-nucleo.js` 156-164,
    277-283, 332-333): `reposo()` lo sube a la tapa más alta. Arreglo: si `h < 0`, negar con «aquí no» como al bajar
    (línea 380).
11. **[M · probable, no visto en navegador] La cámara brinca y pelea con OrbitControls** (`camara.js` 160-165).
    `sacarPunto` teletransporta la cámara por el camino más corto; si el punto que se mira está dentro o pegado a un
    sólido y el alumno acerca al mínimo, cada cuadro hay `sacadas++` y `cambio()`. Una lectura de cerca cuya pose caiga
    dentro de la forma declarada de un instrumento se «corrige» al terminar el viaje. Arreglo: un filtro en `conSolidos`.
12. **[B · seguro] `conSolidos` se conecta solo si al crear la mano ya hay formas u obstáculos** (`maitl.js` 462): con
    carga tardía la cámara nunca choca. Arreglo: conectar siempre.
13. **[B · seguro, impacto sin medir] Costo por cuadro** (`maitl-nucleo.js` 71, 101, 318; `maitl.js` 180, 297):
    `obstaculos()` de la página se llama una vez por objeto quieto con forma, más mano, sombra y cámara; `N.solidos()`
    hace `.slice()` cada cuadro. Arreglo: pedirlos una vez por `paso()`.
14. **[B · dudoso] Objetos compartidos (`SOLS`, `SOP`, `REP`)** (`maitl-nucleo.js` 98-103, 115, 133, 389-393): si la
    página llama `M.altura()` o `N.soporte()` dentro de `alEntrar`/`alSalir`, pisa `SOP` antes de que se use para
    `condicion`. Arreglo: copiar `ap.y` y `ap.sup` a locales antes de los callbacks.
15. **[B · seguro, raro] El deslizamiento al centro no revisa choques** (`maitl-nucleo.js` 310-314).
16. **[B · dudoso, quizá a propósito] `cancelar()` no avisa `alCorregir` si había aviso** (`maitl-nucleo.js` 287-297);
    `soltar` sí.

## Lo que las pruebas del commit no cubren

- Nada en navegador prueba `conSolidos`, la forma por nombre ni `sincronizar` con formas.
- `formas.js`: caja contra caja, cápsula contra cápsula o cilindro, cápsula con alto menor a 2·radio, `sobreHuella`
  directo; `sacarPunto` con cilindro, salida por abajo, dos sólidos pegados y NaN.
- Los hallazgos 1 a 6 y 10 (bajar con destino bloqueado, apoyo en la orilla, apoyos que se mueven, `sobre` inicial null,
  altura de `sinApoyo`).
- El mono descarta los sólidos que se movieron y `revisar()` salta los objetos con `sobre: null`.
- Objetos con y sin forma mezclados, pilas de 3 o más, dos objetos cayendo juntos, `dt` de 0.1.

## Lo que necesito saber para migrar mechero, balanza y separación

- **Patrón que funciona:** superficie (con `acepta`, `centra`) más obstáculo para el cuerpo, con la superficie a la misma
  altura o más alta que la tapa. Con la superficie más baja que la tapa nunca se puede poner (cápsula dentro del aro del
  tripié declarado como cilindro).
- **Lo hueco no se declara sólido:** tripié, aro, vaso con agitador, platillo con borde, caja de cerillos.
- **La mesa no se declara obstáculo:** con su tapa 1 µm arriba de `mesa.y` ya nada se puede dejar en la mesa.
- **Sobre otro objeto nunca se «pone»** (los objetos no llevan `acepta`): solo cae encima. Las pesas y la cápsula van
  sobre un platillo que sea superficie; con el platillo oscilando aplica el hallazgo 2.
- **Pinzas:** la forma sale de `base` (el vidrio); la pinza no choca. **Cerillo, agitador y tubo inclinado:** sin
  `forma` (hallazgo 7).
- **Subida automática:** todo sólido más bajo que `yMax` se libra por arriba: arrastrar hacia el mechero cruza encima
  de la flama. Si no se quiere, sólido más alto que `yMax` (ojo con el hallazgo 3).
- **Pregunta para A:** ¿la mano pegada a la palanca del mechero se arregla en Maitl antes de mi migración o junto con ella?

## Lo que está bien y conviene conservar

- No hay túnel: en planta se muestrea cada 4 mm con bisección; en vertical el apoyo y el techo son analíticos.
- No encontré NaN ni bucles sin fin: `solido()` valida todo, `d = 0` está cubierto y las bisecciones están acotadas;
  los callbacks de la página van envueltos en `llamar()`.
- Los gestos de la parte 1 cierran bien (pointercancel, segundo dedo, blur, reinicio a medio arrastre): no hallé estado
  pegado, salvo el `m.pone` del hallazgo 3.
- Un objeto sin `forma` se comporta como antes: la migración puede ir pieza por pieza.

## Lo que no revisé

`probar-maitl.mjs`, `probar-maitl-gestos.mjs`, el resto de `camara.js` y `maitl-prueba.js` completos; costo y basura
reales; si las mallas quedan en el rango de 0.1 a 3 mm del hallazgo 1. La parte de migración sale de la API de Maitl.
