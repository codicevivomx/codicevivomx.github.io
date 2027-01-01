# Relevo de A · historia hasta el 31 dic 2026
Sin cambios, tal como estaba en A.md. Lo vigente está en [A.md](../A.md).

# Relevo · carril A (25 dic 2026, noche)
## Quién soy
- Chat A: Maitl, Tlahcuilo, Caquiztli, el microscopio y Yollotl. Español de México, corto. El asunto de cada commit termina con `[skip ci]`.
- Manda `Documents/CLAUDE.md`, luego `amoxtli-reunion/FABRICA.md` y el último mensaje de Gato.
- **Carpetas:** `biblioteca-a-manos` (rama `motores/blanco-frio`) y `biblioteca-maitl-2` (rama `motores/reposo-nitido`). El `node_modules` de la primera es un
  enlace al de `biblioteca-infografias`: no borrarlo. En `biblioteca-infografias` no se trabaja; `css-prensa.txt` y `capturas-sonido/` nunca se agregan.
## Encargo del 31 dic: microscopio en main el domingo 3 ene, antes de las 6 p.m. · rama `motores/ver-por-dentro`, carpeta `biblioteca-a-ojos`
Gato jugó `f06d7cb3` en su Moto: 59 cuadros en deluxe, «está muy bien». Siete puntos, un commit por punto, en este orden. Lo que cambie cómo se ve: antes y después, misma vista.
- **1, hecho y subido (`68c67396`):** deluxe lleva la tinta de alta. Nueve piezas vistas a 433, solo al abrir. `fotos-deluxe.mjs` toma las fotos.
- **2, hecho y subido (`084919ea`):** tornillo grande. La causa y la prueba están abajo, en «Punto 2».
- **Orden de Gato (31 dic, noche), lo que sigue:** terminar el papel, 3 (explorar), portada B e imagen de carga (`comodidad/Diseno-portada-d9147110/LEEME-portada.md`; «Empezar» sin brinco, solo la foto que toca, la crema no se borra), 5, 7 y la falla chica: línea blanca punteada en la orilla de abajo de la platina y tinta despegada junto a sus tornillos. Si se mueve «llegas», la mesa o la tinta, avisar.
- **3, sin empezar: explorar siempre.** Durante un paso se puede tocar cualquier cosa, también el aceite; la guía espera y ofrece «Seguir con la práctica». Al quedar nítida, la muestra se recorre sin límite. Lo que hoy lo impide:
  - `dedo.todavia_no` en `comodidad.json` traba la laminilla en casi todos los pasos y el chico en «platina» (lo aplica `DEDO.quien`, en `demo.js`).
  - En `cuadro()` de `ojos.js`, la práctica avanza sola (`hecho`) y regresa sola (`falta`): las dos deben esperar mientras se explora. `probar-dedo-toca` revisa ese regreso: hay que cambiarla.
  - Recorrido: `limitarCarro` y `topeCarro` (`demo.js`) paran al 70 % del tejido dibujado. Las fotos tienen `tope` de B porque más allá se repiten en espejo: ahí no se puede quitar sin otra foto.
- **4, la mano y el gotero: la gota, hecha; papel y laminilla, a medias.** Antes y después en `amoxtli-reunion/comodidad/A-cuadros/mano-y-gotero/` (el «antes» ya lleva el parche de C).
  - Gota: de 33 choques a 8, el brazo ya no toca nada; lo peor, 8.5 mm de los dedos en el gotero un instante en la ida, y gotero → objetivo, 1.0 a 1.4. Va derecho y se recuesta solo bajo la lente (`recarga`); regresa por `caminoGotero`. Zurdos, igual (medido antes del último ajuste).
  - Papel, todavía en rojo al bajar: mano → la mesa 38 mm, el librito 13, la caja 8; brazo → la mesa 75 en un instante de la ida. Con el encuadre de `d9147110` el librito quedaba fuera de la pantalla a 433: con la lente sucia y por mi cuenta, ahora se usa el cuadro `limpia`. «llegas» no cambió.
  - Laminilla: la mano toca la pinza, la platina y el carro (6 a 10 mm) al ponerla. Es la postura, que C dijo que le toca.
  - Ocular: de 12.7 a 4.4 mm; brazo → la mesa 51 al asomarse. «Gota con el dedo»: brazo → la mesa 46 y el librito 33 en el regreso.
  - En el kit (`mano-personaje.js`), todo opcional: `piso` (ni la mano ni el brazo bajan de la mesa) y `saca` (por dónde se separan los dedos). Otras piezas no cambian.
  - Ojo: `viaje-mano.mjs` cree que la mesa no termina. Lo que salga «la mesa» con z mayor de 370 no cuenta. `graba` pide turno; `mide` puede correr de tres en tres.
  - Práctica completa: 80 de 80 a 360, 433 y 1920; zurdo a 433, 63 de 63. Sin comprobar: deluxe, con botones y celular real.
- **5, sin empezar: resaltado, opción C, «luz por detrás».** F ya hizo partes, letreros y aro (`59048017`, `origin/interfaz/ojos-y-manos`): no repetirlo. A mí me toca el lugar de la laminilla: un plano 3D donde está `maitl_senal` (`pintarSenal`, `kit/maitl.js`), sin nada por dentro. Medidas en `Diseno-secciones-19-y-20.md`, «Medidas para A»; se compara con `resaltado-C-platina.jpg`. Falta también:
  - `destino()` (`ojos.js`) ya no debe pedir la silueta de `micro_platina`. F cambió esa misma función: partir de la suya y de su `vistaQuieta()`.
  - Conectar la mano que señala en «Llévala a la platina»: hoy se apaga en `pintar()`, con `ayuda: { junto: "nada" }`.
