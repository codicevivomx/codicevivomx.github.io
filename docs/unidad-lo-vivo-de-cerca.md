# Unidad «Lo vivo de cerca» · diseño de la etapa 1

Biología 1.° de secundaria. Carril B, 22 dic 2026. Entrega de la unidad: 26 feb 2027.

Este documento dice cómo es la unidad terminada y qué parte ya se puede tocar hoy. Lo que es propuesta mía y no
decisión tomada va marcado **«por decidir»**. Lo que no pude comprobar va marcado **«verificar»**.

## 0. El resultado final

Un alumno de 1.° abre la unidad en el cel, o la ve en el proyector, y la termina solo y de corrido:

**misterio → microscopio → muestra → predicción → célula → cuaderno → ponte a prueba**

Debe sentirse un poco como un videojuego: responde al instante, hay un misterio y el error se puede repetir. Pero es
serio: no hay puntos, monedas, vidas, rachas ni confeti. Tampoco hay reloj.

**Temario.** SEP, *Programa Sintético de la Fase 6* (2024), contenido «Importancia del microscopio para el
conocimiento de la unidad y la diversidad de los seres vivos», p. 65 (`plantilla/biblioteca/curriculo.json`, bio-8).
El proceso 2 pide: «Describe las estructuras y funciones básicas de la célula a partir de modelos; explica la
participación de la membrana y el citoplasma […] y del núcleo».

**Regla de diseño.** El reto se resuelve entendiendo la ciencia. Si se puede adivinar sin mirar, está mal diseñado.

## 1. La primera misión

> Alguien olvidó etiquetar una laminilla. ¿Es de planta o de animal?

El alumno la enfoca, busca evidencia, responde con una razón y escribe la etiqueta.

### 1.1 Las muestras

Hay dos muestras reales y cuatro fotos (tres ya estaban en `main`; la cuarta se agregó el 23 dic). **La misión usa tres:** `cebolla-10x`, `cebolla-4x` y `mejilla-rosa`.

| Clave | Qué es | Foto (Wikimedia Commons) | Licencia | Notas |
|---|---|---|---|---|
| `cebolla-10x` | Epidermis de cebolla, sin teñir | «Living cells of onion epidermis (33605021164).jpg», Berkshire Community College Bioscience Image Library | CC0 1.0 | Abierta el 22 dic 2026: autor, licencia, «magnification: 120x» y 3264 × 1840 px coinciden con `creditos.json` |
| `cebolla-4x` | Epidermis de cebolla, teñida de rosa | «Onion epidermis (microscopic image) 007533277M.jpg», Juan Carlos Fonseca Mata | CC BY-SA 4.0 | No la abrí hoy: los datos son los de `creditos.json` (verificados el 5 dic). El aumento no viene en la página: **verificar** |
| `mejilla-40x` | Células de la mejilla, teñidas de azul | «Microscopic Image of Human Cheek Cells.jpg», Aholderfield | CC BY 4.0 | Abierta el 22 dic 2026: autor, licencia y 3024 × 4032 px coinciden. La página **no dice** el colorante ni el aumento: «azul de metileno» y «≈ 400×» son de `creditos.json`, **verificar**. **Fuera de la misión desde el 23 dic:** ya enfocada se ve como manchas y no deja decidir si las células están sueltas |
| `mejilla-rosa` | Células de la mejilla, teñidas de rosa | «Buccal Epithelium Cells.jpg», Bondarev.gal | CC BY 4.0 | Abierta el 23 dic 2026: autor, licencia y 2888 × 2888 px. Su página dice que el colorante es rojo de fenol; **no dice** el aumento: **verificar**. En la unidad va un recorte de 1300 × 1300 px, sin cambiar de tamaño, con células en el centro |

Créditos completos: `plantilla/interactivos/microscopio-demo/fotos/creditos.json` (las tres primeras) y
`plantilla/interactivos/unidad-lo-vivo-de-cerca/fotos/creditos.json` (la cuarta, que vive en la carpeta de la unidad
porque la carpeta del microscopio es de otro carril). Las cuatro cumplen la regla de muestras del estándar (§5):
original de 2500 px o más y licencia CC0, CC BY o CC BY-SA.

