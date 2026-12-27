# Ajustes · un solo lugar para todo (diseño; no está construido)

Idea de Gato (17 dic): como en un sistema operativo, **un solo lugar** donde se decide cómo se ve, cómo suena y cómo se
comporta toda la biblioteca. Las piezas no traen selectores propios: obedecen lo que diga Ajustes.

Reparto: **A** hace el almacén (`kit/ajustes.js`, §6). **B** hace la pantalla, después, a partir de este documento y del
boceto `biblioteca/ajustes-boceto.html` (se abre directo en el navegador; no toca nada real).

Lo que ya existe y se absorbe:

| Hoy | Dónde | Pasa a |
|---|---|---|
| Volumen (de él depende si suena) | `kit/sonido.js`, clave `codice-volumen` | Ajustes › Sonido |
| Lo que Gato elige en la sala | `codice-sonidos-elegidos` | `vetos.json` (no es un ajuste del usuario; ver `docs/revision-sonido-por-B.md`) |
| Calidad automática, forzable con `?calidad=` | `kit/calidad.js` | Ajustes › Laboratorio (ver §2.6) |
| «¿Dónde estás?» por pieza, no guarda nada | `kit/ollin/donde.js` | Ajustes › Laboratorio (ver §2.7) |
| Reducir movimiento: solo el del sistema | cada pieza lee `prefers-reduced-motion` | Ajustes › Ver |
| Modo clase: solo en la página de historia | `?clase`, tecla F | Ajustes › Clase, para toda la biblioteca |

## 1. Reglas

1. **Uno solo.** Una pantalla y un almacén para toda la biblioteca y todas las piezas. Si una pieza necesita algo que
   el usuario decida, se agrega aquí. No se agrega en la pieza.
2. **Se ve al momento.** Cada cambio se aplica mientras el panel está abierto, sobre lo que hay detrás. No hay botón
   «Guardar».
3. **Por aparato, nada sale.** Se guarda en el navegador de este aparato. No hay cuentas ni servidor, y nada se envía.
4. **El sistema manda primero.** Si el aparato ya pide menos movimiento, más contraste o letra grande, la biblioteca
   arranca así. «Como mi aparato» es una opción visible, no un valor escondido.
5. **Ningún ajuste quita contenido.** Cambian la forma, el tamaño, el color y el sonido. Nunca quitan un paso, un dato
   ni un error con consecuencia. Es la misma regla que la calidad automática.
6. **Siempre se puede volver.** «Restablecer todo» está al final del panel. Además, cualquier ajuste que vuelva la
   pantalla difícil de usar (letra enorme, contraste) se puede deshacer desde el mismo botón, que no cambia de lugar.

## 2. Los ajustes

Tres grupos, en este orden: lo que más se cambia, arriba.

### Ver

| Ajuste | Valores | Por omisión | Qué cambia |
|---|---|---|---|
| **Letra** | Normal · Grande (125 %) · Muy grande (150 %) | lo del aparato | todo el texto y las etiquetas de las piezas; los controles crecen con ella |
| **Contraste** | Como mi aparato · Normal · Alto | como mi aparato | fondos lisos (sin papel pintado ni grano), texto casi negro sobre casi blanco (o al revés en oscuro), contornos de 2 px en controles, etiquetas con fondo sólido |
| **Colores** (daltonismo) | Normal · Rojo y verde se confunden · Azul y amarillo se confunden | normal | la paleta de estados (bien/mal/peligro/encendido) cambia a una que se distingue; **además** cada estado lleva forma o patrón (✓, ✕, rayas) para no depender del color. No cambia los colores que son el contenido (el indicador de pH, la flama): ahí se agrega la lectura en texto |
| **Movimiento** | Como mi aparato · Reducido · Completo | como mi aparato | reducido: disolvencias en lugar de vuelos y acercamientos, sin paralaje, sin balanceo de cámara. La física (Ollin) no cambia: lo que cae, cae |