- **6, hecho y subido:** el rayo, blanco (`HAZ`, `rayo.js`), y el foco apagado que se ve por el hueco, gris claro frío (`LED_OFF`, `kit/npr.js`). Antes y después en `amoxtli-reunion/comodidad/A-cuadros/luz-blanca/`. El rayo de «Ver por dentro» (`RAYO`, `por-dentro.js`) se queda amarillo (Gato, 31 dic).
- **6, agregado: mesa y cuadros, hecho y subido (`d9147110`).** `MESA` (`mesa.js`) mide 2.00 × 0.70 m, con canto de 34 mm y mueble hasta el piso. `CUADROS` (`ojos.js`): `llegas`, `luz` y `laminilla`, más cerca; `objetivo` y `platina` quedan igual (más cerca, el ocular tapa la frase a 433). Antes y después en `amoxtli-reunion/comodidad/A-cuadros/mesa-y-cuadros/`. Práctica completa en deluxe, 80 de 80 a 360, 433 y 1920. Sin probar: zurdos, con botones y celular real.
- **Pruebas:** `probar-tlahcuilo`, TODO BIEN (91 revisiones, 3 avisos ya conocidos del brazo). Sus 4 fallas eran de la prueba: buscaba la tinta donde ya no está, pedía más tinta de la que lleva alta y los objetivos tapaban la regla del carro. `fotos-cuadros.mjs` (nueva) toma los cinco cuadros y falla si el ocular toca la frase o la caja no sale completa en «Toma la laminilla».
- **7, sin empezar: el cable enchufado de C** («Quinta entrega», `comodidad/C.md`), con la caja en gris claro. Gato ya dijo que sí. La caja del contacto llega a z −0.325 y la mesa a −0.33: cabe por 5 mm; verlo en pantalla.

### Punto 2
- Con el tornillo ya detenido en su lugar, un temblor del dedo al levantarse (1 px son 0.077 mm) lo volvía a sacar. Ahora hay que regresar a propósito más de 0.6 mm (`SALE`), y si se suelta a 0.5 mm o menos se asienta solo (`ASIENTA`). Con − y + sostenidos también se detiene ahí. Todo en `demo.js`, junto a `altoCerca`.
- Prueba: `probar-tornillo-grande.mjs` (`ANCHO`; `RAIZ` para medir otra copia).

## Microscopio, ocho puntos (28 dic, tarde y noche) · rama `motores/ver-por-dentro`, carpeta `biblioteca-a-ojos` · sobre el commit definitivo de D (`5126c818`)
**Hecho y subido, un commit por punto. Nada aprobado por Gato todavía.**
- 1 (`2a4264a7`), visto en Chrome a 433: entrada y salida «Lente y manos», dientes y carga limpia.
- 2 (`e95ec169`), laminilla: endereza antes de la orilla y va por arriba; el dedo rápido ya no manda la mano 8 cm a la izquierda.
- 3 (`e7e7015b`), cierre con «Ver otra muestra», de vidrio. 4 (`bba32dfd`), «Faltan 2 mm» en el letrero.
- 5 (`47d40609`), 10× y 40× llegan un poco borrosas: `CORRE` en `demo.js`. Es un modelo, sin cifra con fuente.
- 6 (`09d773a9`), base: `cede` en `niveles.json` del microscopio. Las demás piezas no llevan `CEDE` (comprobado en la balanza).
- 7 (`d8fbc2ac`, `854c98b5`), frasco a z −0.165: la mano izquierda ya no lo toca (0.00 mm; antes 6.7). Por el ocular el frasco no se ve y tampoco se toca (`dd4995f9`).
- Sonidos (`cf4150db`): solo el microscopio usa sus grabaciones (`PROPIOS`, Caquiztli 2.1.0). Las otras piezas quedan igual, comparado sonido por sonido. `revolver.gira` no tiene grabación de giro y sigue prestado.
- Datos de D, E y C (`a566f1bd`): `leeTope`, `accion_hacia` y `OF.sigue`. Arregla la ayuda con 40× y el chico en su tope, que fallaba desde la lista única (`tope_con` ya no existe).
- Regla del dedo (`09954e7c`, `kit/toques.js`): manda lo tocado; la pieza del paso gana solo si hay empate. Antes y después en microscopio, balanza, estereoscopio, mechero y separación. En separación, tres medidas de cantidad (cuchara, probeta, piseta) salen a veces bien y a veces mal. Probeta y piseta, con las dos reglas; la cuchara falló 2 de 5 con la nueva y 0 de 4 con la vieja: conviene que quien lleve la pieza la mire. `probar-maitl-intencion` en el mechero ya traía sus fallas.
- Tonos crema de `ojos.js`: ya no queda ninguno. El rayo de abajo (`rayo.js`, `HAZ`) sigue cálido aunque el LED es blanco: decide Gato.

**Jugado con el dedo:** las dos partes completas a 433 y 360 (`probar-ocho-cuadros`, que ahora enfoca también a 10×); equivocándose a propósito, con `probar-dedo-toca` a 433 (diestro y zurdo) y 360. Con «Mover con botones», a 433 y 360: había dos cruces «Recorre» encimadas y ya es una. A 1920 se juega completo. Salidas desde cualquier posición a 360. Caminos de enfoque a 433, cambio de lente a 360 y «por dentro» a 433: bien.

**Falta:** el cable enchufado de C («Quinta entrega», `amoxtli-reunion/comodidad/C.md`): espera el sí de Gato en este chat. Las preguntas al mover la laminilla ya están en GitHub, completas y con su prueba, como parche sin aplicar ni probar: `docs/relevo/A-preguntas-en-pausa.patch` (sale de `404d7610`).

