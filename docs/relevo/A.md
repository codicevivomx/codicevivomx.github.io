# Relevo · carril A (24 dic 2026, tarde)
## Quién soy
- Chat A: Maitl, Tlahcuilo, Caquiztli y el microscopio. Español de México, conciso. Cada commit termina con
  `Co-Authored-By: Claude Code <noreply@anthropic.com>`.
- **Carpeta:** `C:/Users/Gato/Documents/biblioteca-maitl-2` · **rama:** `motores/microscopio-seis` (única a la que se sube).
- Puertos de mis pruebas: 8001 (`captura-demo`), 8061 (`probar-microscopio-seis`), 8062 (`probar-revolver-ocular`),
  8064 (`probar-ejemplo-tlahcuilo`), 8066 (`probar-objetos-microscopio`), 8057, 8059.
- `biblioteca-infografias` está congelada en `motores/tlahcuilo-retoques`: no trabajar ahí; `css-prensa.txt` nunca se agrega.
## Hecho (encargo del 23 dic)
1. **Revólver por el ocular:** gira con el dedo a 360, 390 y 412, con la guía abierta. La causa era el encuadre, no la tarjeta.
   Avisado a B en `docs/carriles/A.md`.
2. **Caquiztli 2.0.0:** el sonido obedece solo al volumen de Ajustes; eventos propios de la unidad y la célula declarados
   (los usan B y C en sus archivos).
3. **`demo.css`:** el botón principal de `.acciones` parte su texto en renglones.
4. **Ajustes:** colores neutros en variables `--aj-*`; una página puede dar las suyas con `--cv-aj-*`.
5. **Versiones:** `kit/versiones.js`, `docs/{maitl,tlahcuilo,caquiztli}-cambios.md`, `npm run revisar:versiones`. Ejemplo mínimo de
   Tlahcuilo en `interactivos/tlahcuilo/`.
6. **Objetos de Maitl en el microscopio:** laminilla, gota de aceite y papel se toman, se llevan y se sueltan con Maitl;
   vista «Mesa» y botón «Soltar» (Maitl 1.4.0). Hasta aquí, `58b69ada`: sin la interfaz nueva.
7. **Interfaz 1.0 «Tinta y vidrio»** en el kit completo y en el microscopio (`3356464c` en adelante). **No se fusiona hasta que
   Gato apruebe las capturas.** La hoja de F vive en `plantilla/interfaz/` (no se edita); `npm run interfaz` rehace la copia
   `kit/interfaz/`, que es la que cargan las piezas. Pedidos a C, E, F y B en `docs/carriles/A.md`.
8. **Maitl, etapas 3, 4 y 5** (24 dic, 1.5.0 a 1.7.0): huecos y objetos acostados; agarres, herramientas, `kit/manos.js` y la mano que
   rodea el aire caliente; encajes. Ejemplos: `interactivos/maitl/mesas/?mesa=huecos|agarres|encajes`. Receta, plan (`docs/maitl-tacto.md`)
   y registro al día. De Maitl solo falta la etapa 6, la mesa común.
9. **Correcciones de la interfaz** tras ver 124 pantallas: Ajustes tapaba el fiel en cel; el aviso se quedaba con el dedo (la pesa de
   100 g a 360 px); lo que vive en la hoja derecha ya no cuenta como estorbo al encuadrar (`kit/camara.js`).
## Pruebas en Chrome (24 dic, 16:00, orden de Gato)
Se levantó la pausa. Una sola prueba pesada a la vez, con turno. Orden: E, D, F, C, G, **A (agua y volúmenes)**, B; si al que le toca no está listo, pasa el
siguiente. Blender sigue en pausa. Si C: baja de 20 GB: detenerse, guardar, subir y avisar. Nada que sea copia única en la carpeta temporal.
Las cuatro copias temporales ya están en GitHub: `respaldo/a-wt-{e3,nueva,obj,prueba}-24dic`.
## Avisos recibidos el 24 dic por la tarde (pendientes de atender en Chrome)
- D: en mis mesas de ejemplo, en PC «Huecos / Encajes» se encima con «De arriba» y el aviso queda bajo el panel derecho; a 360 el control de altura tapa la
  lista de tareas y «Controles alternativos» tapa el aviso. En el microscopio a 1280, «Arrastra un tornillo o una perilla…» cae sobre la caja de laminillas.
- D: el dedo perdido tras cambiar de página **sigue sin causa** (D se corrigió: soltar los dedos uno por uno no lo arregla; no copiar ese cambio). Firme: solo pasa
  tras un gesto de dos dedos y cambiar de página; con una página en blanco en medio, no. Cada mesa en su Chrome pasa. D sigue investigando; falta saber si le pasaría a un alumno.
