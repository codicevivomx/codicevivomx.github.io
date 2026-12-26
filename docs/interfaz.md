# La interfaz de Amoxtli

Base para todo: instrumentos, unidades, cuaderno, vista del maestro y Tenochtitlan. **Versión 1.0.0, «Tinta y vidrio», elegida por Gato el 23 dic 2026.**
El muestrario se toca en `plantilla/interfaz/index.html` (abre con doble clic). Para pasar una pieza a esta interfaz: [adoptar-interfaz.md](adoptar-interfaz.md). Qué puede cambiar y qué no: `plantilla/interfaz/CAMBIOS.md`. `kit/tema.css` y los instrumentos no se han cambiado: B la usa primero y A, después.

| Archivo | Qué tiene |
|---|---|
| `fundamentos.css` | todas las variables: color, letra, espacios, radios, vidrio, movimiento |
| `piezas.css` · `piezas.js` | las piezas: su HTML, cómo se ven y cómo responden |
| `iconos.js` | la familia de íconos |
| `puente.css` | los nombres viejos de `kit/tema.css` con los colores nuevos, mientras se cambia una pieza |
| `CAMBIOS.md` | versión y registro de cambios |
| `muestrario.*` | solo la vitrina. No se copia |
| `pruebas/` | contraste (sin Chrome) y tamaños, encimes, acento y teclado (con Chrome) |

## Las seis reglas

1. **El instrumento es el protagonista.** La interfaz va en las orillas y se aparta mientras el dedo mueve la escena. En celular y en proyector tapa menos de la mitad: si hay un aviso, Guíame se guarda en su renglón.
2. **Un acento, una vez por pantalla, y marca lo que toca hacer ahora.** En la portada es «Entrar al laboratorio». Con Guíame es la señal sobre el instrumento, así que ningún botón lo lleva.
3. **Lo elegido va en tinta**, no en el acento: pestaña, interruptor y opción.
4. **Vidrio solo en lo que se toca sobre la escena.** Dentro de una tarjeta los controles son huecos, no vidrio. Nunca vidrio sobre vidrio.
5. **Misma pieza, mismo lugar.** Regresar y nombre, arriba a la izquierda. Sonido y Ajustes, arriba a la derecha. Lo que toca hacer, abajo.
6. **Nada depende solo del color.** Cada estado lleva figura y palabra.

## Nada de cortes duros (Gato, 24 dic 2026, para todo Amoxtli)

- **Todo cambio lleva difuminado:** de color, de sección, de imagen y de página. Nunca una raya recta entre dos fondos ni una imagen cortada contra el fondo.
- **De una sección a otra la luz cambia poco a poco al bajar.** El fondo es uno solo y se va tiñendo; las secciones no traen cada una su caja de color.
- **Una imagen se funde en sus cuatro orillas** (`mask-image` con degradado) o llega hasta la orilla de la pantalla. Un video o un dibujo encimado también: sin recortes cuadrados alrededor de una flama, un humo o un brillo.
- **Al abrir una práctica se entra en ella:** crece desde donde se tocó y lo de atrás se queda hasta que la práctica ya se ve. Sin pantalla negra ni brinco. Al salir se regresa al mismo lugar.
- **Con «menos movimiento»** se conserva el fundido (0.2 s) y se quita el viaje.
- **Cómo se revisa:** captura a tamaño completo de cada cambio, a la mitad del camino, en 360, 433, PC y proyector. Si se puede trazar con regla dónde acaba un fondo, está mal.

## Los tres botones

| Formato | Para qué | Cuántos | Pieza |
|---|---|---|---|
| **Principal**, azul | lo que toca hacer ahora | uno por pantalla | `.boton.principal` |
| **Secundario**, vidrio oscuro | lo demás que se puede hacer | los que hagan falta | `.boton.sobre` con `data-tema="oscuro"` |
| **Redondo**, con ícono | regresar, cuaderno, ajustes, sonido, cerrar | en las esquinas | `.boton.sobre.icono.redondo`, 48 px, con `aria-label` |

Siempre en el mismo lugar: **regresar arriba a la izquierda; cuaderno y ajustes arriba a la derecha**. No hay otro formato de botón.

## Tinta y vidrio

Lo que se lee va en una hoja lisa; lo que se toca sobre la escena es vidrio. Así el texto no depende de lo que pase atrás y casi no se usa desenfoque.

- **Guíame** es una hoja apoyada en la orilla de abajo, con el número del paso grande para que se vea desde el fondo del salón. En PC es una franja al pie, como el subtítulo de una película, y la escena se acomoda arriba.
- **Esquinas.** Todo botón lleva las cuatro redondas (`--r-control`, 15 px) y queda separado de la orilla. **Ningún botón va a ras.** Una hoja sí se apoya en la orilla y redondea las esquinas que quedan libres (`--r-tarjeta`, 20 px).
- **Portada.** Directo sobre el fondo, sin recuadro: título, frase, tres entradas del mismo nivel en vidrio y, abajo, el botón con acento y «El salón». El muestrario y `plantilla/pagina` usan las mismas piezas.

