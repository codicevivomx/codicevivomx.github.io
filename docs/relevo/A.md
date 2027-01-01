# Relevo · carril A (1 ene 2027)
Lo anterior, completo: [archivo/A-historia.md](archivo/A-historia.md). Ábrelo solo para buscar algo concreto.
## Quién soy
- Chat A: motores (Maitl, Tlahcuilo, Caquiztli, Yollotl) y microscopio. Rama `motores/ver-por-dentro`, carpeta `biblioteca-a-ojos`. En `biblioteca-infografias` no se trabaja.
- Manda `Documents/CLAUDE.md` y el último mensaje de Gato. Asunto de cada commit con `[skip ci]`. Sin main, sin forzar y sin PR. El microscopio va a main el domingo 3 ene, antes de las 6 p.m.
- La portada, la carga y el cable son de D. No mover «llegas», la mesa, la caja ni la tinta. El sonido del revólver espera las grabaciones del 4 al 10 de enero.
## Encargo del 1 ene: hecho, sin aprobar por Gato
1. **Platina más abajo** (`b57752f1`): `INICIO = -0.019` en `demo.js`; `ALZADA` de 20 mm en `objetos.js`.
2. **Lo que se lleva no atraviesa nada, vaya como vaya el dedo** (`80292e2c` y `f80c0641`): `sigueCamino` (laminilla) y `porDondeCabe` (gotero y papel) en `objetos.js`. Lo que se ve va por donde cabe la mano; el dedo puede ir a otro lado. Con la platina alta los dedos no caben bajo el objetivo: la mano espera al frente y la laminilla entra sola al soltarla.
3. **La bajada, vista cuadro por cuadro** (`6b6ba12c`): la laminilla sale despacio de su caja para que la mano llegue; el círculo que señala ya no se encima en el guante.
4. **Papel y ocular** (`c093930a`): `librarMesa` en `kit/pieza/mano-personaje.js` (la manga nunca baja de la mesa; solo actúa si la pieza da `piso`) y `viene` (abre el camino de la mano). La mano suelta la hoja a 6 cm del librito.
5. **Pinza y «Sigue en tu mano»** (`485a0884` y `0bf40c95`): si al soltar la pinza no abrió, dice para qué sirve y hacia dónde se arrastra. El aviso sale a 1.5 s (`ESPERA_S`, Maitl 2.8.1).
## Pruebas
- Práctica completa sobre el código final (`0bf40c95`), 0 mal: 360, 80; 433, 80; 433 en deluxe, 80; 433 zurdo, 63; 433 con «Mover con botones», 57; 1920, 90 (en dos partes). `probar-explorar`: 17 de 17 a 360, 433 y 1920. `probar-fotos-ocular`: 15 de 15.
- `revisar:comodidad`: solo falla por el sonido `revolver.gira` (espera grabaciones) y la portada con 28 % de crema (de D).
- `probar-objetos-microscopio`: 54 bien y 9 mal, las mismas que en `57a63fce`. Usa la interfaz anterior, sin `ojos=1`; falta pasarla a la nueva.
- Con la grabadora (`viaje-mano.mjs`, todos los cuadros): cero choques en `empieza` (lento, rápido, zurdo y 1920), `loco` (dedo sin control: 433, 1920, 4× y 40× con la platina alta), `laminilla`, `gota` y `ocular`, también para zurdos.
- Queda: la hoja de papel contra sus propios dedos, de 1 a 3 mm al llevarla y hasta 7 al soltarla, una décima de segundo. El gotero, 1.9 mm en un cuadro con un salto muy rápido.
- Sin comprobar: celular real, Safari, proyector y cómo se oye.
## Lo que sigue
- **D:** repetir las fotos de la portada (la platina está más abajo) y registrar `probar-explorar` y `probar-fotos-ocular` en `suites-cambiadas.mjs`.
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
