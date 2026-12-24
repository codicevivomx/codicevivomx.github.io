# Ollin · módulo de óptica: microscopio y estereoscopio (diseño corto, 21 dic 2026)

Carril D. Módulo `optica` 1.1.0 en `plantilla/interactivos/kit/ollin/optica.js`, con su tabla `datos/optica.json`.
Contesta qué se ve por el ocular: **aumento, apertura, resolución, profundidad de campo, enfoque, luz según el iris y
aceite de inmersión**. Ninguna pieza lo usa todavía: cómo se conectará está en [ollin-piezas.md](ollin-piezas.md).

**Decisión del 21 dic 2026 (encargo D, aprobada por el coordinador):** el microscopio y el estereoscopio **sí** pasan
a Ollin, con cuentas de apertura. Corrige lo que decía [motor.md](motor.md) §8.5 («se quedan como están»). El esbozo de
lentes delgadas de §8.5 (prisma, banca óptica) sigue pendiente y es otra cosa: aquí no se trazan rayos.

No toca el núcleo ni el térmico. La API 1.0 y la huella del térmico (`25d8ee2e2cbb0857`) quedan igual.

## 1. Qué pregunta contesta

| Pregunta del alumno | Lo que responde el módulo |
|---|---|
| ¿Por qué con más aumento veo menos campo, y de 10× a 40× más oscuro? Manda apertura ÷ aumento: 4×/0.10 y 10×/0.25 dan la misma luz (corrección del 22 dic 2026, hallazgo 5 de E) | `campo_mm`, `luz` |
| ¿Por qué con 40× el foco es tan delicado y con 4× no? | `profundidad_campo_um`, `en_foco` |
| ¿Para qué sirve el iris? | `apertura_condensador`, `resolucion_um`, `luz`, `iris_sobre_objetivo` |
| ¿Por qué el 100× lleva aceite? | `apertura` con y sin aceite, `medio` |
| ¿Por qué se sube la platina con cuidado? | `distancia_libre_um`, evento `toca_laminilla` |
| ¿Por qué el estereoscopio no ve células? | su `resolucion_um` (micras) contra su `profundidad_campo_um` (décimas de mm) |

## 2. Fórmulas y fuentes

Fuentes abiertas el 21 dic 2026 (respondieron y se leyó la fórmula o la tabla):

- **[MU-NA]** Nikon MicroscopyU, «Numerical Aperture».
- **[MU-R]** MicroscopyU, «Resolution».
- **[MU-P]** MicroscopyU, «Depth of Field and Depth of Focus».
- **[MU-B]** MicroscopyU, «Image Brightness».
- **[MU-C]** MicroscopyU, «Field of View».
- **[MU-U]** MicroscopyU, «Useful Magnification Range».
- **[MU-W]** MicroscopyU, «Working Distance and Parfocal Length».
- **[O3]** OpenStax, *University Physics Volume 3*: tabla 1.1 (índices), §2.8 (microscopio), §4.5 (resolución).
- **[CP]** OpenStax, *College Physics 2e*, §26.4 (apertura y aceite).
- **[EV-K]** Evident (antes Olympus), «Köhler Illumination» (Abramowitz y Davidson). Mismo texto en el primer de
  Molecular Expressions (Florida State University).
- **[LE-K]** Leica Microsystems, «Koehler Illumination: A Brief History and a Practical Set Up in Five Easy Steps» (2017).
- **[ME-C]** Molecular Expressions Microscopy Primer (FSU con Olympus America), «Substage Condensers». Mismo texto en Evident.
- **[ME-I]** Molecular Expressions Microscopy Primer, «Immersion Media». Mismo texto en Evident.

Las páginas de FSU y de Evident son el mismo artículo (mismos autores): cuentan como **una** fuente, no dos. ZEISS
Campus ya no existe (redirige a un índice general) y no se citó.