La unidad tiene **tres muestras con foto y licencia**: cebolla sin color (CC0), cebolla rosa (CC BY-SA 4.0) y mejilla rosa (CC BY 4.0).
**Segunda vuelta (23 dic):** la misión reparte solo las dos rosas; la cebolla sin color queda para el reto final (§12).

**Fotos que encontré y no metí** (búsqueda en Wikimedia Commons, 23 dic 2026; licencia y tamaño leídos con la API de
Commons, **sin abrir la imagen**, salvo donde se dice: hay que mirarlas antes de usarlas):

| Para qué | Archivo en Commons | Autor | Licencia | Tamaño |
|---|---|---|---|---|
| Otra mejilla (una sola célula) | «Buccal epithelial cell (Human).jpg» | verificar | CC BY-SA 4.0 | 3072 × 2304 |
| Otra mejilla (azul claro) | «Human cheek cells from science class.jpg» | Kyreb | CC0 | 4608 × 3456. **Esta sí la abrí (23 dic):** nítida, con núcleo y orilla delgada, pero es **una sola célula** y así no se puede contestar «¿qué forma tienen?». Sirve si se cambia esa pregunta |
| Otra mejilla (violeta) | «Cèl·lules de la mucosa bucal 20180407 114212.jpg» | verificar | CC BY-SA 3.0 | 4128 × 3096 |
| Cebolla con burbuja | «Onion cells.jpg» | Berik Bekzhan | CC BY-SA 4.0 | 2448 × 3264 |
| Cebolla con burbuja | «Hagymanyúzat.jpg» | BanKris | CC BY-SA 3.0 | 3096 × 4128 |

No encontré ninguna foto de **mejilla con burbuja**. La burbuja todavía no está en la unidad.

### 1.2 Que la respuesta no se pase de un alumno a otro

- Cada aparato recibe **una de las dos laminillas rosas al azar**: una de planta y una de animal. «Di que es planta»
  acierta la mitad de las veces, pero no pasa: hay que dar la razón.
- El color no delata: las dos de la misión son rosas. El atajo «sin color = planta» ya no existe (segunda vuelta):
  se resuelve por pared, forma y acomodo.
- No basta con decir «planta» o «animal»: hay que marcar **lo que se ve** en esa foto y dar **una razón**. La razón
  correcta es distinta para cada muestra.
- En «Ponte a prueba» sale **otra** de las tres laminillas, ya sin ayuda.

### 1.3 La evidencia que sí distingue

| Lo que se ve | Planta (cebolla) | Animal (mejilla) |
|---|---|---|
| Cómo están acomodadas | Pegadas una con otra, en hileras, como ladrillos | Sueltas o encimadas, sin orden |
| La orilla de cada célula | Gruesa y marcada: la **pared celular** | Delgada: solo la **membrana** |
| La forma | Parecida en todas: alargada, con esquinas | Irregular, distinta en cada una |

Lo que **no** distingue: el núcleo (las dos lo tienen), el citoplasma (las dos) y el color (es del colorante).

Fuentes (abiertas el 22 dic 2026; se usan solo como fuente de datos, sin copiar su texto, porque su licencia es
CC BY-NC-SA 4.0):

- OpenStax, *Biology 2e*, 4.3 «Eukaryotic Cells»: las células de planta tienen pared celular, cloroplastos y una
  vacuola central grande, y las de animal no. Todas las células eucariotas tienen membrana, citoplasma y núcleo.
  La pared es una cubierta rígida, hecha sobre todo de celulosa, que protege, sostiene y da forma.
  <https://openstax.org/books/biology-2e/pages/4-3-eukaryotic-cells>
- OpenStax, *Biology 2e*, 5.2 «Passive Transport»: plasmólisis (en una solución con más sal el agua sale de la
  célula de planta y la membrana se despega de la pared); el glóbulo rojo se arruga en esa misma solución y revienta
  en agua sin sal. <https://openstax.org/books/biology-2e/pages/5-2-passive-transport>