**Comodidad (433):** quedan en rojo la portada crema (Diseño) y `revolver.gira`; los demás rojos son de la prueba y ya los sabe D.

**Decide Gato:** rayo de luz a blanco, cable enchufado y grabación del giro del revólver (recomendaciones: sí; sí, después de usar esta versión; con los sonidos, del 4 al 10 ene).

**Sin comprobar:** `probar-dedo-toca` a 1920 (se cortó por tiempo; lo que alcanzó, bien), comodidad a 360 y 1920, celular real, Safari, proyector, PC sencilla, deluxe y cómo se oye.
## Ojos y manos (27 dic) · rama `motores/ojos-y-manos`, carpeta `biblioteca-a-ojos`
- Encargo de Gato: mirar desde los ojos del personaje y usar sus manos; empieza por el microscopio. Reglas: `amoxtli-reunion/ojos-y-manos/LEEME.md`.
- Hecho: los ocho cuadros se juegan de principio a fin con mano, sin mano, con botones, zurdo y menos movimiento, a 360, 433 y 1920. **Sin aprobar por Gato.**
- En `?captura=` los ocho cuadros salen solo con `&ojos=1`; así las suites de antes siguen revisando la interfaz de antes. `?ojos=0` los apaga.
- Falta de F: `zurdo` y `botones` en Ajustes, y el diseño de la salida (hoy, una flecha provisional). Falta de C: un solo índice para el interruptor.
- Al llegar ya no salen la bienvenida ni la tarjeta del misterio: decide Gato.
- `probar-maitl-intencion.mjs` ya no se corta en el mechero. Quedan 4 MAL: el dedo no mueve la llave ni el alambre (valor 0). Sin saber si es regla de la pieza o falla: lo ve quien lleve el mechero.
- `probar-maitl-mesas.mjs` (agarres a 360): pasó completa dos veces; las 4 fallas de antes no se repitieron y no se sabe la causa.
## Encargo vigente (26 dic)
- Orden de Gato: 1) blanco frío al día con ronda-4; 2) Yollotl, etapa 1 (tope 17 ene); 3) sonidos calculados (4 al 10 ene).
- Las pruebas de Chrome que no midan velocidad se le piden al coordinador.
- Fábrica abierta el 31 dic (margen al 3 ene) y probada el 6 ene. D pasa primero en Chrome; después C, E y B; luego G. Lo mío, al final.
- Turnos de menos de 10 minutos y una sola cosa. Si algo falla, solo ese paso. Nada nuevo en las cinco piezas.
- Yollotl sigue, sin detener la fábrica y sin Chrome mientras se pueda.
- En pausa hasta el 26 feb: personajes, laboratorios oscuros, idea nueva del mechero y la casa. Nadie borra archivos.
## Blanco frío (`motores/blanco-frio`)
- **Aprobado por Gato** en microscopio, balanza, mechero y estereoscopio. Colores en `kit/pintura.js`.
- Ajuste pedido: contorno de la balanza más marcado en ligera y alta (Tlahcuilo 1.11.0, `marcarContorno`). Deluxe no cambia.
- **Lo une D** en un solo commit, después de las cinco piezas y antes de las capturas finales.
- Al unir: conservar la línea «sal» de `balanza/muestras.js` de C (`99d4b682`). Sombra en la mesa: balanza `sol: SOL`; mechero `sol: SOL, piso: 0`.
- Contorno de deluxe en PC sin quiebres (`kit/tinta.js`): a 1920 costó de 1 a 1.7 ms en estereoscopio y nada en microscopio. Sin medir en una PC sencilla.
- Sin ver: celular real, proyector y Safari.
- C acerca la cámara en «Brazos» y enciende `reposoNitido`, después de que su balanza pase y D la una.
- Antes y después del contorno: `amoxtli-reunion/blanco-frio/contorno-antes-despues.png`, enviado a Gato el 25 dic. **Contorno aprobado por Gato el 26 dic.**
- **Al día con ronda-4 `c10972d7` (26 dic).** D lo une al final, después de la balanza: si ronda-4 cambió, A repite: `git merge`, armados «theirs», `npm run armar` y revisiones sin Chrome.
- Único choque de código: `kit/tinta.js` (`lado` de D con el doble detalle de PC). Van los dos; **sin ver juntos en Chrome.** La sombra en las piezas y el uso de `tono.js` en el estereoscopio los cambia D al unir.
## Sonidos de la probeta: los seis CALCULADOS (elegidos por Gato con bocina, 26 dic)
- **No empezar hasta terminar lo que la fábrica espera de A.** Meta: 4 al 10 ene; tope, 17 ene. Parte de `motores/caquiztli-objetos` (`5abd150c`, carpeta `biblioteca-caquiztli`; su `node_modules` es un enlace: no borrarlo).
- Leer: `amoxtli-reunion/guia-de-sonido.md` y `guia-de-sonido-codigo.md`. Donde digan otra cosa (propuesta sin oír, base con grabaciones), gana este encargo.
- Un solo motor, Caquiztli, y un solo AudioContext. `S.suena`, `S.mueve` y `S.seguir` no cambian. Solo la probeta: las demás piezas suenan igual que hoy.
- Piedra al agua, piedra contra vidrio, liga, gota, verter y botón. Que suenen como lo que oyó: su salida (sin el compresor 8:1), la columna de aire que sube al llenarse y el cuarto chico.
  La liga lleva el roce de cada raya y el «tac» al soltarla; el botón azul, su burbuja.
