# Método pieza por pieza (desde 29 nov 2026) — leer al empezar cualquier sesión del taller

> Desde el 3 dic 2026 este archivo vive en el repo (`docs/`) y es la fuente de verdad. Claude Code lo actualiza al
> cerrar cada pieza o zona. En claude.ai (proyecto) queda solo una copia de resumen.
>
> Primero van las [reglas de Gato](../CLAUDE.md): si algo de aquí las contradice, ganan ellas. **Hoy solo se trabaja la pieza modelo, el mechero**, salvo encargo de
> Gato. Lo que sigue por fechas es historia: que diga «aprobado» un modelo no quiere decir que la pieza esté aprobada.

## Por qué
El fin de semana del 28-29 nov se gastó casi todo el uso semanal de Pro: se trabajó sin rumbo fijo
(probar estilos sobre el taller completo, rehacer, volver a probar) y en un solo chat larguísimo.
Desde ahora: rumbo definido, una pieza a la vez y nada entra al taller sin aprobación.

## Estilo decidido (no se vuelve a discutir salvo que Gato lo pida)
- Look Ghibli en 3D = **render ilustrado (NPR) pintado**: 3 tonos con orilla de pincel, sombras de color
  saturadas, luz de borde, colores reales del objeto, metal pintado (matcap), contorno de color solo en
  lo tocable, lo impreso siempre nítido. Ni fotorrealista (PBR) ni plano tipo vector.
- Formas «gorditas»: exagerar la forma, nunca los datos (regla de realismo).
- Follaje con tarjetas pintadas, masas de color, translucidez, ninguna hoja negra.
- Todo esto está en la skill `modelado-ghibli-blender` y en `plantilla/modelos/kit/` (rama taller/lote-2-8).

