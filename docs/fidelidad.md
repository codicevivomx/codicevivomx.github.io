# Fidelidad: las 8 piezas contra la vida real (9 dic)

Auditoría de la regla nueva de Gato, «Como en la vida real» (`docs/estandar-instrumentos.md` §15 y lección 8 de
`docs/lecciones.md`). La hizo el carril A. Lo que es de A ya se arregló. Lo de C va en `docs/carriles/A.md`, «Pedidos», ordenado por impacto.

## Cómo se hizo

- **Modelo real:** por instrumento, una marca y un modelo de laboratorio escolar, con su ficha. Si la ficha no se pudo
  leer, el dato dice **verificar** (lección 9).
- **Fotos:** 2 o 3 de Wikimedia Commons con licencia libre. No hay fotos libres del modelo exacto: son del mismo diseño
  y así se dice.
- **Hoja lado a lado** (`docs/fidelidad/*.webp`): la portada del render sobre papel crema contra las fotos, a la misma
  altura. Herramienta: `node plantilla/modelos/kit-instrumentos/fuentes/hoja-fidelidad.mjs salida.webp render.webp
  "rótulo" foto "rótulo" …`.
- **Diferencias:** proporciones, partes, escalas, materiales, datos y controles que no funcionan como el real.
- **Calificación de 1 a 5:**
  - **diseño:** se lee y se ve bien;
  - **detalle:** el mismo nivel en todas las partes;
  - **fidelidad:** igual al modelo real, por fuera y en cómo se usa.
  - El estándar pide fidelidad de 4 o más.
- **Licencia:** las hojas son obras derivadas de las fotos. Llevan el crédito en el pie y heredan la licencia más
  estricta (CC BY-SA). Las fotos no se suben sueltas al repo, solo dentro de las hojas.

## Resumen

| Pieza | Carril | Modelo de referencia | Diseño | Detalle | Fidelidad | Lo principal |
|---|---|---|---|---|---|---|
| Microscopio | A | Velab VE-M5 (ficha leída, 9 dic) | 4 | 4 | 4 | medidas iguales a la ficha; falta foto libre del modelo exacto |
| Estereoscopio | A | Velab VE-S1 | 4 | 4 | 4 | columna gris oscuro (la real es cromada o blanca) |
| Balanza | C | OHAUS Triple Beam 750-S0 | 3 | 3 | 3 | base de bulto y platillo oscuro; botones fuera de alternativos |
| Termómetro | C | Brannan LAB010 | 4 | 4 | 3 | el mechero no se enciende ni se regula como el real |
| Probeta | C | PYREX 3022-100 | 4 | 3 | 4 | graduación tenue |
| pH | C | tiras de 7 mm (carta sin fuente) | 4 | 3 | 2 | carta inventada que no dice que es ilustrativa |
| Dinamómetro | C | Eisco PH0033C, medidas estimadas | 4 | 3 | 3 | medidas sin ficha; los cilindros no tienen foto |
| Clasifica | C | fotos reales (Commons) | 4 | 3 | 3 | el pintado cambia la forma de las células |

Accesorios (de C): mechero 3/3/2, soporte 4/4/4, vaso 4/3/3, gotero 4/4/4, tiras como el pH y cilindros sin
calificar (no hay foto).

## Microscopio (A) — 4 · 4 · 4 (antes 3; revisado la noche del 9 dic)

![Microscopio: render contra fotos](fidelidad/microscopio.webp)

- **Modelo (revisión de la noche): Velab VE-M5**, el escolar de la misma marca.
  - Ficha leída: <https://cdn.shopify.com/s/files/1/1078/9944/files/VE-M5_MX.pdf>. Dice: 147 × 350 × 224 mm; platina
    de doble placa de 130 × 130 mm con movimientos coaxiales X-Y; ocular WF 10×/18 mm; revólver cuádruple; objetivos
    4×, 10×, 40× retráctil y 100× de inmersión; condensador Abbe A.N. 1.25 con iris; enfoque coaxial macro y micro;
    3 baterías AA recargables o corriente.
  - **El modelo ya tiene esas medidas.** Medido en Blender: 148 mm de ancho y 340 mm de alto, base de 135 mm y
    platina de 132 × 143 mm. Las partes también son las de la ficha.
  - La primera revisión vio la base «gruesa y redonda» porque la comparó con un microscopio de espejo de base en
    herradura, que es otro diseño. El VE-M5 tiene base rectangular con la luz LED y las baterías dentro, como el
    modelo. No se rehízo la geometría: cambiar el brazo movería los ejes de los tornillos sin acercarse a la ficha.
  - Diferencia que queda: la platina del modelo tiene 13 mm más de fondo (143 contra 130 mm). Es menor y se deja.
  - Falta una foto libre del VE-M5 (o tomar una propia) para la hoja lado a lado.
