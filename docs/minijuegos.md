# Minijuegos: cómo se abren y cómo se regresa

De E (Tlamatini), 24 dic 2026. Para D, que hace `kit/minijuego.js`, y para quien haga un minijuego.

Un minijuego explica **una** idea en 20 a 60 segundos, dentro de cualquier simulador. No da puntos. Al cerrarlo, el alumno está justo donde estaba.

## Dónde aparece la invitación
Es un botón junto al texto del paso, con una pregunta: «¿Qué hace el agua por dentro?». Nunca se abre solo ni tapa lo que el alumno está tocando. Sale en tres casos:

| Caso | Cuándo |
|---|---|
| Se atoró | falló dos veces en el mismo paso, o lleva 25 segundos sin avanzar |
| Se sorprendió | acaba de ver que su predicción no se cumplió, junto al porqué |
| Lo pide | siempre está dentro de «¿Por qué?» |

Una invitación a la vez. Si la ignora, no insiste en ese paso.

## Cómo se abre
1. El simulador se queda quieto: deja de avanzar el tiempo, de dibujar y de sonar. **No se cierra ni se recarga.**
2. El minijuego cubre toda la pantalla y crece desde el botón que se tocó. Con «reducir movimiento», aparece sin crecer.
3. Arriba a la izquierda, como en todo Amoxtli, hay una sola salida, siempre visible: el botón redondo de regresar. Cuando la idea ya se vio, crece y dice «Volver». El juego deja libre esa esquina: su texto de arriba empieza en `left: var(--volver)`, que mide 72 px y crece junto con el botón. El botón «atrás» del celular hace lo mismo.

## Cómo vuelve a su lugar
- Mismo paso, mismos números, misma cámara y mismo nivel del agua. Nada cuenta como hecho por haber jugado.
- El simulador sigue desde el instante en que se detuvo, sin brincos: el tiempo que duró el minijuego no existe para Ollin.
- El teclado y el lector de pantalla regresan al botón de la invitación, que ahora dice «Verlo otra vez».
- Salir a la mitad vale. No hay aviso de «¿seguro?».

## Qué guarda
Solo en el aparato, y solo dos cosas: que ya lo vio, para no invitarlo otra vez, y, si llegó al final, un descubrimiento en el cuaderno con la idea en una frase. No guarda tiempo, intentos ni calificación. «Terminar clase» lo borra junto con el cuaderno.

## Qué escribe la pieza
```json
"minijuegos": [{
  "id": "agua-se-aparta",
  "invita": "¿Por qué subió menos?",
  "idea": "El agua se aparta según lo que ocupa el objeto, no según lo que pesa.",
  "pasos": ["compara_nivel_tornillo"],
  "cuando": "dif_t2 > 1"
}]
```
`cuando` es opcional y se escribe como en la guía. Dónde está el archivo se dice en el `.js` de la pieza, para que el armado lo lleve aparte y se baje
hasta que el alumno toca el botón:
```js
conMinijuegos({ "agua-se-aparta": () => import("./mini/agua-se-aparta.js") })      // al final de «motores»
```
En la página: `kit/minijuego.css`, un lugar `data-minijuego` junto al texto del paso y otro `data-minijuegos` dentro de «¿Por qué?».
Cuando el alumno falla, la pieza avisa con `P.mini.fallo()`; con dos en el mismo paso sale la invitación.

## Qué entrega el minijuego
```js
export function montar(caja, { terminar, quieto, calidad, momento }) {
  // dibuja dentro de `caja` y llama a terminar() cuando la idea ya se vio
  return { cerrar() { /* suelta el lienzo, los sonidos y los avisos */ } };
}
```
`momento` es el aviso común: así suena y vibra igual que la pieza. Un minijuego no lee ni cambia el estado del simulador.

## Qué pide `kit/minijuego.js`
- `conMinijuegos(archivos)`, un conector del molde: lee la lista, decide cuándo invitar y pone el botón donde diga la pieza.
- `P.mini.abrir(id)`: resuelve con `{ termino: true | false }`.
- `P.pausar()` y `P.seguir()` en `kit/pieza.js`: detienen todo y lo siguen igual.

## Cómo se comprueba
1. Abrir a media acción, con la piedra a medio bajar, y volver: el estado es idéntico, número por número.
2. Abrir y cerrar diez veces: la memoria no crece y nunca hay dos lienzos dibujando.
3. Salir con «Volver», con «atrás» y con Escape.
4. Lectura en 360, 433, PC y proyector, como cualquier pantalla.
