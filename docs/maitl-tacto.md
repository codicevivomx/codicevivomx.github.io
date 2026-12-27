# Maitl · tacto real (diseño, 19 dic 2026)

Carril A. Diseño aprobado por Gato el 19 dic (decisiones en §7). Se construye por etapas en la rama
`motores/maitl-tacto`, con fusiones seguidas (no más de unos 15 commits sin pedir fusión).
**Estado (19 dic): etapa 1 construida** (§4): `kit/tacto.js`, `kit/datos/materiales-tacto.json`, núcleo y mano; estrenada
en la página de prueba (`interactivos/maitl/tacto.json`) y en los controles del microscopio
(`microscopio-demo/tacto.json`). Lo que quedó fuera de la etapa 1 está al final de §4.
**Estado (24 dic): etapas 1 a 5 construidas** (Maitl 1.7.0). Falta la 6 (mesa común), sin fecha; plan en §9.
Parte de la auditoría de C (`docs/auditoria-tacto.md`, rama `instrumentos/piezas`, 048461e) y de sus cinco decisiones de
Gato del 18 dic.

## 1. La idea en una página

Hoy cada pieza arrastra sus objetos a su manera (`position.copy` sobre un plano), y por eso el peso, el agarre y los
choques fallan casi en todas. No se arregla pieza por pieza: **la pieza deja de escribir código de tacto y solo declara
datos**. Maitl hace lo demás, igual en todas.

| La pieza declara (datos) | Maitl hace (código, una sola vez) |
|---|---|
| peso, forma y material de cada objeto | inercia al llevarlo, choques, apoyo y caída |
| por dónde se toma y con qué (mano o pinzas) | lleva la mano a ese punto con su postura; niega lo que no se puede |
| dónde encaja cada cosa y con qué tolerancia | guía el último tramo, da el clic y avisa si entra chueco |
| sus controles: recorrido, topes, muescas, fricción | resistencia, clic por muesca, tope que se siente |
| su inventario: qué hay en la mesa y en qué zona | la mesa común, las marcas de cada lugar y la regla «nada aparece de la nada» |

Lo que **no** cambia: el agarre pegado, un dedo lleva y dos son de la cámara, el movimiento medido en la mesa, la
flecha de altura, las zonas con aro y los controles alternativos (estándar §17.11). Todo lo de este documento se monta
encima de eso.

Lo que **no** se hará: un motor de cuerpos rígidos completo (Rapier, cannon). Pesa cientos de KB, no es determinista
entre aparatos y hace cosas que el alumno no espera (objetos que salen volando). Maitl sigue siendo una mano que lleva
una cosa a la vez, con reposo, caída y rodado simples: predecible, barato (< 0.1 ms por paso) y que corre igual en node.

Reparto con los otros motores, sin cambios: **Ollin** dice cuánto pesa y qué tan caliente está cada cosa y decide el
daño; **Caquiztli** pone el sonido y la vibración; **Maitl** solo sabe de manos, formas y contactos.

## 2. Lo que declara una pieza

Un archivo de datos por pieza, `interactivos/<pieza>/tacto.json`, revisado contra un esquema al cargar (un dato que
falta o no sirve detiene la carga con un mensaje claro, como en Ollin: nunca un valor inventado).

```jsonc
{
  "inventario": [
    { "id": "capsula", "zona": "trabajo", "casa": [0.10, 0, 0.05] },
    { "id": "pinzas_crisol", "zona": "proteccion", "casa": "soporte_pinzas" },
    { "id": "cerillos", "zona": "consumibles", "surte": { "de": "cerillo", "cuantos": 12 } },
    { "id": "bote", "zona": "desecho", "recibe": ["cerillo", "papel"] }
  ],
  "objetos": {
    "capsula": {
      "material": "porcelana",
      "masa_g": 85,                       // o "masa": "ollin" si la pieza ya usa Ollin (cuerpo + contenido)
      "forma": [ { "tipo": "cilindro", "radio": 0.04, "alto": 0.03, "hueco": { "radio": 0.036, "piso": 0.004 } } ],   // piso: su grueso; sin piso, el hoyo atraviesa
      "reposo": "de_pie",                 // de_pie | acostado | cualquiera (cómo queda al soltarlo)
      "recibe": ["muestra"],              // qué puede quedar dentro o encima; true = cualquier cosa
      "agarres": [
        { "id": "borde", "en": [0.04, 0.03, 0], "postura": "pellizco", "con": "mano", "si": "fria" },
        { "id": "borde_pinzas", "en": [0.04, 0.03, 0], "postura": "aros", "con": "pinzas_crisol" }
      ]
    }
  },
  "encajes": [
    { "id": "gradilla_1", "recibe": ["tubo"], "en": [0.2, 0.06, 0], "eje": [0, 1, 0],
      "tipo": "meter", "tol_mm": 4, "tol_grados": 25, "fondo_mm": 40, "holgura_mm": 1 }
  ],
  "controles": [
    { "id": "llave", "tipo": "giro", "min": 0, "max": 90, "topes": "duros", "muescas": { "cada": 15 }, "friccion": 0.8 }
  ]
}
```

