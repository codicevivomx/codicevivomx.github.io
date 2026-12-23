# PR de A · `motores/tlahcuilo-retoques` → `main` (Tlahcuilo, retoques)

Para Gato y el coordinador. **El PR no está abierto**: se abre cuando el coordinador lo apruebe. Título:
«A · tlahcuilo retoques · 26 dic 2026». La rama sale de main `78e33e6`. Detalle técnico: `docs/tlahcuilo.md` §13.

## Qué trae

**Grave (el alumno lo tiene que leer)**

| Punto | Qué pasaba | Cómo quedó |
|---|---|---|
| Cuadro 18 · escala blanca del vernier Y | La malla viene volteada en el paquete y el pintor la descartaba por la cara | Se ve en los tres niveles |
| Cuadros 06 y 22 · graduación de la perilla micrométrica | Lo mismo, otra malla volteada | Se ve en los tres niveles |
| Cuadro 26 · «Mejilla azul de metileno» en deluxe | La calca se dibujaba antes que el vidrio | Se lee en los tres niveles |
| Prueba | No había | Parte 13 de `probar-tlahcuilo`: falla si un texto o escala del paquete no se ve en la página. Con main sin arreglar falla en los tres niveles |

**Lo que vio Gato en su cel**

1. **Tinta de deluxe**: hoja de variantes en `docs/fidelidad/tinta-variantes/index.html` (390 px, de lejos y de cerca):
   alta · deluxe de hoy (0.9 mm) · **A** 0.6 mm, aristas a la mitad, pulso leve · **B** 0.45 mm, igual · **C** 0.45 mm,
   aristas a un tercio, sin pulso. Las tres sin tinta en el moleteado y con las aristas y el pulso apagados de lejos.
   **Gato elige; la página sigue con la de hoy hasta entonces.** Mi lectura: C es la más limpia; A todavía deja
   puntitos sueltos sobre la base.
2. **Cambio lento de calidad**: era la sospecha del coordinador (el nivel listo esperaba a que la página dibujara) más
   un dedo «pegado» que hacía creer a la página que había un gesto. Arreglado; si un nivel tarda más de 1 s dice
   «Cargando deluxe…». No apareció pérdida de contexto.
3. **Selector**: el nombre va aparte y solo en Auto; queda a 6 px del botón de sonido en 360 y 390 px.

**Visual**

- Cuadro 19: la funda puesta lleva contorno y deja ver el microscopio con su color.
- Cuadros 12 y 13: frasco y gotero con contorno. El aceite del gotero se ve bien en deluxe; **en ligera y alta sigue
  pálido** (ver «Queda»).
- Cuadros 17 y 25: vidrio casi transparente con reflejo; cebolla ámbar en deluxe; ya no se ve la pared del hueco.
- Cuadros 05 y 22: el negro de la platina es neutro.
- Sombra suave sobre la mesa en los tres niveles (`kit/sombra.js`).

## Cómo probarlo

1. `plantilla/interactivos/microscopio-demo/`: cambia Alta ↔ Deluxe varias veces sin tocar nada más.
2. Mira la escala del carro (vernier Y) y la perilla chica de enfoque en los tres niveles.
3. Pon la laminilla de mejilla en Deluxe y lee la etiqueta.
4. Hojas: `docs/fidelidad/tlahcuilo-hoja/index.html` (26 cuadros) y `docs/fidelidad/tinta-variantes/index.html`.

## Pruebas (22 dic)

**La rama no está empujada todavía.** La última corrida no arrancó: el guardián de disco la detuvo (13.5 GB libres
en el disco de `%TEMP%`; pide 20). Lo que sigue se corrió a las 21:00, **antes de los dos últimos cambios** (ver abajo).

- `hoja-tlahcuilo`: 26 cuadros, 5.50 MB (tope 6).
- `probar-tlahcuilo`: TODO BIEN · 3 avisos (uno por nivel: el grabado del brazo no tiene una vista libre para
  comprobarlo). La parte 13 encontró todos los rótulos en los tres niveles.
