# Revisión de código de C, hecha por A (noche del 16 al 17 dic)

Diff leído: `9edaf7c..origin/instrumentos/piezas` (punta `9aca6b9`), sin semáforo y **sin correr nada**: todo lo de abajo
sale de leer el código. Cada hallazgo dice qué tan seguro estoy. Archivos: `mechero/cerillo.js` (nuevo), `mechero/mechero.js`,
`separacion/separacion.js`, `manos/manos.js`, y de pasada `probeta/probeta.js` y `vacunas/vacunas.js`.
No toqué código de C: son pedidos.

Gravedad: **A** puede dejar al alumno atorado o dar un resultado falso · **M** se nota pero no atora · **B** limpieza.

## Errores lógicos

1. **[A · seguro en el código, sin probar en pantalla] Mechero: con el cerillo afuera, ningún otro control responde.**
   `mechero.js`, al bajar el dedo: `CERILLO.toma(ev) ? { control: "cerillo" } : CER.fase === "afuera" && E.cerillo === "guardado" ? null : bajoElDedo(ev)`.
   Mientras el cerillo está afuera sin prender, `bajoElDedo` ni se consulta: no se puede cerrar la llave del gas, mover el
   collarín ni la manguera; solo girar la vista. `CER.fase` sigue en «afuera» hasta que prende o se reinicia (no hay
   tiempo límite ni forma de guardarlo). Caso real: abre el gas, saca el cerillo, no logra prenderlo y quiere cerrar el
   gas: no puede. En separación la misma regla está bien acotada (solo anula el toque cuando lo que quedó bajo el dedo
   es el cerillo). Pedido: usar en el mechero la forma de separación, o dar una manera de guardar el cerillo.
2. **[M · seguro en el código] El raspón pide más velocidad entre más grande se ve la lija.** `pasoRaspar` exige
   `dL >= largoLija(L)` con `largoLija = max(30 px, 30 % del largo de la lija en pantalla)`, pero solo guarda los tramos de
   los últimos `VENTANA = 150 ms`. Si la lija mide más de 225 px en pantalla (PC, tableta, o la vista «raspar» muy cerca),
   hay que recorrer más de 67 px en 150 ms: la velocidad mínima real pasa de `VMIN = 0.45` px/ms y crece con la pantalla
   (lija de 500 px → 1.0 px/ms). El aviso seguirá diciendo «¡Casi! … un poco más rápido» aunque el trazo sea rápido.
   Pedido: medir en 1920 × 1080 cuánto mide la lija y, si pasa de 225 px, alargar la ventana o topar `largoLija`.
3. **[M · probable] Un tramo largo que cruza la lija puede no contar.** En `pasoRaspar`, si el tramo está «en la lija» se
   decide con su punto medio. Donde el navegador no da `getCoalescedEvents` (Safari) o el cuadro se atrasa, un tramo de
   100 px o más puede cruzar la franja con el punto medio afuera: sale «Fuera de la lija no prende» con un trazo bueno.
   Pedido: partir el tramo en pedazos de ~10 px antes de preguntar.
4. **[M · seguro en el código] `reiniciar()` del cerillo deja cosas vivas.** No apaga `RASPA.activo`, no limpia `CER.cab`
   ni `CER.sobre`, no esconde `CHISPA` ni pone `tChispa = 0`, y no cancela el `setTimeout(() => chispa(true), 300)` de
   `rasparCerillo`: reiniciar dentro de esos 300 ms (botón «Raspar un cerillo» de alternativos y luego «Reiniciar», o el
   mono) saca una chispa y vibra con la mesa ya reiniciada. Los contadores `chispas`/`chispasPrende` tampoco vuelven a 0
   (las pruebas que los leen después de reiniciar cuentan de más).
5. **[B · seguro] `CER.lado` (de qué lado se ve la lija) solo se actualiza al tomar el cerillo.** Si con el cerillo afuera
   se gira la vista al otro lado de la caja, el cerillo se sigue dibujando contra la cara que ya no se ve hasta el
   siguiente toque. `tomaElCerillo` sí usa la posición real, así que se puede tomar; es solo visual.
6. **[B · seguro] `MQ.cayendo()` sin `?.`** en separación (`if (c === "cerillo" && … && !MQ.cayendo())`) y en el mechero:
   si el control «cerillo» se puede tocar antes de que exista `MQ`, truena. En el resto del archivo se usa `MQ?.`.
7. **[B · seguro] `empezarCerillo` usa `CER.cab0` sin revisar** que `iniciar()` ya corrió (queda en `null` hasta entonces).
   Hoy lo protege el orden de carga; un `if (!CER.casa) return` lo deja firme.
