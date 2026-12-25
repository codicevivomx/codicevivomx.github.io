# Ollin para quien hace piezas (versión 1.0 del motor, 16 dic)

Guía corta de lo que **ya existe** en `plantilla/interactivos/kit/ollin/`. El diseño completo está en
[motor.md](motor.md); su §16 es la idea en una página y su §19 dice qué se construyó. Dueño: carril A.
Hoy ninguna pieza usa el motor: esta guía es para cuando C migre el mechero y la separación (fases 2 y 3).

## Tu primera mesa

```js
import { crearMundo } from "../kit/ollin/nucleo.js";
import { termico } from "../kit/ollin/termico.js";
import calibracion from "../kit/ollin/datos/calibracion.json" with { type: "json" };

const M = crearMundo({ modulos: [termico], calibracion, semilla: 1 });
// 1. Todo lo que habrá en la mesa se declara ANTES del primer paso
M.objeto("vaso", { material: "borosilicato", masa_g: 98, area_aire_cm2: 150,
                   capacidad_mL: 250, area_mojada_cm2: 80, area_superficie_cm2: 30 });
M.objeto("tela", { material: "hierro", masa_g: 40, area_aire_cm2: 200 });
M.flama("mechero", { boca_m: [0, 0.14, 0] });
// 2. Lo que hace la mano (antes o después de empezar)
M.poner("vaso", { agua_g: 100, temperatura_C: 22 });
M.mover("vaso", [0, 0.20, 0]);
M.contacto("tela", "vaso", { area_cm2: 30, tipo: "apoyado" });
M.flama("mechero", { llave_grados: 90, collarin_grados: 45, encendida: true });
M.cuando("hierve", "vaso", () => sonido("hervor"));
// 3. Cada cuadro: avanza el mundo y dibuja lo que hay
function cuadro(ms) { M.cuadro(ms); pintar(M.ver("vaso")); }
```

## Lo que hace la mano

| Acción | Qué hace |
|---|---|
| `M.objeto(id, props)` | declara un cuerpo. `material`, `masa_g`, `area_aire_cm2`; si es recipiente: `capacidad_mL`, `area_mojada_cm2` (obligatoria) y `area_superficie_cm2`; opcionales `temperatura_C`, `emisividad`, `h_aire_W_m2K` |
| `M.poner(id, { agua_g, etanol_g, disuelto_g: { sal }, solido_g: { sal, arena }, temperatura_C })` | agrega al recipiente; sale del estante |
| `M.verter(de, a, { masa_g })` | líquido y lo disuelto, en proporción; la energía viaja con la masa |
| `M.derramar(id, { masa_g })` | lo mismo, pero sale de la mesa (un brinco, un derrame): va al ambiente con su calor, asentado como «derramar» |
| `M.contacto(a, b, { area_cm2, tipo })` o `{ conductancia_W_K }` · `M.soltar(a, b)` | se tocan · ya no |
| `M.mover(id, [x, y, z])` · `M.mover(id, null)` | dónde está (m) · fuera de la mesa |
| `M.flama(id, { llave_grados, collarin_grados, encendida, boca_m })` | lo que no se da, se queda como estaba |
| `M.fuente(id, { potencia_W, al_contenido })` | parrilla: watts directos |
| `M.ambiente({ altitud_m o presion_kPa, temperatura_C, humedad, corriente })` | dónde está el laboratorio |
| `M.agitar(id, 0 a 1)` | disuelve más rápido |
| `M.mano([x, y, z] o null, { sostiene: id })` | dónde está la mano del alumno (para el peligro) |

Una acción con datos malos lanza el error **al llamarla**, con el nombre del dato. Antes del primer paso, el error sale al armar.

## Lo que se lee