- `probar-tlahcuilo` sobre main sin arreglar: la parte 13 falla en los tres niveles (vernier Y 20 %, micrométrica 0 %).
- `probar-cambio-nivel` (con tarjeta de video): TODO BIEN. 30 ciclos alta ↔ deluxe, 60 cambios, escena quieta y sin
  tocar: el nivel entra en **67 a 88 ms** (mediana 72 a 75) y el cambio completo, con su transición de 300 ms, en 364 a
  388 ms. Sin pérdida de contexto ni paquetes vueltos a bajar. Con un dedo «pegado»: 84 ms. La primera vez con red
  lenta: 4.4 s, con «Cargando deluxe…» a la vista desde 1 s.
- `hoja-tinta`: dos tiras, 1.12 MB.
- lint, tipos y `armar` al día sobre el código final.

**Dos cambios hechos después de esa corrida y sin probar en Chrome**: (1) en deluxe el papel esmerilado se dibuja
después del vidrio (arregla el papel verdoso del cuadro 26; solo toca deluxe); (2) se quitó un desplazamiento de
profundidad del vidrio que había probado para lo mismo y no servía (el vidrio queda como en la corrida de las 20:00,
con la que `probar-tlahcuilo` también salió en verde). **La hoja del repo es la de las 21:00: su cuadro 26 todavía muestra el papel verdoso.**

**Falta correr** (en cuanto haya disco): hoja y `probar-tlahcuilo` sobre el código final, y la suite del microscopio en
ligera (tandas 1 a 4). Sin eso no hay push.

## Revisión de la hoja (26 cuadros × 4 columnas, cada uno a tamaño completo en dos mitades)

Los 26 se vieron completos en la ronda de las 20:00; de la hoja que está en el repo (21:00, que solo cambia la fuerza
de la sombra) se volvieron a ver 01, 12, 15, 17, 19 y 26.

| Cuadros | Resultado |
|---|---|
| 01–03 conjunto | Sombra suave en los tres niveles, pareja entre alta y deluxe. Frasco ámbar con contorno |
| 04, 07–11 revólver y objetivos | Sin cambios respecto a la hoja aprobada; grabados legibles |
| 05, 22 perillas y tope | Negro neutro. Graduación de la micrométrica visible en los tres niveles |
| 06 carro | Graduación visible |
| 12, 13 frasco y gotero | Contorno en los tres niveles. Aceite del gotero: bien en deluxe, pálido en ligera y alta |
| 14 caja | Laminillas guardadas con canto y contorno; en ligera y alta el esmerilado sale con rayitas (ya estaba) |
| 15 papel seda | Bien en alta y deluxe; en ligera faltan dos textos (no los trae el paquete) y casi no hay contorno |
| 16, 17, 25 laminilla de cebolla | Vidrio casi transparente con franjas de reflejo; cebolla ámbar; sin pared del hueco |
| 18 vernier Y | Escala blanca visible en los tres niveles |
| 19 funda puesta | Contorno, sin dientes de sierra; el microscopio conserva su color debajo |
| 20 funda doblada | Bien en deluxe; contorno delgado en alta y a medias en ligera |
| 21 ocular, 23 luz, 24 iris | Sin problemas |
| 26 laminilla de mejilla | La etiqueta se lee en los tres niveles. En deluxe el papel sale un 5 % verdoso en esta hoja (arreglado después, sin probar) |

## Sin verificar

- **Costo de la sombra**: no medido (las medidas de rendimiento van en modo noche). Diseño: una textura de 256 px que
  se redibuja solo cuando algo se mueve.
- **En el cel real**: nada de esto se vio en el cel de Gato; las capturas son de Chrome en la PC.
- **Suite en alta y deluxe, y el mono**: no se corrieron en esta rama (fila de pruebas larga; solo ligera).
- La prueba nueva no detecta un texto que **falte en un paquete** (compara cada paquete con lo que pinta la página).

## Queda (no entra en estos retoques)

- Aceite del gotero pálido en ligera y alta.
- En ligera: caja de laminillas y papel seda casi sin contorno; funda doblada con contorno a medias.
- El paquete ligera no trae «para lentes», «50 hojas» ni «n = 1.515 · 30 mL» (es de C; nota en `carriles/A.md`).
- Elegir Deluxe no se guarda entre visitas (`kit/ajustes.js` no acepta «deluxe»; no es de A).
- En deluxe, de cerca, la tinta sobre el moleteado se ve café y hay rayitas sueltas en el brazo: lo resuelven las
  variantes de tinta cuando Gato elija.