**Verificar:** que la epidermis del bulbo de cebolla no tiene cloroplastos (ninguna de las páginas abiertas lo dice).
Mientras no haya fuente, la unidad dice solo «en esta muestra no se ven partes verdes» y no afirma por qué.

### 1.4 Errores comunes y qué se le muestra al alumno

Nunca sale un simple «incorrecto». Cada error regresa al alumno a mirar.

| El alumno dice | Qué se le muestra |
|---|---|
| «Es de planta porque tiene núcleo» (o «de animal porque tiene núcleo») | La foto con un núcleo señalado y el texto: «Las células de planta y las de animal tienen núcleo. Busca algo que solo tenga una de las dos.» |
| «Es de animal porque no se ve verde» | «No todas las partes de una planta son verdes: una cebolla es blanca o morada. Mira la orilla de las células.» |
| «Es de planta (o de animal) por el color» | «El color lo puso el colorante. La misma cebolla se ve rosa, café o sin color según con qué se tiña.» |
| Marca «sueltas» en la cebolla, o «en hileras» en la mejilla | La vista se acerca a una zona de la foto: «Mira otra vez aquí: ¿se tocan todas, o hay huecos entre ellas?» |
| Elige bien el reino pero con una razón que no distingue | «Acertaste, pero esa razón no alcanza: también vale para el otro reino. ¿Qué viste que solo tenga este?» |
| Confunde una burbuja con una célula (error ya anotado en `laminillas/cebolla.js`) | «Borde negro y grueso, centro claro y vacío: es una burbuja de aire.» **Falta** la foto con burbuja: pedido |
| Busca la pared en la mejilla (error anotado en `laminillas/mejilla.js`) | «Estas células solo tienen membrana: por eso su orilla es delgada y su forma cambia.» |

### 1.5 La etiqueta

El alumno arma la etiqueta tocando fichas, no escribiendo: así no se guarda ningún texto libre ni dato personal.
Tres renglones: **qué es** (epidermis de cebolla / células de la mejilla), **de qué reino** (planta / animal) y
**cómo lo supe** (la evidencia). La etiqueta queda escrita en la laminilla dibujada y se manda al cuaderno.

## 2. El recorrido, paso por paso

Clase de **50 minutos**. Entre paréntesis, la versión de **20**.

| # | Paso | Qué ve | Qué hace | Qué puede salir mal | Qué aprende | Min |
|---|---|---|---|---|---|---|
| 1 | Misterio | Una caja de laminillas; una no tiene etiqueta | Lee la pregunta y toca «Investigar» | Saltarse el texto: por eso es una sola frase | Que hay una pregunta que se contesta mirando | 3 (1) |
| 2 | Microscopio | El microscopio de C con una laminilla de práctica | Prende la luz, pone 4×, enfoca, pasa a 10× | Subir la platina sin mirar de lado; perder la muestra al cambiar de objetivo | A enfocar: primero el objetivo chico, luego el fino | 12 (0: lo hace el maestro en el proyector) |
| 3 | Muestra | La laminilla sin etiqueta en el ocular, borrosa | La enfoca, la recorre y marca lo que ve: acomodo, orilla y forma | Marcar sin mirar: la página le pide volver a una zona de la foto | A separar lo que **ve** de lo que **cree** | 8 (6) |
| 4 | Respuesta y etiqueta | Sus tres observaciones y dos preguntas | Elige planta o animal, elige la razón y arma la etiqueta | Dar una razón que vale para los dos reinos | Que una respuesta vale por su evidencia | 5 (3) |
| 5 | Predicción | Una gota de agua con sal junto a la célula de cebolla | Elige qué cree que va a pasar | Ninguno: aquí no hay respuesta mala, se guarda para comparar | A decir qué espera antes de probar | 3 (2) |
| 6 | Célula | El sub-simulador de la célula de cebolla | Pone agua con sal, jala con el papel, ve despegarse la membrana; luego agua y ve que regresa | No jalar con el papel: el agua con sal no pasa | Que la pared y la membrana son dos cosas, y que el agua sale y entra | 10 (5) |
| 7 | Cuaderno | Su etiqueta, su predicción y lo que pasó | Revisa y guarda | — | A dejar registro | 4 (1) |
| 8 | Ponte a prueba | Otra laminilla sin etiqueta y 5 preguntas | Contesta sin ayuda | — | — | 5 (2) |
| | **Total** | | | | | **50 (20)** |