Todas las medidas van en metros, milímetros o grados **del mundo**, nunca en px de pantalla. La tabla de materiales
(fricción, fragilidad, familia de sonido) es del kit, `kit/datos/materiales-tacto.json`, y es una sola para todas las
piezas: vidrio, porcelana, metal, madera, papel, plástico, hule, piedra.

Con `?tacto=1` la página dibuja lo declarado sobre el 3D (formas en alambre, puntos de agarre, conos de encaje, marcas
de casa). Es la herramienta para capturar los datos sin adivinar.

## 3. Los siete puntos

### a) Peso e inercia

- La mano sigue al dedo como hoy. **El objeto sigue a la mano con un retraso que sale de su masa**: un resorte con
  amortiguamiento crítico (sin rebote), más un tope de aceleración.
- Tabla de sensación (no es física medida; se ajusta con Gato en el cel y vive en un solo dato):

  | Masa | Retraso (tiempo en llegar al 90 %) | Se siente |
  |---|---|---|
  | hasta 10 g (tira, moneda, laminilla) | 0 ms | pegado al dedo |
  | 100 g (cápsula, vaso vacío) | 60 ms | apenas |
  | 300 g (vaso lleno) | 110 ms | tarda en arrancar y en frenar |
  | 1 kg (botella de 1 L, base de la balanza) | 180 ms | pesado; se pasa un poco si se frena de golpe |

- **Inclinación de carga**: al arrancar y frenar, el objeto se ladea hasta 4° contra el movimiento. Solo es dibujo, pero
  es lo que más vende el peso.
- **La masa es la de ahora**: con `"masa": "ollin"` se lee `M.masa_g(id)` (cuerpo + contenido). Un vaso se aligera al
  vaciarlo.
- **Sacudida**: Maitl mide la aceleración de lo que se lleva y avisa `sacudida(obj, m/s²)`. La pieza (u Ollin, cuando
  tenga líquidos que se derraman) decide si salpica. Maitl no derrama nada.
- Con «reducir movimiento» se quita la inclinación de carga; el retraso se queda, porque es parte de lo que se hace.
- El núcleo avanza a paso fijo (1/120 s, con subpasos), para que el retraso sea igual a 30 y a 120 cuadros.

### b) Agarre por donde se agarra, con su postura

- Cada objeto declara sus `agarres`: punto, postura y con qué se toma. Posturas del catálogo: `pellizco`, `puño`,
  `palma`, `aros` (pinzas y tijeras), `dos_dedos`, `punta` (pinzas de punta), `lapiz` (gotero, termómetro).
- **Tocar el objeto en cualquier parte lo toma por el agarre permitido más cercano al dedo**: la mano va a ese punto
  (120 ms) y el objeto no brinca. Si el dedo cayó sobre una zona prohibida (`no_tocar`: el centro de la laminilla, la
  zona reactiva de la tira), Maitl avisa a la pieza (`alTocarMal`) y ella decide la consecuencia (la huella, la mancha).
- **Herramientas**: un agarre con `"con": "pinzas_crisol"` solo sirve si la mano ya trae esas pinzas. Tomar con
  herramienta son dos pasos reales: tomar las pinzas de su soporte, y con ellas tomar la cápsula. La mano lleva las
  pinzas y las pinzas llevan el objeto; al soltar el objeto, las pinzas siguen en la mano.
- **Condiciones del agarre** (`"si"`): `fria`, `tibia`, `seca`, `abierto`… Las contesta la pieza o, con Ollin,
  `M.peligroEn`. Lo caliente con la mano se niega con el aviso de siempre (mano roja, vibración); «lo caliente solo con
  pinzas» deja de ser código de cada pieza.
- **El dibujo de la mano es otro dueño.** Hoy `manos.js` vive en el carril C y solo está en tres piezas. Pasa al kit
  (`kit/manos.js`) y lee de Maitl `estado().postura`, el agarre y la herramienta. Maitl no dibuja dedos. Con el modo
  clase la mano no se dibuja (`manoVisible()`), y el agarre funciona igual.

### c) Nada atraviesa nada y lo soltado se apoya donde cae

El núcleo ya lo hace para lo que tiene `forma` (16 dic): no atraviesa, se apoya en lo que tiene abajo y cae si le quitan
el apoyo. Falta:

