# Competencia (11 dic 2026)

Análisis corto para la Biblioteca (Amoxtli). Solo se afirma lo que se pudo abrir el 11 dic; lo demás va marcado **verificar**. engipedia.io queda **sin enlace válido** hasta que Gato dé la dirección. Fuentes al final.

Lo que comparamos, frente a Amoxtli:

1. Usar el instrumento como el real.
2. Errores con consecuencia.
3. Guíame.
4. Alineación SEP.
5. Cel barato.
6. Piloto con datos.

**Aviso honesto:** el piloto todavía **no tiene datos**. Está diseñado (pruebas antes/después, registro, semana del microscopio), pero sin fecha. Hoy es una ventaja en diseño, no comprobada.

## Seed Atlas

Atlas 3D de 8 cultivos. Cada semilla tiene 3 estados (entera / corte / germinando), con marcadores anclados al modelo, lección y quiz. Un repo dice «built using threejs with Claude Opus 5». El que se cita en X como hecho «con Claude Code»: **verificar** (no lo encontré). La disposición «biblioteca izquierda / 3D centro / datos derecha» tampoco está descrita en el texto del repo: **verificar** abriendo el sitio (`seed-mocha.vercel.app`).

- **Qué hace bien:**
  - Una sola idea visual, muy limpia: el mismo objeto en 3 estados.
  - Los marcadores están pegados al modelo, no a una lista.
  - Primera visita ligera (≈450 KB, un modelo).
  - Calidad automática según el equipo, con `?quality=low|medium|high` para forzarla.
  - En el quiz, el error muestra la respuesta correcta con su explicación.
- **Qué le falta frente a Amoxtli:**
  - Es para mirar, no para operar: no hay instrumento que usar ni procedimiento.
  - El error solo revela la respuesta; no tiene consecuencia.
  - No tiene Guíame ni alineación curricular.
  - Está en inglés y no tiene maestro ni piloto.
- **Idea que tomamos:** **estados del mismo objeto como pestañas.** En las fichas de pieza («Lo que verás»), mostrar 2–3 estados del espécimen o del montaje: la cebolla sin teñir, teñida y a 400×; el mechero con flama amarilla y con flama azul. Es barato (son imágenes fijas) y explica en un vistazo qué cambia.

## Labster

Más de 300 simulaciones de laboratorio en historias donde el alumno «es científico». Para preparatoria dice estar alineado a AP, IB y NGSS (EE. UU.). Planes anuales desde 5 000 USD, con prueba gratis solo para compradores calificados.

- **Qué hace bien:**
  - Calificación automática y tableros para el administrador.
  - «Safe environment to fail and retry».
  - Guía de alineación curricular descargable.
  - Datos de impacto publicados: Yavapai subió la terminación en línea de 70 % a 87 %.
  - Venta pensada «como compran las escuelas»: mapeo de cursos e instalación acompañada.
- **Qué le falta frente a Amoxtli:**
  - El currículo es de EE. UU., no de la SEP.
  - Precio fuera del alcance de una secundaria técnica.
  - Equipos declarados: «Desktop, laptop, and tablet», sin teléfono.
  - El español existe en parte: según su ayuda, las simulaciones salen primero en inglés.
  - Cómo castiga el error dentro de la simulación: **verificar** (no lo pude abrir sin cuenta).
- **Idea que tomamos:** **una guía de alineación descargable de una hoja.** El mapa curricular ya existe; falta sacarlo como un PDF de una página por grado («qué contenido de la SEP cubre cada pieza») para que el maestro lo entregue a su director. Labster la usa como argumento de venta.

## LabXchange

Aula de ciencias gratuita creada en Harvard con apoyo de la Amgen Foundation. Más de 34 000 recursos de más de 200 organizaciones: simulaciones, videos y guías docentes. El maestro arma «pathways» (rutas) con piezas sueltas.

- **Qué hace bien:**
  - Es gratis y tiene un catálogo enorme.
  - Las rutas son personalizables: el maestro arma su secuencia.
  - Tiene guías docentes por recurso.
  - Hubo una cohorte de maestros embajadores en Latinoamérica (2023).
- **Qué le falta frente a Amoxtli:**
  - Es un agregador: la calidad y el estilo cambian de una pieza a otra.
  - No tiene alineación SEP declarada.
  - Español: el blog lo planteaba como plan («looks forward to translating»); estado actual **verificar**.
  - Uso en cel barato y sin internet: **verificar**.
  - Sin datos de impacto en la página: solo testimonios.
- **Idea que tomamos:** **rutas armadas por el maestro.** La ficha de clase de 25 min ya existe por pieza. El siguiente paso es dejar que el maestro junte 3–5 piezas en una «semana» propia: en `clase.html`, una lista que se guarda en el navegador y se imprime. Es como la semana del piloto, pero elegida por él.

## PhET

Simulaciones gratuitas de física, química, biología, ciencias de la tierra y matemáticas (Universidad de Colorado), con sitio en español.

- **Qué hace bien:**
  - Es gratis y está traducido.
  - Las simulaciones HTML5 se pueden descargar y abrir sin internet, con `?locale=es` para el idioma.
  - Tiene app (iOS a 0.99 USD) y app para Android/Chromebook para uso sin conexión.
  - Tiene banco de actividades de maestros en español.
  - Muchas simulaciones tienen teclado y lector de pantalla.
