# Ollin · peligro para la mano (interfaz para Tlamatini)

*Para quien programe a Tlamatini (o cualquier guía que avise al alumno). Se lee sola.*
Dueño: carril A (`plantilla/interactivos/kit/ollin/termico.js`). **Hoy ninguna pieza está conectada**: conectar la mano
de cada pieza es trabajo de C. Esta interfaz ya funciona y tiene pruebas (`probar-ollin.mjs`, bloque «Peligro»).

## La idea

Ollin sabe la temperatura de cada cosa de la mesa. Si la página le dice **dónde está la mano del alumno y qué
sostiene**, Ollin calcula la temperatura más alta que tiene cerca y la clasifica:

| Nivel | Cuándo entra | Cuándo sale |
|---|---|---|
| `ninguno` | — | — |
| `aviso` | lo más caliente cerca de la mano llega a **44 °C** | baja de 42 °C |
| `rojo` | llega a **49 °C** | baja de 47 °C (queda en `aviso`) |

- «Cerca» es: lo que la mano **sostiene**, cualquier objeto a menos de **5 cm** de la mano y la **zona caliente de una
  flama encendida** si la mano entra en ella (ahí la temperatura es la de la flama, 1200 °C).
- Los 2 °C de diferencia entre entrar y salir (histéresis) evitan que el aviso parpadee en el umbral.
- Los cuatro números viven en `kit/ollin/datos/calibracion.json` → `peligro` (`aviso_C`, `rojo_C`, `histeresis_C`,
  `radio_m`). **44 y 49 °C los fijó Gato (encargo del 16 dic); su fuente va en `docs/referencias/calor.md`.** Histéresis
  y radio son de prueba. Tlamatini no debe repetirlos: los pide con `M.umbralesPeligro()`.

## Lo que la página escribe (lo hará C en cada pieza)

```js
M.mano([x, y, z], { sostiene: "capsula" });   // dónde está la mano (metros) y qué tiene agarrado
M.mano([x, y, z]);                            // mano libre, en ese punto
M.mano(null);                                 // la mano no está sobre la mesa
```

Con Maitl es una línea por evento: al mover, `M.mano(posición, { sostiene })`; al soltar, `{ sostiene: null }`.

## Lo que Tlamatini lee

| Quiero… | Uso | Regresa |
|---|---|---|
| que me avisen cuando cambie el nivel | `M.cuando("peligro_aviso", "mano", fn)` · `"peligro_rojo"` · `"peligro_pasa"` | `fn({ evento, id: "mano", paso, dato })`, con `dato` = temperatura en °C. Una vez por cambio de nivel. El evento dice el nivel **nuevo**: de rojo a aviso llega `peligro_aviso`; cuando ya no hay peligro, `peligro_pasa` |
| el estado de ahora | `M.ver("mano")` | `{ temperatura_C, nivel, causa, sostiene }`. `causa` es el id de lo que calienta (`"capsula"`, `"mechero"`) o `null` |
| una condición del Guíame | `M.estado()` | `mano_temperatura` (°C), `mano_peligro` (`"ninguno"`, `"aviso"`, `"rojo"`), `mano_causa` (id o `""`) |
| **antes** de que el alumno toque algo | `M.peligroEn("capsula")` | `{ temperatura_C, nivel, causa }` de ese objeto, sin mover la mano |
| qué tan caliente está un lugar | `M.peligroEn([x, y, z])` o `M.peligroEn([x, y, z], radio_m)` | lo mismo, para ese punto |
| los umbrales | `M.umbralesPeligro()` | `{ aviso_C, rojo_C, histeresis_C, radio_m }` |

`M.ver("mano")` y `M.estado()` regresan siempre el mismo objeto, actualizado: copia lo que quieras guardar.
`peligro_rojo` es un evento «de atención»: si el tiempo va acelerado (`M.adelantar`), se frena solo.

## Ejemplo

```js
M.cuando("peligro_aviso", "mano", () => tlamatini.decir(`Cuidado: ${nombre(M.ver("mano").causa)} está caliente.`));
M.cuando("peligro_rojo", "mano", (e) => tlamatini.alerta(`¡Quema! Está a ${e.dato.toFixed(0)} °C. Usa las pinzas.`));
M.cuando("peligro_pasa", "mano", () => tlamatini.callar());
// antes de dejar que tome la cápsula con la mano:
if (M.peligroEn("capsula").nivel !== "ninguno") tlamatini.decir("Espera a que se enfríe o usa las pinzas.");
```

## Límites (declarados)

- La temperatura es la del **cuerpo** (una sola por objeto). No se simula el aire caliente que sube de una flama
  fuera de su zona, ni el vapor.
- Si la mano sostiene unas **pinzas** frías, no hay aviso aunque las pinzas toquen algo caliente (así debe ser); si
  las pinzas se calientan, sí.
- La flama amarilla usa la misma temperatura que la azul (la de la amarilla sigue «verificar»): en las dos, rojo.
- No hay tiempo de contacto ni daño: 49 °C da rojo al instante. Qué decir y cuándo insistir es decisión de Tlamatini.
- Un objeto en cuarentena (`ollin_falla`) no cuenta para el peligro.