Los minutos son un cálculo mío, no una medida: **verificar** con un grupo de verdad.

En la versión de 20 minutos el maestro enfoca en el proyector (paso 2) y el grupo entra directo a la muestra.

## 3. Qué pieza atiende cada paso y qué falta

Dueños: **A** (kit, Maitl, Ollin, Tlahcuilo, Caquiztli, microscopio), **C** (microscopio deluxe, `encontrada.js`,
fotos), **D** (Ollin, de forma temporal), **E** (Amatl y Tlamatini).

| Paso | Pieza que ya existe | Motor | Qué falta | Dueño |
|---|---|---|---|---|
| 1 Misterio | Nada en `main`. En la rama de E: `T.misterio()` de Tlamatini | Tlamatini | Que Tlamatini llegue a `main`. Hoy la página trae un misterio sencillo propio | E |
| 2 Microscopio | `microscopio-demo/?m=charco` con su Guíame de 13 pasos | Maitl, Tlahcuilo, Caquiztli | (a) Un modo «sin nombre»: hoy el microscopio escribe el nombre de la muestra y la misión se arruina. (b) Un aviso hacia fuera cuando el alumno termina de enfocar. (c) Un Guíame corto, de «solo enfocar», para que quepa en 12 min | A |
| 3 Muestra | Las fotos reales y su mosaico (`kit/visor-mosaico.js`) | Ollin óptica (nadie lo usa todavía) | Que la laminilla sin etiqueta se vea **dentro** del microscopio. Hoy va en un visor sencillo de la página. Otra foto de mejilla y una con burbuja | A y C |
| 3 Muestra | `encontrada.js` avisa «célula encontrada» | — | Hoy solo avisa en cebolla a 40×, yogur y charco: **falta la mejilla** y la cebolla a 10× | C |
| 4 Respuesta | Nada | Tlamatini (comparación) | Los tres escalones del porqué: la rama `motores/ollin-materia` trae `M.porque`, sin fusionar | D y E |
| 5 Predicción | En la rama de E: `predicciones[]` de Tlamatini | Tlamatini | Que llegue a `main` | E |
| 6 Célula | `sub-celula-vegetal/c/` (terminada) | — | Un aviso de «terminé» (hoy la página de la unidad pregunta cada medio segundo a `__sub.estado()`). Guíame y sonido del sub-simulador | B (yo) |
| 7 Cuaderno | En la rama de E: `kit/cuaderno.js` | Amatl | Que Amatl llegue a `main` (§6) | E |
| 8 Ponte a prueba | `kit/prueba.js` | — | `prueba.js` trae reto **con reloj** y la unidad no lleva reloj: hace falta poder apagarlo. Hoy la página trae sus preguntas propias | A |
| Todos | `kit/evidencia.js` (cuenta pasos y errores, sin datos personales) | — | Guardar en qué paso va el alumno: hoy lo guarda la página de la unidad | A |
| Proyector | `kit/ajustes.js`, ajuste «Preparar para proyector» | — | Nada para la etapa 1 | — |

Fuera de la etapa 1: paramecio, bacteria, estereoscopio y sal/cristal.

## 4. El porqué, en tres escalones

En los momentos clave el alumno puede abrir «¿Por qué?». Son tres escalones cortos. El primero siempre se ve; los
otros dos se abren tocando.