- Gota calculada: varias tomas, nunca la misma dos veces seguidas. Respaldo: `sonidos-piezas/gotero.mp3` empezando en su golpe (hoy llega 55 ms tarde); cambiar de una a otra es una sola línea.
- Medir y decidir: calcular al abrir (unos 25 KB, cerca de 1 s en PC) o guardar archivos. Si en celular traba el dibujo o pasa de 2 s, archivos. Dar tiempos y KB de las dos.
- Fuerza, de suave a fuerte: 12 a 18 dB en piedra y vidrio; al menos 8 en liga y gota. Hoy da −1.7 en piedra al agua por `repone` y el compresor.
- «¿Cuál es de oro?»: las dos piezas suenan igual con el mismo golpe. Sin sonido de premio ni de error. Nada suena solo.
- Agudos: conservar la salida que oyó y dejar una sola variable para bajarlos. Gato lo prueba con audífonos antes de aprobar.
- Prueba automática sobre la salida completa: retraso (máximo 15 ms), fuerza, oro, sin repetir toma y nada arriba de 0 dB.
- Al final: tabla de antes y después, KB, tiempo de preparación, lo no comprobado y la página para su celular. Las grabaciones de A se quedan de respaldo.
- Ojo al empezar: la guía pone 26 dB de rango en piedra contra vidrio y el encargo pide 18 como máximo (medir a la salida). La guía toca `mano.js` y `kit/pieza/caquiztli.js`: acordarlo antes con sus dueños.
## Cuadro nítido en reposo (`motores/reposo-nitido`, `0eefc638`)
- D lo une después de sus piezas. Luego Yollotl lo toma como suyo, sin dejar dos copias.
- La prueba del termómetro se retiró de la fila el 25 dic para ceder el turno: **sin correr.** Copia lista en `biblioteca-maitl-2/node_modules/.wt-ter`.
  Mientras el agua se enfría dibuja unas 5 veces por segundo: es probable que ahí no entre.
- Pendiente: repintar la pieza completa (`pinta()` de D). Hasta entonces no se combina con «La aguja, de cerca».
## Yollotl (`motores/yollotl`, `docs/yollotl.md`)
- **Hoja aprobada por Gato el 26 dic. Solo la etapa 1, en esa rama y sin conectar.** Incluye los límites que D ya escribió; no se hacen otra vez.
## Noche del 27 dic (tres ramas, ninguna aprobada por Gato)
- `motores/mano-personaje`: la mano azul, solo en el molde (`docs/manos.md`). Zonas claras, brazo desde abajo, renglón «Mano» en Ajustes. La postura «cilindro» está medida solo para 25 mm de diámetro: otra pieza necesita la suya.
- `motores/yollotl-molde`: solo con `?yollotl` (`docs/yollotl.md`). Tocó dos líneas de `kit/arranque.js`, que es de D.
- `arreglo/microscopio-360`: el microscopio cabe con la guía abierta. A 360 × 740 la tarjeta todavía tapa la cabeza.
- Falta verlas en un celular real.
- La flecha de subir y bajar tapa parte de la escala o del platillo a 360 px. Es de Maitl y ya estaba; no se tocó.
- El prototipo de F tiene el antebrazo sin reflejar en la mano derecha; aquí se corrigió con `worldToLocal`.
- Copias: `biblioteca-a-yollotl` y `biblioteca-a-micro`. Su `node_modules` es un enlace al de `biblioteca-infografias`: quitar el enlace, nunca su contenido.
## Pendientes
1. Cuando D dé el commit de `pintarZona(cam, lado)` y `dibujar(escena, camara, lado)`, unirlo a `tinta.js` y `tlahcuilo.js`; `lado` entra en la cuenta del doble.
2. Microscopio: que no dibuje quieto (`demo.js`, `cuadro`). Después de la muestra.
3. `menisco_cm` de E (`a1601de4`): no copiar hasta que Gato apruebe la probeta.
4. Paquete de la USB: se vuelve a armar antes de entregar una (`empaquetar-usb.mjs`). El LEEME ya dice Amoxtli; el paquete no se ha rehecho.
5. Pedidos de B y G a Tlahcuilo (materiales propios, contorno más ligero, fondo del vidrio): después de Yollotl.
6. Agua 3D: la mía se ve peor que `kit/agua-recipiente.js` y va más lenta; vive en `motores/microscopio-seis`. Maitl etapa 6: sin empezar.
## Sin uso, para la lista de Gato (nada borrado)
- Copias de prueba en `biblioteca-infografias/node_modules/`: `.wt-bal`, `.wt-mec`, `.wt-est`. En `biblioteca-maitl-2/node_modules/`: `.wt-ter`. En la carpeta temporal del chat: `pro` y `yol`. No se suben.
- `AppData/Local/Temp/carril-A/antes/`, las copias `wt-*` viejas (con respaldo en `respaldo/a-wt-*`) y las ramas de prueba.
- `kit/interfaz/`, `copiar-interfaz.mjs` y el guion «interfaz», en las ramas que los traen. Respaldo: `respaldo/a-interfaz-1.0-24dic`.
## Decisiones vigentes
- Solo mi rama: sin main, sin forzar, sin PR, sin `integracion/ronda-*`. Congeladas: `motores/maitl-2`, `motores/tlahcuilo-retoques`, `motores/microscopio-unidad`.
- No tocar: `kit/ollin/`, `suites-cambiadas.mjs`, `revisar-motores.mjs`, `bateria-base.mjs` (D); `kit/cuaderno.js`, `kit/guiame.js` (E); piezas de otros;
  `crearGiro` de `kit/gestos.js`. El candado de Chrome no se copia, no se cambia y no se salta.