- **Todas las cosas de la mesa declaran forma**, también lo fijo (el mechero, la balanza, el soporte): son obstáculos.
- **Formas compuestas**: una lista de primitivas por objeto, cajas giradas sobre el eje vertical y **huecos** (un vaso
  es un cilindro con hueco: la cuchara, la tira y los hielos entran; el fondo los detiene).
- **Reposo**: lo que no se para solo (tubo, termómetro, cerillo, pinzas, tira) queda `acostado` al soltarlo en la mesa.
  Lo redondo acostado rueda un poco y se detiene; en la orilla, cae (el termómetro ya lo hace por su cuenta: pasa a
  ser del kit).
- **Apoyo inestable**: si el centro del objeto queda fuera de lo que lo sostiene, se vuelca y cae.
- **Soltado se queda donde cae** (decisión 3 de Gato). Se quitan todos los «vuelve solo a su lugar». Solo si cae fuera
  de la mesa o queda fuera de vista regresa a su casa, con aviso (`crearRescate` de `kit/toques.js`, que ya existe).
- **La caída avisa con su rapidez**: `alCaer(obj, { rapidez, sobre, material })`. La pieza u Ollin deciden el daño
  (vidrio estrellado, porcelana rota); Caquiztli elige el sonido por el par de materiales y la rapidez.
- **Poner con cuidado también se mide**: bajar algo con la flecha hasta una superficie da `alPoner` con la rapidez de
  contacto. De ahí sale el aviso de «vidrio golpeado» sin código en la pieza (umbral de la tabla de materiales).
- Tope de costo: hasta 40 sólidos por mesa con rejilla de vecinos; se mide en `probar-maitl-nucleo.mjs`.

### d) Controles con fricción, clic y topes

Hoy los giros viven en `crearGiro` (`kit/gestos.js`) y los controles fijos en Maitl. Se juntan en una sola declaración
(`controles`) con tres tipos: `giro`, `desliza` y `palanca`.

- **Fricción (0–1)**: con 1 el control se detiene en el instante en que se suelta (el micrométrico, la llave del gas).
  Con 0 sigue girando y se frena solo. La inercia deja de ser una lista en la pieza (`CON_INERCIA`): la da el dato.
- **Muescas que se sienten al arrastrar**, no al soltar: cerca de cada muesca el valor se pega a ella hasta que el dedo
  la vence; al pasarla hay clic y vibración. Sirve para el revólver (un clic por objetivo), los jinetes y las pesas.
  Un control sin muescas reales no las lleva (se quita el trinquete falso de la probeta).
- **Topes**: `duros` (el valor se frena, el control cede 2° y regresa, y hay **un** aviso `tope` por llegada; no se
  repite hasta salir del tope), `blandos` (resorte) o `sin` (vuelta continua). Empujar contra el tope más de cierto
  recorrido da `forzado`, y la pieza decide la consecuencia.
- **Un solo dueño del aviso de tope**: el kit. Así desaparece la doble vibración de la llave del mechero.
- **Seguro**: un control puede depender de otro (`"seguro": "tornillo_nuez"`): la nuez no se desliza si su tornillo
  está apretado.
- **Rosca**: `"rosca": { "paso_mm": 1 }` liga el giro con el avance (la tapa del envase de pH, la tuerca de cero).
- El fino cerca de una marca (`crearFino`) y las perillas de «Controles alternativos» siguen igual: mueven el mismo
  valor.

### e) Encajes

- Un encaje declara qué recibe, dónde, sobre qué eje y con cuánta tolerancia en **milímetros y grados**.
- Tipos: `meter` (tubo en la gradilla), `posar` (cápsula en el triángulo), `colgar` (argolla en el gancho: solo entra
  desde la dirección declarada), `pinzar` (pinzas en el borde), `enroscar` (encaje más giro con tope).
- **Maitl no jala de lejos.** Dentro de la tolerancia, guía: el objeto resbala hacia el eje conforme entra, como un
  embudo. Fuera de ella, choca con la orilla y avisa `no_entra` con el motivo (`chueco`, `desalineado`, `ocupado`).
- **Holgura**: lo encajado queda con el pequeño descuadre con que entró. La laminilla puede quedar chueca.
- Avisos `encaja(obj, encaje, rapidez)` y `sale(obj, encaje)`, siempre en pareja. Del primero salen el clic y la
  vibración.
- **Ayuda de encaje**: en el cel las tolerancias se multiplican por un factor (1.5 de inicio) con un máximo declarado.
  La regla es la de siempre: se ayuda en lo fino, nunca se hace el gesto por el alumno.

### f) Vibración corta en el cel