- F: en `kit/manos.js` la malla que sale con lado «der» sería una mano izquierda (en `mano2.glb` y los personajes el pulgar va a +X con dedos a +Y y palma a −Z; no
  revisó `mano.glb`). **Sin comprobar por mí.** Cambiarlo cambia las manos de las piezas que ya las usan: **lo decide Gato.** F lo intercambia en su prototipo
  (`prototipos/f-personajes`, `323657cb`, `probar-lado.mjs`); si se corrige en el kit, avisarle.
- G: rayas de escala que se pierden en ligera → Tlahcuilo 1.4.2 (`rayasFinas`, `03daee62`), **sin ver**; G lo prueba en su prensa y `probar-tlahcuilo` está en la fila.
- E: el agua de su probeta tardó 135 s en abrir con Chrome sin caché (compilación). `probar-agua-volumen` completa tarda 0.4 min: `kit/agua.js` no lo hereda aquí.
## Encargo vigente: la fábrica (24 dic, tarde)
Manda `amoxtli-reunion/FABRICA.md`; el detalle, en `ENCARGO-TARDE.md` y `JUGABILIDAD.md`. GitHub solo como respaldo: `[skip ci]`.
1. Freno del agua, hilo y contacto (Maitl 1.8.0; `tubo` en 1.10.1; dedo en SVG en 1.10.2): visto en Chrome a 360, 433 y PC (solo la página del hilo).
   **Sin ver:** `aguas` en una pieza 3D, el control `cuelga` con `tubo`, y el hilo del ejemplo dibujado hasta arriba.
2. Mano transparente (1.9.0): visto a 433 y PC. **Sin ver:** a 360 y dentro de una pieza.
3. Agua y volúmenes (Tlahcuilo 1.3.0 → 1.4.1). **Visto el 24 dic, 17:45, a 433 y PC** (`probar-agua-volumen --gpu`, TODO BIEN, 0.4 min; un cuadro 1 a 2.7 ms). Bien: la
   refracción, las franjas, el hilo, la flama y el vapor por fuera, el paso hacia adentro sin cruzar el alambre. **Mal todavía:** (a) la orilla de la piedra bajo el agua
   sigue a escalones en el lado derecho y abajo (1.4.1 mejoró poco; sospecha: el rayo se salta la cuerda corta junto a la silueta; probar la profundidad mínima de los
   vecinos al marchar o una captura más fina); (b) dentro de la flama (0.9 y 1) queda un azul parejo, sin nada que mirar: no cumple la regla 15, y la pieza real es de C;
   (c) muescas en el borde de la superficie tras el golpe; (d) bandas tenues en la flama ligera a medio camino. **Sin ver:** flama ligera 0.3, 0.7, 0.8, 0.9 y vapor 0.3,
   0.7, 0.9 de la última corrida; la primera apertura sin caché (E midió 135 s en su copia y la bajó a 4.2 s: ver su `probeta-modelo/agua.js`). **Ninguna pieza lo debe
   usar todavía; D espera mi aviso para unirlo.** Base lista de D: `integracion/ronda-4`, `dc9964d8` (sin interfaz 1.0, Tlahcuilo 1.3+ ni Maitl 1.11.0).
4. Mantener para soplar (1.10.0): visto a 360, 433 y PC. **Sin ver:** el botón aparte (`boton`) y dentro de una pieza.
5. Ayudar a quien se atore: abierto. D unió Maitl 1.10.2 en `integracion/ronda-4` (`22b02822`). E avisará cuando su `agua.js` esté lista.
**Prueba que falta, con turno y cuando Gato avise:** `node plantilla/modelos/kit-instrumentos/fuentes/probar-agua-volumen.mjs --gpu` (tarda cerca de 1 min), con la marca
`probar-agua-volumen`. Luego mirar cada captura de `AppData/Local/Temp/carril-A/agua-volumen/`. Después `probar-maitl-hilo-pagina` y, antes de cerrar, armar y las siete revisiones.
**Hecho en la pausa, probado en node y sin ver en una pieza:** `muescas.alcance` (Maitl 1.11.0, pedido de E) y `kit/viaje.js` (Tlahcuilo 1.4.0: partes 1, 4 y 6 de B; prueba
`probar-viaje.mjs`, compara con las cuentas de B). Faltan las partes 2, 3 y 5 de B (`unidades/entrar-celula`, `db324bd4`). Los armados no llevan 1.11.0: faltan armar, lint y tipos. Y la idea de C (`prototipos/C-flama`, `e46ea1d7`): la luz suave a la mitad de los puntos; primero medir sin tarjeta.
**Pedidos de G a Tlahcuilo** (detalle en `docs/relevo/G.md`, rama `historia/estilos-3d`). Cambian cómo se ven las piezas viejas: **esperan a que Gato apruebe la probeta** y a Chrome.
- Vidrio sobre lienzo transparente: confirmado leyendo `kit/npr.js` (dos pasadas que conservan el alfa del fondo: sin fondo no hay qué teñir y el brillo se suma a la
  página). Propuesta: `fondo` opaco como opción, apagada en lo viejo; primero en el molde (`kit/pieza/tlahcuilo.js`, avisar a D) y luego pieza por pieza.
