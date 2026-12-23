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
| Hora | 16:37 a 16:50, hora solar, 18 nov (gregoriano) de 1519 | `fuentes/sol.mjs`: el sol entra 30° de lado, a 12° y luego 9° de alto | alta |

## Cómo se arma

1. `fuentes/modelo.py` (numpy y OpenVDB, sin abrir Blender): una sola geometría maestra, con dos juegos de coordenadas (luz y
   metros sobre la superficie). Las serpientes se esculpen por volúmenes y se hornean a una pieza ligera.
2. `fuentes/hornear.py` (Blender, Cycles): sombra del sol en dos posiciones, oclusión, y cielo con rebote de color.
3. `fuentes/texturas.py`: texturas propias por procedimiento. Ninguna imagen ajena ni de IA.
4. `fuentes/armar.mjs`: malla con meshopt y texturas WebP en `datos/`.
5. `escena/*.js`: tres.js del repo. Lo común (malla, luz, cámara) se carga una vez; cada estilo trae sus texturas, cielo y sombreador.

**Por qué son tres direcciones y no tres filtros**
- **A · Pintura en movimiento:** cada pincelada vive en la superficie y toma **un solo color**, el de la luz en su centro. Los bordes
  de sombra salen a brochazos. Las orillas llevan pinceladas propias que se salen del canto.
- **B · Película animada:** planos limpios, sombra de color, cantos encendidos, cielo compuesto.
- **C · Realista:** cal, basalto y laja con relieve fino, escurrimientos, exposición de cámara y aire.

## Riesgos

| Riesgo | Qué haré |
|---|---|
| Desde el pie, el borde de la cima tapa las capillas | capillas cerca del borde, cámara final a unos 8 m del primer peldaño |
| Peldaños vistos desde abajo = rampa rayada | canto redondeado y gastado, juntas y tonos por bloque |
| Peso | luz común a los tres; lo lejano lleva la luz por vértice |
| Celular real sin medir | se mide con CPU ×4 y sin tarjeta de video, y se dice |
| Fila larga del semáforo | geometría y texturas se calculan sin Blender; cada turno trae todo listo |