- Un solo dueño: Maitl emite avisos con significado y **Caquiztli** los vuelve sonido y vibración. Ninguna pieza llama
  a `vibrar()` por su cuenta (regla nueva de `revisar-duenos.mjs`).
- Catálogo corto:

  | Aviso | Vibración |
  |---|---|
  | tomar | 8 ms |
  | muesca | 6 ms |
  | encaja | 12 ms |
  | tope | 18 ms |
  | choque o poner | 8 a 30 ms según la rapidez y el material |
  | negado o aviso | 20 · pausa 40 · 20 ms |
  | se rompe | 60 ms |

- Límite: mínimo 40 ms entre pulsos y no más de 8 por segundo (un giro rápido por muchas muescas no zumba).
- **iPhone no vibra desde el navegador** (Safari no tiene `navigator.vibrate`). Ahí la misma señal sale como un «tic»
  corto de sonido y un temblor de 1 px del objeto. Se dice para que nadie lo reporte como falla.
- **La vibración viene encendida y se apaga en Ajustes** (decisión de Gato, 19 dic): ajuste `vibracion` en
  `kit/ajustes.js`, por omisión `true`. La pantalla de Ajustes de B le pone su interruptor.

### g) «Nada aparece de la nada» y la mesa común

- **Mesa común** (decisión 1): `kit/mesa-comun.js` trae las cinco zonas de la tabla de C (limpieza, consumibles,
  protección, desecho, trabajo) con su lugar en la mesa. La pieza solo dice en qué zona va cada cosa.
- **Inventario**: todo lo que la práctica usa se declara y está desde el primer cuadro, con una **marca de su casa**
  pintada en la mesa. Es la misma regla que ya pone Ollin (todo se declara antes del primer paso).
- **Surtidores** (caja de cerillos, rollo de papel, caja de papel para pesar): dan unidades contadas. Sacar una es
  tomarla del surtidor; no se crea en la mano.
- **Sumideros** (bote, caja de vidrio roto, vaso con agua para el cerillo usado, tarja): reciben y guardan. Lo tirado
  se queda dentro; no se borra.
- **Ponerse algo** (lentes, bata, guantes; decisión 4): un encaje `cuerpo` en la orilla de la pantalla.
- **La regla, como invariante que se prueba**: la posición de un objeto del inventario solo cambia por cuatro causas:
  la mano, la caída o el rodado, el rescate con aviso, y «Empezar de nuevo» (decisión 2). Cualquier otro cambio de
  lugar, o un `visible = false` sobre algo del inventario, queda anotado como **teletransporte** y la suite truena.
- Lo que cambia de estado en lugar (el cerillo quemado, el papel tiznado, el vaso estrellado) es el mismo objeto con
  otra apariencia, no otro que aparece.

## 4. Qué se construye en Maitl, en orden

Orden de Gato (19 dic): primero los tres arreglos que más cambian la sensación en la auditoría de C. Cada etapa se
entrega y se prueba sola en la página de prueba `interactivos/maitl/`, y se pide fusión al cerrarla.

1. **Datos, apoyo, choques y peso** (arreglos 1 a 3 de la auditoría): `tacto.json` con su esquema y la tabla de
   materiales; lo soltado se queda donde cae y se apoya; nada atraviesa nada al llevarlo; masa e inercia (a). Con el
   invariante de inventario conservado y cero teletransportes en el mono. Se estrena en el microscopio.
2. **Controles** (d): fricción, muescas al arrastrar y topes.
3. **Formas compuestas y reposo** (lo que falta de c): huecos, acostado, rodado, apoyo inestable.
4. **Agarres** (b): puntos, posturas, herramientas, condiciones; `kit/manos.js`.
5. **Encajes** (e).
6. **Mesa común** (g): zonas, surtidores, sumideros y marcas de casa.

La vibración (f) entra con cada etapa: cada aviso nuevo nace con su renglón en el catálogo.

**Cómo quedó la etapa 1 (19 dic).** El esquema acepta ya `controles`, `encajes`, `reposo` y `agarres` para que las piezas
los declaren desde hoy, pero Maitl solo usa: material, masa, forma (una sola primitiva), casa, fijos e inventario. De
los controles solo se usa `friccion`, y la aplica la pieza (el microscopio: sus mandos ya no siguen girando al soltarlos).
En el microscopio la laminilla todavía no es un objeto de Maitl (la pone y la quita la pinza de la pieza): entra con la
etapa 4 (agarres). Por eso el mono de inventario y teletransportes corre en el núcleo y en la página de prueba.

**Cómo quedó la etapa 2 (21 dic, rama `motores/maitl-2`).** Los controles viven en `kit/maitl-controles.js` (solo
números, corre en node) y la pieza los declara en `tacto.json`.