**Al dar la respuesta de la misión (planta):**
1. *Qué pasó.* Las células están pegadas en hileras y cada una tiene una orilla gruesa.
2. *Por qué.* Esa orilla es la pared celular: una cubierta dura que le da forma a la célula.
3. *De dónde viene la regla.* Las células de las plantas tienen pared celular; las de los animales no.
   (OpenStax, *Biology 2e*, 4.3.)

**Al dar la respuesta de la misión (animal):**
1. *Qué pasó.* Las células están sueltas, cada una con forma distinta, y su orilla es delgada.
2. *Por qué.* Solo las envuelve la membrana, que es blanda: por eso se doblan y se enciman.
3. *De dónde viene la regla.* Las células de los animales no tienen pared celular. (Misma fuente.)

**Al ver la plasmólisis en la célula:**
1. *Qué pasó.* Con agua con sal, lo de adentro se encogió y se despegó de la orilla.
2. *Por qué.* Afuera había más sal que adentro, y el agua salió de la célula.
3. *De dónde viene la regla.* El agua cruza la membrana hacia donde hay más cosas disueltas. La membrana se
   despega; la pared no se mueve: son dos cosas distintas. (OpenStax, *Biology 2e*, 5.2.)

**Al comparar con la predicción:** «Dijiste que … y pasó …». Sin calificar: la predicción no tiene respuesta mala.

## 5. Cómo pasa el avance de una pantalla a otra

- La unidad es **una sola página** (`plantilla/interactivos/unidad-lo-vivo-de-cerca/`). El microscopio y la célula
  se abren **dentro** de ella, en un marco, solo cuando el alumno toca el botón (así la página pesa poco al abrir).
- La página guarda el avance en el aparato (`localStorage`, clave `cv-unidad-lo-vivo-v1`): paso, laminilla que le
  tocó, lo que marcó, su respuesta, su etiqueta, su predicción y sus aciertos. **Sin nombre ni dato personal.**
- Si el alumno sale y vuelve, cae en el mismo paso. «Empezar de nuevo» borra el avance (pide confirmar).
- Del microscopio a la unidad: el evento «célula encontrada» que ya existe. De la célula a la unidad: la página lee
  `__sub.estado()` (despegada y recuperada). En los dos hay además un botón, por si el aviso no llega.
- **Decidido (Gato, 23 dic):** las piezas arrancan siempre igual, como pide el estándar (§8); quien recuerda el paso es
  la unidad.

### Lo que le voy a pedir a Amatl (E)

No hago otro cuaderno. La unidad necesita que el cuaderno de E:

1. Esté en `main` (`kit/cuaderno.js`).
2. Guarde una página por hallazgo con `C.guardar({ tipo, titulo, datos })`. La unidad manda tres:
   la **etiqueta** (qué es, reino, evidencia), la **predicción con su resultado** y el **dibujo de la célula** (que ya
   hace el sub-simulador).
3. Acepte un campo que diga a qué unidad y a qué paso pertenece la página, para juntar las de varias piezas.
4. Deje preguntar qué páginas hay (`C.paginas()`), para que la unidad muestre «ya está en tu cuaderno» al volver.
5. Tenga un tipo de página para una **etiqueta** (hoy los tipos son dibujo, foto, medición y hallazgo), o diga cuál usar.

Mientras tanto la página muestra el resumen y dice con claridad que todavía no se guarda en el cuaderno.

## 6. En el proyector, a 3 metros

- Se prepara con el ajuste que ya existe: «Preparar para proyector» (modo clase, letra grande y alto contraste).
- En cada pantalla hay **un solo mensaje** y **una sola acción**. La foto de la muestra ocupa casi toda la pantalla.
- El maestro avanza y regresa con las flechas, con Re Pág / Av Pág o con un control de presentaciones.
- El grupo contesta a mano alzada y el maestro toca la opción que ganó. Si falla, se repite: ese es el momento de
  discutir.
- El maestro puede cambiar de laminilla («Otra laminilla») para repetir la misión con el grupo.
- Tamaño de letra legible a 3 m: **verificar** en el salón; aquí solo se comprobó que nada se corta a 1920 × 1080.

