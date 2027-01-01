# Maitl · registro de cambios

Una fila por cambio en la forma de uso (`kit/maitl.js` → `crearMano`, `kit/maitl-controles.js` → `crearControles`). Lo más
nuevo arriba. La versión vive en `kit/versiones.js` y cada puerta la da como `VERSION`; `npm run revisar:versiones` falla si no
coincide con la primera fila. Las versiones empezaron a contarse el 23 dic 2026: las filas de antes se reconstruyeron del
historial. **Mayor:** una pieza que ya lo usa tiene que revisarse. **Menor:** crece y nada se rompe.

| Fecha | Versión | Cambio | Qué hace una pieza que ya lo usaba |
|---|---|---|---|
| 1 ene 2027 | 2.8.2 | `alTocar(ev)`, opcional: con algo en la mano, un toque en otro lado se le ofrece a la página (la caja de laminillas abre su lista). Arrastrar lo sigue llevando |
| 1 ene 2027 | 2.8.1 | La espera de lo que sigue en la mano sin un dedo encima es de 1.5 s, antes 2 (`ESPERA_S` en `kit/maitl-dedo.js`): a los 2 s justos, el aviso salía cuando la persona ya dudaba. | Nada. El aviso sale medio segundo antes. |
| 28 dic 2026 | 2.8.0 | El grueso y el fino (`kit/maitl-fino.js`: `crearFino({ recorre, llega, acepta })`), para dos tornillos que llegan al mismo punto. Donde el grueso hace alto, el punto queda a media carrera del fino; al llegar todavía no está; se puede pasar y regresar. `avanza` va despacio cerca del punto y rápido lejos: lo bueno nunca mide menos de 24 px. `revisa` falla si una lente no cumple | Nada. Si tu pieza tiene grueso y fino, úsalo |
| 28 dic 2026 | 2.7.0 | `leerDedo(dedo, TACTO, pasos)` lee el contrato de comodidad 5: `vacio` acepta el nombre de un control (toda la pantalla lo mueve) y «mitades» se reparte como dice `manos` en ese paso (`D.mitad(paso, izquierda)`, uno o dos controles). Nuevo: `parece` (tocó algo que no es el control: con qué se mueve), `arrastre_px` (cuánto dedo cuesta el recorrido que pide el paso, 200 px como máximo) y `crearUnDedo` (dos dedos en la misma imagen: lo movido regresa y se avisa). Lo usa el microscopio | Nada: todo es opcional |
| 28 dic 2026 | 2.6.0 | De quién es el dedo (`kit/maitl-dedo.js`: `leerDedo`, `crearDedo`, `crearEspera`). La pieza declara `dedo` en su `comodidad.json`: primero manda la parte tocada y la mitad de la pantalla solo cuenta en lo vacío; lo que debe esperar dice por qué. `crearMano({ alEsperar })`: avisa a los 2 s si algo sigue en la mano sin un dedo encima, una vez por espera; `alEsperar(null)` cuando deja de esperar. Nunca suelta. Lo usa el microscopio | Nada: sin `dedo` ni `alEsperar` queda igual |
| 27 dic 2026 | 2.5.0 | Mirar desde los ojos y usar las dos manos. `crearMano({ alza })`: px que sube lo que se toma con el dedo, para que no quede debajo (no con mouse). `crearOjos()` en `kit/camara.js`: cuadros a 46° y «de cerca» (la pieza declara punto, dirección y distancia; levantar el dedo acerca y no suelta). `crearDosManos()` en `kit/pieza/mano-personaje.js`: izquierda y derecha, desde abajo, a 17.6 cm. Cómo se usa: `docs/manos.md` | Nada: sin pedirlo, todo queda igual |
| 27 dic 2026 | 2.4.0 | Lo que está puesto en una superficie que se mueve (el platillo de una balanza) va con ella, con lo que tenga encima. Antes, si bajaba más de 0.1 mm entre dos cuadros, el objeto caía y dejaba de pesar, y con cuadros lentos nunca se asentaba. Nuevo: `M.acompanar()`, para llamarla después de mover la superficie y antes de dibujar | Nada. Solo cambia para objetos con forma (`tacto.json`) y superficies que se mueven. Si tu página ya movía ella el objeto, sigue mandando ella |
| 25 dic 2026 | 2.3.0 | Al unir `integracion/ronda-4`: lo de 2.2.0 (`MANO.abrir`) y lo de 2.1.0 (`alcance` opcional en las muescas) quedan juntos. Nada nuevo | Nada, si ya revisaste lo de 2.2.0 y 1.11.0 |
| 25 dic 2026 | 2.2.0 | `MANO.abrir(metros)` en `kit/manos.js`: los dedos siguen a un objeto que se abre (las pinzas de crisol). El pulgar va hacia un lado del eje de la postura (`cv_<pose>_eje`) y los otros cuatro hacia el otro, de 0 a 0.03 m por lado, con entrada suave. Solo la mano con huesos (`mano2.glb`); la de ligera (`mano.glb`) no cambia hasta rehacerla en Blender. Ejemplo: `maitl/ejemplos/lados.html?pose=aros&abre=10`. El número 2.1.0 queda para el alcance en muescas, que vive en `motores/microscopio-seis` (pedido de C) | Nada. Las pinzas: `MANO.abrir(apertura)` cada cuadro, con lo que se aleja cada aro del centro |
| 24 dic 2026 | 2.1.0 | Al unir la base: lo de 1.11.0 (`alcance` opcional en las muescas) queda encima de 2.0.0 (izquierda y derecha de la mano). Nada nuevo | Nada, si ya revisaste lo de 2.0.0 y 1.11.0 |
| 24 dic 2026 | 2.0.0 | **Mayor.** Izquierda y derecha de la mano, corregidas (`kit/manos.js`). La malla (`mano.glb`, `mano2.glb`) es una mano izquierda y antes salía tal cual como «derecha», y en espejo como «izquierda». Ahora `crearManos({ lado: "izq" })` es la malla tal cual y sin `lado` (la derecha) va en espejo. Se reflejan con el lado: el eje de cada postura (`cv_*_eje`) y el lado del pulgar en `orientarEje`, y el lado por el que entra la muñeca en `orientar` (la derecha, por abajo a la derecha, como antes; la izquierda, ahora por abajo a la izquierda). `colocar`, `puntoAgarre` y `orientarDesde` no cambian. Ejemplo: `maitl/ejemplos/lados.html`; prueba: `probar-manos-lado.mjs` | Revisa cada agarre a tamaño completo: el pulgar cambió de lado y puede atravesar o tapar un objeto. Si volteabas la mano en tu pieza (escala negativa, intercambio de `lado`), quítalo al tomar esta versión. Si usas `orientar` con la izquierda, ahora entra por su lado |
| 24 dic 2026 | 1.11.0 | `alcance` opcional en las muescas: `muescas: { en: [0], alcance: 3 }` encaja solo si se suelta cerca (pedido de E). **Ojo:** sin `alcance`, la muesca más cercana jala desde cualquier distancia, y un paso puede resolverse sin el alumno | Nada. Si una muesca es para «encajar si está cerca», ponle `alcance` |
| 24 dic 2026 | 1.10.2 | Arreglo: con el dedo en un celular, `conDedo` y `conSoplo` perdían el gesto si el elemento era parte de un SVG (la página se movía) | Nada. Si tu objeto es parte de un SVG, trae esta versión |
| 24 dic 2026 | 1.10.1 | El control `cuelga` de `tacto.json` acepta `tubo: { radio_cm, boca_cm, fondo_cm? }`: dentro se mece menos, topa con el vidrio y llega al fondo (pedido de E) | Nada |
| 24 dic 2026 | 1.10.0 | Mantener para soplar (`kit/maitl-soplar.js`): `crearSoplo` y `conSoplo`. El aire crece, se acaba y llega menos de lejos o de lado; `S.en(punto)` dice cuánto llega y hacia dónde empuja. No usa el micrófono | Nada. Ejemplo abajo |
| 24 dic 2026 | 1.9.0 | La mano que se ve se hace transparente sola cuando tapa lo que hay que ver: `MANO.hayQueVer(lista, camara)` (`kit/mano-clara.js`). `crearManos({ vestir })` deja que otro pinte el material, con `U.uClara` (0 sólida, 1 transparente) | Nada: viene apagada. Para usarla, decir qué hay que ver en cada paso |
| 24 dic 2026 | 1.8.0 | **Agua:** `aguas` en `crearMano` frena lo que entra, en la mano y al caer. **Hilo:** `kit/maitl-hilo.js` (`crearHilo`, `conDedo`) y el control `tipo: "cuelga"` en `tacto.json`, con `C.medio`, `C.ladear` y `C.cortar`. **Contacto:** `alContacto(c)` en `crearMano`, `crearControles` y `crearHilo`: qué tocó qué, dónde, cuándo y con qué fuerza (0–1), siempre con la misma forma (`kit/maitl-contacto.js`) | Nada. Quien quiera imagen y sonido según la fuerza, que use `alContacto` en lugar de un efecto fijo. Ejemplos abajo |
| 24 dic 2026 | 1.7.0 | Encajes (`encajes` en `tacto.json`, o la opción `encajes`): meter, posar, colgar, pinzar y enroscar, con tolerancia y con el motivo si no entra; avisos `alEncajar`, `alSalirEncaje` y `alRosca`; `M.enroscar`; lo que tiene rosca se gira arrastrando el dedo sobre ello | Nada. Para usarlos, declararlos: receta, punto 1 |
| 24 dic 2026 | 1.6.0 | Agarres con postura, condición y herramienta (`agarres`, `herramienta`, `no_tocar` en `tacto.json`; `condiciones`); dos dedos sobre la herramienta la aprietan; `desvios` y `alRodear` para el aire caliente; `M.puntoMano`, `M.herramienta`, `M.apretar`, `M.abrir`. `manos/manos.js` pasa a `kit/manos.js`, con catálogo de modelos | Nada: la ruta vieja de `manos.js` sigue sirviendo. `agarres` ya se revisa al cargar: si lo declaraste, sigue la receta |
| 24 dic 2026 | 1.5.0 | Huecos y objetos acostados (`tacto.json`): `hueco`, formas en lista, `giro`, `recibe`, `reposo`, `rumbo` y `mesa`; aviso `alSalirse`. Estados nuevos en `M.nucleo`: `dentro`, `tumba`, `resbala`, `fuera` | Nada. Para usarlo, declararlo: receta, punto 1 |
| 23 dic 2026 | 1.4.1 | La flecha de altura, los aros y la línea de apoyo toman la tinta y el acento de la interfaz 1.0; antes, crema y mostaza | Nada |
| 23 dic 2026 | 1.4.0 | Encajado: `M.encajar(id)` y `desde` en cada objeto, para lo que queda puesto en algo que la página mueve (la laminilla en la platina, el gotero en su frasco). `queToca(ev)`: la página dice qué objeto toca el dedo | Nada |
| 21 dic 2026 | 1.3.0 | Controles (`kit/maitl-controles.js`): `crearControles` con fricción, muescas, topes, forzado, seguro y rosca declarados en `tacto.json`; `C.limites` para topes que cambian; `VIBRA` y `limitarVibracion` | Nada |
| 19 dic 2026 | 1.2.0 | Tacto real: opción `tacto: leerTacto(datos)`. Con ella lo cargado pesa, lo soltado se queda donde cae y nada se atraviesa. `M.sincronizar(id, { motivo })` y `M.cancelar(donde, { motivo })` piden el motivo | Nada si no pasa `tacto`. Al pasarlo, dar el motivo cuando la página mueve algo sin la mano |
| 16 dic 2026 | 1.1.0 | Formas y obstáculos (`forma`, `obstaculos`), flecha de altura, `M.cancelar`, `M.cerrarGesto` y controles fijos (`fijos`, `alTomarControl`, `alMoverControl`, `alSoltarControl`) | Nada. La perilla «Altura» vive solo en `alternativos` |
| 15 dic 2026 | 1.0.0 | Primera versión: `crearMano` con un dedo que lleva, dos que mueven la cámara, zonas, condición y «Soltar» | — |