| De §3d | Cómo quedó |
|---|---|
| Fricción | Por dato. Con 1 se detiene al soltarlo; con 0 sigue con la rapidez del dedo y se frena en `libre_s`. Igual a 30 que a 120 cuadros |
| Muescas | El valor se pega a la muesca hasta que el dedo la vence. Un aviso por muesca, también si se pasan varias de un jalón. Al soltar, la más cercana lo jala, esté donde esté; con `alcance`, solo si está a esa distancia |
| Topes | `duros`: un aviso por llegada y otro al dejarlo, siempre en pareja; el control cede (la página pinta 2°) y regresa. `blandos`: pasa un poco y regresa. `sin`: vuelta continua |
| Forzado | Un aviso por llegada al empujar contra el tope duro más de `forzado` (dato del control, o 25 % del recorrido) |
| Seguro | Traba el control mientras el otro esté en su tope máximo; un aviso `trabado` por agarre |
| Rosca | `avance_mm` = grados / 360 × `paso_mm` |
| Topes que cambian | `C.limites(id, min, max)`: el tope del macrométrico depende del objetivo |
| Vibración (§3f) | Tope 18 ms, muesca 6 ms; nunca más de 8 pulsos por segundo |

- **Los números de sensación son de prueba** (`kit/datos/materiales-tacto.json`, «controles») hasta que Gato firme
  `docs/maitl-controles-hoja.md` en su cel.
- **`crearGiro` no se tocó.** Balanza, mechero y separación siguen con él; C las migra con la guía de
  `docs/carriles/C.md`.
- **Microscopio**: siete de sus ocho controles ya son de Maitl (macro, micro, revólver, carro X y Y, diafragma,
  intensidad). La pinza y la laminilla siguen en la página: entran con los agarres (etapa 4). Sale la inercia propia de
  la página y sus vibraciones de tope.
- **Cambios que se sienten**: el revólver hace clic por cada objetivo mientras se arrastra (antes solo al soltar); el
  carro, el diafragma y la intensidad vibran al llegar a su tope (antes no); forzar el macrométrico cuenta un error por
  llegada al tope (antes, uno cada 2.5 s mientras se seguía empujando); la vibración de tope pasa de 10 a 18 ms.
- **El tope del carro es la orilla de la muestra** (22 dic). La página no deja salir la muestra del campo; ese límite
  se le pasa a Maitl (`topeCarro` en `demo.js`), así que el carro avisa y vibra ahí. Antes de eso el carro nunca llegaba
  al tope declarado y no avisaba nada: lo encontró el mono con intención.
- **Mono con intención** (`probar-maitl-intencion.mjs`): solo controles en esta etapa. Corrió en Chrome el 22 dic: los
  siete controles llegan a sus dos topes solo con el dedo, un aviso por llegada, un clic por muesca. Las perillas
  coaxiales (macro y micro, las dos del carro) se toman buscando alrededor del centro de su zona.
- **Pruebas en Chrome (22 dic)**: suite del microscopio en ligera, 321 ok y 0 fallas; `probar-maitl` y
  `probar-maitl-gestos` TODO BIEN. El mono al azar del microscopio marcó un cuadro de 3.6 s dentro del ocular (evento
  2390): es la «trabada» que ya se conocía (docs/tlahcuilo.md §11), no de los controles; con tarjeta de video (`GPU=1`) la misma corrida dio TODO BIEN. Alta y deluxe no se corrieron
  en esta rama.
- No se hizo: unir los controles fijos del núcleo (`fijos`, el «alejado») con los declarados; `?tacto=1` no dibuja
  los controles.

**Cómo quedó la etapa 3 (24 dic, Maitl 1.5.0).** Todo se declara en `tacto.json`; lo que no lo declara se comporta como antes.

| De §3c | Cómo quedó |
|---|---|
| Huecos | `hueco: { radio }` o `{ ancho, fondo }`, con `piso`. Lo que cabe entra, descansa en el piso, viaja con su recipiente y le suma peso. Lo que no cabe se queda en la orilla |
| Formas compuestas | una lista de cajas, cilindros y cápsulas, cada una con su lugar (`en`); las cajas se giran con `giro`, en grados |
| Quién recibe a quién | `recibe` en objetos y fijos: una lista de ids, o `true`. Sin él, dejar algo encima se niega, como antes |
| Reposo | `acostado` se tumba en 0.25 s hacia donde quepa, empezando por su `rumbo`. Dentro de un hueco se queda de pie. `cualquiera` solo se tumba si cayó a más de 1 m/s |
| Mal apoyado | si su centro queda fuera de lo que lo sostiene, resbala hacia ese lado y cae |
| Fuera de la mesa | `mesa: { x, z }` es el tablero. Lo que cae fuera regresa a su casa (o junto, si está ocupada) y avisa con `alSalirse` |
| Costo | 0.08 ms por paso con 46 figuras (tope 0.1) |

