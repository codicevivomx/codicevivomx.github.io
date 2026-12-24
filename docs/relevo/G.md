# Relevo · carril G · Templo Mayor, «Día claro» (23 dic 2026)

**Quién soy:** chat G. **Carpeta:** `C:\Users\Gato\Documents\biblioteca-g` (la sesión abre en `biblioteca-infografias`, de otro carril: no tocarla; usar rutas absolutas). **Rama:** `historia/estilos-3d`.
**Commits:** en origin, 68436bda. Sin subir: fe4871f9 (trabajo a medias) y encima el de esta hoja. **Puerto:** sin puerto fijo; `captura-estilos.mjs` abre un servidor en puerto libre y Chrome en 9347. Nada corriendo, sin ficha en el semáforo.

## Hecho y falta, en orden (T = `historia/tenochtitlan/`)
1. HECHO: los tres estilos A, B y C, aprobados, en `T/estilos-3d/`. Se quedan guardados: no tocar, solo leer sus módulos.
2. HECHO, con prueba de node: 45 m en total (plataforma 1.1 + pirámide 33.2 + capillas 10.7), 108 peldaños de 30.7 × 23.1 cm; igual en etapas y Tlatelolco. `maqueta.py` editado pero **sin correr en Blender**.
   Falta anotar qué vistas aprobadas cambian. Sin confirmar: las de `T/prueba-3d/` y `T/pagina/` salen de la maqueta vieja, que con capillas medía casi 60 m. No se rehacen.
3. HECHO, con prueba de node: módulo `T/agua/` (agua.js, olas.frag, agua.glsl, lugares.json; g, densidad y n del aire vienen del kit). **agua.glsl y olas.frag nunca se han compilado.** Falta LEEME.md, que agua.js ya menciona.
4. A MEDIAS: `T/dia-claro/`. `fuentes/lago.py` arma el cuadro 1 (131,492 triángulos) y **nadie lo ha visto dibujado**. `sombras/` (malla, comun, base, nubes, cielo, lago, brillo, final) está escrito y **nunca compilado**.
5. FALTA: material.frag, sombra (profundidad), visor local, texturas propias, horneado con el sol de las 14:30, `fuentes/pie.py`, página y dibujante, tres niveles.
6. FALTA: seis vueltas o más por cuadro, topes, capturas en Chrome (horizontal y 390 px), tabla de supuestos y fuentes, `docs/carriles/G.md`, `docs/medidas-pendientes.md`, push y reporte corto. Luego esperar la aprobación de Gato.

## Mensajes de Gato pendientes (tal cual; solo quité renglones vacíos)
> G · Día claro: dos cuadros antes de seguir
> Las siete entregas están aprobadas. A, B y C se quedan guardadas; no las borres. Gato eligió una dirección nueva: la piedra de C con el color vivo y las sombras limpias de B, a pleno día. Una ciudad blanca que brilla sobre el agua. Debe verse como un videojuego muy bello, con texturas ricas.
> Referencias: C:\Users\Gato\Documents\referencias-dia-claro (cinco imágenes). Míralas a tamaño completo antes de empezar y anota de cada una qué hace que se vea bien. No las subas al repo ni las uses como textura.
> - 1 y 5: cal blanca gastada, franjas rojas, sombras marcadas.
> - 2: canal, ahuejotes, milpa, reflejos.
> - 3: la ciudad desde el lago.
> - 4: jardines, canales y chinampas junto al recinto.
> No copies sus errores. La forma y las medidas salen de tu modelo y tus fuentes: 45 m de alto, capilla azul a la izquierda y roja a la derecha vistas de frente, y piso enlosado, no de tierra. Los murales del templo redondo no tienen fuente: no los pongas. Las franjas rojas, solo si encuentras fuente; si no, márcalas como supuesto. Sin personas.
> ENTREGA: solo dos cuadros, sin recorrido.
> 1. Desde el lago, casi a ras del agua: algo cerca (tules o una canoa amarrada), la ciudad blanca con el Templo Mayor en medio, y sierra y volcanes al fondo entre bruma.
> 2. Al pie del templo, junto a la serpiente azul. La llama no debe parecer que le sale de la cabeza.
> Cada uno en horizontal y a 390 px, dibujado por el navegador con el 3D real. Nada de imágenes pintadas encima.
> LUZ: 14:30 hora solar, 18 de noviembre de 1519; compruébala con sol.mjs. Sol claro, casi blanco. Sombras definidas, con azul del cielo y luz rebotada del piso. Blancos con textura, nunca quemados. Vuelve a hornear.
> AGUA con física real, sin azul de alberca:
> - Refleja más mientras más rasante la miras (Fresnel, índice 1.33); de cerca y hacia abajo se ve el fondo.
> - El color sale de la profundidad, el fondo, los sedimentos y el cielo. Busca fuente para la profundidad del lago; si no hay, márcala como supuesto.
> - Olas chicas de viento, con distinta dirección y tamaño: rompen y alargan los reflejos. Zonas en calma junto a tules y orillas.
> - Refleja lo que de verdad está arriba: ciudad, templo y árboles. Brillo del sol en la dirección correcta.
> - Hazla en un módulo aparte, con sus datos declarados (profundidad, viento, turbidez, fondo): después la usará la pieza «El canal». Revisa antes qué ofrece kit/ollin (óptica) y no dupliques constantes.
> TEXTURAS: cal con capas, escurrimientos y reparaciones; basalto con poro; losas con juntas y desgaste; sin repetición visible.
> Topes: 150,000 triángulos, 200 llamadas y 8 MB por escena. Tres niveles: baja lo que se ve, nunca lo que se hace.
> Trabaja por vueltas: pon tu cuadro junto a la referencia, escribe el defecto más grave, corrígelo y repite. Mínimo seis vueltas por cuadro. Revisa a tamaño completo.
> Corrige también datos.json y la maqueta: 45 m de alto total y peldaños dentro de lo medido (19 a 33 cm). Si eso cambia una vista ya aprobada, no la rehagas: anótalo.
> No uses créditos de Higgsfield. No empieces la ciudad completa. No resuelvas los cambios de turno.mjs: los integra D. Si D necesita la PC para pruebas, él va primero.
> Tienes permiso de subir a historia/estilos-3d. Sin main, sin force, sin PR.
> Reporte corto: ruta de los cuadros, qué aprendiste de cada referencia, qué todavía se ve peor que ellas y por qué, fuentes nuevas, supuestos y qué no comprobaste. Luego espera la aprobación de Gato.