| Qué | Fórmula | Fuente |
|---|---|---|
| Aumento total | M = M objetivo × M ocular | [O3] §2.8, ec. 2.34 |
| Campo visto | número de campo ÷ M objetivo | [MU-C] |
| Apertura numérica | NA = n sen α → nunca pasa de n, el índice del medio entre la laminilla y la lente | [MU-NA]; [O3] §4.5; [CP] ec. 26.23 |
| En seco | n del aire = 1.000293: la apertura no pasa de ≈ 1.0 (en la práctica 0.95) | [O3] t. 1.1; [MU-NA] |
| Con aceite | n = 1.515: ya caben aperturas de 1.25 | [MU-P] (1.515); [MU-NA] y [CP] redondean a 1.51 |
| Resolución, condensador más cerrado que el objetivo | d = 1.22 λ ÷ (NA objetivo + NA condensador) | [MU-R] |
| Resolución, condensador igual o más abierto | d = 0.61 λ ÷ NA objetivo: abrirlo de más no mejora | [MU-R]; [O3] ec. 4.5 con NA. El corte lo fijó el coordinador (21 dic) |
| Longitud de onda | λ = 0.55 µm (verde, centro del visible) | [MU-R] |
| Profundidad de campo | λ n ÷ NA² + n e ÷ (M objetivo × NA); e = lo más chico que distingue el detector | [MU-P] |
| Luz transmitida | 10⁴ × (NA ÷ M objetivo)² | [MU-B] |
| Aumento útil | hasta 1000 × NA; más es «aumento vacío» | [MU-U] |
| Enfoque | desenfoque = platina − foco; en foco si no pasa de media profundidad de campo | definición propia sobre [MU-P] |
| Distancia libre | distancia de trabajo − desenfoque; en 0 el objetivo toca la laminilla | definición de distancia de trabajo: [MU-W] |

Las dos fórmulas de resolución dan lo mismo cuando el condensador iguala al objetivo: no hay salto (la suite lo prueba).

### Lo que se armó sin fuente directa: «verificar»

| Qué | Cómo quedó | Por qué «verificar» |
|---|---|---|
| El iris abre la apertura del condensador en proporción | NA condensador = iris × apertura del condensador | supuesto; depende del iris de cada modelo |
| El condensador en seco no pasa de ≈ 1.0 y su 1.25 solo cuenta con aceite debajo de la laminilla | NA condensador ≤ n (aire, o aceite con `aceite_condensador`) | **resuelto, [ME-C]:** sin aceite la apertura del sistema queda en 1.0; 0.95 es lo más que da un condensador en seco; para pasar hace falta aceite «entre la lente superior del condensador y la cara de abajo del portaobjetos». El módulo corta en 1.000293 (el índice del aire), no en 0.95 |
| Luz con el iris cerrado | la apertura que ilumina es la menor de condensador y objetivo | [MU-B] da la fórmula con el condensador igualado; el recorte es extensión propia |
| Luz del estereoscopio (incidente) | la misma (NA ÷ M)² con la apertura del objetivo | [MU-B] es para luz transmitida |
| Regla del iris y contraste | no se calcula; se entrega `iris_sobre_objetivo` | **resuelto en parte, [EV-K] y [LE-K]:** no hay un número único. [EV-K] da un ejemplo con el condensador a «aproximadamente 70 %» de la apertura del objetivo y, en general, que el iris deje ver «60 a 90 %» del disco de luz. **El «70–80 %» no aparece en lo que se abrió: no se presenta como dato.** Cualitativo y con fuente: abierto de más hay resplandor y se pierde contraste; cerrado de más se pierde resolución; el brillo no se regula con el iris |
| Cuánto gana la profundidad al cerrar el iris | no se calcula | [MU-P] dice «hasta un factor de 2», sin fórmula |
| 100× sin aceite | apertura en el límite del aire y aviso en `no_se_simula` | **resuelto en parte, [ME-I]:** un objetivo en seco no pasa de 0.95; los rayos que no entran se reflejan dentro del vidrio y «tienden a degradar la resolución». La página **no** da ángulo crítico, pérdida de luz ni aberración esférica en aire: eso no se presenta como dato y la página de prueba ya no lo dibuja |
| Distancias de trabajo de acromáticos escolares | las da la ficha de cada pieza | [MU-W] solo tabula Plan Apo y Plan Fluor |
| Aperturas del estereoscopio | las da la ficha de cada pieza | la página de Nikon sobre estereoscopía se leyó solo en resumen; Olympus no abrió |

## 3. Datos

`datos/optica.json` solo tiene constantes: λ, la escala de luz y los dos índices, cada uno con su fuente. **No hay
valores por omisión del instrumento:** objetivos, ocular, condensador, foco y gota los declara la pieza; si falta uno,
la mesa no se arma y el error lo nombra. El bloque `referencia` del JSON es informativo (aperturas de la tabla 1 de
[MU-NA]: 4×/0.10, 10×/0.25, 40×/0.65, 100× aceite/1.25).

## 4. Para quien hace piezas