Con Guíame abierto en la pantalla del microscopio, la interfaz ocupa 43 % del área en el celular (20 % en PC), y solo 6 % lleva desenfoque (3 % en PC). Es área, no velocidad: **rendimiento sin medir**.

## La receta

**Vidrio** (`.sobre`): cuerpo translúcido (`--v-cuerpo`), desenfoque de 7 px, borde de 1.4 px que atrapa la luz arriba a la izquierda y abajo a la derecha (`--v-luz`), brillo suave arriba (`--v-brillo`) y sombra corta. Al tocarlo se comprime (`scale: .95 .91`) y regresa con el resorte.

- El cuerpo no es a gusto: con 64 % en claro y 78 % en oscuro, el texto llega a 4.5:1 aunque atrás haya negro o blanco puros. Lo cuenta `pruebas/probar-contraste.mjs`. Si se baja, la prueba falla.
- **Claro u oscuro lo decide la escena de atrás**, no la hora ni el aparato: pared clara, `data-tema="claro"`; portada y ocular, `"oscuro"`.
- **Sin desenfoque:** `data-nitido`, o solo si el aparato pide menos transparencia. Mismo borde y mismo lugar, con el cuerpo lleno.

**Color.** Acento añil vivo `#2f4bff`. No es rojo porque el rojo ya significa peligro, y porque el azul se distingue del verde y del rojo con los daltonismos comunes. Es distinto del rojo que hoy usa la página; se cambia en una variable. Cuidado es naranja vivo `#ff9f1c` con tinta, nunca café. Todo lo demás es casi negro, blanco y grises fríos.

**Letra.** Inter en cinco tamaños: 15 rótulo, 18 texto, 23 título, 36 encabezado, 64 cifra. Los números no bailan (`tabular-nums`).

**Espacios** 4, 8, 12, 18, 28 y 44. **Botones** de 48 px; el principal, 56.

**Movimiento.** Un resorte para lo que se toca (0.6 s) y 0.32 s para lo que entra. Con «menos movimiento», todo cambia sin animarse.

**Íconos.** Cuadro de 24, trazo redondo de 1.8 y un punto lleno. El punto es lo que se toca o a donde se llega. Un ícono solo siempre lleva su nombre en `aria-label`.

**Proyector.** `data-tamano="proyector"` cambia una variable (`--e: 1.65`) y crecen juntos letra, botones y trazos. Las flechas de Guíame se guardan: el paso se cambia con Re Pág y Av Pág, que es lo que manda un control de presentaciones.

## Sí y no

| Pieza | Sí | No |
|---|---|---|
| Botón principal | «Entrar al laboratorio», uno por pantalla | dos botones con acento |
| Señal | «Gira aquí», sobre el revólver | una flecha dentro de la tarjeta |
| Guíame | un título y una o dos frases | explicar el porqué ahí: para eso está «¿Por qué?» |
| Logro | «Paso 24 completo» | confeti, puntos o rachas |
| Peligro | franja rayada, «Peligro: cierra el gas» y el botón que lo resuelve | solo pintar de rojo |
| Respuesta que no es | «Todavía no» y una pista | tache rojo, «Incorrecto» |
| Confirmación | «Empezar de nuevo» en el botón | «Aceptar» |
| Error | qué pasó, qué se conservó y qué hacer | «Error 404» |
| Ícono | con nombre visible, o con `aria-label` si es muy conocido | un ícono raro sin nombre |
| Vidrio | sobre la escena | dentro de otro vidrio, o con textos largos |
| Fondo | casi negro, blanco, gris frío | crema, beige, papel, café, tornillos, placas |
| Reporte | blanco, tinta y renglones para escribir | fondos o color que gasten tinta |

## Propuestas, por aprobar

Faltaban al hacer la muestra (F, 25 dic 2026). **No son regla hasta que Gato las apruebe.**

- **Si algo se ve como que se toca, se toca.** Y al revés: un video no enseña manijas, flechas ni frases que pidan usar el dedo. Gato ya la pidió para la muestra; se propone para todo Amoxtli.
- **La predicción va con la pregunta.** En la misma pantalla donde se pregunta «¿qué crees que pase?» ya se puede contestar moviendo algo, sin pasar a otro paso. Lo que el alumno puso se conserva al avanzar.
- **Una imagen o un clip no se estira más de 1.3 veces.** Se mide en puntos de la pantalla, no en píxeles de CSS: un celular de 433 de ancho puede tener 1220 puntos. A pantalla completa, los clips se graban en 960 × 1920 (vertical) y 1920 × 1080 (horizontal), y su imagen fija mide lo mismo.

## Para usarla

```html
<body class="ax" data-tema="claro">
  <button type="button" class="boton sobre icono" aria-label="Ajustes">…</button>
</body>
```

`piezas.js` devuelve el HTML de cada pieza: `P.guia({ n: 24, de: 45, titulo, texto })`.
