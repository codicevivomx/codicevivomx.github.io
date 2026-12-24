# Amatl y Tlamatini (diseño corto, 21 dic 2026)

- **Amatl** es el cuaderno del alumno: `kit/cuaderno.js` y `kit/cuaderno.css`.
- **Tlamatini** es la guía que pregunta antes de enseñar: un misterio al abrir, una predicción antes del experimento y
  la comparación con lo que pasó. Vive en `kit/guiame.js` (`crearTlamatini`).
- Se prueban en `plantilla/interactivos/amatl/`. Cómo se conecta: [receta-conectar-pieza.md](receta-conectar-pieza.md) §4 y §6.

## 1. Amatl

| Qué guarda | `tipo` | Ejemplo |
|---|---|---|
| Dibujo | `dibujo` | lo que trazó con el dedo |
| Red | `red` | quién se come a quién, con flechas de tres trazos: completa, a rayas y de puntos (`C.red`) |
| Foto del ocular | `foto` | el campo a 40× |
| Medición | `medicion` | Masa: 43.4 g |
| Clasificación | `clasificacion` | los grupos que armó y con qué característica lo decidió |
| Descubrimiento | `hallazgo` | «El núcleo»; una sola vez por pieza |

La **colección** la declara la pieza: `[{ id, nombre, pista }]`. Lo encontrado sale con ✓ y su fecha; lo que falta, como
«Por descubrir» con su pista. No hay porcentaje, puntos ni avisos de lo que falta.

**Desde 1.1.0** la colección, el id y el nombre salen del archivo de la pieza: `crearCuaderno({ datos: DATOS, … })`. Los registros de cambios
son [amatl-cambios.md](amatl-cambios.md) y [tlamatini-cambios.md](tlamatini-cambios.md).

**Privacidad (son menores).** Sin campos para escribir, sin cuenta y sin red: la suite lo revisa en el código. La hoja de
dibujo avisa «No escribas tu nombre». El encabezado dice que quien use el aparato ve el cuaderno.

**Tableta compartida.** «Terminar clase» ofrece imprimir y luego deja todo limpio, con confirmación. También es el
«borrar todo». Cada página se puede borrar sola, con dos toques.

**Dónde queda.** En IndexedDB (`cv-amatl`), porque `localStorage` no alcanza para fotos. Las fotos se guardan en JPEG de
1024 px como máximo. Si el navegador no deja guardar, funciona en memoria y lo dice.

**Lo guardado en `cv-cuaderno`.** Al abrir se copia al cuaderno nuevo y la lista vieja no se toca. Una página vieja sale
de los dos lados solo cuando el alumno la borra.

## 2. Tlamatini

Va en el `.json` de la pieza. Sin la clave `tlamatini`, Guíame es exactamente el de siempre.

```json
"tlamatini": {
  "misterio": { "titulo": "¿Cabe más agua en un vaso alto?", "texto": "…" },
  "predicciones": [
    { "id": "cantidad", "antes_de": "verter", "pregunta": "¿Qué crees que pase?",
      "opciones": [{ "texto": "Habrá más agua", "si": "volumen > 100" }, { "texto": "Habrá la misma agua", "si": "volumen == 100" }],
      "porque": "El agua solo cambió de forma." },
    { "id": "altura", "antes_de": "verter", "compara_tras": "verter", "pregunta": "¿A qué altura llegará?",
      "resultado": "altura_angosto", "unidad": "cm", "tolerancia": 0.5, "porque": "…" }
  ]
}
```

- `si` y `resultado` se escriben como las condiciones de Guíame (`condicion.js`), sin «durante».
- `antes_de` y `compara_tras` son ids de pasos de la guía. Sin `compara_tras`, se compara al terminar `antes_de`.
- Las predicciones de un mismo paso se comparan **todas en el momento en que ese paso termina**, aunque el mundo siga cambiando.
- Si ninguna opción se cumplió, lo dice y no inventa un resultado.
- Si el alumno ya hizo el experimento, no se le pide adivinar.
- Con `"repetible": true` y sin `antes_de`, la predicción va fuera de Guíame y se repite cuantas veces quiera el alumno (`T.repetir`).
- Con `"no_se_sabe": true` (o una condición), la comparación dice «todavía no se sabe» y no marca acierto ni error (`coincide: null`).
- Lo mal escrito no sale en pantalla: queda en `T.sinEntender` y `T.faltan`, y la suite de la pieza debe exigirlos vacíos.