- **Primera propuesta: Velab VE-M6.**
  - Según su distribuidor: monocular, objetivos 4×/10×/40×/100× de aceite, platina mecánica y luz LED. Ficha:
    <https://cdn.shopify.com/s/files/1/0258/6866/4931/files/VE-M6_ENG.pdf>. La tabla de datos es una imagen y no se pudo
    leer: **verificar**.
  - El VE-M6 se vende como «profesional». Para secundaria y prepa encaja mejor el VE-M5 (4/10/40): Gato elige.
- **Fotos:** no hay foto libre de un monocular escolar con LED. Se usaron:
  - un Bresser binocular junto a un estereoscopio (labormikro, CC BY-SA 2.0);
  - un monocular escolar de espejo, de frente y de lado (Kvr.lohith, CC BY-SA 4.0).
- **Diferencias:**
  - **Proporciones:**
    - la base real es plana, en herradura o rectángulo bajo; la del render es un bloque alto y redondeado;
    - el brazo real es delgado; el del render es grueso, con curvas de juguete;
    - el cabezal es más grande y cuadrado que en los escolares.
  - **Partes:** están todas (ocular, revólver con 4 objetivos, platina con pinzas, condensador, diafragma, tornillos
    macro y micro, perilla de intensidad, interruptor).
  - **Controles:** todos funcionan como el real. **Arreglado:** el botón «Prender luz» de la barra no existe en un
    microscopio, así que pasó a «Controles alternativos». La luz se prende tocando el interruptor de la base, que es a
    donde ya apuntaba Guíame.

## Estereoscopio (A) — 4 · 4 · 4

![Estereoscopio: render contra fotos](fidelidad/estereoscopio.webp)

- **Modelo:** Velab VE-S1, según su ficha: binocular con columna, platina redonda, luz de arriba y luz de abajo.
- **Fotos:** el estereoscopio escolar de la foto de labormikro (CC BY-SA 2.0) y uno en uso (Rmmramos, CC BY-SA 4.0).
- **Diferencias:**
  - la forma general coincide (cuerpo claro, columna, platina redonda, dos luces);
  - la columna del render era gris oscuro; en los escolares es cromada o del color del cuerpo. **Arreglado (noche del 9 dic):** la
    columna es de cromo, el material de los objetivos. Se reexportaron el GLB y la portada.
- **Controles:** como el real (perilla de enfoque, zoom, interruptores de las dos luces). **Arreglado:** el botón «Luz
  de arriba» pasó a «Controles alternativos».

## Balanza (C) — 3 · 3 · 3

![Balanza: render contra fotos](fidelidad/balanza.webp)

- **Modelo:** OHAUS Triple Beam 750-S0, según ficha.
- **Fotos:**
  - OHAUS de triple brazo (Stephanie cheks, CC BY-SA 4.0);
  - los tres brazos con sus pesas (Penpitcha Pimonekaksorn, CC BY-SA 4.0);
  - OHAUS Cent-o-gram, otra forma (GOKLuLe, CC BY-SA 3.0).
- **Diferencias:**
  - **Proporciones:** la base real es un marco abierto y angosto, color arena. La del render es un bulto ancho que
    domina la figura.
  - **Materiales:** el platillo real es de acero inoxidable claro; el del render es pizarra oscura.
  - **Detalle:** faltan cantos, tornillos y la placa de la marca, que el resto sí tiene.
  - **Brazos y pesas:** bien, en escala y en número.
  - **Controles:** en la lectura de cerca, «Pesas a cero» y los botones −/+ están fuera de «Controles alternativos». En
    la balanza real las pesas se corren con el dedo (§15.4).
  - **Portada:** con rayas en lo transparente (ver «Portadas»).

## Termómetro (C) — 4 · 4 · 3

![Termómetro: render contra fotos](fidelidad/termometro.webp)

- **Modelo:** Brannan LAB010, según ficha.
- **Fotos:** termómetro de laboratorio con su estuche, de cerca y completo (Lilly_M, CC BY-SA 3.0).
- **Diferencias del termómetro:** bien. La columna es roja (alcohol), la escala es legible y el bulbo está en
  proporción.