```js
import { optica } from "../kit/ollin/optica.js";
const M = crearMundo({ modulos: [optica], calibracion, semilla: 1 });
M.optico("micro", {                              // se declara completo en la primera llamada, antes del primer paso
  ocular: { aumento: 10, campo_mm: 18 },
  objetivos: [{ aumento: 4, apertura: 0.10, distancia_trabajo_mm: 4 },            // distancias: las de la ficha del modelo
              { aumento: 100, apertura: 1.25, distancia_trabajo_mm: 0.2, inmersion: true }],
  condensador: { apertura: 1.25 },               // sin condensador = luz incidente (estereoscopio)
  foco_um: 20000,                                // altura de la platina en la que la muestra queda en foco
  detector_um: 0,                                // 0 = solo el término de onda de la profundidad
  gota_um: 1000,                                 // alto de la gota de aceite (obligatorio si hay objetivo de inmersión)
});
// lo que hace la mano (lo que no se da, se queda como estaba)
M.optico("micro", { objetivo: 1, platina_um: 20000, iris: 0.7, lampara: 1, aceite: true, aceite_condensador: false });
M.optico("micro", { limpiar: true });            // quita la mancha de aceite de un objetivo seco
```

La mesa empieza con el primer objetivo, la platina abajo (0), el iris abierto y la lámpara apagada. No avanza con el
tiempo: cada cambio se ve en el siguiente paso.

**Revólver (1.1.0).** Si la platina está más arriba de lo que admite el objetivo que se pide (foco + su distancia de
trabajo), el objetivo pega de lado y **no entra**: se queda el anterior, la platina no se mueve y sale `no_entra`. Si
la misma llamada trae `objetivo` y `platina_um`, cuenta la platina nueva. Después de pedir un objetivo, la pieza lee
`M.ver(id).objetivo` para saber cuál quedó.

**Aceite (1.1.0).** `aceite: true` solo cuenta (`medio: "aceite"`, apertura completa) cuando la gota toca el objetivo
de inmersión: distancia libre menor que `gota_um`.

`M.ver(id)`: `objetivo`, `aumento_objetivo`, `aumento_total`, `campo_mm`, `medio` («aire» o «aceite»),
`apertura_nominal`, `apertura`, `apertura_condensador`, `resolucion_um`, `profundidad_campo_um`, `aumento_vacio`,
`platina_um`, `desenfoque_um`, `desenfoque_en_profundidades`, `en_foco`, `distancia_libre_um`, `choca`, `iris`,
`lampara`, `luz`, `iris_sobre_objetivo`, `aceite`, `aceite_condensador`, `manchado`, `no_se_simula`.
Sin condensador, `apertura_condensador` e `iris_sobre_objetivo` son `null`.

Para el Guíame, `M.estado()`: `<id>_objetivo`, `<id>_aumento_total`, `<id>_apertura`, `<id>_resolucion_um`,
`<id>_en_foco`, `<id>_luz`, `<id>_choca`, `<id>_manchado`.
Eventos: `toca_laminilla` (pide atención; dato: el aumento del objetivo), `no_entra` (pide atención; dato: el aumento
del objetivo que no entró) y `se_mancha`.

Cómo dibujarlo: el desenfoque de la imagen sale de `desenfoque_en_profundidades` (1 = borde de lo nítido); el brillo,
de `luz`; el detalle más fino que debe distinguirse, de `resolucion_um`. Eso es de la pieza, no del motor.

Página de prueba: `plantilla/interactivos/ollin/optica.html`.

## 5. Cuentas hechas aparte (lo que comprueba `probar-ollin-optica.mjs`)

Instrumento de prueba: ocular 10× con número de campo 18; objetivos 4×/0.10, 10×/0.25, 40×/0.65 y 100×/1.25 de aceite
(aperturas de [MU-NA]); condensador 1.25. Distancias de trabajo, foco y gota son de prueba, de ningún modelo.

- **Aumento y campo:** 4× → 40 aumentos, 18 ÷ 4 = **4.5 mm**; 40× → 400, 18 ÷ 40 = **0.45 mm**.
- **Resolución a 40×**, iris abierto (condensador en seco = 1.000293 ≥ 0.65): 0.61 × 0.55 ÷ 0.65 = **0.516154 µm**.
  Iris a 0.4 (condensador 0.5): 1.22 × 0.55 ÷ (0.65 + 0.5) = **0.583478 µm**. Cerrado del todo: 0.671 ÷ 0.65 = **1.032 µm**.
- **100× sin aceite:** apertura 1.000293 → 0.3355 ÷ 1.000293 = **0.335402 µm**.
  **Con aceite arriba** (1.25) y condensador seco: 0.671 ÷ (1.25 + 1.000293) = **0.298183 µm**.
  **Con aceite también en el condensador** (1.25 = 1.25): 0.3355 ÷ 1.25 = **0.2684 µm**.
- **Profundidad de campo:** 40×: 0.55 × 1.000293 ÷ 0.65² = **1.302157 µm**; 100× con aceite: 0.55 × 1.515 ÷ 1.25² =
  **0.53328 µm**; 4×: 0.55 × 1.000293 ÷ 0.01 = **55.02 µm** (la tabla de [MU-P] da 55.5). Con `detector_um` = 7 a 40×:
  + 1.000293 × 7 ÷ (40 × 0.65) = 0.26931 → **1.571466 µm**.
