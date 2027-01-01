# Relevo del chat D (motores e integración) · 24 dic 2026 · ronda 4

## 25 dic, 17:50 · Orden vigente de Gato: la demo y la fábrica

F pasa primero en la fila de Chrome (la demo, 27 o 28 dic). Fábrica: límite 17 ene, meta 10 ene. Nada de piezas ni ideas nuevas. «Listo» = visto en Chrome, sin nada escondido trabajando y jugado por Gato.

1. **Límites de celular en el kit** (Gato, 25 dic): `respaldo/kit-limites`, `ce51f152`. Tope de 60 (adornos 30), lo escondido no dibuja ni suena, baja sola si va a menos de 45 por 2 s (nitidez y luego calidad), recuperar la tarjeta gráfica, `?medir`. **SIN VER EN CHROME, sin números.** Pruebas: `probar-ritmo`, `probar-sesion` (10 min, cuatro prácticas tres veces), `probar-tarjeta`. No se pueden medir aquí: celular real, Safari, calor, batería ni una pantalla de 144.
   Falta que bajen solas la nitidez, porque la calculan por su cuenta: canal, «Entrar a la célula», célula, paramecio (B), probeta-modelo (E) y flama (C).
2. **Balanza, dinamómetro (`f368d227`), prensa y probeta-modelo (`ec25bac7`)**: unidas en una copia local junto con pH, termómetro y los límites. Revisiones sin Chrome en verde. **SIN VER ya unidas; no están en ronda 4.** La balanza falló a 390 en el paso «altura» (360, 412 y PC pasan): se repite.
3. **El molde con lectura:** falta que Gato juegue la copia (abajo).
4. Esperan: manos de mechero y separación (C, su siguiente commit), punto azul de B (`b24ca909`), microscopio sin agua 3D (A), Yollotl (A, hoja en `motores/yollotl`, sin aprobar).

**Orden de Gato (25 dic, 20:00), manda sobre lo anterior de hoy:** 1) la mesa y las cuatro piezas; 2) el dibujo sin parar del molde en reposo; 3) lo que ya espera para después; 4) la letra de 11 px en los pasos de Guíame. El borrado de 69 ramas está aprobado SOLO con la lista completa que él manda aparte; no ha llegado: no se borra ninguna. En pausa hasta el 26 de febrero: personajes, laboratorios oscuros, idea nueva del mechero y casa. Nadie une nada sin su sí, salvo lo ya aprobado a D.

**Subido (25 dic, noche):** la mesa con el corte suavizado y el punto azul está en `integracion/ronda-4`, commit `6ecb3cc1`, aspecto aprobado por Gato. Siguen dinamómetro, prensa y probeta-modelo; están en la fila de Chrome.

**El molde del dinamómetro quedó APROBADO por Gato** (25 dic, noche; lo jugó en su celular: «me mantuvo muy enganchado, más de lo normal… me encantó todo»). Ya es la base de las demás piezas, una por una y enseñándole cada una. Mejora aprobada: el círculo «La aguja, de cerca» enseña el modelo 3D real. Va después de la mesa y las cuatro piezas, junto con el arreglo de reposo; falta enseñarle antes y después a 433. Escrita (`kit/pieza/detalle.js`, `cuerpo.detalles`) y con prueba (`probar-lupa-aguja.mjs`, con `costo`): SIN VER EN CHROME. No se conecta todavía a la probeta ni al termómetro.

**Lo que G pide al molde para «La sal que ya no se ve»** (su hoja: `docs/propuestas/practica-con-el-molde.md`, 0c7e1529). **Aprobado por Gato el 25 dic, 21:00. Meta: 6 de enero** (G llega al 10; si no alcanza, avisar antes: el 2 de enero digo cómo va). Va después de las cuatro piezas, los límites, el reposo y la aguja de cerca. D sube llevar cosas a su lugar, equilibrar la balanza con masa que cambia poco a poco, y sal + balanza en la misma mesa de Ollin; E hace «escribir con sus palabras» (caja corta, se salta, no se califica, se guarda solo en el aparato, sin nombre; el porqué sale después, junto a lo que escribió), en `kit/escribe.js` con su css (versión final, acordada con E): `abrir({ id, pregunta, porque })` da { texto }, { salto: true } o { cerrado: true }, y `cerrar()` no guarda nada; D hace la llamada en `kit/pieza/practica.js`, la revisión de los datos, `respondio_<id>` (escribió o saltó) y `escrito_<id>` (solo si escribió); G escribe echar y revolver en su `propio.js` y espera mi commit. El fiel llega a su tope con 2 g. En Ollin (`termico.js`, disolver) hacen falta dos velocidades opcionales, quieta y revuelta: hoy revolver solo duplica y la sal se disuelve casi sola en un minuto. Valores de G, como supuesto: 0.0009 y 0.1 por segundo; quien no las pida queda igual, con prueba para Separación, mechero y termómetro. Al unir sal y balanza, la pieza debe seguir pudiendo pasar su propia calibración: G pone `termico.k_e_kg_s_m2_Pa` = 4e-9 (supuesto) para que la evaporación no baje la lectura de 8.0. La balanza debe leer la masa del vaso desde Ollin en cada cuadro (vaso + agua + sal + agitador), no una masa fija por objeto, y la lectura vale solo con el agitador suelto y la aguja quieta. La receta de revolver, acordada con C, está en la hoja de G.

**Sombra del piso (de A, `motores/blanco-frio`, Tlahcuilo 1.8.0). NO conectar hasta que Gato apruebe el blanco frío:** balanza, «sol: SOL» en su crearTlahcuilo; mechero, «sol: SOL, piso: 0». No proyectan sombra la botella y las muestras de la balanza ni el soporte y la espátula del mechero. Al unir, revisar que no choque con `pintarZona` (kit/tlahcuilo.js) y «lado» (kit/tinta.js) de la aguja de cerca.

**No unir juntos todavía** `motores/reposo-nitido` y «La aguja, de cerca» en la misma pieza: el reposo vuelve a dibujar por dentro de Tlahcuilo y borra el círculo. A junta `kit/tinta.js` y agrega una función opcional para repintar la pieza completa; ahí se le pasa `pinta()` del molde.

**Archivos sin uso (lista única; no se borró ninguno, decide Gato).** De F, en `diseno/muestra`:
- `plantilla/muestra/clips/probeta-cel.mp4`
- `plantilla/muestra/clips/probeta-cel.webp`
- `plantilla/muestra/clips/probeta-pc.mp4`
- `plantilla/muestra/clips/probeta-pc.webp`
- `plantilla/muestra/clips/tlacuache.mp4`
- `plantilla/muestra/clips/tlacuache.webp`
- `plantilla/muestra/fuentes/graba-probeta.mjs`
- `plantilla/muestra/fuentes/anima-tlacuache.mjs`
- `plantilla/interactivos/entrar-celula/armado/parte-AAIVBOSP.js`

**Muestra de F entregada para que Gato la juegue** (`diseno/muestra`, 606bace7). Números de F con CPU 6x y un juego abierto en la PC: portada 29 a 36 cuadros por segundo, salón 30 a 35, prácticas 58 a 60. Portada y salón quedan bajo los 45: por repetir con la PC libre. La memoria de 10 minutos la mido yo sobre esa versión. F espera «Volver» de la flama a la izquierda (D y C).

**De B, vistas en Chrome por B y sin aprobar por Gato (no unir sin su sí):** `conectar/celula-sube-ocular` 44c8a539 (ocular y tarjeta completos juntos a 433, normal y letra grande; las capturas dicen «Llena al 100 %» porque la prueba salta la espera de la ósmosis) y `conectar/letra-proyector` cb9b4e48 (1920, letra mínima 23 px). `conectar/estereoscopio-tlahcuilo` fb72d9de: solo aviso, la sombra ya usa SOL.

**Presentación del instrumento (la hace G, `prueba/molde-presentacion`, sale de 52269ce5):** cómo se llama, qué mide y un gesto libre antes de la primera pregunta. Conector nuevo `kit/pieza/presenta.js`. D la une cuando Gato diga que sí. Si D corrige el reposo o la aguja de cerca, le pasa el commit a G.

**Para Blender, cuando se levante la pausa:** los dos topes metálicos junto a la aguja de la balanza se ven toscos de cerca (lo vio Gato).

## LO VIGENTE (Gato, 26 dic): orden para abrir la fábrica el 31 dic, margen al 3 ene

Lo de abajo, del 25 dic, queda como historia: si se contradicen, gana esto.

1. **Unir una pieza a la vez. HECHO.** Prensa, flecha de lado `c10972d7`; pH `75441e86` y termómetro `cffff2b3` (archivos copiados de c54ae605); estereoscopio, «Luces» y «Oculares» `cf169d90`; caja para escribir `b6c25b66` (ninguna pieza la usa todavía); prensa, «Controles alternativos» fuera de la escala (986d1f6b de G, en `9dbf83ca`). Antes: velocidad del kit y flecha del dinamómetro `469a23fb`.
2. **Sesión de 10 minutos en la muestra: HECHA.** La subida de unos 2 MB por apertura queda anotada y no detiene la fábrica (Gato, 26 dic). **Dinamómetro a 360: HECHO** en la nube sobre `e73834fa`; el acercamiento en celular (671fa14a de G, aprobado por Gato y visto en la nube a 360 y 433) está en `195b207c`.
3. **Presentación del molde: UNIDA** en `892580b6` (daca0e5a de G). `probar-dinamometro-molde` a 360 y 433 en la PC: todo bien; cada nombre se ve entre 2.4 y 3.2 s. **Falta que Gato juegue el molde y decida «La aguja, de cerca» en su celular:** tiene una página privada, «Amoxtli, peso y masa», hecha de ese commit. Los modelos y sonidos van ahí en JSON, porque esas páginas no sirven .glb.
4. **Balanza de C: UNIDA** en `4efb01f5` (d2d53672, autorizada por Gato). En la nube: monedas 22, brazos 23 y guía a 360 11, sin fallas. La sal (`conectar/sal`) todavía no: C la revisa.
5. **Tres arreglos del molde, en Chrome a 433 y 1366, en ligera, alta y deluxe:** quieta dibuja 0 veces (`536146f7`; −0.0000 contaba como cambio), Deluxe elegido en Ajustes o en el enlace ya se respeta (Ajustes, sin probar en Chrome) y en deluxe ya no sale una raya clara bajo el círculo. `probar-lupa-aguja` cubre lo primero y lo último; correrla siempre que se una algo al molde.
   **SIGUE: blanco frío.** El bueno es `9d418754` de A (sustituye a 57620ba1). **No se une hasta que lo diga el coordinador.** Al unirlo, en el mismo commit: `sol: SOL` en balanza, `sol: SOL, piso: 0` en mechero, y en el estereoscopio quitar el uso de tono.js sin borrarlo y dejar corregidos ahí grabado_crema (C3CAD6) y grabado_blanco (F2F4F8), que kit/pintura.js no cubre. Ya se probó así sobre 57620ba1, a 433 en ligera y alta: bien.
   **Esperan el sí de Gato:** balanza `ef3398b8` de C (tocar una pesa no apaga el encuadre) y probeta `f71ead25` de E, que trae sin aprobar el cambio del catálogo (074db190) y la piedra más pegada al dedo (975c2d1d).