- Una ficha por chat y una sola espera viva. Si existe `Documents/pc-ocupada.txt`, nada pesado. Blender en pausa. Si C: baja de 20 GB, detenerse y avisar.
- Decisiones de Gato: al final del mensaje, bajo «DECISIÓN PARA GATO», con recomendación.
## Errores que ya costaron tiempo
- No editar fuentes de una carpeta con ficha en la fila.
- Archivos con CRLF: editar con node y exigir una sola aparición.
- Con `MSYS_NO_PATHCONV=1`, rutas `C:/…`, nunca `$PWD`.
- `?fuente` abre el código sin armar: hace falta en copias con el armado en conflicto.
- Los materiales de la balanza de C llevan `balanza_` delante: los patrones de color aceptan prefijo.
## Comandos
- `CARRIL=A MSYS_NO_PATHCONV=1 node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "<expresión>" "<comando>"`; `--estado` enseña la fila.
- Sin turno: `npm run -s armar`; después, a la vez, `lint`, `tipos`, `revisar:versiones`, `revisar:duenos` y `armar:revisar`.
- Fotos: `captura-pintura.mjs <pieza> [carpeta]` (`RAIZ`, `NIVELES`, `ANCHOS`, `EXTRA`, `SOLO=1`). Quedan en `AppData/Local/Temp/carril-A/`.

### Ojos y manos · los dos agregados de Gato (27 dic, 20:06)
- **Cuadro 4, el cuadrito blanco:** era la cremallera cromada (`micro_cremallera`), que asoma detrás del rayo cuando la platina baja. Va del mismo negro mate que el carro (`alVestir`, en `demo.js`); el piñón sigue cromado.
- **La luz se ve prendida:** `microscopio-demo/rayo.js` dibuja el foco, el orificio y el rayo, en los tres niveles y solo con los ojos. Es un dibujo: en aire limpio un rayo no se ve de lado. Falta decírselo al alumno.
- **Ponte a prueba:** cinco preguntas de tres respuestas; la correcta va primero en `PREGUNTAS` y `barajar` revuelve el orden cada vez. Las explicaciones no cambiaron: todavía dicen «macro» y «micro», y las respuestas dicen «grande» y «chico».
- **Interfaz de F:** no colocada, por indicación de Gato.

### Ojos y manos · segunda vuelta (27 dic, noche)
- **Platina que se iba al tope:** el «imán» cerca del foco brincaba 1.2 mm al entrar y al salir, y un arrastre largo lo atravesaba. Ahora el tornillo grande hace alto una vez por gesto donde sigue el chico (`altoCerca`, en `demo.js`), subiendo o bajando. La prueba hace un arrastre de media pantalla, se pasa a propósito y baja.
- **Mano en ligera:** las zonas estaban apagadas en ligera y se aclaraba la mano entera. Ya van en los tres niveles.
- **La derecha fija:** `lado: "der"` en `crearDosManos.poner`; la laminilla y el interruptor no cambian con «Soy zurdo».
- **Posturas de C:** no unidas; esperan su aviso.
- **Causa del salto que vio Coordinación:** era de la prueba. Tomaba la foto con el dedo abajo; con la página lenta, Chrome entregaba ese movimiento con las coordenadas entre 2 (el dpr emulado): 293 px de golpe. Ahora espera dos cuadros antes de cada foto. Cualquier suite que tome fotos con el dedo abajo y dpr 2 puede sufrirlo.
- **Costo de las zonas en ligera:** sin tarjeta, 57 y 53 ms por cuadro antes, 62 y 53 ahora; no se distingue del ruido.
- **Pendiente, encargo de Gato:** cuando C avise, unir `piezas/posturas-mano` y usar sus posturas con `giroEn`. Cuando F avise que terminó su segunda parte, unir `interfaz/ojos-y-manos` y colocar sus piezas en el microscopio; si choca `probeta/armado/probeta.js`, se vuelve a armar, no se arregla a mano.

### Ojos y manos · tercera vuelta (27 dic, noche): las respuestas de Gato y las posturas de C

- **Textos:** el cuadro 1 pregunta «¿De qué está hecha una cebolla?»; «grande (macrométrico)» y «chico (micrométrico)» en fichas, avisos y reto; la luz dice que el rayo es un dibujo; «Ya está cerca» cuando sale «Mirar por el ocular». La ficha del piñón dice que es un esquema.
- **Campo:** fondo blanco y cebolla en ámbar claro (`pintarCebolla` es la del estilo dibujo, el de la práctica; `pintarCebollaR`, la realista). El diafragma muy abierto lava hacia lo claro sin borrar las células (`brilloContraste`, `campo.js`).
- **Cuadro 6:** en espejo para zurdos; recorrido 12 % para la mano izquierda y 9 % para la derecha (`corre`).
- **Frasco de aceite:** atrás a la izquierda, `[-0.115, -0.12]`. Está en `niveles.json`, `tacto.json`, `objetos.js` y en `probar-objetos-microscopio.mjs`: si se mueve, van los cuatro. `interfaz-unica.md` no está en esta PC.
- **Unión con C** (`piezas/posturas-mano`, `e23fd98f`): `mide: true` en `D.poner` usa `giroEn`; punto es el centro del control. La muñeca gira hasta 20°, lo medido; después resbalan los dedos. Zurdos: el tornillo grande sigue con «girar» hasta que exista `girar_grande_der`.
- **Para mirar los giros:** `ver-giros.mjs` (con turno): la mano en el tornillo y el piñón contra la cremallera.
- **Falta:** la segunda parte de F; `girar_grande_der` de C; las 11 fallas viejas de `prueba-ocular-cel` a 360 y 390.

