# Plan: pasar la mano del mechero y de la balanza a Maitl

Carril C, 23 dic. **Solo es el plan; no hay nada construido.** Diseño de Maitl: [maitl-tacto.md](maitl-tacto.md).

## Para qué

Hoy cada página mueve sus objetos con código propio. Con Maitl, la página declara peso, forma y puntos de agarre en su `tacto.json`, y
el motor hace lo demás. Para el alumno cambian tres cosas: lo pesado se siente pesado, nada atraviesa nada y lo que suelta se queda donde cae.

## Qué se puede hacer ya

| Lo que hace falta | En Maitl | Balanza | Mechero |
|---|---|---|---|
| Controles: topes, fricción, muescas | listo (etapa 2) | falta pasarlos | hecho (llave, collarín, alambre) |
| Cargar, apoyar, pesar, no atravesar | listo (etapa 1) | alcanza para casi todo | solo sirve para el papel |
| Huecos y objetos acostados | etapa 3, sin hacer | crisol con muestra | gradilla, tubo |
| Tomar algo con herramienta, posturas | etapa 4, sin hacer | crisol caliente | **indispensable**: pinzas con cápsula, pinza con tubo |
| Encajes | etapa 5, sin hacer | no | tubo en la gradilla |

**Recomendación: la balanza primero.** No depende de nada nuevo. El mechero espera las etapas 4 y 5 de Maitl.

## Balanza (se puede empezar)

Cada paso es un commit con su prueba.

1. **Declarar.** `balanza/tacto.json`: la caja de muestras, cada muestra con su material y forma, y el platillo como zona. El peso sale de la
   muestra (`masa: "pieza"`), no se escribe dos veces. Lo que no tenga medida va como «verificar».
2. **Controles.** Las pesas deslizan: 500 g y 100 g con muesca, 10 g libre. La perilla de cero gira. Misma receta que `mechero/mandos.js`.
3. **Llevar muestras.** `crearMano` sustituye a `arrastre` y `planoArrastre` en `balanza.js`. La muestra que cae fuera del platillo se queda en la mesa.
   El rechazo de lo caliente (`tomarConLaMano`) pasa a ser la condición `puede`.
4. **Se queda en la página:** girar la base con las dos manos, frotar el paño, recargarse en la mesa y el dibujo de la mano (`seguirMano`, `demo…`).

## Mechero (espera a Maitl 4 y 5)

1. **Papel e inventario.** Declarar cápsula, pinzas, tubo, pinza, gradilla, papel, caja y cerillos, aunque todavía no se usen.
2. **Práctica del tubo.** La pinza toma el tubo (herramienta), la gradilla lo recibe (encaje). Se va el movimiento propio de `practicas.js`.
3. **Práctica de combustión.** Las pinzas de crisol toman la cápsula. La regla «lo caliente, solo con pinzas» se declara, y Ollin da la temperatura.
4. **Cerillo.** La caja surte y el bote recibe. **Raspar se queda en `cerillo.js`**: es un gesto con velocidad, no un agarre.
5. **Manguera.** Se queda en la página: es una pieza flexible y Maitl solo mueve cuerpos rígidos.

`cerillo.js`, `quemador.js` y `mandos.js` también los usan separación y termómetro: cada paso corre las tres suites.

## Lo que no se puede perder

- La mano rodea la columna de aire caliente. Maitl no la conoce: hace falta un obstáculo que **desvíe** la mano, no solo uno que la detenga (pedido a A).
- La cámara se queda quieta con algo en la mano. Hoy, en Maitl, dos dedos sí la mueven; hay que elegir una regla.
- El Guíame avanza por lo que pasó, y su mano de muestra no cambia el estado.
- El mismo agarre a 360, 390 y 412 px, y con «Controles alternativos».

## Cómo se sabe que quedó

- `probar-maitl-intencion.mjs` con `PIEZA=balanza` y `PIEZA=mechero`: cada objeto se toma, se lleva y regresa solo con el dedo a 360 px.
- Las suites de la pieza pasan, y el código viejo de arrastre quedó **borrado**, no apagado.
- La hoja de tacto firmada por Gato en su cel. Ninguna prueba dice cómo se siente.

## Qué hay que decidir

1. **Decidido por Gato (24 dic):** la muestra soltada se queda donde cae. Si se sale de la mesa, regresa a su lugar.
2. **Decidido por Gato (24 dic):** con algo en la mano, un dedo lo mueve y dos dedos mueven la cámara sin soltarlo. Si el gesto usa dos dedos (pinzas),
   la cámara no se mueve.
3. **A:** quién construye las etapas 4 y 5 y cuándo, y si `manos.js` pasa entonces al kit.