6. **Después de abrir la fábrica:** fichas a 360 de B (`contenido/celular-escuela` ad95e4e6) y «Entrar a la célula» de B, cuando traiga ronda-4. **Sonidos de A:** D ya dijo que sí al puente en kit/pieza/caquiztli.js, con cinco condiciones; lo pone A en una rama desde el 4 de enero y D lo revisa. Además: bordes finos en probador.mjs (lo pidió F: densidad real como opción de arrancar()); contorno punteado de la balanza en ligera (ya estaba así); lectura de pH (162) y termómetro (85), de E.

**Aparte:** la probeta con «Mide 37 mL» se une una sola vez, con el commit de E que trae los ayudantes y `kit-instrumentos/fuentes/revisar-lugar.js`. `diseno/muestra` no va en la fábrica. `kit/sal.js`: lo escribe C en otra rama. Cambios chicos del molde para los sonidos (4 al 10 ene): se acuerdan con A.

**Visto en la PC, 26 dic:**
- Reposo sin tocar, 10 s: pH y termómetro, 0 dibujos.
- Prensa, pasos 29, 32 y 34: a 360 y 433, flecha y escala bien; el botón nuevo, visto a 360.
- Procesador frenado 6 veces, mínimo 45 cuadros: molde, prensa, balanza y probeta-modelo 60; dinamómetro 58 a 60; termómetro 50 a 62; pH 45 a 50 (justo); estereoscopio 45 a 47 (justo, baja nitidez solo); mechero 49 a 53 y separación 47 a 52, después de bajar solas; antes de eso caen a 23 y 36.
- **La célula que no abría en la muestra: RESUELTO.** No era el kit. La muestra tocaba «Empezar» una sola vez, dos cuadros después del «load», y entrar-celula carga su portada con un import() suelto que no lo retrasa: si llegaba tarde, el toque se perdía. F lo arregló en `diseno/muestra` `ed27fe57`. Quien meta una práctica en un marco debe esperar su señal, no el «load».
- **Sesión de 10 minutos** (procesador frenado 6, pantalla de 144, cuatro prácticas tres veces, con el arreglo de la célula hecho en la copia de D, no con ed27fe57): las 12 abren, de 51 a 62 cuadros; al cerrar, 0 marcos y 0 tarjetas vivas; código 15 → 14 MB; tarjeta gráfica 268 → 279 MB. **No pasa:** memoria de la página, 204 → 238 → 256 MB.
- **Memoria de la página, práctica por práctica** (5 aperturas cortas de cada una, sin frenar): abre en 207 MB, baja a 121 y acaba en 155 después de 20 aperturas; unos 2 MB por apertura. El código no crece y no quedan marcos ni tarjetas. No se sabe qué los guarda, y avisarle al navegador que falta memoria no los suelta. Falta verlo en un celular.
- **Para después de la fábrica:** kit/camara.js encuadra sin contar la tarjeta de Guíame cuando deja menos del 30 % del alto libre, y el objeto puede quedar tapado. C lo resolvió dentro de la balanza.

## Orden vigente (Gato, 25 dic, 22:00): abrir la fábrica

Meta: abierta el 31 dic (margen al 3 ene) y probada el 6 ene. D pasa primero en Chrome; turnos de menos de 10 min y una sola cosa; si algo falla, se corre solo ese paso; nada nuevo en las cinco piezas, solo arreglos; cada pieza se sube en cuanto pase y se avisa el commit.

- a) **Dinamómetro:** 65 de 65 a 360, 433 y PC; G lo ve bien. Falta repetir 360 por el cambio de los nombres. **Prensa:** 118 de 119 (la falla era de la prueba); falta repetir 360 y que G vea las capturas. **Probeta-modelo:** 360, 433, PC y proyector, una falla: a 360 un toque lento cerca de la liga no se toma (queda en 52, no en 56). E la arregla junto con el hilo cortado y los picos de la boca; la uno con ese commit. pH pasó completo en PC (39 de 39); termómetro, a medias por el tope; no detienen nada.
- **Subido, 22:42:** `integracion/ronda-4` = `a535d573`: dinamómetro y límites de celular del kit. Sin aprobar por Gato. Sin ver: tope de 60 a 144, reposo con guía, CPU ×6, 10 minutos, Safari y celulares. Sigue: probeta, prensa, estereoscopio (copia `est`; `aparta.sh` deja fuera lo que no ha pasado).
- **Subido, 22:52:** `f6b77770`: probeta-modelo con 8e480071 de E. 360 y 433 vistos; PC y proyector, antes de esos arreglos. **Sigue:** estereoscopio y balanza (f5587317, Gato aprobó unirla) desde la copia `bal`; arreglo del kit 18b83cdb («100 g» bajo el platillo, paso 11 a 360), que G ve en su turno; flecha de G (`arreglo/dinamometro-flecha`).
- **Subido, 23:00:** `3a587ffc`: prensa y el arreglo del kit 18b83cdb. Falta: a 360 en ligera no se leen los números del dinamómetro (pasos 29 y 32, regla 3); lo hace G acercando la cámara. La sal nueva de C y G irá en `kit/sal.js`, si Gato lo aprueba.
- **Subido, 23:02:** `6d094abc`: estereoscopio de B (Gato aprobó la pieza y su unión). Van 4 de 5; falta la balanza (f5587317, en `bal`). B sigue con «Luces» en rama nueva.
- **Orden de Gato, 25 dic en la noche:** 1) molde unido (hecho, `018696f2`); 2) molde con 0 dibujos en 10 s; 3) «La aguja, de cerca»; 4) límites de celular (los adornos a 30 ya van aquí) con probar-ritmo, probar-sesion y probar-tarjeta en la PC; 5) blanco frío. Lo que no mide velocidad lo corre el coordinador en la nube. Con 1 a 4 en verde y el molde jugado por Gato, abre la fábrica.
- **Visto en la PC sobre `846f2ae7`:** molde en reposo, 0 dibujos en 10 s; adornos a 29.5 por segundo en pantalla de 144 (daban 24); tope de 60 a 60, 120 y 144.
- **Visto en la PC sobre `00342fb2`:** la tarjeta gráfica se recupera sola, sin tocar, en el molde y las cinco piezas. «La aguja, de cerca» en ligera con el procesador frenado 6 veces: 39.9, 48.3 y 50.1 cuadros (dibujada: 53.9, 59.9 y 56.8); mínimo 45, margen corto: decide el celular.
- **No vale la primera medida de probar-ritmo lento:** la bienvenida tapaba el dedo y la vista no se movía. La prueba nueva la salta, mueve la vista en cada cuadro y falla si nada se movió. En esa medida la balanza dio 36 a 41; se confirma con la nueva.
- **pH y termómetro, trampa:** la historia de ronda-4 ya incluye `eee168e4`, pero sus archivos NO (se quedaron fuera hasta que pasen). Volver a unir `conectar/ph` o `conectar/termometro` no los traería: se suben copiando los cinco archivos (ph.css, ph.js, termometro.js y sus dos capturas) y rearmando. E revisa además el umbral del agua en reposo.
- **pH y termómetro, lo último:** copiar de `conectar/ph` y de `conectar/termometro` `c54ae605` (en la mesa solo dibuja al cambiar la décima); que vengan también los de `6182563b` (ph.css con la carta al 56 % y el grupo guia-pc). Falta ver: pH a 360, termómetro a 1366 y su reposo.
- **Balanza, números de cerca (C, `conectar/balanza-numeros` `e263fcef`):** no unir hasta que pasen en la nube SOLO=brazos,maestro y SOLO=guia ANCHO=360.
- **Corregido en el molde (kit/pieza/tlahcuilo.js):** al volver la tarjeta gráfica nadie pedía dibujar y en reposo se quedaba en blanco. probar-tarjeta ahora exige que se dibuje sola, sin tocar.
- **Reposo nítido (`0eefc638`): sin subir.** Unido en `bal` pasa en dinamómetro y probeta; en el termómetro sale un cuadro de más en reposo. Nunca en la misma pieza que «La aguja, de cerca» hasta que A lo resuelva.
- **La caja para escribir de E (`motores/escribe`, `eec95bdb`):** no se une sin el sí de Gato; va después de la fábrica.
- **Subido, 23:06:** `a907eb51`: balanza de C. **Las cinco piezas ya están en ronda 4.** Pendientes de regla 3 a 360: números de la prensa (G) y de «Leer los brazos» en la balanza (C). Por unir con su prueba: flecha de G; «Luces» de B (4ba0b51b, espera el sí de Gato); eb05c36f y brazos de C. pH y termómetro siguen en la copia `bal`. **Sigue:** tope, reposo, medida, molde y aguja de cerca.
- **En la copia `bal`, sin subir:** reposo nítido de A (`0eefc638`), falta verlo en Chrome ya unido; y adornos a 30 en pantallas de 144 (daban 24). Tope de 60: visto a 60, 120 y 144. Tarjeta gráfica: entrar-celula ya pasa.
- **Blanco frío (`5da3979a`, de A): espera el sí de Gato.** Al unir: un solo commit; TLAHCUILO = 1.11.0; en docs/tlahcuilo-cambios.md van todas las filas (1.11.0 a 1.6.0); en kit/tlahcuilo.js van los dos import y los dos tipos (`piso` y `reposoNitido`); rehacer armados; conservar la línea «sal» de balanza/muestras.js; sombra: balanza `sol: SOL`, mechero `sol: SOL, piso: 0`; en el estereoscopio se quita el uso de `tono.js` y la línea P.tinta, pero **el archivo se queda**, anotado como sin uso; avisar a B. Luego ver la balanza en ligera a 360, quieta y en movimiento.
- b) **Balanza:** no unir 99d4b682 ni 37a56340 (la sal regada sale negra); C manda el commit cuando la vea bien. **Estereoscopio** (fb72d9de): Gato lo aprobó el 25 dic, 22:28. Unido en local (a2ab04b6), revisiones bien; faltan Guíame a 433 y PC en Chrome.
- **Del kit, después de abrir la fábrica (Gato, 25 dic):** «Ver todo» se ve elegida junto con la pestaña tocada (estereoscopio y balanza). aria marca solo la correcta; es el aspecto. Solo una debe verse elegida.
- c) Límites del kit: sin ver en Chrome. d) Molde en reposo y aguja de cerca: sin ver en Chrome.
- Probeta-modelo, pendiente conocido: desde arriba la boca sale con picos; E tiene el arreglo de un renglón, sin ver. No detiene la unión.
- Copia de unión: local, e5f0b5e0 (sin subir); `aparta.sh` prepara la subida de solo las piezas que ya pasaron. Cadena de pruebas: `corto.sh` en la carpeta temporal.