8. **[B] `qCerillo(p)` se llama con un argumento que la función no recibe** (en `demos.sacar` y `demos.raspar`): no
   falla, pero sugiere que la orientación debía depender del punto.
9. **[B · probeta, bien resuelto]** `controles.enabled = E.modo !== "ocular"` al soltar y apagarlos al abrir el ocular:
   correcto. Falta lo mismo si el gesto termina por `pointercancel` (no leí esa rama; revisar que use la misma línea).

## Fugas de memoria y costo

10. **[M · seguro en el código] Dos manos = todo dos veces.** Separación y mechero crean `MANO_IZQ` con su propio
    `GLTFLoader` y `crearManos`: el `.glb` se descomprime dos veces y `alisar()` corre sus 14 pasadas dos veces, en el
    hilo principal, 800 ms después de arrancar. En un cel lento es un tirón justo cuando el alumno empieza a tocar.
    Pedido: medirlo (`performance.now()` alrededor de `alisar`) y, si pasa de ~30 ms, compartir la geometría y su
    `normalS` entre las dos manos o alisar una vez al exportar el modelo.
11. **[B · seguro] Basura por cuadro en `pasoCerillo`**: mientras la caja está en alto crea por cuadro 1 `Quaternion` y
    3–4 `Vector3` (`getWorldQuaternion(new …)`, `cab.clone()`, `new THREE.Vector3(1, 0, 0)`, …). No es fuga, pero es
    trabajo para el recolector en cada cuadro del raspado, que es donde más importa la fluidez. Con 4 temporales fijos
    se va.
12. **[B · seguro] `DEMOS_HECHOS` crece sin tope** (separación): es solo para pruebas y vive en producción. Unos cientos
    de entradas en una sesión larga; basta un `if (DEMOS_HECHOS.length < 200)`.
13. **[B · seguro] Sin `quitar()`**: `crearCerillo` no tiene cómo soltar `CHISPA` (geometría y material), y `crearManos`
    ahora suma `matD` y la malla `fondo`. Hoy cada página los crea una vez, así que no hay fuga real; la habrá el día
    que una página los cree y destruya (cambio de práctica sin recargar).
14. **[B] `document.body.classList.toggle("raspando", …)` en cada cuadro**: no cuesta mientras no cambie, pero es DOM
    en el ciclo de dibujo; con un `if (valor !== anterior)` queda limpio.

## Casos sin cubrir

15. **[M · por verificar en pantalla] `solido: true` y lo transparente.** `matD` escribe profundidad con
    `renderOrder = 18` en toda la silueta de la mano, también donde el dibujo ya se desvaneció (el corte de la muñeca
    `uMun`, y mientras la mano aparece o se deshace). Lo que se dibuje después y quede detrás (la otra mano, las
    chispas con `renderOrder = 21`, cualquier rótulo o señal con orden mayor a 18) se corta con una orilla invisible.
    Lo transparente de la mesa (flama, agua, vidrio) se dibuja antes y no se afecta. Pedido: mirar las dos manos
    cruzadas en `manos/variantes.html` y, si se nota, descartar (`discard`) en `matD` donde el alfa es casi cero.
16. **[B · seguro] `alisar()` supone geometría con índice** (`geo.index.array`): con una malla sin índice truena y la
    mano no carga. Los `.glb` de hoy lo traen. Además promedia por índice, no por posición: en las costuras (vértices
    duplicados por UV) las normales no se juntan y puede quedar una línea fina en el borde fresnel.
17. **[B] Segundo dedo durante el raspado**: `CERILLO.cancelar()` deja `CER.fase = "afuera"` (bien) pero no llama a
    `soltarRaspar()`: ese trazo no deja aviso ni se anota en `?trazos=1`. Si es a propósito, falta decirlo.
18. **[B] «Raspar un cerillo» de alternativos en separación** llama `CERILLO.rasparCerillo()` sin `puede`: en separación
    no hay «falta prepararse», así que hoy está bien; si se agrega esa condición a la práctica, este botón se la salta.
19. **[B · vacunas]** `acomodarMesa` se reprograma cada 150 ms mientras el dedo esté abajo: correcto. Si el dedo se
    queda abajo y la página se oculta, el temporizador sigue (150 ms, barato); con `document.hidden` se detiene.

## Lo que está bien y conviene conservar

- El cerillo en un solo archivo para las dos piezas, con la página dando solo la consecuencia (`puede`, `alPrender`).
- `c.punto.clone()` al usar `CERILLO.mano()`: `vM` es compartido y C lo copió antes de guardarlo.
- El arreglo de la probeta (cámara en NaN con el lienzo en 0 × 0) ataca la causa, no el síntoma.
- En separación, `CERILLO?.` donde puede no existir todavía (`estado()`), y `CERILLO.reiniciar()` antes de `MQ.reiniciar()`.