> MEDICIONES: se posponen. Durante la construcción relámpago no formes medidas de cuadros por segundo, arranque ni procesador frenado. EN SU LUGAR, sin turno exclusivo: revisa triángulos, llamadas de dibujo, peso de descarga y tamaño de texturas contra el tope de tu pieza. Anótalos al cerrar cada etapa. […] AL TERMINAR una etapa, agrega tu pieza a docs/medidas-pendientes.md de tu rama: página, nivel, qué medir y tope. En el reporte escribe «rendimiento sin medir»; no lo des por bueno. […] F y G miden solo al cerrar.

> SEMÁFORO, desde ahora: la PC es de todos. - Una sola ficha por chat. No la canceles si ya estás formado. - Turnos de 10 minutos o menos, solo con lo que cambiaste. Blender, máximo 30. - Suites completas: en GitHub al subir tu rama, no en la PC. - Las pruebas de node que no abren Chrome ni Blender no necesitan turno. - Mientras esperas, avanza en código, textos o revisión. No te quedes parado. - Junta varias capturas en un mismo turno. […] - No vacíes el semáforo ni cierres procesos de otro chat.

## Decisiones vigentes de Gato
- Sin personas ni siluetas, sin sacrificios ni restos humanos; no inventar esculturas, glifos ni murales. Lo que no tenga fuente va a la tabla de supuestos (qué, por qué, qué tan seguro).
- Sin imágenes de IA ni librerías nuevas; texturas propias o CC0/CC BY con autor y licencia. No modificar `kit/` ni archivos de otros carriles. `.blend`, `.npz` y renders, fuera del repo. No borrar nada sin su OK.
- Repo público: sin nombres de personas ni de la escuela. Letrero: «Reconstrucción del Templo Mayor hacia 1519. Algunas partes son hipótesis.» Tipografía Inter; cuadros por segundo solo con `?medir`.
- 390 px va igual de cuidado que horizontal. Más de 20 GB libres en disco; Chrome solo con `abrirChrome` de `chrome-temporal.mjs`.

