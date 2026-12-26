# La probeta de Amoxtli

Cuánto espacio ocupa algo que no se puede medir con una regla. Práctica de 5 a 8 minutos: predecir con una liga, bajar la piedra, leer a la
altura del agua, comparar, repetir con un tornillo más pesado y usar lo mismo para saber cuál de dos piedras doradas es oro.

Después, si se quiere: «Pon 37 mililitros» (verter con el vaso, bajar el ojo, corregir con el gotero) y «Ponme a prueba», con tres retos. El maestro
entra directo con `?desde=vierte_37`. Su prueba es `probar-mide.mjs`.

Abrir: `npx serve` en la raíz del repositorio y entrar a `/plantilla/interactivos/probeta-modelo/`.

| Motor | Qué hace aquí |
|---|---|
| Ollin | Cuánta agua desplaza cada objeto según su forma y cuánto se ha metido |
| Maitl | El hilo que sostiene cada objeto, la liga que se pone donde uno cree y el ojo que baja a la altura del agua |
| Tlahcuilo | Con `kit/agua-recipiente.js`: el agua y el vidrio con su refracción, la mesa, la luz, las olas y las burbujas; encima, la escala que se lee |
| Caquiztli | El objeto que entra, la gota, el vidrio, la liga y el ojo que encaja, según la fuerza |
| Tlamatini | Un paso a la vez, las dos predicciones, la comparación y el porqué |
| Amatl | La hoja con las dos probetas, las restas y qué tan lejos quedó cada liga |

Los números, textos y fuentes están en `probeta-modelo.json`. El perfil y el volumen de cada objeto salen de
`plantilla/modelos/probeta-modelo/fuentes/medir-cosas.mjs`; la prueba de la práctica completa es `probar-probeta-modelo.mjs`, junto a él.