**G vio prensa y dinamómetro unidos: bien, puede subirse cuando pase el Guíame a 360.** Pendientes que no detienen la unión:
- Regla 3: prensa a 360 en ligera, pasos 29 y 32, los números del dinamómetro no se leen y el paso pide leerlos (a 433 sí). Ver si lo corrige el reposo nítido de A; si no, decide Gato.
- Prensa, paso 26: el aviso tapa el gancho unos 5 s; en el 36 tapa el vaso. «10 mL» y «20 mL» quedan juntos y lejos de su jeringa (26 y 37).
- Prensa, pasos 9 y 15: la flecha señala madera, no el sello (lo ve G con las flechas del dinamómetro, pasos 5 y 15).

**Blanco frío (`motores/blanco-frio`):** A dice que Gato lo aprobó; falta que Gato me lo confirme a mí. NO tomarlo todavía: A ajusta el contorno de la balanza y manda el commit final. Va en un solo commit, después de las cinco piezas y antes de las capturas finales. Al unir: conservar la línea «sal» de `balanza/muestras.js` de C y conectar la sombra (balanza «sol: SOL»; mechero «sol: SOL, piso: 0»).

**Nombres sobre un botón (Gato, 25 dic):** primero se mueven a un lugar libre junto a su objeto; se esconden solo si no hay ninguno y salen al tocarlo; el del paso nunca se esconde. En el kit (1deb70fd), sin ver en Chrome; lo revisan `probar-nombres.mjs` (360×640 y 412×915) y el Guíame completo de pH, dinamómetro y prensa. La probeta se une sin «Mide 37 mL» ni «Ponte a prueba»: Gato aprobó que se construyan, no el resultado. Cuando las piezas pasen, se le avisa a Gato el commit exacto para jugarlas en su celular; la balanza no las detiene.

**Avance:** la pila de las piezas ya trae la mesa 397944b5 y el kit de límites, SIN la balanza (se apartó en un commit aparte; al llegar el commit bueno de C se revierte ese y se une). Molde: en reposo ya no redibuja el 3D y las señales se calman a los 8 s, sin ver. Letra de 11 px: en ronda-4 ya no sale de 600 px en adelante; el hueco de 521 a 599 px se cerró en el kit (425255fb), sin ver.

**Para después de la mesa y las cuatro piezas:** `conectar/celula-sube-ocular` (`ed93f41b`, falta 433) y `conectar/letra-proyector` (`62028bc0`, sin ver), de B, no chocan; `conectar/mechero-separacion-manos` (`399e6746`, enseñar a Gato antes y después: la mano pasa a 9.8 cm por delante de la flama); `motores/reposo-nitido` (`0eefc638`, de A, visto en el dinamómetro). No unir: `conectar/estereoscopio-tlahcuilo` y el microscopio a 360×640 sin pestañas (esperan a Gato).

**Interfaz 1.0 (congelada), sin prisa:** en `interfaz/piezas.css`, un botón con `aria-busy` y `disabled` a la vez pierde la ruedita y deja la letra gris sobre azul: que `:disabled` no aplique a `[aria-busy="true"]`. Lo halló B.

## 25 dic · Lo que sigue: el molde con la copia del dinamómetro

Rama `prueba/molde-dinamometro`. **Es una prueba:** el original no se toca y ninguna otra pieza pasa al molde hasta que Gato juegue la copia y la apruebe.

- Gato aprobó la probeta con detalles; de ahí salió el molde: un paso a la vez, predicción sobre la escala, interfaz, sonido y cuaderno. El agua no se copia: pasa a Tlahcuilo.
- Nuevo por su orden: leer la escala sin teclado, la cámara se acerca sola y con dos dedos, el cero y pasarse de 5 N como cosas que pasan. Cómo se declara: `docs/molde.md`.
- Supuestos, dichos en `fuentes`: la masa de los cilindros (Ø 25 × 50 mm por su densidad; ningún catálogo vende ese tamaño) y cuánto se estira el resorte al pasarse.
- Para después, porque Gato así lo pidió: «Conocer», tabla, resumen, «Ponte a prueba» y girar la mesa.
- Pruebas: `probar-dinamometro-molde.mjs` (360, 433, 1366 y 1920) y `grabar-dinamometro-molde.mjs` (video con sonido).
- Visto en Chrome (25 dic, 02:31): 360 y PC pasan. A 433 faltaba que se vieran las dos marcas cuando la del alumno queda muy lejos: corregido en `4950739d`.
- Al tomar una carga colgada, el resorte se encoge en ese momento y no al dejarla en la mesa (`bebc0e3c`). Vistos en Chrome a 433 y 1366 (25 dic, 03:13).
- Al revisar el video, el latón desaparecía detrás del platillo mientras se llevaba, y la pesa no bajaba con el dedo. Ahora lo que se lleva va bajo el dedo y por delante de todo (`enMano` en `propio.js`; si Gato aprueba la copia, pasa al molde). Visto en Chrome a 360, 433 y 1366 (`6fa0e42e`, 25 dic, 03:51): TODO BIEN; la prueba revisa en todo el camino que nada tape lo que se lleva. A 1920 solo se vio antes de estos últimos arreglos (`a89725c5`).
- **Siguiente:** Gato juega la copia y decide. Video de principio a fin entregado (4:06; con una persona, sin medir).
- Un toque rápido después de arrastrar no llegaba al botón: el navegador no manda el clic. `alTocar` en `kit/pieza/marca.js` lo cuenta al levantar el dedo.

**En espera:**

- **Célula vegetal y paramecio: en ronda 4, `592ab1d7`** (`bff3040f` + `4c94bf0a` de B). Acomodo aprobado por Gato; aspecto sin aprobar. Visto ya unido: acomodo en 360, 433, 1366 y 1920 con las dos letras, y las dos prácticas completas a 360 y 433. Pendiente: punto azul sobre «Agua con sal» (360, letra grande; B, `conectar/mesa-letreros`). Lo decide Gato: acostado 740×360 el pie tapa la mesa; a 433 con los botones abiertos la tarjeta sale con medio ocular fuera.
- Protección del kit de líquidos (`f147ce00`): en ronda 4 desde el 25 dic, `5960fe3b`. Vista en Chrome en la probeta (con y sin ella se ve igual) y el pH; en separación, sin ver.
- **Probeta anterior, inclinada:** el agua sí está, pero es casi del color del vidrio y no se distingue. Es contraste, no cálculo, y la prueba solo mira el ángulo. La probeta nueva de E no se inclina: si la reemplaza en el menú, esa parte se pierde; lo decide Gato.
- Separación de ronda 4 se atora a 360 en el paso «sal» (el panel de la balanza tapa el frasco); venía de antes. La rama nueva de C pasa los 47 pasos a 360.
- **Separación de C (`e32cb355`): mezclada sobre ronda 4 en una carpeta temporal, sin subir.** Guíame a 360 y los trece errores, vistos por C. Falta que C vea el mechero completo a 360 y en PC (cambió `cerillo.js`), Guíame en PC y el paso 40; y que D repita `probar-lectura-kit.mjs` en separación y mechero. Al unirla se arregla el mechero de ronda 4: hoy la mano izquierda entra por el lado equivocado.
- Maitl 2.2.0 de A (`ec8fd3f2`, `MANO.abrir`) ya está en ronda 4 (25 dic). A lo vio en Chrome; D repitió lo que no usa Chrome.
- Amatl 1.4.0 de E (`e72cf54a`, recortar la foto en cuadro) también, en `ac4b40d1`. E lo vio en Chrome; la mezcla con Maitl 2.2.0 no se ha abierto en Chrome.
- Avisos de E (`5ac27297`: el aviso se quita solo de la pieza que señala la flecha), en `5dcbfe3e`. Visto por E en pH, termómetro, balanza y dinamómetro; sin ver en mechero, separación, prensa de jeringas y microscopio.
- pH y termómetro de E: lo último está en `374cbeda` (la cámara del pH regresa en 2.7 s; letra corregida). Guíame del pH a 360, visto por D ya unido: 31 pasos. Gato no los ha visto ni aprobado. Sin ver: celular real y Safari.
- **Kit, lectura en todas las piezas: en ronda 4, `9660e26c`.** Título y ayuda con fondo, gris chico más oscuro, solo números en los pasos desde 600 px, el aviso busca hueco también en PC, 14 px en PC, letra grande en proyector, botones de la lectura completos. Visto en diez piezas a 360, 1366 y 1920 con `probar-lectura-kit.mjs`. Sin ver: 433. Queda: mechero a 360 con «Prepárate» abierto, el aviso tapa el letrero de estado; proyector usa de 18 a 22 px y la guía propone 24, sin comprobar en un salón.
- **Dinamómetro original, en PC y proyector, no muestra los nombres de los cilindros** (`colocarRotulos` toma como tope el botón «Guíame», que en PC está en otra columna). Ya era así; no se toca hasta que llegue su rama.
- **Kit, vidrio: en ronda 4, `623fec26` (Tlahcuilo 1.2.1).** Tiñe igual sobre la mesa que sobre el fondo vacío (`vidrioSobreVacio`). Con página oscura y en las capturas del fondo queda como antes: lo pidió A, porque su agua lee ahí el alfa. Visto a 433 en termómetro, separación, pH, balanza, microscopio y mechero, en ligera, alta y deluxe; `probar-vidrio-vacio` y `probar-tlahcuilo` TODO BIEN. Sin ver: 360, PC, celular real. Sin aprobar por Gato. En la misma subida, pH `6b773480` y termómetro `a25b62d2` de E (quitan estilos repetidos); de E falta `revisar-lectura` del termómetro en proyector.
- **Separación y mechero de C (`bcb1e9cf`): en ronda 4, `bfc2ca93`.** Visto ya unido: lectura a 360, 433, 1366 y 1920; inicio en los tres niveles a 433; Guíame de separación a 360, 47 de 47 sin errores. Visto por C antes de unir: separación en PC y mechero completo a 360 y PC. Sin ver: celular real y Guíame en proyector. Sin aprobar por Gato. Falla vista una vez, sin causa conocida: 2 fugas de gas al apagar en «Combustión» a 360 con la PC cargada. Con `FOTOS=1` la prueba contaba un «pesar caliente» falso; C lo corrige en `conectar/mechero-pinzas`.
- **Kit, cámara: en ronda 4, `0c70bd62`.** Con la tarjeta a la izquierda, la mesa va en el hueco de la derecha; con el dedo sobre una pieza, la vista no se mueve hasta soltar. Eso hacía girar sola la llave del gas (C lo reprodujo: 45, 0, 61 grados; ahora 44 a 45) y es la causa probable de las 2 fugas. Visto: nueve piezas a 1366, 1552, 1920 y 360; Guíame de separación en PC; las tres prácticas del mechero en PC y a 360. Sin ver: celular real, Safari y Guíame completo en proyector. Sin aprobar por Gato. `alLado` y `junto` ya no hacen nada en PC: C los puede quitar.
- **Pinzas del mechero de C (`30293224`): en el mismo commit.**
- **Mechero de C (`d2d1bc5b`) y dos arreglos del kit: en ronda 4, `1f995ad9`.** El paso del alambre ya se ve de cerca (360 y PC). Acercar con dos dedos se dibuja al momento (`change` en `kit/camara.js`, `probar-pellizco.mjs`): antes no, en dinamómetro, estereoscopio, mechero y separación. «¿Por qué…?» se esconde mientras se ve «Soltar» (`kit/por-que.css`): sin ver, porque ninguna pieza de ronda 4 tiene los dos; se ve en la balanza de C.
- **Pendiente de G:** en la prensa de jeringas, si el primer dedo cae en una pieza, dos dedos no acercan.
- **Motores de A sin el agua 3D (`44a361bd`): en ronda 4, `c5f811b7`.** Maitl 2.3.0 y Tlahcuilo 1.5.5; `rayasFinas` apagada salvo que la pieza la pida. Diez piezas a 433 en los tres niveles, antes y después: 29 de 30 capturas idénticas. Sin ver: 360, PC y celular real. El agua 3D sigue fuera.
- **«Soltar» y «¿Por qué…?»: en ronda 4, `e7c98015`.** Cerrado se esconde; abierto, «Soltar» sube encima. La pieza dice su altura con `--soltar-abajo`, no con `bottom`. Visto con la balanza de C a 360, 412, 433 y 1366 (`probar-soltar-porque.mjs`).
- **Siguiente:** ya unidas en local (carpeta temporal `r4`, `39e6e24d`), sin subir: balanza `ae8b7a1a` (C), dinamómetro `e8e76689` y prensa `203d92e2` (G), pH y termómetro `6182563b` (E), y en el kit: regresar de los minijuegos a la izquierda, «Ver todo» sin elegir del color de la fila, ayuda gris escondida de cerca y flecha de Guíame de lado. Su prueba está en la fila. Suben cuando pasen y su dueño vea las capturas, marcadas «sin aprobar por Gato»; al subir, unir antes `592ab1d7`. Microscopio (A): esperar su commit final, en rama sin el agua 3D.
- **Permiso de Gato (25 dic):** los arreglos de acomodo que haga el dueño, sin cambiar aspecto ni textos y con las pruebas pasadas, entran a ronda 4 sin preguntarle; solo se le avisa. Aspecto, textos y formas nuevas de usar algo se le preguntan.
- **Al unir:** buscar marcas de git (`<<<<<<<`) en todo; las revisiones no las ven en los CSS (25 dic, casi pasa en `kit/tema.css`).
- **`motores/microscopio-seis` de A no se une hasta que A lo pida:** falta comparar las dos aguas en la misma vista (433 y PC, con tiempo por cuadro) y ver `rayasFinas` en ligera en termómetro, separación, mechero, pH y microscopio.
- **Pendiente de A:** en deluxe, con la mesa completa en celular, la tinta sale tan gruesa que casi tapa el termómetro (ya pasaba antes del cambio del vidrio).