- Contorno a tramos en ligera: `TOPE` en `npr.js` solo limita por arriba; falta un mínimo en pixeles. En deluxe, `uMin` 0.75 de `kit/tinta.js` con pocos pixeles: ver en celular.
- Más de G (24 dic, 17 h; también esperan a la probeta): la rama «metal pintado» de `npr.js` solo usa `uGris` y no `uColor` (el latón del dinamómetro sale gris;
  G lo pasó a «toon» en `conectar/dinamometro`, `37d27eb7`); en ligera, `uGrosor` ×2 arregla el contorno de cerca pero no en «Ver todo»: confirma el mínimo en pixeles;
  en deluxe no hay tinta detrás del vidrio ni del agua (en alta sí). Sus fotos de deluxe con `?calidad=deluxe` no valen como celular: las repite.
**Lienzo vacío al esconderse la barra del navegador** (aviso de D; prueba `probar-cuadro-vacio.mjs` en `integracion/ronda-4`): puesto en `agua.html`, `volumen.html` y
`mano-clara.html`, **sin ver**. Falta en `soplar.html`, las mesas y la prueba de Maitl, el ejemplo de Tlahcuilo y revisarlo en el microscopio.
**Mesas de Maitl juntas en un Chrome:** corregidas, nunca se han visto pasar seguidas; D investiga si es de la prueba. «En la mano» a 360 y 390 se arregló en `8f16b336`.
**Copias temporales** (no borrar sin permiso de Gato): `wt-prueba`, `wt-nueva`, `wt-obj` y `wt-e3`, en `AppData/Local/Temp/claude/s/244424731381/scratchpad/`.
## Probado
- Lógica de Maitl 1.7.0 en node: núcleo, huecos, agarres y encajes, bien.
- Encajes con dedos en Chrome a 360, 390, 412, 1280 y 1920: 64 de 65; la que falló era la espera de la prueba (corregida, por repetir).
- La pesa de 100 g de la balanza se mueve a 360, 390 y 412 con el aviso puesto.
## Falta
- Con dedos: huecos, agarres, mano por `?mano=`, `probar-maitl` y `probar-maitl-gestos`. Están en la fila: `scratchpad/fila.txt`.
- Mechero en PC: medido, los aros de las pinzas quedan libres.
- Hojas de antes y después con las capturas nuevas (`carril-A/nueva`).
- Sin correr en GitHub todo lo posterior a `d3e94a22`. Alta y deluxe con un objeto en la mano. Rendimiento sin medir.
## Por aprobar (Gato)
- Interfaz 1.0: hojas de antes y después en `C:/Users/Gato/AppData/Local/Temp/carril-A/hojas/`. Guíame cambió de lugar.
- Objetos en la mesa: la caja y el papel ya se ven; textos nuevos de la guía y avisos; botones «Gota de aceite» y «Limpiar la lente» en
  Controles alternativos.
- Ajustes en lugar del botón de sonido, y que las piezas suenen desde el primer toque (volumen 60 %). Colores de Ajustes.
- El botón principal en renglones a 360 px.
- De antes: textos de `tlamatini.json`, «Al cuaderno», lugar de «Mi cuaderno», «observa la muestra» en la portada.
## Pedidos abiertos
- A D: registrar mis pruebas en `suites-cambiadas.mjs` y `tlahcuilo` en `EJEMPLOS` (lista en `docs/carriles/A.md`).
- A E: `probar-amatl` pide que las piezas con Guíame sigan sin Tlamatini; ya no aplica.
- A C y B: cambiar `#b-sonido` por `#b-ajustes` cuando toquen sus piezas.
- A F: un aviso neutro («nota») y un texto de 16 px para los pasos en cel.
## Decisiones vigentes
- Sin main, force, PR ni merge. No tocar: `kit/ollin/` (D), `kit/cuaderno.js` y `kit/guiame.js` (E), piezas y paquetes de C,
  `crearGiro` de `kit/gestos.js`, `suites-cambiadas.mjs` y `revisar-motores.mjs` (D). Sus `armado/` sí se regeneran con `npm run armar`.