## 7. Ponte a prueba

Sin reloj y sin puntos. Dice cuántas salieron bien y explica cada una.

**Reto:** otra de las tres laminillas, sin ayuda: reino, razón y etiqueta en un solo intento. Se puede repetir.

**Preguntas** (cada una comprueba una idea):

1. ¿Qué tienen las células de planta que no tienen las de animal? — pared celular. *(Idea: la diferencia.)*
2. Una célula tiene núcleo. ¿Es de planta o de animal? — no se puede saber solo con eso. *(Idea: evidencia que no distingue.)*
3. Una muestra se ve azul. ¿Qué te dice el color? — con qué se tiñó, no de qué es. *(Idea: el colorante.)*
4. Con agua con sal, lo de adentro de la célula de cebolla se encoge. ¿Por qué? — el agua salió de la célula. *(Idea: plasmólisis.)*
5. Al encogerse, ¿qué parte se quedó en su lugar? — la pared celular. *(Idea: pared y membrana son dos cosas.)*

Fuentes: las de §1.3. La pregunta 3 se apoya en las fotos mismas (la cebolla sale sin color y rosa).

## 8. Ficha del maestro

En pausa. Su lugar: `maestros/clase.html?pieza=unidad-lo-vivo-de-cerca`. No está escrita.

## 9. Etapa 1: qué se puede tocar hoy

La página conecta de corrido lo que ya existe. Los huecos se ven como huecos, con un letrero que dice qué falta.
**Esta tabla es de la etapa 1; lo que cambió en la segunda vuelta está en §12** (los letreros ya solo se ven con `?maestro=1`).

| Paso | En la etapa 1 |
|---|---|
| Misterio | Hecho, sencillo |
| Microscopio | Abre el microscopio de C con la laminilla de práctica. **Hueco:** no hay modo sin nombre ni Guíame corto |
| Muestra | Visor sencillo con la foto real: se enfoca y se acerca. **Hueco:** todavía no va dentro del microscopio |
| Respuesta y etiqueta | Hecho |
| Predicción | Hecho, sencillo |
| Célula | Abre el sub-simulador y sabe cuándo terminó |
| Cuaderno | **Hueco:** muestra el resumen; falta Amatl |
| Ponte a prueba | Hecho, con preguntas propias y sin reloj |

Sin arte nuevo ni modelos nuevos.

## 10. Lo que puede salir mal de aquí al 26 de febrero

1. **Amatl y Tlamatini no llegan a `main` a tiempo.** La unidad se queda con su misterio y su resumen sencillos.
   Lo evita: pedirlo hoy y usar desde ahora los mismos nombres de datos.
2. **El microscopio sigue diciendo el nombre de la muestra.** La misión se queda fuera del microscopio.
   Lo evita: pedir el modo «sin nombre» a A esta semana.
3. **La clase no cabe en 50 minutos.** El paso 2 (aprender a enfocar) es el más largo.
   Lo evita: Guíame corto y la versión de 20 minutos con el maestro enfocando.
4. **Con una sola foto de mejilla la respuesta se pasa.** Lo evita: otra foto (C) antes del piloto.
5. **No se prueba en un celular de verdad.** Todo lo medido es en PC con cel emulado.

## 11. Decisiones de Gato (23 dic 2026)

1. La laminilla de práctica del paso 2 es la de agua de charco.
2. La etiqueta se arma con fichas, sin escribir.
3. La unidad recuerda el paso; las piezas siguen arrancando siempre igual.
4. Se buscan otra foto de mejilla y una con burbuja (CC0, CC BY o CC BY-SA). Prioridad: una muestra animal que
   **no sea azul**: hoy «la azul es animal» se pasa de un alumno a otro.
5. La versión de 20 minutos lleva al maestro en el proyector para el paso del microscopio.
6. En el paramecio el carro se mueve completo por ahora; se pide a C separar la malla.

## 12. Segunda vuelta (23 dic 2026)

