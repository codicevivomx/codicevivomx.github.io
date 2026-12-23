# PR de A · `motores/tlahcuilo-retoques` → `main` (Tlahcuilo, retoques)

Para Gato y el coordinador. **El PR no está abierto** (lo abre Gato). Título: «A · tlahcuilo retoques · 23 dic 2026».
La rama sale de main `78e33e6` y está empujada. Detalle técnico: `docs/tlahcuilo.md` §13.

## Qué trae

**Grave (el alumno lo tiene que leer)**

| Punto | Qué pasaba | Cómo quedó |
|---|---|---|
| Cuadro 18 · escala blanca del vernier Y | La malla viene volteada en el paquete y el pintor la descartaba por la cara | Se ve en los tres niveles |
| Cuadros 06 y 22 · graduación de la perilla micrométrica | Lo mismo, otra malla volteada | Se ve en los tres niveles |
| Cuadro 26 · «Mejilla azul de metileno» en deluxe | La calca se dibujaba antes que el vidrio | Se lee en los tres niveles |
| Prueba | No había | Parte 13 de `probar-tlahcuilo`: falla si un texto o escala del paquete no se ve en la página. Con main sin arreglar falla en los tres niveles |

**Lo que vio Gato en su cel**

1. **Tinta de deluxe**: la página usa la **variante C** (0.45 mm de silueta, aristas a un tercio, sin pulso, sin tinta
   en el moleteado; de lejos se apagan las aristas). La recomendó el coordinador; **Gato confirma**. Es un solo valor:
   `TINTA_DELUXE = "c"` en `plantilla/interactivos/kit/tinta.js` (`"antes"`, `"a"`, `"b"` o `"c"`), y luego
   `npm run armar`. Las cuatro se comparan en `docs/fidelidad/tinta-variantes/index.html`.
2. **Cambio lento de calidad**: era la sospecha del coordinador (el nivel listo esperaba a que la página dibujara) más
   un dedo «pegado» que hacía creer a la página que había un gesto. Arreglado; si un nivel tarda más de 1 s dice
   «Cargando deluxe…». No apareció pérdida de contexto.
3. **Selector**: el nombre va aparte y solo en Auto; queda a 6 px del botón de sonido en 360 y 390 px.
4. **Deluxe se recuerda**: `kit/ajustes.js` acepta «deluxe» (permiso del coordinador, 23 dic) y Ajustes lo nombra
   «Deluxe». Una pieza sin nivel deluxe lo toma como alta.

**Visual**

- Cuadro 19: la funda puesta lleva contorno y deja ver el microscopio con su color.
- Cuadros 12 y 13: frasco y gotero con contorno. **El aceite del gotero ya no sale pálido** en ligera y alta. Causa: la
  capa de tono del vidrio se sumaba como luz sobre un color ya codificado, y sobre el aceite caían dos (la del tubo y
  la del aceite). Medido en el cuadro 13 (rgb): antes 191,194,150 · ahora 142,136,64 · Blender 166,151,63 · deluxe
  132,122,52. El arreglo va en los tres niveles (`kit/npr.js`).
- Cuadros 17 y 25: vidrio casi transparente con reflejo; cebolla ámbar en deluxe; ya no se ve la pared del hueco.
- Cuadros 05 y 22: el negro de la platina es neutro.
- Sombra suave sobre la mesa en los tres niveles (`kit/sombra.js`).

## Cómo probarlo

1. `plantilla/interactivos/microscopio-demo/`: cambia Alta ↔ Deluxe varias veces sin tocar nada más.
2. Mira la escala del carro (vernier Y) y la perilla chica de enfoque en los tres niveles.
3. Pon la laminilla de mejilla en Deluxe y lee la etiqueta.
4. Hojas: `docs/fidelidad/tlahcuilo-hoja/index.html` (26 cuadros) y `docs/fidelidad/tinta-variantes/index.html`.

## Pruebas (23 dic, sobre el código final)

- `hoja-tlahcuilo`: 26 cuadros, 5.27 MB (tope 6).
- `probar-tlahcuilo`: TODO BIEN · 3 avisos (uno por nivel: el grabado del brazo no tiene una vista libre para
  comprobarlo). La parte 13 encontró todos los rótulos en los tres niveles; con main sin arreglar falla en los tres
  (vernier Y 20 %, micrométrica 0 %).
- Suite del microscopio en ligera: los cuatro grupos sobre el código final: 118 + 90 + 106 + 7 = 321 ok, 0 fallas.
- `probar-cambio-nivel` (con tarjeta de video; corrida antes del arreglo del aceite, que no toca el cambio de nivel):
  TODO BIEN. 30 ciclos alta ↔ deluxe: el nivel entra en 67 a 88 ms y el cambio completo en 364 a 388 ms. Sin pérdida
  de contexto. Parte 5: Deluxe elegido, página cerrada y abierta, sigue en Deluxe; Auto vuelve a Auto.