- **Enfoque a 40×:** media profundidad = 0.651 µm → 0.6 µm de desenfoque sigue en foco; 0.7 µm ya no (1.075).
- **Choque:** 40× con 0.6 mm de trabajo y foco en 20 000 µm → la platina no pasa de **20 600 µm**.
- **Luz** (tabla 1 de [MU-B]): 10×/0.25 → 10⁴ × (0.25 ÷ 10)² = **6.25**; 40×/0.65 → **2.64**. Con el iris a 0.4 a 40×:
  10⁴ × (0.5 ÷ 40)² = **1.5625**. 100×: **1.0006** sin aceite y **1.5625** con aceite arriba y abajo.
- **Aumento vacío:** 400 aumentos con apertura 0.65 son útiles (tope 1000 × 0.65 = 650); con ocular de 20× son 800: vacío. 1000 aumentos con 1.25 son útiles.
- **Estereoscopio** (ocular 10× con campo 20; 2×/0.03 y 4×/0.06 de prueba): 20 aumentos y campo de **10 mm** (lo que
  dice `estereoscopio.json`); a 4×: resolución 0.61 × 0.55 ÷ 0.06 = **5.592 µm**, profundidad 0.55 × 1.000293 ÷ 0.0036 =
  **152.8 µm**, luz 10⁴ × (0.06 ÷ 4)² = **2.25**.

**Además:** objetivo seco que entra a la gota → `se_mancha` (una vez) y se quita con `limpiar`; errores con el nombre
del dato; guardar y cargar; misma huella en dos corridas.

## 6. Límites declarados (van en `optica.limites`)

- Cuentas de libro con la apertura: sin aberraciones, lentes sucias ni cubreobjetos de otro grosor.
- Un objetivo de inmersión sin aceite se queda en la apertura del aire; los reflejos internos que degradan más la
  imagen ([ME-I]) no se simulan, y cuánto emborrona u oscurece no tiene fuente.
- Iris lineal; luz (NA ÷ M)² también fuera de donde [MU-B] la da; contraste y ganancia de profundidad por el iris sin
  calcular (tabla de «verificar», §2).
- Objetivos parfocales: un solo plano de foco para todos.
- La mancha de aceite es solo una bandera.
- Una sola longitud de onda (550 nm).

## 7. Decisiones que tomé

1. **Sin trazado de rayos ni lentes delgadas.** [O3] §2.8 da el aumento con lentes delgadas, pero motor.md §19 ya dice
   que no valen para objetivos de microscopio: las cuentas van con la apertura, como en las fichas de los fabricantes.
2. **El módulo no tiene pasos** (`paso()` vacío): nada de esto depende del tiempo. La inercia del enfoque o el
   parpadeo de la lámpara, si se quieren, son dibujo de la pieza.
3. **Resolución con [MU-R] y 0.61, no con λ ÷ 2NA.** La tabla de resolución de Nikon usa λ ÷ 2NA (Abbe), que da 18 %
   menos; se eligió la de Rayleigh porque es también la de [O3] ec. 4.5. Por eso no se compara contra esa tabla.
4. **Índice del aceite 1.515** ([MU-P]) y no 1.51: es el valor con más cifras de lo que se abrió.
5. **Término geométrico de la profundidad apagado si `detector_um` = 0.** Para el ojo no hay un «e» con fuente; la
   pieza puede darlo si usa cámara.
6. **Estereoscopio de pasos, sin zoom continuo:** se declara con una lista de objetivos (2× y 4× en la prueba). El zoom
   pediría la apertura en función del aumento, que no tiene dato.
7. **`gota_um` de la pieza, sin valor por omisión;** no hay tamaño de la mancha ni cuánto emborrona.
8. **El objetivo solo choca hacia arriba:** no hay tope inferior de la platina ni carrera del macro: son del modelo 3D.
9. **Valores iniciales** (primer objetivo, platina en 0, iris abierto, lámpara apagada) son convención, no dato.
10. **No se calcula el contraste.** Se entrega `iris_sobre_objetivo`. Las fuentes ([EV-K], [LE-K]) lo describen con
    palabras, sin fórmula: la pieza puede decirlo en texto, no dibujarlo como medida.
11. **El corte del condensador en seco es 1.000293, no 0.95** (21 dic 2026). [ME-C] da los dos números: 1.0 como límite
    del sistema y 0.95 como lo que se logra en la práctica. Se dejó el del coordinador (≈ 1.0), que es el límite físico.
12. **La página de prueba ya no emborrona de más** el 100× sin aceite ni el objetivo manchado: ese desenfoque no tenía
    fuente.