## Mantener para soplar (1.10.0)

```js
const S = crearSoplo({ de: { x: 0, y: 0.1, z: 0.3 }, hacia: { x: 0, y: 0.1, z: 0 }, alSoplar: (c) => suena(c) });   // metros; "empieza", "sin_aire", "termina"
conSoplo(lienzo, S, { toca: (e) => tocaFlama(e), mueve: (e) => S.apuntar({ hacia: puntoEn(e) }), boton: $("soplar"), cambio: despierta });
S.paso(dt);  const a = S.en(flama);          // cada cuadro: a.fuerza 0–1, a.rapidez m/s, a.dir
```

Si la flama se apaga o el rehilete gira lo decide la pieza con Ollin; aquí solo sale el aire. Ejemplo que se puede abrir:
`interactivos/maitl/ejemplos/soplar.html`. **Verificar:** las cifras del chorro (llega entero hasta 6 anchos de boca y se abre 0.1) y la
rapidez en los labios (8 m/s, de prueba). No se le muestran al alumno.

## La mano transparente (1.9.0)

```js
MANO.hayQueVer([{ x: 0, y: nivel_m, z: 0.02, radio: 0.02 }], camara);                       // en este paso hay que ver el agua
MANO.hayQueVer([{ de: [0, 0.02, 0.026], a: [0, 0.2, 0.026], radio: 0.02, lee: true }], camara);      // aquí se lee la escala
MANO.hayQueVer(null);                                                                      // ya no: la mano de siempre
```