### Mano y sonido

| Ajuste | Valores | Por omisión | Qué cambia |
|---|---|---|---|
| **Mano** | Azul · Holograma | azul | qué mano toma las cosas. Solo sale en las piezas donde se puede elegir (hoy, el molde) |
| **Estilo de mano** | Pintada · Contorno · Holograma · Solo un punto | pintada | cómo se dibuja la mano de Maitl. «Solo un punto» quita la mano y deja el punto de agarre (útil en proyector, donde la mano tapa) |
| **Mano con la que agarras** | Derecha · Izquierda | derecha | refleja la mano y el lado de los paneles de herramientas |
| **Volumen** | 0 a 100 % | 60 %; con 0, silencio | el sonido obedece solo a esto (Gato, 23 dic): suena desde el primer toque y ya no hay botón de prender y apagar |
| **Qué suena** | Todo · Solo avisos · Solo la mesa | todo | apaga una clase de Caquiztli (efectos y continuos, o avisos). En el salón, «solo avisos» evita que 30 cels hagan ruido a la vez |
| **Vibración** | Sí · No | sí, donde el aparato la tenga | `vibrar()` del kit |

**Vetos: no son un ajuste del usuario.** Los decide Gato y viajan con la biblioteca (`vetos.json`). La entrada a la sala
de vetos aparece en este grupo **solo en modo autor** (`?autor`), como un renglón más: «Sala de vetos (autor)».

### Laboratorio

| Ajuste | Valores | Por omisión | Qué cambia |
|---|---|---|---|
| **¿Dónde estás?** | ciudad o alcaldía de la tabla · otra altitud · temperatura del salón | Ciudad de México (lo de hoy) | Ollin hierve y evapora según la altitud en **todas** las prácticas, no solo en la que lo pregunta |
| **Calidad** | Automática · Ligera · Media · Alta | automática | lo de `kit/calidad.js`. Forzar un nivel lo deja quieto, como hoy con `?calidad=` |

### Clase

| Ajuste | Valores | Qué hace |
|---|---|---|
| **Modo clase** | Apagado · Encendido | el de la página de historia, para toda la biblioteca: pantalla completa, letra y etiquetas a escala de proyector, avance con flechas, Re Pág/Av Pág y control de presentaciones, B para pantalla negra |
| **Preparar para proyector** | un botón | aplica un paquete de una vez: modo clase, letra grande, contraste alto, mano «solo un punto», sonido «solo avisos», vibración no. Se deshace con el mismo botón (recuerda lo que había antes) |

### 2.6 Una decisión pendiente: la calidad

La regla del 9 dic dice: **«El alumno no ve ningún selector»** de calidad. Propongo respetarla así:
- El renglón «Calidad» muestra solo el nivel actual («Automática · ahora media») y no se puede tocar.
- El selector aparece solo con «Mostrar opciones avanzadas», al final del grupo, pensado para el maestro con un equipo
  raro o para soporte.

Si Gato prefiere que no aparezca nunca, el renglón se queda como información. **Pregunta para Gato.**

### 2.7 Otra decisión pendiente: ¿se guarda «Dónde estás»?

Hoy `donde.js` **no guarda nada**, ni en el aparato. Como ajuste global tiene que recordarse. Si no, cada práctica lo
vuelve a preguntar. Propuesta:
- Se guarda **solo la ciudad elegida de la tabla** (o la altitud escrita a mano) y la temperatura.
- Lo que da «Usar mi ubicación» se usa para **elegir la ciudad más cercana en altitud** y se descarta. Ni la ubicación
  ni la altitud medida se guardan.
- El texto de privacidad lo dice tal cual: «Se recuerda la ciudad que elegiste, solo en este aparato. Tu ubicación no
  se guarda ni se envía».

**Pregunta para Gato.**

## 3. Dónde se abre