- **Controles que no funcionan como el real** (§15.3):
  - **Mechero:** se prende tocando la llave y sale directo la flama azul (`mechero()` en `termometro.js`). No se
    enciende con cerillo o chispa, y el anillo de aire no regula de amarilla a azul (`mechero_flama_amarilla` está
    oculta siempre).
  - **Agua:**
    - sí hay burbujas desde 80 °C y muchas al hervir;
    - falta el vapor sobre el vaso;
    - falta que el nivel baje al hervir mucho tiempo;
    - el menisco no se ve.
  - **Botones:** «Ojos a nivel» es un botón en la lectura de cerca. Debería estar en alternativos; la forma real es
    bajar la vista (arrastre).
- La calificación es del conjunto. El termómetro solo sería 4 · 4 · 4.

## Probeta (C) — 4 · 3 · 4

![Probeta: render contra fotos](fidelidad/probeta.webp)

- **Modelo:** PYREX 3022-100, según ficha.
- **Fotos:** probeta de vidrio de 100 mL (Praphai Donphaimueang, CC BY-SA 4.0) y probeta con base de plástico
  (dominio público).
- **Diferencias:**
  - la forma, la base hexagonal, el tope naranja y el menisco están bien;
  - las graduaciones del render son tenues: en la real son blancas o cafés, de alto contraste, y se leen a un metro;
  - «Ojos a nivel» es un botón fuera de alternativos, igual que en el termómetro;
  - la portada tiene rayas.

## pH (C) — 4 · 3 · 2

![pH: render contra foto](fidelidad/ph.webp)

- **Modelo:** tiras de 7 mm, sin marca. Foto: tiras NICE con su carta en el envase (SAHAYA RAJAN S, CC0).
- **Diferencias:**
  - la carta del render es un arcoíris parejo del 1 al 14;
  - las cartas reales tienen otro número de campos y otros colores según la marca (en la foto: 1–7 en tonos rojos y
    naranjas, 8–14 en verdes y azules);
  - `tiras-ph.json` reconoce que los 14 colores son «interpolación propia» (`verificar: true`), pero en pantalla no se
    dice.
- Ver «La carta de pH», abajo. La portada tiene rayas.

## Dinamómetro (C) — 4 · 3 · 3

![Dinamómetro: render contra fotos](fidelidad/dinamometro.webp)

- **Modelo:** Eisco PH0033C. Las medidas son estimadas: el propio json lo dice.
- **Fotos:**
  - dinamómetro escolar de tubo con tornillo de cero (Sobol2222, dominio público);
  - corte con el resorte y la escala (Zdeněk Chalupský, CC BY-SA 3.0);
  - dinamómetro de gancho (Briain, dominio público).
- **Diferencias:**
  - el tubo transparente con resorte visible es verosímil y existe en escuelas. Los de las fotos son metálicos con
    escala en la varilla interior;
  - falta confirmar largo, diámetro y escala contra la ficha de Eisco;
  - **cilindros:** no se encontró foto libre de los cilindros de masa con gancho. Queda sin calificar;
  - la portada tiene rayas.

## Clasifica y discute (C) — 4 · 3 · 3

![Clasifica: tarjeta pintada contra la foto real](fidelidad/clasifica.webp)

- **Referencia:** la foto real de Commons de la que sale cada tarjeta (levadura: ~delta, CC BY-SA 4.0).
- **Diferencia:** el pintado (Kuwahara) vuelve angulosas las células redondas de la levadura. En biología la forma es
  el dato: una célula redonda debe seguir redonda.
- La foto real ya se puede abrir junto a la tarjeta; eso salva la lectura.

## Accesorios (C)

### Mechero — 3 · 3 · 2

![Mechero: render contra fotos](fidelidad/mechero.webp)

- **Modelo:** Humboldt H-5835, según ficha.
- **Fotos:**
  - mechero con llave de gas (Amfeli, CC BY 4.0);
  - la llama de aire cerrado a abierto, en 4 pasos (Arthur Jan Fijałkowski, CC BY-SA 3.0);
  - mechero con tripié y tela (Zax71, CC0).
- **Diferencias:**
  - el tubo del render es corto y delgado para la base;
  - falta el anillo de aire visible y que funcione: la regla pone el mechero como ejemplo;
  - la llama amarilla existe en el modelo, pero no se usa.