### Ojos y manos · cuarta vuelta (28 dic): la interfaz de F en el microscopio

- **Archivos:** los botones, hojas y letras son de `kit/ojos-y-manos.js` (F). `microscopio-demo/interfaz.js` le da los datos (partes, muestras, prueba, créditos); `ojos.js` lleva los pasos y las manos; `objetos.js` solo suelta. La interfaz provisional ya no existe.
- **Soltar:** solo con el botón. En la luz queda; en otro lado, la laminilla regresa a su caja y el gotero a su frasco. No cuenta como error.
- **Conocer las partes:** se ve el microscopio entero. Si la parte se vería de menos de 52 px, los ojos se acercan y un velo pasa delante del instrumento para que la ficha se lea (`data-junto`). El cable no cuenta para el encuadre, salvo en «Base».
- **Ponte a prueba:** las cinco preguntas acordadas, con frase corta y porqué de 10 palabras o menos (`CORTO`). El reloj no se puso: F no define qué pasa cuando se acaba. El reto con reloj y el Guíame de 13 pasos siguen solo en `?ojos=0`.
- **Ver por dentro:** sin renglón en el menú, como pidió Coordinación.
- **Pendiente de decidir:** en «Por mi cuenta», mirando por el ocular no se cambia de objetivo, luz ni diafragma; con «Mover con botones» faltan ahí los del revólver y las perillas.
- **Fotos de Muestras:** se leen de `kit/ejemplos/ojos-y-manos/muestras/`. Si F mueve esa carpeta, cambia `FOTOS` en `interfaz.js`.
- **Pruebas (con turno):** `probar-ocho-cuadros.mjs` y `probar-interfaz-microscopio.mjs` (`ANCHO`, `QUE=partes|resto`, `FUENTE=1` sin armar).

### Ojos y manos · quinta vuelta (28 dic, noche): mesa, cuarto, rayo y tornillo de zurdos

- **Unido:** C (`dd4c19df`, `girar_grande_der`) y F (`1291ba78`).
- **`microscopio-demo/mesa.js`:** la mesa lila, la sombra al pie y el cuarto borroso, en un lienzo propio debajo del velo de F y del instrumento. No toca `npr.js` ni la tinta. `?cuarto=0` lo apaga.
- **`cuarto.webp`** (unos 12 KB) lo hace `modelos/microscopio/fuentes/cuarto.mjs` en 1 s, sin Blender ni Chrome. `cuarto.mjs vista …` saca una vista con los ojos de Diseño, para comparar.
- **Ojo:** `claude/cuarto-para-el-motor.md` y `claude/pintura-suave.md` no están en la PC. Medidas y colores salen de las imágenes de Diseño y sus cámaras. Si alguien trae los documentos, se corrigen las cajas de `cuarto.mjs` y los tonos de `mesa.js`.
- **Rayo (`rayo.js`):** nace en el foco, ancho y cálido, entra al condensador y se cierra en la muestra; arriba se abre hacia el objetivo. Sigue a la platina.
- **Tiempo por cuadro:** `medir-cuarto.mjs` (con turno).
- **`microscopio-demo/lupa.js` (cuadro 6):** «El objetivo, de cerca», con el modelo real y una segunda cámara. Salen la punta y el vidrio juntos; lo de atrás se corta con el `far` de esa cámara. Solo se redibuja si algo cambió o cada medio segundo. Se quita al llegar, porque ahí va «Mirar por el ocular».

### Ojos y manos · sexta vuelta (28 dic, madrugada): la revisión de F y la reunión

- **Unido:** F (`ef29e913`) y C (`5e19c8a5`). `revisar:manifiesto` quedó en verde: el frasco ya está en el modelo y los dos niveles pesan menos.
- **Pintura suave:** prendida solo en el microscopio (`niveles.json`, `"suave": true`). `?pintura=antes` la apaga para comparar.
- **Cable (`cable.js`):** se separa del modelo y se dibuja después de la mano. En deluxe, el rayo y el cable van después de la tinta (`trasManos` y `trasTinta`, `kit/tinta.js`).
- **La laminilla se deja en el hueco** (`afuera.mete` en `demo.js`). Va 36 mm arriba de la platina y baja a 7 mm desde que llega a su orilla. La punta del objetivo es un sólido: entra por debajo. Al levantar el dedo cerca, la mano termina de llevarla al centro. «Justo en la luz» sale solo a menos de 6 mm del centro (`enElRayo`).
- **Ojo:** desde los ojos, algo alto parece estar sobre su lugar cuando le faltan 7 cm. Por eso baja antes de llegar.
- **Una sola señal (`unaSenal`, `kit/maitl.js`):** luz azul difuminada donde va lo que se lleva. Apagada en las demás piezas.
- **La mano:** la zona `tornillos` aclara el grande y el chico juntos. Tres zonas es el tope de `kit/mano-zonas.js`.
- **La pista** sale a los 8 s y vuelve a los 16, 32 y 64 s sin tocar nada. Al tocar, empieza de nuevo.
- **Siete rayitas:** llegar no cuenta; la última se llena al verse nítida.
- **Asomarse:** la lente se enciende (`#ojos-brillo`), las manos van a los tornillos, los botones se van y la cabeza no se mueve hasta que el campo cubrió la lente.
- **La primera vista** se corre 0.9 y 0.3 mm si hay una burbuja a menos de 0.5 mm del centro (`correrDeLaBurbuja`).
- **Arranque:** se espera al modelo del nivel pedido, 5 s a lo más.
- **Al dejar de mirar:** «Está hecha de células» y «Ver otra muestra». Textos míos: los ve Gato.
- **Pruebas:** `probar-ocho-cuadros.mjs` acepta 1366; `medir-laminilla.mjs` mide el viaje; `sonda-encuadre.mjs` compara encuadres.
- **Falta de la revisión de F:** 7 (las dos manos en espera: no hay postura medida, C), 19 (el dedo del tornillo chico, postura de C), 20 a medias (el logro del kit no lleva explicación, F), 21 (la mano y el revólver en PC), 25 (imagen nueva de la portada, con Diseño), 29 y 30.
- **`motores/ver-por-dentro`:** armada y sin probar. Hay que traerle esta vuelta antes de seguir.

