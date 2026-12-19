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
Por omisión: Tizapán, CDMX, ≈ 2300 m → 92.4 °C. `D.valor()` da `{ id, nombre, altitud_m, presion_kPa, ebullicion_C,
temperatura_C, origen }`. Sin el selector, el mundo usa el lugar de `calibracion.json` (el mismo Tizapán).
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
4. El agua **no** hierve a 100 °C en todos lados: sale de la presión del lugar (92.4 °C a 2300 m). Lee `ebullicion_C`.
5. Si sale `ollin_falla`, un objeto quedó aislado (`en_cuarentena`): muestra el aviso y pasa `M.reporte()` a A.

## Lo que todavía no hay

Hollín, daño por temperatura, hervor violento, hielo (el gas, el gas suelto y la llamarada ya están: térmico 1.2.0 y 1.3.0); el inspector `?ollin=1`,
`balanceTexto`, `kit/grafica.js` y `kit/fenomenos.js`. Materiales sin dato (no se arman): porcelana, tela de asbesto,
latón, nicromo, acero inoxidable. Azúcar: se puede disolver «en la tabla», pero no ponerse (falta su calor específico).
