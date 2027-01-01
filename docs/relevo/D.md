# Relevo de D (motores, molde e integración) · 1 ene 2027

Lo anterior, completo: `docs/relevo/archivo/D.md`. Búscalo solo si hace falta.

## Dónde
- **Rama:** `integracion/comodidad`. Ya contiene a `integracion/ronda-4`.
- Se trabaja en una copia propia (`git worktree add` y `npm ci`), nunca en `biblioteca-infografias` ni en las de otros.

## Encargo vigente (Gato, 1 ene): el microscopio en main el domingo 3, antes de las 6 p. m.
1. **Portada, texto y botón:** «¿De qué está hecha una cebolla?», «Vas a verla muy de cerca.» y un solo «Empezar». Medidas, velo, rueda y tiempos de `amoxtli-reunion\comodidad\Diseno-portada-d9147110\texto-y-tiempos.md`. Al tocarlo se llega a «Prende la luz» con el interruptor señalado. El cuadro 1, con su «Empezar», queda para quien entra directo.
2. **La caja del contacto no está en la portada** y aparece poco a poco mientras la cabeza se levanta: `crearCaja` en `cable.js`, `tono` en `mesa.js`. En la mesa queda idéntica (diferencia 0 en ligera, alta y deluxe). Se repitieron solo `ocular-cel` y `ocular-pc`.
3. **Otra muestra por enlace** (`?muestra=mejilla`): la pregunta es neutra y la laminilla espera en su caja. Antes ya venía puesta y se saltaba dos pasos. La pregunta es provisional: la decide Gato.
4. **Entrar directo** (`?directo=1`): «Cargando el microscopio» se lee desde el primer cuadro, sin esperar al código. Si el modelo no carga, la frase queda debajo del aviso rojo.
5. **Diafragma:** la postura nueva entra en la unión final con la condición de A. Las dos en la misma vista: `amoxtli-reunion\comodidad\D-diafragma-dos-posturas.png`.
6. **Cinco fallas de A y F:** son condición para llegar a main. Están en `docs/para-main.md`, con dueño.
7. **Unión final preparada, sin hacer.** Une Gato.

**Probado el 1 ene:** práctica completa 80 de 80 a 433 (ligera), 360 (deluxe) y 1920 (alta); entrada en 12 casos, sin fallas: cinco tamaños, directo, otra muestra, «Menos movimiento» y deluxe. Antes y después: `amoxtli-reunion\comodidad\D-portada-antes-y-despues-*.png`. Gato todavía no la juega.

**Visto y sin tocar:** en el viaje de la portada, unos cuadros muestran rayitas de tinta sueltas dentro del ocular (la tinta es de G). A 360 × 640, «Vas a verla muy de cerca.» queda sobre la cabeza del microscopio, ya aclarada por el velo; se lee.

**Herramienta:** `foto-entrada.mjs fotos | prueba`. `SOLO=ocular` toma solo esas dos; `CASOS="433,433 directo,1920 deluxe"` elige. Si cambian la mesa, `llegas`, el modelo o la tinta, las fotos se repiten.

## Siguiente paso
Cuando A, B y F cierren y Gato lo pida: la unión final, en el orden de `docs/para-main.md`. Registrar en `suites-cambiadas.mjs` `foto-entrada prueba`, y `probar-explorar` y `probar-fotos-ocular` de A. Puede esperar: que el ocular de la portada siga al dedo.

## Después, sin empezar
- Regla 8 de Motor en `comodidad/pantalla.mjs`, y probar perillas girando alrededor de su centro.
- F21 de G (La sal), tope 17 de enero. `piezas/la-sal` no se une sin el sí de Gato.
- Pedidos de G al molde y mejoras del kit: en el archivo.

## Decisiones vigentes de Gato
- Nadie une nada sin su sí. Sin main, sin PR, sin forzar. No borrar archivos ni ramas.
- Acomodo ya probado: D lo sube y avisa. Aspecto, textos y formas nuevas: se preguntan.
- No tocar: `kit/cuaderno.js` y `kit/guiame.js` (E), `kit/tinta.js`, `kit/pieza/presenta.js` (G).

## Errores que costaron tiempo
- `suites-cambiadas.mjs` da la carpeta de capturas como primer dato: una prueba que espere ahí otra cosa falla solo en GitHub.
- Una página armada trae su propia copia de `kit/ajustes.js`: cambiar un ajuste importando el archivo no la mueve. Se usa `ponAjuste` de `letra-grande.mjs`.
- Los choques en `armado/` no se arreglan a mano: `git checkout --ours` y `npm run armar`.
- Una prueba nueva debe fallar con el código viejo. Una ficha de turno por chat.