**Recordar (opcional).** Con `recordar`, lo predicho y su resultado quedan en este aparato (`cv-tlamatini:<pieza>`) y siguen al recargar.
En una tableta compartida los borra «Terminar clase». Al volver a abrir Guíame no se pregunta de nuevo, pero se compara otra vez,
porque el experimento empieza de cero.

**Lo que no hay, a propósito:** puntos, rachas, premios al azar, reloj ni avisos que presionen. Fallar dice «No era lo que
esperabas, y así se descubre» y no se anota como error.

## 3. Cómo escribir un buen misterio

1. Una pregunta que se contesta **haciendo** el experimento de la pieza.
2. Opciones que un alumno de verdad diría, no una correcta y dos absurdas.
3. Que las opciones no se encimen y cubran lo que puede pasar.
4. `porque`: una o dos frases, con su fuente en la ficha si lleva un dato.

## 4. Cómo se conecta cada pieza

Conectadas el 23 dic 2026: pH, probeta, dinamómetro y termómetro. Faltan mechero, separación, balanza y estereoscopio (carril C).
Los misterios se escriben en `contenido/misterios/misterios.json` y `revisar.mjs --piezas` los copia al archivo de cada pieza.

**Cuaderno, igual en todas:**

```js
import { crearCuaderno } from "../kit/cuaderno.js";      // y <link rel="stylesheet" href="../kit/cuaderno.css"> en el index
const C = crearCuaderno({ pieza: "balanza", nombre: "Balanza", boton: barra, aviso, coleccion: L.datos.coleccion });
await C.guardar({ tipo: "medicion", titulo: "Masa de la piedra", datos: [["Masa", "43.4 g"]] });
```

**Tlamatini, igual en todas** (antes de `crearGuiame` y de `llenarLista`):

```js
const T = crearTlamatini(L.datos.tlamatini, { derivar: L.derivar, cambio, alGuardar: (r) => C.guardar({ … }) });
L.guiame = T.conPasos(L.guiame);
T.misterio({ alInvestigar: () => abrirGuia(true) });
```

| Pieza | Qué cuidar |
|---|---|
| Las que usan `L.guiame[k]` (balanza, mechero, dinamómetro…) | la lista con predicciones reemplaza a la original en **todos** los lugares: los pasos cambian de número. Buscar índices escritos a mano y pasarlos a `id` |
| Mechero | además cambia de lista en cada práctica (`L.guiame0`, `D.guiame`): pasar `conPasos` a cada una |
| Microscopio | sus pasos están en `PASOS`, dentro de `demo.js`, y necesitan `id`. La foto se toma justo después de pintar, en el mismo cuadro: si no, un lienzo WebGL sale en blanco |
| Célula (`sub-celula-vegetal`) | cambiar `leerCuaderno`, `mostrarCuaderno` y su `<dialog id="cuaderno">` por `C.guardar` y `C.abrir`. Están en `celula.js` y en `comun/practica.js`. Mientras no se haga, sigue recortando su lista a 12 |
| Piezas con Ollin | `derivar` puede incluir `M.estado()`: la predicción se compara contra lo que calculó el motor |
| Con bienvenida | misterio y bienvenida no salen juntos: primero uno y, al cerrarlo, el otro |

Al conectar: `npm run armar`, la suite de la pieza y `probar-amatl.mjs`.

## 5. Límites

- **Safari puede borrar lo guardado** si el sitio pasa días sin visitarse. Se pide almacenamiento persistente, pero el
  navegador decide. En Firefox no se pide, porque le abriría una pregunta al alumno. Lo que se quiera conservar, se imprime.
- **La memoria USB y el sitio tienen cuadernos distintos**: el navegador guarda por dirección.
- **Sin internet** funciona con la página ya abierta. El sitio no trae service worker: abrirlo de cero sí pide red.
- **El dibujo no tiene alternativa sin puntero.** Quien no pueda dibujar guarda foto o medición.
- **Los pasos «Predice» y «Compara» cuentan como pasos** en la evidencia del maestro, también si se saltan.
- **Los avisos de quemadura** que [ollin-peligro.md](ollin-peligro.md) le deja a Tlamatini no son parte de este encargo.
- No se ha probado en cel real, Safari ni Firefox.