| Quiero… | Uso |
|---|---|
| dibujar un objeto | `M.ver("vaso")` → `temperatura_C`, `temperatura_liquido_C`, `liquido_g`, `liquido_mL`, `agua_g`, `hierve`, `ebullicion_C`, `evapora_g_s`, `disuelto_g.sal`, `solido_g.sal`, `cristales_g`, `seco`, `saturado`, `casi_seco`, `caliente`, `calor_de_flama_W`, `cercania_flama`, `no_se_simula`, `en_cuarentena` |
| la flama | `M.ver("mechero")` → `tipo_de_flama` (apagada, amarilla, azul, calada), `color`, `potencia_W`, `encendida`, `zona_caliente_C` |
| el lugar | `M.ver("ambiente")` → `temperatura_C`, `presion_kPa`, `humedad`, `ebullicion_agua_C` |
| una condición del Guíame | `M.estado()` → `vaso_temperatura`, `vaso_hierve`, `vaso_liquido_g`, `vaso_agua_mL`, `vaso_cristales_g`, `vaso_seco`, `vaso_caliente`, `mechero_tipo_de_flama`, `mano_temperatura`, `mano_peligro`, `ambiente_ebullicion`, `__t` |
| enterarme de algo | `M.cuando(evento, id, fn)`: `hierve`, `deja_de_hervir`, `se_seca`, `casi_seco`, `cristaliza`, `se_satura`, `caliente`, `se_enfria`, `se_enciende`, `se_apaga`, `peligro_aviso`, `peligro_rojo`, `peligro_pasa`, `ollin_falla` |
| la balanza | `M.masa_g("vaso")` |
| por qué pasó | `M.marcar("inicio")` … `M.balance("vaso", { desde: "inicio" })` (quién le dio qué; SI) |
| una gráfica | `M.seguir("vaso_temperatura", { cada_s: 1 })` y `M.historial("vaso_temperatura")` |
| el tiempo | `M.t_s` · `M.adelantar(segundos)` (acelera hasta ahí; se frena si un evento pide atención) · `M.pausar()` |
| guardar y volver | `M.guardar()` → texto · `M.cargar(texto)` (misma mesa y misma versión) |

`M.ver(id)` y `M.estado()` regresan **siempre el mismo objeto**, actualizado: copia lo que quieras conservar.

## El lugar del laboratorio

```js
import { crearDonde } from "../kit/ollin/donde.js";          // y <link rel="stylesheet" href="../kit/ollin/donde.css">
const D = crearDonde(caja, { alCambiar: (a) => M.ambiente({ altitud_m: a.altitud_m, temperatura_C: a.temperatura_C }) });
```

Pinta «¿Dónde estás?» con 77 lugares (alcaldías de la CDMX, capitales y ciudades), «Otra altitud…», la temperatura
del salón y «Usar mi ubicación» (opcional; solo la altitud, calculada en el aparato, sin guardar ni enviar).
Por omisión: Ciudad de México, 2240 m → 92.6 °C. `D.valor()` da `{ id, nombre, altitud_m, presion_kPa, ebullicion_C,
temperatura_C, origen }`. Sin el selector, el mundo usa el lugar de `calibracion.json` (también la Ciudad de México).
Ejemplo completo: `plantilla/interactivos/ollin/`.

## Peligro para la mano

Dile a Ollin dónde está la mano (`M.mano([x, y, z], { sostiene: id })`) y lee `M.ver("mano").nivel`
(`ninguno`, `aviso` desde 44 °C, `rojo` desde 49 °C) o escucha `peligro_aviso`, `peligro_rojo` y `peligro_pasa`.
Para preguntar antes de tocar: `M.peligroEn("capsula")`. Todo el detalle: [ollin-peligro.md](ollin-peligro.md).

## Reglas

1. Tu página solo escribe lo que hace la mano. Nada de `temperatura +=` ni cronómetros de «a los 6 s hierve».
2. Las unidades van en el nombre (`_g`, `_C`, `_cm2`, `_mL`, `_W`, `_m`).
3. No hay valores por omisión para la física. Si falta un dato, la mesa no se arma y el error lo nombra
   («falta un dato: porcelana.calor_especifico»). No pongas un número creíble: pídelo a A en tu archivo de carril.
4. El agua **no** hierve a 100 °C en todos lados: sale de la presión del lugar (92.6 °C a 2240 m). Lee `ebullicion_C`.
5. Si sale `ollin_falla`, un objeto quedó aislado (`en_cuarentena`): muestra el aviso y pasa `M.reporte()` a A.

## Fuerzas y óptica (21 dic 2026): cómo se conectarán

> El plan concreto para la balanza y el microscopio, con lo que hay que decidir antes, está en
> [ollin-plan-balanza-microscopio.md](ollin-plan-balanza-microscopio.md) (22 dic 2026).

Hay dos módulos más, del carril D: `mecanica.js` (balanza, dinamómetro, prensa de jeringas) y `optica.js`
(microscopio y estereoscopio). **Ninguna pieza está conectada**: balanza, dinamómetro, prensa, microscopio y
estereoscopio siguen con su código propio. Esto es el plan para su dueño (C), no algo hecho. La API de cada uno, con
ejemplo, está en [ollin-fuerzas.md](ollin-fuerzas.md) §4 y [ollin-optica.md](ollin-optica.md) §4; se prueban a mano en
`plantilla/interactivos/ollin/fuerzas.html` y `optica.html`.

Lo mismo para las cinco, en este orden:

1. **Mesa:** `crearMundo({ modulos: [mecanica] | [optica], calibracion, semilla })` y declarar el instrumento antes del
   primer paso. Los datos salen de la ficha de la pieza (`datos-instrumentos/<pieza>.json`), nunca de un número puesto
   en el código: si falta uno, la mesa no se arma y el error lo nombra.