- **Ejemplo**: `interactivos/maitl/mesas/?mesa=huecos`. Se dibuja con las formas declaradas, así que lo que se ve es lo que choca.
- **Pruebas**: `probar-maitl-huecos.mjs` (lógica, con mono de 30 000 gestos) y `probar-maitl-mesas.mjs` (con dedos, cinco pantallas).
- **No se hizo en la 3**: rodar, que un recipiente se vuelque con lo que lleva dentro, ni inclinar para vaciar (es un gesto de la pieza).

**Cómo quedó la etapa 4 (24 dic, Maitl 1.6.0).** Una pieza sin `agarres`, `herramienta` ni `desvios` funciona como antes.

| De §3b y §9 | Cómo quedó |
|---|---|
| Agarres | se toma por el agarre permitido más cercano al dedo; `M.puntoMano()` dice dónde va la mano y con qué postura |
| Condición | `"si": "fria"` lo contesta la página en `condiciones`. Si no la da, falla al abrir y dice cuál falta |
| Herramienta | con ella en la mano, tocar otra cosa la lleva a prenderla. `M.sostiene()` es lo que carga y `M.herramienta()`, con qué. Al dejar o soltar el objeto, la herramienta sigue en la mano |
| Dos dedos | si los dos caen sobre la herramienta: juntarlos la aprieta y separarlos la abre. En otro lugar, mueven la cámara |
| Aire caliente | `desvios: () => [{ id, x, y, z, radio, alto }]`. La mano va por la orilla y sigue al otro lado; lo que lleva sí puede entrar. `alRodear` avisa una vez |
| La mano que se ve | `kit/manos.js` con su catálogo `kit/datos/manos.json`: otro modelo u otro aspecto sin tocar piezas (`docs/manos.md`) |
| Costo | 0.04 ms por paso llevando con pinzas |

- **Ejemplo**: `interactivos/maitl/mesas/?mesa=agarres`. **Pruebas**: `probar-maitl-agarres.mjs` (lógica y mono) y `probar-maitl-mesas.mjs` (con dedos).
- **Cambió respecto a §3b**: la condición la contesta la página, también cuando el dato sale de Ollin; Maitl no conoce a Ollin.
- **No se hizo**: girar lo que se lleva sobre su eje vertical, y herramientas que cargan dos cosas.

**Cómo quedó la etapa 5 (24 dic, Maitl 1.7.0).** Una pieza sin `encajes` funciona como antes.

| De §3e y §9 | Cómo quedó |
|---|---|
| Tipos | `meter`, `posar`, `colgar`, `pinzar` y `enroscar`; todos se declaran en `encajes` de `tacto.json` |
| Tolerancia | `tol_mm`; en pantalla de toque crece 1.5 veces, sin pasar de `tol_max_mm` |
| Acomodo | solo al bajar y dentro de la tolerancia, poco a poco, como en un embudo. No jala de lejos ni brinca. Soltado desde arriba perdona lo mismo que bajado con la mano (24 dic) |
| Holgura | queda con el descuadre que traía, hasta `holgura_mm`. `alEncajar` lo dice en `descuadre_m` |
| Si no entra | sigue en la mano y `alNegar` da el motivo: `desalineado`, `chueco` u `ocupado`; una tapa apretada da `enroscado` |
| Rosca | `vueltas` y `paso_mm`. Se gira con el dedo sobre ella; sube y baja con su rosca. Apretada no se puede tomar |
| Costo | 0.03 ms por paso con cinco encajes |

- **Ejemplo**: `interactivos/maitl/mesas/?mesa=encajes`. **Pruebas**: `probar-maitl-encajes.mjs` (lógica y mono) y `probar-maitl-mesas.mjs` (con dedos).
- **Cambió respecto a §3e**: `chueco` solo existe en lo que entra de lado (un gancho). Lo que entra por arriba siempre baja derecho.
- **No se hizo**: `pinzar` no está en la mesa de ejemplo (usa el camino de `colgar` y tiene su prueba en node); lo encajado no se mueve si la página
  mueve lo que lo sostiene (para eso sigue `M.encajar` con `desde`); atorarse o forzar.

## 5. Orden de migración de las piezas

Criterio: primero lo que más se nota con menos riesgo, y las piezas que comparten código van juntas. A construye Maitl
y migra el microscopio; C migra sus piezas, una por commit, **borrando el arrastre viejo** (regla nueva de dueños:
ninguna pieza mueve un objeto del inventario con `position.copy`).

