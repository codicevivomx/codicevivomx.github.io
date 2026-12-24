# Templo Mayor, 1519 · tres estilos 3D · plan

Pregunta que contesta esta prueba: **¿el recorrido de Tenochtitlan puede ser todo en 3D?**
Una página: la cámara llega al Templo Mayor al atardecer y termina al pie de la escalinata, mirando hacia arriba.
Un botón cambia entre tres estilos en el mismo segundo y con la misma cámara. Sin personas.

La maqueta (`../maqueta.py`) y la página de fotos (`../pagina/`) no se tocan: son el respaldo.

## Fuentes nuevas (además de las de `datos.json`)

| Clave | Fuente | Qué da |
|---|---|---|
| **LTM2003** | López Luján, Torres y Montúfar, «Los materiales constructivos del Templo Mayor de Tenochtitlan», *Estudios de Cultura Náhuatl* 34, 2003, p. 137-166. [PDF](https://nahuatl.historicas.unam.mx/index.php/ecn/article/download/78657/69598/231830) | Tabla de la p. 150: huella, peralte, alfardas, sillares y estuco por etapa. Nota 45 (p. 155-156): escalinatas tardías. Pisos (p. 144-147). |
| **LLGL2014** | López Luján y González López, «Tierra, agua y fuego al pie del Templo Mayor», *Estudios de Cultura Náhuatl* 47, 2014. [PDF](https://nahuatl.historicas.unam.mx/index.php/ecn/article/download/77738/68784/228670) | P. 39: «más de cien peldaños». Tabla 6 (p. 42-43): qué llevaba cada mitad. |
| **INAH681** | INAH, boletín 681, 10 oct 2023. [PDF](https://www.inah.gob.mx/images/boletines/2023/681/Boletin%20681.pdf) | Cabeza de serpiente de 1.80 × 1 × 0.85 m con restos de ocre, rojo, azul, negro y blanco. |
| **INAH84** | INAH, boletín 84, 27 feb 2026. [PDF](https://inah.gob.mx/images/boletines/2026/84/Boletin_84.pdf) | Cabezas de serpiente «flanqueadas por braseros, en cada lado» (plataforma, etapa IVa). |

No se pudieron abrir: el artículo del color de López Luján y otros (journals.unam.mx, 403) y las guías del INAH (sin DNS).

## Contradicciones con `datos.json` (se reportan; `datos.json` no se cambió)

1. **Alto total.** La fuente da unos 45 m para el edificio. La maqueta usa 45 m solo para la pirámide y encima pone 14.7 m de
   capilla: queda en casi 60 m. **Aquí son 45 m en total**, de la plaza a la punta de las almenas.
2. **Peldaños.** `datos.json` supone un peralte de 0.40 m. LTM2003 mide de 19 a 33 cm de peralte y de 20 a 25 cm de huella.
   Aquí: 108 peldaños de 30.7 × 25 cm, que cumplen con «más de cien» (LLGL2014).
3. **Escalinata gris.** En las etapas tardías era de grandes bloques de basalto con un lechado de cal de 1 a 2 mm «para darle el
   típico color blanquecino» (LTM2003, nota 45). Aquí va encalada, y el basalto asoma donde la pisan.
4. **Plaza de tierra.** Era un enlosado de piedras «muy lisas», «resbaladizas como el hielo» (Torquemada, en LTM2003, nota 23),
   con lajas de 30 × 21 a 138 × 25 cm. Aquí es de lajas grises pulidas.

## Tabla de supuestos

| Elemento | Qué decidí | Por qué | Seguridad |
|---|---|---|---|
| Base, cuerpos, orientación, dos capillas, doble escalinata al poniente | 83.6 × 78 m, cuatro cuerpos, −5.6° | `datos.json` (LL2019, SP2000) | alta |
| Reparto de los 45 m | plataforma 1.1 · pirámide 33.2 · capilla 10.7 | que quepan más de cien peldaños de 31 cm | media |
| Inclinación de los cuerpos | 76° | hay «talud» en las fuentes, sin grados; retroceso total el de `datos.json` | **supuesto** |
| Remate de cada cuerpo | hilada saliente de 16 cm de alto | «remate superior» de 40 × 16 × 33 cm en la plataforma VII (LTM2003); se extiende a los cuerpos | media |
| Piedras saledizas en los flancos | sí, en hileras, de unos 30 cm | «piedras saledizas: flancos fragosos» (LLGL2014, tabla 6; LL2019, p. 210). Tamaño y separación, no | existencia alta; medida **supuesta** |
| Alfardas | talud + dado casi vertical arriba, moldura doble de basalto | «doble inclinación», «dado», «moldura doble» en la etapa VI y la Casa de las Águilas 4 (LTM2003). El alto del dado (4.2 m), no | forma media-alta; medida **supuesta** |
| Largo que sale la escalinata | 7.3 m (`datos.json` supone 9) | sale de 108 huellas de 25 cm | media |
| Capillas: lugar | a 6 m del borde, en el eje de cada escalinata | en la etapa II la piedra y el chac mool están a la entrada, junto a la escalinata. `datos.json` las pone al fondo, sin fuente | **supuesto** |
| Capillas: forma | muro, cornisa, techo alto apenas inclinado y almenas; jambas y dintel de madera | «cubiertas de madera muy bien labrada» (Torquemada) y jambas de 201 × 68 × 27 cm (etapa II), en LTM2003. El perfil del techo, no | **supuesto** |
| Almenas | lisas, con un escalón | llevaban nubes, ollas, llamas y caracoles (LLGL2014), pero sin dibujo ni medida: no se inventan | existencia alta; forma **supuesta** |
| Color de las capillas | sur, rojo; norte, blanco con franjas azules verticales | `datos.json` (LL1993) | media |
| Cuerpos blancos | cal bruñida | «muy bien encaladas, blancas y bruñidas» (Torquemada, en LTM2003, nota 32) | media-alta |
| Cabezas al pie de las alfardas | 0.85 m de ancho, 1.0 de alto y 1.35 a la vista | la de INAH681; `datos.json` usa las de la etapa IVb (0.7 de alto) | lugar alta; medida **supuesta** |
| Cabezas: detalle | norte, con anillos; sur, con escamas y plumas | LLGL2014, tabla 6 | media |
| Cabezas: color | basalto con restos de rojo, ocre, azul, blanco y negro | INAH681; qué color va en qué parte, no | reparto **supuesto** |
| Serpientes ondulantes | azul al norte, ocre al sur, 6.6 m, en la plataforma | `datos.json` (LLA2011), medidas de la IVb | media |
| Braseros | mampostería con estuco; con moño rojo los del sur | LLGL2014, tabla 6 e INAH84. Los del norte llevaban el rostro de Tláloc: van lisos | existencia alta; medida, lugar y fuego **supuestos** |
| Tzompantli | plataforma y postes vacíos | no se representan restos humanos | omisión a propósito |
| Edificios cercanos | los de `datos.json`, con talud y cornisa | sus formas ya iban en gris | **supuesto** |
| Ciudad, chinampas y orillas | simplificadas, con las zonas de `datos.json` | fondo | **supuesto** |
| Sierra | relieve real (INEGI/SRTM); nieve en los dos volcanes | `../relieve/`. Nieve y vegetación de 1519, no | forma alta; nieve **supuesta** |
| Escala de las cabezas grandes | 1.25 veces la de INAH681 | que se lean junto a una escalinata de 45 m; sigue dentro del orden de las halladas | **supuesto** |
| Casa de las Águilas | planta en L con cuartos y pórtico simplificado | `datos.json` da lugar y tamaño; los cuartos, no | **supuesto** |
| Templos Rojos y ocho adoratorios | talud, cornisa y almenas lisas; rojo los dos primeros | nombre y lugar en `datos.json`; el alzado, no | color media; forma **supuesta** |
| Techo de Ehécatl | cono de paja | lo usual en las láminas; `datos.json` da la planta redonda | media |
| Humo y fuego a esa hora | diez braseros encendidos, suben de fuerza al bajar el sol | los braseros se sabe que estaban; que ardieran a las 16:40, no | **supuesto** |
| Nubes y bruma | cúmulos al oriente, cirros, neblina baja del lago | noviembre es seco: cielo limpio con nube de tarde | **supuesto** |
| Hora | 16:37 a 16:50, hora solar, 18 nov (gregoriano) de 1519 | `fuentes/sol.mjs`: el sol entra 30° de lado, a 12° y luego 9° de alto | alta |

## Cómo se arma

1. `fuentes/modelo.py` (numpy y OpenVDB, sin abrir Blender): una sola geometría maestra, con dos juegos de coordenadas (luz y
   metros sobre la superficie). Las cabezas se esculpen por volúmenes (`esculturas.py`) y se aligeran con gltfpack.
2. `fuentes/hornear.py` (Blender, Cycles): sol en dos posiciones, oclusión, fuego, y cielo con rebote de color.
3. `fuentes/texturas.py`, `cielo.py` y `pinta.py`: texturas y cielos propios por procedimiento. Ninguna imagen ajena ni de IA.
4. `fuentes/sana.py` cura las juntas: los puntos que quedaron dentro de otra pieza salen negros y toman la luz de sus vecinos.
5. `fuentes/empaca.py`: malla cuantizada en `datos/malla.bin` (la abre el navegador, sin librerías). Quita las caras que la cámara
   nunca mira de frente; la maestra queda completa en `modelo.npz`, fuera del repo. La ciudad va en gajos: no se dibuja lo que
   queda fuera del cuadro. Las cabezas de serpiente tienen tres tamaños de detalle y el relevo es un fundido de 0.7 s.
6. `escena.js` dibuja con WebGL2 directo: no hace falta three (se ahorra más de 1 MB). Lo común se carga una vez; cada estilo trae
   sus sombreadores (`sombras/estilo-*.frag`), su cielo y sus texturas.
7. `fuentes/vista.py` dibuja los **mismos** sombreadores y datos sin abrir Chrome, para corregir en segundos. No usa el semáforo
   (no es Chrome ni Blender, tarda de 2 a 5 s). La revisión que cuenta sale de Chrome con `captura-estilos.mjs`.
8. `fuentes/fijas.py`: las seis vistas fijas de cada estilo, para aparatos sin 3D y para «reducir movimiento».

**Por qué son tres direcciones y no tres filtros**
- **A · Pintura en movimiento:** cada pincelada vive en la superficie y toma **un solo color**, el de la luz en su centro. Los bordes
  de sombra salen a brochazos. Las orillas llevan pinceladas propias que se salen del canto.
- **B · Película animada:** planos limpios, sombra de color, cantos encendidos, cielo compuesto.
- **C · Realista:** cal, basalto y laja con relieve fino, escurrimientos, exposición de cámara y aire.

## Prueba de arcilla (entrega 2)

Un solo gris, luz final, en `vueltas/arcilla/`. Lo que vi y lo que corregí:

| Cuadro | Nota | Defecto más grave | Arreglo |
|---|---|---|---|
| 9 s | 8 | la plaza se ve muy lisa | variación de laja y humedad en cada estilo |
| 17 s | 9 | ninguno grave: el talud y la sombra de la alfarda dan el volumen | — |
| 24 s | 8 | el cuerpo de la serpiente ondulante parece tubo | escamas dibujadas en el material |
| 30 s | 9 | de frente, los peldaños se funden (el sol pega parejo en los peraltes) y la cabeza quedaba donde van los mandos | rincón oscuro y tono por peldaño en el material; cámara 1.8 m más atrás |
| 30 s, celular | 9 | ninguno grave | — |

## Luz y cámara (entrega 3)

- El sol entra de lado: la cara poniente queda cálida, la norte en sombra azul y cada edificio tira una sombra larga en la plaza.
- Entra con lente cerrada (30°), como de teleobjetivo, y la abre al bajar (67° al pie): el templo empieza grande y termina encima.
- La cámara nunca pasa a menos de 1.2 m de una pieza (revisado cada décima de segundo).
- La escena se encuadra arriba de los mandos: en celular, la cabeza de serpiente del final se ve completa.

## Conteos (sin medir velocidad)

Rendimiento **sin medir**: lo pendiente está en `docs/medidas-pendientes.md`. Esto solo cuenta.

| Estilo | Triángulos, lo más en el recorrido | Llamadas | Descarga | Texturas más grandes | Memoria de video (calculada) |
|---|---|---|---|---|---|
| A · Pintura | 149 992 (a los 19.3 s) | 31 | 3.4 MB | luz 2048², cielo 4096 × 1638 | 153 MB |
| B · Animada | 143 292 | 30 | 2.8 MB | luz 2048², cielo 2560 × 1024 | 131 MB |
| C · Realista | 143 292 | 30 | 3.9 MB | luz 2048², cielo 4096 × 1638 | 159 MB |
| Tope del encargo | 150 000 | 200 | 8 MB | — | — |

- Triángulos calculados cada décima de segundo a 1920 × 1080; Chrome, cada medio segundo, da 146 608 en A y 139 908 en B y C.
  En celular (390 × 844), A llega a 146 561. **A va justo contra el tope:** cualquier pieza nueva obliga a quitar otra.
- La memoria de video no tiene tope en el encargo, pero en un celular modesto es lo primero que revisaría.
- Descarga: 2.5 MB son comunes; al cambiar de estilo solo se bajan de 0.1 a 1.3 MB más.

## Si se amplía a la ciudad completa

**Recomiendo A · Pintura en movimiento.** Es la que mejor perdona lo simple: una casa de caja con brochazos se ve pintada; en C se ve
falsa. También es la más honesta con lo supuesto (una pintura se lee como interpretación) y la que más se parece a las vistas pintadas
de la página actual. **Condición:** medirla antes en un celular real, porque es la que más trabajo le da a la tarjeta. Si no llega a 30 cuadros,
la opción es B, la más ligera. C la guardaría para el Templo Mayor solo.

| | Estimado | De dónde sale |
|---|---|---|
| Paradas que faltan | 6 nuevas (palacio, Iztapalapa, calzada, acueducto, chinampas, lago) y 2 por completar (ciudad, entrada) | tabla de `../prueba-3d/RECORRIDO.md` |
| Trabajo | de 6 a 8 horas mías, en un solo estilo, más la fila del semáforo | esta escena, con motor y tres estilos desde cero, llevó unas dos horas después del plan |
| Blender | unos 8 turnos de 5 minutos | este horneado tardó 150 s |
| Descarga | 3.4 MB al abrir y cerca de 1 MB más por parada: de 10 a 12 MB en total | aquí la malla pesa 1.5 MB y la luz 0.5 MB |

**Qué se perdería**
- **La vida:** las vistas pintadas pueden llevar gente, mercado y canoas; aquí no hay personas.
- **Ver todo de cerca:** A ya está en el tope de triángulos. La ciudad tendría que cargarse por zonas, y el detalle como el de las serpientes
  cabría solo en dos o tres lugares.
- **Andar libre:** la luz está horneada a una hora y las caras que el recorrido no ve se quitaron. Es un vuelo guiado, no un mundo abierto.

## Riesgos

| Riesgo | Qué haré |
|---|---|
| Desde el pie, el borde de la cima tapa las capillas | capillas cerca del borde, cámara final a unos 8 m del primer peldaño |
| Peldaños vistos desde abajo = rampa rayada | canto redondeado y gastado, juntas y tonos por bloque |
| Peso | luz común a los tres; lo lejano lleva la luz por vértice |
| Celular real sin medir | por orden de Gato las medidas se posponen: queda en `docs/medidas-pendientes.md` como «rendimiento sin medir» |
| Fila larga del semáforo | geometría y texturas se calculan sin Blender; cada turno trae todo listo |