- Con `?incognita=1` y `?guia=enfocar` la mesa del microscopio queda como estaba: B depende de eso.
- Semáforo para todo lo que abra Chrome o Blender. Una ficha por chat. Medidas de velocidad: `docs/medidas-pendientes.md`.
- Sin café, crema ni beige en lo nuevo. Sin nombres de la escuela ni de personas. Preguntar antes de borrar.
## Errores que ya costaron tiempo
- Correr solo `lint` y `tipos` antes de subir: GitHub también pasa `revisar:duenos` (la cámara es del kit), `revisar:sonido`,
  `revisar:ajustes` y `armar:revisar`. Correr los seis.
- Cada subida cancela la corrida anterior de GitHub: juntar los commits y subir una vez.
- La marca de `turno.mjs` debe reconocer el comando (el nombre del archivo) y una segunda ficha del mismo chat sale con 2.
- Editar fuentes mientras corre un turno sobre la misma carpeta: probar sobre una copia (`git worktree`).
- Tocar la pantalla antes de que la página dibuje tres cuadros da fallas falsas con la PC cargada.
- Los archivos tienen CRLF: editar con guiones de node que lo conservan.
## Comandos (desde la carpeta, con `CARRIL=A MSYS_NO_PATHCONV=1`)
- Sin turno: `npm run armar && npm run lint && npm run tipos && npm run revisar:duenos && npm run revisar:sonido && npm run revisar:ajustes && npm run revisar:versiones`.
- `T=plantilla/modelos/kit-instrumentos/fuentes/turno.mjs`, `M=plantilla/modelos/microscopio/fuentes`:
  `node $T "probar-objetos-microscopio" "node $M/probar-objetos-microscopio.mjs"` (`SOLO=360x740`) ·
  `node $T "probar-revolver-ocular" "PARTE=marco node $M/probar-revolver-ocular.mjs"` ·
  `node $T "captura-demo" "SOLO=base,guia,revolver node $M/captura-demo.mjs <carpeta>"`.
- GitHub: `npm run -s github`. Capturas: `C:/Users/Gato/AppData/Local/Temp/carril-A/`.
## Siguiente paso

Hecho el 24 dic (urgente, avisado por D): la rama ya trae la Ciudad de México como lugar por omisión de Ollin (2240 m, 92.6 °C), con los armados.
El encargo de la mañana del 24 dic quedó hecho y subido. Nada está aprobado por Gato todavía. **Lo que sigue lo decide él:**
1. Aprobar o corregir la interfaz 1.0 (hojas de antes y después en `carril-A/hojas-fin`, enviadas el 24 dic).
2. Objetos del microscopio en la mesa; Ajustes en lugar del botón de sonido; sonido desde el primer toque al 60 %.
3. Etapa 6 de Maitl (mesa común): sin empezar.
4. Permiso para quitar las copias temporales (`wt-prueba`, `wt-nueva`, `wt-obj`, `wt-e3`).

Probado en Chrome el 24 dic: mesas de Maitl con dedos en 360, 390, 412, 1280 y 1920; gestos; todos los controles del microscopio a
360 × 640; capturas de las doce piezas a 360, 390, 1280 y 1920. `probar-maitl` completo (6000 gestos) pasó salvo una falla que era
de la prueba (el mono dejaba abierto «Controles alternativos» y tapaba la pesa); ya corregida, se repitió con 2000 gestos y pasó, menos
la cuenta de «cuántas cosas tomó el mono», que con menos gestos no se alcanza y con 6000 sí. No se repitió completa.
Sin probar: un celular real, alta y deluxe con algo en la mano, y rendimiento.

## Manos, izquierda y derecha (24 dic, 20:00)
- Hecho por orden de Gato en `C:\Users\Gato\Documents\biblioteca-a-manos`, rama `motores/manos-lados`, commit `c4301075` (Maitl 2.0.0). Avisados D (une a ronda-4), F y C. Prueba `probar-manos-lado.mjs`: TODO BIEN; vistas 15 de 24 capturas, sin ver 9 de PC y 360.
- Rayas finas (Tlahcuilo 1.4.3, `ae01149a`): G las prueba en la prensa; falta su resultado de «si brincan al acercar» y los valores de `cvPx`.
- Candado de Chrome de D tomado en las dos carpetas. Pendiente: `probar-sonido` con Chrome callado; el pellizco con el segundo dedo tardío en el microscopio (aviso de D, arreglo de G en `d11ff796`); la falla del cono en deluxe es de esta rama (en la base pasa).