### Soporte universal — 4 · 4 · 4

![Soporte: render contra fotos](fidelidad/soporte.webp)

- **Fotos:** soporte con nuez y pinza (Tsaenmai, CC BY-SA 4.0); soporte con anillo (Jens Kraglund, dominio público).
- Base, varilla, nuez, pinza y anillo coinciden en proporción y material.

### Vaso de precipitados — 4 · 3 · 3

![Vaso: render contra fotos](fidelidad/vaso.webp)

- **Modelo:** PYREX 1000-250, según ficha.
- **Fotos:** vaso PYREX de 150 mL (Unkky, CC BY-SA 2.5); agua con menisco (Cjp24, CC BY-SA 3.0).
- **Diferencias:**
  - la parte de arriba del vidrio sale blanca lechosa; el real es transparente hasta el borde, con el pico;
  - la escala blanca está bien.

### Gotero — 4 · 4 · 4

![Gotero: render contra foto](fidelidad/gotero.webp)

- Foto: frasco ámbar con gotero de vidrio (Ohiamjk, CC BY-SA 4.0).
- El frasco ámbar, la tapa de rosca con perilla negra y la etiqueta coinciden.

### Tiras de pH y cilindros

- **Tiras de pH:** como en la pieza de pH. La tira y su envase están bien; la carta es el problema.
- **Cilindros de masa con gancho:** sin foto libre. Si C tiene el producto a la mano, una foto propia sirve
  (licencia de Gato).

## La carta de pH

- **Hoy:** 14 colores interpolados por C dentro de intervalos con fuente (rojo ≤ 3, naranja-amarillo 4–6, verde 7,
  azul 8–10, violeta ≥ 11). Están en `plantilla/interactivos/ph/tiras-ph.json`, con `verificar: true`. En pantalla no se
  avisa: va contra §15.1 y contra la lección 9.
- **Propuesta (decisión razonable de A, Gato puede cambiarla):**
  - copiar la carta de un producto real que se consiga en México. Candidato: **Macherey-Nagel pH-Fix 0–14**, porque C
    ya usó papel MN como referencia. La carta viene impresa en la caja y en la ficha del fabricante; **no se abrió la
    ficha: verificar**;
  - nombrar en la carta la marca y la fuente («Colores de la carta pH-Fix 0–14, Macherey-Nagel»);
  - mientras no esté, poner en la carta, visible, **«Carta ilustrativa: usa la de tu envase»**. Lo mismo va en
    «Conocer».
- Es el pedido 1 a C.

## Portadas: líneas sueltas

- **Qué eran:** al guardar un WebP con transparencia, el codificador rellena los píxeles transparentes con el color de
  la orilla, estirado. En un visor sin transparencia (algunos celulares, vistas previas, redes) se ven como rayas. No es
  pintura ni restos de rótulos del 3D.
- **Herramienta nueva:** `node plantilla/modelos/kit/limpiar-portada.mjs <portada.webp>`.
  - Pone en negro lo que es transparente y vuelve a guardar (calidad 88).
  - `--revisar` solo cuenta los píxeles de raya: color a más de 20 px de cualquier píxel visible, por fila y por
    columna.

| Portada | Píxeles de raya | Estado |
|---|---|---|
| microscopio-demo (A) | 0 | limpia (no hizo falta) |
| estereoscopio (A) | 0 | **limpiada**; `exportar.sh` ya la limpia al reexportar |
| clasifica (C) | 0 | limpia |
| termómetro (C) | 0 | limpia |
| balanza (C) | 41 014 | pedido a C |
| probeta (C) | 8 350 | pedido a C |
| dinamómetro (C) | 3 650 | pedido a C |
| pH (C) | 1 509 | pedido a C |

## Qué arregló A

- Regla «Como en la vida real»: §15 del estándar y lección 8 (lecciones 9 a 11 renumeradas).
- Botón de luz del microscopio y del estereoscopio movidos a «Controles alternativos». Es un desplegable en la barra
  que abre hacia arriba (`kit/demo.css`, `.alt-mesa`).
- Portada del estereoscopio sin rayas, y la limpieza agregada a su `exportar.sh`.
- Herramientas `limpiar-portada.mjs` y `hoja-fidelidad.mjs`.
- **Noche del 9 dic:**
  - el microscopio se comparó con la ficha del VE-M5 y ya tenía sus medidas (calificación 4 · 4 · 4);
  - la columna del estereoscopio quedó cromada.
