# Relevo · carril A (1 ene 2027)
Lo anterior, completo: [archivo/A-historia.md](archivo/A-historia.md). Ábrelo solo para buscar algo concreto.
## Quién soy
- Chat A: motores (Maitl, Tlahcuilo, Caquiztli, Yollotl) y microscopio. Rama `motores/ver-por-dentro`, carpeta `biblioteca-a-ojos`. En `biblioteca-infografias` no se trabaja.
- Manda `Documents/CLAUDE.md` y el último mensaje de Gato. Asunto de cada commit con `[skip ci]`. Sin main, sin forzar y sin PR. El microscopio va a main el domingo 3 ene, antes de las 6 p.m.
- La portada, la carga y el cable son de D. No mover «llegas», la mesa, la caja ni la tinta. El sonido del revólver espera las grabaciones del 4 al 10 de enero.
## Encargo del 1 ene, elegir la laminilla desde la caja: hecho, sin aprobar por Gato
Base: `integracion/comodidad` en `7975bbc3`, ya unida (`fb513f3d`). Lo de la mañana (platina, caminos de la mano, pinza), en la historia.
- **Tocar la caja** abre la hoja de Muestras de siempre: `U.muestras()` en `kit/ojos-y-manos.js`. Al elegir se cierra; elegir la que ya está también la cierra y no mueve nada.
- **Qué cuenta como caja:** `cajaEn` en `demo.js`: lo que se ve de ella y 8 px más, mínimo 44. Antes mandan la laminilla y cualquier otro objeto. Arrastrar desde la caja sigue girando la vista.
- **Con algo en la mano** también abre: `alTocar` en `kit/maitl.js` (2.8.2). Arrastrar la sigue llevando.
- **Luz:** `luzDeCaja` en `ojos.js`. Al explorar se ilumina la caja hasta que se abre una vez; después de elegir, la laminilla, hasta que se toma.
- **Botones y teclado:** «Ver otra muestra» (texto ya aprobado) junto a «Tomar la laminilla»; con Tab se llega a un botón que no se ve, «Caja de laminillas», y Enter la abre.
- **Sin cambiar, espera a Gato:** al elegir otra con una puesta, `muestraDesdeElMenu` pone `E.lam = 1` de golpe y la laminilla brinca unos 36 mm al frente en un cuadro antes de viajar a la caja. Si venía en la mano, cambia de muestra a 38 mm de su ranura, todavía en el aire (el cambio va a 700 ms fijos). Ya pasaba desde el menú; ahí la hoja abierta lo tapa.
## Pruebas
- `probar-caja.mjs`, nueva: `QUE=toque` y `QUE=muestras GRUPO=1|2|3`, cerca de un minuto cada tramo. Resultados: RESULTADOS
- Falla conocida: el sonido `revolver.gira` espera grabaciones. Sin repetir hoy: `revisar:comodidad` en pantalla.
- Sin comprobar: celular real, Safari, lector de pantalla y proyector.
## Lo que sigue
- **D:** repetir las fotos de la portada (la platina está más abajo) y registrar `probar-caja`, `probar-explorar` y `probar-fotos-ocular` en `suites-cambiadas.mjs`.
- **E:** revisar el texto nuevo `avisos.pinza` en `microscopio-demo/comodidad.json`.
- **Línea punteada de la platina:** después del domingo 3 ene.
- **Papel a 433:** en «libre», el botón de abajo tapa casi todo el librito; se asoman unos 2 cm y de ahí sí se toma.
## Al unir ramas
- El conflicto de `armado/` se resuelve armando de nuevo. Nunca `git add -A` si `git diff --name-only --diff-filter=U` todavía enseña algo.
- `kit-instrumentos/fuentes/capturas-dedo/` son fotos de prueba sin subir: no se borran sin permiso.
## Comandos
- `CARRIL=A MSYS_NO_PATHCONV=1 node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "<expresión>" "<comando>"`; `--estado` enseña la fila. Tope de 15 min por turno: parte las corridas.
- Grabar y medir: `viaje-mano.mjs graba microscopio-demo <guiones>` (con turno) y `mide` (sin Chrome). Guiones en `manos/fuentes/viajes/microscopio-demo.mjs`; `cuadros` y `cuadros-pc` toman la bajada foto por foto.
- Sin turno: `npm run -s armar`; después, a la vez, `lint`, `tipos`, `revisar:versiones`, `revisar:duenos` y `armar:revisar`.