- **Qué le falta frente a Amoxtli:**
  - Simula fenómenos, no instrumentos: no se aprende a usar el microscopio ni el mechero como en el laboratorio.
  - El error no tiene consecuencia: es un espacio para explorar.
  - No tiene Guíame paso a paso.
  - Las actividades las escribe cada maestro, sin alineación SEP oficial.
  - La app pide iOS 15 o más y ≈150 MB libres, pesada para un cel barato.
- **Idea que tomamos:** **un archivo descargable por pieza con el idioma en la URL.** Ya tenemos el paquete USB del microscopio. Hay que generalizarlo como PhET: un ZIP por pieza listo para abrir sin internet, enlazado desde su ficha. Es el pedido 4 a A, ampliado a todas las piezas listas.

## BioNetwork (microscopio virtual)

Microscopio 3D en WebGL de BioNetwork (Carolina del Norte, EE. UU.). Se presenta como «el primer microscopio 3D totalmente interactivo» y apunta a grados 8–11. La página abre (© 2023) y enlaza 4 PDF para el instructor: introducción al microscopio (de pie y sentado), repaso de tejidos AP y fases de la mitosis.

- **Qué hace bien:**
  - Es la competencia más directa del microscopio: partes, terminología, seguridad y preparación de laminillas.
  - Tiene pestañas «learn» y «explore».
  - Trae hojas para el instructor.
- **Qué le falta frente a Amoxtli:**
  - Está en inglés.
  - Usa WebGL de Unity (por el logo `TemplateData/webgl-logo.png`), así que probablemente es pesado en cel: **verificar**.
  - Si el enfoque y los errores tienen consecuencia: **verificar** (no pude correrlo).
  - Sin alineación SEP, sin datos y sin actualizaciones visibles desde 2023.
- **Idea que tomamos:** **la versión «sentado».** BioNetwork tiene dos guías, de pie y sentado. Para nosotros: una variante de la ficha de clase para cuando hay **un solo** equipo (proyector), con el grupo sentado dando instrucciones al que opera. Ya está como uso «Proyector»; falta un guion de turnos («tú dices el paso, ella mueve la perilla»).

## engipedia.io — **sin enlace válido**

**Sin enlace válido** hasta que Gato dé la dirección exacta: no se analiza ni se cita. No se pudo abrir: el dominio no resolvió el 11 dic («ENOTFOUND»), y una búsqueda no encontró nada con ese nombre. Lo más parecido fue saVRee (modelos 3D de máquinas con corte, para ingeniería), que no es este. **Verificar** con Gato el enlace exacto (quizá venía de X con otra dirección). Sin análisis hasta tenerlo.

## Las 3 ideas que más valen para la Biblioteca

1. **Guía de alineación SEP de una hoja por grado** (de Labster). Sale casi sola de `curriculo.json` y del mapa. Le sirve al maestro frente al director y a la DGEST. Costo bajo: es una vista imprimible más. **Hecha el 11 dic:** `plantilla/biblioteca/mapa/alineacion.html` (una carta por grado).
2. **Paquete sin internet por pieza** (de PhET). Generalizar el USB del microscopio a un ZIP por pieza enlazado desde su ficha. Ataca la objeción número uno en escuelas: no hay red. Depende de A (empaquetador).
3. **Estados del objeto en «Lo que verás»** (de Seed Atlas). 2–3 imágenes fijas que muestran qué cambia (sin teñir → teñida; flama amarilla → azul). Ligero, primero celular y comprensible en 3 segundos.

## Las 3 ventajas nuestras más difíciles de copiar

1. **Instrumento que se opera como el real, con error que cuesta.** Pasarse del foco desenfoca; con el objetivo equivocado no se ve. Ninguno de los revisados lo hace así: PhET y Seed Atlas son para explorar o mirar; en Labster y BioNetwork queda por verificar. Copiarlo exige rehacer cada instrumento uno por uno, no agregar una función.
2. **Alineación SEP contenido por contenido**: 31 contenidos y 89 procesos, con «cubierto» solo si la pieza principal está lista. Ninguno de los revisados declara la SEP. Es trabajo de catálogo lento y local.
3. **Pensado para la secundaria técnica mexicana real**: cel barato, un proyector, 25 min, plan B sin internet comprobado y fichas de clase en español de México. Además, el piloto con pruebas antes/después; esta ventaja **solo cuenta cuando haya datos**, y hasta entonces no hay que presumirla.

## Fuentes (abiertas el 11 dic 2026)

- Seed Atlas: https://github.com/thebuggeddev/seed · https://github.com/Bismarkwood/Rice-Seed
- Labster: https://labster.com/high-school · https://www.labster.com/es/precios · https://help.labster.com/en/articles/1309415-can-i-play-a-simulation-in-another-language
- LabXchange: https://about.labxchange.org/ · https://about.labxchange.org/blog/looking-back-the-2023-latin-america-teacher-ambassador-cohort (la portada `labxchange.org` no se leyó: es solo JavaScript)
- PhET: https://phet.colorado.edu/es/ · https://phet.colorado.edu/en/help-center/running-sims/tablet · https://apps.apple.com/us/app/phet-%E4%BA%92%E5%8B%95%E5%BC%8F%E6%A8%A1%E6%93%AC%E6%95%99%E6%9D%90/id1134126831?l=es-MX
- BioNetwork: https://www.ncbionetwork.org/iet/microscope/ · https://focusedresources.ca/en/k-12-evaluated-resource-collection/virtual-microscope-bionetwork · https://www.merlot.org/merlot/viewCompositeReview.htm?id=1379701
- engipedia.io: **sin enlace válido** (no resolvió el 11 dic; falta la dirección de Gato).
