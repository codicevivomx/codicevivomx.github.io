# Ollin · fluidos: cuánta agua mueve un objeto

Carril D, 24 dic 2026. Módulo `fluidos` 1.0.0 en `plantilla/interactivos/kit/ollin/fluidos.js`. Lo pidió E para la probeta. Prueba: `probar-ollin-fluidos.mjs`.

```js
import { crearMundo } from "../kit/ollin/nucleo.js";
import { fluidos } from "../kit/ollin/fluidos.js";
const M = crearMundo({ modulos: [fluidos], calibracion: {} });
M.sumergible("tubo1", { radio_cm: 1.29, agua_mL: 50, masa_g: 24, perfil: [[0, 0], [1, 4], [2, 9]] });
M.cuando("entra_al_agua", "tubo1", (e) => salpicar(e.dato));      // cm/s con los que bajaba
M.sumergible("tubo1", { base_cm: 12.3 });                         // la mano: a qué altura está la punta
M.ver("tubo1").nivel_mL;                                          // cambia en el mismo cuadro
```

- **Perfil:** `[altura_cm, mL acumulados]`, de la punta de abajo a la de arriba; empieza en `[0, 0]`. El último es el volumen del objeto. Si el objeto no cabe en el tubo, lo dice al armar.
- **Se puede cambiar:** `base_cm` y `agua_mL`. El radio, la masa y el perfil se quedan como se declararon.
- **Se lee:** `nivel_mL`, `nivel_cm`, `agua_mL`, `base_cm`, `desplazado_mL`, `sumergido` (0 a 1), `dentro`, `cubierto`, `en_el_fondo`, `rapidez_cm_s` (positiva hacia abajo), `peso_N`, `empuje_N`, `jala_N` (lo que siente el hilo), `flota`.
- **Eventos:** `entra_al_agua` y `toca_el_fondo` con la rapidez; `queda_cubierto` con los mL desplazados. De regreso: `sale_del_agua`, `deja_el_fondo` y `se_asoma`. El porqué de `queda_cubierto` está en `M.porque`.

## Cómo se calcula
El agua sube porque entra el objeto, y al subir tapa más objeto. Con área A del tubo, agua V₀, punta a la altura b y volumen v(s) hasta s cm de la punta, el nivel L cumple **A·L = V₀ + v(L − b)**. Entre dos puntos del perfil, v es una recta: L sale de despejar, sin repetir la cuenta.
Empuje = ρ·g·v (Arquímedes); ρ = 998.21 kg/m³ (NIST, 20 °C) y g = 9.80665 m/s² (NIST).

## Lo que no hace
Olas, salpicaduras y derrames (los dibuja la pieza con la rapidez del evento), dos objetos en un mismo tubo, objetos que caen o flotan solos, y otros líquidos. La lista completa está en `limites`.
Los eventos salen en el paso siguiente: a más tardar 50 ms después. Con `crearMundo({ dtMs: 10 })`, 10 ms. Vale para mundos solo de fluidos o mecánica, no con el térmico.