## Pipeline de aprobación
1. **Laboratorio** (`Documents\codice-blender\laboratorio\`, fuera del repo): Claude Code modela UNA pieza
   con la skill y el kit; capturas NPR desde la cámara del taller, a 400 px y grande, + lista de revisión.
   Script por pieza en `laboratorio\pruebas\prueba_npr_<pieza>.py`; funciones nuevas ahí, el kit no se toca sin
   preguntar.
2. **Gato aprueba** o pide cambios (todos los comentarios de una captura en un solo mensaje; máx. 3 vueltas).
3. **Integración por zona**: cuando todas las piezas de una zona están aprobadas, se meten juntas al taller
   con un solo rehorneado (~20 min). Luego claude.ai conecta la página y Gato revisa en su cel.
   docs/temas.md se marca en la integración, no antes.
- **Piezas grandes (piso, paredes, portón):** en el laboratorio van como muestra (p. ej. piso 2 × 2 m, un tramo
  de pared con ventana) con la luz de tarde del taller y una pieza aprobada encima como referencia de escala.

## Orden de piezas
1. Herramientas: cronómetro, computadora, altímetro — **las tres aprobadas (3 dic). Falta integrar la zona.**
2. Mesa de experimentos + diorama.
3. Objetos de la Entrada: bici, cubeta, escoba, maceta, tapete, calendario (bugambilia e hiedra aprobadas).
4. Muebles grandes: banco, anaqueles, tablero, pizarrón.
5. Cascarón: paredes, piso, portón, ventanas.
6. Exterior, biblioteca, lonas; al final Griseldo y Chikis.

## Estado al 3 dic (noche)
- Lote 2.10c **con push** en taller/lote-2-8 (730a4fc, d3428ed, 9e00c13). `css-prensa.txt` sin rastrear, no es de Code.
- Herramientas con la skill, aprobadas, en el laboratorio (sin repo ni commits):
  - Computadora: `pruebas\prueba_npr_computadora.py` (+ .blend en pruebas\computadora\). Héroe 9 504 tri,
    lejos 498 tri / 2 dc. Caja almohada gris pizarra oscuro (30343C), bisel metal pintado, botón central coral,
    correas `correas_familia()` (función compartida). Pantalla, UV, nodo y origen sin cambio. Reproducible al píxel.
  - Altímetro: `pruebas\prueba_npr_altimetro.py` (+ pruebas\altimetro\). Héroe 9 597 tri, lejos 648 tri / 2 dc.
    Bisel giratorio grueso con tazón interior (deja ver la banda roja 0-1), marcador coral en las 12, mismas correas.
    Carátula, `altimetro_aguja` (pivote) y origen sin cambio.
  - Pendiente al integrar: comprobar que las puntas de las correas (hasta 7 mm detrás de la caja) caben con la
    separación real del tablero.
- **Microscopio** (piloto escolar, `docs/microscopio-tutorial.md`): **aprobado 3 dic, en el laboratorio** (sin repo
  ni commits del modelo). `pruebas\prueba_npr_microscopio.py` (+ pruebas\microscopio\microscopio-npr.blend).
  Proporciones reales (~33 cm), solo los controles al 120 %; crema FFF4D6, platina negro mate, coral D9694F en el
  interruptor. Revólver invertido (4× en uso al frente), una pinza en el carro, condensador colgado de la platina.
  22 partes con nombre `micro_*` y pivote en su eje; eje óptico en x = y = 0. Héroe 23 571 tri; con el detalle de
  cerca que pidió Gato después (grabados reales 4×/0.10 … 100×/1.25 oil, tornillos de la platina, resorte de la
  pinza): 24 797 tri.
  - Pendiente al integrar: hoy son 48 dc (grabados, bandas y lentes con material propio): bajar con atlas o color
    por vértice; versión de lejos si la página la necesita.
- **Demo del microscopio** para la secundaria (nombre provisional **Amoxtli**), rama `demo/microscopio`, **sin push**:
  página autónoma `plantilla/interactivos/microscopio-demo/` (three r187 copiado, Instrument Sans local, rutas
  relativas, nada externo); modelo `plantilla/modelos/microscopio/microscopio.glb` (gltfpack, 130 KB, 48 dc; se
  regenera con `fuentes/exportar.sh` desde el .blend del laboratorio).
  - Hecho (3 dic): controles directos en el 3D con zonas de toque e inercia (tornillos, revólver con encaje, carro,
    diafragma, luz); ocular en vivo y modo «Mirar por el ocular» (transición, campo + encuadre 3D de los controles,
    guía coral con flecha); fichas en 3 líneas (para qué sirve / cómo se usa / error común); «Guíame» en 6 pasos;
    cajón de laminillas con 3 muestras dibujadas (cebolla, mejilla, hoja); estilos A/B y paleta añil y grana
    (claude.ai); versión sin internet para USB (`fuentes/empaquetar-usb.mjs` → `Documents\microscopio-usb`).
  - Hecho (5 dic): modelo con más detalle (`microscopio-detalle.glb`, el anterior se conserva), laminillas más
    reales y deslizador «Dibujo ↔ Foto real» con 5 fotos de Commons (créditos en `fotos/creditos.json`).
  - Hecho (7 dic): laminillas fase 1 (planos, «Señalar», guía) y fase 2: charco, sangre, yogur y nopal, con 7 fotos
    reales CC (9 laminillas en el cajón). Detalle en `docs/microscopio-tutorial.md` («Demo»).
  - Pruebas: `fuentes/captura-demo.mjs` (cel emulado 412×915 y 1280×720, toques y arrastres reales).
  - Hecho (21 dic, fusionado en #89): Tlahcuilo etapa 1. El dibujo del modelo lo lleva
    `kit/tlahcuilo.js` en dos niveles (ligera con `microscopio-ligera.glb`, alta con `microscopio-alta.glb`, los paquetes de C), con
    selector Auto · Ligera · Alta en la barra. Estado y pendientes en `docs/tlahcuilo.md` §11.
  - Hecho (21 dic, rama `motores/tlahcuilo-2`, sin fusionar): Tlahcuilo etapa 2. Nivel deluxe (`microscopio-deluxe.glb`) con
    la tinta dibujada en pantalla y el cono de luz (`kit/tinta.js`); selector Auto · Ligera · Alta · Deluxe. Arreglos de
    la revisión del coordinador (óvalos de tinta, cromo de ligera, luz bajo la platina). El 22 dic: paquetes de C con
    moleteado y 14 bits (`71f4165`), «célula encontrada» conectada, alta sin facetado, «calcas» en deluxe (grabados y
    laminilla sin tinta de pantalla) y hoja rehecha en `docs/fidelidad/tlahcuilo-hoja/`. Estado, pruebas, pendientes
    y propuesta de carga en `docs/tlahcuilo.md` §12; guía del PR en `docs/pr-tlahcuilo-2.md`.
  - Hecho (22 dic, rama `motores/maitl-2`, sin fusionar): Maitl etapa 2, controles. Siete controles del microscopio pasan
    a `kit/maitl-controles.js` (fricción por dato, muescas, topes con un aviso por llegada, forzado). Los números de
    sensación son de prueba hasta la hoja de tacto de Gato (`docs/maitl-controles-hoja.md`). Estado en
    `docs/maitl-tacto.md` §4 y `docs/pr-maitl-controles.md`.
  - Hecho (23 dic, rama `motores/tlahcuilo-retoques`, empujada, sin PR): retoques de Tlahcuilo. Vernier Y,
    graduación de la micrométrica y etiqueta de mejilla visibles en los tres niveles, con prueba; vidrio en dos pasadas;
    sombra de la mesa (`kit/sombra.js`); cambio de calidad sin esperas y `probar-cambio-nivel.mjs`; tinta de deluxe
    en la variante C (un solo valor en `kit/tinta.js`); Deluxe se recuerda en Ajustes; aceite del gotero ya no sale pálido. Estado en `docs/tlahcuilo.md` §13 y
    `docs/pr-tlahcuilo-retoques.md`.
  - Pendiente: celular real e iOS/Safari; elegir A o B; versión de doble clic sin servidor (necesita un empaquetador
    como esbuild, no se pudo instalar); fotos reales que faltan (cebolla 4×, mejilla 4× y 10×, hoja 4×: de la escuela); bajar
    dc con atlas si se integra al taller.
- **Kit común + estereoscópico** (7 dic, rama `demo/microscopio`, sin push):
  - El kit está en `plantilla/interactivos/kit/`: datos (lee la forma del carril C), condiciones, resaltado y ficha,
    Guíame, Ponte a prueba y reto, evidencia y perillas.
  - El microscopio ya corre sobre el kit y su suite sigue en verde.
  - El estereoscópico escolar (Velab VE-S1: 20×/40×, dos oculares, luz de arriba y de abajo, placa blanca, negra o de
    cristal) es el primer instrumento hecho con modelo + archivo de datos + kit.
  - Lleva 4 muestras enteras (hormiga, hoja, chía, moneda) con foto real CC.
  - Cómo se arma uno nuevo: `docs/estandar-instrumentos.md` («El kit»). Decisiones y pendientes: `docs/carriles/A.md`.
- Capturas: `laboratorio\capturas\{cronometro,computadora,altimetro,microscopio,lote-2-10c}\`.
- Página: falta revisar en el cel el follaje nuevo y la mancha de sol.
- Pesos a vigilar (encargo chico aparte): exterior.glb 430 KB, detalle-entrada.glb 580 KB (malla de viento sin
  cuantizar), mobiliario-luz.webp 332 KB (> 300).
- Siguiente: integración de la zona de herramientas (plan: sábado 5 dic con Max) → mesa de experimentos + diorama.

## Estado al 7 dic (carril A: kit v3 de instrumentos)
- Microscopio, estereoscópico, balanza y termómetro con el **kit v3** («que un alumno nuevo lo use sin ayuda»): cámara
  con límites, «Ver todo», doble toque y regreso automático; Guíame con palabras del objeto real y flecha sobre la
  pieza; botones con texto; recorrido inicial de 3 tarjetas; sonidos reales CC0; estilo A público.
- Estereoscópico: en los oculares, el campo arriba y el instrumento 3D abajo (perillas con el dedo); muestras con foto
  real explorable (hormiga, chía, hoja con pelos en estrella y penca de nopal).
- Todo instrumento nuevo pasa la **prueba del alumno nuevo** (`docs/estandar-instrumentos.md`, §3).

## Estado al 8 dic (carril A: correcciones de la prueba en cel)
- Oculares de cerca (estereoscópico y microscopio): el 3D de abajo encuadra todos los controles, gira con el dedo y
  ningún mensaje pide tocar algo que no se ve (probado en 360, 390 y 412 de ancho).
- **Regla de muestras** en el estándar: solo entra una muestra con foto real libre de 2500 px o más, 1500 px útiles y
  explorable. Microscopio: el nopal cambió por la epidermis de **maguey morado**; fotos nuevas de cebolla 40×, mejilla,
  sangre y charco 10×. Estereoscópico: hormiga obrera del USGS (dominio público) en lugar de la de AntWeb.
- **Zoom de verdad**: fotos reales en mosaico multirresolución (`kit/mosaico.js`, `kit/visor-mosaico.js`,
  `hacer-mosaico.mjs`); solo se baja lo que se ve (20–350 KB por muestra en cel).
- **Sonidos para audífonos**: menos agudos, volumen parejo, sin ráfagas, volumen en 60 % con su panelito.

## Estado al 9 dic (carril A: blindaje en celular)
- Los 4 instrumentos de `demo/microscopio` (microscopio, estereoscópico, balanza, termómetro) llevan el **blindaje
  en celular** (estándar §13): aviso de error en pantalla desde el arranque, lienzos seguros, vigías de campo negro
  y de vista 3D vacía, y Guíame probado de principio a fin en 390 × 844 @3. La **probeta** (rama del carril C) queda
  pendiente: los 5 cambios están en `docs/carriles/A.md`.
- Sin verificar en un celular real: el aviso está para eso (la captura dice qué falló y en qué equipo).

## Estado al 9 dic (carril A: acabado común y auditoría)
- **Estándar §14 «Acabado común»**: lo que debe tener todo modelo (materiales `cv_*`, cantos gastados, contorno, detalle,
  portada pintada de Blender) y cómo se revisa con `captura-acabado.mjs`. Referencia: el microscopio con detalle.
- **Estereoscópico** subido a ese nivel (tornillos, cantos gastados, grabados, logo) y con portada nueva de Blender.
- **Auditoría** de los 5 instrumentos de `main` contra el estándar (`auditar-estandar.mjs`, tabla en
  `docs/carriles/A.md`). Pendiente del carril C: blindaje de la probeta, una palabra partida en el termómetro,
  contraste del vidrio y acabado de la balanza (`docs/carriles/C.md`). Niveles: por dirección (`?nivel=`).

## Estado al 7 dic (carril C: instrumentos y material de laboratorio)
- **21 piezas sin aprobar todavía** (cuatro encargos en modo noche, rama `instrumentos/piezas`, sin push): balanza,
  probeta, mechero, vaso de precipitados, matraz Erlenmeyer, embudo con papel filtro, soporte universal, agitador,
  tiras de pH, frasco gotero, termómetro, calorímetro y, del cuarto encargo, cápsula de porcelana, tripié, pinzas
  para crisol, prensa hidráulica de jeringas, dinamómetro, prisma, espectroscopio, multímetro y circuito sencillo. Tablero, decisiones y pendientes: `docs/carriles/C.md`.
- Se construyen completas desde el repo (no hay `.blend` en el laboratorio):
  `bash plantilla/modelos/balanza/fuentes/exportar.sh <id>` → `.glb`, portada y `capturas/`. Ninguna pieza atraviesa a otra.
- Investigación con fuente en `plantilla/modelos/<id>/datos.json`; datos del estándar y movimientos en
  `plantilla/datos-instrumentos/<id>.json`; sustancias en `sustancias.json`; dos prácticas con contenidos SEP en
  `plantilla/datos-instrumentos/practicas/` (separar una mezcla —ya con cápsula, tripié y pinzas—, medir el pH).
- **Quinto encargo (7 dic):** los 242 pasos de Guíame y de cuidado de las 21 piezas ya los evalúa el kit (revisor:
  `plantilla/datos-instrumentos/revisar-condiciones.mjs`, 0 fallas); circuito con foco #1533 de 0.15 A y LED para la
  conductividad; **balanza armada con el kit** en `plantilla/interactivos/balanza/` (suite 62 de 62, arranque 2.8 s
  y 458 KB en cel lento simulado). Unida con main (ya trae el kit):
  suite 62 de 62 sobre la rama unida. Sin probar en teléfono real.
- **Sexto encargo (7 dic):** **termómetro armado con el kit** en `plantilla/interactivos/termometro/` (lectura del
  menisco a la altura de los ojos, agua que se calienta hasta 93 °C, errores con consecuencia, Guíame de 12 pasos,
  tres retos; suite 65 de 65, arranque 2.4 s y 560 KB en cel lento simulado). Sin probar en teléfono real.
- **Octavo encargo (7 dic):** tres piezas más para las prácticas nuevas: calorímetro de lata con alimento, el clavo y
  el cobre (color del sulfato calculado con Beer-Lambert) y el calentador solar de dos latas. Van 24 piezas.
- **Noveno encargo (8 dic):** la balanza muestra cada muestra apoyada en el platillo (prueba nueva en 360/390/412);
  **probeta armada con el kit** en `plantilla/interactivos/probeta/` (verter con el vaso, gotero, menisco a la altura
  de los ojos, volumen de una piedra por desplazamiento, errores con consecuencia, Guíame de 13 pasos, dos retos;
  suite 97 de 97 en 360, 390 y 412). 57 fuentes en fragmento abiertas: 16 pasan a leídas (2 decían otra cosa y se corrigieron), más la gota de USP; el resto no abrió o no se pudo leer
  (detalle en `docs/carriles/C.md`). Sin probar en teléfono real.
- **Décimo encargo (8 dic):** **pH armado con el kit** en `plantilla/interactivos/ph/` (vinagre, limón, agua, agua
  con jabón y bicarbonato con tiras y gotero; carta de colores de cerca; neutralizar el vinagre con bicarbonato hasta
  que la tira marque 7, con burbujas de CO₂; errores con consecuencia, Guíame de 16 pasos, dos retos; suite de 104 pruebas en 360, 390 y 412 y compu: 101 bien; las 3 restantes fallaron por la condición de la prueba, no por la página (Guíame terminó los 16 pasos sin errores en los tres anchos)).
  Detalle y lo que le faltó al kit en `docs/carriles/C.md`. Sin probar en teléfono real.
- **Undécimo encargo (9 dic):** **peso y masa armado con el kit** en `plantilla/interactivos/dinamometro/` (poner el
  cero, colgar objetos y leer newtons, pasarlos a la balanza de triple brazo y comparar: cada kilogramo pesa 9.8 N;
  errores con consecuencia, Guíame de 12 pasos, dos retos, tabla con N/kg). Detalle, lo que le faltó al kit y lo que
  hay que verificar en la escuela en `docs/carriles/C.md`. Sin probar en teléfono real.
- **Duodécimo encargo (9 dic):** probeta, pH y dinamómetro con el **blindaje** del kit (lo pendiente de la probeta
  en el estado del carril A queda hecho; suites 98/98, 105/105 y 82/82). **«Clasifica y discute» (bio-5)** armado con el
  kit en `plantilla/interactivos/clasifica/`: 12 organismos con foto real en el visor y tarjetas pintadas, grupos con
  criterio, árbol de parentesco contra uno de consulta y la euglena como caso difícil; Guíame de 12 pasos, un reto;
  suite 87 de 87 (Guíame completa en 390 × 844 @3, 360 y 412). Lo que hay que verificar, en `docs/carriles/C.md`.
  Sin probar en teléfono real.
- **Decimoquinto encargo (10 dic):** Guíame «un paso, una acción» (§3) en balanza, termómetro, probeta, dinamómetro,
  pH, mechero y vacunas, con la cámara a la pieza del paso y `aLaVista()` revisado a 360/390/412 @3; suites completas
  pasan. **Separación de mezclas (qui-3)** armada con el kit en `plantilla/interactivos/separacion/` (43 pasos, 13 errores
  con consecuencia, calidad automática); ligera y media 50/50, Guíame en alta 20/20; arranque por medir con la PC libre. Detalle en
  `docs/carriles/C.md`. Sin probar en teléfono real.
- **Decimosexto encargo (11 dic):** **Prensa hidráulica de jeringas (fis-6)** armada con el kit en
  `plantilla/interactivos/prensa-jeringas/`: Guíame de 40 pasos de una acción (§3 desde el inicio), 8 errores con
  consecuencia, Arquímedes con el dinamómetro del soporte, 6 aparatos Pascal/Arquímedes, 3 retos; jeringas de 10 y
  50 mL modeladas; suite 163 de 163 (Guíame a 360/390/412 @3 con blindaje). Portada de la separación sin píxeles
  sueltos. Detalle y «verificar» en `docs/carriles/C.md`. Sin probar en teléfono real.
- **Decimoséptimo encargo (11–12 dic) · Pulido C:** las 9 piezas se usan libres y cómodas a 360 px: émbolo con tope en
  la prensa, «Ver todo» ajustado a la franja libre (prensa, separación, mechero), cerillo fácil de tomar, rótulos sin
  encimarse (pH, dinamómetro, prensa), un panel a la vez en el dinamómetro, vacunas con el microscopio 3D real y fotos
  de microscopio electrónico (CDC, dominio público), 10 sonidos propios CC0. Las 9 suites pasan completas. Detalle,
  «verificar» y pedidos a A en `docs/carriles/C.md`. Falta la prueba de Gato en su cel.
- **Decimoctavo encargo (12 dic) · Gestos reales:** `kit/gestos.js` (inclinar, giro circular, raspar, pellizcar, modo fino
  con lupa; con vibración) estrenado solo en la **separación**: cuchara y vasos que se llevan e inclinan, piseta que se
  aprieta, cerillo que se raspa, llave y collarín que giran, pinzas con pellizco de dos dedos; Guíame de 44 pasos. Prueba
  de uso real a 360 @3 con gestos (48 de 48, con video de cada gesto) y suite 50 de 50. Las demás piezas esperan a que
  Gato apruebe los gestos en su cel. Detalle en `docs/carriles/C.md`.
- Pendiente: aprobación de Gato con las capturas, medir el material real de la escuela, copiar los colores de la
  carta de pH del envase (los del modelo no son de un fabricante) y armarlas con el kit cuando A lo extraiga.

## Cómo trabajar para ahorrar uso
- **Una sesión nueva por fase o por zona**; este documento + `docs/fase2-arte.md` dan el contexto.
- En Claude Code, `/clear` entre tareas distintas.
- Mandar pocas capturas (la comparativa a 400 px basta para decidir; la grande solo si hay duda).
- Decisiones de rumbo primero en papel (2-3 líneas), luego producir.
- Al cerrar una pieza o zona, Claude Code actualiza «Estado» en este archivo (en el mismo commit de la integración).

## Estado al 12 dic (carril A: pulido de uso)

- Kit: toques (§17.1), un panel a la vez, etiquetas 3D sin encimarse, «Ver todo» que encuadra todo, portada con
  «Empezar» entero a 360 × 640, un sonido por objeto y revisión de uso real (§17.7, `revision-uso.mjs`).
- Microscopio y estereoscópico: revisados en «Usar» sin Guíame a 360 × 640; foto real en todos los aumentos (prestada
  y con nota donde falta) y dibujo de las laminillas con el detalle fino también en un cel.
- Falta: que C adopte las piezas del kit en prensa y mechero y quite sus copias de muestras (ver `docs/carriles/A.md`).

## Estado al 13 dic (carril A: ronda 2 del pulido)
- Microscopio: cebolla, sangre, hoja y maguey con la foto real dentro del campo en cada objetivo (escala por foto en
  `fotos/creditos.json`); mejilla, yogur y charco siguen con tarjeta «Foto real». Yogur a 100× con aceite de inmersión.
  En cel, el 3D bajo el ocular se acerca al mando que pide la pista.
- Estereoscópico: 9 muestras (se sumaron abeja, catarina, escarabajo, pluma y musgo con liquen); la hoja llena el campo.
- Sonidos: sala de sonidos (`interactivos/sala-sonidos/`) con 345 candidatos CC0 por elegir; tomas sin repetir y roce
  de corrido en el kit. Falta que Gato elija y que el carril C declare sus objetos.
- Detalle y pendientes: `docs/carriles/A.md` (ronda 2) y `docs/estandar-instrumentos.md` §17.9 y §17.10.

## Estado al 16 dic (carril C: mechero con técnica segura y dos prácticas nuevas)
- Mechero: la mano toma el alambre por la nuez del soporte y acerca el cerillo de costado; nunca entra a la columna
  caliente (la rodea) y se pone roja con el porqué ante un peligro.
- Prácticas nuevas en la misma página («Práctica»): «Combustión completa e incompleta» (cápsula con pinzas, hollín en
  la amarilla, limpiar frotando un papel) y «Calentar un tubo de ensayo» (pinza de madera, inclinado, vaivén; quieto
  brinca). Modelo nuevo `modelos/tubo-ensayo/`. Guíame de cada una completo con toques reales a 360/390/412 @3.
- Falta: que Gato elija los sonidos nuevos en la sala (3 candidatos por objeto) y los datos marcados «verificar»
  (`docs/carriles/C.md`, encargo del 16 dic).

## Estado al 17 dic (carril C: paso de las pinzas y «física visible» del mechero)
- Pinzas: la flecha va a los aros, la mano holograma demuestra una vez el gesto y el texto nombra la parte; igual en cada
  paso de las dos prácticas (aros, mango, fondo del tubo).
- Física visible (`interactivos/mechero/fisica.js`): metal al rojo según su temperatura (alambre, puntas de las pinzas),
  aire que tiembla sobre la flama y lo caliente, humo del cerillo y madera quemada, humo oscuro de la flama amarilla,
  burbujitas, vapor y vidrio empañado en el tubo. Todo sale de la temperatura de cada objeto y se enfría. En ligera, sin
  temblor y con la mitad de partículas. Capturas en `docs/pulido/fisica/`.
- Falta: los datos marcados «verificar» y fotos o videos de referencia libres (`docs/carriles/C.md`, encargo del 17 dic).

## Estado al 18 dic (carril C: mechero, errores de la prueba de Gato)
- Mechero: las prácticas ya no truenan si un modelo llega tarde (grupo `carrera`); los tres Guíame se recorren completos
  a 360, 390 y 412 px y en PC (1552 × 762, con ratón). En PC la cámara ya no oscila en el Guíame de las prácticas.
- Peligro en rojo: lo decide un solo lugar (`decidirPeligro` + tabla `PELIGROSO`, valores «verificar»).
- Aire caliente a menos de la mitad; lo que se sostiene no se deforma (`TEMBLOR.firme`).
- Mano: una postura por objeto (`aros`, `mango`, `cerillo`) en `manos/mano*.glb`; capturas en `docs/pulido/posturas/`.
- Celular: el texto de ayuda y los botones de abajo cuentan en la franja libre.
- Falta: conectar el mechero al agarre del kit cuando A lo suba (ver «Pedidos» en `docs/carriles/C.md`).

## Estado al 16 dic (carril C: balanza con técnica real)

- Balanza de triple brazo al nivel del mechero: limpiar frotando, de la pesa grande a la chica, ojos a la altura del
  fiel, no recargarse, nada caliente (mismo límite que el mechero), manos holograma y tres prácticas con Guíame.
  Suite 231 ok en 360/390/412/PC. Página de prueba: `plantilla/interactivos/balanza/prueba-gato.html`.
- Falta: prueba de Gato en celular; datos «verificar» (600 °C del crisol, 15° de la altura). Detalle en
  `docs/carriles/C.md` (encargo del 16 dic, parte 2). La balanza de dos platillos queda como instrumento aparte.

## Estado al 16 dic (carril C: separación con el cerillo del mechero y manos)

- Separación: el cerillo se saca y se raspa igual que en el mechero (una sola copia: `interactivos/mechero/cerillo.js`),
  postura de la mano por objeto y la mano enseña el gesto en cada paso. Guíame de 45 pasos completo a 360/390/412.
  Página de prueba: `plantilla/interactivos/separacion/prueba-gato.html`.
- Falta: prueba de Gato en celular. Detalle en `docs/carriles/C.md` (encargo del 16 dic, parte 3).

## Estado al 22 dic (carril C: estereoscopio en ligera y alta)
- `estereoscopio-{ligera,alta}.glb` (170 y 229 KB) desde un solo `estereoscopio.py`, que también arma el deluxe con el mismo esqueleto.
  Falta detallar el deluxe y que A conecte los niveles en la página.
- Ficha, lista de partes y puntos por verificar: `docs/fidelidad/estereoscopio-deluxe.md`.

## Estado al 22 dic (carril C: fichas para Ollin, torreta y agua)
- Estereoscopio: la torreta gira 90° y el par que queda sobre la muestra es el de la etiqueta, con prueba. Focos en blanco neutro.
- Separación: el agua es casi incolora también en la página, con la orilla del nivel marcada.
- Fichas nuevas para Ollin: `microscopio.json` y las constantes de `balanza.json`. Falta confirmar con los modelos reales lo que va
  como «verificar».
- Plan sin construir: `docs/plan-mechero-motores.md`.

## Estado al 23 dic (carril C: flama y mechero en tres niveles)
- Flama: topa con lo que tiene encima (dato `obstaculo` en `flama.js` y `quemador.js`), se abre a los lados y calienta la tela. Sirve en
  mechero, separación y termómetro. Antes y después de los pasos 30 a 34: `docs/fidelidad/flama-antes-despues.webp`.
- Mechero: ligera, alta y deluxe con selector y las mismas interacciones. En deluxe el aire que tiembla está apagado, pendiente de A.
- Orilla del agua: un solo archivo, `separacion/orilla.js`, para separación y pH. Si cambia el kit, avisa y dibuja el agua sin orilla.
- Controles en Maitl (`piezas/quimica-completa`): llave, collarín y altura del alambre, con una sola copia para mechero y separación
  (`mechero/mandos.js`). Rendimiento sin medir.
- El tipo de flama y el apagado de la que sopla los decide Ollin (`quemador.js`), y también
  cuánto gas se junta, cuándo prende de golpe y cuándo ya se ventiló. Cualquier gas sin flama es un error y detiene el Guíame en mechero, separación y termómetro (`conGas`).
- El agua del tubo también es de Ollin (`mechero/tubo.js`): hierve según el lugar, en tiempo real, con «Adelantar el tiempo». Rendimiento sin medir.
- El mechero es la primera pieza con los seis motores (`npm run revisar:motores`): misterio y predicción en cada práctica, cuatro descubrimientos en
  el cuaderno (se abre desde «Resumen») y «¿Por qué?» solo después de su error. Los textos esperan el visto bueno de Gato.
- Falta: el paso 6 de `docs/plan-mechero-motores.md` (datos de porcelana, latón y acero) y repetir la receta en balanza y estereoscopio.
- pH: su copia de `sustancias.json` es igual a la fuente y el nivel de los frascos lleva la misma orilla (4 px detrás del vidrio ámbar).
- Guíame del tubo: al soltarlo recién sacado se regresaba solo a la gradilla y el paso «Inclínalo» no avanzaba. Ya se queda en la pinza.
- Suites completas del 23 dic: mechero (todos los grupos; Guíame a 360, 390, 412 y PC), termómetro 98 y pH 159, sin fallas. Separación
  completa se corrió en `piezas/separacion-niveles`, que contiene esta rama. Nada se probó en un cel real.

## Estado al 23 dic (carril C: separación en tres niveles)
- Ligera, alta y deluxe con selector y las mismas interacciones, con la receta del mechero (`docs/plan-mechero-motores.md`, 8 a 11).
  Los modelos llegan en dos paquetes: la mesa al abrir y el fuego después. Los arma `separacion/fuentes/armar-paquetes.mjs`.
- La suite completa pasa, con el Guíame a 360, 390 y 412 px.
- Más rápida (`piezas/separacion-rapida`): en ligera abre en 4.7 s y gira a 30 cuadros, justo en el tope; antes, 5.2 s y 22 en la misma
  tanda. Con los `.glb` sin comprimir, como mide hoy el taller, abre en 5.2 s. Causa, medidas y quién usa cada modelo:
  `docs/fidelidad/separacion-rapida.md`.
- Mesa aprobada por Gato: resina oscura mate, estructura metálica, pared blanca fría y piso gris claro. Todavía no está en las piezas.
- Falta: niveles de la probeta y probar en un cel real.
- Tlamatini (un misterio y dos predicciones), Amatl (tres descubrimientos) y «¿Por qué?» conectados. Los textos esperan el visto bueno de Gato.
- Los `.glb` sueltos de `interactivos/separacion/` ya no se piden. Siguen ahí hasta que Gato autorice borrarlos.

## Estado al 23 dic, noche (carril C: motores e interfaz 1.0)
- Mechero y separación tienen misterio y predicciones (Tlamatini), cuaderno (Amatl) y «¿Por qué?». El aviso de gas no lo abre: espera el texto de E.
- Mechero, separación y balanza llevan la interfaz 1.0 en lo propio de cada página; el kit lo cambia A. Capturas: `docs/carriles/C-capturas/interfaz/`.
- Nada se probó en un cel real ni en un proyector: se revisó en Chrome a 360, 390, 1440 y 1920 px.

## Estado al 24 dic (carril E: Tlamatini, Amatl y «¿Por qué?» con la Interfaz 1.0)
- Misterio, predicción, comparación, cuaderno y «¿Por qué?» con la Interfaz 1.0. Antes y después: `docs/interfaz-e/`.
- Textos de los ocho misterios aprobados por Gato. Conectados: tiras de pH, probeta, dinamómetro y termómetro.
- **Gato probó esas cuatro piezas y no las aprobó:** faltan motores, hay números que no se leen y aburren. No se conectan más hasta su nuevo encargo.

## Estado al 24 dic (carril G: dinamómetro conectado a los seis motores)
- Rama `conectar/dinamometro`. Ollin mueve el resorte y la balanza; Maitl lleva la tuerca, el gancho y las pesitas; Tlahcuilo trae la mesa en tres niveles; hay sonido, misterio, dos predicciones y cuaderno.
- Corregido al ver las capturas: el latón y la pesa dorada salían grises; el reloj del reto tapaba nombres; la lupa tapaba botones en PC; el campo de la tabla salía cortado; el resumen contaba mal la masa calculada.
- **Conectada no es terminada: falta que Gato la use.** Sin ver: un celular real, el sonido y lo que diga el relevo de G.
- Espera la aprobación de la probeta, porque es aspecto: la lupa con fondo crema y el texto de ayuda gris claro.
- Sin fuente todavía: el freno del resorte (`freno_kg_s`, en los datos de Ollin). Falta calibrarlo; no se le muestra al alumno.

## Estado al 24 dic (carril G: prensa de jeringas conectada a los seis motores)
- Rama `conectar/prensa-jeringas`. Ollin mueve los émbolos, el empuje del agua y el resorte; Maitl lleva los émbolos y la pinza; Tlahcuilo trae la mesa en tres niveles; hay sonido, misterio, dos predicciones y cuaderno.
- El aire que se aplasta y la fricción del émbolo todavía se calculan en `prensa-jeringas/fuerzas.js`: D los pasa a Ollin cuando la reciba probada.
- Corregido al ver las capturas: los bordes rojos de la guía salían siempre, desde la primera versión. La manguera se agarra mejor con el dedo.
- **Conectada no es terminada: falta que Gato la use.** Sin ver: un celular real, el sonido y lo que diga el relevo de G.
- Los textos del misterio, las predicciones y los descubrimientos esperan el visto bueno de Gato.
- Al unirla hay que volver a armar todas las piezas, porque agrega sus sonidos en `kit/sonidos/eventos.js`.
