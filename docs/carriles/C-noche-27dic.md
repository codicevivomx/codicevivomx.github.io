# Noche del 27 dic 2026 · balanza, mechero y separación jugadas completas

Rama `arreglo/quimica-noche`, desde ronda-4 `0bfa04f5`. Pantallas: 360, 433, 1366 y 1920. Se jugó con dedos y mouse simulados en Chrome, no en un celular de verdad.
Resultados y fotos en la PC: `carril-C-pruebas\noche-27dic\`.

## Resultado
| Pieza | Guíame, camino bueno | Equivocándose |
|---|---|---|
| Balanza | 16 pasos completos en las cuatro | 22 comprobaciones bien en las cuatro |
| Mechero | «Encender», combustión y tubo completos en las cuatro | bien en las cuatro; a 360 falló una vez «tocar el cañón caliente» y pasó al repetir |
| Separación | 47 pasos completos en las cuatro | bien a 360, 433 y 1920 táctil; con mouse (1366 y 1920) faltan los errores que piden pellizco |

En la balanza, Guíame mueve las pesas por código; el dedo real sobre las pesas lo prueba el grupo «monedas».
En 1366 y 1920 con mouse no se puede pellizcar: las pinzas van por «Controles alternativos». Con pantalla táctil de 1920 sí pasa el pellizco.

## Balanza
| Motor | Qué hace de verdad |
|---|---|
| Ollin | Mueve el brazo y el fiel con la masa y las pesas; enfría el crisol |
| Maitl | Lleva las muestras; tope, muesca y aviso de las pesas y del cero |
| Tlahcuilo | Dibuja en tres niveles |
| Caquiztli | Suenan base, paño, fiel, pesas y muestras |
| Tlamatini | Misterio y predicción de las monedas, comparación y «¿Por qué?» |
| Amatl | Guarda la primera masa medida y la predicción de las monedas |

- **Corregido:** «¡Equilibrio!» tapaba la instrucción a 360 y salía diminuto a 1920; la tarjeta tapaba la piedra en PC.
- **Falta:** a 1920, el selector de práctica se ve chico (interfaz, E).

## Mechero
| Motor | Qué hace de verdad |
|---|---|
| Ollin | Calienta y enfría alambre, cápsula, tubo y cañón; hierve el agua según el lugar |
| Maitl | Llave, collarín y alambre. Manguera, cerillos y pinzas siguen con los gestos del kit |
| Tlahcuilo | Dibuja en tres niveles |
| Caquiztli | Suenan cerillo, gas, flama, llave, collarín, manguera, alambre y hervor |
| Tlamatini | Un misterio, una predicción y su comparación en cada práctica |
| Amatl | Guarda flama azul, punto más caliente, hollín y agua que hierve |

- **Corregido:** a 360 y 433 la tarjeta tapaba la flama justo al preguntar por ella; faltaba `motores.json`.
- **Falta:** a 360, en combustión, la tarjeta de los pasos 9 y 10 tapa la cápsula con hollín; en PC la mesa de combustión se ve chica; los avisos tapan el estado y el selector (interfaz, E).

## Separación
| Motor | Qué hace de verdad |
|---|---|
| Ollin | Una sola cuenta de agua, sal, arena y calor: disuelve, hierve, seca y pesa |
| Maitl | Pesas, anillo, llave y collarín. Vasos, piseta, cuchara y pinzas siguen con los gestos del kit |
| Tlahcuilo | Dibuja la mesa y el fuego en tres niveles |
| Caquiztli | Suenan cuchara, polvo, agua, papel, gotas, hervor, sal que brinca y flama |
| Tlamatini | Misterio, predicción de lo que queda en la cápsula, comparación y «¿Por qué?» |
| Amatl | Guarda la mezcla, el filtrado y la sal recuperada |

- **Corregido:** Guíame pedía «Espera sin irte» y a los 60 s regañaba por «dejar solo»; al empezar un reto se quedaba el aviso del intento anterior y su × se comía el toque; la tarjeta tapaba el platillo en PC.
- **Falta:** a 433, sin Guíame, «Controles alternativos» queda encima de la punta del agitador (se toma más abajo; interfaz, E); a 1366, con la lista de pasos más larga, la tarjeta todavía tapa media cápsula (interfaz, E). El paso 41 llama «fría» a la cápsula desde que baja de 40 °C (decisión de Gato).

## Números propios
Pasaron a `balanza.json` y `separacion.json` con el mismo valor; sin fuente, marcados como supuesto y sin enseñárselos al alumno.
**Le toca a D:** `RESBALA_ML` (separación), la tela calculada por Ollin térmico y la prensa.