| # | Pieza | Por qué en ese lugar | Lo que estrena |
|---|---|---|---|
| 0 | microscopio (solo controles) | es el adelanto de enero y no necesita lo demás | fricción, muescas del revólver, topes |
| 1 | balanza | pocos objetos y el contraste de peso más claro (botella de 1 L contra moneda) | peso, apoyo, caja de muestras, franela |
| 2 | dinamómetro | los mismos tipos de objeto | encaje `colgar`, charola con huecos |
| 3 | mechero (con `quemador.js` y `cerillo.js`) | lo usan termómetro y separación | herramientas, calor, surtidor de cerillos, bote |
| 4 | separación de mezclas | la mesa más llena; necesita 1 y 3 | líquidos con masa de Ollin, pinzas, muchos encajes |
| 5 | termómetro | hereda el mechero | agarre `lapiz`, jarra, hielera |
| 6 | probeta | verter libre | huecos, protector como encaje |
| 7 | pH | cosas muy chicas y con pinzas de punta | `no_tocar`, tapa de rosca |
| 8 | microscopio (laminillas y accesorios) | cierra con holgura y cajón de laminillas. **23 dic: laminilla, gotero y papel ya se cargan (`microscopio-demo/objetos.js`)**; faltan holgura y surtidor | holgura, surtidor |
| 9 | clasifica y vacunas (2D) | no usan Maitl | solo material del sonido y regreso animado |

Una pieza migrada no se cierra hasta pasar las pruebas de §6 y la hoja de tacto firmada por Gato en el cel.

## 6. Cómo se prueba con el mono

**En node (`probar-maitl-nucleo.mjs`, sin semáforo).** El mono actual (60 000 gestos con números raros) corre sobre una
mesa común de ejemplo y, después de cada gesto, revisa:

- nada encimado ni flotando (`revisar()`), nada fuera de los límites, todo finito;
- **inventario conservado**: cada objeto declarado está en exactamente un lugar (mano, apoyo, encaje, sumidero o
  cayendo); ninguno sobra ni falta;
- **cero teletransportes**: ningún objeto se movió más de lo que su rapidez máxima permite en un paso, salvo rescate o
  reinicio anotados;
- avisos en pareja: `encaja`/`sale`, entrar/salir de zona, llegar/dejar un tope; nunca dos entradas seguidas;
- vibración dentro del límite (8 por segundo);
- determinismo: la misma semilla da la misma huella, de 1 en 1 paso y a 30 o 120 cuadros;
- costo de un paso bajo el tope.

Más las regresiones con número: el objeto de 1 kg tarda 180 ms ± 20 en llegar al 90 % y el de 10 g, 0; un control con
fricción 1 no avanza después de soltarlo; el revólver da un clic por objetivo a cualquier rapidez.

**En Chrome (`probar-mono.mjs`, con el semáforo).** Ya recorre todas las piezas con miles de dedos al azar. La página
expone por su gancho el `revisar()` de Maitl, y el mono suma los mismos invariantes de arriba a los que ya tiene (nada
truena, nada se traba, ningún NaN).

**Mono con intención** (nuevo, por pieza). El azar casi nunca completa una tarea. Este mono lee el `tacto.json` y prueba
que todo se puede hacer **solo con el dedo, a 360 × 640**:

- cada objeto se toma por cada agarre, se lleva a cada encaje que lo recibe, encaja, sale y regresa a su casa;
- cada control llega a sus dos topes y pasa por todas sus muescas;
- cada consumible llega a su sumidero;
- lo mismo con los «Controles alternativos».

Si algo declarado no se puede alcanzar, la suite lo nombra. Es la prueba de que los datos de la pieza están completos.

**Lo que el mono no puede probar es cómo se siente.** Para eso, una hoja de tacto por pieza con los puntos a–g, que
Gato firma en su cel. Los números de sensación (retrasos, fricciones, vibraciones) viven en datos para poder ajustarlos
ahí mismo sin tocar código.

## 7. Decisiones de Gato (19 dic)

1. **Vibración**: encendida por omisión; se apaga en Ajustes.
2. **Orden**: la etapa 1 son los arreglos 1 a 3 de la auditoría (§4) y se estrena en el microscopio.
3. **Fusionar seguido**: cada etapa que pasa sus pruebas se entrega con su `docs/pr-….md`.

Sin decisión todavía; se sigue con esto y se cambia si Gato dice otra cosa:

- **Tabla de peso** de §3a: los valores de la tabla; se afinan en el cel con la página de prueba.
- **Rodar**: solo donde enseña algo (el termómetro en la orilla); lo demás acostado se queda quieto.
- **Ayuda de encaje** en el cel: 1.5×.
- **Ponerse lentes y bata**: una silueta en la orilla de la pantalla.
- **`manos.js`**: pasa al kit cuando llegue la etapa 4, con A como dueño del archivo y C del estilo.