2. **Mano:** cada gesto que hoy cambia una variable de la pieza pasa a ser una llamada a la acción.
3. **Dibujo:** en cada cuadro, `M.cuadro(ms)` y pintar con `M.ver(id)`. Se borran de la pieza las cuentas, los
   cronómetros y las animaciones «de mentira» (el fiel que oscila con un seno, el desenfoque calculado aparte).
4. **Guíame:** las condiciones leen `M.estado()` (`balanza_en_cero`, `dina_lectura_N`, `micro_en_foco`…).
5. **Sonido y avisos:** `M.cuando("tope" | "se_aquieta" | "toca_laminilla" | "se_mancha", id, …)`.
6. **Prueba:** la suite de la pieza compara lo que se ve con `M.ver`; los números ya están probados en
   `probar-ollin-fuerzas.mjs` y `probar-ollin-optica.mjs`.

| Pieza | Se declara con | La mano | Se dibuja con | Falta antes de conectar |
|---|---|---|---|---|
| Balanza | `M.balanza("balanza", {})` | `carga_g` (lo que hay en el platillo), `pesas_g` (suma de los tres jinetes), `cero_g` (perilla) | `angulo_grados` → el fiel y el brazo; `en_cero`, `quieto`, `tope` | calibrar sensibilidad, inercia y freno contra la balanza real (MEC2); el brazo del platillo |
| Dinamómetro | `M.dinamometro("dina", {})` | `colgado_g`, `jalon_N` (la mano), `empuje_N` (dentro del agua), `cero_mm` | `alargamiento_mm` → resorte e indicador; `lectura_N` | medir el resorte (mm por newton) y el freno (MEC1) |
| Prensa | `M.prensa("prensa", { d_chica_mm, d_grande_mm, capacidad_chica_mL, capacidad_grande_mL, agua_mL })` | `chica_mL` (el émbolo que empuja la mano), `carga_g` | `embolo_chico_mm`, `embolo_grande_mm`, `presion_kPa`, `fuerza_dedo_N` | cambiar de jeringa es otra mesa (se declara de nuevo); fricción del émbolo sin dato |
| Microscopio | `M.optico("micro", { ocular, objetivos, condensador, foco_um, detector_um, gota_um })` | `objetivo` (revólver), `platina_um` (macro y micro suman al mismo número), `iris`, `lampara`, `aceite`, `aceite_condensador`, `limpiar` | `desenfoque_en_profundidades` → desenfoque; `luz` → brillo; `campo_mm` → escala de la muestra; `resolucion_um` → detalle | escribir en la ficha las aperturas y distancias de trabajo del modelo real («verificar»); decidir dónde está `foco_um` en la carrera del modelo 3D |
| Estereoscopio | `M.optico("estereo", { ocular, objetivos, foco_um, detector_um })` (sin condensador) | `objetivo` (2× o 4×), `platina_um` (aquí es la altura del cabezal, con signo: subir el cabezal = bajar la platina), `lampara` | igual | aperturas del modelo real («verificar»): hoy `estereoscopio.json` no las trae |

**Enlaces entre módulos que no se hicieron** (se escriben aquí para quien los haga):

- **Balanza ← libro de masa.** Hoy `carga_g` la da la página. Cuando la balanza comparta mesa con el térmico (pesar la
  cápsula con sal), la página hará en cada cuadro `M.balanza("balanza", { carga_g: M.masa_g("capsula") })`
  (`M.masa_g` ya existe en el térmico). No hace falta tocar el núcleo. Si
  algún día se quiere sin página de por medio, es un cambio de interfaz del módulo: avisar a A.
- **Dinamómetro ← empuje.** `empuje_N` lo da la página (ρ g V de la ficha) hasta que exista `fluidos.js` con
  Arquímedes; entonces la prensa se muda allá sin cambiar de nombres.
- **Microscopio ← muestra.** El motor no sabe qué hay en la laminilla: la pieza decide qué dibujar con `resolucion_um`
  y `campo_mm`. El aviso «célula encontrada» que B pidió a C se puede armar con `micro_en_foco` y `micro_objetivo`.
- **Mecánica y óptica juntas con el térmico:** ya conviven en una mesa sin cambiar la huella del térmico (probado).

## Lo que todavía no hay

Hollín, daño por temperatura, hervor violento (el hielo ya está: térmico 1.7.0; el gas, el gas suelto y la llamarada ya están: térmico 1.2.0 y 1.3.0); el inspector `?ollin=1`,
`balanceTexto`, `kit/grafica.js` y `kit/fenomenos.js`. Materiales sin dato (no se arman): porcelana, tela de asbesto,
latón, nicromo, acero inoxidable. Azúcar: se puede disolver «en la tabla», pero no ponerse (falta su calor específico).
