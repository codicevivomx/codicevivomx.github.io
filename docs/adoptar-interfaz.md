# Adoptar la interfaz 1.0

Para quien cambia una pieza a «Tinta y vidrio». **B va primero; A, después.** Cómo se ve todo: `plantilla/interfaz/index.html`. Las reglas: [interfaz.md](interfaz.md).

## 1. Qué enlazar

```html
<link rel="stylesheet" href="../../interfaz/fundamentos.css">  <!-- después de kit/tema.css -->
<link rel="stylesheet" href="../../interfaz/puente.css">       <!-- opcional: los nombres viejos toman los colores nuevos -->
<link rel="stylesheet" href="mi-pieza.css">
<body class="ax" data-tema="claro">                            <!-- "oscuro" si lo de atrás es oscuro -->
```

Con eso ya cambian color y letra sin tocar el HTML. Después, pieza por pieza, enlaza `piezas.css`, `iconos.js` y `piezas.js`, y usa su HTML (`P.boton`, `P.guia`, `P.aviso`…). Al final quita `kit/tema.css` y `puente.css`.

`class="ax"` va en `<body>`, **nunca en `<html>`**: ahí `kit/tema.js` ya usa `data-tema="a"`.

## 2. Variable vieja por nueva

| Vieja | Nueva | Ojo |
|---|---|---|
| `--crema` | `--hoja-2` | fondo de la página |
| `--papel` | `--hoja` | tarjetas y hojas |
| `--panel` | `--v-denso`, o la clase `.sobre` | solo si flota sobre la escena |
| `--tinta`, `--tinta-2` | igual | cambia el valor, no el nombre |
| `--tinta-3` | `--tinta-2` | la vieja no llegaba a 4.5:1 |
| `--linea` | `--raya`; `--borde` si es la orilla de un control | |
| `--anil`, `--anil-osc` | `--acento`, `--acento-hondo` | solo lo que toca hacer ahora, una vez por pantalla |
| `--anil` en algo elegido | `--tinta` con letra `--tinta-reves` | lo elegido va en tinta |
| `--anil-suave` | `--hoja-3` u `--otra-suave` | |
| `--coral` | `--acento` si guía; `--peligro` si hay riesgo de verdad | |
| `--coral-osc`, `--coral-suave` | `--otra`, `--otra-suave` | «Todavía no», nunca rojo |
| `--sombra` | `--v-sombra` | las hojas no llevan sombra |
| `--ui` | se hereda de `.ax` (Inter) | |
| radios sueltos | `--r-control` 15, `--r-chico` 12, `--r-tarjeta` 20 | ningún botón a ras |

## 3. Tres tropiezos

1. **Alias en `:root`.** Si tu pieza tiene `:root { --u-fondo: var(--crema) }`, cámbialo a `.ax { … }`. En `:root` se calcula antes de llegar a `<body>` y se queda con el color viejo.
2. **Nombres que ya usas.** Al enlazar `piezas.css` chocan `.sobre`, `.aviso`, `.boton`, `.principal`, `.opcion`, `.opciones`, `.porque`, `.lectura`, `.guia`, `.calidad`, `.estado`, `.senal`, `.cabeza` y `.pie`. El más notorio: `.sobre` era el renglón chico arriba del título y ahora es vidrio. Cámbiale el nombre al tuyo antes de enlazar.
3. **Colores escritos a mano.** El puente no los alcanza. Busca `#f`, `rgba(` y nombres como `fondo` o `etiqueta` en tu hoja: no debe quedar crema, beige ni café.

## 4. Antes y después

Ensayo en una copia de «Lo vivo de cerca»; los archivos de B no se tocaron. Se cambió el bloque de colores y el radio de los botones, nada de HTML aparte de `<body>`.

![La misma pantalla antes y después](adoptar-interfaz.webp)

```css
/* antes */                                   /* después */
:root {                                       .ax {
  --u-fondo: var(--crema);                      --u-fondo: var(--hoja-2);
  --u-superficie: var(--papel);                 --u-superficie: var(--hoja);
  --u-linea: var(--linea);                      --u-linea: var(--raya);
  --u-accion: var(--anil);                      --u-accion: var(--acento);
  --u-alerta: var(--coral-osc);                 --u-alerta: var(--otra);
  --u-etiqueta: #f3f1ea;                        --u-etiqueta: #fff;
}                                             }
.boton { border-radius: 12px; }               .boton { border-radius: var(--r-control); }
```

## 5. Antes de subir

Botones de 44 px o más, un solo acento por pantalla, ningún vidrio dentro de otro, foco visible con Tab y la pantalla revisada a 390 px, en PC y a 1920. Si falta una pieza, pídela en tu archivo de `docs/carriles/`; no la inventes en tu carpeta.