## Lo ya resuelto (no volver a buscarlo)
- **Sol 14:30** (sol.mjs): azimut 225.91°, alto 36.76°. Ejes locales: x oriente, y norte, giro 5.6°; plaza z = 0, isla −0.3, agua −1.3. Está en `dia-claro/fuentes/base.py`.
- **Cuadro 1:** ojo local (−1803.28, 975.03, 0.6), mira (0.87965, −0.47562, 0), a 2,050 m, rumbo 304°. Campo vertical 8.5–9.7°, horizonte al 42 % desde abajo; en 390 px, 13.5° de ancho. Así caben el Iztaccíhuatl y el Popocatépetl a los lados del templo. El brillo del sol cae fuera de cuadro (a 101° del eje): decirlo en el reporte.
- **Cuadro 2:** ojo a 1.65 m, al norponiente de la serpiente azul (−56.6, 24.05), viendo al sureste y hacia arriba. El brasero (x −50.2, y 18.9) no debe quedar detrás de la cabeza.
- **Referencias.** 1: líneas rojas delgadas ordenan los cuerpos, sombra diagonal de la alfarda, escalinata parda contra cal cálida. 2: reflejos verticales rotos por ondas, ahuejotes en columna, estacado. 3: isla clara contra agua petróleo oscura, sierra en capas con bruma, plantas bajo el agua cercana. 4: verde repartido en patios, franja roja baja, chinampas en tiras. 5: cal desconchada en cantos, zacate con hebra, sombra moteada, templo detrás.
- **Fuentes nuevas.** Cal «blancas y bruñidas» y reencalada a diario: Torquemada 3:213, en LTM2003, notas 32 y 47. Nieve y humo del volcán: Cortés, segunda carta. Canoa de 5.20 × 0.59 × 0.36 m: Museo Nacional de Antropología. Ahuejote de 1 a 13 m: Wikipedia. Olas: Cox y Munk 1954; JONSWAP 1973. Agua pura: Pope y Fry 1997. Las de olas y agua, citadas de memoria: verificarlas.
- **Supuestos.** Franja roja por fuera, sin fuente (lo más cercano es la Casa de las Águilas, por dentro). Hondo del lago sin cifra de 1519: 5.0 m de media hacia 1800; el SIC dice 11 m sin citar origen; se usa 0.55 a 2 m. Templos de barrio: forma y lugar.

## Errores que ya costaron tiempo
- GLSL con comentarios `//` y saltos perdidos se rompe: en líneas largas usar `/* */`. · Peldaños lejanos dan muaré: difuminarlos. · Motas en pisos de canto: apagar el relieve fino con dot(N,V).
- `lago.py` avisa «ComplexWarning»: una potencia fraccionaria de un número negativo; ubicarla y corregirla, no callarla. · Regenerar datos.json a veces solo cambia finales de línea; ver `git diff` antes de asustarse.
- No descargar archivos sin permiso. No usar el navegador interno para saltarse la fila. Una sola espera viva a la vez.

## Comandos (desde `T/`; tiempos medidos hoy)
- `node fuentes/construir-datos.mjs`, `node fuentes/prueba-alto.mjs`, `node agua/prueba.mjs`: 0.2 s cada uno, sin turno. `node agua/constantes.mjs` rehace las constantes del kit.
- `"/c/Program Files/Blender Foundation/Blender 5.2/5.2/python/bin/python.exe" -X utf8 dia-claro/fuentes/lago.py <obra>`: 6 s, sin turno.
- Visor de los estilos, desde `estilos-3d/fuentes/`, 2 a 5 s, sin turno: `uv run --no-project --with moderngl --with numpy --with pillow python -X utf8 vista.py c <salida.png> 24:1280`
- Con turno, desde la raíz: `CARRIL=G node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs [--exclusivo] <marca> "<comando>"` (`--estado` muestra la fila). Horneado: `blender.exe -b --factory-startup -P fuentes/hornear.py -- <obra> 1.0`; tiempo sin confirmar.
- `<obra>` = `~/AppData/Local/Temp/claude/s/798764251624/scratchpad/obra` (temporal, puede borrarse). Se rehacen lago.npz, modelo.npz y luz.npz. `cabeza-norte-fina.npz` sale de esculturas.py, pero el comando exacto no quedó anotado.

## Pedidos con otros chats
Ninguno abierto. D integra los cambios de `turno.mjs` y pasa primero si necesita la PC.

## Qué leer y qué no
- Leer: esta hoja, `docs/lecciones.md`, `dia-claro/fuentes/base.py`, `dia-claro/sombras/*`, `agua/agua.glsl`, `estilos-3d/fuentes/vista.py`, `estilo-c.frag` y `malla.py` (`cerrar`). Por partes: `templo.py`, `entorno.py`, `lago.py`.
- No leer enteros: `datos.json` (328 KB), `maqueta.py`, `construir-datos.mjs`, `estilos-3d/datos/`, `plan.md` (149 líneas; buscar con grep) ni la conversación anterior.

## Siguiente paso exacto
Crear `T/dia-claro/fuentes/vista.py` a partir de `estilos-3d/fuentes/vista.py`: carga `<obra>/lago.npz`, compila `../sombras/*` y `../../agua/*` y dibuja en este orden: base → nubes → olas → mapa de sombras → espejo → escena sin agua → agua → brillo → final. Junto con él, `sombras/material.frag` (partir de `estilo-c.frag`; ids en `MAT` de base.py), primero con luz indirecta provisional, sin hornear.
Contratos: el espejo guarda en alfa 50/(50 + distancia al ojo), y 0 donde hay cielo; el color va como raíz de c/8 (`guardaC`/`leeC`). `vD` debería ser grado, gasto y semilla: confirmarlo en `Malla.cerrar`.
Primer comando: `uv run --no-project --with moderngl --with numpy --with pillow python -X utf8 vista.py lago <salida.png> 1280 720`. Con el primer cuadro a la vista empieza la vuelta 1 contra la referencia 3.