Rama `unidades/lo-vivo-vuelta-2` (sale de `unidades/lo-vivo-de-cerca` y trae `motores/microscopio-unidad`).

| Qué | Cómo quedó |
|---|---|
| Paso 2, microscopio | Abre `microscopio-demo/?incognita=1&muestra=charco&guia=enfocar` (nunca `?m=`). El paso se da por hecho con el aviso de verdad: `muestra-enfocada` a 10× o más, o `guia-terminada`. A 4× la barra dice «Enfocada a 4×. Pasa a 10× y afina. ¿No gira el revólver? Perillas, «Girar revólver».» (mirando por el ocular en celular el revólver no gira con el dedo: pedido a A) Ya no existe el botón «Ya enfoqué» |
| Misión | Solo las dos laminillas rosas (cebolla y mejilla). La cebolla sin color sale únicamente en el reto final. Sin mejilla azul y sin la mejilla de una sola célula |
| Paso 3 | Una pregunta a la vez, junto a la foto: la foto se queda fija arriba mientras se contesta; en pantalla ancha, foto a la izquierda y pregunta a la derecha. Lo ya marcado queda en una lista y se puede cambiar |
| Huecos | Los letreros solo salen con `?maestro=1`. No se usó el modo clase porque el proyector lo ven los alumnos |
| Paso sin salida | Si el alumno abrió el microscopio o la célula y no pudo, aparece «No pude…: seguir de todos modos». Solo después de abrir la pieza, y queda anotado en el avance (`microSaltado`, `celula.saltada`) |
| Pantallas bajas | Con menos de 700 px de alto (360 × 640), la célula abre en página aparte con `?unidad=lo-vivo-de-cerca`: trae «Volver a la unidad» y deja su avance en `cv-unidad-lo-vivo-celula-v1` |
| Célula | La mesa ya no tapa la guía; el letrero «Gotero lleno» ya no se queda pegado; con el gotero vacío, el control alterno lo llena y lo dice |
| Paramecio | La etiqueta («Surco oral») siempre queda dentro del ocular; las tiras de papel usadas ya no salen cortadas |

## 13. La unidad estrena los motores (23 dic 2026)

Rama `unidades/lo-vivo-motores` (sale de `integracion/ronda-3`). Los datos de los motores están en `datos.js`
(`TLAMATINI` y `CUADERNO`); `unidad.js` solo dice qué pasó.

| Motor | Qué hace en la unidad |
|---|---|
| Tlamatini (`kit/guiame.js`) | Abre con el misterio (una vez; «Leer el misterio» lo repite). Pone la pregunta y las opciones del paso 5, y en el 6 compara lo predicho con lo que pasó. Si no se pudo despegar, dice que no se alcanzó a ver |
| Amatl (`kit/cuaderno.js`) | Paso 7: una página con la foto de la laminilla, etiqueta, evidencia, predicción y lo que pasó. Sin nombre ni texto libre. Anota solo dos descubrimientos: la laminilla con su etiqueta y la célula despegada |
| Caquiztli (`kit/caquiztli.js`) | Suena al quedar nítida la foto, al acertar y al guardar. Al fallar no suena. Con el volumen de Ajustes en 0, silencio |

- **Avance guardado de antes:** se conserva la misma clave (`cv-unidad-lo-vivo-v1`); lo que el alumno ya había
  encontrado se anota una sola vez en su cuaderno. Si después lo vacía con «Terminar clase», no regresa solo.
- **Los colores** están todos en el bloque `:root` de `unidad.css` (`--u-…`). El fondo y la etiqueta siguen siendo
  crema hasta que F entregue `plantilla/interfaz/`; entonces se cambian solo ahí.
- **Siguen siendo de la unidad:** el «¿Por qué?» de planta y animal, y las preguntas del paso 8.
- **Por pulir:** a quien no pudo despegar la célula, la caja de abajo le sigue diciendo «Qué pasó».
- **Pruebas:** `pruebas/probar-motores.mjs` (los tres motores) y `pruebas/probar-unidad.mjs` (el recorrido).