Lo demás es solo: se aclara en 0.22 s, vuelve en 0.4 s, no parpadea y en peligro queda sólida y roja. Ejemplo:
`interactivos/maitl/ejemplos/mano-clara.html` (con `?mano=holograma`, la mano que guía).

## Ejemplos mínimos (1.8.0)

**Algo colgado de un hilo, declarado en `tacto.json`** (en cm). Es la forma normal en una pieza:

```js
// tacto.json → "controles": [{ "id": "hilo", "tipo": "cuelga", "min": 6.6, "max": 24.7, "masa_g": 24, "medio_cm": 2, "fondo": "probeta" }]
const CT = crearControles(leerTacto(datos).controles, { alContacto: (c) => { salpica(c.donde, c.fuerza); S.suena("gota.cae", { fuerza: c.fuerza }); } });
CT.tomar("hilo"); CT.empujar("hilo", dy_cm); CT.ladear("hilo", dx_cm); CT.soltar("hilo");        // el dedo
CT.medio("hilo", { sumergido });  CT.paso(dt);  const { valor, giro, tension } = CT.estado("hilo");   // cada cuadro
```

**Suelto, con cualquier dibujo:** `interactivos/maitl/ejemplos/hilo.html` (seis líneas de Maitl; lo demás es dibujo).

**Agua en una pieza 3D:** una línea en `crearMano`, con el nivel que da Ollin. Lo que entra se frena, en la mano y al caer:

```js
aguas: () => [{ id: "vaso", x: 0.1, z: 0, radio: 0.035, y: nivel_m, fondo: 0.004, de: "vaso" }],
alContacto: (c) => momento(c),        // "entra_agua", "hundido", "sale_agua", "cae", "apoya", "topa"
```

**Qué es real y qué es tacto.** El arrastre crece con la rapidez al cuadrado y el objeto pesa menos bajo el agua: eso es física. Cuánto se
siente en el dedo está ajustado: es el tacto del prototipo de la probeta que le gustó a Gato. Ningún número que lea el alumno sale de aquí;
el volumen y el nivel los da Ollin. La fuerza (0–1) es para imagen, sonido y vibración, no una medida. **Verificar:** falta la cita del
arrastre de una esfera (0.47); no se le muestra al alumno.

**No hace:** lo que flota. Algo más ligero que el agua se hunde despacio en lugar de flotar; eso le toca a Ollin.