- **Un botón, siempre en el mismo lugar.** Es un engrane con la palabra «Ajustes» (no solo el ícono), en la esquina
  superior derecha de la biblioteca y de **cada** pieza, en la misma barra donde hoy están el sonido y la ayuda. En las
  piezas sustituye al botón de sonido suelto (hecho el 23 dic, `kit/ajustes-boton.js`): abre en «Mano y sonido» con el volumen a la vista.
- **Sin salir de lo que estás haciendo.** El panel se abre encima, la práctica se pausa (Ollin quieto, `S.callar`) y
  sigue al cerrarlo.
- **Por enlace.** Con `?ajustes` se abre al cargar, y con `?ajustes=ver` se abre en un grupo. Sirve para la ficha del
  maestro y para soporte.
- **Con teclado.** La tecla `,` abre el panel (es la tecla de Preferencias en muchos programas) y `Esc` lo cierra. No
  choca con las teclas del modo clase.
- **Primera vez.** No sale solo. La bienvenida de la biblioteca agrega un renglón: «¿Letra más grande, otros colores?
  Todo está en Ajustes ⚙».

## 4. Cómo se ve

### En el cel (360–412 px)

Una hoja que sube desde abajo y ocupa el 88 % del alto, para que se vea, arriba, la pieza que está cambiando.
- Arriba: «Ajustes» y «Listo». Debajo, tres pestañas (**Ver · Mano y sonido · Laboratorio**); «Clase» no aparece en cel.
- Cada ajuste es un renglón de 56 px con el nombre a la izquierda y el valor actual a la derecha. Al tocarlo se
  despliega en su lugar, con botones de segmento (nunca un menú desplegable: con el dedo se pierde).
- Letra, contraste y colores se ven en una tarjeta de muestra fija arriba de la lista. Es la misma tarjeta en todas
  las pestañas: muestra un renglón de texto, una etiqueta, un botón y los cuatro estados de color.
- Se cierra deslizando hacia abajo, con «Listo» o tocando la pieza de atrás.

### En la computadora (≥ 900 px)

Un panel lateral derecho de 420 px, con la pieza visible a la izquierda. Los tres grupos van uno tras otro, en una sola
columna con desplazamiento, y «Clase» va al final.

### En el proyector (modo clase)

Al centro, ocupando dos tercios de la pantalla, con la unidad `--u` del modo clase de historia (texto ≥ 26 px a 1920).
- **Se maneja sin ratón.** Con ↑/↓ se pasa de renglón, ←/→ cambia el valor, Enter alterna y Esc cierra. Un control
  de presentaciones (Av Pág/Re Pág) basta para recorrerlo.
- Arriba, en grande: **«Preparar para proyector»**.
- Contraste alto aunque el aparato no lo pida: el panel en sí siempre se lee desde el fondo del salón.

## 5. El maestro en la computadora del salón

La computadora del salón la usan varios grupos y a veces varios maestros. El diseño cuida tres cosas:

1. **Lo del salón se queda en el salón.** Lo que el maestro ajusta (proyector, «solo avisos», la altitud de la escuela)
   se guarda en esa computadora y vale para todas las piezas. Arriba del panel se lee «Ajustes de este aparato», para
   que nadie crea que cambió algo «en su cuenta».
2. **Una sola vez, sin dejar rastro.** «Solo por esta clase» (un interruptor arriba) aplica los cambios en esta pestaña
   y no los guarda. Al cerrar, la computadora vuelve a como estaba. Sirve para el maestro de paso.
3. **Pasarle a los alumnos lo mismo.** El botón «Compartir con el grupo» muestra un **código QR y un enlace corto** con
   los ajustes que importan en el cel (altitud de la escuela, «solo avisos», colores, letra). Con `?aj=` el cel del
   alumno los toma al abrir. Así, 30 cels hierven a la temperatura de la escuela sin que nadie busque su ciudad. El QR
   **no** lleva lo de proyector (modo clase, mano «solo un punto»).
   - La ficha del maestro (`biblioteca/maestros/`) puede traer el QR impreso con la altitud de su escuela.

