# La interfaz de Amoxtli

Base para todo: instrumentos, unidades, cuaderno, vista del maestro y Tenochtitlan. **Es una propuesta: Gato todavía no elige dirección.**
El muestrario se toca en `plantilla/interfaz/index.html` (abre con doble clic). `kit/tema.css` y los instrumentos no se han cambiado; eso le toca a A cuando Gato apruebe.

| Archivo | Qué tiene |
|---|---|
| `fundamentos.css` | todas las variables: color, letra, espacios, radios, vidrio, movimiento |
| `piezas.css` · `piezas.js` | las piezas: su HTML, cómo se ven y cómo responden |
| `iconos.js` | la familia de íconos |
| `muestrario.*` | solo la vitrina. No se copia |
| `pruebas/` | contraste (sin Chrome) y tamaños, encimes, acento y teclado (con Chrome) |

## Las seis reglas

1. **El instrumento es el protagonista.** La interfaz va en las orillas y se aparta mientras el dedo mueve la escena. En celular y en proyector tapa menos de la mitad: si hay un aviso, Guíame se guarda en su renglón.
2. **Un acento, una vez por pantalla, y marca lo que toca hacer ahora.** En la portada es «Entrar al laboratorio». Con Guíame es la señal sobre el instrumento, así que ningún botón lo lleva.
3. **Lo elegido va en tinta**, no en el acento: pestaña, interruptor y opción.
4. **Vidrio solo en lo que se toca sobre la escena.** Dentro de una tarjeta los controles son huecos, no vidrio. Nunca vidrio sobre vidrio.
5. **Misma pieza, mismo lugar.** Regresar y nombre, arriba a la izquierda. Sonido y Ajustes, arriba a la derecha. Lo que toca hacer, abajo (en PC, a la derecha en A y al pie en B).
6. **Nada depende solo del color.** Cada estado lleva figura y palabra.

## Las dos direcciones

El HTML y el comportamiento son los mismos. Cambia `data-direccion`.

| | A · Vidrio líquido | B · Tinta y vidrio |
|---|---|---|
| Idea | todo flota sobre la escena | lo que se lee va en una hoja lisa; lo que se toca es vidrio |
| Guíame | tarjeta de vidrio | hoja pegada a la orilla de abajo, con el número del paso grande |
| Forma | cápsulas y radios amplios | radios cortos y hojas a ras |
| En PC | la tarjeta flota y tapa parte de la escena | una franja al pie, como el subtítulo de una película; la escena se acomoda arriba |
| Área con desenfoque, con Guíame abierto | 41 % en celular (390 × 664), 13 % en PC | 6 % en celular, 3 % en PC |
| Espacio que ocupa en esa pantalla | 41 % en celular, 13 % en PC | 43 % en celular, 20 % en PC |

Las cifras salen de `pruebas/probar-interfaz.mjs` en la pantalla del microscopio. Son área, no velocidad: **rendimiento sin medir**.

**Recomendada: B.** El texto largo no depende de lo que pase atrás, casi no usa desenfoque y el número del paso se ve desde el fondo del salón. A cambio, en PC ocupa más alto que A.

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

## Para usarla

```html
<body class="ax" data-direccion="b" data-tema="claro">
  <button type="button" class="boton sobre icono" aria-label="Ajustes">…</button>
</body>
```

`piezas.js` devuelve el HTML de cada pieza: `P.guia({ n: 24, de: 45, titulo, texto })`.