### «Ver por dentro» (rama `motores/ver-por-dentro`, 28 dic, madrugada)

- **`por-dentro.js`:** cambia el material de cada malla por vidrio y al salir los regresa. No toca el modelo. Tres vistas: piñón, luz y diafragma.
- **Dos círculos:** el piñón casi de frente (capa 1) y el haz al cruzar el condensador (capa 2). Se redibujan solo si algo cambió.
- **El frasco de aceite se oculta adentro,** con su sombra (`pisadas` en `demo.js`): quedaba detrás del vidrio y confundía el camino de la luz.
- **Deluxe:** cable, piñón, resplandor y vidrio van después de la tinta (`trasTinta`). Si se agrega algo que se vea a través, va ahí.
- **Ojo:** `O.actual` queda vacío cuando el encuadre es un objeto y no un nombre. Por eso no salía el rótulo del diafragma y la prueba no lo decía.
- **Prueba:** `probar-por-dentro.mjs` (ANCHO, CALIDAD, MODO). Al salir compara punto por punto con antes de entrar.
- **Esquema, sin fuente:** lentes, prisma, rayo, piñón y cremallera.

### Cómoda a la primera: el dedo (rama `motores/ver-por-dentro`, 28 dic, tarde)

- **Regla en el motor:** `kit/maitl-dedo.js` (Maitl 2.6.0). Decide de quién es el dedo, qué espera y por qué, y cuándo avisar que algo sigue en la mano. Sin 3D ni DOM.
- **Dato:** `dedo` en `microscopio-demo/comodidad.json`, con la forma de `CONTRATO.md` (D). `encontrar`, en el mismo archivo, es de B (`arreglo/que-encontrar`): al unir su rama, se quedan los dos.
- **Zona invisible:** en lo vacío de los pasos con mitades, solo cuenta a 24 px del centro del control. Antes, una zona amplia le ganaba a todo.
- **Si algo se deshace** (se apaga la luz, se gira a otro objetivo), la práctica regresa a pedirlo. Antes no podía pasar porque todo estaba bloqueado.
- **Falla vieja que salió:** tocar la perilla de la luz o las del carro daba error en cada cuadro (`d.ve` vacío en `ojos.js`). También pasaba «Por mi cuenta».
- **Aviso en la mano:** sale en el segundo renglón de la frase. Mientras está, las rayitas se quitan; así lo hace `dice()` de F.
- **Pruebas:** `probar-maitl-dedo.mjs` (sin Chrome) y `probar-dedo-toca.mjs` (con turno; `ANCHO`, `CALIDAD`, `MODO=zurdo`, `AJUSTE=1` para «Mover con botones»). `probar-dedo.mjs` es otra: mide el retraso del dedo.
- **Tropiezos de G ya atendidos:** «cerca» se mide solo con el tornillo grande, así que al chico siempre le alcanza; el chico avisa si topa sin haber enfocado; los objetivos van hacia donde va el dedo (`sentidoRevolver`).
- **Tropiezos de G pendientes, de A:** tocar la platina no contesta (6, usar `dedo.parece`), el arrastre largo del grande (7), la clavija desenchufada (9) y el pellizco en la imagen (15).
- **Falta en `comodidad.json`:** `controles` y `pasos` del microscopio (C, E y F ponen sus partes). El aviso de tope está escrito en `ojos.js`; debe pasar a `controles.micro.tope`.
- **No construido:** los deslizadores de luz y diafragma dentro del ocular (falta el sí de Gato).

---