## Encargo vigente: `Documents/amoxtli-reunion/FABRICA.md` (24 dic, tarde), con ENCARGO-TARDE, JUGABILIDAD y PERSONAJES

**Siguiente paso: el primero que no diga «hecho».**

| Paso | Estado |
|---|---|
| 1 · Base: Maitl 1.10.2 y las manos (sin la interfaz 1.0), «Entrar a la célula» y lo de B | **Lista: `dc9964d8`** (24 dic, 17:44). Avisada a A, B, C, E, F y G |
| 2 · Ollin, volumen que desplaza un objeto (para E) | Hecho: fluidos 1.0.0 (`98c6f8da`) |
| 3 · Un solo momento, `P.pausar` y `P.seguir` | Hecho y probado sin Chrome (`2cc0114f`, `probar-momento.mjs`). Falta oírlo y verlo en la probeta (E) |
| 4 · `kit/minijuego.js` | Hecho: pasa completo en Chrome (24 dic, 16:15). E ya puede conectarlo |
| 5 · Dentro de la flama (para C) | Hecho: térmico 1.6.0, `cono_m` y `M.enFlama` (`1dbade25`) |
| 6 · Arreglos chicos | Hecho: `revisar:reglas` ve paneles escritos en JS y letra con serifas; la prensa hidráulica no cuenta; se borraron `plantilla-pieza/pieza.js` y `pieza.json`, con permiso de FABRICA.md; reglas 7, 14 y 15 en `CLAUDE.md` |
| 7 · Recibir las ramas `conectar/<pieza>`, una por una | **Es lo que sigue:** una por una, cuando su dueño la haya visto en Chrome. Todavía ninguna avisada. Maitl 1.10.2 de A ya está unido (`22b02822`), solo sus archivos: la rama de A trae la interfaz 1.0 y no se une entera; Tlahcuilo 1.3.0 espera a que A lo vea en Chrome. El módulo de ósmosis de B ya está en `kit/ollin/` (`a53d9d60`), probado en node y sin ver en una página |
| 8 · El molde copia la probeta y ofrece la banda de predicción | Espera a que Gato apruebe la probeta |

**Pruebas de la base en Chrome (24 dic, 14 h):** pasan objetos, gestos, «Entrar a la célula», cámara, balanza, mechero, microscopio y las cuatro piezas del molde. Falla ya conocida: el revólver (`maitl-intencion`, de A). **Abierta:** la mesa de agarres de Maitl falla solo si antes se abrió otra mesa en el mismo Chrome; sola pasa completa. A la página no le llega el inicio del toque. Falta correr `probar-toques-navegar.mjs`: diez caminos para ver cuándo pasa (del 8 al 10, los dos cambios del probador que señaló A). Si solo pasa en la prueba, se corre un Chrome por mesa (`MESA=`); un celular real lo confirma.

**BASE LISTA (24 dic, 17:44):** `dc9964d8`. Funciona en pruebas; Gato no la ha aprobado.

**Toque perdido, causa aislada (17:42):** no es de los motores. Tras un gesto de dos dedos y un cambio de página en el mismo Chrome, los dedos simulados ya solo llegan como clic de ratón. Pasa igual en páginas vacías sin nada de Amoxtli (0 de 2), en lo publicado en `main` (0 de 2), con tarjeta gráfica real y con página en blanco en medio. Llega siempre con un solo dedo, sin gesto o sin cambiar de página. `probar-toque-repetido.mjs`, tandas 1 a 3.

- Por eso `mesas360` y `mesas1280` (tres mesas en un solo Chrome) siguen fallando, 4 cada una. No se agregó a fallas conocidas. Cada mesa se prueba en su propio Chrome y así pasa.
- **Sin probar en un celular real:** pellizcar en una pieza, cambiar a otra y arrastrar con un dedo.
- **No se corrieron en este cierre:** `vacio` (solo `vacioSep`), `huecos390`, `encajes390` e `intencion` (falla conocida del revólver, de A).

**Pasan con Maitl 1.10.2:** `camara`, `gestos`, `mechero` (con el arreglo de C), `huecos360` y `huecos1280`. Cada mesa pasa en su propio Chrome; las tres juntas en uno, no (ver arriba).

**Defecto visto:** termómetro a 412 px, «Controles alternativos» se encima en los botones de vista (`termometro.css:24`, misma causa que el mechero). Lo arregla E en `conectar/termometro`; no se toca en la base.

**Pasan con Maitl 1.10.2 (16:23):** balanza, mechero, microscopio, «Entrar a la célula» y objetos del microscopio. **Defectos vistos en captura, no detienen la base:** microscopio en PC, la frase de ayuda cae sobre la caja de laminillas y no se lee (A); mechero a 360, «Prepárate» y «Controles alternativos» tapan los botones de vista cuando el letrero de estado ocupa dos renglones (corregido en `mechero.css` con el arreglo de C; sin ver, va en el mismo turno: `mechero`).

**Capturas vistas de esas mesas (páginas de prueba de A, no de alumnos):** funcionan, pero en PC los enlaces se enciman con «De arriba», el aviso queda bajo el panel, y a 360 px el control de altura tapa la lista. Para A.

**Chrome otra vez abierto (24 dic, 16 h):** Gato levantó el alto; quedan 26 GB. Orden de turnos: E, **D**, F, C, G, A, B. Blender sigue en pausa. Si el disco baja de 20 GB: parar, guardar, subir y avisar.

**Pruebas de Chrome que faltan, en este orden** (todo en `kit-instrumentos/fuentes/`, con turno y `--integracion`; `bateria-base.mjs` las corre por nombre dentro de un turno):

| Prueba | Qué está «sin ver» |
|---|---|
| `probar-toques-navegar.mjs` y luego `probar-maitl-mesas.mjs` (`ANCHO=360`, `ANCHO=1280`) | La mesa de agarres después de otra. **Es lo único que detiene «base lista»** |
| Hechas el 24 dic, 16:15, todo bien | Gestos, hilo, mano transparente, soplar, molde (cuatro piezas), minijuego y cuadros vacíos de separación |
| `probar-camara`, balanza, mechero, microscopio, «Entrar a la célula» | Pasaron con Maitl 1.7.0; repetir una vez con 1.10.2 antes del hash |

**Ramas que esperan su prueba en Chrome y la «base lista» para unirse:**

- C: `conectar/separacion` (**todavía no**: va en `e638a8d3` y falta verla en Chrome; C manda el commit final. Balanza va después. Solo chocan los armados: se resuelven con `npm run armar`. Antes era `89d4786b`; trae su arreglo de cuadros vacíos y de botones encimados: contarlo con `vacioSep`) y `conectar/balanza` (`faf24ad9`). Al unir: agregar sus `mesa.js` a `CONECTADAS` en `probar-ollin.mjs`; si choca `contenido/misterios/LEER.md`, rehacerlo con `revisar.mjs --pagina`.
- G: `conectar/dinamometro` (`5d3fb216`) y `conectar/prensa-jeringas` (`ab0a6459`): ya traen la base lista; falta verlas en Chrome sobre ella (marca `rayas-y-base`) y G manda los commits finales. La prensa agrega sonidos a `eventos.js`: hay que volver a armar todas las piezas. Después pasan a Ollin el aire que se aplasta y la fricción del émbolo. `freno_kg_s` 0.6 está sin fuente: verificar.
- B: `conectar/sub-celula-vegetal` y «Entrar a la célula». **Ninguna rama de B todavía** (24 dic, 17:47): ya unió la base en `unidades/entrar-celula`; al estereoscopio le falta unirla y las demás esperan verse en Chrome. B cambia los imports a `kit/ollin`, pero conserva sus copias de `comun/` hasta que Gato autorice borrarlas; que no quede ninguna página usándolas. Las gotas bajo el cubreobjetos ya son otro módulo de Ollin (`laminilla.js`, de B), probado en node. **Decidido por Gato (24 dic):** en «Entrar a la célula» basta una gota; en célula vegetal y paramecio se pone una y se puede agregar otra; el grosor de 0.1 mm sigue en «verificar». En el centro (11 mm: la célula vegetal) basta si el agua mide hasta 0.15 mm de grosor; con 0.2 mm la encoge a medias. A 4 mm de la orilla («Entrar a la célula») basta hasta con 0.3 mm.