- `probar-ajustes` (node): TODO BIEN (34).
- lint, tipos y `armar` al día.
- Suite en alta y en deluxe (con tarjeta de video, cuatro grupos cada una): 320 ok y 1 falla en cada nivel, la misma:
  «planos diatomeas 10×: paso suave» (salto de 0.49). Es la que ya estaba en main desde la etapa 1 (`docs/tlahcuilo.md`
  §11 y §12), con los mismos números; no viene de estos retoques. «Conocer: tocar el tubo» no falló esta vez.
- **Costo de la sombra** (`medir-sombra.mjs`, PC con tarjeta, CPU frenada ×6, dos corridas por caso):

  | Nivel | Un redibujo de la silueta | Girando la vista | Moviendo la platina |
  |---|---|---|---|
  | ligera | 0.31 ms (2.5 ms con CPU ×6) | 0.6 ms por cuadro (150 fps con, 164 sin); 0 redibujos | 0.7 ms por cuadro (64 fps con, 67 sin) |
  | alta | 0.35 ms (2.4 ms) | dentro del ruido (95 fps con, 82 sin); 0 redibujos | 2.0 ms por cuadro (54 fps con, 60 sin) |
  | deluxe | 0.30 ms (2.9 ms) | dentro del ruido (70 fps con, 62 sin); 0 redibujos | 3.7 ms por cuadro (41 fps con, 48 sin) |

  Lectura: girar no cuesta (la sombra no se redibuja); mover una pieza cuesta poco en ligera y hasta 3.7 ms en deluxe.
  El ruido entre corridas es de unos 2 ms. La tarjeta de la PC no se frena: **el costo gráfico en un cel real no está medido**.

## Revisión de la hoja (26 cuadros × 4 columnas, cada uno a tamaño completo en dos mitades)

Los 26 se vieron completos sobre la hoja final (la del repo), 23 dic.

| Cuadros | Resultado |
|---|---|
| 01–03 conjunto | Sombra suave en los tres niveles. En deluxe la tinta es delgada; quedan líneas dobles muy finas en los biseles de la base y la cabeza |
| 04, 07–11 revólver y objetivos | Grabados legibles; moleteado sin tinta. En deluxe, puntitos sueltos sobre los anillos azul y blanco (09, 10) |
| 05, 22 perillas y tope | Negro neutro; graduación de la micrométrica visible en los tres niveles; cono de luz en deluxe |
| 06 carro | Graduación visible |
| 12, 13 frasco y gotero | Contorno en los tres niveles. Aceite del gotero oliva como en Blender, ya no pálido. En ligera no está «n = 1.515 · 30 mL» (no lo trae el paquete) |
| 14 caja | Laminillas con canto y contorno; en alta el esmerilado sale con rayitas verdes (ya estaba) |
| 15 papel seda | Bien en alta y deluxe; en ligera faltan dos textos (no los trae el paquete) |
| 16, 17, 25 laminilla de cebolla | Vidrio casi transparente con franjas de reflejo; cebolla ámbar; etiqueta legible |
| 18 vernier Y | Escala blanca visible en los tres niveles |
| 19 funda puesta | Contorno; el microscopio conserva su color debajo. En deluxe, la tinta marca los pliegues |
| 20 funda doblada | Bien en deluxe; contorno delgado y cortado en alta |
| 21 ocular, 23 luz, 24 iris | Sin problemas |
| 26 laminilla de mejilla | Etiqueta legible y papel crema en los tres niveles. En alta los puntos del frotis salen más pálidos que en deluxe; en ligera la perilla de la pinza se ve arrugada (pocos triángulos más contorno) |

## Sin verificar

- **En el cel real**: nada de esto se vio en el cel de Gato; las capturas son de Chrome en la PC.
- **El mono**: no se corrió en esta rama.
- La prueba nueva no detecta un texto que **falte en un paquete** (compara cada paquete con lo que pinta la página).

## Queda (no entra en estos retoques)

- En ligera: caja de laminillas y papel seda casi sin contorno; funda doblada con contorno a medias.
- El paquete ligera no trae «para lentes», «50 hojas» ni «n = 1.515 · 30 mL» (es de C; nota en `carriles/A.md`).
- En deluxe: líneas dobles finas en biseles y puntitos sobre los anillos de color (cuadros 01, 03, 09, 10). Se afinan
  en `TINTAS.c` si Gato lo pide.