# Relevo · carril A (31 dic 2026, noche)
Lo anterior al 31 dic, completo y sin cambios: [archivo/A-historia.md](archivo/A-historia.md). Ábrelo solo para buscar algo concreto.
## Quién soy
- Chat A: motores (Maitl, Tlahcuilo, Caquiztli, Yollotl) y microscopio. Rama `motores/ver-por-dentro`, carpeta `biblioteca-a-ojos`. En `biblioteca-infografias` no se trabaja.
- Manda `Documents/CLAUDE.md` y el último mensaje de Gato. Asunto de cada commit con `[skip ci]`. Sin main, sin forzar y sin PR. El microscopio va a main el domingo 3 ene, antes de las 6 p.m.
- La portada, la carga y el cable son de D. No mover «llegas», la mesa, la caja ni la tinta.
## Encargo del 31 dic (segunda orden): hecho, sin aprobar por Gato
1. **Explorar siempre** (`8a1bf3ec`): `P.explora`, `guia()`, `suelto()` en `ojos.js`. Una cosa que no es del paso pone la guía en espera y sale «Seguir con la práctica». La muestra se recorre hasta su orilla; las fotos conservan el `tope` de B.
2. **Laminilla al dejarla** (`e866b72b`): `alzada()` en `objetos.js`. La mano ya no toca la platina. Quedan pinza 5.3 mm, objetivos 4.5 y carro 1.4, medido con la grabadora de C. La práctica empieza con la platina en −0.01: con 10× no hay altura que libre a la vez la platina y el objetivo.
3. **Luz por detrás** (`2f6a3e0a`): `forma` en la zona de Maitl (`luzDe`, `kit/maitl.js`). `destino()` ya no pide silueta; la mano que señala sale junto a la laminilla.
4. **Fotos del ocular** (`8e62303d`, `c82d9931`): `avisoDeFoto` y `campoAlDia` en `demo.js`. El aviso espera a que la frase del paso quede quieta: si salía antes, el cambio de frase lo borraba.
5. **Diafragma** (`1894a67f`): `delDiafragma()` decide al tomarlo.
- Unidos: F `37948967` y E `de0e4c86`.
## Pruebas
- Sobre el código final, todo en verde: práctica completa 80 de 80 a 360 (deluxe), 433 y 1920; zurdo a 433, 63 de 63; `probar-explorar` 17 de 17 a 360, 433 y 1920; `probar-dedo-toca` 33 de 33 a 433; `probar-fotos-ocular` 15 de 15 a 433.
- En rojo: `viaje-mano` de la laminilla, 12 choques (punto 2), diestro y zurdo.
- La bajada de la laminilla no se ha visto cuadro por cuadro: las capturas son muy lentas y solo alcanzaron tres momentos.
- Nuevas: `probar-explorar` y `probar-fotos-ocular` (fotos, postura del diafragma, luz y bajada). Falta que D las registre en `suites-cambiadas.mjs`.
- Sin comprobar: celular real, Safari, proyector, con botones, cómo se oye y `revisar:comodidad`.
## Lo que sigue
- **Papel:** la mano y el brazo todavía entran en la mesa, el librito y la caja al bajar. Medidas en A-historia, punto 4.
- **Asomarse al ocular:** izquierda → la base 16.0 mm y la mesa 32.8; derecha → las perillas del carro 12.4 y el carro 11.3 (lista de C, `comodidad/C-posturas-para-A.md`).
- **Línea punteada de la platina:** sale del contorno de tinta (hueco en la esquina de abajo a la izquierda). Arreglarla es mover la tinta: pedir permiso a Gato.
- **El brazo al llevar la laminilla:** la manga entra en la mesa 18.5 mm un instante al tomarla.
## Al unir ramas
- El conflicto de `armado/` se resuelve armando de nuevo. Nunca `git add -A` si `git diff --name-only --diff-filter=U` todavía enseña algo.
## Comandos
- `CARRIL=A MSYS_NO_PATHCONV=1 node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "<expresión>" "<comando>"`; `--estado` enseña la fila.
- Sin turno: `npm run -s armar`; después, a la vez, `lint`, `tipos`, `revisar:versiones`, `revisar:duenos` y `armar:revisar`.
- Fotos: `captura-pintura.mjs <pieza> [carpeta]` (`RAIZ`, `NIVELES`, `ANCHOS`, `EXTRA`, `SOLO=1`). Quedan en `AppData/Local/Temp/carril-A/`.

# Relevo del 1 ene, primera parte (guardado al cerrar el de la caja)
### Encargo del 1 ene: hecho, sin aprobar por Gato
1. **Platina más abajo** (`b57752f1`): `INICIO = -0.019` en `demo.js`; `ALZADA` de 20 mm en `objetos.js`.
2. **Lo que se lleva no atraviesa nada, vaya como vaya el dedo** (`80292e2c` y `f80c0641`): `sigueCamino` (laminilla) y `porDondeCabe` (gotero y papel) en `objetos.js`. Lo que se ve va por donde cabe la mano; el dedo puede ir a otro lado. Con la platina alta los dedos no caben bajo el objetivo: la mano espera al frente y la laminilla entra sola al soltarla.
3. **La bajada, vista cuadro por cuadro** (`6b6ba12c`): la laminilla sale despacio de su caja para que la mano llegue; el círculo que señala ya no se encima en el guante.
4. **Papel y ocular** (`c093930a`): `librarMesa` en `kit/pieza/mano-personaje.js` (la manga nunca baja de la mesa; solo actúa si la pieza da `piso`) y `viene` (abre el camino de la mano). La mano suelta la hoja a 6 cm del librito.
5. **Pinza y «Sigue en tu mano»** (`485a0884` y `0bf40c95`): si al soltar la pinza no abrió, dice para qué sirve y hacia dónde se arrastra. El aviso sale a 1.5 s (`ESPERA_S`, Maitl 2.8.1).
### Pruebas
- Práctica completa sobre el código final (`0bf40c95`), 0 mal: 360, 80; 433, 80; 433 en deluxe, 80; 433 zurdo, 63; 433 con «Mover con botones», 57; 1920, 90 (en dos partes). `probar-explorar`: 17 de 17 a 360, 433 y 1920. `probar-fotos-ocular`: 15 de 15.
- `revisar:comodidad`: solo falla por el sonido `revolver.gira` (espera grabaciones) y la portada con 28 % de crema (de D).
- `probar-objetos-microscopio`: 54 bien y 9 mal, las mismas que en `57a63fce`. Usa la interfaz anterior, sin `ojos=1`; falta pasarla a la nueva.
- Con la grabadora (`viaje-mano.mjs`, todos los cuadros): cero choques en `empieza` (lento, rápido, zurdo y 1920), `loco` (dedo sin control: 433, 1920, 4× y 40× con la platina alta), `laminilla`, `gota` y `ocular`, también para zurdos.
- Queda: la hoja de papel contra sus propios dedos, de 1 a 3 mm al llevarla y hasta 7 al soltarla, una décima de segundo. El gotero, 1.9 mm en un cuadro con un salto muy rápido.
- Sin comprobar: celular real, Safari, proyector y cómo se oye.