**Interfaz común, `kit/demo.css` (pedido 30 de C y aviso de G, 24 dic). Nada de esto se toca antes del hash de la base:**

- **Chrome de las pruebas, callado (orden de Gato, 24 dic):** `abrirChrome` agrega siempre `--mute-audio` en `chrome-temporal.mjs`; también `taller/fuentes/captura.sh` y `herramientas-heroe.sh`. Solo calla las bocinas. `microscopio/fuentes/empaquetar-usb.mjs` no lo lleva a propósito: es el lanzador de la escuela y dejaría sin sonido al alumno. Falta correr `probar-sonido.mjs` con el cambio.
- **En curso (24 dic, 17:46), sin subir hasta verlo en Chrome:** los tres defectos de abajo, en `kit/demo.css` y `kit/paneles.js`, con `bateria-base.mjs sonido paneles mechero balanza` en la fila. El aviso ya pasó en 6 piezas; la × falló en la prueba y se repite esperando a que llegue a su lugar. Va también el arreglo de C para que «Prepárate» no tape el paso 1 del mechero a 360 × 640.
- **Candado de Chrome (orden de Gato, 24 dic):** subido, a9f3be25. Sin turno vivo del mismo carril, `abrirChrome` no abre en esta PC. Probado directo (no abre) y formado (abre igual y no deja restos). En GitHub, «sin ver». `captura.sh` y `herramientas-heroe.sh` ya pasan por él; el segundo no se corrió, porque usa Blender y está en pausa. Lo tomaron A, B, C, E, F y G. Falta que suban: A `motores/manos-lados`; B célula vegetal y paramecio.
- **Ollin acidez 1.0.0 (de E, 8b1eebac):** revisado y unido, sin conectar a ninguna página. Mi revisión en node: el balance de cargas cuadra (residuo 8 × 10⁻¹⁵), carbono y volumen se conservan, 55 µs por paso con 12 recipientes. E lo conecta en `conectar/ph`.
- **Célula vegetal y paramecio (rama local `d-celula-paramecio-sin-subir`, ed4c6618):** práctica completa: célula bien a 360 y 433; paramecio bien a 433 y una falla a 360 (una pista de tres renglones empuja la mesa 23 px). A 360 la mesa no llega a las orillas. Las dos cosas, pedidas a B. Pie y motores de la célula: en la fila.
- **Turno del 24 dic, 19:07:** sonido (con Chrome callado), mechero, balanza y avisos, bien. La × de los cajones dio 27 fallas de la prueba, no del cajón: corregida.
- **Subido a `integracion/ronda-4` (24 dic, 19:45):** 605896a9 kit (× de los cajones, avisos, «Prepárate») y 8e044616 hielo de Ollin. En Chrome, con turno: `paneles` 70, página de Ollin 27, mechero 19, balanza 22 y `tlahcuilo` 89, sin fallas. El hielo dibujado, sin ver: ninguna pieza lo usa todavía. Avisados E, A y C.
- **Pedidos de G al kit, subidos (70e616ac):** vistas a 360, × del Resumen y aviso que no tapa la pieza ni se estira. Visto en Chrome a 360 y 390. Límite: a 360 un aviso largo a veces no tiene hueco.
- **Por decidir (lo pidió G):** en PC la lista de pasos de Guíame lleva letra de 11 px y corta los nombres (`kit/demo.css`, `.pasos-lista li`). Propuesta: solo el número, más grande, y el nombre al pasar el mouse. Cambia el aspecto de todas las piezas: no se hace sin el sí de Gato.
- **Pellizco con un dedo sobre la pieza (lo halló G):** visto en Chrome por sus dueños en dinamómetro (d11ff796), prensa (4958c8b1), termómetro y estereoscopio (a350eff7). Balanza: C lo termina. Microscopio: avisado A.
- **Acercarse sin redibujar (lo hallaron C y G):** arreglado en `kit/camara.js`, local. En Chrome, rueda y dos dedos con 0.0 % de atraso en ocho piezas. Balanza con un dedo sobre la pieza: no se acerca hasta unir la rama de C (CAM.pasando). Termómetro con dos dedos: la prueba no halló dónde poner el dedo; corregida, en la fila.
- **Kit, local, sin subir:** la ayuda gris se esconde al acercarse (la prueba pasa en ocho piezas; vista a tamaño completo solo en prensa y pH) y «Soltar» ya no se encima en «¿Por qué?» (en la fila).
- **Después:** separación (8aa53484), cuando C vea los agarres; estereoscopio 81e4b007, dinamómetro 5d9534dd y prensa 0ffa5ae3. Balanza, cuando C avise. Termómetro a259135a y probeta eee95612, cuando E los vea y se apruebe la probeta.
- **Manos corregidas, subidas (6db23b3d, Maitl 2.0.0):** las tomaron todas las ramas; F quitó su volteo (0f0da4c7). Falta: C ve cada agarre en balanza, mechero y separación (en la fila); no unir balanza ni separación hasta su aviso. 5 capturas de A sin ver.
- **Manos, izquierda y derecha (decisión de Gato, 24 dic):** la malla es una izquierda. Lo corrige A en `kit/manos.js`, en rama suya, sin tocar mallas y con prueba automática. D lo une cuando A avise con su commit y le dice a todos que lo tomen. Nadie más voltea manos en su pieza.
  - En la base usan `crearManos`: mechero y separación (dos manos), balanza y la mesa «agarres» de Maitl.
  - Al unir: `npm run armar` y `bateria-base.mjs mano agarres360 agarres390 agarres1280 mechero balanza` más la prueba nueva de A. Separación la revisa C en su rama.
  - Después de unir: F quita su intercambio en el mismo momento en que tome el cambio, ni antes ni después; C vuelve a ver a tamaño completo cada agarre de mechero, separación y balanza.
- **Hielo en Ollin (pedido de E):** hecho y probado en node, **sin ver en Chrome y sin subir**. Está en la rama local `d-hielo-sin-subir` (29b54090), térmico 1.7.0. Falta: traerlo a `integracion/ronda-4`, `npm run armar`, y en el siguiente turno mechero, balanza y `probar-ollin-pagina.mjs`. Si pasa, se sube y se le avisa a E.
  - Rearma balanza, mechero, separación y termómetro. En la práctica de 8000 pasos ningún número de antes cambia; la huella sí, por tres cuentas nuevas (docs/ollin-cambios.md).
  - «verificar»: cuánto calor pasa del agua al hielo (450 quieta, 2000 agitada, W por m² y °C).
- **Célula vegetal (c5b7c7e0) y paramecio (3ad542fb):** unidas sin choques en la rama local `d-union-celula-sin-subir` (7a6d3c33), **sin subir**. Sin navegador todo bien; 5 de 5 motores cada una. Falta la batería en Chrome a 360, 433 y 1280, con capturas vistas por D. B las vio a 433.
  - Pendientes de acomodo que anotó B: «Guardar» pegado a la fila de abajo con «Con botones» abierto (las dos); «Guardar» casi toca la pista de dos renglones (paramecio); la tarjeta del paso 5 tapa medio letrero «Agua de charco» (paramecio, 433).
  - Error de D, 24 dic: de 19:03 a 19:05 abrió dos pruebas de Chrome sin turno, encima del turno de C. Las que abren Chrome no siempre nombran `chrome-temporal`: también entran por `probador.mjs`. Avisados B y C.
- **Tablero de motores (pedido de B):** ya cuenta lo que la pieza pide al tocar «Empezar» (194a6a64).
- **Siguiente turno, después de los paneles:** `probar-tlahcuilo.mjs` sobre `ronda-4` (no se corrió para la base). A ve en su rama «con la luz apagada, el cono se apaga» en MAL, en deluxe, y pregunta si también sale aquí.
- Tlahcuilo 1.3.0 a 1.4.1: A lo vio en Chrome (`motores/microscopio-seis`, `b6a9a1fe`) y pide no unirlo: orilla de la piedra a escalones y azul parejo dentro de la flama.
- Pedido de G, sin prisa: que el número no se separe de su unidad al cambiar de renglón («20 / mL») en Guíame, avisos y tarjetas de reto: espacio duro al pintar el texto, una sola función en el kit. `kit/guiame.js` es de E: se acuerda con E.
- Defectos, justo después de «base lista»: la × de los paneles tapa texto (visto a 390 px en Material y Resumen), y `.kit-lupa` en PC cae sobre el panel derecho (G lo vio en su propia lupa, con la misma regla; en `.kit-lupa` está sin ver).
- Defecto, también después de «base lista» (G, visto a 390 px en el dinamómetro, pasos 6, 10 y 11): el aviso tapa el texto del paso de Guíame. `ESTORBA`, en `kit/paneles.js`, solo cuenta `[data-tlamatini] .paso-texto`; G propone agregar `.paso-texto`. Al cambiarlo, probar que al aviso le quede lugar a 360 px.
- Aspecto, espera a la probeta aprobada: «Ver todo» parece siempre elegida, y el título de la pieza va sin fondo y se encima al instrumento de cerca.

**Cuadros vacíos (reporte de C):** al bajar la calidad salían 2 y ahora 0 en las diez piezas (`kit/calidad.js`, `probar-cuadro-vacio.mjs`). Al esconderse la barra del navegador siguen saliendo 2 en todas las piezas viejas: su ResizeObserver borra el lienzo después de pintar. En el molde ya está corregido; en las viejas, cada dueño.

**Tela con cápsula (pedido de C, para después):** Ollin no cuenta el gas caliente que cruza la malla; por contacto solo pasan 0.2 W por grado y no hierve.

**No entró a la base:** interfaz 1.0, entrada nueva del mechero (etapa 1), balanza a medias (`1f9a69e2`) y El canal.

**Encargo anterior (mañana), cerrado:**

## Encargo de la mañana: `Documents/amoxtli-reunion/ENCARGO.md`

GitHub es solo respaldo: subir con `[skip ci]`, sin esperar corridas ni arreglar rojos. **Siguiente paso: el primero que no diga «hecho».**

