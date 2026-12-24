# Relevo · carril A (23 dic 2026, noche)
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
## Encargo vigente (24 dic, mañana)
`C:/Users/Gato/Documents/CLAUDE.md` y `amoxtli-reunion/ENCARGO.md`. Para A: 1, terminar Maitl; 2, `docs/propuestas/microscopio.md`;
3, sin prototipo; 4, `amoxtli-reunion/A.md`. GitHub solo como respaldo: `[skip ci]`, sin mirar corridas.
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