Y una cosa que **no** hace: no hay contraseña de maestro ni bloqueo. Cualquiera puede cambiar los ajustes de la
computadora del salón y cualquiera puede restablecerlos. Bloquear cosas sin cuentas es frágil y estorba más de lo que
protege.

## 6. Lo que necesito del almacén de A (`kit/ajustes.js`)

Propuesta de contrato; A decide los nombres finales:

```js
import { ajustes } from "../kit/ajustes.js";
ajustes.leer("letra")              // → "normal" | "grande" | "muy-grande"   (ya resuelto: enlace > sesión > guardado > aparato > omisión)
ajustes.origen("letra")            // → "enlace" | "sesion" | "guardado" | "aparato" | "omision"   (la pantalla lo muestra)
ajustes.poner("letra", "grande")   // guarda (o solo en la sesión, si «Solo por esta clase»)
ajustes.alCambiar((clave, valor) => …)   // también cuando cambia en otra pestaña (evento storage) o el sistema (matchMedia)
ajustes.restablecer()              // todo a omisión; ajustes.restablecer("letra") solo uno
ajustes.enlace(["donde", "suena", "colores", "letra"])   // → "?aj=…" para el QR
ajustes.esquema                    // la lista de §2 con valores y omisiones: la pantalla se dibuja desde aquí
```

- **Una sola clave** en `localStorage` (`codice-ajustes`, JSON con versión). Al primer arranque se migran
  `codice-volumen` y lo que haga falta, y las claves viejas se dejan (no se borra nada).
- **Se aplica sin JavaScript de las piezas** para lo visual. El almacén pone en `<html>` lo siguiente:
  `data-letra`, `data-contraste`, `data-colores`, `data-movimiento`, `data-mano` y la clase `clase`.
  `codice.css` y el kit responden a esos atributos con variables. Esto toca `codice.css`, y hay que preguntarle a Gato
  antes de hacerlo.
- Debe correr **antes del primer pintado** (un `<script>` chico en `<head>`, como el de `anima` de la biblioteca), para
  que la letra grande no «salte» al cargar.
- Los módulos que ya existen leen de aquí en vez de su propia clave:
  - `calidad.js` (nivel forzado);
  - `sonido.js` (volumen, encendido, qué suena);
  - `donde.js` (lugar);
  - `maitl` (estilo y mano);
  - `movimiento` (reducido).

## 7. Cómo se prueba (cuando se construya)

- Cada ajuste se prueba en la biblioteca y en una pieza (mechero) a 360, 412, 1280 y 1920:
  - el atributo llega a `<html>`;
  - el cambio se ve (tamaño de letra medido, contraste medido ≥ 7:1 en alto);
  - nada se sale de cuadro;
  - «Restablecer» deja todo igual que un aparato nuevo.
- Con «Solo por esta clase», al recargar no queda nada.
- Con el QR (`?aj=`), el cel toma la altitud y la pieza hierve a la temperatura de la escuela.
- Panel en modo clase: se recorre completo con Av Pág y flechas, sin ratón.
- El sistema manda: con `prefers-reduced-motion` y el ajuste en «Como mi aparato», no hay vuelos.

## 8. Preguntas para Gato

1. Calidad: ¿se puede forzar desde «opciones avanzadas», o solo se muestra (§2.6)?
2. ¿Se recuerda la ciudad de «Dónde estás» en el aparato (§2.7)?
3. Estilo de mano: ¿cuáles estilos existen o se planean? Puse pintada, contorno, holograma y punto como propuesta.
4. ¿«Preparar para proyector» quita la mano (solo un punto) o la deja?
5. Para lo visual hay que tocar `codice.css` (variables por atributo). ¿Va?