| Paso | Estado |
|---|---|
| Reglas 1 a 14 en `CLAUDE.md`, documentos corregidos, columna «Aprobada por Gato», `revisar:reglas` | Hecho |
| Toque firme en Clasifica, Vacunas y la unidad | Hecho: 6 de 6 en las tres páginas, y frenar la lista fuera del botón no abre nada |
| Unir C hasta `8b31032d` | Hecho. En la PC pasan mechero (28) y Clasifica (26). Separación traía el misterio dos veces por mi mezcla: corregido, y su prueba de motores pasa (14) |
| Unir F `2978b5e8` | Hecho (`ad5e70ba`). Pasan `probar-pagina` y `probar-salon`; `probar-interfaz` falla en la portada del muestrario en celular (avisado a F) |
| Molde por dentro (`docs/molde.md`) | Hecho y probado sin Chrome (`1eba3e56`); en Chrome, las cuatro piezas pasan todo menos «sin avisos»: a la carpeta de prueba le faltaban las muestras de sonido. Corregido: tanda 11, todo bien, igual que «¿Por qué?» en la unidad |
| Reunión: `amoxtli-reunion/D.md` | Hecho: tres ideas, opinión de A, C y E (B, F y G no estaban) y la pieza más cerca. `RESUMEN.md` lo escribió B |
| Lectura en el molde (prueba de E, `703c4805`, copiada sin cambios) | Cada pieza nace con `contenido/lectura/<id>.json`; probado sin Chrome. En Chrome: en celular se lee todo; en PC y proyector salieron letras chicas y pasos pálidos. Corregido: tanda 13, se lee todo en los cuatro tamaños y las cuatro piezas pasan |
| Reporte final | Hecho, 24 dic. Sigue lo que Gato decida: aprobar las piezas modelo (de ahí sale el aspecto del molde), permiso para borrar dos archivos y los pendientes de abajo |

**No se une hasta que Gato apruebe:** la interfaz de A, el diseño nuevo del mechero ni «Entrar a la célula». Tampoco la balanza a medias (`1f9a69e2`).

## Dónde está cada cosa

| Rama | Copia local | Qué lleva | Estado |
|---|---|---|---|
| `integracion/ronda-3` (`6a000242`) | `biblioteca-d-integra3` | La ronda 3 completa, PR #103 | No se le sube nada. Gato repite los trabajos en rojo |
| `integracion/ronda-4` | `biblioteca-d-ollin3` | La ronda 4, sale de `motores/panel` | En curso |
| `rescate/ronda-4` (`be0e69f9`) | `biblioteca-d` | Lo que dejó la sesión dañada, **sin probar** | Solo respaldo: no se fusiona ni se borra |

## Ronda 4: orden y avance

| Paso | Estado |
|---|---|
| Pedido 17 de C: las pruebas encuentran `/interfaz/`, `/pagina/` y `/contenido/` | Hecho: `kit-instrumentos/fuentes/ruta-servida.mjs`, dueño único |
| «Movimiento reducido» fijado una vez en `probador.mjs` | Hecho y comprobado con una sonda. Las suites con Chrome propio no lo heredan |
| E · `motores/por-que` `bdb0dcde` | Unida y probada en la PC, con sus arreglos del botón del gas y del termómetro; faltan en GitHub. **Gato no aprobó pH, probeta, dinamómetro ni termómetro** (faltan motores, números que no se leen, aburren): que funcionen no quiere decir que estén listas |
| B · `unidades/lo-vivo-motores` `49b708ba` | Unida y probada en la PC. Roja en `paramecio-1` (360 px): letreros encimados y la mesa salta; ya venía en su rama, avisado en `docs/carriles/B.md` |
| A · `motores/microscopio-seis`, solo hasta `58b69ada` | Unida. En la PC pasan los seis motores, enlace con la unidad, botones de las piezas y ejemplo de Tlahcuilo; el revólver y los objetos se cortaron por tiempo, sin fallas hasta ahí. Lo que sigue es la interfaz del kit y espera a Gato |
| C · `piezas/quimica-completa`, hasta `8b31032d` | Unida, con su misterio y su predicción del mechero. Los de E quedan guardados en `contenido/misterios`, sin conectar. Se quitaron los dos atajos: el mechero ya usa `M.derramar` y la llamarada de Ollin |
| F · `diseno/pagina` `2978b5e8` | Unida (`ad5e70ba`). En `plantilla/interfaz` ganó F |
| G | No entra |

## Rojos de la ronda 4 en GitHub (#366, `46ac36c6`: 39 bien, 8 suites en rojo)

