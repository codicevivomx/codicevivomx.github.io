# «¿Por qué?»: textos para cinco piezas

Solo contenido. Ya lo usan las piezas con `"conectado": true`; las demás, todavía no. Para alumnos de 12 a 15 años.

| Archivo | Momentos |
|---|---|
| `microscopio.json` | 8 |
| `estereoscopio.json` | 6 |
| `balanza.json` | 8 |
| `mechero.json` | 10 |
| `separacion.json` | 9 |
| `fuentes.json` | las fuentes, con su enlace y si se leyeron |
| `LEER.md` | los 41 seguidos, para leerlos en el celular (se genera: no se edita a mano) |

## Un momento

- `sale`: cuándo aparece. `paso` y `error` son los ids que ya usa la pieza; en el microscopio, `paso` es el título del paso,
  porque ahí no tienen id. `aviso` y `pregunta` describen un momento que hoy no tiene id.
- `titulo`: la pregunta que toca el alumno.
- Tres escalones, de 160 letras como máximo: `que_paso` (lo que vio), `por_que` (la causa) y `regla` (de dónde viene la regla).
  Excepción: en `huele_a_gas`, `que_paso` dice qué hacer, porque la seguridad va primero.
- `fuentes`: claves de `fuentes.json`.
- `verificar`: lo que la fuente no dice o no se pudo leer. **No es para el alumno**, y se resuelve antes de conectar ese texto.
  Hoy no queda ninguno.

## Cómo se conectaría

1. Al cumplirse `sale`, un botón chico con el `titulo` (aprobado por Gato: el alumno lo toca). No se abre solo ni detiene la práctica.
2. Al tocarlo sale `que_paso`; «¿Por qué?» muestra `por_que`, y otro toque, `regla`. Se cierra cuando el alumno quiera.
3. No da puntos ni cuenta como error.

Separación también usa el mechero y la balanza. Para sus errores `gas_antes`, `tocar_caliente` y `pesar_caliente` sirven los
textos `cerillo_primero` y `metal_caliente` (mechero) y `pesar_caliente` (balanza): no se repitieron.

## Cómo se cerraron los 18 «verificar» (23 dic 2026)

- **Se sostienen con otra fuente leída:** el choque daña la lente, el dedo deja grasa, la placa opaca, repetir no quita el error del
  cero, la probeta, restar el recipiente, la masa en la Luna, el gas que se junta, el líquido que se pega al vidrio, el hueco entre
  papel y embudo, y el agua que sobra si das más de 100 %.
- **Se cambió lo que decían:** con un ojo no se pierde todo el relieve; el anillo de dioptrías se cuenta como lo hace esta pieza, sin
  volverlo regla; a los lados de la flama también llega calor; el tubo sigue caliente «un rato», sin decir cuánto; el agua hierve a
  menos de 100 °C en ciudades altas; «Huele a gas» sirve para gas LP y natural.
- **Se quitó:** la causa de que la sal brinque. Ninguna fuente leída la explica para este caso; el texto cuenta solo cuándo pasa y qué hacer.

## Revisar

`node contenido/por-que/revisar.mjs` comprueba que cada texto esté completo y quepa, que su paso o error exista en la pieza y que
tenga una fuente leída o un «verificar». No comprueba que el texto sea cierto: eso lo lee una persona.
