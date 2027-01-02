# Relevo · carril A (2 ene 2027)

## Quién soy
- Chat A: motores (Maitl, Tlahcuilo, Caquiztli, Yollotl) y microscopio. Rama `motores/ver-por-dentro`, carpeta `biblioteca-a-ojos`. En `biblioteca-infografias` no se trabaja.
- Manda `Documents/CLAUDE.md` y el último mensaje de Gato. Asunto de cada commit con `[skip ci]`. Sin main, sin forzar y sin PR. El microscopio va a main el domingo 3 ene, antes de las 6 p.m.
- La portada, la carga y el cable son de D. No mover «llegas», la mesa, la caja ni la tinta. El sonido del revólver espera las grabaciones del 4 al 10 de enero.
## Hecho el 1 ene, sin aprobar por Gato
- **Caja de laminillas** (`fa560c05`): tocarla abre la hoja de Muestras; la elegida se señala con luz y se toma con la mano.
- **Gota y papel** (`4db334c3`): cuenta la punta o la hoja que se ve, no la guía del dedo. La gota cae sola al dejar la punta quieta 0.8 s sobre la muestra. Con la lente sucia, la vista `limpia` enseña el librito completo.
- **Laminilla en la mano** (`c6f10ff0`): junto a la orilla se detiene donde caben los dedos (`hastaDonde`, `objetos.js`). Si ya monta sobre la platina en la pantalla, la vista se acerca (`yaEncima`, `ojos.js`; `seVe` en `kit/camara.js`).
- **«Mirar por el ocular»** (`3ca2930e`): el toque espera a que la vista llegue y entra. **Ocular gris** (`7521abf5`): frases ya aprobadas. **«Puesta»** (`c2d5e50f`): solo en la platina; la escogida que no está puesta dice «Elegida» (2 ene, `kit/ojos-y-manos.js`).
- **Entrar al ocular y recorrer sin trabones** (`a1d15d62`): en la mesa quieta, `adelantarCampo` (`demo.js`) hace por partes las imágenes, el campo y las manos. La calidad no cambia a medio viaje (`ahoraNo`, `kit/calidad.js`). `adelantar` y `precargar` (`campo.js`) comparten la obra: uno espera al otro (`tUrge`). Mirando, solo se dibuja la parte visible de la mesa y, en un aparato lento, cada 40–90 ms. El toque se busca con `kit/rayo.js`.
- **Meta de «Recorre»** (`6d1634d2`): `busca.js`. Desde el 2 ene dice «Centra un círculo de borde negro» y, al centrarla, no dice qué es: lo contesta su pregunta. Cualquier burbuja lleva la primera pregunta de B; «Fíjate en su borde.» sale abajo solo si la pregunta no lo repite. Los puntos salen de `encontrar` en `comodidad.json`; también cuentan las otras burbujas de 60 µm de radio o más. `palabras_gato` deja pasar la frase que él dictó, de 12 palabras. Si los dos botones de abajo se apilan, los letreros suben (`data-dos-pisos`, `kit/ojos-y-manos.js`).
- **Qué es cada cosa** (`b8b46f3b`): por su cuenta y, desde el 2 ene, también en la práctica guiada: ahí tomar el papel o el gotero ya no cuenta como explorar (poner la gota sí), y al soltarlo regresa la frase del paso. `nombra`, `oye` y `queEs` en `ojos.js`; textos en `objetos` de `comodidad.json`. `oye` se llama desde `demo.js` antes que la cámara y Maitl, que detienen el toque. La luz de la lente es `luz: { x, y, z, radio, giro }` en la zona (`kit/maitl.js`).
- **Revólver** (`bf6c5750`): un cuarto de vuelta pide el arco que se ve, de 48 a 110 px (`pxPorLente`, `demo.js`). **Caja a 360** (`03ff60b6`): margen de toque de 12 px; un toque en cualquier parte abre la lista (`29e669ae`, `oyeCaja`) y arrastrar desde ahí toma la laminilla.
## Después del domingo 3 ene (decidido por Gato)
- **Brinco de 36 mm:** al elegir otra con una puesta, la laminilla brinca al frente en un cuadro (`E.lam = 1` en `muestraDesdeElMenu`). Si venía en la mano, cambia de muestra en el aire, a 38 mm de su ranura.
- **Línea punteada de la platina.** Antes de main solo entran fallas.
## Pruebas
- `probar-para-que.mjs` (`QUE=papel|mesa|practica`, con `PASO=luz|laminilla|objetivo|platina`), `probar-revolver.mjs` (`DONDE=libre|paso`), `probar-libre.mjs` (`QUE=gota LENTE=4|10|40`, `papel`, `mano`, `mirar`, `gris`, `puesta`), `probar-meta.mjs` (`COMO=imagen|perillas|botones|sin|pista|ninguna`), `probar-franjas.mjs`, `probar-rayo.mjs`, `probar-caja.mjs`, `medir-entrada.mjs` (`QUE=abre|muestras|estilos|repite`) y `medir-recorre.mjs` (`AUM=4|10|40`). En las dos `medir-`: `REVISA=1` falla si regresa, `RAIZ` compara con otra copia.
- **Versión final (2 ene, `49460f1c`), sin fallas:** práctica completa a 360, 433 y 1920 (81 cada una); caja a 360, 433 y zurdo (20 cada una); «qué es» en la práctica guiada a 360, 433 y 1920; revólver a 1920 en el paso. En el paso de la platina, en celular, no se ven el papel, el frasco ni la caja.
- Un cambio antes (`2f3f56d6`), sin fallas: meta a 360 con letra grande, 433, 1920 y zurdo; «qué es» por su cuenta, explorar, interfaz y tres muestras a 433; dedo a 360.
- «Comodidad» a 360, 433 y 1920: solo falla el sonido `revolver.gira`. Le falta `portada.json` (D) y el mapa de seis muestras viejas.
- Fallas que ya estaban: el sonido `revolver.gira`; y en `viaje-mano`, `loco-papel` (la mano se mete 6.5 mm en su propia hoja al regresar) y `loco-gotero` (1.9 mm en un cuadro). `probar-libre QUE=mano` está en la raya: `al_sacarla_ms` da de 149 a 196 con tope de 150 (D, 2 ene).
- Sin comprobar: celular real, Safari, lector de pantalla y proyector.
## Lo que sigue
- **D:** ya unió F y registró las pruebas para GitHub (sin subir, 2 ene); falta ver si `probar-explorar` y `probar-fotos-ocular` quedaron. Las dos `medir-` no van: miden rendimiento. Repetir las fotos de la portada.
- **E:** revisar los textos nuevos `avisos.pinza`, `busca` y `encontrada` en `microscopio-demo/comodidad.json`.
## Comandos
- `CARRIL=A MSYS_NO_PATHCONV=1 node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "<nombre de la prueba>" "<comando>"`; `--estado` enseña la fila. Tope de 15 min por turno.
- `viaje-mano.mjs graba microscopio-demo <guiones>` (con turno) y `mide` (sin Chrome).
- Sin turno: `npm run -s armar`; después, a la vez, `lint`, `tipos`, `revisar:versiones`, `revisar:duenos` y `armar:revisar`. El conflicto de `armado/` se resuelve armando de nuevo.
- `kit-instrumentos/fuentes/capturas-dedo/` son fotos de prueba sin subir: no se borran ni se suben sin permiso.
