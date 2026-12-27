# Estándar del instrumento interactivo (desde 5 dic 2026)

Lo que todo instrumento u objeto interactivo debe llevar y cumplir (microscopio, balanza, mechero, termómetro,
probeta…). Nace del microscopio. Se lee junto con `docs/metodo-piezas.md` (cómo se produce cada pieza) y
`docs/microscopio-tutorial.md` (el primer caso completo).

**Primero van las [reglas de Gato](../CLAUDE.md).** Si algo de aquí las contradice, ganan ellas. Corregido el 24 dic: sin crema, papel, cantos
gastados ni tornillos por obligación.
Este estándar es el piso de todas las piezas. Cuánto debe impresionar cada una lo dice la regla 13: woow grande, un detalle que sorprende o impecable.

**Ventaja que defendemos** (comparado con BioNetwork, LabXchange, Labster): el instrumento se mueve con la mano,
como el real; los errores tienen consecuencias; la guía es interactiva (no texto); español y escuelas mexicanas;
cel, PC, proyector y USB sin internet.

**Este archivo es el índice** (dividido el 26 dic 2026; el texto no cambió). Los números de sección son los de siempre: el código y las guías
citan «docs/estandar-instrumentos.md §16» y aquí se ve en qué parte está. Una regla nueva se escribe en su parte; una sección nueva, además, aquí.

## Qué leer según la tarea

| Tarea | Lee |
|---|---|
| Cambiar o arreglar una pieza que ya existe | [pieza.md](estandar/pieza.md) (10 KB) y [interfaz-y-celular.md](estandar/interfaz-y-celular.md) (7 KB) |
| Encuadre, toques, etiquetas, paneles o portada | lo anterior y [toques-y-encuadre.md](estandar/toques-y-encuadre.md) (7 KB) |
| Algo que se lleva con la mano | lo anterior y [maitl.md](estandar/maitl.md) (6 KB) |
| Cómo se ve: materiales, colores, contorno, modelo real | [acabado.md](estandar/acabado.md) (8 KB) |
| Va lento, pesa mucho o cambia de calidad | [rendimiento.md](estandar/rendimiento.md) (8 KB) |
| Sonidos | [sonidos.md](estandar/sonidos.md) (3 KB) |
| Muestras, fotos reales o una laminilla | [muestras.md](estandar/muestras.md) (7 KB) |
| Hacer una pieza nueva | todo lo de arriba que le toque, [kit.md](estandar/kit.md) (10 KB) y, para un módulo en particular, [kit-versiones.md](estandar/kit-versiones.md) (13 KB) |

## Dónde está cada sección

| § | Sección | Parte |
|---|---|---|
| §1 | Conocer (las partes) | [pieza.md](estandar/pieza.md) |
| §2 | Usar (como en la vida real) | [pieza.md](estandar/pieza.md) |
| §3 | Guíame | [pieza.md](estandar/pieza.md) |
| §4 | Cuidar y seguridad (interactivo) | [pieza.md](estandar/pieza.md) |
| §5 | Resultado | [pieza.md](estandar/pieza.md) |
| §6 | Ponte a prueba | [pieza.md](estandar/pieza.md) |
| §7 | Niveles | [pieza.md](estandar/pieza.md) |
| §8 | Para todos | [pieza.md](estandar/pieza.md) |
| §9 | Datos reales | [pieza.md](estandar/pieza.md) |
| §10 | Evidencia para el piloto | [pieza.md](estandar/pieza.md) |
| §11 | Acabado: nada se traspasa | [pieza.md](estandar/pieza.md) |
| §12 | Interfaz que no estorba | [interfaz-y-celular.md](estandar/interfaz-y-celular.md) |
| §13 | Blindaje en celular (8 dic) | [interfaz-y-celular.md](estandar/interfaz-y-celular.md) |
| §14 | Acabado común (9 dic) | [acabado.md](estandar/acabado.md) |
| §15 | Como en la vida real (regla de Gato, 9 dic) | [acabado.md](estandar/acabado.md) |
| §16 | Rendimiento: calidad automática y presupuesto (regla de Gato, 9 dic) | [rendimiento.md](estandar/rendimiento.md) |
| §17 | Pulido en celular: toques, paneles, etiquetas, encuadre, portada y sonidos (regla de Gato, 11 dic) | [toques-y-encuadre.md](estandar/toques-y-encuadre.md) |
| §17.1 | Toques (`kit/toques.js`) | [toques-y-encuadre.md](estandar/toques-y-encuadre.md) |
| §17.2 | Un panel a la vez (`kit/paneles.js`, se instala solo) | [toques-y-encuadre.md](estandar/toques-y-encuadre.md) |
| §17.3 | Etiquetas que no se enciman (`kit/acomodo.js`, `kit/etiquetas.js`, `kit/rotulos-auto.js`) | [toques-y-encuadre.md](estandar/toques-y-encuadre.md) |
| §17.4 | «Ver todo» encuadra todo (`kit/camara.js`) | [toques-y-encuadre.md](estandar/toques-y-encuadre.md) |
| §17.5 | Portada sin estorbos (`kit/arranque.js`, `kit/demo.css`) | [toques-y-encuadre.md](estandar/toques-y-encuadre.md) |
| §17.6 | Cada objeto, su sonido (`kit/sonido.js`, `kit/sonidos/catalogo.json`) | [sonidos.md](estandar/sonidos.md) |
| §17.7 | Revisión de uso real (`revision-uso.mjs`) | [toques-y-encuadre.md](estandar/toques-y-encuadre.md) |
| §17.8 | Muestras: una sola copia y el dibujo al nivel de la foto | [muestras.md](estandar/muestras.md) |
| §17.9 | La foto real es la muestra, dentro del campo (regla de Gato, 12 dic, ronda 2) | [muestras.md](estandar/muestras.md) |
| §17.10 | Sonidos: tomas, roce y sala (regla de Gato, 12 dic, ronda 2) | [sonidos.md](estandar/sonidos.md) |
| §17.11 | Maitl: el agarre de todas las piezas (`kit/maitl.js`, encargo de Gato, 15 dic) | [maitl.md](estandar/maitl.md) |
| – | Laminilla nueva (microscopio; el mismo patrón sirve para cualquier catálogo de muestras) | [muestras.md](estandar/muestras.md) |
| – | El kit: cómo se arma un instrumento nuevo (modelo + archivo de datos) | [kit.md](estandar/kit.md) |
| – | Lo que pone cada instrumento | [kit.md](estandar/kit.md) |
| – | Los módulos del kit | [kit.md](estandar/kit.md) |
| – | Pasos para uno nuevo | [kit.md](estandar/kit.md) |
| – | Sonidos para audífonos (8 dic) | [sonidos.md](estandar/sonidos.md) |
| – | Kit v4 (9 dic): mesa de varios modelos, arrastre a un destino y piezas 2D | [kit-versiones.md](estandar/kit-versiones.md) |
| – | Kit v3 (7 dic): que un alumno nuevo lo use sin ayuda | [kit-versiones.md](estandar/kit-versiones.md) |
| – | Kit v2 (7 dic): lo que pidió el carril C | [kit-versiones.md](estandar/kit-versiones.md) |
| – | Condiciones que entiende el kit (para el carril C) | [kit.md](estandar/kit.md) |

Por nombre: «La prueba del alumno nuevo» está en §3; «Cámara que no se pierde», en §12; «Límites para celular», en §13; «Toques» (`kit/toques.js` lo cita como §12), en §17.1.