| Suite | Qué falla | Qué es | Quién |
|---|---|---|---|
| `por-que` | Botón del gas tapado a 360 px | Real. Arreglado por E; en verde en su rama (#372) | E, listo |
| `termometro` | Botones de la comparación no libres y paso «apagar» | Real. Arreglado por E; en verde en su rama (#372) | E, listo |
| `clasifica` | Comparar y árbol de consulta | B dice que lo arregló en `49b708ba`, ya unido. Falta verlo en GitHub | B |
| `paramecio-1` | Letreros encimados, etiqueta del macronúcleo, la mesa salta 23.4 px | Real, igual en la PC | B |
| `maitl-intencion` | El revólver no pasa del segundo objetivo | Real, igual en la PC: tras girar, la vista lo deja detrás de los botones | A |
| `unidad-3` | En proyector, el misterio enseña dos botones con acento | Real, de diseño. También rojo en la rama de B | B |
| `f-interfaz` | El muestrario no pasa su revisión de pantallas | Real: en la portada a 360 y 390 px un botón de icono se encima con el título. Sigue igual con lo último de F | F |
| `unidad-1` | El microscopio no avisa que ya se enfocó | **Sin causa todavía.** Pasa en la PC; en GitHub, a veces | B, con A |

Ninguna se agregó a `fallas-conocidas.json`.

## Los cuatro rojos del PR #103

En la corrida #366 `demo-2`, `mechero-2` y `separacion-2` salieron en verde. `paramecio-1` sigue rojo, por lo de arriba.

Ninguno se repitió en la PC, ni con el Chrome limitado a 2 núcleos. Las causas salen de leer el código; **falta verlas pasar en GitHub**.

| Trabajo | Causa probable | Arreglo |
|---|---|---|
| `demo-2` | La página abre el ocular cuando acaban de llegar las texturas; la suite esperaba 2 s fijos y tocaba «Controles alternativos» sin que estuviera a la vista | Espera a que el ocular esté a la vista |
| `mechero-2` | El aviso «Aquí está agrietada» dura 3 s y se leía después de soltar | Se mira mientras pasa el dedo |
| `separacion-2` | El papel tarda en volver al platillo y el dedo caía donde ya no estaba | Espera a que llegue y suelta cuando la sal cayó |
| `paramecio-1` | La etiqueta dura 5 s de reloj y la suite tomaba una foto entre sus dos comprobaciones | Lo corrigió B (`c1447e57` y `b24d65e5`) |

## Del rescate

| Parte | Estado |
|---|---|
| Panel de motores: renglón en cel, unidad y prensa, «no aplica» con su razón | Listo: 33 de 33 en la PC, sin tapar textos ni botones |
| pH: si la tira se vence, Guíame repite la medida | Listo: 41 de 41 en la PC. **Textos nuevos por aprobar** |
| Ajustes de captura-ph, captura-probeta y captura-demo | Traídos, menos refrescar la tira dentro de «comparar y anotar»: podía esconder la falla |
| `probar-paramecio`: cambiar a «ligera» si la página va lenta | Sin traer: decidir con B |
| 50 toques de «Mi cuaderno» | Rehecha: `probar-cuaderno-toques.mjs`, siete condiciones, dos tamaños |
| Mezcla vieja de F (`a787f3b5`) | No se trae |

## Después de las mezclas

1. Pedidos para D. Hechos: 10 (`.glb` comprimidos en `medir-arranque`), 12 y 13 (térmico 1.5.0: llamarada sin tope y `M.derramar`), 11 y el registro de suites de A y C en `suites-cambiadas.mjs`, 17.
2. «Mi cuaderno» de Clasifica: **causa encontrada.** Si la lista todavía se desliza, Chrome usa el toque para detenerla y el botón no recibe «click»
   (7 de 7 a 360 px, también con el botón fijo de B). Arreglo: `kit/toque-firme.js`, conectado en Clasifica. Otras piezas con lista y botones fijos pueden
   tener lo mismo (Vacunas, la unidad): lo conecta cada dueño, con una línea.
3. Tabla de `revisar:motores`.
4. **El molde:** camino B aprobado (`docs/propuestas/molde.md`). Por dentro empieza al cerrar la ronda 4; por fuera espera a las dos piezas modelo.
5. Rendimiento sin medir; celular real y sonidos, sin probar.

## Para seguir sin tropezar

- Chrome y Blender, siempre por `turno.mjs`, con `CARRIL=D` y una sola ficha por chat; `--integracion` da prioridad. Tope: 15 min.
- Con menos de 20 GB libres no arranca ninguna prueba. El 24 dic Windows agrandó `C:\pagefile.sys` a 30 GB y el disco quedó en 20: solo se recupera reiniciando.
- Resultado de GitHub: `node plantilla/modelos/kit-instrumentos/fuentes/resultado-github.mjs <rama>`. Son 60 consultas por hora para todos los chats.
  Cada push cancela la corrida anterior de esa rama; una completa tarda cerca de 70 min.
- `npm run armar` después de cada mezcla, y agregar por nombre los `armado/parte-*.js` nuevos. `armado/` no se arregla a mano.
- Hay choques que git no marca: B sirve sus suites desde `plantilla/` y E mandaba `/interfaz/` un nivel arriba. Usar `rutaServida`.
- En la PC no hay Python ni `gh`: los arreglos por programa, con node.

**Pendiente, sin correr en esta ronda:** el color nuevo de los pasos de Guíame (`kit/demo.css`) no se ha visto en las piezas ya hechas, solo en el molde. GitHub no ha corrido nada desde `[skip ci]`.
**Fallas abiertas, con su aviso:** separación a 360 px (C), microscopio en PC y revólver a 360 × 640 (A), portada del muestrario en celular (F).

## 24 dic, mediodía · lugar por omisión

- **Rama `arreglo/lugar-general`** (desde main, dos commits, sin `[skip ci]`): el lugar por omisión de Ollin es la Ciudad de México, 2240 m, 92.6 °C. Falta que Gato abra el PR.
- **`integracion/ronda-4`** ya la trae, con lo que solo está aquí: misterios, ficha del maestro, termómetro y tubo del mechero.
- Los demás chats: `docs/traer-lugar-general.md`. El historial y las ramas viejas no se tocaron: lo decide Gato.
- Ya la trajeron A, B, C, E, F y G a sus ramas activas (comprobado en GitHub). Falta decidir `piezas/separacion-rapida` y las ramas viejas.
- Si Gato aprueba el prototipo de la flama (C), anotar `sub-flama/flama.js` y `sub-flama/probar.mjs` en la lista de conectadas de `probar-ollin.mjs`: hoy ahí marca 1 MAL solo por eso.

---

# Lo que decía el relevo hasta el 31 dic 2026 (se recortó a una página)

## Relevo de D (motores, molde e integración) · 27 dic 2026

Para un chat sin memoria. Lo anterior está en `docs/relevo/archivo/D.md`; no hace falta leerlo.

### Dónde
- **Rama:** `integracion/ronda-4`, la única a la que sube D. Lo último que se unió: la tercera tanda del 27 dic (abajo).
- **Carpeta:** `%LOCALAPPDATA%\Temp\claude\s\973568055865\scratchpad\antes`, sin rama puesta y con node_modules. Si ya no está: `git worktree add --detach <carpeta nueva> origin/integracion/ronda-4` y `npm ci`.
- No se trabaja en `biblioteca-infografias` ni en carpetas de otros chats. Las otras carpetas de D en ese scratchpad son copias viejas: lo útil ya está en ronda-4. No se borran sin permiso.

### Terminado (Gato aprobó unirlo el 26 dic)
1. **Molde** (`dinamometro-molde`), con presentación y «La aguja, de cerca» con el modelo real. **Aprobado.** Quieto dibuja 0 veces; respeta Deluxe; sin raya bajo el círculo.
2. **Blanco frío** (9d418754 de A), con sombra en balanza y mechero y los colores del kit en el estereoscopio (ya no usa `tono.js`; el archivo sigue ahí).
3. **Balanza con sal** (db95a41f de C, incluye ef3398b8).
4. **Probeta «Mide 37 mL»** (f71ead25 de E), con el cambio del catálogo y la piedra pegada al dedo. La probeta vieja no se borra.
5. Antes: prensa, dinamómetro, pH, termómetro, estereoscopio con luces, límites de celular y caja para escribir.

### A medias
Nada a medio unir.

### Encargo vigente (Gato, 28 dic, noche) · rama `integracion/comodidad`
**Commit definitivo para A: `5126c818`.** A ya lo tomó en `motores/ver-por-dentro` y conectó `leeTope` y `OF.sigue` (`a566f1bd`, según A). Lo que sigue en esta rama son documentos. Al 31 dic no hay nada a medio escribir.

**Errores de las pruebas de D, sin corregir** (los avisó A; la causa se leyó en el código, nada se vio en Chrome)
- Pasos `cierre`, `centra` y `cierre_40`: **sí están** en la práctica. `comodidad/pasos.mjs` no lee `es` ni un `paso()` con condiciones anidadas.
- «La frase no dice dónde» es falso: `pantalla.mjs` busca `{lado}` tal cual y la pantalla ya dice «izquierda».
- «Te pasas del tope y nada lo dice» puede ser falso: no cuenta un aviso que ya estaba en pantalla.
- «Pasa por debajo» puede ser falso: `choque.js` mide contra toda la caja de la platina, no contra su cara de arriba.
- «Ya no se puede continuar» y «se ve y no se mueve», con el tornillo chico: por ver en Chrome. A dice que responde y que la pantalla lo explica.
- La laminilla en la mano avisa a los 2.3 s (medido por A) y el límite es 2 s: no es error de la prueba.
- `probar-minijuego` (D) sigue en rojo: en un paso el juego no llega a abrirse. Causa sin confirmar.

**Propuesto a Gato, sin respuesta:** corregir primero estas pruebas y minijuego, y después seguir el orden de abajo.

**Qué trae**
- A `5cca0188`, C `f41390f2`, F `7d7253ee` y E `22df714a`, con el molde de D. Armados rehechos.
- La prueba de los ocho cuadros ya no cuenta botones que no se ven (parche de Coordinación).
- Los tres datos de C (pinza, gotero y papel) están en `microscopio-demo/comodidad.json`, que queda como lista única. `manos/controles-microscopio.json` ya no guarda copia; los dos medidores de C leen la lista única.

**Probado**
- Sin Chrome, sobre esta unión: las doce revisiones, `probar-comodidad` (37), `probar-pieza-nueva`, `medir-oficios` y `medir-recorrido` (dos mallas, las dos manos).
- En la nube, Coordinación jugó `ecdad152` en ligera: 80 de 80 a 433 y a 360. Es el commit de **antes** de sumar lo último de A, C y F. **Este no se ha jugado en Chrome.**

**En rojo a propósito** (`revisar:comodidad` del microscopio)
- Ocho sonidos suenan con la grabación de otro objeto (R8, A). Según A, `revolver.gira` no tiene grabación propia de giro.
- La crema de la portada (R7, Diseño), en Chrome.
- Los demás rojos de GitHub: `docs/rojos-de-github.md`.

**Al conectar, A**
- En el ocular, en cada cuadro: `OF.sigue(id, t, { gira, ocular: true })` en vez de `OF.de(…)`; con `de` el cambio atraviesa los tornillos (lo pidió C).
- `tope_en`, `tope_con`, `enfocar_lejos` y `enfocar_lejos_40` pasan a `leeTope` de E.

**Después, en este orden**
1. Regla 8 de Motor, sin empezar a escribir: copiar `visual/visual.js`, `regla8.mjs` y `reloj.js` a `fuentes/visual/` y llamarla desde `comodidad/pantalla.mjs` con `camara: false`. Se usa «quemado»: mancha blanca plana, máximo 0.5 %. Sustituye al 20 % de `LIMITES.BLANCO`, también al abrir. Con una falla de juguete de mancha chica y los tres ejemplos `quemado-*.png`. Debe fallar con el microscopio quemado.
2. Perillas y tornillos: probarlas girando alrededor de su centro, hacia los dos lados. Hoy da por fija la de Pesar, y sí gira.
3. Ver R1 a R9 en Chrome: juguete, esta unión y `cbd70278`. También la práctica impresa, minijuego, Ollin, `probar-molde` (actividad) y `probar-cuadro-vacio`.
4. F21 de G, las herramientas que le faltan a la interfaz nueva para La sal (lectura, marca, presenta, lleva y balanza). Tope, 17 de enero. F16, poner agua a partir de datos, solo está anotado.

El respaldo de Motor (pesar-10) está en la rama `prototipos/motor-balanza`, `2839dcee`.

### Encargo anterior: «Cómoda a la primera» (Gato, 28 dic) · rama `arreglo/comodidad-d`, desde `cbd70278`
- Fuente: `amoxtli-reunion/comodidad/COMODIDAD.md`. Lo mío: `D.md` (por qué se nos pasaron las siete fallas) y `CONTRATO.md` (borrador 4; falta el «de acuerdo» de F).
- **Contrato:** `comodidad.json` en cada pieza, `kit/pieza/comodidad.js` lo revisa, `docs/comodidad.md` lo explica. `pieza:nueva` lo pide y no crea la pieza si falta algo.
- **La prueba:** `npm run revisar:comodidad` (`fuentes/revisar-comodidad.mjs`; lo que mide en pantalla, `fuentes/comodidad/pantalla.mjs`; cómo lee cada pieza, `en-pagina.js`). La prueba de la prueba: `probar-comodidad.mjs`, con `--chrome` para la pieza de juguete.
- **Lo aprobado:** `docs/aprobadas-por-gato.json` anota partes. «Por confirmar»: el sonido por dientes y la carga limpia (solo existen en `amoxtli-reunion/microscopio-tarde/cambios-de-la-tarde.diff`).
- **No se mide todavía:** hacia dónde va la parte respecto al dedo, que siempre haya salida, y dos dedos (G, 28 dic; propuesto a A).
- **Del molde, pendiente:** la página con la que nace una pieza sigue siendo la provisional (G, F2) y sus pasos se escriben a mano (F6).

### Encargo anterior: la fábrica está ABIERTA (Gato, 27 dic)
- **Parte 1, hecha:** el coordinador repitió en la nube `probar-molde` (88), `probar-panel` (33) y `captura-dinamometro` (131) sobre `49e8ca8e`: en verde.
- **Unir seis ramas, hecho:** `8c9bb6a3`, con armados y las 12 revisiones. En Chrome solo se vio el dinamómetro (práctica completa y aguja a 433). Falta ver balanza, probeta, separación y mechero; la probeta f1c20b9a venía «SIN VER EN CHROME».
- **Parte 2, para G (entrega el 2 ene): escrita.** Cómo se usa: `docs/molde.md`, «Llevar, equilibrar y mezclar». Ejemplo: `kit/ejemplos/balanza-molde.html`.
  - Llevar a su lugar: `kit/pieza/lleva.js`, encima de `mano.js` de A.
  - La mano: `hueco()` aparta el lugar de «Soltar», y la calidad no sube sola mientras se lleva algo.
  - Equilibrar, también solo la fina: `kit/pieza/balanza.js`. Botón que espera: `boton_si` en `practica.js`.
  - La sal en Ollin: `termico.disolver` (opcional), `mesa.calibra`, `trae`, `vaso.masa_g` y el mundo «aparte» para la aguja, en `kit/pieza/ollin.js`.
  - Pruebas: `probar-sal-balanza.mjs` (sin Chrome) y `probar-balanza-molde.mjs` (con turno; pasó a 360, 433, 1366 y 1920). `probar-mano-molde`, `probar-lupa-aguja` y `probar-dinamometro-molde` a 433, en verde.
  - Sin ver: la sal dibujada (es de C y de G), deluxe en el ejemplo, celular real y Safari. Gato no lo ha usado.
- **Segunda tanda, unida el 27 dic con el sí de Gato, por commit y en este orden:** `069c5287` estereoscopio a 360 · `09951c80` revisión de Ollin · `d20745ac` mano en movimiento (aprobó el puño) · `2e509a3d` microscopio «¿Por qué?» · `56077145` hoja de la probeta · `f449ea45` separación «¿Por qué?» · `864fd897` célula en proyector. Solo chocó `armado/`.
- **El platillo (falla que halló la nube):** lo puesto en una superficie que se mueve va con ella: `acompanar()` en `kit/maitl-nucleo.js`, Maitl 2.4.0. A 6 cuadros por segundo, el código viejo no avanzaba ni en 20 s; ahora, 1.5 s. Pruebas: `probar-maitl-nucleo.mjs` (última parte) y `probar-balanza-molde.mjs <carpeta> 433,1366 lento`.
- **Ollin térmico 1.8.1:** la sal que se apartaba en el aire. Prueba: `probar-resto-ollin.mjs`.
- **«Soltar»:** de vidrio al llevar algo y azul sobre su lugar (`sobre()` en `kit/pieza/mano.js`); mientras, los demás botones van oscuros.
- **`revisar:sonido`** ya entiende una página que usa sonidos de varias piezas (la célula): cada toque se revisa contra la suya.
- **Pruebas de E, unidas (`d0e5c786`, 27 dic):** `probar-por-que` ya acepta el botón en cualquiera de las dos orillas, y `probar-mide` espera a que la hoja llegue al cuaderno.
- **Guardar, en el molde (27 dic):** «Guardando…» y solo «Guardado» cuando la hoja llegó al cuaderno; si falla, lo dice y queda «Volver a guardar» (`kit/pieza/practica.js`; `docs/molde.md`). En la probeta lo hace E. Pruebas: `probar-practica.mjs` y `probar-guardar-molde.mjs`.
- **Visto en Chrome ya junto (27 dic):** ejemplo de la balanza (360, 433, 1366, 1920 y a 6 cuadros por segundo), mano, aguja a 433, balanza (arranque, toques y física), célula a 390 y en proyector, probeta a 433, mesas de Maitl y «¿Por qué?».
- **Falla que ya estaba y sigue:** mesa «agarres» de Maitl: falla si antes se abrió otra mesa en el mismo Chrome; sola pasa, y con el código viejo pasa lo mismo.
- **Tercera tanda, unida la noche del 27 dic con el sí de Gato (`0bfa04f5`):** `766b29b4` pruebas-e · `896afabb` letra-proyector · `93f21104` probeta-guardando · `9402f77a` estereoscopio-celular · `a01beeb9` clasifica-mouse · `056f6243` balanza-dos-avisos. Sin choques.
- **Tabla de piezas:** `npm run panel:piezas` lee el código y escribe `docs/panel-piezas.md`; con `-- --revisar` falla si ya no está al día. Los motores salen de `revisar-motores.mjs --json`.
- **Pedidos de G al molde, sin hacer (no estaban en el encargo de esa noche; los decide Gato):**
  1. «La aguja, de cerca» (`kit/pieza/balanza.js`): en celular el rótulo sale a la izquierda y tapa el vaso donde cae la sal. Debe ir arriba o abajo del círculo si a la izquierda no hay lugar. Es el único que le estorba.
  2. `conTlahcuilo`: decir en los datos qué nodos no se juntan (el agua del vaso).
  3. `conMarca`: la flecha «distancia» en escalas acostadas.
  4. `conBalanza`: aceptar más de una `vista`.
  5. `conMano`: por dónde se toma y a qué altura viaja cada objeto, quitar la sombra y la línea de Maitl, y un conector para `kit/escribe.js`.
  6. Los que llegaron después están en `historia/estilos-3d`, `docs/propuestas/practica-con-el-molde.md`, «Registro de la fábrica».
- **Visto en Chrome ya junto (`0bfa04f5`):** estereoscopio Guíame en cinco tamaños de celular, clasifica (arranque, grupos y errores), probeta a 433, balanza (arranque, errores y prueba), célula en proyector, y la letra del kit a 1920 en diez piezas y a 360 en cuatro. Todo en verde.
- **Unión del 27 dic por la tarde (Gato la aprobó).** Entraron, cada una en su commit: `arreglo/quimica-noche` (`627c404a`), `arreglo/vivo-noche` (`82743364`), `arreglo/medir-noche` (`15365000`), `arreglo/microscopio-360` (`29c5f4a4`), `arreglo/prensa-noche` (`270a8b77`), `interfaz/caja-comun` (`3a44b22b`) y `motores/mano-personaje` (`d00b7fb7`) con su arreglo. No entraron `piezas/la-sal`, el motor gráfico nuevo ni `diseno/muestra`.
  - **Mano azul:** sale solo donde la pieza dice `"modelo": "personaje"` dentro de `"mano"`; sin eso, la holograma. Hoy solo la pide `maitl/ejemplos/mano-molde.html`.
  - **El arreglo de la mano, corregido:** tal como venía, también cambiaba el puño: los dedos se metían 5 mm en el cilindro y el brazo entraba de lado. Ahora el «desde» del agarre vale para todo menos el puño. El agarre del mango no se ha visto aquí: lo usa la sal.
  - **Caja común, corregida:** a 412 y 433 px se partía «Controles alternativos» en estereoscopio y microscopio (una regla en `kit/caja.css`).
  - `probar-ollin.mjs`: la lista de B sin `balanza/mesa.js`; quedan 4 pendientes.
- **Rama `prueba/todo-junto` (`e9af9acd`): de ahí solo falta la sal, que no pasa sin el sí de Gato.** Trae ronda-4, `motores/mano-personaje` (`d00b7fb7`) `piezas/la-sal` (`05881062`) e `interfaz/caja-comun` (`3a44b22b`, sumada a las 09:27 con el EN VERDE de E). 12 revisiones en verde; en Chrome, mano, ejemplo de la balanza a 433 y la sal completa a 433 y 360.
  - **Falla que solo se ve ahí:** en la sal, la mano azul no pinza la cucharadita ni la varilla y tapa el vaso. Las pruebas no lo notan. Causa probable, según A y sin comprobar: a la azul solo se le midió el agarre «cilindro», y la sal pide «pellizco». Salida reversible, sin probar: `"modelo": "holograma"` dentro de `"mano"` en los datos de la sal.
  - **Caja común, ya junta:** `captura-caja` en las ocho piezas a 360, 1366 y 1920: 198 pantallas bien. Guíame del estereoscopio en cinco tamaños de celular: bien. No jugué prácticas completas con ella; E jugó cinco a 360.
  - **Letra que no crece en proyector:** en el microscopio, los botones de calidad (13 px) y su aviso (12 px) son fijos. Ya estaba en ronda-4, no viene de la caja. `panel-piezas.mjs` no lo ve: solo mira las reglas desde 1600 px. Falta enseñarle también la letra fija de fuera.
- **Guardado con dos textos:** al fallar, el molde dice «Tu hoja no se guardó» y «Volver a guardar»; la probeta, «La hoja no se guardó» y «Guardar en mi cuaderno».
- **No unir:** `arreglo/fallas-conocidas`.
- No editar `docs/estandar-instrumentos.md` (lo divide B) ni el bloque de proyector de `kit/demo.css`: E trae ronda-4 y lo resuelve en su rama.

### Qué se probó, ya todo junto (PC, Chrome con turno, 26 dic)
- **Molde:** práctica completa a 360 y 433. «La aguja, de cerca», ya unida, a 433 en ligera, alta y deluxe.
- **Balanza:** sal a 360, 433 y 1366; brazos a 360 y 433; Guíame a 360.
- **Probeta:** práctica completa y «Mide 37 mL» a 360 y 433. Su prueba fallaba por tocar la flecha antes de que saliera; ahora la espera y falla si tarda más de 200 ms.
- **Estereoscopio y mechero:** una captura de cada uno, a 433.
- Las 12 revisiones sin Chrome.

**Sin ver ya junto:** celular real, Safari, sonido con oído, deluxe a 360 y su costo en un celular lento, Deluxe elegido desde Ajustes, prácticas completas de mechero y estereoscopio con el blanco frío, y computadora y proyector (salvo la sal). Gato no ha jugado la balanza y la probeta ya unidas.

**Siguiente paso exacto:** esperar el encargo de Gato sobre `piezas/la-sal`. Al unirla, pedir ahí la mano azul y ver el agarre del mango.

### Después de abrir, en este orden
- Pestañas del kit: «Ver todo» y la tocada se ven elegidas a la vez; solo una. Guíame trae letra de 11 px.
- Balanza: contorno punteado en ligera (ya estaba) y sus pesitas aún algo cremas (color de A, en `kit/pintura.js`).
- `probador.mjs`: densidad real como opción de `arrancar()` (lo pidió F, por sus bordes finos).
- Fichas a 360 de B (`contenido/celular-escuela`, ad95e4e6).
- Sonidos de A, 4 al 10 ene: en su rama, un puente opcional en `kit/pieza/caquiztli.js`; D lo revisa.
- `motores/reposo-nitido` (0eefc638): no juntarlo con «La aguja, de cerca» hasta que A lo resuelva.
- Letra: pH (162 avisos) y termómetro (85), los revisa E.
- Sin unir; se enseñan primero a Gato: `conectar/celula-sube-ocular` 44c8a539, `conectar/letra-proyector` cb9b4e48, `conectar/mechero-separacion-manos` 399e6746.
- La memoria sube unos 2 MB por apertura: anotado, no detiene.

### Decisiones vigentes de Gato
- Una pieza a la vez. Nadie une nada sin su sí. Nada nuevo en las cinco piezas del encargo: solo arreglos.
- Arreglos de acomodo ya probados: D los sube y avisa. Aspecto, textos y formas nuevas de usar algo: se preguntan.
- «Listo» = visto en Chrome, sin nada escondido trabajando y jugado por él.
- En pausa hasta el 26 feb: personajes, la casa, laboratorios oscuros e idea del mechero. `diseno/muestra` no va en la fábrica.
- Nombres: junto a su objeto; si no caben, al tocar. Nunca se esconde el que pide el paso.
- No borrar archivos ni ramas (falta su lista). Blender, en pausa. Sin main, sin PR, sin forzar, con `[skip ci]`.
- No tocar: `kit/cuaderno.js`, `kit/guiame.js` y la caja de escribir (E), `kit/tinta.js`, `kit/pieza/presenta.js` (G).

### Errores que costaron tiempo
- Unir algo al molde sin repetir `probar-lupa-aguja`: dibujaba quieto y nadie lo vio. Siempre correrla.
- −0.0000 y 0.0000 son textos distintos: comparar números, no textos.
- Los choques en `armado/` no se arreglan a mano: `git checkout --ours <archivo>` y `npm run armar`.
- Una falla que se quita al usar la tarjeta gráfica no era lentitud de la prueba: era una falla con cuadros lentos (el platillo, 27 dic). Repetir siempre a 6 cuadros por segundo.
- No armar ni editar mientras corre una prueba propia.
- Una prueba nueva debe fallar con el código viejo; si no, no prueba nada.
- Antes de quitar una carpeta de trabajo: `cmd //c "rmdir <carpeta>\node_modules"` (es un enlace; si no, borra el original).

### Comandos
```
npm run armar
npm run tipos && npm run lint && npm run armar:revisar && npm run revisar:piezas
node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs --estado
CARRIL=D node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "probar-lupa-aguja" "node plantilla/modelos/dinamometro-molde/fuentes/probar-lupa-aguja.mjs <carpeta> 433"
git push origin HEAD:refs/heads/integracion/ronda-4
```
Las demás revisiones: `revisar:` niveles, duenos, manifiesto, sonido, motores, reglas, versiones y ajustes. Chrome, siempre con turno, uno a la vez y menos de 10 minutos. Lo que no mide velocidad lo corre el coordinador en la nube: dale rama, commit y comando.

### Leer primero
1. `docs/molde.md`
2. `plantilla/interactivos/kit/pieza.js`
3. `plantilla/interactivos/dinamometro-molde/dinamometro-molde.json`
4. `docs/lecciones.md`
5. `amoxtli-reunion/FABRICA.md` (en Documentos, fuera del repo)
