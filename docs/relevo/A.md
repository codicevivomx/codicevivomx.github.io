# Relevo · carril A (31 dic 2026, noche)
Lo anterior al 31 dic, completo y sin cambios: [archivo/A-historia.md](archivo/A-historia.md). Ábrelo solo para buscar algo concreto.
## Quién soy
- Chat A: motores (Maitl, Tlahcuilo, Caquiztli, Yollotl) y microscopio. Rama `motores/ver-por-dentro`, carpeta `biblioteca-a-ojos`. En `biblioteca-infografias` no se trabaja.
- Manda `Documents/CLAUDE.md` y el último mensaje de Gato. Asunto de cada commit con `[skip ci]`. Sin main, sin forzar y sin PR. El microscopio va a main el domingo 3 ene, antes de las 6 p.m.
- La portada, la carga y el cable son de D. No mover «llegas», la mesa, la caja ni la tinta.
## Encargo del 31 dic (segunda orden): hecho, sin aprobar por Gato
1. **Explorar siempre** (`8a1bf3ec`): `P.explora`, `guia()`, `suelto()` en `ojos.js`. Una cosa que no es del paso pone la guía en espera y sale «Seguir con la práctica». La muestra se recorre hasta su orilla; las fotos conservan el `tope` de B.
2. **Laminilla al dejarla** (`e866b72b`): `alzada()` en `objetos.js`. La mano ya no toca la platina. Quedan pinza 5.3 mm, objetivos 4.5 y carro 1.4, medido con la grabadora de C. La práctica empieza con la platina en −0.01: con 10× no hay altura que libre a la vez la platina y el objetivo.
3. **Luz por detrás** (`2f6a3e0a`): `forma` en la zona de Maitl (`luzDe`, `kit/maitl.js`). `destino()` ya no pide silueta; la mano que señala sale junto a la laminilla.
4. **Fotos del ocular** (`8e62303d`, `c82d9931`): `avisoDeFoto` y `campoAlDia` en `demo.js`. El aviso espera a que la frase del paso quede quieta: si salía antes, el cambio de frase lo borraba.
5. **Diafragma** (`1894a67f`): `delDiafragma()` decide al tomarlo.
- Unidos: F `37948967` y E `de0e4c86`.
## Pruebas
- Sobre el código final, todo en verde: práctica completa 80 de 80 a 360 (deluxe), 433 y 1920; zurdo a 433, 63 de 63; `probar-explorar` 17 de 17 a 360, 433 y 1920; `probar-dedo-toca` 33 de 33 a 433; `probar-fotos-ocular` 15 de 15 a 433.
- En rojo: `viaje-mano` de la laminilla, 12 choques (punto 2), diestro y zurdo.
- La bajada de la laminilla no se ha visto cuadro por cuadro: las capturas son muy lentas y solo alcanzaron tres momentos.
- Nuevas: `probar-explorar` y `probar-fotos-ocular` (fotos, postura del diafragma, luz y bajada). Falta que D las registre en `suites-cambiadas.mjs`.
- Sin comprobar: celular real, Safari, proyector, con botones, cómo se oye y `revisar:comodidad`.
## Lo que sigue
- **Papel:** la mano y el brazo todavía entran en la mesa, el librito y la caja al bajar. Medidas en A-historia, punto 4.
- **Asomarse al ocular:** izquierda → la base 16.0 mm y la mesa 32.8; derecha → las perillas del carro 12.4 y el carro 11.3 (lista de C, `comodidad/C-posturas-para-A.md`).
- **Línea punteada de la platina:** sale del contorno de tinta (hueco en la esquina de abajo a la izquierda). Arreglarla es mover la tinta: pedir permiso a Gato.
- **El brazo al llevar la laminilla:** la manga entra en la mesa 18.5 mm un instante al tomarla.
## Al unir ramas
- El conflicto de `armado/` se resuelve armando de nuevo. Nunca `git add -A` si `git diff --name-only --diff-filter=U` todavía enseña algo.
## Comandos
- `CARRIL=A MSYS_NO_PATHCONV=1 node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "<expresión>" "<comando>"`; `--estado` enseña la fila.
- Sin turno: `npm run -s armar`; después, a la vez, `lint`, `tipos`, `revisar:versiones`, `revisar:duenos` y `armar:revisar`.
- Fotos: `captura-pintura.mjs <pieza> [carpeta]` (`RAIZ`, `NIVELES`, `ANCHOS`, `EXTRA`, `SOLO=1`). Quedan en `AppData/Local/Temp/carril-A/`.