## 8. Lo que falta fuera de Maitl

- **Ollin**: daño por golpe (vidrio estrellado por rapidez de contacto) y derrame por sacudida. Hoy no se simulan.
- **Caquiztli**: sonido por par de materiales y rapidez (hoy hay una acción por objeto), y pasar probeta, pH, clasifica
  y vacunas del sonido viejo.
- **Modelos**: varias mesas necesitan objetos nuevos (franela, bote, caja de vidrio roto, charolas, jarra, hielera).
  Es trabajo de arte, no de motor.

## 9. Plan de las etapas 3, 4 y 5 (24 dic, encargo de Gato: terminar Maitl antes del 17 de enero)

Parte de lo que pide C para la balanza y el mechero (`docs/plan-mano-maitl.md`, rama `piezas/quimica-completa`). Una etapa a la
vez, cada una con su versión, sus pruebas en node, un ejemplo en `interactivos/maitl/` y su parte en `receta-conectar-pieza.md`.

| # | Etapa | Qué trae | Qué desbloquea |
|---|---|---|---|
| 1.5.0 | **3 · Huecos y objetos acostados** | formas compuestas, cajas giradas y huecos; lo que está dentro de un vaso viaja con él; lo que no se para solo queda acostado; lo mal apoyado resbala y cae; lo que sale de la mesa regresa a su lugar | balanza completa (crisol con muestra), dinamómetro (charola), probeta y pH (vasos y frascos); en el mechero, papel, gradilla y tubo sobre la mesa |
| 1.6.0 | **4 · Agarres, herramientas y `kit/manos.js`** | por dónde se toma cada cosa y con qué postura; tomar con pinzas; condición por agarre («caliente, solo con pinzas»); la mano rodea el aire caliente; la mano se cambia sin tocar las piezas | mechero: combustión y tubo; balanza: crisol caliente; pH: pinzas de punta. F puede probar su mano de personaje |
| 1.7.0 | **5 · Encajes** | meter, posar, colgar, pinzar y enroscar, con tolerancia en mm y grados y aviso de por qué no entra | mechero: tubo en la gradilla; dinamómetro: argolla en el gancho; separación; laminilla del microscopio con holgura |

**Orden.** El de la numeración: una herramienta lleva cosas con hueco, y un encaje necesita saber qué postura trae la mano. C puede
empezar la balanza ya; con la 1.5.0 no le falta nada, salvo el crisol caliente.

**Reglas de Gato (24 dic), para las tres:**

- Lo que se suelta se queda donde cae. Si sale de la mesa, regresa a su lugar, con aviso.
- Un dedo mueve el objeto; dos mueven la cámara sin soltarlo. Excepción: un gesto que use dos dedos, como apretar pinzas, se queda con
  ellos solo mientras los dos dedos hayan caído sobre la herramienta.
- La mano rodea la columna de aire caliente: se desvía por la orilla y sigue, no se queda detenida.
- `kit/manos.js` acepta otro modelo y otro aspecto como dato; ninguna pieza se edita para cambiarlos.

Esto responde las dos preguntas de C a Gato: la muestra soltada fuera del platillo se queda donde cae, y con algo en la mano dos dedos sí
mueven la cámara. A la tercera: las etapas 4 y 5 las construye A, y `manos.js` pasa al kit en la 4.

**Riesgos y cómo se cuidan**

| Riesgo | Cuidado |
|---|---|
| Romper el microscopio, que ya carga laminilla, gotero y papel | lo nuevo se declara; sin declararlo todo queda igual. Sus suites corren al cerrar cada etapa |
| Que un objeto quede encimado, flotando o perdido con tantas formas | el mono del núcleo revisa todo después de cada gesto, con huecos, acostados y caídas de la mesa |
| El costo en el cel | tope de 0.1 ms por paso con 40 sólidos, medido en la prueba |
| Mover `manos.js` mientras C lo usa en tres piezas | la ruta vieja sigue sirviendo y apunta al kit; C cambia su importación cuando quiera |
| Dos dedos: ¿pinzas o cámara? | decide dónde cayeron los dedos, no cuánto se mueven; se prueba con dedos simulados a 360, 390 y 412 px |
| Que se sienta mal aunque las pruebas pasen | ninguna prueba dice cómo se siente: Gato firma la hoja de tacto en su cel |

**Fuera de este plan:** mesa común con surtidores y botes (etapa 6), rodar (solo el termómetro lo pide), objetos flexibles (manguera) y
`raspar` del cerillo, que es un gesto con velocidad y se queda en `cerillo.js`.
